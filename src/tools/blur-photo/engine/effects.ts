/**
 * Pure RGBA pixel redaction engine implementing irreversible:
 *   1) Pixelate / Mosaic block averaging
 *   2) Multi-pass separable Gaussian-approximated box blur
 *   3) Solid opaque color redaction
 *
 * Works across rect, ellipse, brush, AI polygon contours, and bitmap object masks
 * directly on RGBA buffers with zero DOM dependency.
 */

import type { RedactionRegion } from '../types';
import { computeRegionBounds, getRegionMaskAlpha } from './geometry';

export function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [
      Number.parseInt(clean.slice(0, 2), 16),
      Number.parseInt(clean.slice(2, 4), 16),
      Number.parseInt(clean.slice(4, 6), 16),
    ];
  }
  return [15, 23, 42]; // Slate 900 fallback
}

export function strengthToMosaicBlockSize(strength: number, minDim: number): number {
  const clamped = Math.max(1, Math.min(100, strength));
  const raw = Math.round(4 + (clamped / 100) * 40);
  return Math.max(4, Math.min(raw, Math.max(4, minDim)));
}

export function strengthToBlurRadius(strength: number): number {
  const clamped = Math.max(1, Math.min(100, strength));
  // Photoshop-style natural curve: 15%->4px, 25%->6px, 45%->10px, 75%->15px, 100%->20px
  return Math.max(1, Math.round(1 + (clamped / 100) * 19));
}

function smoothStep01(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t * t * (3 - 2 * t);
}

export function applySolidRedactToPixels(
  pixels: Uint8ClampedArray,
  imgWidth: number,
  imgHeight: number,
  region: RedactionRegion,
): void {
  const bounds = computeRegionBounds(region, imgWidth, imgHeight);
  const [sr, sg, sb] = parseHexRgb(region.solidColor);
  const maxX = Math.min(imgWidth, bounds.x + bounds.width);
  const maxY = Math.min(imgHeight, bounds.y + bounds.height);

  const isFullRect = region.shape === 'rect';
  for (let y = bounds.y; y < maxY; y++) {
    for (let x = bounds.x; x < maxX; x++) {
      const alpha = isFullRect ? 1 : getRegionMaskAlpha(x, y, region);
      if (alpha <= 0) continue;
      const idx = (y * imgWidth + x) * 4;
      if (alpha >= 0.99) {
        pixels[idx] = sr;
        pixels[idx + 1] = sg;
        pixels[idx + 2] = sb;
        pixels[idx + 3] = 255;
      } else {
        const inv = 1 - alpha;
        pixels[idx] = (pixels[idx] * inv + sr * alpha + 0.5) | 0;
        pixels[idx + 1] = (pixels[idx + 1] * inv + sg * alpha + 0.5) | 0;
        pixels[idx + 2] = (pixels[idx + 2] * inv + sb * alpha + 0.5) | 0;
        pixels[idx + 3] = 255;
      }
    }
  }
}

