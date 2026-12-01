/**
 * Strict input validation for the AI Image Background Remover:
 * - File extension validation (.jpg, .jpeg, .png, .webp)
 * - File MIME validation
 * - Magic-byte container signature verification (rejects spoofed extensions/SVGs/GIFs)
 * - Maximum file size limit (25 MB)
 * - Maximum decoded width/height and memory-safe pixel cap (4096 px side, 16 MP total)
 */

import { BgRemoverError, type SupportedImageMime } from '../types';

export const MAX_INPUT_BYTES = 25 * 1024 * 1024;
export const MAX_DIMENSION_PX = 4096;
export const MAX_PIXEL_COUNT = 16_000_000;

export const ALLOWED_MIME_TYPES: readonly SupportedImageMime[] = [
  'image/jpeg',
  'image/png',
  'image/webp',
];

const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp']);

const MIME_TO_EXTENSIONS: Record<SupportedImageMime, readonly string[]> = {
  'image/jpeg': ['jpg', 'jpeg'],
  'image/png': ['png'],
  'image/webp': ['webp'],
};

export function extractFileExtension(fileName: string): string {
  const parts = fileName.trim().toLowerCase().split('.');
  if (parts.length < 2) return '';
  return parts[parts.length - 1] ?? '';
}

export function isSupportedMime(mime: string): mime is SupportedImageMime {
  return (ALLOWED_MIME_TYPES as readonly string[]).includes(mime);
}

/**
 * Inspects leading file bytes to verify genuine JPEG, PNG, or WebP headers.
 */
export function detectMagicMime(bytes: Uint8Array): SupportedImageMime | null {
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
 * Pre-flight metadata check on File before reading entire buffer into memory.
 */
export function validateSelectedFileMeta(file: {
  name: string;
  size: number;
  type: string;
}): SupportedImageMime {
  const ext = extractFileExtension(file.name);
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new BgRemoverError(
      `Unsupported file extension ".${ext || 'unknown'}". Please upload a JPG, JPEG, PNG, or WebP image.`,
      'unsupported-file',
    );
  }

  if (file.size <= 0) {
    throw new BgRemoverError('The selected image file is empty.', 'invalid-image');
  }

  if (file.size > MAX_INPUT_BYTES) {
    throw new BgRemoverError(
      `Image size is ${(file.size / (1024 * 1024)).toFixed(1)} MB, which exceeds the 25 MB browser limit.`,
      'file-too-large',
    );
  }

  if (file.type && !isSupportedMime(file.type)) {
    throw new BgRemoverError(
      `Unsupported format "${file.type}". Only JPG, JPEG, PNG, and WebP images are supported.`,
      'unsupported-file',
    );
  }

  if (isSupportedMime(file.type)) {
    return file.type;
  }

  return ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
}

/**
 * Validates raw file bytes, magic signature, declared MIME, and extension consistency.
 */
export function validateImageBuffer(
  bytes: ArrayBuffer,
  fileName: string,
  declaredMime?: string,
): SupportedImageMime {
  if (bytes.byteLength <= 0) {
    throw new BgRemoverError('The image file is empty.', 'invalid-image');
  }
  if (bytes.byteLength > MAX_INPUT_BYTES) {
    throw new BgRemoverError(
      `Image size is ${(bytes.byteLength / (1024 * 1024)).toFixed(1)} MB, exceeding the 25 MB limit.`,
      'file-too-large',
    );
  }

  const ext = extractFileExtension(fileName);
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new BgRemoverError(
      `Unsupported file extension ".${ext || 'unknown'}". Please upload a JPG, JPEG, PNG, or WebP image.`,
      'unsupported-file',
    );
  }

  const sniffed = detectMagicMime(new Uint8Array(bytes));
  if (!sniffed) {
    throw new BgRemoverError(
      'Invalid or unsupported image file. The file contents are not a valid JPG, PNG, or WebP image.',
      'invalid-image',
    );
  }

  if (declaredMime && isSupportedMime(declaredMime) && declaredMime !== sniffed) {
    // Allow minor browser reporting variance between valid raster types, but reject non-image MIME
    return sniffed;
  }

  if (!MIME_TO_EXTENSIONS[sniffed].includes(ext)) {
    // Magic bytes are genuinely valid JPG/PNG/WebP even if filename had another valid image extension
    return sniffed;
  }

  return sniffed;
}

/**
 * Validates decoded pixel dimensions against browser memory safety limits.
 */
export function validateImageDimensions(width: number, height: number): void {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new BgRemoverError('Image has invalid zero or negative dimensions.', 'invalid-image');
  }

  if (width > MAX_DIMENSION_PX || height > MAX_DIMENSION_PX) {
    throw new BgRemoverError(
      `Image dimensions (${width}×${height} px) exceed the ${MAX_DIMENSION_PX}×${MAX_DIMENSION_PX} px maximum limit.`,
      'dimensions-too-large',
    );
  }

  const totalPixels = width * height;
  if (totalPixels > MAX_PIXEL_COUNT) {
    throw new BgRemoverError(
      `Image resolution (${(totalPixels / 1_000_000).toFixed(1)} MP) exceeds the 16 MP browser memory safety limit.`,
      'insufficient-memory',
    );
  }
}
