/**
 * Security & malformed binary resilience tests for Image Metadata & EXIF Remover.
 */

import { describe, expect, it } from 'vitest';
import { inspectImageMetadata, stripImageMetadata } from '../engine';
import { stripWebpLossless } from '../engine/webp';
import { MAX_IMAGE_BYTES, MetadataEngineError } from '../types';
import { buildTestWebp } from './fixtures';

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
      0x22,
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

  it('strictly rejects truncated JPEG segments, invalid lengths, non-marker garbage, and missing SOS/EOI', async () => {
    // 1. Truncated segment length header (SOI + FF E1 + 1 byte)
    const truncLenHeader = new Uint8Array([0xff, 0xd8, 0xff, 0xe1, 0x00]);
    expect(() => inspectImageMetadata(truncLenHeader, 'trunc-hdr.jpg')).toThrow(
      MetadataEngineError,
    );

    // 2. Invalid segment length < 2
    const badSegLen = new Uint8Array([0xff, 0xd8, 0xff, 0xe1, 0x00, 0x01, 0xff, 0xd9]);
    expect(() => inspectImageMetadata(badSegLen, 'bad-len.jpg')).toThrow(MetadataEngineError);

    // 3. Segment length extends past EOF
    const pastEofSeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe1, 0x00, 0x40, 0x45, 0x78, 0x69, 0x66]);
    expect(() => inspectImageMetadata(pastEofSeg, 'past-eof.jpg')).toThrow(MetadataEngineError);
    await expect(
      stripImageMetadata(pastEofSeg, 'past-eof.jpg', {
        preserveColorProfile: false,
        autoBakeOrientation: false,
      }),
    ).rejects.toThrow(MetadataEngineError);

    // 4. Non-marker garbage before SOS
    const garbageBeforeSos = new Uint8Array([0xff, 0xd8, 0x12, 0x34, 0xff, 0xd9]);
    expect(() => inspectImageMetadata(garbageBeforeSos, 'garbage.jpg')).toThrow(
      MetadataEngineError,
    );

    // 5. Missing SOS/EOI terminator after valid APP0 segment
    const missingTerminator = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x04, 0x00, 0x00]);
    expect(() => inspectImageMetadata(missingTerminator, 'no-end.jpg')).toThrow(
      MetadataEngineError,
    );

    // 6. SOS scan truncated (missing EOI FF D9)
    const missingEoi = new Uint8Array([
      0xff, 0xd8, 0xff, 0xda, 0x00, 0x08, 0x01, 0x01, 0x00, 0x00, 0x3f, 0x00, 0xab, 0xcd,
    ]);
    expect(() => inspectImageMetadata(missingEoi, 'no-eoi.jpg')).toThrow(MetadataEngineError);
    await expect(
      stripImageMetadata(missingEoi, 'no-eoi.jpg', {
        preserveColorProfile: false,
        autoBakeOrientation: false,
      }),
    ).rejects.toThrow(MetadataEngineError);

    // 7. EOI without SOS image scan rejected by stripImageMetadata
    const eoiOnly = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    await expect(
      stripImageMetadata(eoiOnly, 'eoi-only.jpg', {
        preserveColorProfile: false,
        autoBakeOrientation: false,
      }),
    ).rejects.toThrow(MetadataEngineError);
  });

  it('strictly rejects malformed WebP RIFF lengths, truncated chunks, missing pad bytes, and missing image chunks', async () => {
    const validWebp = buildTestWebp({ withAlpha: true, animated: false });

    // 1. Mismatched RIFF declared size (larger than actual buffer)
    const oversizedRiff = new Uint8Array(validWebp);
    new DataView(oversizedRiff.buffer).setUint32(4, validWebp.length + 100, true);
    expect(() => inspectImageMetadata(oversizedRiff, 'oversized-riff.webp')).toThrow(
      MetadataEngineError,
    );
    expect(() => stripWebpLossless(oversizedRiff, false)).toThrow(MetadataEngineError);

    // 2. Truncated chunk payload (valid RIFF header sliced mid-chunk)
    const truncatedWithMatchingRiff = new Uint8Array(validWebp.subarray(0, validWebp.length - 10));
    new DataView(truncatedWithMatchingRiff.buffer).setUint32(
      4,
      truncatedWithMatchingRiff.length - 8,
      true,
    );
    expect(() => inspectImageMetadata(truncatedWithMatchingRiff, 'truncated-chunk.webp')).toThrow(
      MetadataEngineError,
    );
    await expect(
      stripImageMetadata(truncatedWithMatchingRiff, 'truncated-chunk.webp', {
        preserveColorProfile: false,
        autoBakeOrientation: false,
      }),
    ).rejects.toThrow(MetadataEngineError);

    // 3. Odd chunk length missing its mandatory RIFF 1-byte even alignment pad
    const oddPayloadWebp = new Uint8Array([
      0x52,
      0x49,
      0x46,
      0x46, // RIFF
      23,
      0,
      0,
      0, // 4 ('WEBP') + 8 + 11 (odd payload missing pad byte) = 23 -> file len 31
      0x57,
      0x45,
      0x42,
      0x50, // WEBP
      0x56,
      0x50,
      0x38,
      0x20, // 'VP8 '
      11,
      0,
      0,
      0, // size = 11 (needs 12 bytes w/ padding)
      0,
      0,
      0,
      0x9d,
      0x01,
      0x2a,
      10,
      0,
      10,
      0,
      0,
    ]);
    expect(() => inspectImageMetadata(oddPayloadWebp, 'missing-pad.webp')).toThrow(
      MetadataEngineError,
    );

    // 4. Trailing partial chunk header (< 8 bytes after WEBP)
    const trailingHeader = new Uint8Array([
      0x52, 0x49, 0x46, 0x46, 8, 0, 0, 0, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38, 0x20,
    ]);
    expect(() => inspectImageMetadata(trailingHeader, 'trailing.webp')).toThrow(
      MetadataEngineError,
    );

    // 5. Missing required image chunk (EXIF-only WebP container)
    const exifOnlyWebp = new Uint8Array([
      0x52, 0x49, 0x46, 0x46, 16, 0, 0, 0, 0x57, 0x45, 0x42, 0x50, 0x45, 0x58, 0x49, 0x46, 4, 0, 0,
      0, 0, 0, 0, 0,
    ]);
    expect(() => inspectImageMetadata(exifOnlyWebp, 'no-image.webp')).toThrow(MetadataEngineError);
    expect(() => stripWebpLossless(exifOnlyWebp, false)).toThrow(MetadataEngineError);
  });
});