export function applyPixelateToPixels(
  pixels: Uint8ClampedArray,
  imgWidth: number,
  imgHeight: number,
  region: RedactionRegion,
): void {
  const bounds = computeRegionBounds(region, imgWidth, imgHeight);
  const blockSize = strengthToMosaicBlockSize(
    region.strength,
    Math.min(bounds.width, bounds.height),
  );
  const maxX = Math.min(imgWidth, bounds.x + bounds.width);
  const maxY = Math.min(imgHeight, bounds.y + bounds.height);
  const rowStride = imgWidth * 4;

  if (region.shape === 'rect') {
    const rectMinX = Math.max(bounds.x, Math.ceil(region.x));
    const rectMaxX = Math.min(maxX, Math.ceil(region.x + region.width));
    const rectMinY = Math.max(bounds.y, Math.ceil(region.y));
    const rectMaxY = Math.min(maxY, Math.ceil(region.y + region.height));

    for (let by = bounds.y; by < maxY; by += blockSize) {
      const bEndY = Math.min(maxY, by + blockSize);
      const y0 = Math.max(by, rectMinY);
      const y1 = Math.min(bEndY, rectMaxY);
      if (y0 >= y1) continue;

      for (let bx = bounds.x; bx < maxX; bx += blockSize) {
        const bEndX = Math.min(maxX, bx + blockSize);
        const x0 = Math.max(bx, rectMinX);
        const x1 = Math.min(bEndX, rectMaxX);
        if (x0 >= x1) continue;

        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        let sumA = 0;
        const count = (y1 - y0) * (x1 - x0);

        for (let y = y0; y < y1; y++) {
          let idx = y * rowStride + x0 * 4;
          const rowEnd = y * rowStride + x1 * 4;
          for (; idx < rowEnd; idx += 4) {
            sumR += pixels[idx];
            sumG += pixels[idx + 1];
            sumB += pixels[idx + 2];
            sumA += pixels[idx + 3];
          }
        }

        const avgR = (sumR / count + 0.5) | 0;
        const avgG = (sumG / count + 0.5) | 0;
        const avgB = (sumB / count + 0.5) | 0;
        const avgA = (sumA / count + 0.5) | 0;

        for (let y = y0; y < y1; y++) {
          let idx = y * rowStride + x0 * 4;
          const rowEnd = y * rowStride + x1 * 4;
          for (; idx < rowEnd; idx += 4) {
            pixels[idx] = avgR;
            pixels[idx + 1] = avgG;
            pixels[idx + 2] = avgB;
            pixels[idx + 3] = avgA;
          }
        }
      }
    }
    return;
  }

  for (let by = bounds.y; by < maxY; by += blockSize) {
    const bEndY = Math.min(maxY, by + blockSize);
    for (let bx = bounds.x; bx < maxX; bx += blockSize) {
      const bEndX = Math.min(maxX, bx + blockSize);

      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let sumA = 0;
      let count = 0;

      for (let y = by; y < bEndY; y++) {
        for (let x = bx; x < bEndX; x++) {
          if (getRegionMaskAlpha(x, y, region) < 0.2) continue;
          const idx = y * rowStride + x * 4;
          sumR += pixels[idx];
          sumG += pixels[idx + 1];
          sumB += pixels[idx + 2];
          sumA += pixels[idx + 3];
          count++;
        }
      }

      if (count === 0) continue;
      const avgR = (sumR / count + 0.5) | 0;
      const avgG = (sumG / count + 0.5) | 0;
      const avgB = (sumB / count + 0.5) | 0;
      const avgA = (sumA / count + 0.5) | 0;

      for (let y = by; y < bEndY; y++) {
        for (let x = bx; x < bEndX; x++) {
          const alpha = getRegionMaskAlpha(x, y, region);
          if (alpha <= 0) continue;
          const idx = y * rowStride + x * 4;
          if (alpha >= 0.99) {
            pixels[idx] = avgR;
            pixels[idx + 1] = avgG;
            pixels[idx + 2] = avgB;
            pixels[idx + 3] = avgA;
          } else {
            const inv = 1 - alpha;
            pixels[idx] = (pixels[idx] * inv + avgR * alpha + 0.5) | 0;
            pixels[idx + 1] = (pixels[idx + 1] * inv + avgG * alpha + 0.5) | 0;
            pixels[idx + 2] = (pixels[idx + 2] * inv + avgB * alpha + 0.5) | 0;
            pixels[idx + 3] = (pixels[idx + 3] * inv + avgA * alpha + 0.5) | 0;
          }
        }
      }
    }
  }
}

