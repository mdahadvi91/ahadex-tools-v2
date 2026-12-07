/**
 * Binary magic-byte signature validation for JPEG, PNG, and WebP images.
 * Rejects empty payloads, oversized files, SVGs/HTML disguises, and unsupported formats.
 */

import { MAX_IMAGE_BYTES, MetadataEngineError, type SupportedImageFormat } from '../types';

export interface DetectedImageSignature {
  readonly format: SupportedImageFormat;
  readonly mime: 'image/jpeg' | 'image/png' | 'image/webp';
}

const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

export function looksLikeSvgOrTextMarkup(bytes: Uint8Array): boolean {
  const sampleLen = Math.min(bytes.length, 512);
  let text = '';
  for (let i = 0; i < sampleLen; i++) {
    const b = bytes[i];
    if (b === 0) return false;
    text += String.fromCharCode(b);
  }
  const trimmed = text.trimStart().toLowerCase();
  return (
    trimmed.startsWith('<svg') ||
    trimmed.startsWith('<?xml') ||
    trimmed.startsWith('<!doctype') ||
    trimmed.startsWith('<html')
  );
}

export function detectImageSignature(bytes: Uint8Array): DetectedImageSignature {
  if (!bytes || bytes.length === 0) {
    throw new MetadataEngineError('EMPTY_FILE', 'The selected file is empty (0 bytes).');
  }

  if (bytes.length > MAX_IMAGE_BYTES) {
    throw new MetadataEngineError(
      'FILE_TOO_LARGE',
      'Image exceeds the 25 MB per-file local processing limit.',
    );
  }

  if (looksLikeSvgOrTextMarkup(bytes)) {
    throw new MetadataEngineError(
      'SVG_REJECTED',
      'SVG and text markup files are not supported by binary EXIF/chunk inspection.',
    );
  }

  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { format: 'jpeg', mime: 'image/jpeg' };
  }

  if (bytes.length >= 8 && PNG_SIG.every((byte, idx) => bytes[idx] === byte)) {
    return { format: 'png', mime: 'image/png' };
  }

  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return { format: 'webp', mime: 'image/webp' };
  }

  throw new MetadataEngineError(
    'UNSUPPORTED_FORMAT',
    'Unsupported file header. Please upload a valid JPEG, PNG, or WebP image.',
  );
}
