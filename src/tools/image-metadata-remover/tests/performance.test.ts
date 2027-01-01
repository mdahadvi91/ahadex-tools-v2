/**
 * Performance & memory ceiling test for binary EXIF inspection and lossless stripping.
 */

import { describe, expect, it } from 'vitest';
import { inspectImageMetadata, stripImageMetadata } from '../engine';
import { buildTestJpeg } from './fixtures';

describe('image-metadata-remover performance', () => {
  it('inspects and losslessly strips a 4 MB JPEG payload in well under 150 ms', async () => {
    const base = buildTestJpeg({ withGps: true, withXmp: true, withIcc: true, withComment: true });
    // Expand scan section to simulate ~4 MB high-res camera photo
    const bigJpeg = new Uint8Array(base.length + 4 * 1024 * 1024);
    bigJpeg.set(base.subarray(0, base.length - 2), 0);
    bigJpeg[bigJpeg.length - 2] = 0xff;
    bigJpeg[bigJpeg.length - 1] = 0xd9;

    // Warm up JIT once on the small fixture to avoid cold-start noise on CI runners.
    inspectImageMetadata(base, 'warmup.jpg');
    await stripImageMetadata(base, 'warmup.jpg', {
      preserveColorProfile: false,
      autoBakeOrientation: false,
    });

    const start = performance.now();
    const before = inspectImageMetadata(bigJpeg, 'camera-4mb.jpg');
    const cleaned = await stripImageMetadata(bigJpeg, 'camera-4mb.jpg', {
      preserveColorProfile: false,
      autoBakeOrientation: false,
    });
    const elapsed = performance.now() - start;

    expect(before.hasGps).toBe(true);
    expect(cleaned.afterReport.tags.length).toBe(0);
    expect(elapsed).toBeLessThan(150);
  });

  it('keeps 4 MB JPEG with frequent entropy-stuffed FF 00 markers under 150 ms', async () => {
    const base = buildTestJpeg({ withGps: true, withXmp: true, withIcc: true, withComment: true });
    const scanStart = base.length - 2;
    const extraBytes = 4 * 1024 * 1024;
    const stuffedJpeg = new Uint8Array(base.length + extraBytes);
    stuffedJpeg.set(base.subarray(0, scanStart), 0);
    // Insert realistic stuffed FF 00 pairs every 256 bytes (~16,384 marker hits).
    for (let i = scanStart; i < stuffedJpeg.length - 3; i += 256) {
      stuffedJpeg[i] = 0xff;
      stuffedJpeg[i + 1] = 0x00;
    }
    stuffedJpeg[stuffedJpeg.length - 2] = 0xff;
    stuffedJpeg[stuffedJpeg.length - 1] = 0xd9;

    const start = performance.now();
    const before = inspectImageMetadata(stuffedJpeg, 'camera-stuffed-4mb.jpg');
    const cleaned = await stripImageMetadata(stuffedJpeg, 'camera-stuffed-4mb.jpg', {
      preserveColorProfile: false,
      autoBakeOrientation: false,
    });
    const elapsed = performance.now() - start;

    expect(before.hasGps).toBe(true);
    expect(cleaned.afterReport.tags.length).toBe(0);
    expect(cleaned.bytes[cleaned.bytes.length - 2]).toBe(0xff);
    expect(cleaned.bytes[cleaned.bytes.length - 1]).toBe(0xd9);
    expect(elapsed).toBeLessThan(150);
  });
});