function boxBlurHorizontal(
  src: Uint8Array,
  dst: Uint8Array,
  patchW: number,
  patchH: number,
  radius: number,
): void {
  const rowBytes = patchW * 4;
  const fullWin = radius * 2 + 1;
  const fullInv = 1 / fullWin;
  const hasInterior = patchW > fullWin;

  for (let y = 0; y < patchH; y++) {
    const rowOffset = y * rowBytes;
    let accR = 0;
    let accG = 0;
    let accB = 0;
    let accA = 0;
    let winCount = 0;

    // Preload [0 .. radius - 1] so x = 0 adds (x + radius) cleanly.
    const preloadEnd = Math.min(patchW, radius);
    for (let ix = 0; ix < preloadEnd; ix++) {
      const idx = rowOffset + ix * 4;
      accR += src[idx];
      accG += src[idx + 1];
      accB += src[idx + 2];
      accA += src[idx + 3];
      winCount++;
    }

    if (!hasInterior) {
      for (let x = 0; x < patchW; x++) {
        const addX = x + radius;
        if (addX < patchW) {
          const idx = rowOffset + addX * 4;
          accR += src[idx];
          accG += src[idx + 1];
          accB += src[idx + 2];
          accA += src[idx + 3];
          winCount++;
        }
        const remX = x - radius - 1;
        if (remX >= 0) {
          const idx = rowOffset + remX * 4;
          accR -= src[idx];
          accG -= src[idx + 1];
          accB -= src[idx + 2];
          accA -= src[idx + 3];
          winCount--;
        }
        const dstIdx = rowOffset + x * 4;
        const inv = 1 / winCount;
        dst[dstIdx] = (accR * inv + 0.5) | 0;
        dst[dstIdx + 1] = (accG * inv + 0.5) | 0;
        dst[dstIdx + 2] = (accB * inv + 0.5) | 0;
        dst[dstIdx + 3] = (accA * inv + 0.5) | 0;
      }
      continue;
    }

    // Left ramp: x in [0 .. radius] (window grows up to fullWin).
    let dstIdx = rowOffset;
    let addIdx = rowOffset + radius * 4;
    for (let x = 0; x <= radius; x++) {
      accR += src[addIdx];
      accG += src[addIdx + 1];
      accB += src[addIdx + 2];
      accA += src[addIdx + 3];
      winCount++;
      addIdx += 4;

      const inv = 1 / winCount;
      dst[dstIdx] = (accR * inv + 0.5) | 0;
      dst[dstIdx + 1] = (accG * inv + 0.5) | 0;
      dst[dstIdx + 2] = (accB * inv + 0.5) | 0;
      dst[dstIdx + 3] = (accA * inv + 0.5) | 0;
      dstIdx += 4;
    }

    // Interior: x in [radius + 1 .. patchW - radius - 1] (constant fullWin, branch-free).
    let remIdx = rowOffset;
    const interiorEndX = patchW - radius;
    for (let x = radius + 1; x < interiorEndX; x++) {
      accR += src[addIdx] - src[remIdx];
      accG += src[addIdx + 1] - src[remIdx + 1];
      accB += src[addIdx + 2] - src[remIdx + 2];
      accA += src[addIdx + 3] - src[remIdx + 3];
      addIdx += 4;
      remIdx += 4;

      dst[dstIdx] = (accR * fullInv + 0.5) | 0;
      dst[dstIdx + 1] = (accG * fullInv + 0.5) | 0;
      dst[dstIdx + 2] = (accB * fullInv + 0.5) | 0;
      dst[dstIdx + 3] = (accA * fullInv + 0.5) | 0;
      dstIdx += 4;
    }

    // Right ramp: x in [patchW - radius .. patchW - 1] (window shrinks).
    for (let x = interiorEndX; x < patchW; x++) {
      accR -= src[remIdx];
      accG -= src[remIdx + 1];
      accB -= src[remIdx + 2];
      accA -= src[remIdx + 3];
      winCount--;
      remIdx += 4;

      const inv = 1 / winCount;
      dst[dstIdx] = (accR * inv + 0.5) | 0;
      dst[dstIdx + 1] = (accG * inv + 0.5) | 0;
      dst[dstIdx + 2] = (accB * inv + 0.5) | 0;
      dst[dstIdx + 3] = (accA * inv + 0.5) | 0;
      dstIdx += 4;
    }
  }
}

