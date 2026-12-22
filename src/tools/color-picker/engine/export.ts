/**
 * Code snippet builders (CSS variables, Tailwind v4 @theme, JSON, SVG swatch card)
 * and browser download helpers for Color Picker exports.
 */

import type { PaletteExportBundle } from '../types';
import {
  buildHarmonies,
  buildTintsAndShades,
  getAccessibleTextColor,
  hexToRgb,
  rgbToCmyk,
  rgbToHsl,
  rgbToHsv,
} from './color';

const SCALE_TOKENS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'] as const;

export function buildPaletteBundle(hex: string): PaletteExportBundle {
  const rgb = hexToRgb(hex) ?? { r: 29, g: 78, b: 216 };
  return {
    primaryHex: hex.toUpperCase(),
    rgb,
    hsl: rgbToHsl(rgb),
    hsv: rgbToHsv(rgb),
    cmyk: rgbToCmyk(rgb),
    harmonies: buildHarmonies(hex),
    scale: buildTintsAndShades(hex),
  };
}

export function buildCssVariables(bundle: PaletteExportBundle): string {
  const lines = [
    ':root {',
    `  --color-brand: ${bundle.primaryHex};`,
    `  --color-brand-rgb: ${bundle.rgb.r}, ${bundle.rgb.g}, ${bundle.rgb.b};`,
    `  --color-brand-hsl: ${bundle.hsl.h} ${bundle.hsl.s}% ${bundle.hsl.l}%;`,
    ...bundle.scale.map((hex, idx) => `  --color-brand-${SCALE_TOKENS[idx] ?? idx}: ${hex};`),
    '}',
  ];
  return lines.join('\n');
}

export function buildTailwindTheme(bundle: PaletteExportBundle): string {
  const lines = [
    '@theme {',
    `  --color-brand: ${bundle.primaryHex};`,
    ...bundle.scale.map((hex, idx) => `  --color-brand-${SCALE_TOKENS[idx] ?? idx}: ${hex};`),
    '}',
  ];
  return lines.join('\n');
}

export function buildPaletteJson(bundle: PaletteExportBundle): string {
  return JSON.stringify(bundle, null, 2);
}

export function buildPaletteSvg(bundle: PaletteExportBundle): string {
  const width = 960;
  const height = 360;
  const swatches = bundle.scale;
  const tileW = Math.floor((width - 80) / swatches.length);

  const tiles = swatches
    .map((hex, idx) => {
      const x = 40 + idx * tileW;
      const textFill = getAccessibleTextColor(hex);
      return [
        `<rect x="${x}" y="170" width="${tileW - 4}" height="120" rx="10" fill="${hex}" />`,
        `<text x="${x + (tileW - 4) / 2}" y="274" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${textFill}">${hex}</text>`,
      ].join('');
    })
    .join('');

  const heroText = getAccessibleTextColor(bundle.primaryHex);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<rect width="${width}" height="${height}" fill="#F8FAFC" />`,
    `<rect x="40" y="34" width="880" height="106" rx="16" fill="${bundle.primaryHex}" />`,
    `<text x="72" y="84" font-family="Inter, system-ui, sans-serif" font-size="30" font-weight="800" fill="${heroText}">${bundle.primaryHex}</text>`,
    `<text x="72" y="114" font-family="ui-monospace, monospace" font-size="14" fill="${heroText}">RGB(${bundle.rgb.r}, ${bundle.rgb.g}, ${bundle.rgb.b}) · HSL(${bundle.hsl.h}, ${bundle.hsl.s}%, ${bundle.hsl.l}%) · CMYK(${bundle.cmyk.c}%, ${bundle.cmyk.m}%, ${bundle.cmyk.y}%, ${bundle.cmyk.k}%)</text>`,
    tiles,
    `<text x="40" y="328" font-family="Inter, system-ui, sans-serif" font-size="12" fill="#475569">Generated locally by AHADEX Color Picker · https://ahadex.online/color-picker/</text>`,
    `</svg>`,
  ].join('');
}

export async function renderPalettePngBlob(bundle: PaletteExportBundle): Promise<Blob> {
  const svg = buildPaletteSvg(bundle);
  const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to rasterize SVG palette card.'));
      el.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 360;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');
    ctx.drawImage(img, 0, 0);
    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) reject(new Error('Failed to export PNG palette card.'));
        else resolve(blob);
      }, 'image/png');
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
