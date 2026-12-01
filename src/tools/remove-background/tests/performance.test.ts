/**
 * Performance tests for AI Image Background Remover pure mask pipeline,
 * preprocessing speed, and content/schema size budgets.
 */

import { describe, expect, it } from 'vitest';
import { FAQ, HOW_IT_WORKS, SECTIONS } from '../content';
import {
  applyAlphaMaskToRgba,
  normalizeSaliencyMap,
  refineAlphaMask,
  upscaleMaskBilinear,
} from '../engine/postprocess';
import { rgbaToU2NetTensor } from '../engine/preprocess';
import { validateImageBuffer, validateSelectedFileMeta } from '../engine/validation';
import { buildSchema } from '../schema';

function benchmark(fn: () => void, iterations: number): number {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) fn();
  return performance.now() - start;
}

describe('remove-background engine pipeline performance', () => {
  it('validates file metadata and magic bytes quickly over 5,000 iterations', () => {
    const pngBuf = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const ab = pngBuf.buffer;
    const elapsed = benchmark(() => {
      validateSelectedFileMeta({ name: 'photo.png', type: 'image/png', size: 120_000 });
      validateImageBuffer(ab, 'photo.png', 'image/png');
    }, 5000);
    expect(elapsed).toBeLessThan(200);
  });

  it('builds NCHW 320x320 input tensor within budget', () => {
    const src = new Uint8ClampedArray(320 * 320 * 4);
    for (let i = 0; i < src.length; i += 4) {
      src[i] = 180;
      src[i + 1] = 120;
      src[i + 2] = 60;
      src[i + 3] = 255;
    }

    const start = performance.now();
    const tensor = rgbaToU2NetTensor(src, 320, 320);
    const elapsed = performance.now() - start;

    expect(tensor.length).toBe(3 * 320 * 320);
    expect(elapsed).toBeLessThan(100);
  });

  it('upscales, feathers, and composites an 800x600 RGBA frame within budget', () => {
    const rawMask = new Float32Array(320 * 320);
    for (let i = 0; i < rawMask.length; i++) {
      rawMask[i] = i % 320 > 80 && i % 320 < 240 ? 0.95 : 0.03;
    }
    const width = 800;
    const height = 600;
    const sourceRgba = new Uint8ClampedArray(width * height * 4);
    sourceRgba.fill(200);

    const start = performance.now();
    const norm = normalizeSaliencyMap(rawMask);
    const upscaled = upscaleMaskBilinear(norm, 320, 320, width, height);
    const refined = refineAlphaMask(upscaled, width, height, 1.5);
    const composited = applyAlphaMaskToRgba(sourceRgba, refined, width, height);
    const elapsed = performance.now() - start;

    expect(composited.rgba.length).toBe(width * height * 4);
    expect(composited.transparentPixelRatio).toBeGreaterThan(0.3);
    expect(elapsed).toBeLessThan(1500);
  });
});

describe('remove-background content and schema size budgets', () => {
  it('keeps content JSON under 50 KB', () => {
    const json = JSON.stringify({ SECTIONS, FAQ, HOW_IT_WORKS });
    expect(json.length).toBeLessThan(50 * 1024);
  });

  it('keeps JSON-LD schema under 30 KB and renders 1,000x under 250ms', () => {
    const json = JSON.stringify(buildSchema('https://ahadex.online'));
    expect(json.length).toBeLessThan(30 * 1024);
    const elapsed = benchmark(() => {
      buildSchema('https://ahadex.online');
    }, 1000);
    expect(elapsed).toBeLessThan(250);
  });
});
