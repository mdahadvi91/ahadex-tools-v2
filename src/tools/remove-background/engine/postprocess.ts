/**
 * Pure deterministic alpha mask postprocessing pipeline:
 * 1. Normalize raw U^2-Netp saliency scores safely to [0, 1].
 * 2. Upsample 320x320 mask to exact original image dimensions with bilinear interpolation.
 * 3. Apply edge-preserving feather smoothing (only softens boundary transitions without
 *    eroding solid foreground subject regions).
 * 4. Composite final RGBA buffer with real alpha transparency (0..255).
 */

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Normalizes saliency outputs to [0, 1] using min-max scaling when dynamic range exists.
 */
export function normalizeSaliencyMap(raw: Float32Array): Float32Array {
  const out = new Float32Array(raw.length);
  if (raw.length === 0) return out;

  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < raw.length; i++) {
    const v = raw[i];
    if (v < min) min = v;
    if (v > max) max = v;
  }

  const range = max - min;
  if (!Number.isFinite(range) || range < 1e-4) {
    for (let i = 0; i < raw.length; i++) {
      out[i] = clamp01(raw[i]);
    }
    return out;
  }

  const invRange = 1 / range;
  for (let i = 0; i < raw.length; i++) {
    out[i] = clamp01((raw[i] - min) * invRange);
  }
  return out;
}

/**
 * Smoothly upscales a single-channel [0, 1] mask from (srcW, srcH) to (dstW, dstH)
 * using pixel-center aligned bilinear interpolation.
 */
export function upscaleMaskBilinear(
  mask: Float32Array,
  srcW: number,
  srcH: number,
  dstW: number,
  dstH: number,
): Float32Array {
  if (srcW === dstW && srcH === dstH) {
    return new Float32Array(mask);
  }

  const out = new Float32Array(dstW * dstH);
  const scaleX = srcW / dstW;
  const scaleY = srcH / dstH;

  for (let dy = 0; dy < dstH; dy++) {
    const sy = Math.min(srcH - 1, Math.max(0, (dy + 0.5) * scaleY - 0.5));
    const y0 = Math.floor(sy);
    const y1 = Math.min(srcH - 1, y0 + 1);
    const fy = sy - y0;
    const row0 = y0 * srcW;
    const row1 = y1 * srcW;
    const dstRow = dy * dstW;

    for (let dx = 0; dx < dstW; dx++) {
      const sx = Math.min(srcW - 1, Math.max(0, (dx + 0.5) * scaleX - 0.5));
      const x0 = Math.floor(sx);
      const x1 = Math.min(srcW - 1, x0 + 1);
      const fx = sx - x0;

      const v00 = mask[row0 + x0];
      const v10 = mask[row0 + x1];
      const v01 = mask[row1 + x0];
      const v11 = mask[row1 + x1];

      const top = v00 + (v10 - v00) * fx;
      const bottom = v01 + (v11 - v01) * fx;
      out[dstRow + dx] = clamp01(top + (bottom - top) * fy);
    }
  }

  return out;
}

/**
 * Fast O(N) separable 1D horizontal + vertical box blur for gentle edge feathering.
 */
function boxBlurMask(
  mask: Float32Array,
  width: number,
  height: number,
  radius: number,
): Float32Array {
  const r = Math.max(1, Math.min(6, Math.round(radius)));
  const temp = new Float32Array(mask.length);
  const out = new Float32Array(mask.length);

  // Horizontal pass
  for (let y = 0; y < height; y++) {
    const rowOffset = y * width;
    let sum = 0;
    let count = 0;
    for (let kx = 0; kx <= Math.min(width - 1, r); kx++) {
      sum += mask[rowOffset + kx];
      count++;
    }
    for (let x = 0; x < width; x++) {
      temp[rowOffset + x] = sum / count;
      const leftIdx = x - r;
      if (leftIdx >= 0) {
        sum -= mask[rowOffset + leftIdx];
        count--;
      }
      const rightIdx = x + r + 1;
      if (rightIdx < width) {
        sum += mask[rowOffset + rightIdx];
        count++;
      }
    }
  }

  // Vertical pass
  for (let x = 0; x < width; x++) {
    let sum = 0;
    let count = 0;
    for (let ky = 0; ky <= Math.min(height - 1, r); ky++) {
      sum += temp[ky * width + x];
      count++;
    }
    for (let y = 0; y < height; y++) {
      out[y * width + x] = sum / count;
      const topIdx = y - r;
      if (topIdx >= 0) {
        sum -= temp[topIdx * width + x];
        count--;
      }
      const bottomIdx = y + r + 1;
      if (bottomIdx < height) {
        sum += temp[bottomIdx * width + x];
        count++;
      }
    }
  }

  return out;
}

/**
 * Refines an upsampled alpha mask: cleans near-zero background haze, sharpens
 * confident subject pixels so hair/clothes stay solid, and applies optional edge feathering
 * strictly along boundary transition pixels.
 */
export function refineAlphaMask(
  upscaled: Float32Array,
  width: number,
  height: number,
  featherRadius: number,
): Float32Array {
  const cleaned = new Float32Array(upscaled.length);
  for (let i = 0; i < upscaled.length; i++) {
    const v = upscaled[i];
    if (v <= 0.06) {
      cleaned[i] = 0;
    } else if (v >= 0.92) {
      cleaned[i] = 1;
    } else {
      // Smooth S-curve contrast refinement on transition band [0.06..0.92]
      const t = (v - 0.06) / (0.92 - 0.06);
      cleaned[i] = t * t * (3 - 2 * t);
    }
  }

  if (featherRadius <= 0.1 || width < 4 || height < 4) {
    return cleaned;
  }

  const blurred = boxBlurMask(cleaned, width, height, featherRadius);
  const refined = new Float32Array(cleaned.length);
  for (let i = 0; i < cleaned.length; i++) {
    const orig = cleaned[i];
    // Preserve solid interior foreground & pure background; blend smoothly on edges
    if (orig >= 0.96) {
      refined[i] = Math.max(orig, blurred[i]);
    } else if (orig <= 0.02) {
      refined[i] = 0;
    } else {
      refined[i] = clamp01(blurred[i]);
    }
  }
  return refined;
}

/**
 * Combines source RGBA pixels with the refined [0, 1] alpha mask.
 * Clears RGB channels where alpha == 0 so exported PNGs contain true transparency
 * with zero hidden background color leaks.
 */
export function applyAlphaMaskToRgba(
  sourceRgba: Uint8ClampedArray,
  alphaMask: Float32Array,
  width: number,
  height: number,
): { rgba: Uint8ClampedArray; transparentPixelRatio: number } {
  const pixelCount = width * height;
  const rgba = new Uint8ClampedArray(pixelCount * 4);
  let transparentCount = 0;

  for (let i = 0; i < pixelCount; i++) {
    const p = i * 4;
    const origAlpha = sourceRgba[p + 3] / 255;
    const combinedAlpha = clamp01(alphaMask[i] * origAlpha);
    const alphaByte = Math.round(combinedAlpha * 255);

    if (alphaByte === 0) {
      transparentCount++;
      rgba[p] = 0;
      rgba[p + 1] = 0;
      rgba[p + 2] = 0;
      rgba[p + 3] = 0;
    } else {
      rgba[p] = sourceRgba[p];
      rgba[p + 1] = sourceRgba[p + 1];
      rgba[p + 2] = sourceRgba[p + 2];
      rgba[p + 3] = alphaByte;
    }
  }

  return {
    rgba,
    transparentPixelRatio: pixelCount > 0 ? transparentCount / pixelCount : 0,
  };
}
