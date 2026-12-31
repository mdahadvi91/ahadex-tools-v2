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

export const MAX_PHOTO_DIMENSION_PX = 8192;
export const MAX_PHOTO_PIXELS = 25_000_000;

export interface HeaderDimensions {
  readonly width: number;
  readonly height: number;
  readonly format: 'png' | 'jpeg' | 'webp';
}

/**
 * Parses image width/height directly from PNG IHDR, JPEG SOF, or WebP VP8/VP8L/VP8X
 * binary headers BEFORE decoding into a browser bitmap or canvas, guarding against
 * small compressed decompression bombs.
 */
export function readPhotoHeaderDimensions(bytes: Uint8Array): HeaderDimensions | null {
  // PNG: 8-byte signature + IHDR chunk (width @ 16, height @ 20 big-endian)
  if (
    bytes.length >= 24 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a &&
    bytes[12] === 0x49 &&
    bytes[13] === 0x48 &&
    bytes[14] === 0x44 &&
    bytes[15] === 0x52
  ) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const width = view.getUint32(16, false);
    const height = view.getUint32(20, false);
    return width > 0 && height > 0 ? { width, height, format: 'png' } : null;
  }

  // JPEG: SOI (FF D8) -> walk markers to SOF0/1/2/3 (FF C0..C3)
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2;
    while (offset + 3 < bytes.length) {
      if (bytes[offset] !== 0xff) return null;
      while (offset + 1 < bytes.length && bytes[offset + 1] === 0xff) offset++;
      if (offset + 1 >= bytes.length) return null;
      const marker = bytes[offset + 1];
      if (marker === 0xd9 || marker === 0xda) return null;
      if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
        offset += 2;
        continue;
      }
      if (offset + 4 > bytes.length) return null;
      const segLen = (bytes[offset + 2] << 8) | bytes[offset + 3];
      if (segLen < 2 || offset + 2 + segLen > bytes.length) return null;
      if (marker >= 0xc0 && marker <= 0xc3 && segLen >= 7) {
        const height = (bytes[offset + 5] << 8) | bytes[offset + 6];
        const width = (bytes[offset + 7] << 8) | bytes[offset + 8];
        return width > 0 && height > 0 ? { width, height, format: 'jpeg' } : null;
      }
      offset += 2 + segLen;
    }
    return null;
  }

  // WebP: RIFF....WEBP
  if (
    bytes.length >= 30 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    const chunk = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
    if (chunk === 'VP8X' && bytes.length >= 30) {
      const width = 1 + (bytes[24] | (bytes[25] << 8) | (bytes[26] << 16));
      const height = 1 + (bytes[27] | (bytes[28] << 8) | (bytes[29] << 16));
      return width > 0 && height > 0 ? { width, height, format: 'webp' } : null;
    }
    if (chunk === 'VP8L' && bytes.length >= 25 && bytes[20] === 0x2f) {
      const bits = bytes[21] | (bytes[22] << 8) | (bytes[23] << 16) | (bytes[24] << 24);
      const width = (bits & 0x3fff) + 1;
      const height = ((bits >>> 14) & 0x3fff) + 1;
      return width > 0 && height > 0 ? { width, height, format: 'webp' } : null;
    }
    if (chunk === 'VP8 ' && bytes.length >= 30) {
      const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      const width = view.getUint16(26, true) & 0x3fff;
      const height = view.getUint16(28, true) & 0x3fff;
      return width > 0 && height > 0 ? { width, height, format: 'webp' } : null;
    }
  }

  return null;
}

export function validatePhotoDimensions(width: number, height: number): boolean {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return false;
  }
  if (width > MAX_PHOTO_DIMENSION_PX || height > MAX_PHOTO_DIMENSION_PX) {
    return false;
  }
  return width * height <= MAX_PHOTO_PIXELS;
}