function boxBlurVertical(
  src: Uint8Array,
  dst: Uint8Array,
  colAcc: Int32Array,
  patchW: number,
  patchH: number,
  radius: number,
): void {
  const rowBytes = patchW * 4;
  const fullWin = radius * 2 + 1;
  const fullInv = 1 / fullWin;
  colAcc.fill(0);
  let colWinCount = 0;

  // Preload rows [0 .. radius - 1] so y = 0 adds (y + radius) cleanly.
  const preloadEndY = Math.min(patchH, radius);
  for (let iy = 0; iy < preloadEndY; iy++) {
    const rowBase = iy * rowBytes;
    for (let p = 0; p < rowBytes; p++) {
      colAcc[p] += src[rowBase + p];
    }
    colWinCount++;
  }

  if (patchH <= fullWin) {
    for (let y = 0; y < patchH; y++) {
      const addY = y + radius;
      if (addY < patchH) {
        const addBase = addY * rowBytes;
        for (let p = 0; p < rowBytes; p++) {
          colAcc[p] += src[addBase + p];
        }
        colWinCount++;
      }
      const remY = y - radius - 1;
      if (remY >= 0) {
        const remBase = remY * rowBytes;
        for (let p = 0; p < rowBytes; p++) {
          colAcc[p] -= src[remBase + p];
        }
        colWinCount--;
      }
      const dstBase = y * rowBytes;
      const inv = 1 / colWinCount;
      for (let p = 0; p < rowBytes; p++) {
        dst[dstBase + p] = (colAcc[p] * inv + 0.5) | 0;
      }
    }
    return;
  }

  // Top ramp: y in [0 .. radius].
  let addBase = radius * rowBytes;
  let dstBase = 0;
  for (let y = 0; y <= radius; y++) {
    for (let p = 0; p < rowBytes; p++) {
      colAcc[p] += src[addBase + p];
    }
    colWinCount++;
    addBase += rowBytes;

    const inv = 1 / colWinCount;
    for (let p = 0; p < rowBytes; p++) {
      dst[dstBase + p] = (colAcc[p] * inv + 0.5) | 0;
    }
    dstBase += rowBytes;
  }

  // Interior: y in [radius + 1 .. patchH - radius - 1] (single linear pass, constant fullInv).
  let remBase = 0;
  const interiorEndY = patchH - radius;
  for (let y = radius + 1; y < interiorEndY; y++) {
    for (let p = 0; p < rowBytes; p++) {
      const v = colAcc[p] + src[addBase + p] - src[remBase + p];
      colAcc[p] = v;
      dst[dstBase + p] = (v * fullInv + 0.5) | 0;
    }
    addBase += rowBytes;
    remBase += rowBytes;
    dstBase += rowBytes;
  }

  // Bottom ramp: y in [patchH - radius .. patchH - 1].
  for (let y = interiorEndY; y < patchH; y++) {
    for (let p = 0; p < rowBytes; p++) {
      colAcc[p] -= src[remBase + p];
    }
    colWinCount--;
    remBase += rowBytes;

    const inv = 1 / colWinCount;
    for (let p = 0; p < rowBytes; p++) {
      dst[dstBase + p] = (colAcc[p] * inv + 0.5) | 0;
    }
    dstBase += rowBytes;
  }
}

/**
 * 3-pass separable box blur approximating a true Gaussian blur inside the bounded patch,
 * copying only masked pixels back into the destination buffer.
 */
