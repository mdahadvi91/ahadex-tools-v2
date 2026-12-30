/**
 * Vitest unit tests for the Batch Image Compressor Studio pure state helpers:
 * global vs per-photo overrides, aggregate savings math, stale detection,
 * unique ZIP filename deduplication, resize presets, and pinch-zoom clamping.
 */

import { describe, expect, it } from 'vitest';
import {
  buildOutputFileName,
  clampStudioZoom,
  computeBatchStats,
  computeSizeDeltaLabel,
  dimensionToResizePreset,
  optionsCacheKey,
  resizePresetToDimension,
  resolveItemOptions,
  uniqueZipFileNames,
  type BatchItem,
} from '../studio/batch';
import type { CompressionOptions } from '../types';

const makeDummyItem = (
  id: string,
  size: number,
  customOptions: CompressionOptions | null = null,
  resultSize?: number,
  resultKey?: string,
): BatchItem => ({
  id,
  file: new File(['x'], `${id}.jpg`, { type: 'image/jpeg' }),
  originalUrl: `blob:${id}`,
  originalSize: size,
  originalWidth: 1200,
  originalHeight: 800,
  customOptions,
  status: resultSize !== undefined ? 'done' : 'idle',
  errorMessage: null,
  result:
    resultSize !== undefined
      ? {
          blob: new Blob(['y'], { type: 'image/webp' }),
          previewUrl: `blob:${id}-out`,
          outputSize: resultSize,
          outputMime: 'image/webp',
          outputName: `${id}.webp`,
          originalWidth: 1200,
          originalHeight: 800,
          outputWidth: 1200,
          outputHeight: 800,
          durationMs: 12,
          optionsKey: resultKey ?? 'webp|75|2560',
        }
      : null,
});

describe('image-compressor batch studio helpers', () => {
  it('resolves per-photo custom overrides independently from global batch options', () => {
    const globalOpts: CompressionOptions = {
      format: 'webp',
      quality: 0.75,
      resizeToMaxDimension: 2560,
    };
    const customOpts: CompressionOptions = {
      format: 'png',
      quality: 1,
      resizeToMaxDimension: null,
    };

    const a = makeDummyItem('a', 500_000, null);
    const b = makeDummyItem('b', 800_000, customOpts);

    expect(resolveItemOptions(a, globalOpts)).toEqual(globalOpts);
    expect(resolveItemOptions(b, globalOpts)).toEqual(customOpts);
    expect(optionsCacheKey(customOpts)).toBe('png|lossless|orig');
  });

  it('computes aggregate batch savings and detects stale items when settings change', () => {
    const globalOpts: CompressionOptions = {
      format: 'webp',
      quality: 0.75,
      resizeToMaxDimension: 2560,
    };
    const items = [
      makeDummyItem('1', 1_000_000, null, 300_000, optionsCacheKey(globalOpts)),
      makeDummyItem('2', 1_000_000, null, 400_000, 'webp|60|1920'),
      makeDummyItem('3', 500_000, null),
    ];

    const stats = computeBatchStats(items, globalOpts);
    expect(stats.totalCount).toBe(3);
    expect(stats.doneCount).toBe(2);
    expect(stats.staleCount).toBe(1);
    expect(stats.originalTotalBytes).toBe(2_500_000);
    expect(stats.outputTotalBytes).toBe(1_200_000);
    expect(stats.savedBytes).toBe(1_300_000);
    expect(stats.savedPercent).toBe(52);
  });

  it('deduplicates output filenames safely when batch files collide in a ZIP', () => {
    expect(buildOutputFileName('holiday.photo.PNG', 'jpeg')).toBe('holiday.photo.jpg');
    expect(uniqueZipFileNames(['cover.webp', 'cover.webp', 'cover.webp', 'icon.png'])).toEqual([
      'cover.webp',
      'cover-2.webp',
      'cover-3.webp',
      'icon.png',
    ]);
  });

  it('handles resize presets, zoom clamping, and size delta labels cleanly', () => {
    expect(dimensionToResizePreset(null)).toBe('original');
    expect(dimensionToResizePreset(1920)).toBe('1920');
    expect(dimensionToResizePreset(1440)).toBe('custom');
    expect(resizePresetToDimension('1280', 1600)).toBe(1280);
    expect(resizePresetToDimension('custom', 1550)).toBe(1550);
    expect(resizePresetToDimension('custom', 40)).toBeNull();

    expect(clampStudioZoom(0.1)).toBe(0.8);
    expect(clampStudioZoom(2.5)).toBe(2.5);
    expect(clampStudioZoom(12)).toBe(4);

    expect(computeSizeDeltaLabel(1000, 350)).toEqual({ kind: 'smaller', percent: 65 });
    expect(computeSizeDeltaLabel(1000, 1200)).toEqual({ kind: 'larger', percent: 20 });
    expect(computeSizeDeltaLabel(1000, 1000)).toEqual({ kind: 'same', percent: 0 });
  });
});
