/**
 * Deterministic PDF page sizing, orientation resolution, margin spacing,
 * Fit/Fill placement geometry, and background RGB parsing.
 * Pure TypeScript (100% SSR-safe & unit testable).
 */

import type {
  ImageFitMode,
  PageMarginOption,
  PageOrientationOption,
  PageSizeOption,
  PdfConversionConfig,
} from '../types';

export const DEFAULT_CONVERSION_CONFIG: PdfConversionConfig = {
  pageSize: 'a4',
  orientation: 'auto',
  margin: 'small',
  fitMode: 'fit',
  backgroundHex: '#ffffff',
};

/** Standard page sizes in PDF points (72 pt = 1 inch). */
const PAGE_DIMENSIONS_PT: Record<
  Exclude<PageSizeOption, 'fit-to-image'>,
  { short: number; long: number }
> = {
  a4: { short: 595.28, long: 841.89 },
  letter: { short: 612, long: 792 },
  legal: { short: 612, long: 1008 },
};

const MARGIN_POINTS: Record<PageMarginOption, number> = {
  none: 0,
  small: 18,
  medium: 36,
  large: 54,
};

/** Converts CSS/bitmap pixels (96 DPI nominal) to PDF points (72 pt/in), clamped to PDF 1.7 bounds. */
export function pixelsToPdfPoints(px: number): number {
  const pts = px * 0.75;
  return Math.min(14400, Math.max(36, Number(pts.toFixed(2))));
}

export function getMarginPoints(margin: PageMarginOption): number {
  return MARGIN_POINTS[margin];
}

export interface ResolvedPageDimensions {
  readonly widthPt: number;
  readonly heightPt: number;
  readonly orientation: 'portrait' | 'landscape';
}

export function resolvePageDimensions(
  pageSize: PageSizeOption,
  orientation: PageOrientationOption,
  imageWidthPx: number,
  imageHeightPx: number,
  margin: PageMarginOption = 'none',
): ResolvedPageDimensions {
  const imgIsLandscape = imageWidthPx > imageHeightPx;

  if (pageSize === 'fit-to-image') {
    const marginPt = getMarginPoints(margin);
    let contentW = pixelsToPdfPoints(imageWidthPx);
    let contentH = pixelsToPdfPoints(imageHeightPx);

    if (orientation === 'portrait' && contentW > contentH) {
      [contentW, contentH] = [contentH, contentW];
    } else if (orientation === 'landscape' && contentH > contentW) {
      [contentW, contentH] = [contentH, contentW];
    }

    const widthPt = Number(Math.min(14400, contentW + marginPt * 2).toFixed(2));
    const heightPt = Number(Math.min(14400, contentH + marginPt * 2).toFixed(2));
    return {
      widthPt,
      heightPt,
      orientation: widthPt > heightPt ? 'landscape' : 'portrait',
    };
  }

  const base = PAGE_DIMENSIONS_PT[pageSize];
  const resolvedOrientation: 'portrait' | 'landscape' =
    orientation === 'auto' ? (imgIsLandscape ? 'landscape' : 'portrait') : orientation;

  const widthPt = resolvedOrientation === 'landscape' ? base.long : base.short;
  const heightPt = resolvedOrientation === 'landscape' ? base.short : base.long;

  return {
    widthPt,
    heightPt,
    orientation: resolvedOrientation,
  };
}

export interface ImagePlacementRect {
  readonly xPt: number;
  readonly yPt: number;
  readonly drawWidthPt: number;
  readonly drawHeightPt: number;
  /** Source pixel crop box (equals full image in 'fit' mode; centered crop in 'fill' mode). */
  readonly cropX: number;
  readonly cropY: number;
  readonly cropWidth: number;
  readonly cropHeight: number;
  readonly wasCropped: boolean;
}

/**
 * Computes exact PDF drawing coordinates (bottom-left origin) and optional source crop.
 */
export function resolveImagePlacement(
  pageWidthPt: number,
  pageHeightPt: number,
  marginPt: number,
  imageWidthPx: number,
  imageHeightPx: number,
  fitMode: ImageFitMode,
): ImagePlacementRect {
  const safeMargin = Math.min(marginPt, Math.min(pageWidthPt, pageHeightPt) * 0.4);
  const boxW = Math.max(1, pageWidthPt - safeMargin * 2);
  const boxH = Math.max(1, pageHeightPt - safeMargin * 2);

  if (fitMode === 'fill') {
    const targetAspect = boxW / boxH;
    const srcAspect = imageWidthPx / imageHeightPx;

    let cropX = 0;
    let cropY = 0;
    let cropWidth = imageWidthPx;
    let cropHeight = imageHeightPx;

    if (Math.abs(srcAspect - targetAspect) > 0.001) {
      if (srcAspect > targetAspect) {
        // Image is wider than target box: crop left/right symmetrically
        cropWidth = Math.max(1, Math.round(imageHeightPx * targetAspect));
        cropX = Math.max(0, Math.floor((imageWidthPx - cropWidth) / 2));
      } else {
        // Image is taller than target box: crop top/bottom symmetrically
        cropHeight = Math.max(1, Math.round(imageWidthPx / targetAspect));
        cropY = Math.max(0, Math.floor((imageHeightPx - cropHeight) / 2));
      }
    }

    return {
      xPt: safeMargin,
      yPt: safeMargin,
      drawWidthPt: boxW,
      drawHeightPt: boxH,
      cropX,
      cropY,
      cropWidth,
      cropHeight,
      wasCropped: cropWidth < imageWidthPx || cropHeight < imageHeightPx,
    };
  }

  // 'fit' mode: preserve aspect ratio without cropping
  const scale = Math.min(boxW / imageWidthPx, boxH / imageHeightPx);
  const drawWidthPt = imageWidthPx * scale;
  const drawHeightPt = imageHeightPx * scale;
  const xPt = safeMargin + (boxW - drawWidthPt) / 2;
  const yPt = safeMargin + (boxH - drawHeightPt) / 2;

  return {
    xPt,
    yPt,
    drawWidthPt,
    drawHeightPt,
    cropX: 0,
    cropY: 0,
    cropWidth: imageWidthPx,
    cropHeight: imageHeightPx,
    wasCropped: false,
  };
}

export interface NormalizedRgb {
  readonly hex: string;
  readonly r: number;
  readonly g: number;
  readonly b: number;
}

export function normalizeBackgroundHex(raw: string): NormalizedRgb {
  const trimmed = raw.trim();
  const match = /^#?([0-9a-fA-F]{6})$/.exec(trimmed);
  if (!match) {
    return { hex: '#ffffff', r: 1, g: 1, b: 1 };
  }
  const hexDigits = match[1].toLowerCase();
  const num = Number.parseInt(hexDigits, 16);
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;
  return { hex: `#${hexDigits}`, r, g, b };
}
