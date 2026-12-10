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

  for (let y = bounds.y; y < maxY; y++) {
    for (let x = bounds.x; x < maxX; x++) {
      const alpha = getRegionMaskAlpha(x, y, region);
      if (alpha <= 0) continue;
      const idx = (y * imgWidth + x) * 4;
      if (alpha >= 0.99) {
        pixels[idx] = sr;
        pixels[idx + 1] = sg;
        pixels[idx + 2] = sb;
        pixels[idx + 3] = 255;
      } else {
        const inv = 1 - alpha;
        pixels[idx] = Math.round(pixels[idx] * inv + sr * alpha);
        pixels[idx + 1] = Math.round(pixels[idx + 1] * inv + sg * alpha);
        pixels[idx + 2] = Math.round(pixels[idx + 2] * inv + sb * alpha);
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
          const idx = (y * imgWidth + x) * 4;
          sumR += pixels[idx];
          sumG += pixels[idx + 1];
          sumB += pixels[idx + 2];
          sumA += pixels[idx + 3];
          count++;
        }
      }

      if (count === 0) continue;
      const avgR = Math.round(sumR / count);
      const avgG = Math.round(sumG / count);
      const avgB = Math.round(sumB / count);
      const avgA = Math.round(sumA / count);

      for (let y = by; y < bEndY; y++) {
        for (let x = bx; x < bEndX; x++) {
          const alpha = getRegionMaskAlpha(x, y, region);
          if (alpha <= 0) continue;
          const idx = (y * imgWidth + x) * 4;
          if (alpha >= 0.99) {
            pixels[idx] = avgR;
            pixels[idx + 1] = avgG;
            pixels[idx + 2] = avgB;
            pixels[idx + 3] = avgA;
          } else {
            const inv = 1 - alpha;
            pixels[idx] = Math.round(pixels[idx] * inv + avgR * alpha);
            pixels[idx + 1] = Math.round(pixels[idx + 1] * inv + avgG * alpha);
            pixels[idx + 2] = Math.round(pixels[idx + 2] * inv + avgB * alpha);
            pixels[idx + 3] = Math.round(pixels[idx + 3] * inv + avgA * alpha);
          }
        }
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

  const src = new Uint8ClampedArray(patchW * patchH * 4);
  for (let py = 0; py < patchH; py++) {
    const globalRow = ((padY0 + py) * imgWidth + padX0) * 4;
    src.set(pixels.subarray(globalRow, globalRow + patchW * 4), py * patchW * 4);
  }
  const tmp = new Uint8ClampedArray(src.length);

  for (let pass = 0; pass < 3; pass++) {
    // Horizontal pass
    for (let y = 0; y < patchH; y++) {
      const rowBase = y * patchW;
      let accR = 0;
      let accG = 0;
      let accB = 0;
      let accA = 0;
      let winCount = 0;

      const initEnd = Math.min(patchW - 1, radius);
      for (let ix = 0; ix <= initEnd; ix++) {
        const idx = (rowBase + ix) * 4;
        accR += src[idx];
        accG += src[idx + 1];
        accB += src[idx + 2];
        accA += src[idx + 3];
        winCount++;
      }

      for (let x = 0; x < patchW; x++) {
        const dstIdx = (rowBase + x) * 4;
        tmp[dstIdx] = Math.round(accR / winCount);
        tmp[dstIdx + 1] = Math.round(accG / winCount);
        tmp[dstIdx + 2] = Math.round(accB / winCount);
        tmp[dstIdx + 3] = Math.round(accA / winCount);

        const addX = x + radius + 1;
        if (addX < patchW) {
          const idx = (rowBase + addX) * 4;
          accR += src[idx];
          accG += src[idx + 1];
          accB += src[idx + 2];
          accA += src[idx + 3];
          winCount++;
        }
        const remX = x - radius;
        if (remX >= 0) {
          const idx = (rowBase + remX) * 4;
          accR -= src[idx];
          accG -= src[idx + 1];
          accB -= src[idx + 2];
          accA -= src[idx + 3];
          winCount--;
        }
      }
    }

    // Vertical pass
    for (let x = 0; x < patchW; x++) {
      let accR = 0;
      let accG = 0;
      let accB = 0;
      let accA = 0;
      let winCount = 0;

      const initEnd = Math.min(patchH - 1, radius);
      for (let iy = 0; iy <= initEnd; iy++) {
        const idx = (iy * patchW + x) * 4;
        accR += tmp[idx];
        accG += tmp[idx + 1];
        accB += tmp[idx + 2];
        accA += tmp[idx + 3];
        winCount++;
      }

      for (let y = 0; y < patchH; y++) {
        const dstIdx = (y * patchW + x) * 4;
        src[dstIdx] = Math.round(accR / winCount);
        src[dstIdx + 1] = Math.round(accG / winCount);
        src[dstIdx + 2] = Math.round(accB / winCount);
        src[dstIdx + 3] = Math.round(accA / winCount);

        const addY = y + radius + 1;
        if (addY < patchH) {
          const idx = (addY * patchW + x) * 4;
          accR += tmp[idx];
          accG += tmp[idx + 1];
          accB += tmp[idx + 2];
          accA += tmp[idx + 3];
          winCount++;
        }
        const remY = y - radius;
        if (remY >= 0) {
          const idx = (remY * patchW + x) * 4;
          accR -= tmp[idx];
          accG -= tmp[idx + 1];
          accB -= tmp[idx + 2];
          accA -= tmp[idx + 3];
          winCount--;
        }
      }
    }
  }

  const maxX = Math.min(imgWidth, bounds.x + bounds.width);
  const maxY = Math.min(imgHeight, bounds.y + bounds.height);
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
        pixels[dstIdx] = Math.round(pixels[dstIdx] * inv + src[srcIdx] * alpha);
        pixels[dstIdx + 1] = Math.round(pixels[dstIdx + 1] * inv + src[srcIdx + 1] * alpha);
        pixels[dstIdx + 2] = Math.round(pixels[dstIdx + 2] * inv + src[srcIdx + 2] * alpha);
        pixels[dstIdx + 3] = Math.round(pixels[dstIdx + 3] * inv + src[srcIdx + 3] * alpha);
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
