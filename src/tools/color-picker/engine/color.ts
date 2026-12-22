/**
 * Pure color math conversions (HEX, RGB, HSL, HSV, CMYK), harmonies,
 * tint/shade scales, and WCAG 2.1/2.2 luminance contrast checking.
 */

import type {
  CmykColor,
  ContrastEvaluation,
  HarmonyKind,
  HslColor,
  HsvColor,
  RgbColor,
} from '../types';

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function wrapHue(h: number): number {
  return ((h % 360) + 360) % 360;
}

export function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(cleaned)) {
    const r = cleaned[0]! + cleaned[0]!;
    const g = cleaned[1]! + cleaned[1]!;
    const b = cleaned[2]! + cleaned[2]!;
    return `#${r}${g}${b}`.toUpperCase();
  }
  if (/^[0-9a-f]{6}$/i.test(cleaned)) {
    return `#${cleaned}`.toUpperCase();
  }
  return null;
}

export function hexToRgb(hex: string): RgbColor | null {
  const norm = normalizeHex(hex);
  if (!norm) return null;
  return {
    r: Number.parseInt(norm.slice(1, 3), 16),
    g: Number.parseInt(norm.slice(3, 5), 16),
    b: Number.parseInt(norm.slice(5, 7), 16),
  };
}

export function rgbToHex({ r, g, b }: RgbColor): string {
  const toByte = (v: number) =>
    Math.round(clamp(v, 0, 255))
      .toString(16)
      .padStart(2, '0');
  return `#${toByte(r)}${toByte(g)}${toByte(b)}`.toUpperCase();
}

export function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta > 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case rn:
        h = ((gn - bn) / delta) % 6;
        break;
      case gn:
        h = (bn - rn) / delta + 2;
        break;
      default:
        h = (rn - gn) / delta + 4;
        break;
    }
    h = wrapHue(h * 60);
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HslColor): RgbColor {
  const hn = wrapHue(h);
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;

  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = ln - c / 2;

  let r1: number;
  let g1: number;
  let b1: number;

  if (hn < 60) [r1, g1, b1] = [c, x, 0];
  else if (hn < 120) [r1, g1, b1] = [x, c, 0];
  else if (hn < 180) [r1, g1, b1] = [0, c, x];
  else if (hn < 240) [r1, g1, b1] = [0, x, c];
  else if (hn < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];

  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}

export function rgbToHsv({ r, g, b }: RgbColor): HsvColor {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  if (delta > 0) {
    switch (max) {
      case rn:
        h = ((gn - bn) / delta) % 6;
        break;
      case gn:
        h = (bn - rn) / delta + 2;
        break;
      default:
        h = (rn - gn) / delta + 4;
        break;
    }
    h = wrapHue(h * 60);
  }

  return {
    h: Math.round(h),
    s: max === 0 ? 0 : Math.round((delta / max) * 100),
    v: Math.round(max * 100),
  };
}

export function rgbToCmyk({ r, g, b }: RgbColor): CmykColor {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;
  const k = 1 - Math.max(rn, gn, bn);
  if (k >= 1) return { c: 0, m: 0, y: 0, k: 100 };
  return {
    c: Math.round(((1 - rn - k) / (1 - k)) * 100),
    m: Math.round(((1 - gn - k) / (1 - k)) * 100),
    y: Math.round(((1 - bn - k) / (1 - k)) * 100),
    k: Math.round(k * 100),
  };
}

export function cmykToRgb({ c, m, y, k }: CmykColor): RgbColor {
  const cn = clamp(c, 0, 100) / 100;
  const mn = clamp(m, 0, 100) / 100;
  const yn = clamp(y, 0, 100) / 100;
  const kn = clamp(k, 0, 100) / 100;
  return {
    r: Math.round(255 * (1 - cn) * (1 - kn)),
    g: Math.round(255 * (1 - mn) * (1 - kn)),
    b: Math.round(255 * (1 - yn) * (1 - kn)),
  };
}

export function buildHarmonies(hex: string): Record<HarmonyKind, readonly string[]> {
  const rgb = hexToRgb(hex) ?? { r: 29, g: 78, b: 216 };
  const hsl = rgbToHsl(rgb);
  const shift = (deg: number) => rgbToHex(hslToRgb({ ...hsl, h: wrapHue(hsl.h + deg) }));
  const base = rgbToHex(rgb);

  return {
    complementary: [base, shift(180)],
    analogous: [shift(-30), base, shift(30)],
    triadic: [base, shift(120), shift(240)],
    splitComplementary: [base, shift(150), shift(210)],
    tetradic: [base, shift(90), shift(180), shift(270)],
  };
}

/** Generates a 9-step tint-to-shade scale (50..900-style). */
export function buildTintsAndShades(hex: string): readonly string[] {
  const rgb = hexToRgb(hex) ?? { r: 29, g: 78, b: 216 };
  const hsl = rgbToHsl(rgb);
  const levels = [95, 86, 74, 62, 50, 40, 30, 22, 14];
  return levels.map((l) => rgbToHex(hslToRgb({ h: hsl.h, s: hsl.s, l })));
}

function channelLuminance(c: number): number {
  const s = clamp(c, 0, 255) / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  return (
    0.2126 * channelLuminance(rgb.r) +
    0.7152 * channelLuminance(rgb.g) +
    0.0722 * channelLuminance(rgb.b)
  );
}

export function evaluateContrast(fgHex: string, bgHex: string): ContrastEvaluation {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return {
    ratio,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3,
    aaaNormal: ratio >= 7,
    aaaLarge: ratio >= 4.5,
  };
}

export function getAccessibleTextColor(bgHex: string): '#0F172A' | '#FFFFFF' {
  const whiteContrast = evaluateContrast('#FFFFFF', bgHex).ratio;
  const darkContrast = evaluateContrast('#0F172A', bgHex).ratio;
  return whiteContrast >= darkContrast ? '#FFFFFF' : '#0F172A';
}

/**
 * Simple quantized bucket extraction returning up to `count` distinct dominant hex colors
 * from sampled RGBA pixel data (used for the browser photo eyedropper palette).
 */
export function extractDominantColors(data: Uint8ClampedArray, count = 6): readonly string[] {
  const buckets = new Map<string, { count: number; rSum: number; gSum: number; bSum: number }>();
  const step = Math.max(4, Math.floor(data.length / (4 * 3000)) * 4);

  for (let i = 0; i + 3 < data.length; i += step) {
    const a = data[i + 3] ?? 255;
    if (a < 180) continue;
    const r = data[i] ?? 0;
    const g = data[i + 1] ?? 0;
    const b = data[i + 2] ?? 0;
    const key = `${Math.round(r / 32)}-${Math.round(g / 32)}-${Math.round(b / 32)}`;
    const prev = buckets.get(key);
    if (prev) {
      prev.count++;
      prev.rSum += r;
      prev.gSum += g;
      prev.bSum += b;
    } else {
      buckets.set(key, { count: 1, rSum: r, gSum: g, bSum: b });
    }
  }

  return [...buckets.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, count)
    .map((b) =>
      rgbToHex({
        r: b.rSum / b.count,
        g: b.gSum / b.count,
        b: b.bSum / b.count,
      }),
    );
}
