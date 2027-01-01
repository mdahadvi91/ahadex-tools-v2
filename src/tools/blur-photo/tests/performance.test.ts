/**
 * Performance benchmark ensuring full-HD pixel redaction runs quickly in memory.
 */

import { describe, expect, it } from 'vitest';
import { applyRedactionsToPixels } from '../engine';

describe('blur-photo pixel redaction performance', () => {
  it('applies multi-pass blur and pixelation across 1920x1080 buffers in under 250 ms', () => {
    const width = 1920;
    const height = 1080;
    const pixels = new Uint8ClampedArray(width * height * 4);
    for (let i = 0; i < pixels.length; i += 4) {
      pixels[i] = (i >> 2) & 255;
      pixels[i + 1] = 120;
      pixels[i + 2] = 200;
      pixels[i + 3] = 255;
    }

    const regions = [
      {
        id: 'face-1',
        label: 'Face',
        shape: 'ellipse' as const,
        effect: 'blur' as const,
        strength: 70,
        solidColor: '#0f172a',
        x: 400,
        y: 200,
        width: 240,
        height: 280,
      },
      {
        id: 'plate-1',
        label: 'Plate',
        shape: 'rect' as const,
        effect: 'pixelate' as const,
        strength: 60,
        solidColor: '#0f172a',
        x: 900,
        y: 700,
        width: 320,
        height: 110,
      },
    ];

    // Warm up V8 JIT on a small buffer so the benchmark measures steady-state
    // redaction performance rather than cold compilation overhead under CI coverage.
    applyRedactionsToPixels(new Uint8ClampedArray(160 * 120 * 4), 160, 120, [
      { ...regions[0], x: 10, y: 10, width: 64, height: 64 },
      { ...regions[1], x: 80, y: 20, width: 64, height: 48 },
    ]);

    const start = performance.now();
    applyRedactionsToPixels(pixels, width, height, regions);
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(250);
  });
});
