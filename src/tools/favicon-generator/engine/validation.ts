/**
 * Binary magic-byte validation and dimension safeguards for AHADEX Favicon Generator.
 */

import {
  FaviconEngineError,
  MAX_FAVICON_DIMENSION,
  MAX_FAVICON_FILE_BYTES,
  MAX_FAVICON_PIXELS,
  type SupportedSourceFormat,
  type ValidatedSourceImage,
} from '../types';
import { hasPngSignature } from './ico-encoder';
import { validateAndSanitizeSvgText } from './svg-sanitizer';

export function hasJpegSignature(bytes: Uint8Array): boolean {
  return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
}

const utf8Decoder = new TextDecoder('utf-8', { fatal: false });

export function detectImageMagicFormat(bytes: Uint8Array): SupportedSourceFormat | null {
  if (hasPngSignature(bytes)) return 'png';
  if (hasJpegSignature(bytes)) return 'jpeg';

  // Inspect leading UTF-8 prefix for SVG (<svg or <?xml ... <svg)
  const probeLen = Math.min(bytes.length, 4096);
  const head = utf8Decoder
    .decode(bytes.subarray(0, probeLen))
    .replace(/^\uFEFF/, '')
    .trimStart();

  if (/^<(?:svg|\?xml|!--)/i.test(head) && /<svg\b/i.test(head)) {
    return 'svg';
  }
  return null;
}

export function validateFaviconBytes(
  bytes: Uint8Array,
  fileName: string,
  mimeType: string,
): ValidatedSourceImage {
  if (bytes.byteLength === 0) {
    throw new FaviconEngineError('EMPTY_FILE', `${fileName} is empty (0 bytes).`);
  }

  if (bytes.byteLength > MAX_FAVICON_FILE_BYTES) {
    throw new FaviconEngineError(
      'FILE_TOO_LARGE',
      `${fileName} exceeds the 10 MB maximum file size limit.`,
    );
  }

  const lowerName = fileName.toLowerCase();
  const lowerMime = mimeType.toLowerCase();
  const detected = detectImageMagicFormat(bytes);

  if (!detected) {
    const claimedSupported =
      lowerName.endsWith('.png') ||
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg') ||
      lowerName.endsWith('.svg') ||
      lowerMime === 'image/png' ||
      lowerMime === 'image/jpeg' ||
      lowerMime === 'image/svg+xml';

    if (claimedSupported) {
      throw new FaviconEngineError(
        'INVALID_IMAGE_HEADER',
        `${fileName} does not contain valid PNG, JPEG, or SVG binary headers.`,
      );
    }

    throw new FaviconEngineError(
      'UNSUPPORTED_FORMAT',
      `${fileName} is not a supported format. Upload PNG, JPG/JPEG, or SVG.`,
    );
  }

  if (detected === 'svg') {
    const svgText = utf8Decoder.decode(bytes);
    const sanitized = validateAndSanitizeSvgText(svgText);
    return {
      format: 'svg',
      mime: 'image/svg+xml',
      bytes,
      sanitizedSvg: sanitized.cleanSvg,
    };
  }

  return {
    format: detected,
    mime: detected === 'png' ? 'image/png' : 'image/jpeg',
    bytes,
  };
}

export function validateDecodedDimensions(width: number, height: number): void {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new FaviconEngineError('DECODE_FAILED', 'Decoded image dimensions are zero or invalid.');
  }
  if (width > MAX_FAVICON_DIMENSION || height > MAX_FAVICON_DIMENSION) {
    throw new FaviconEngineError(
      'DIMENSIONS_TOO_LARGE',
      `Image dimensions (${width}×${height}) exceed the ${MAX_FAVICON_DIMENSION}px per-side limit.`,
    );
  }
  if (width * height > MAX_FAVICON_PIXELS) {
    throw new FaviconEngineError(
      'DIMENSIONS_TOO_LARGE',
      `Image resolution (${((width * height) / 1_000_000).toFixed(1)} MP) exceeds the 25 MP browser safety cap.`,
    );
  }
}

export function sanitizeHexColor(raw: string, fallback = '#ffffff'): string {
  const trimmed = raw.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed.toLowerCase() : fallback;
}
