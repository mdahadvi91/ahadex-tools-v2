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
  return Math.max(2, Math.round(2 + (clamped / 100) * 28));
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
  const fullWindow = radius * 2 + 1;
  const invFull = 1 / fullWindow;
  const steadyEndX = patchW - radius - 1;
  const radiusBytes = radius * 4;

  for (let y = 0; y < patchH; y++) {
    const rowOffset = y * rowBytes;
    let accR = 0;
    let accG = 0;
    let accB = 0;
    let accA = 0;
    let winCount = 0;

    const initEnd = Math.min(patchW - 1, radius);
    for (let ix = 0; ix <= initEnd; ix++) {
      const idx = rowOffset + ix * 4;
      accR += src[idx];
      accG += src[idx + 1];
      accB += src[idx + 2];
      accA += src[idx + 3];
      winCount++;
    }

    if (patchW > fullWindow + 1) {
      for (let x = 0; x <= radius; x++) {
        const dstIdx = rowOffset + x * 4;
        const inv = 1 / winCount;
        dst[dstIdx] = (accR * inv + 0.5) | 0;
        dst[dstIdx + 1] = (accG * inv + 0.5) | 0;
        dst[dstIdx + 2] = (accB * inv + 0.5) | 0;
        dst[dstIdx + 3] = (accA * inv + 0.5) | 0;

        const addIdx = rowOffset + (x + radius + 1) * 4;
        accR += src[addIdx];
        accG += src[addIdx + 1];
        accB += src[addIdx + 2];
        accA += src[addIdx + 3];
        winCount++;
      }

      let dstIdx = rowOffset + (radius + 1) * 4;
      let addIdx = dstIdx + radiusBytes + 4;
      let remIdx = rowOffset;
      const steadyEndByte = rowOffset + steadyEndX * 4;
      for (; dstIdx < steadyEndByte; dstIdx += 4, addIdx += 4, remIdx += 4) {
        dst[dstIdx] = (accR * invFull + 0.5) | 0;
        dst[dstIdx + 1] = (accG * invFull + 0.5) | 0;
        dst[dstIdx + 2] = (accB * invFull + 0.5) | 0;
        dst[dstIdx + 3] = (accA * invFull + 0.5) | 0;

        accR += src[addIdx] - src[remIdx];
        accG += src[addIdx + 1] - src[remIdx + 1];
        accB += src[addIdx + 2] - src[remIdx + 2];
        accA += src[addIdx + 3] - src[remIdx + 3];
      }

      for (let x = steadyEndX; x < patchW; x++) {
        const curDst = rowOffset + x * 4;
        const inv = 1 / winCount;
        dst[curDst] = (accR * inv + 0.5) | 0;
        dst[curDst + 1] = (accG * inv + 0.5) | 0;
        dst[curDst + 2] = (accB * inv + 0.5) | 0;
        dst[curDst + 3] = (accA * inv + 0.5) | 0;

        const addX = x + radius + 1;
        if (addX < patchW) {
          const idx = rowOffset + addX * 4;
          accR += src[idx];
          accG += src[idx + 1];
          accB += src[idx + 2];
          accA += src[idx + 3];
          winCount++;
        }
        const remX = x - radius;
        if (remX >= 0) {
          const idx = rowOffset + remX * 4;
          accR -= src[idx];
          accG -= src[idx + 1];
          accB -= src[idx + 2];
          accA -= src[idx + 3];
          winCount--;
        }
      }
    } else {
      for (let x = 0; x < patchW; x++) {
        const dstIdx = rowOffset + x * 4;
        const inv = 1 / winCount;
        dst[dstIdx] = (accR * inv + 0.5) | 0;
        dst[dstIdx + 1] = (accG * inv + 0.5) | 0;
        dst[dstIdx + 2] = (accB * inv + 0.5) | 0;
        dst[dstIdx + 3] = (accA * inv + 0.5) | 0;

        const addX = x + radius + 1;
        if (addX < patchW) {
          const idx = rowOffset + addX * 4;
          accR += src[idx];
          accG += src[idx + 1];
          accB += src[idx + 2];
          accA += src[idx + 3];
          winCount++;
        }
        const remX = x - radius;
        if (remX >= 0) {
          const idx = rowOffset + remX * 4;
          accR -= src[idx];
          accG -= src[idx + 1];
          accB -= src[idx + 2];
          accA -= src[idx + 3];
          winCount--;
        }
      }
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
  colAcc.fill(0);
  const initEndY = Math.min(patchH - 1, radius);
  let colWinCount = initEndY + 1;
  for (let iy = 0; iy <= initEndY; iy++) {
    const rowBase = iy * rowBytes;
    for (let p = 0; p < rowBytes; p += 4) {
      colAcc[p] += src[rowBase + p];
      colAcc[p + 1] += src[rowBase + p + 1];
      colAcc[p + 2] += src[rowBase + p + 2];
      colAcc[p + 3] += src[rowBase + p + 3];
    }
  }

  for (let y = 0; y < patchH; y++) {
    const dstBase = y * rowBytes;
    const inv = 1 / colWinCount;
    const addY = y + radius + 1;
    const remY = y - radius;

    if (addY < patchH && remY >= 0) {
      const addBase = addY * rowBytes;
      const remBase = remY * rowBytes;
      for (let p = 0; p < rowBytes; p += 4) {
        const a0 = colAcc[p];
        const a1 = colAcc[p + 1];
        const a2 = colAcc[p + 2];
        const a3 = colAcc[p + 3];
        dst[dstBase + p] = (a0 * inv + 0.5) | 0;
        dst[dstBase + p + 1] = (a1 * inv + 0.5) | 0;
        dst[dstBase + p + 2] = (a2 * inv + 0.5) | 0;
        dst[dstBase + p + 3] = (a3 * inv + 0.5) | 0;
        colAcc[p] = a0 + src[addBase + p] - src[remBase + p];
        colAcc[p + 1] = a1 + src[addBase + p + 1] - src[remBase + p + 1];
        colAcc[p + 2] = a2 + src[addBase + p + 2] - src[remBase + p + 2];
        colAcc[p + 3] = a3 + src[addBase + p + 3] - src[remBase + p + 3];
      }
    } else if (addY < patchH) {
      const addBase = addY * rowBytes;
      for (let p = 0; p < rowBytes; p += 4) {
        const a0 = colAcc[p];
        const a1 = colAcc[p + 1];
        const a2 = colAcc[p + 2];
        const a3 = colAcc[p + 3];
        dst[dstBase + p] = (a0 * inv + 0.5) | 0;
        dst[dstBase + p + 1] = (a1 * inv + 0.5) | 0;
        dst[dstBase + p + 2] = (a2 * inv + 0.5) | 0;
        dst[dstBase + p + 3] = (a3 * inv + 0.5) | 0;
        colAcc[p] = a0 + src[addBase + p];
        colAcc[p + 1] = a1 + src[addBase + p + 1];
        colAcc[p + 2] = a2 + src[addBase + p + 2];
        colAcc[p + 3] = a3 + src[addBase + p + 3];
      }
      colWinCount++;
    } else if (remY >= 0) {
      const remBase = remY * rowBytes;
      for (let p = 0; p < rowBytes; p += 4) {
        const a0 = colAcc[p];
        const a1 = colAcc[p + 1];
        const a2 = colAcc[p + 2];
        const a3 = colAcc[p + 3];
        dst[dstBase + p] = (a0 * inv + 0.5) | 0;
        dst[dstBase + p + 1] = (a1 * inv + 0.5) | 0;
        dst[dstBase + p + 2] = (a2 * inv + 0.5) | 0;
        dst[dstBase + p + 3] = (a3 * inv + 0.5) | 0;
        colAcc[p] = a0 - src[remBase + p];
        colAcc[p + 1] = a1 - src[remBase + p + 1];
        colAcc[p + 2] = a2 - src[remBase + p + 2];
        colAcc[p + 3] = a3 - src[remBase + p + 3];
      }
      colWinCount--;
    } else {
      for (let p = 0; p < rowBytes; p += 4) {
        dst[dstBase + p] = (colAcc[p] * inv + 0.5) | 0;
        dst[dstBase + p + 1] = (colAcc[p + 1] * inv + 0.5) | 0;
        dst[dstBase + p + 2] = (colAcc[p + 2] * inv + 0.5) | 0;
        dst[dstBase + p + 3] = (colAcc[p + 3] * inv + 0.5) | 0;
      }
    }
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

  for (let pass = 0; pass < 3; pass++) {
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
    const copyBytes = (x1 - x0) * 4;
    if (copyBytes > 0) {
      for (let y = y0; y < y1; y++) {
        const srcStart = ((y - padY0) * patchW + (x0 - padX0)) * 4;
        const dstStart = (y * imgWidth + x0) * 4;
        pixels.set(src.subarray(srcStart, srcStart + copyBytes), dstStart);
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
    for (let y = bounds.y; y < maxY; y++) {
      const ny = (y - cy) / ry;
      const rem = 1 - ny * ny;
      if (rem < 0) continue;
      const halfSpan = Math.sqrt(rem) * rx;
      let x0 = Math.max(bounds.x, Math.ceil(cx - halfSpan));
      let x1 = Math.min(maxX, Math.floor(cx + halfSpan) + 1);
      while (x0 < x1) {
        const nx = (x0 - cx) / rx;
        if (nx * nx + ny * ny <= 1) break;
        x0++;
      }
      while (x1 > x0) {
        const nx = (x1 - 1 - cx) / rx;
        if (nx * nx + ny * ny <= 1) break;
        x1--;
      }
      if (x1 > x0) {
        const copyBytes = (x1 - x0) * 4;
        const srcStart = ((y - padY0) * patchW + (x0 - padX0)) * 4;
        const dstStart = (y * imgWidth + x0) * 4;
        pixels.set(src.subarray(srcStart, srcStart + copyBytes), dstStart);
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
