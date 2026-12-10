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

    const start = performance.now();
    applyRedactionsToPixels(pixels, width, height, [
      {
        id: 'face-1',
        label: 'Face',
        shape: 'ellipse',
        effect: 'blur',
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
        shape: 'rect',
        effect: 'pixelate',
        strength: 60,
        solidColor: '#0f172a',
        x: 900,
        y: 700,
        width: 320,
        height: 110,
      },
    ]);
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(250);
  });
});
