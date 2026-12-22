import { describe, expect, it } from 'vitest';
import {
  buildCssVariables,
  buildHarmonies,
  buildPaletteBundle,
  buildPaletteJson,
  buildPaletteSvg,
  buildTailwindTheme,
  buildTintsAndShades,
  cmykToRgb,
  evaluateContrast,
  extractDominantColors,
  getAccessibleTextColor,
  hexToRgb,
  hslToRgb,
  normalizeHex,
  rgbToCmyk,
  rgbToHex,
  rgbToHsl,
  rgbToHsv,
} from '../engine';
import { manifest } from '../manifest';

describe('color-picker pure conversions', () => {
  it('normalizes 3-digit and 6-digit hex strings and rejects invalid input', () => {
    expect(normalizeHex('#0af')).toBe('#00AAFF');
    expect(normalizeHex('1d4ed8')).toBe('#1D4ED8');
    expect(normalizeHex('#xyz')).toBeNull();
  });

  it('round-trips HEX <-> RGB <-> HSL <-> HSV <-> CMYK accurately', () => {
    const rgb = hexToRgb('#1D4ED8');
    expect(rgb).toEqual({ r: 29, g: 78, b: 216 });
    expect(rgbToHex(rgb!)).toBe('#1D4ED8');

    const hsl = rgbToHsl(rgb!);
    const backFromHsl = hslToRgb(hsl);
    expect(Math.abs(backFromHsl.r - rgb!.r)).toBeLessThanOrEqual(4);
    expect(Math.abs(backFromHsl.g - rgb!.g)).toBeLessThanOrEqual(4);
    expect(Math.abs(backFromHsl.b - rgb!.b)).toBeLessThanOrEqual(4);

    const hsv = rgbToHsv(rgb!);
    expect(hsv.h).toBeGreaterThanOrEqual(215);
    expect(hsv.h).toBeLessThanOrEqual(230);

    const cmyk = rgbToCmyk(rgb!);
    const backFromCmyk = cmykToRgb(cmyk);
    expect(Math.abs(backFromCmyk.r - rgb!.r)).toBeLessThanOrEqual(5);
  });

  it('generates harmonies and a 9-step tint/shade scale', () => {
    const harmonies = buildHarmonies('#1D4ED8');
    expect(harmonies.complementary.length).toBe(2);
    expect(harmonies.analogous.length).toBe(3);
    expect(harmonies.triadic.length).toBe(3);
    expect(harmonies.splitComplementary.length).toBe(3);
    expect(harmonies.tetradic.length).toBe(4);
    expect(buildTintsAndShades('#1D4ED8').length).toBe(9);
  });

  it('evaluates WCAG 2.2 contrast ratios accurately', () => {
    const bw = evaluateContrast('#000000', '#FFFFFF');
    expect(bw.ratio).toBeCloseTo(21, 0);
    expect(bw.aaNormal).toBe(true);
    expect(bw.aaaNormal).toBe(true);

    const low = evaluateContrast('#EEEEEE', '#FFFFFF');
    expect(low.aaNormal).toBe(false);
    expect(low.aaLarge).toBe(false);

    expect(getAccessibleTextColor('#0F172A')).toBe('#FFFFFF');
    expect(getAccessibleTextColor('#FDE047')).toBe('#0F172A');
  });

  it('extracts dominant colors and builds CSS, Tailwind, JSON, and SVG exports', () => {
    const pixels = new Uint8ClampedArray([
      255, 0, 0, 255, 255, 0, 0, 255, 0, 128, 255, 255, 0, 128, 255, 255, 255, 255, 255, 0,
    ]);
    const dominant = extractDominantColors(pixels, 2);
    expect(dominant.length).toBe(2);

    const bundle = buildPaletteBundle('#1D4ED8');
    expect(buildCssVariables(bundle)).toContain('--color-brand: #1D4ED8;');
    expect(buildTailwindTheme(bundle)).toContain('@theme');
    expect(JSON.parse(buildPaletteJson(bundle)).primaryHex).toBe('#1D4ED8');
    expect(buildPaletteSvg(bundle)).toContain('<svg');
    expect(manifest.slug).toBe('color-picker');
  });
});
