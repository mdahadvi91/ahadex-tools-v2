/**
 * Type definitions for AHADEX Color Picker & WCAG Contrast Checker.
 */

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export interface HsvColor {
  h: number;
  s: number;
  v: number;
}

export interface CmykColor {
  c: number;
  m: number;
  y: number;
  k: number;
}

export type HarmonyKind =
  'complementary' | 'analogous' | 'triadic' | 'splitComplementary' | 'tetradic';

export interface ContrastEvaluation {
  ratio: number;
  aaNormal: boolean;
  aaLarge: boolean;
  aaaNormal: boolean;
  aaaLarge: boolean;
}

export interface PaletteExportBundle {
  primaryHex: string;
  rgb: RgbColor;
  hsl: HslColor;
  hsv: HsvColor;
  cmyk: CmykColor;
  harmonies: Record<HarmonyKind, readonly string[]>;
  scale: readonly string[];
}

export interface PickedImageInfo {
  fileName: string;
  dataUrl: string;
  width: number;
  height: number;
  dominantColors: readonly string[];
}
