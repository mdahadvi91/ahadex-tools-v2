/**
 * Vitest unit tests for the Photoshop-style single-layer-first studio state engine,
 * natural blur strength curve, seamless corner resize math, and 2-finger pinch clamp.
 */

import { describe, expect, it } from 'vitest';
import { applyBlurToPixels, strengthToBlurRadius } from '../engine/effects';
import type { RedactionRegion } from '../types';
import {
  appendRegionToLayer,
  clampZoom,
  computeResizeBox,
  createInitialLayerHistory,
  DEFAULT_SOFT_BLUR_STRENGTH,
  deleteLayerById,
  flattenVisibleLayerRegions,
  getActiveLayer,
  getCurrentLayerEntry,
  pushLayerSnapshot,
  stepLayerHistory,
  updateLayerStyle,
} from '../studio/layers';

const sampleStroke = (id: string, x = 40): RedactionRegion => ({
  id,
  label: 'Blur Brush',
  shape: 'brush',
  effect: 'blur',
  strength: DEFAULT_SOFT_BLUR_STRENGTH,
  solidColor: '#0f172a',
  x,
  y: 40,
  width: 60,
  height: 60,
  brushRadius: 18,
  points: [
    { x, y: 50 },
    { x: x + 20, y: 50 },
  ],
});

describe('blur-photo photoshop studio layers & soft blur calibration', () => {
  it('keeps natural frosted blur radius gentle at low percentages instead of washing out to white', () => {
    expect(DEFAULT_SOFT_BLUR_STRENGTH).toBe(25);
    expect(strengthToBlurRadius(15)).toBeLessThanOrEqual(5);
    expect(strengthToBlurRadius(25)).toBeLessThanOrEqual(7);
    expect(strengthToBlurRadius(100)).toBeGreaterThanOrEqual(18);
  });

  it('accumulates multiple strokes inside Layer 1 and supports clean Undo/Redo per stroke', () => {
    let hist = createInitialLayerHistory('Loaded photo', 'Layer 1');
    const e0 = getCurrentLayerEntry(hist);
    const activeId = getActiveLayer(e0).id;

    const after1 = appendRegionToLayer(e0.layers, activeId, sampleStroke('s1', 20));
    hist = pushLayerSnapshot(hist, 'Stroke 1', after1, activeId, 's1');

    const after2 = appendRegionToLayer(after1, activeId, sampleStroke('s2', 100));
    hist = pushLayerSnapshot(hist, 'Stroke 2', after2, activeId, 's2');

    expect(getCurrentLayerEntry(hist).layers).toHaveLength(1);
    expect(flattenVisibleLayerRegions(getCurrentLayerEntry(hist).layers)).toHaveLength(2);

    hist = stepLayerHistory(hist, -1);
    expect(flattenVisibleLayerRegions(getCurrentLayerEntry(hist).layers)).toHaveLength(1);

    hist = stepLayerHistory(hist, 1);
    expect(flattenVisibleLayerRegions(getCurrentLayerEntry(hist).layers)).toHaveLength(2);
  });

  it('updates every stroke in a layer immediately when Blur % or Effect changes and respects eye visibility', () => {
    const hist = createInitialLayerHistory('Loaded', 'Layer 1');
    const e0 = getCurrentLayerEntry(hist);
    const lid = e0.activeLayerId;

    let layers = appendRegionToLayer(e0.layers, lid, sampleStroke('s1'));
    layers = updateLayerStyle(layers, lid, { effect: 'pixelate', strength: 45 });
    expect(layers[0]?.regions[0]?.effect).toBe('pixelate');
    expect(layers[0]?.regions[0]?.strength).toBe(45);

    layers = updateLayerStyle(layers, lid, { visible: false });
    expect(flattenVisibleLayerRegions(layers)).toHaveLength(0);

    const deleted = deleteLayerById(layers, lid, 'Layer 1');
    expect(deleted.layers).toHaveLength(1);
    expect(deleted.layers[0]?.regions).toHaveLength(0);
  });

  it('clamps 2-finger pinch zoom and computes accurate corner resize box bounds', () => {
    expect(clampZoom(0.2)).toBe(0.8);
    expect(clampZoom(1.85)).toBe(1.85);
    expect(clampZoom(9)).toBe(4);

    const resized = computeResizeBox(
      { x: 100, y: 100, width: 100, height: 80 },
      'se',
      250,
      210,
      500,
      400,
    );
    expect(resized).toEqual({ x: 100, y: 100, width: 150, height: 110 });

    const shrunkMin = computeResizeBox(
      { x: 100, y: 100, width: 100, height: 80 },
      'nw',
      900,
      900,
      500,
      400,
    );
    expect(shrunkMin.width).toBeGreaterThanOrEqual(14);
    expect(shrunkMin.height).toBeGreaterThanOrEqual(14);
  });

  it('preserves opaque bright RGBA pixels without Uint8Array overflow wrap-around', () => {
    const w = 160;
    const h = 100;
    const pixels = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      pixels[i * 4] = 250;
      pixels[i * 4 + 1] = 248;
      pixels[i * 4 + 2] = 230;
      pixels[i * 4 + 3] = 255;
    }

    applyBlurToPixels(pixels, w, h, {
      id: 'bright-cream',
      label: 'Blur Box',
      shape: 'rect',
      effect: 'blur',
      strength: 25,
      solidColor: '#0f172a',
      x: 20,
      y: 20,
      width: 120,
      height: 60,
    });

    const center = (50 * w + 80) * 4;
    expect(pixels[center]).toBeGreaterThanOrEqual(248);
    expect(pixels[center + 1]).toBeGreaterThanOrEqual(246);
    expect(pixels[center + 2]).toBeGreaterThanOrEqual(228);
    expect(pixels[center + 3]).toBe(255);
  });

  it('keeps dark text strokes softly frosted instead of erasing completely to solid white at 25%', () => {
    const w = 140;
    const h = 60;
    const pixels = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      pixels[i * 4] = 252;
      pixels[i * 4 + 1] = 252;
      pixels[i * 4 + 2] = 252;
      pixels[i * 4 + 3] = 255;
    }
    // Draw a bold dark letter bar inside the region
    for (let y = 18; y < 42; y++) {
      for (let x = 35; x < 105; x++) {
        if ((x >= 35 && x < 47) || (x >= 60 && x < 72) || (x >= 85 && x < 97)) {
          const idx = (y * w + x) * 4;
          pixels[idx] = 20;
          pixels[idx + 1] = 25;
          pixels[idx + 2] = 35;
        }
      }
    }

    applyBlurToPixels(pixels, w, h, {
      id: 'soft-text',
      label: 'Blur Box',
      shape: 'rect',
      effect: 'blur',
      strength: 25,
      solidColor: '#0f172a',
      x: 20,
      y: 10,
      width: 100,
      height: 40,
    });

    const overStroke = (30 * w + 66) * 4;
    expect(pixels[overStroke + 3]).toBe(255);
    // Frosted silhouette stays visibly darker than white paper while softened from raw #141923
    expect(pixels[overStroke]).toBeGreaterThan(35);
    expect(pixels[overStroke]).toBeLessThan(215);
  });
});
