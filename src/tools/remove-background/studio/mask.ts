/**
 * Pure, DOM-free math & state helpers for the Remove Background Cutout Studio.
 * Covers brush stroke interpolation, alpha-mask brush stamping, undo/redo
 * history stack management, zoom/size clamping, backdrop presets, and
 * export filename sanitization.
 */

export type StudioToolMode = 'erase' | 'restore' | 'pan';

export type BrushHardness = 'soft' | 'hard';

export type BackdropPresetId =
  'transparent' | 'white' | 'black' | 'passport-blue' | 'crimson' | 'emerald' | 'amber' | 'custom';

export type ExportFormat = 'png' | 'jpeg';

export type HistoryKind =
  'ai-cutout' | 'sample-cutout' | 'erase' | 'restore' | 'feather' | 'reset-mask';

export interface BackdropPreset {
  readonly id: BackdropPresetId;
  readonly hex: string | null;
}

export const BACKDROP_PRESETS: readonly BackdropPreset[] = [
  { id: 'transparent', hex: null },
  { id: 'white', hex: '#ffffff' },
  { id: 'black', hex: '#0b0f19' },
  { id: 'passport-blue', hex: '#2563eb' },
  { id: 'crimson', hex: '#dc2626' },
  { id: 'emerald', hex: '#059669' },
  { id: 'amber', hex: '#d97706' },
] as const;

export const MIN_ZOOM = 0.8;
export const MAX_ZOOM = 4.0;
export const MIN_BRUSH_SIZE = 8;
export const MAX_BRUSH_SIZE = 120;
export const MIN_FEATHER = 0;
export const MAX_FEATHER = 3;
export const MAX_HISTORY_SNAPSHOTS = 15;

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface HistorySnapshot {
  readonly id: string;
  readonly kind: HistoryKind;
  readonly alpha: Uint8Array;
  readonly featherRadius: number;
  readonly transparentRatio: number;
  readonly createdAt: number;
}

export interface HistoryStack {
  readonly entries: readonly HistorySnapshot[];
  readonly activeIndex: number;
}

export function clampZoom(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100));
}

export function clampBrushSize(value: number): number {
  if (!Number.isFinite(value)) return 36;
  return Math.min(MAX_BRUSH_SIZE, Math.max(MIN_BRUSH_SIZE, Math.round(value)));
}

export function clampFeather(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(MAX_FEATHER, Math.max(MIN_FEATHER, Math.round(value * 2) / 2));
}

export function resolveBackdropHex(preset: BackdropPresetId, customHex: string): string | null {
  if (preset === 'transparent') return null;
  if (preset === 'custom') {
    return /^#[0-9a-fA-F]{6}$/.test(customHex) ? customHex.toLowerCase() : '#2563eb';
  }
  const found = BACKDROP_PRESETS.find((item) => item.id === preset);
  return found ? found.hex : null;
}

/**
 * Generates evenly spaced points between two brush samples so fast pointer
 * swipes never leave dotted gaps across the alpha mask.
 */
export function interpolateBrushPoints(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  spacing: number,
): Point2D[] {
  const safeSpacing = Math.max(1, spacing);
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dist = Math.hypot(dx, dy);

  if (dist < 0.001) {
    return [{ x: x0, y: y0 }];
  }

  const steps = Math.max(1, Math.ceil(dist / safeSpacing));
  const points: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    points.push({
      x: x0 + dx * t,
      y: y0 + dy * t,
    });
  }
  return points;
}

/**
 * Stamps a circular erase or restore brush directly onto an 8-bit alpha mask.
 * Returns the number of modified pixels so callers know whether to push history.
 */
export function applyBrushToAlpha(
  alpha: Uint8Array,
  width: number,
  height: number,
  cx: number,
  cy: number,
  radius: number,
  hardness: BrushHardness,
  mode: 'erase' | 'restore',
): number {
  if (width <= 0 || height <= 0 || radius <= 0) return 0;

  const r = Math.max(1, radius);
  const rSq = r * r;
  const innerR = hardness === 'hard' ? r * 0.86 : r * 0.42;

  const minX = Math.max(0, Math.floor(cx - r));
  const maxX = Math.min(width - 1, Math.ceil(cx + r));
  const minY = Math.max(0, Math.floor(cy - r));
  const maxY = Math.min(height - 1, Math.ceil(cy + r));

  let changed = 0;
  const featherSpan = Math.max(0.001, r - innerR);

  for (let y = minY; y <= maxY; y += 1) {
    const dy = y - cy;
    const dySq = dy * dy;
    const rowOffset = y * width;

    for (let x = minX; x <= maxX; x += 1) {
      const dx = x - cx;
      const distSq = dx * dx + dySq;
      if (distSq > rSq) continue;

      const dist = Math.sqrt(distSq);
      let strength = 1;
      if (dist > innerR) {
        const edge = 1 - (dist - innerR) / featherSpan;
        // Smoothstep falloff prevents harsh stair-stepped rings
        strength = edge * edge * (3 - 2 * edge);
      }

      const idx = rowOffset + x;
      const current = alpha[idx] ?? 0;
      let next: number;

      if (mode === 'erase') {
        const target = Math.round(255 * (1 - strength));
        next = Math.min(current, target);
      } else {
        const target = Math.round(255 * strength);
        next = Math.max(current, target);
      }

      if (next !== current) {
        alpha[idx] = next;
        changed += 1;
      }
    }
  }

  return changed;
}

