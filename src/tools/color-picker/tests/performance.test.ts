import { describe, expect, it } from 'vitest';
import { buildPaletteBundle, buildPaletteSvg, extractDominantColors } from '../engine';

describe('Color Picker performance', () => {
  it('generates palette bundles, SVG cards, and dominant colors within interactive budget', () => {
    const pixels = new Uint8ClampedArray(200 * 200 * 4);
    for (let i = 0; i < pixels.length; i += 4) {
      pixels[i] = (i / 4) % 256;
      pixels[i + 1] = 120;
      pixels[i + 2] = 200;
      pixels[i + 3] = 255;
    }

    const start = performance.now();
    const dominant = extractDominantColors(pixels, 6);
    const bundle = buildPaletteBundle(dominant[0] ?? '#1D4ED8');
    const svg = buildPaletteSvg(bundle);
    const elapsedMs = performance.now() - start;

    expect(dominant.length).toBeGreaterThan(0);
    expect(svg).toContain('<svg');
    expect(elapsedMs).toBeLessThan(1500);
  });
});