export function applyBlurToPixels(
  pixels: Uint8ClampedArray,
  imgWidth: number,
  imgHeight: number,
  region: RedactionRegion,
): void {
  const bounds = computeRegionBounds(region, imgWidth, imgHeight);
  const radius = strengthToBlurRadius(region.strength);

  // Include padding around bounds so edge blurs blend naturally without artificial borders
  const padX0 = Math.max(0, bounds.x - radius);
  const padY0 = Math.max(0, bounds.y - radius);
  const padX1 = Math.min(imgWidth, bounds.x + bounds.width + radius);
  const padY1 = Math.min(imgHeight, bounds.y + bounds.height + radius);
  const patchW = padX1 - padX0;
  const patchH = padY1 - padY0;
  if (patchW <= 0 || patchH <= 0) return;

  const patchRowBytes = patchW * 4;
  const src = new Uint8Array(patchRowBytes * patchH);
  for (let py = 0; py < patchH; py++) {
    const globalRow = ((padY0 + py) * imgWidth + padX0) * 4;
    src.set(pixels.subarray(globalRow, globalRow + patchRowBytes), py * patchRowBytes);
  }
  const tmp = new Uint8Array(src.length);
  const colAcc = new Int32Array(patchRowBytes);

  // Use 2 passes at lighter strength so letter silhouettes stay naturally frosted instead of washing out solid white.
  const passes = region.strength <= 40 ? 2 : 3;
  for (let pass = 0; pass < passes; pass++) {
    boxBlurHorizontal(src, tmp, patchW, patchH, radius);
    boxBlurVertical(tmp, src, colAcc, patchW, patchH, radius);
  }

  const maxX = Math.min(imgWidth, bounds.x + bounds.width);
  const maxY = Math.min(imgHeight, bounds.y + bounds.height);

  if (region.shape === 'rect') {
    const x0 = Math.max(bounds.x, Math.ceil(region.x));
    const x1 = Math.min(maxX, Math.ceil(region.x + region.width));
    const y0 = Math.max(bounds.y, Math.ceil(region.y));
    const y1 = Math.min(maxY, Math.ceil(region.y + region.height));
    const feather = Math.max(
      2,
      Math.min(radius * 1.4, Math.min(region.width, region.height) * 0.22),
    );
    for (let y = y0; y < y1; y++) {
      const distY = Math.min(y - y0 + 0.5, y1 - y - 0.5);
      const ay = smoothStep01(distY / feather);
      for (let x = x0; x < x1; x++) {
        const distX = Math.min(x - x0 + 0.5, x1 - x - 0.5);
        const alpha = ay * smoothStep01(distX / feather);
        if (alpha <= 0) continue;
        const srcIdx = ((y - padY0) * patchW + (x - padX0)) * 4;
        const dstIdx = (y * imgWidth + x) * 4;
        if (alpha >= 0.99) {
          pixels[dstIdx] = src[srcIdx];
          pixels[dstIdx + 1] = src[srcIdx + 1];
          pixels[dstIdx + 2] = src[srcIdx + 2];
          pixels[dstIdx + 3] = src[srcIdx + 3];
        } else {
          const inv = 1 - alpha;
          pixels[dstIdx] = (pixels[dstIdx] * inv + src[srcIdx] * alpha + 0.5) | 0;
          pixels[dstIdx + 1] = (pixels[dstIdx + 1] * inv + src[srcIdx + 1] * alpha + 0.5) | 0;
          pixels[dstIdx + 2] = (pixels[dstIdx + 2] * inv + src[srcIdx + 2] * alpha + 0.5) | 0;
          pixels[dstIdx + 3] = (pixels[dstIdx + 3] * inv + src[srcIdx + 3] * alpha + 0.5) | 0;
        }
      }
    }
    return;
  }

  if (region.shape === 'ellipse') {
    const rx = region.width / 2;
    const ry = region.height / 2;
    if (rx <= 0 || ry <= 0) return;
    const cx = region.x + rx;
    const cy = region.y + ry;
    const featherNorm = Math.max(
      0.08,
      Math.min(0.32, (radius * 1.4) / Math.max(8, Math.min(rx, ry))),
    );
    const invRx = 1 / rx;
    const invRy = 1 / ry;
    const invFeatherNorm = 1 / featherNorm;
    for (let y = bounds.y; y < maxY; y++) {
      const ny = (y - cy) * invRy;
      const nySq = ny * ny;
      if (nySq > 1) continue;
      const srcRowBase = (y - padY0) * patchW - padX0;
      const dstRowBase = y * imgWidth;
      for (let x = bounds.x; x < maxX; x++) {
        const nx = (x - cx) * invRx;
        const distSq = nx * nx + nySq;
        if (distSq > 1) continue;
        const t = (1 - Math.sqrt(distSq)) * invFeatherNorm;
        const alpha = t >= 1 ? 1 : t <= 0 ? 0 : t * t * (3 - 2 * t);
        if (alpha <= 0) continue;
        const srcIdx = (srcRowBase + x) * 4;
        const dstIdx = (dstRowBase + x) * 4;
        if (alpha >= 0.99) {
          pixels[dstIdx] = src[srcIdx];
          pixels[dstIdx + 1] = src[srcIdx + 1];
          pixels[dstIdx + 2] = src[srcIdx + 2];
          pixels[dstIdx + 3] = src[srcIdx + 3];
        } else {
          const inv = 1 - alpha;
          pixels[dstIdx] = (pixels[dstIdx] * inv + src[srcIdx] * alpha + 0.5) | 0;
          pixels[dstIdx + 1] = (pixels[dstIdx + 1] * inv + src[srcIdx + 1] * alpha + 0.5) | 0;
          pixels[dstIdx + 2] = (pixels[dstIdx + 2] * inv + src[srcIdx + 2] * alpha + 0.5) | 0;
          pixels[dstIdx + 3] = (pixels[dstIdx + 3] * inv + src[srcIdx + 3] * alpha + 0.5) | 0;
        }
      }
    }
    return;
  }

  for (let y = bounds.y; y < maxY; y++) {
    const py = y - padY0;
    for (let x = bounds.x; x < maxX; x++) {
      const alpha = getRegionMaskAlpha(x, y, region);
      if (alpha <= 0) continue;
      const px = x - padX0;
      const srcIdx = (py * patchW + px) * 4;
      const dstIdx = (y * imgWidth + x) * 4;
      if (alpha >= 0.99) {
        pixels[dstIdx] = src[srcIdx];
        pixels[dstIdx + 1] = src[srcIdx + 1];
        pixels[dstIdx + 2] = src[srcIdx + 2];
        pixels[dstIdx + 3] = src[srcIdx + 3];
      } else {
        const inv = 1 - alpha;
        pixels[dstIdx] = (pixels[dstIdx] * inv + src[srcIdx] * alpha + 0.5) | 0;
        pixels[dstIdx + 1] = (pixels[dstIdx + 1] * inv + src[srcIdx + 1] * alpha + 0.5) | 0;
        pixels[dstIdx + 2] = (pixels[dstIdx + 2] * inv + src[srcIdx + 2] * alpha + 0.5) | 0;
        pixels[dstIdx + 3] = (pixels[dstIdx + 3] * inv + src[srcIdx + 3] * alpha + 0.5) | 0;
      }
    }
  }
}

export function applyRedactionsToPixels(
  pixels: Uint8ClampedArray,
  imgWidth: number,
  imgHeight: number,
  regions: readonly RedactionRegion[],
): void {
  for (const region of regions) {
    if (region.effect === 'solid') {
      applySolidRedactToPixels(pixels, imgWidth, imgHeight, region);
    } else if (region.effect === 'pixelate') {
      applyPixelateToPixels(pixels, imgWidth, imgHeight, region);
    } else {
      applyBlurToPixels(pixels, imgWidth, imgHeight, region);
    }
  }
}