/**
 * Computes the fraction (0..1) of pixels considered transparent (alpha < 128).
 */
export function computeTransparentRatio(alpha: Uint8Array): number {
  if (alpha.length === 0) return 0;
  let transparent = 0;
  for (let i = 0; i < alpha.length; i += 1) {
    if ((alpha[i] ?? 255) < 128) transparent += 1;
  }
  return transparent / alpha.length;
}

/**
 * Fast separable box-blur pass on an 8-bit alpha mask for instant edge
 * feathering when no U^2-Netp raw float mask is attached (e.g. sample cutout
 * or after manual brush touch-ups).
 */
export function blurAlphaMask(
  source: Uint8Array,
  width: number,
  height: number,
  radius: number,
): Uint8Array {
  const r = Math.round(clampFeather(radius));
  if (r <= 0 || width <= 2 || height <= 2) {
    return new Uint8Array(source);
  }

  const temp = new Uint8Array(source.length);
  const out = new Uint8Array(source.length);
  const windowSize = r * 2 + 1;

  // Horizontal pass
  for (let y = 0; y < height; y += 1) {
    const row = y * width;
    let sum = 0;
    for (let dx = -r; dx <= r; dx += 1) {
      const sx = Math.min(width - 1, Math.max(0, dx));
      sum += source[row + sx] ?? 0;
    }
    temp[row] = Math.round(sum / windowSize);

    for (let x = 1; x < width; x += 1) {
      const removeX = Math.max(0, x - r - 1);
      const addX = Math.min(width - 1, x + r);
      sum += (source[row + addX] ?? 0) - (source[row + removeX] ?? 0);
      temp[row + x] = Math.round(sum / windowSize);
    }
  }

  // Vertical pass
  for (let x = 0; x < width; x += 1) {
    let sum = 0;
    for (let dy = -r; dy <= r; dy += 1) {
      const sy = Math.min(height - 1, Math.max(0, dy));
      sum += temp[sy * width + x] ?? 0;
    }
    out[x] = Math.round(sum / windowSize);

    for (let y = 1; y < height; y += 1) {
      const removeY = Math.max(0, y - r - 1);
      const addY = Math.min(height - 1, y + r);
      sum += (temp[addY * width + x] ?? 0) - (temp[removeY * width + x] ?? 0);
      out[y * width + x] = Math.round(sum / windowSize);
    }
  }

  return out;
}

export function createHistoryStack(initial: HistorySnapshot): HistoryStack {
  return {
    entries: [initial],
    activeIndex: 0,
  };
}

export function pushHistorySnapshot(
  stack: HistoryStack,
  snapshot: HistorySnapshot,
  maxSnapshots: number = MAX_HISTORY_SNAPSHOTS,
): HistoryStack {
  const truncated = stack.entries.slice(0, stack.activeIndex + 1);
  truncated.push(snapshot);
  if (truncated.length > maxSnapshots) {
    // Keep the oldest initial cutout at slot 0 so "Reset Mask" always works,
    // and drop the oldest intermediate edit next to it.
    const next = [truncated[0]!, ...truncated.slice(truncated.length - maxSnapshots + 1)];
    return {
      entries: next,
      activeIndex: next.length - 1,
    };
  }
  return {
    entries: truncated,
    activeIndex: truncated.length - 1,
  };
}

export function canUndo(stack: HistoryStack | null): boolean {
  return Boolean(stack && stack.activeIndex > 0);
}

export function canRedo(stack: HistoryStack | null): boolean {
  return Boolean(stack && stack.activeIndex < stack.entries.length - 1);
}

export function undoHistory(stack: HistoryStack): HistoryStack {
  if (stack.activeIndex <= 0) return stack;
  return {
    entries: stack.entries,
    activeIndex: stack.activeIndex - 1,
  };
}

export function redoHistory(stack: HistoryStack): HistoryStack {
  if (stack.activeIndex >= stack.entries.length - 1) return stack;
  return {
    entries: stack.entries,
    activeIndex: stack.activeIndex + 1,
  };
}

export function sanitizeExportFilename(
  originalName: string,
  includeBackdrop: boolean,
  format: ExportFormat,
): string {
  const cleaned = originalName
    .replace(/\.[^.]+$/, '')
    .replace(/[^\w.-]+/g, '-')
    .replace(/^[.-]+|[.-]+$/g, '');
  const base = cleaned || 'image';
  if (!includeBackdrop) {
    return `${base}-no-bg.png`;
  }
  return format === 'jpeg' ? `${base}-backdrop.jpg` : `${base}-backdrop.png`;
}
