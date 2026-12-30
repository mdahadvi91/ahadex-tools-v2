import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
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
    assert.equal(clampStudioZoom(0.2), 0.8);
    assert.equal(clampStudioZoom(9), 4);
    assert.equal(clampStudioZoom(1.756), 1.76);
    assert.equal(clampStudioZoom(Number.NaN), 1);
  });

  it('clamps pixel dimensions and percentages safely', () => {
    assert.equal(clampDimension(0), 1);
    assert.equal(clampDimension(12000), 8000);
    assert.equal(clampPercent(1), 5);
    assert.equal(clampPercent(400), 200);
  });

  it('fits mixed aspect ratios proportionally inside presets without distorting', () => {
    assert.deepEqual(fitInsideBox({ width: 1600, height: 900 }, 1080, 1080), {
      width: 1080,
      height: 608,
    });
    assert.deepEqual(fitInsideBox({ width: 900, height: 1350 }, 1080, 1080), {
      width: 720,
      height: 1080,
    });
    assert.deepEqual(fitInsideBox({ width: 1200, height: 1200 }, 1080, 1080), {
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
    assert.equal(lockedW.width, 800);
    assert.equal(lockedW.height, null);
    assert.equal(lockedW.maintainAspectRatio, true);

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
    assert.equal(lockedH.width, null);
    assert.equal(lockedH.height, 450);

    const pct = buildEngineOptionsForItem(
      { width: 1600, height: 900 },
      { ...DEFAULT_RESIZE_SETTINGS, mode: 'percent', percent: 50 },
    );
    assert.equal(pct.width, 800);
    assert.equal(pct.height, 450);

    const exactPreset = buildEngineOptionsForItem(
      { width: 1600, height: 900 },
      { ...DEFAULT_RESIZE_SETTINGS, mode: 'presets', presetId: 'ig-square', presetFit: 'exact' },
    );
    assert.equal(exactPreset.width, 1080);
    assert.equal(exactPreset.height, 1080);
    assert.equal(exactPreset.maintainAspectRatio, false);
  });

  it('predicts output dimensions and formats filenames + ZIP deduplication', () => {
    assert.deepEqual(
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
      { width: 1080, height: 608 },
    );
    assert.equal(
      buildOutputFileName('photo.png', 'jpeg', { width: 1080, height: 608 }),
      'photo-1080x608.jpg',
    );
    assert.deepEqual(uniqueZipFileNames(['a.webp', 'A.webp', 'a.webp']), [
      'a.webp',
      'A-2.webp',
      'a-3.webp',
    ]);
    assert.equal(formatAspectRatioLabel({ width: 1600, height: 900 }), '16:9');
    assert.equal(formatAspectRatioLabel({ width: 900, height: 1350 }), '2:3');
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
    assert.equal(stats.totalCount, 2);
    assert.equal(stats.doneCount, 2);
    assert.equal(stats.customCount, 1);
    assert.equal(stats.staleCount, 1);
    assert.equal(stats.originalTotalBytes, 3000);
    assert.equal(stats.outputTotalBytes, 1000);
  });
});
