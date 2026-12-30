/**
 * Pure batch state and dimension calculation helpers for the AHADEX Fullscreen
 * Image Resizer Studio. Kept DOM-free so unit tests run directly in Node.
 */

import type { ImageDimensions, OutputFormat, ResizeOptions } from '../types';
import { computeOutputDimensions } from '../types';

export type ResizeStudioMode = 'pixels' | 'percent' | 'presets';
export type PresetFitMode = 'fit' | 'exact';

export interface ResizePresetSpec {
  readonly id: string;
  readonly width: number;
  readonly height: number;
  readonly shortLabel: string;
}

export const STUDIO_PRESETS: readonly ResizePresetSpec[] = [
  { id: 'ig-square', width: 1080, height: 1080, shortLabel: 'IG 1080²' },
  { id: 'ig-portrait', width: 1080, height: 1350, shortLabel: '4:5 Portrait' },
  { id: 'ig-story', width: 1080, height: 1920, shortLabel: 'Story 9:16' },
  { id: 'yt-thumb', width: 1280, height: 720, shortLabel: 'YT 720p' },
  { id: 'fhd', width: 1920, height: 1080, shortLabel: 'FHD 1080p' },
  { id: 'fb-cover', width: 820, height: 312, shortLabel: 'FB Cover' },
  { id: 'web-800', width: 800, height: 800, shortLabel: 'Web 800' },
  { id: 'passport', width: 300, height: 300, shortLabel: 'ID 300²' },
] as const;

export interface ResizeSettings {
  readonly mode: ResizeStudioMode;
  readonly width: number;
  readonly height: number;
  readonly aspectLocked: boolean;
  /** When aspectLocked is true in pixels mode, which axis drives the proportion. */
  readonly anchorAxis: 'width' | 'height';
  readonly percent: number;
  readonly presetId: string;
  readonly presetFit: PresetFitMode;
  readonly format: OutputFormat;
  readonly quality: number;
}

export const DEFAULT_RESIZE_SETTINGS: ResizeSettings = {
  mode: 'pixels',
  width: 1080,
  height: 1080,
  aspectLocked: true,
  anchorAxis: 'width',
  percent: 50,
  presetId: 'ig-square',
  presetFit: 'fit',
  format: 'webp',
  quality: 0.85,
};

export interface ResizeBatchItemResult {
  readonly blob: Blob;
  readonly previewUrl: string;
  readonly outputSize: number;
  readonly outputMime: string;
  readonly outputName: string;
  readonly originalWidth: number;
  readonly originalHeight: number;
  readonly outputWidth: number;
  readonly outputHeight: number;
  readonly durationMs: number;
  readonly settingsKey: string;
}

export interface ResizeBatchItem {
  readonly id: string;
  readonly file: File;
  readonly originalUrl: string;
  readonly originalSize: number;
  readonly originalWidth: number;
  readonly originalHeight: number;
  /** Optional per-photo override. Null inherits global batch settings. */
  readonly customSettings: ResizeSettings | null;
  readonly status: 'idle' | 'previewing' | 'resizing' | 'done' | 'error';
  readonly errorMessage: string | null;
  readonly result: ResizeBatchItemResult | null;
}

export const MIN_STUDIO_ZOOM = 0.8;
export const MAX_STUDIO_ZOOM = 4;
export const MIN_PIXEL_DIM = 1;
export const MAX_PIXEL_DIM = 8000;
export const MAX_OUTPUT_PIXELS = 25_000_000;

export function clampStudioZoom(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(MIN_STUDIO_ZOOM, Math.min(MAX_STUDIO_ZOOM, Math.round(value * 100) / 100));
}

export function clampDimension(value: number): number {
  if (!Number.isFinite(value)) return MIN_PIXEL_DIM;
  return Math.max(MIN_PIXEL_DIM, Math.min(MAX_PIXEL_DIM, Math.round(value)));
}

export function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 100;
  return Math.max(5, Math.min(200, Math.round(value)));
}

export function findPresetById(id: string): ResizePresetSpec {
  return STUDIO_PRESETS.find((p) => p.id === id) ?? STUDIO_PRESETS[0];
}

export function settingsCacheKey(s: ResizeSettings): string {
  const q = s.format === 'png' ? 'lossless' : Math.round(s.quality * 100);
  if (s.mode === 'percent') {
    return `pct|${clampPercent(s.percent)}|${s.format}|${q}`;
  }
  if (s.mode === 'presets') {
    const preset = findPresetById(s.presetId);
    return `pre|${preset.id}|${preset.width}x${preset.height}|${s.presetFit}|${s.format}|${q}`;
  }
  const lockFlag = s.aspectLocked ? `lock-${s.anchorAxis}` : 'free';
  return `px|${clampDimension(s.width)}x${clampDimension(s.height)}|${lockFlag}|${s.format}|${q}`;
}

export function resolveItemSettings(
  item: Pick<ResizeBatchItem, 'customSettings'>,
  globalSettings: ResizeSettings,
): ResizeSettings {
  return item.customSettings ?? globalSettings;
}

/**
 * Fits original dimensions inside a target bounding box while preserving
 * exact natural aspect ratio (never stretches or crops).
 */
