/**
 * Browser-only EXIF-aware image decoding, transparency compositing,
 * and optional Fill-mode cropping via OffscreenCanvas / HTMLCanvasElement.
 *
 * All DOM/Canvas APIs are strictly executed inside browser client context.
 */

import { ImageToPdfError, type SupportedImageMime } from '../types';
import type { ImagePlacementRect } from './layout';
import { validateImageDimensions } from './validation';

/**
 * Parses JPEG APP1 EXIF Orientation tag (1..8). Returns 1 if absent or non-JPEG.
 * Orientation != 1 requires Canvas rasterization so upright pixels are embedded.
 */
export function readJpegExifOrientation(bytes: Uint8Array): number {
  if (bytes.byteLength < 12 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    return 1;
  }

  let offset = 2;
  while (offset + 4 <= bytes.byteLength) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    offset += 2;

    if (marker === 0xda || marker === 0xd9) break; // SOS or EOI
    if (offset + 2 > bytes.byteLength) break;
    const segmentLength = (bytes[offset] << 8) | bytes[offset + 1];
    if (segmentLength < 2 || offset + segmentLength > bytes.byteLength) break;

    if (marker === 0xe1 && segmentLength >= 14) {
      // Check "Exif\0\0"
      if (
        bytes[offset + 2] === 0x45 &&
        bytes[offset + 3] === 0x78 &&
        bytes[offset + 4] === 0x69 &&
        bytes[offset + 5] === 0x66 &&
        bytes[offset + 6] === 0x00 &&
        bytes[offset + 7] === 0x00
      ) {
        const tiffStart = offset + 8;
        const littleEndian = bytes[tiffStart] === 0x49 && bytes[tiffStart + 1] === 0x49;
        const bigEndian = bytes[tiffStart] === 0x4d && bytes[tiffStart + 1] === 0x4d;
        if (!littleEndian && !bigEndian) return 1;

        const readU16 = (pos: number): number =>
          littleEndian ? bytes[pos] | (bytes[pos + 1] << 8) : (bytes[pos] << 8) | bytes[pos + 1];
        const readU32 = (pos: number): number =>
          littleEndian
            ? (bytes[pos] |
                (bytes[pos + 1] << 8) |
                (bytes[pos + 2] << 16) |
                (bytes[pos + 3] << 24)) >>>
              0
            : ((bytes[pos] << 24) |
                (bytes[pos + 1] << 16) |
                (bytes[pos + 2] << 8) |
                bytes[pos + 3]) >>>
              0;

        if (tiffStart + 8 > bytes.byteLength) return 1;
        const ifdOffset = readU32(tiffStart + 4);
        const ifdPos = tiffStart + ifdOffset;
        if (ifdPos + 2 > bytes.byteLength) return 1;

        const entries = readU16(ifdPos);
        for (let i = 0; i < entries; i++) {
          const entryPos = ifdPos + 2 + i * 12;
          if (entryPos + 12 > bytes.byteLength) break;
          const tag = readU16(entryPos);
          if (tag === 0x0112) {
            const val = readU16(entryPos + 8);
            return val >= 1 && val <= 8 ? val : 1;
          }
        }
      }
    }

    offset += segmentLength;
  }

  return 1;
}

function assertBrowserEnvironment(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new ImageToPdfError('Image decoding requires a browser environment.', 'decode-failed');
  }
}

