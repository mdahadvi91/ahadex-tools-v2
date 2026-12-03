/**
 * Strict validation, magic-byte container inspection, resource caps,
 * duplicate detection, and safe output filename sanitization for
 * Image to PDF Converter.
 */

import { ImageToPdfError, type SupportedImageMime } from '../types';

export const MAX_FILES_PER_BATCH = 50;
export const MAX_IMAGE_BYTES = 20 * 1024 * 1024; // 20 MB per image
export const MAX_TOTAL_BATCH_BYTES = 200 * 1024 * 1024; // 200 MB per batch
export const MAX_DIMENSION_PX = 8192;
export const MAX_PIXEL_COUNT = 25_000_000; // 25 MP per image

export const ALLOWED_MIME_TYPES: readonly SupportedImageMime[] = [
  'image/jpeg',
  'image/png',
  'image/webp',
];

const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp']);

export function extractFileExtension(fileName: string): string {
  const parts = fileName.trim().toLowerCase().split('.');
  if (parts.length < 2) return '';
  return parts[parts.length - 1] ?? '';
}

export function isSupportedMime(mime: string): mime is SupportedImageMime {
  return (ALLOWED_MIME_TYPES as readonly string[]).includes(mime);
}

/**
 * Inspects leading bytes to verify authentic JPEG, PNG, or WebP container headers.
 */
export function detectImageMagicMime(bytes: Uint8Array): SupportedImageMime | null {
  if (bytes.byteLength < 12) return null;

  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return 'image/jpeg';
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'image/png';
  }

  // WebP: "RIFF" .... "WEBP"
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }

  return null;
}

/**
 * Validates file metadata (extension, size, reported MIME) before full decoding.
 */
export function validateImageFileMeta(file: {
  name: string;
  size: number;
  type: string;
}): SupportedImageMime {
  const ext = extractFileExtension(file.name);
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new ImageToPdfError(
      `"${file.name}" has unsupported extension ".${ext || 'unknown'}". Supported formats: JPG, JPEG, PNG, WebP.`,
      'unsupported-file',
    );
  }

  if (file.size <= 0) {
    throw new ImageToPdfError(`"${file.name}" is an empty (0-byte) file.`, 'invalid-image');
  }

  if (file.size > MAX_IMAGE_BYTES) {
    throw new ImageToPdfError(
      `"${file.name}" is ${(file.size / (1024 * 1024)).toFixed(1)} MB, exceeding the 20 MB per-image limit.`,
      'file-too-large',
    );
  }

  if (file.type && !isSupportedMime(file.type)) {
    throw new ImageToPdfError(
      `"${file.name}" (${file.type}) is not a supported image format. Use JPG, PNG, or WebP.`,
      'unsupported-file',
    );
  }

  if (isSupportedMime(file.type)) {
    return file.type;
  }

  return ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
}

/**
 * Validates raw file bytes against size cap, filename extension, and magic-byte header.
 */
export function validateImageBuffer(bytes: ArrayBuffer, fileName: string): SupportedImageMime {
  if (bytes.byteLength <= 0) {
    throw new ImageToPdfError(`"${fileName}" contains 0 bytes.`, 'invalid-image');
  }
  if (bytes.byteLength > MAX_IMAGE_BYTES) {
    throw new ImageToPdfError(
      `"${fileName}" exceeds the 20 MB per-image browser limit.`,
      'file-too-large',
    );
  }

  const ext = extractFileExtension(fileName);
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new ImageToPdfError(
      `"${fileName}" has unsupported extension ".${ext || 'unknown'}".`,
      'unsupported-file',
    );
  }

  const sniffed = detectImageMagicMime(new Uint8Array(bytes));
  if (!sniffed) {
    throw new ImageToPdfError(
      `"${fileName}" is not a valid JPG, PNG, or WebP image (corrupted or unsupported file header).`,
      'invalid-image',
    );
  }

  return sniffed;
}

/**
 * Validates decoded pixel dimensions against memory-safety ceilings.
 */
export function validateImageDimensions(width: number, height: number, fileName = 'Image'): void {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new ImageToPdfError(
      `"${fileName}" decoded with invalid dimensions (${width}×${height}).`,
      'corrupted-image',
    );
  }

  if (width > MAX_DIMENSION_PX || height > MAX_DIMENSION_PX) {
    throw new ImageToPdfError(
      `"${fileName}" is ${width}×${height} px, exceeding the ${MAX_DIMENSION_PX}×${MAX_DIMENSION_PX} px maximum limit.`,
      'dimensions-too-large',
    );
  }

  const totalPixels = width * height;
  if (totalPixels > MAX_PIXEL_COUNT) {
    throw new ImageToPdfError(
      `"${fileName}" (${(totalPixels / 1_000_000).toFixed(1)} MP) exceeds the 25 MP browser memory safety limit.`,
      'memory-limit',
    );
  }
}

/**
 * Validates combined batch count and total bytes before accepting additional images.
 */
export function validateBatchCapacity(
  existingCount: number,
  existingTotalBytes: number,
  incomingCount: number,
  incomingTotalBytes: number,
): void {
  if (existingCount + incomingCount > MAX_FILES_PER_BATCH) {
    throw new ImageToPdfError(
      `Batch limit is ${MAX_FILES_PER_BATCH} images. Currently queued: ${existingCount}, attempted to add: ${incomingCount}.`,
      'batch-too-large',
    );
  }

  if (existingTotalBytes + incomingTotalBytes > MAX_TOTAL_BATCH_BYTES) {
    throw new ImageToPdfError(
      `Combined batch size exceeds the ${Math.round(MAX_TOTAL_BATCH_BYTES / (1024 * 1024))} MB safety limit.`,
      'batch-too-large',
    );
  }
}

export function isDuplicateImageMeta(
  existing: readonly { name: string; size: number }[],
  candidate: { name: string; size: number },
): boolean {
  const normName = candidate.name.trim().toLowerCase();
  return existing.some(
    (item) => item.name.trim().toLowerCase() === normName && item.size === candidate.size,
  );
}

/**
 * Sanitizes a user-provided output PDF filename and ensures ".pdf" suffix.
 */
export function sanitizePdfFilename(rawName: string): string {
  const cleaned = rawName
    .trim()
    .replace(/[\p{Cc}/\\?%*:|"<>]/gu, '-')
    .replace(/\.{2,}/g, '-');
  const withoutExt = cleaned
    .replace(/\.pdf$/i, '')
    .replace(/^[.-]+|[.-]+$/g, '')
    .trim();
  const base = withoutExt || 'ahadex-images';
  return `${base}.pdf`;
}
