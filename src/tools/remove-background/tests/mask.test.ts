import { describe, expect, it } from 'vitest';
import {
  MAX_HISTORY_SNAPSHOTS,
  applyBrushToAlpha,
  blurAlphaMask,
  canRedo,
  canUndo,
  clampBrushSize,
  clampFeather,
  clampZoom,
  computeTransparentRatio,
  createHistoryStack,
  interpolateBrushPoints,
  pushHistorySnapshot,
  redoHistory,
  resolveBackdropHex,
  sanitizeExportFilename,
  undoHistory,
  type HistorySnapshot,
} from '../studio/mask';

function makeSnapshot(id: string, fillAlpha: number, kind: HistorySnapshot['kind'] = 'erase') {
  const alpha = new Uint8Array(16).fill(fillAlpha);
  return {
    id,
    kind,
    alpha,
    featherRadius: 1,
    transparentRatio: computeTransparentRatio(alpha),
    createdAt: Date.now(),
  } satisfies HistorySnapshot;
}

describe('remove-background studio mask helpers', () => {
  it('bounds zoom, brush size, and feather values safely', () => {
    expect(clampZoom(0.2)).toBe(0.8);
    expect(clampZoom(6)).toBe(4);
    expect(clampZoom(Number.NaN)).toBe(1);
    expect(clampZoom(1.567)).toBe(1.57);

    expect(clampBrushSize(1)).toBe(8);
    expect(clampBrushSize(500)).toBe(120);
    expect(clampBrushSize(42.4)).toBe(42);

    expect(clampFeather(-2)).toBe(0);
    expect(clampFeather(9)).toBe(3);
    expect(clampFeather(1.26)).toBe(1.5);
  });

  it('fills gaps evenly and handles zero distance in interpolateBrushPoints', () => {
    const single = interpolateBrushPoints(10, 20, 10, 20, 5);
    expect(single.length).toBe(1);
    expect(single[0]).toEqual({ x: 10, y: 20 });

    const pts = interpolateBrushPoints(0, 0, 100, 0, 25);
    expect(pts.length).toBe(5);
    expect(pts[0]).toEqual({ x: 0, y: 0 });
    expect(pts[4]).toEqual({ x: 100, y: 0 });
    expect(pts[2]?.x).toBe(50);
  });

  it('erases and restores pixels with smooth soft falloff', () => {
    const w = 21;
    const h = 21;
    const alpha = new Uint8Array(w * h).fill(255);

    const erased = applyBrushToAlpha(alpha, w, h, 10, 10, 5, 'soft', 'erase');
    expect(erased).toBeGreaterThan(0);
    expect(alpha[10 * w + 10]).toBe(0); // center erased completely
    expect(alpha[0]).toBe(255); // far corner untouched
    // Soft edge pixel at distance 4 (between innerR 2.1 and radius 5) is partially transparent
    const edgeAlpha = alpha[10 * w + 14] ?? -1;
    expect(edgeAlpha).toBeGreaterThan(0);
    expect(edgeAlpha).toBeLessThan(255);

    const restored = applyBrushToAlpha(alpha, w, h, 10, 10, 6, 'hard', 'restore');
    expect(restored).toBeGreaterThan(0);
    expect(alpha[10 * w + 10]).toBe(255);
  });

  it('softens hard mask edges and preserves flat masks', () => {
    const w = 12;
    const h = 12;
    const flat = new Uint8Array(w * h).fill(200);
    expect(blurAlphaMask(flat, w, h, 2)).toEqual(flat);

    const hard = new Uint8Array(w * h);
    for (let y = 0; y < h; y += 1) {
      for (let x = 0; x < 6; x += 1) {
        hard[y * w + x] = 255;
      }
    }
    const softened = blurAlphaMask(hard, w, h, 1);
    expect(softened[6 * w + 5] ?? 255).toBeLessThan(255);
    expect(softened[6 * w + 6] ?? 0).toBeGreaterThan(0);
  });

  it('supports undo, redo, branch truncation, and preserves initial cutout', () => {
    let stack = createHistoryStack(makeSnapshot('init', 255, 'ai-cutout'));
    expect(canUndo(stack)).toBe(false);
    expect(canRedo(stack)).toBe(false);

    stack = pushHistorySnapshot(stack, makeSnapshot('e1', 120, 'erase'));
    stack = pushHistorySnapshot(stack, makeSnapshot('e2', 40, 'erase'));
    expect(stack.entries.length).toBe(3);
    expect(canUndo(stack)).toBe(true);

    stack = undoHistory(stack);
    expect(stack.entries[stack.activeIndex]?.id).toBe('e1');
    expect(canRedo(stack)).toBe(true);

    // Pushing new branch discards undone future entry e2
    stack = pushHistorySnapshot(stack, makeSnapshot('r1', 200, 'restore'));
    expect(stack.entries.length).toBe(3);
    expect(stack.entries[2]?.id).toBe('r1');
    expect(canRedo(stack)).toBe(false);

    // Overflowing MAX_HISTORY_SNAPSHOTS keeps index 0 (initial cutout)
    for (let i = 0; i < 20; i += 1) {
      stack = pushHistorySnapshot(stack, makeSnapshot(`step-${i}`, 100, 'erase'));
    }
    expect(stack.entries.length).toBe(MAX_HISTORY_SNAPSHOTS);
    expect(stack.entries[0]?.id).toBe('init');

    const rewound = redoHistory(undoHistory(stack));
    expect(rewound.activeIndex).toBe(stack.activeIndex);
  });

  it('resolves backdrops and sanitizes export filenames deterministically', () => {
    expect(resolveBackdropHex('transparent', '#ff00aa')).toBeNull();
    expect(resolveBackdropHex('white', '#000000')).toBe('#ffffff');
    expect(resolveBackdropHex('passport-blue', '#000000')).toBe('#2563eb');
    expect(resolveBackdropHex('custom', '#11AA33')).toBe('#11aa33');
    expect(resolveBackdropHex('custom', 'not-a-hex')).toBe('#2563eb');

    expect(sanitizeExportFilename('my portrait (1).JPG', false, 'png')).toBe(
      'my-portrait-1-no-bg.png',
    );
    expect(sanitizeExportFilename('product.webp', true, 'png')).toBe('product-backdrop.png');
    expect(sanitizeExportFilename('id-photo.png', true, 'jpeg')).toBe('id-photo-backdrop.jpg');
    expect(sanitizeExportFilename('...png', false, 'png')).toBe('image-no-bg.png');
  });
});
