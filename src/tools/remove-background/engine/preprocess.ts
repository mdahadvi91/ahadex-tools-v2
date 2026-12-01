/**
 * Image decoding (with EXIF orientation handling) and U^2-Netp tensor preprocessing.
 */

import { BgRemoverError, type SupportedImageMime } from '../types';
import { U2NETP_IMAGENET_MEAN, U2NETP_IMAGENET_STD, U2NETP_INPUT_SIZE } from './model';
import { validateImageDimensions } from './validation';

interface CanvasSurface {
  canvas: OffscreenCanvas | HTMLCanvasElement;
  ctx: OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D;
}

function makeCanvas(width: number, height: number): CanvasSurface {
  if (typeof OffscreenCanvas !== 'undefined') {
    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      throw new BgRemoverError('OffscreenCanvas 2D context is unavailable.', 'insufficient-memory');
    }
    return { canvas, ctx };
  }

  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      throw new BgRemoverError(
        'HTMLCanvasElement 2D context is unavailable.',
        'insufficient-memory',
      );
    }
    return { canvas, ctx };
  }

  throw new BgRemoverError('No 2D Canvas API available in this browser.', 'insufficient-memory');
}

/**
 * Decodes an image buffer using native browser decoding while respecting EXIF orientation.
 */
export async function decodeImageWithExif(
  bytes: ArrayBuffer,
  mime: SupportedImageMime,
): Promise<ImageBitmap> {
  if (typeof createImageBitmap !== 'function') {
    throw new BgRemoverError('Browser createImageBitmap API is unavailable.', 'invalid-image');
  }

  const blob = new Blob([bytes], { type: mime });
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
  } catch {
    try {
      bitmap = await createImageBitmap(blob);
    } catch (err) {
      throw new BgRemoverError(
        `Could not decode image: ${err instanceof Error ? err.message : 'corrupted or unsupported image data'}.`,
        'invalid-image',
      );
    }
  }

  try {
    validateImageDimensions(bitmap.width, bitmap.height);
  } catch (err) {
    bitmap.close();
    throw err;
  }

  return bitmap;
}

/**
 * Converts a 320x320 RGBA Uint8ClampedArray into NCHW Float32Array [1, 3, 320, 320]
 * normalized with U^2-Netp ImageNet mean and standard deviation.
 */
export function rgbaToU2NetTensor(
  rgba: Uint8ClampedArray,
  width: number = U2NETP_INPUT_SIZE,
  height: number = U2NETP_INPUT_SIZE,
): Float32Array {
  const expectedPixels = width * height;
  if (rgba.byteLength !== expectedPixels * 4) {
    throw new BgRemoverError(
      `Preprocess pixel buffer length mismatch: expected ${expectedPixels * 4}, got ${rgba.byteLength}.`,
      'inference-failed',
    );
  }

  const tensor = new Float32Array(3 * expectedPixels);
  const [meanR, meanG, meanB] = U2NETP_IMAGENET_MEAN;
  const [stdR, stdG, stdB] = U2NETP_IMAGENET_STD;
  const gOffset = expectedPixels;
  const bOffset = expectedPixels * 2;
  const inv255 = 1 / 255;

  for (let i = 0; i < expectedPixels; i++) {
    const p = i * 4;
    tensor[i] = (rgba[p] * inv255 - meanR) / stdR;
    tensor[gOffset + i] = (rgba[p + 1] * inv255 - meanG) / stdG;
    tensor[bOffset + i] = (rgba[p + 2] * inv255 - meanB) / stdB;
  }

  return tensor;
}

/**
 * Extracts original RGBA pixels and resized 320x320 RGB NCHW Float32 tensor from an ImageBitmap.
 */
export function prepareInputsFromBitmap(bitmap: ImageBitmap): {
  width: number;
  height: number;
  originalRgba: Uint8ClampedArray;
  modelTensorData: Float32Array;
} {
  const width = bitmap.width;
  const height = bitmap.height;

  const origSurface = makeCanvas(width, height);
  let originalRgba: Uint8ClampedArray;
  try {
    origSurface.ctx.drawImage(bitmap, 0, 0, width, height);
    originalRgba = origSurface.ctx.getImageData(0, 0, width, height).data;
  } catch (err) {
    throw new BgRemoverError(
      `Insufficient browser memory while reading image pixels (${width}×${height}): ${err instanceof Error ? err.message : String(err)}`,
      'insufficient-memory',
    );
  } finally {
    origSurface.canvas.width = 0;
    origSurface.canvas.height = 0;
  }

  const modelSurface = makeCanvas(U2NETP_INPUT_SIZE, U2NETP_INPUT_SIZE);
  let modelRgba: Uint8ClampedArray;
  try {
    modelSurface.ctx.imageSmoothingEnabled = true;
    modelSurface.ctx.imageSmoothingQuality = 'high';
    modelSurface.ctx.drawImage(bitmap, 0, 0, U2NETP_INPUT_SIZE, U2NETP_INPUT_SIZE);
    modelRgba = modelSurface.ctx.getImageData(0, 0, U2NETP_INPUT_SIZE, U2NETP_INPUT_SIZE).data;
  } catch (err) {
    throw new BgRemoverError(
      `Failed to prepare model input tensor: ${err instanceof Error ? err.message : String(err)}`,
      'inference-failed',
    );
  } finally {
    modelSurface.canvas.width = 0;
    modelSurface.canvas.height = 0;
  }

  const modelTensorData = rgbaToU2NetTensor(modelRgba, U2NETP_INPUT_SIZE, U2NETP_INPUT_SIZE);

  return {
    width,
    height,
    originalRgba,
    modelTensorData,
  };
}
