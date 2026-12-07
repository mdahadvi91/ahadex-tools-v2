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
});
