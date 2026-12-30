/**
 * Pure batch state helpers for the AHADEX Fullscreen Image Compressor Studio.
 * Handles global batch options, per-photo custom overrides, aggregate byte savings,
 * output filename sanitization, resize preset selection, and pinch-zoom clamping.
 */

import type { CompressionOptions, CompressionPreset, OutputFormat } from '../types';
import { presetToOptions, savingsPercent } from '../types';

export type ResizePreset = 'original' | '2560' | '1920' | '1280' | 'custom';

export interface BatchItemResult {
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
  readonly optionsKey: string;
}

export interface BatchItem {
  readonly id: string;
  readonly file: File;
  readonly originalUrl: string;
  readonly originalSize: number;
  readonly originalWidth: number;
  readonly originalHeight: number;
  /** Optional per-photo override. Null means inherit global batch options. */
  readonly customOptions: CompressionOptions | null;
  readonly status: 'idle' | 'previewing' | 'compressing' | 'done' | 'error';
  readonly errorMessage: string | null;
  readonly result: BatchItemResult | null;
}

export const MIN_STUDIO_ZOOM = 0.8;
export const MAX_STUDIO_ZOOM = 4;

export function clampStudioZoom(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(MIN_STUDIO_ZOOM, Math.min(MAX_STUDIO_ZOOM, Math.round(value * 100) / 100));
}

export function optionsCacheKey(opts: CompressionOptions): string {
  const q = opts.format === 'png' ? 'lossless' : Math.round(opts.quality * 100);
  return `${opts.format}|${q}|${opts.resizeToMaxDimension ?? 'orig'}`;
}

export function resolveItemOptions(
  item: Pick<BatchItem, 'customOptions'>,
  globalOptions: CompressionOptions,
): CompressionOptions {
  return item.customOptions ?? globalOptions;
}

export function buildOutputFileName(originalName: string, format: OutputFormat): string {
  const clean = originalName.trim() || 'image';
  const base = clean.replace(/\.[^.]+$/, '') || clean;
  const ext = format === 'jpeg' ? 'jpg' : format;
  return `${base}.${ext}`;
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

export function resizePresetToDimension(
  preset: ResizePreset,
  customValue: number | null,
): number | null {
  switch (preset) {
    case 'original':
      return null;
    case '2560':
      return 2560;
    case '1920':
      return 1920;
    case '1280':
      return 1280;
    case 'custom':
      return customValue && customValue >= 100 && customValue <= 8000
        ? Math.round(customValue)
        : null;
  }
}

export function dimensionToResizePreset(dim: number | null): ResizePreset {
  if (dim === null) return 'original';
  if (dim === 2560) return '2560';
  if (dim === 1920) return '1920';
  if (dim === 1280) return '1280';
  return 'custom';
}

export function applyPresetForBatch(
  preset: CompressionPreset,
  items: readonly Pick<BatchItem, 'originalSize'>[],
): CompressionOptions {
  const representative =
    items.length > 0 ? Math.max(...items.map((item) => item.originalSize)) : 400 * 1024;
  return presetToOptions(preset, representative);
}

export interface BatchAggregateStats {
  readonly totalCount: number;
  readonly doneCount: number;
  readonly staleCount: number;
  readonly customCount: number;
  readonly originalTotalBytes: number;
  readonly outputTotalBytes: number;
  readonly savedBytes: number;
  readonly savedPercent: number;
}

export function computeBatchStats(
  items: readonly BatchItem[],
  globalOptions: CompressionOptions,
): BatchAggregateStats {
  let doneCount = 0;
  let staleCount = 0;
  let customCount = 0;
  let originalTotalBytes = 0;
  let outputTotalBytes = 0;

  for (const item of items) {
    originalTotalBytes += item.originalSize;
    if (item.customOptions !== null) customCount++;

    const effectiveKey = optionsCacheKey(resolveItemOptions(item, globalOptions));
    if (item.result) {
      doneCount++;
      outputTotalBytes += item.result.outputSize;
      if (item.result.optionsKey !== effectiveKey) {
        staleCount++;
      }
    } else {
      outputTotalBytes += item.originalSize;
    }
  }

  const savedBytes = Math.max(0, originalTotalBytes - outputTotalBytes);
  return {
    totalCount: items.length,
    doneCount,
    staleCount,
    customCount,
    originalTotalBytes,
    outputTotalBytes,
    savedBytes,
    savedPercent: doneCount > 0 ? savingsPercent(originalTotalBytes, outputTotalBytes) : 0,
  };
}

export function computeSizeDeltaLabel(
  originalSize: number,
  compressedSize: number,
): { readonly kind: 'smaller' | 'larger' | 'same'; readonly percent: number } {
  if (originalSize <= 0 || compressedSize === originalSize) {
    return { kind: 'same', percent: 0 };
  }
  if (compressedSize < originalSize) {
    return {
      kind: 'smaller',
      percent: Math.round(((originalSize - compressedSize) / originalSize) * 100),
    };
  }
  return {
    kind: 'larger',
    percent: Math.round(((compressedSize - originalSize) / originalSize) * 100),
  };
}