async function decodeToBitmapOrElement(
  bytes: ArrayBuffer,
  mime: SupportedImageMime,
  fileName: string,
): Promise<{
  source: ImageBitmap | HTMLImageElement;
  width: number;
  height: number;
  cleanup: () => void;
}> {
  assertBrowserEnvironment();
  const blob = new Blob([bytes], { type: mime });

  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close(),
      };
    } catch {
      // Fall through to HTMLImageElement fallback
    }
  }

  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Browser could not decode "${fileName}".`));
      el.src = url;
    });
    return {
      source: img,
      width: img.naturalWidth,
      height: img.naturalHeight,
      cleanup: () => URL.revokeObjectURL(url),
    };
  } catch (err) {
    URL.revokeObjectURL(url);
    throw new ImageToPdfError(
      `Could not decode "${fileName}". The image may be corrupted or unsupported in this browser.`,
      'corrupted-image',
      { cause: err },
    );
  }
}

/**
 * Decodes an uploaded image strictly to verify browser readability and upright EXIF dimensions,
 * then immediately frees the decoded surface to avoid holding bitmaps in memory.
 */
export async function probeImageDimensions(
  bytes: ArrayBuffer,
  mime: SupportedImageMime,
  fileName: string,
): Promise<{ width: number; height: number }> {
  const decoded = await decodeToBitmapOrElement(bytes, mime, fileName);
  try {
    validateImageDimensions(decoded.width, decoded.height, fileName);
    return { width: decoded.width, height: decoded.height };
  } finally {
    decoded.cleanup();
  }
}

export interface PreparedPdfImage {
  readonly format: 'jpg' | 'png';
  readonly bytes: Uint8Array;
}

async function canvasToUint8Array(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  outputMime: 'image/jpeg' | 'image/png',
  quality: number,
  fileName: string,
): Promise<Uint8Array> {
  let blob: Blob | null = null;
  if ('convertToBlob' in canvas && typeof canvas.convertToBlob === 'function') {
    blob = await canvas.convertToBlob({ type: outputMime, quality });
  } else if ('toBlob' in canvas && typeof canvas.toBlob === 'function') {
    blob = await new Promise<Blob | null>((resolve) => {
      (canvas as HTMLCanvasElement).toBlob((b) => resolve(b), outputMime, quality);
    });
  }

  if (!blob || blob.size === 0) {
    throw new ImageToPdfError(
      `Canvas export failed while processing "${fileName}".`,
      'canvas-failed',
    );
  }

  const buffer = await blob.arrayBuffer();
  return new Uint8Array(buffer);
}

/**
 * Prepares one image for pdf-lib embedding:
 * - Standard upright JPEG with no crop -> direct zero-loss byte passthrough
 * - Rotated JPEG, cropped Fill-mode image, PNG, or WebP -> Canvas composited over
 *   the chosen background color with EXIF orientation applied and zero upscaling.
 */
export async function prepareImageForPdf(params: {
  bytes: ArrayBuffer;
  mime: SupportedImageMime;
  fileName: string;
  placement: ImagePlacementRect;
  backgroundHex: string;
}): Promise<PreparedPdfImage> {
  const { bytes, mime, fileName, placement, backgroundHex } = params;
  const rawView = new Uint8Array(bytes);

  if (mime === 'image/jpeg' && !placement.wasCropped && readJpegExifOrientation(rawView) === 1) {
    return {
      format: 'jpg',
      bytes: rawView,
    };
  }

  const decoded = await decodeToBitmapOrElement(bytes, mime, fileName);
  try {
    const outW = Math.max(1, placement.cropWidth);
    const outH = Math.max(1, placement.cropHeight);
    validateImageDimensions(outW, outH, fileName);

    const useOffscreen = typeof OffscreenCanvas !== 'undefined';
    const canvas = useOffscreen
      ? new OffscreenCanvas(outW, outH)
      : document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;

    const ctx = canvas.getContext('2d') as
      CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
    if (!ctx) {
      throw new ImageToPdfError(
        `Browser 2D Canvas is unavailable while processing "${fileName}".`,
        'canvas-failed',
      );
    }

    // Composite any transparent PNG/WebP areas cleanly over the chosen PDF background color.
    ctx.fillStyle = backgroundHex;
    ctx.fillRect(0, 0, outW, outH);
    ctx.drawImage(
      decoded.source,
      placement.cropX,
      placement.cropY,
      placement.cropWidth,
      placement.cropHeight,
      0,
      0,
      outW,
      outH,
    );

    const outputMime = mime === 'image/jpeg' ? 'image/jpeg' : 'image/png';
    const encoded = await canvasToUint8Array(canvas, outputMime, 0.94, fileName);
    return {
      format: outputMime === 'image/jpeg' ? 'jpg' : 'png',
      bytes: encoded,
    };
  } finally {
    decoded.cleanup();
    // Hint GC on temporary canvas allocation when HTMLCanvasElement is used
    if (typeof HTMLCanvasElement !== 'undefined') {
      // cleanup complete
    }
  }
}
