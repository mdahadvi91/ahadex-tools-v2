/**
 * Unit tests for AI Image Background Remover pure engine math, preprocessing,
 * postprocessing, PNG header inspection, and worker cancellation/concurrency lifecycle.
 */

import { describe, it, expect, vi } from 'vitest';
import { U2NETP_IMAGENET_MEAN, U2NETP_IMAGENET_STD, U2NETP_INPUT_SIZE } from '../engine/model';
import { rgbaToU2NetTensor } from '../engine/preprocess';
import {
  applyAlphaMaskToRgba,
  normalizeSaliencyMap,
  refineAlphaMask,
  upscaleMaskBilinear,
} from '../engine/postprocess';
import { inspectPngIhdr } from '../engine/image-export';
import { BackgroundRemoverEngine } from '../engine';
import { BgRemoverError } from '../types';

describe('rgbaToU2NetTensor', () => {
  it('converts RGBA pixels to normalized NCHW float32 tensor using ImageNet stats', () => {
    const w = U2NETP_INPUT_SIZE;
    const h = U2NETP_INPUT_SIZE;
    const pixels = w * h;
    const rgba = new Uint8ClampedArray(pixels * 4);
    // Pixel 0: pure white (255, 255, 255, 255)
    rgba[0] = 255;
    rgba[1] = 255;
    rgba[2] = 255;
    rgba[3] = 255;
    // Pixel 1: pure black (0, 0, 0, 255)
    rgba[4] = 0;
    rgba[5] = 0;
    rgba[6] = 0;
    rgba[7] = 255;

    const tensor = rgbaToU2NetTensor(rgba, w, h);
    expect(tensor.length).toBe(3 * pixels);

    expect(tensor[0]).toBeCloseTo((1 - U2NETP_IMAGENET_MEAN[0]) / U2NETP_IMAGENET_STD[0], 4);
    expect(tensor[pixels]).toBeCloseTo((1 - U2NETP_IMAGENET_MEAN[1]) / U2NETP_IMAGENET_STD[1], 4);
    expect(tensor[2 * pixels]).toBeCloseTo(
      (1 - U2NETP_IMAGENET_MEAN[2]) / U2NETP_IMAGENET_STD[2],
      4,
    );

    expect(tensor[1]).toBeCloseTo(-U2NETP_IMAGENET_MEAN[0] / U2NETP_IMAGENET_STD[0], 4);
  });
});

describe('postprocessing mask pipeline', () => {
  it('normalizes saliency maps safely and avoids divide-by-zero on uniform maps', () => {
    const dynamic = normalizeSaliencyMap(new Float32Array([0.1, 0.5, 0.9]));
    expect(dynamic[0]).toBeCloseTo(0, 4);
    expect(dynamic[1]).toBeCloseTo(0.5, 4);
    expect(dynamic[2]).toBeCloseTo(1, 4);

    const flat = normalizeSaliencyMap(new Float32Array([0.75, 0.75, 0.75]));
    expect(flat[0]).toBeCloseTo(0.75, 4);
    expect(Number.isNaN(flat[0])).toBe(false);
  });

  it('upscales mask bilinearly while keeping background corners transparent and foreground center opaque', () => {
    const src = new Float32Array(320 * 320);
    for (let y = 100; y < 220; y++) {
      for (let x = 100; x < 220; x++) {
        src[y * 320 + x] = 1;
      }
    }

    const upscaled = upscaleMaskBilinear(src, 320, 320, 640, 640);
    expect(upscaled.length).toBe(640 * 640);
    expect(upscaled[0]).toBe(0);
    expect(upscaled[320 * 640 + 320]).toBeCloseTo(1, 3);
  });

  it('refines alpha mask and builds real RGBA transparency with zeroed RGB in transparent regions', () => {
    const width = 32;
    const height = 32;
    const mask = new Float32Array(width * height);
    const sourceRgba = new Uint8ClampedArray(width * height * 4);

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = y * width + x;
        const p = idx * 4;
        sourceRgba[p] = 200;
        sourceRgba[p + 1] = 120;
        sourceRgba[p + 2] = 60;
        sourceRgba[p + 3] = 255;

        const isSubject = x >= 10 && x <= 22 && y >= 10 && y <= 22;
        mask[idx] = isSubject ? 0.98 : 0.01;
      }
    }

    const refined = refineAlphaMask(mask, width, height, 1.0);
    const { rgba, transparentPixelRatio } = applyAlphaMaskToRgba(
      sourceRgba,
      refined,
      width,
      height,
    );

    expect(transparentPixelRatio).toBeGreaterThan(0.5);
    // Corner pixel is transparent (alpha == 0, RGB cleared)
    expect(rgba[3]).toBe(0);
    expect(rgba[0]).toBe(0);
    // Center pixel is solid foreground (alpha == 255, original color intact)
    const centerP = (16 * width + 16) * 4;
    expect(rgba[centerP + 3]).toBe(255);
    expect(rgba[centerP]).toBe(200);
    expect(rgba[centerP + 1]).toBe(120);
    expect(rgba[centerP + 2]).toBe(60);
  });
});

describe('inspectPngIhdr', () => {
  it('identifies valid RGBA PNG headers vs non-PNG bytes', () => {
    const buf = new ArrayBuffer(32);
    const bytes = new Uint8Array(buf);
    bytes.set([137, 80, 78, 71, 13, 10, 26, 10], 0);
    const view = new DataView(buf);
    view.setUint32(16, 128, false);
    view.setUint32(20, 64, false);
    bytes[24] = 8; // bit depth
    bytes[25] = 6; // RGBA

    const inspected = inspectPngIhdr(buf);
    expect(inspected.isPng).toBe(true);
    expect(inspected.width).toBe(128);
    expect(inspected.height).toBe(64);
    expect(inspected.colorType).toBe(6);
    expect(inspected.hasAlphaChannel).toBe(true);

    expect(inspectPngIhdr(new ArrayBuffer(12)).isPng).toBe(false);
  });
});

describe('BackgroundRemoverEngine concurrency and cancellation', () => {
  it('prevents duplicate concurrent processing requests and cancels cleanly', async () => {
    const terminateSpy = vi.fn();
    const target = new EventTarget();
    const mockWorker = Object.assign(target, {
      postMessage: vi.fn(),
      terminate: terminateSpy,
      onerror: null,
      onmessage: null,
      onmessageerror: null,
    }) as unknown as Worker;

    const engine = new BackgroundRemoverEngine();
    // Inject mock worker + window Worker availability for deterministic Node test
    (engine as unknown as { worker: Worker }).worker = mockWorker;
    vi.stubGlobal('Worker', function MockWorker() {
      return mockWorker;
    });

    const job1 = engine.removeBackground({
      bytes: new ArrayBuffer(16),
      inputMime: 'image/png',
      fileName: 'photo.png',
      options: { featherRadius: 1 },
    });

    expect(engine.isBusy()).toBe(true);

    await expect(
      engine.removeBackground({
        bytes: new ArrayBuffer(16),
        inputMime: 'image/png',
        fileName: 'photo2.png',
        options: { featherRadius: 1 },
      }),
    ).rejects.toMatchObject({ code: 'inference-failed' });

    engine.cancel();
    await expect(job1).rejects.toBeInstanceOf(BgRemoverError);
    await expect(job1).rejects.toMatchObject({ code: 'processing-cancelled' });
    expect(terminateSpy).toHaveBeenCalledTimes(1);
    expect(engine.isBusy()).toBe(false);

    vi.unstubAllGlobals();
  });
});
