import { describe, expect, it } from 'vitest';
import { buildPaletteBundle, buildPaletteSvg, normalizeHex } from '../engine';

describe('Color Picker security', () => {
  it('rejects malformed or injection-like HEX strings', () => {
    expect(normalizeHex('"><script>alert(1)</script>')).toBeNull();
    expect(normalizeHex('javascript:void(0)')).toBeNull();
    expect(normalizeHex('#12345')).toBeNull();
  });

  it('produces clean SVG palette markup without script tags', () => {
    const svg = buildPaletteSvg(buildPaletteBundle('#1D4ED8'));
    expect(svg).toContain('<svg');
    expect(svg.toLowerCase()).not.toContain('<script');
    expect(svg.toLowerCase()).not.toContain('onload=');
  });
});