export function fitInsideBox(
  original: ImageDimensions,
  boxWidth: number,
  boxHeight: number,
): ImageDimensions {
  const safeW = Math.max(1, original.width);
  const safeH = Math.max(1, original.height);
  const scale = Math.min(boxWidth / safeW, boxHeight / safeH);
  return {
    width: clampDimension(safeW * scale),
    height: clampDimension(safeH * scale),
  };
}

/**
 * Computes exact worker ResizeOptions for an image with known original size.
 */
export function buildEngineOptionsForItem(
  original: ImageDimensions,
  settings: ResizeSettings,
): ResizeOptions {
  const safeOrigW = original.width > 0 ? original.width : 1080;
  const safeOrigH = original.height > 0 ? original.height : 1080;
  const quality = Math.max(0.1, Math.min(1, settings.quality));

  if (settings.mode === 'percent') {
    const pct = clampPercent(settings.percent);
    const outW = clampDimension((safeOrigW * pct) / 100);
    const outH = clampDimension((safeOrigH * pct) / 100);
    return {
      format: settings.format,
      quality,
      width: outW,
      height: outH,
      maintainAspectRatio: true,
    };
  }

  if (settings.mode === 'presets') {
    const preset = findPresetById(settings.presetId);
    if (settings.presetFit === 'exact') {
      return {
        format: settings.format,
        quality,
        width: clampDimension(preset.width),
        height: clampDimension(preset.height),
        maintainAspectRatio: false,
      };
    }
    const fitted = fitInsideBox(
      { width: safeOrigW, height: safeOrigH },
      preset.width,
      preset.height,
    );
    return {
      format: settings.format,
      quality,
      width: fitted.width,
      height: fitted.height,
      maintainAspectRatio: true,
    };
  }

  // Pixels mode
  if (settings.aspectLocked) {
    if (settings.anchorAxis === 'height') {
      return {
        format: settings.format,
        quality,
        width: null,
        height: clampDimension(settings.height),
        maintainAspectRatio: true,
      };
    }
    return {
      format: settings.format,
      quality,
      width: clampDimension(settings.width),
      height: null,
      maintainAspectRatio: true,
    };
  }

  return {
    format: settings.format,
    quality,
    width: clampDimension(settings.width),
    height: clampDimension(settings.height),
    maintainAspectRatio: false,
  };
}

export function predictOutputDimensions(
  original: ImageDimensions,
  settings: ResizeSettings,
): ImageDimensions {
  if (original.width <= 0 || original.height <= 0) {
    if (settings.mode === 'presets') {
      const preset = findPresetById(settings.presetId);
      return { width: preset.width, height: preset.height };
    }
    return { width: clampDimension(settings.width), height: clampDimension(settings.height) };
  }
  const opts = buildEngineOptionsForItem(original, settings);
  return computeOutputDimensions(original, opts);
}

export function buildOutputFileName(
  originalName: string,
  format: OutputFormat,
  dims?: ImageDimensions,
): string {
  const clean = originalName.trim() || 'image';
  const base = clean.replace(/\.[^.]+$/, '') || clean;
  const ext = format === 'jpeg' ? 'jpg' : format;
  if (dims && dims.width > 0 && dims.height > 0) {
    return `${base}-${dims.width}x${dims.height}.${ext}`;
  }
  return `${base}-resized.${ext}`;
}

export function uniqueZipFileNames(names: readonly string[]): string[] {
  const used = new Map<string, number>();
  return names.map((name) => {
    const key = name.toLowerCase();
    const count = used.get(key) ?? 0;
    used.set(key, count + 1);
    if (count === 0) return name;
    const dot = name.lastIndexOf('.');
    if (dot > 0) {
      return `${name.slice(0, dot)}-${count + 1}${name.slice(dot)}`;
    }
    return `${name}-${count + 1}`;
  });
}

export interface ResizeBatchStats {
  readonly totalCount: number;
  readonly doneCount: number;
  readonly staleCount: number;
  readonly customCount: number;
  readonly originalTotalBytes: number;
  readonly outputTotalBytes: number;
}

export function computeResizeBatchStats(
  items: readonly ResizeBatchItem[],
  globalSettings: ResizeSettings,
): ResizeBatchStats {
  let doneCount = 0;
  let staleCount = 0;
  let customCount = 0;
  let originalTotalBytes = 0;
  let outputTotalBytes = 0;

  for (const item of items) {
    originalTotalBytes += item.originalSize;
    if (item.customSettings !== null) customCount++;

    const effectiveKey = settingsCacheKey(resolveItemSettings(item, globalSettings));
    if (item.result) {
      doneCount++;
      outputTotalBytes += item.result.outputSize;
      if (item.result.settingsKey !== effectiveKey) {
        staleCount++;
      }
    } else {
      outputTotalBytes += item.originalSize;
    }
  }

  return {
    totalCount: items.length,
    doneCount,
    staleCount,
    customCount,
    originalTotalBytes,
    outputTotalBytes,
  };
}

export function formatAspectRatioLabel(dims: ImageDimensions): string {
  if (dims.width <= 0 || dims.height <= 0) return '';
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const d = gcd(Math.round(dims.width), Math.round(dims.height));
  const rw = Math.round(dims.width / d);
  const rh = Math.round(dims.height / d);
  if (rw <= 20 && rh <= 20) return `${rw}:${rh}`;
  return `${(dims.width / dims.height).toFixed(2)}:1`;
}
