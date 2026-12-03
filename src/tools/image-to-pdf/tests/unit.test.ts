/**
 * Unit tests for Image to PDF validation, EXIF parsing, layout geometry, and sanitization.
 */

import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CONVERSION_CONFIG,
  MAX_DIMENSION_PX,
  MAX_FILES_PER_BATCH,
  MAX_IMAGE_BYTES,
  MAX_PIXEL_COUNT,
  detectImageMagicMime,
  getMarginPoints,
  isDuplicateImageMeta,
  normalizeBackgroundHex,
  pixelsToPdfPoints,
  readJpegExifOrientation,
  resolveImagePlacement,
  resolvePageDimensions,
  sanitizePdfFilename,
  validateBatchCapacity,
  validateImageBuffer,
  validateImageDimensions,
  validateImageFileMeta,
} from '../engine';
import { ImageToPdfError } from '../types';

describe('image-to-pdf validation and magic bytes', () => {
  it('detects authentic JPEG, PNG, and WebP container signatures', () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1]);
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
    const webp = new Uint8Array([
      0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
    ]);
    const gif = new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0, 0, 0, 0, 0, 0]);

    expect(detectImageMagicMime(jpeg)).toBe('image/jpeg');
    expect(detectImageMagicMime(png)).toBe('image/png');
    expect(detectImageMagicMime(webp)).toBe('image/webp');
    expect(detectImageMagicMime(gif)).toBeNull();
  });

  it('rejects empty, oversized, and unsupported file metadata', () => {
    expect(() => validateImageFileMeta({ name: 'empty.jpg', size: 0, type: 'image/jpeg' })).toThrow(
      ImageToPdfError,
    );
    expect(() =>
      validateImageFileMeta({ name: 'huge.png', size: MAX_IMAGE_BYTES + 1, type: 'image/png' }),
    ).toThrow(/20 MB/);
    expect(() =>
      validateImageFileMeta({ name: 'vector.svg', size: 1024, type: 'image/svg+xml' }),
    ).toThrow(/unsupported/i);
  });

  it('rejects mismatched magic bytes inside valid extension', () => {
    const fakePng = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
    expect(() => validateImageBuffer(fakePng.buffer, 'fake.png')).toThrow(/not a valid/i);
  });

  it('enforces pixel, dimension, and batch capacity limits', () => {
    expect(() => validateImageDimensions(MAX_DIMENSION_PX + 1, 500, 'wide.jpg')).toThrow(
      /8192×8192/,
    );
    expect(() => validateImageDimensions(6000, 5000, 'huge.png')).toThrow(/25 MP/);
    expect(() => validateBatchCapacity(MAX_FILES_PER_BATCH, 1000, 1, 500)).toThrow(/50 images/);
  });

  it('identifies duplicate files by normalized name and byte size', () => {
    expect(
      isDuplicateImageMeta([{ name: 'Receipt.JPG', size: 4096 }], {
        name: 'receipt.jpg',
        size: 4096,
      }),
    ).toBe(true);
    expect(
      isDuplicateImageMeta([{ name: 'receipt.jpg', size: 4096 }], {
        name: 'receipt.jpg',
        size: 4097,
      }),
    ).toBe(false);
  });
});

describe('image-to-pdf layout, margins, orientation, and EXIF', () => {
  it('resolves A4, Letter, Legal, and Fit-to-Image page sizes with Auto orientation', () => {
    const a4Portrait = resolvePageDimensions('a4', 'auto', 800, 1200);
    expect(a4Portrait).toEqual({ widthPt: 595.28, heightPt: 841.89, orientation: 'portrait' });

    const a4Landscape = resolvePageDimensions('a4', 'auto', 1600, 900);
    expect(a4Landscape).toEqual({ widthPt: 841.89, heightPt: 595.28, orientation: 'landscape' });

    const letterPortrait = resolvePageDimensions('letter', 'portrait', 1600, 900);
    expect(letterPortrait).toEqual({ widthPt: 612, heightPt: 792, orientation: 'portrait' });

    const legalLandscape = resolvePageDimensions('legal', 'landscape', 800, 1200);
    expect(legalLandscape).toEqual({ widthPt: 1008, heightPt: 612, orientation: 'landscape' });

    const fitToImg = resolvePageDimensions('fit-to-image', 'auto', 800, 400, 'none');
    expect(fitToImg.widthPt).toBe(pixelsToPdfPoints(800));
    expect(fitToImg.heightPt).toBe(pixelsToPdfPoints(400));
    expect(fitToImg.orientation).toBe('landscape');
  });

  it('computes Fit to Page without cropping and Fill Page with centered cropping', () => {
    const fit = resolveImagePlacement(595.28, 841.89, 18, 1600, 900, 'fit');
    expect(fit.wasCropped).toBe(false);
    expect(fit.cropWidth).toBe(1600);
    expect(fit.cropHeight).toBe(900);
    expect(fit.drawWidthPt).toBeCloseTo(595.28 - 36, 2);

    const fill = resolveImagePlacement(595.28, 841.89, 18, 1600, 900, 'fill');
    expect(fill.wasCropped).toBe(true);
    expect(fill.cropWidth).toBeLessThan(1600);
    expect(fill.cropX).toBeGreaterThan(0);
    expect(fill.drawWidthPt).toBeCloseTo(595.28 - 36, 2);
    expect(fill.drawHeightPt).toBeCloseTo(841.89 - 36, 2);
  });

  it('parses JPEG EXIF orientation tag and returns 1 for non-EXIF buffers', () => {
    expect(readJpegExifOrientation(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toBe(1);
    // Synthetic JPEG with APP1 EXIF Orientation = 6 (rotated 90 CW)
    const exifJpeg = new Uint8Array([
      0xff,
      0xd8, // SOI
      0xff,
      0xe1,
      0x00,
      0x1e, // APP1 length 30
      0x45,
      0x78,
      0x69,
      0x66,
      0x00,
      0x00, // Exif\0\0
      0x4d,
      0x4d,
      0x00,
      0x2a,
      0x00,
      0x00,
      0x00,
      0x08, // Big-endian TIFF header
      0x00,
      0x01, // 1 IFD entry
      0x01,
      0x12,
      0x00,
      0x03,
      0x00,
      0x00,
      0x00,
      0x01,
      0x00,
      0x06,
      0x00,
      0x00, // Orientation=6
      0xff,
      0xd9,
    ]);
    expect(readJpegExifOrientation(exifJpeg)).toBe(6);
  });

  it('normalizes margin presets, background colors, and PDF filenames', () => {
    expect(DEFAULT_CONVERSION_CONFIG.pageSize).toBe('a4');
    expect(getMarginPoints('none')).toBe(0);
    expect(getMarginPoints('small')).toBe(18);
    expect(getMarginPoints('medium')).toBe(36);
    expect(getMarginPoints('large')).toBe(54);

    expect(normalizeBackgroundHex('#1E293B')).toMatchObject({ hex: '#1e293b' });
    expect(normalizeBackgroundHex('invalid')).toEqual({ hex: '#ffffff', r: 1, g: 1, b: 1 });

    expect(sanitizePdfFilename('  my scans ')).toBe('my scans.pdf');
    expect(sanitizePdfFilename('report.PDF')).toBe('report.pdf');
    expect(sanitizePdfFilename('../../../')).toBe('ahadex-images.pdf');
    expect(sanitizePdfFilename('')).toBe('ahadex-images.pdf');
    expect(MAX_PIXEL_COUNT).toBe(25_000_000);
  });
});
