/**
 * Pure badge geometry, 9-point placement presets, contrast checking,
 * and download filename utilities for QR Code Generator.
 */

import type { BadgePlacement, BadgePreset, BadgeRect, ExportFormat, QrPayloadType } from '../types';

export const DEFAULT_BADGE_PLACEMENT: BadgePlacement = {
  x: 1,
  y: 1,
  sizeRatio: 0.28,
  edgePaddingRatio: 0.04,
  cornerRadius: 16,
  cardStyle: 'solid-white',
  caption: '',
};

export const BADGE_PRESET_COORDS: Record<BadgePreset, { x: number; y: number }> = {
  'top-left': { x: 0, y: 0 },
  'top-center': { x: 0.5, y: 0 },
  'top-right': { x: 1, y: 0 },
  'middle-left': { x: 0, y: 0.5 },
  center: { x: 0.5, y: 0.5 },
  'middle-right': { x: 1, y: 0.5 },
  'bottom-left': { x: 0, y: 1 },
  'bottom-center': { x: 0.5, y: 1 },
  'bottom-right': { x: 1, y: 1 },
};

export function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.max(min, Math.min(max, val));
}

export function clampNormalizedPosition(x: number, y: number): { x: number; y: number } {
  return {
    x: clamp(x, 0, 1),
    y: clamp(y, 0, 1),
  };
}

export function matchPreset(x: number, y: number, tolerance = 0.04): BadgePreset | null {
  for (const [preset, coords] of Object.entries(BADGE_PRESET_COORDS) as [
    BadgePreset,
    { x: number; y: number },
  ][]) {
    if (Math.abs(x - coords.x) <= tolerance && Math.abs(y - coords.y) <= tolerance) {
      return preset;
    }
  }
  return null;
}

/**
 * Computes exact pixel geometry for the QR badge card and inner QR matrix
 * on any target canvas resolution (preview or full-resolution export).
 */
export function computeBadgeRect(
  imageWidth: number,
  imageHeight: number,
  placement: BadgePlacement,
): BadgeRect {
  const safeW = Math.max(1, imageWidth);
  const safeH = Math.max(1, imageHeight);
  const shortSide = Math.min(safeW, safeH);

  const ratio = clamp(placement.sizeRatio, 0.14, 0.62);
  const qrSize = Math.round(shortSide * ratio);
  const padding =
    placement.cardStyle === 'minimal' ? Math.round(qrSize * 0.04) : Math.round(qrSize * 0.09);
  const hasCaption = placement.caption.trim().length > 0;
  const captionHeight = hasCaption ? Math.round(qrSize * 0.22) : 0;

  const cardW = Math.min(safeW, qrSize + padding * 2);
  const cardH = Math.min(safeH, qrSize + padding * 2 + captionHeight);
  const edgePad = Math.round(shortSide * clamp(placement.edgePaddingRatio, 0, 0.14));

  const minX = Math.min(edgePad, Math.max(0, safeW - cardW));
  const maxX = Math.max(minX, safeW - cardW - edgePad);
  const minY = Math.min(edgePad, Math.max(0, safeH - cardH));
  const maxY = Math.max(minY, safeH - cardH - edgePad);

  const normX = clamp(placement.x, 0, 1);
  const normY = clamp(placement.y, 0, 1);

  const cardX = Math.round(minX + (maxX - minX) * normX);
  const cardY = Math.round(minY + (maxY - minY) * normY);

  const scale = shortSide / 600;
  const radius = Math.min(Math.round(clamp(placement.cornerRadius, 0, 32) * scale), cardW / 4);

  return {
    cardX,
    cardY,
    cardW,
    cardH,
    qrX: cardX + Math.round((cardW - qrSize) / 2),
    qrY: cardY + padding,
    qrSize,
    padding,
    captionHeight,
    radius,
  };
}

/**
 * Converts a dragged pointer offset (center of badge in image coordinates)
 * back into normalized 0..1 anchor coordinates.
 */
export function pointerToNormalizedPosition(
  pointerX: number,
  pointerY: number,
  imageWidth: number,
  imageHeight: number,
  placement: BadgePlacement,
): { x: number; y: number } {
  const rect = computeBadgeRect(imageWidth, imageHeight, placement);
  const shortSide = Math.min(Math.max(1, imageWidth), Math.max(1, imageHeight));
  const edgePad = Math.round(shortSide * clamp(placement.edgePaddingRatio, 0, 0.14));
  const minX = Math.min(edgePad, Math.max(0, imageWidth - rect.cardW));
  const maxX = Math.max(minX, imageWidth - rect.cardW - edgePad);
  const minY = Math.min(edgePad, Math.max(0, imageHeight - rect.cardH));
  const maxY = Math.max(minY, imageHeight - rect.cardH - edgePad);

  const availW = maxX - minX;
  const availH = maxY - minY;
  const desiredLeft = pointerX - rect.cardW / 2;
  const desiredTop = pointerY - rect.cardH / 2;

  return {
    x: availW > 0 ? clamp((desiredLeft - minX) / availW, 0, 1) : 0.5,
    y: availH > 0 ? clamp((desiredTop - minY) / availH, 0, 1) : 0.5,
  };
}

function parseHexRgb(hex: string): [number, number, number] | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(cleaned)) {
    const r = Number.parseInt(cleaned[0]! + cleaned[0]!, 16);
    const g = Number.parseInt(cleaned[1]! + cleaned[1]!, 16);
    const b = Number.parseInt(cleaned[2]! + cleaned[2]!, 16);
    return [r, g, b];
  }
  if (/^[0-9a-f]{6}$/i.test(cleaned)) {
    const r = Number.parseInt(cleaned.slice(0, 2), 16);
    const g = Number.parseInt(cleaned.slice(2, 4), 16);
    const b = Number.parseInt(cleaned.slice(4, 6), 16);
    return [r, g, b];
  }
  return null;
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG-style luminance contrast ratio between QR foreground and background. */
export function computeContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const fg = parseHexRgb(foregroundHex);
  const bg = parseHexRgb(backgroundHex);
  if (!fg || !bg) return 1;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Scannable QR codes strongly benefit from >= 4.0 contrast ratio (dark modules on light ground). */
export function isLowContrast(foregroundHex: string, backgroundHex: string): boolean {
  return computeContrastRatio(foregroundHex, backgroundHex) < 4;
}

export function formatExportFilename(
  payloadType: QrPayloadType,
  hasPhoto: boolean,
  format: ExportFormat,
): string {
  const suffix = hasPhoto ? 'photo-badge' : 'qr';
  return `ahadex-${payloadType}-${suffix}.${format}`;
}
