import { describe, expect, it } from 'vitest';
import {
  buildEngineOptionsForItem,
  buildOutputFileName,
  clampDimension,
  clampPercent,
  clampStudioZoom,
  computeResizeBatchStats,
  DEFAULT_RESIZE_SETTINGS,
  fitInsideBox,
  formatAspectRatioLabel,
  predictOutputDimensions,
  settingsCacheKey,
  uniqueZipFileNames,
  type ResizeBatchItem,
} from '../studio/batch';

describe('image-resizer studio batch helpers', () => {
  it('clamps studio zoom between 0.8 and 4', () => {
    expect(clampStudioZoom(0.2)).toBe(0.8);
    expect(clampStudioZoom(9)).toBe(4);
    expect(clampStudioZoom(1.756)).toBe(1.76);
    expect(clampStudioZoom(Number.NaN)).toBe(1);
  });

  it('clamps pixel dimensions and percentages safely', () => {
    expect(clampDimension(0)).toBe(1);
    expect(clampDimension(12000)).toBe(8000);
    expect(clampPercent(1)).toBe(5);
    expect(clampPercent(400)).toBe(200);
  });

  it('fits mixed aspect ratios proportionally inside presets without distorting', () => {
    expect(fitInsideBox({ width: 1600, height: 900 }, 1080, 1080)).toEqual({
      width: 1080,
      height: 608,
    });
    expect(fitInsideBox({ width: 900, height: 1350 }, 1080, 1080)).toEqual({
      width: 720,
      height: 1080,
    });
    expect(fitInsideBox({ width: 1200, height: 1200 }, 1080, 1080)).toEqual({
      width: 1080,
      height: 1080,
    });
  });

  it('builds exact engine options for pixels, percent, and presets modes', () => {
    const lockedW = buildEngineOptionsForItem(
      { width: 1600, height: 900 },
      {
        ...DEFAULT_RESIZE_SETTINGS,
        mode: 'pixels',
        width: 800,
        aspectLocked: true,
        anchorAxis: 'width',
      },
    );
    expect(lockedW.width).toBe(800);
    expect(lockedW.height).toBeNull();
    expect(lockedW.maintainAspectRatio).toBe(true);

    const lockedH = buildEngineOptionsForItem(
      { width: 1600, height: 900 },
      {
        ...DEFAULT_RESIZE_SETTINGS,
        mode: 'pixels',
        height: 450,
        aspectLocked: true,
        anchorAxis: 'height',
      },
    );
    expect(lockedH.width).toBeNull();
    expect(lockedH.height).toBe(450);

    const pct = buildEngineOptionsForItem(
      { width: 1600, height: 900 },
      { ...DEFAULT_RESIZE_SETTINGS, mode: 'percent', percent: 50 },
    );
    expect(pct.width).toBe(800);
    expect(pct.height).toBe(450);

    const exactPreset = buildEngineOptionsForItem(
      { width: 1600, height: 900 },
      { ...DEFAULT_RESIZE_SETTINGS, mode: 'presets', presetId: 'ig-square', presetFit: 'exact' },
    );
    expect(exactPreset.width).toBe(1080);
    expect(exactPreset.height).toBe(1080);
    expect(exactPreset.maintainAspectRatio).toBe(false);
  });

  it('predicts output dimensions and formats filenames + ZIP deduplication', () => {
    expect(
      predictOutputDimensions(
        { width: 1600, height: 900 },
        {
          ...DEFAULT_RESIZE_SETTINGS,
          mode: 'pixels',
          width: 1080,
          aspectLocked: true,
          anchorAxis: 'width',
        },
      ),
    ).toEqual({ width: 1080, height: 608 });
    expect(buildOutputFileName('photo.png', 'jpeg', { width: 1080, height: 608 })).toBe(
      'photo-1080x608.jpg',
    );
    expect(uniqueZipFileNames(['a.webp', 'A.webp', 'a.webp'])).toEqual([
      'a.webp',
      'A-2.webp',
      'a-3.webp',
    ]);
    expect(formatAspectRatioLabel({ width: 1600, height: 900 })).toBe('16:9');
    expect(formatAspectRatioLabel({ width: 900, height: 1350 })).toBe('2:3');
  });

  it('computes aggregate batch stats including stale & custom counts', () => {
    const baseKey = settingsCacheKey(DEFAULT_RESIZE_SETTINGS);
    const items: ResizeBatchItem[] = [
      {
        id: '1',
        file: new File(['x'], 'one.jpg', { type: 'image/jpeg' }),
        originalUrl: 'blob:1',
        originalSize: 1000,
        originalWidth: 1600,
        originalHeight: 900,
        customSettings: null,
        status: 'done',
        errorMessage: null,
        result: {
          blob: new Blob(['y']),
          previewUrl: 'blob:r1',
          outputSize: 400,
          outputMime: 'image/webp',
          outputName: 'one-1080x608.webp',
          originalWidth: 1600,
          originalHeight: 900,
          outputWidth: 1080,
          outputHeight: 608,
          durationMs: 12,
          settingsKey: baseKey,
        },
      },
      {
        id: '2',
        file: new File(['x'], 'two.png', { type: 'image/png' }),
        originalUrl: 'blob:2',
        originalSize: 2000,
        originalWidth: 1200,
        originalHeight: 1200,
        customSettings: { ...DEFAULT_RESIZE_SETTINGS, width: 500 },
        status: 'done',
        errorMessage: null,
        result: {
          blob: new Blob(['y']),
          previewUrl: 'blob:r2',
          outputSize: 600,
          outputMime: 'image/webp',
          outputName: 'two-500x500.webp',
          originalWidth: 1200,
          originalHeight: 1200,
          outputWidth: 500,
          outputHeight: 500,
          durationMs: 10,
          settingsKey: 'stale-key',
        },
      },
    ];
    const stats = computeResizeBatchStats(items, DEFAULT_RESIZE_SETTINGS);
    expect(stats.totalCount).toBe(2);
    expect(stats.doneCount).toBe(2);
    expect(stats.customCount).toBe(1);
    expect(stats.staleCount).toBe(1);
    expect(stats.originalTotalBytes).toBe(3000);
    expect(stats.outputTotalBytes).toBe(1000);
  });
});
