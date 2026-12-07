/**
 * Security & malformed binary resilience tests for Image Metadata & EXIF Remover.
 */

import { describe, expect, it } from 'vitest';
import { inspectImageMetadata } from '../engine';
import { MAX_IMAGE_BYTES, MetadataEngineError } from '../types';

describe('image-metadata-remover security guards', () => {
  it('rejects SVG XSS payloads, HTML files, empty buffers, and oversized images', () => {
    expect(() => inspectImageMetadata(new Uint8Array(0), 'empty.jpg')).toThrow(MetadataEngineError);

    const svg = new TextEncoder().encode('<svg onload="alert(1)"><script>x()</script></svg>');
    expect(() => inspectImageMetadata(svg, 'disguised.png')).toThrow(/SVG/i);

    const html = new TextEncoder().encode('<!DOCTYPE html><html><body>bad</body></html>');
    expect(() => inspectImageMetadata(html, 'fake.jpg')).toThrow(MetadataEngineError);

    const huge = new Uint8Array(MAX_IMAGE_BYTES + 1);
    huge[0] = 0xff;
    huge[1] = 0xd8;
    huge[2] = 0xff;
    expect(() => inspectImageMetadata(huge, 'giant.jpg')).toThrow(/25 MB/);
  });

  it('guards against truncated JPEG/TIFF headers and circular IFD pointer loops without hanging', () => {
    // JPEG SOI + APP1 Exif + circular IFD0 offset pointing back to offset 8
    const maliciousTiff = new Uint8Array([
      0xff,
      0xd8,
      0xff,
      0xe1,
      0x00,
      0x20,
      0x45,
      0x78,
      0x69,
      0x66,
      0x00,
      0x00, // Exif\0\0
      0x49,
      0x49,
      0x2a,
      0x00,
      0x08,
      0x00,
      0x00,
      0x00, // Little-endian IFD0 @ 8
      0x01,
      0x00, // 1 entry
      0x69,
      0x87,
      0x04,
      0x00,
      0x01,
      0x00,
      0x00,
      0x00,
      0x08,
      0x00,
      0x00,
      0x00, // ExifIFD points back to 8!
      0x08,
      0x00,
      0x00,
      0x00, // Next IFD points back to 8!
      0xff,
      0xd9,
    ]);

    const report = inspectImageMetadata(maliciousTiff, 'loop.jpg');
    expect(report.format).toBe('jpeg');
    expect(report.hasExif).toBe(true);
  });
});
