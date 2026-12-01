/**
 * Transparent PNG encoder and genuine RGBA alpha verification helper.
 */

import { BgRemoverError } from '../types';

const PNG_MAGIC = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);

/**
 * Encodes an RGBA Uint8ClampedArray into genuine transparent PNG bytes.
 */
export async function encodeRgbaToPngBytes(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
): Promise<ArrayBuffer> {
  if (rgba.byteLength !== width * height * 4) {
    throw new BgRemoverError(
      'RGBA buffer size does not match image dimensions.',
      'png-export-failed',
    );
  }

  const clampedCopy = new Uint8ClampedArray(rgba.byteLength);
  clampedCopy.set(rgba);

  if (typeof OffscreenCanvas !== 'undefined') {
    const canvas = new OffscreenCanvas(width, height);
    try {
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new BgRemoverError('OffscreenCanvas 2D context unavailable.', 'png-export-failed');
      }
      ctx.putImageData(new ImageData(clampedCopy, width, height), 0, 0);
      const blob = await canvas.convertToBlob({ type: 'image/png' });
      return await blob.arrayBuffer();
    } catch (err) {
      if (err instanceof BgRemoverError) throw err;
      throw new BgRemoverError(
        `Failed to encode transparent PNG: ${err instanceof Error ? err.message : String(err)}`,
        'png-export-failed',
      );
    } finally {
      canvas.width = 0;
      canvas.height = 0;
    }
  }

  if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    try {
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new BgRemoverError('HTMLCanvasElement 2D context unavailable.', 'png-export-failed');
      }
      ctx.putImageData(new ImageData(clampedCopy, width, height), 0, 0);
      const blob: Blob | null = await new Promise((resolve) => {
        canvas.toBlob((b) => resolve(b), 'image/png');
      });
      if (!blob) {
        throw new BgRemoverError('Canvas PNG export returned an empty Blob.', 'png-export-failed');
      }
      return await blob.arrayBuffer();
    } catch (err) {
      if (err instanceof BgRemoverError) throw err;
      throw new BgRemoverError(
        `Failed to encode transparent PNG: ${err instanceof Error ? err.message : String(err)}`,
        'png-export-failed',
      );
    } finally {
      canvas.width = 0;
      canvas.height = 0;
    }
  }

  throw new BgRemoverError('No Canvas encoder available to generate PNG.', 'png-export-failed');
}

export interface PngHeaderInspection {
  readonly isPng: boolean;
  readonly width: number;
  readonly height: number;
  readonly bitDepth: number;
  readonly colorType: number;
  readonly hasAlphaChannel: boolean;
}

/**
 * Inspects PNG IHDR chunk directly to verify valid PNG container and RGBA alpha color type (6 or 4).
 */
export function inspectPngIhdr(pngBytes: ArrayBuffer): PngHeaderInspection {
  const bytes = new Uint8Array(pngBytes);
  if (bytes.byteLength < 29) {
    return { isPng: false, width: 0, height: 0, bitDepth: 0, colorType: 0, hasAlphaChannel: false };
  }
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (bytes[i] !== PNG_MAGIC[i]) {
      return {
        isPng: false,
        width: 0,
        height: 0,
        bitDepth: 0,
        colorType: 0,
        hasAlphaChannel: false,
      };
    }
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint32(16, false);
  const height = view.getUint32(20, false);
  const bitDepth = bytes[24];
  const colorType = bytes[25];
  const hasAlphaChannel = colorType === 6 || colorType === 4;

  return {
    isPng: true,
    width,
    height,
    bitDepth,
    colorType,
    hasAlphaChannel,
  };
}
