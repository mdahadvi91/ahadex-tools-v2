/**
 * Security & malformed binary resilience tests for Privacy Photo Blur & Redact.
 */

import { afterEach, describe, expect, it, vi } from 'vitest';
import { validateImageMagicBytes } from '../engine';
import { analyzePhotoWithAi, resetAiAnalyzerSessionsForTesting } from '../engine/ai-analyzer';
import { generateBlazeFaceAnchors } from '../engine/smart-vision';
import { BlurPhotoError, MAX_IMAGE_BYTES } from '../types';

const trackedTensors: { id: string; disposed: boolean }[] = [];
let shouldThrowMeshOnCall = -1;
let meshCallCount = 0;

function makeTrackedTensor(id: string, data: Float32Array) {
  const tracker = { id, disposed: false };
  trackedTensors.push(tracker);
  return {
    data,
    dispose: () => {
      tracker.disposed = true;
    },
  };
}

function buildTwoFaceBlazeOutputs() {
  const anchors = generateBlazeFaceAnchors();
  const scores = new Float32Array(896).fill(-10);
  const regs = new Float32Array(896 * 16);

  for (const [anchorIdx, cx, cy] of [
    [100, 0.28, 0.4],
    [350, 0.72, 0.45],
  ] as const) {
    scores[anchorIdx] = 5.0;
    regs[anchorIdx * 16 + 0] = (cx - anchors[anchorIdx * 2]) * 128;
    regs[anchorIdx * 16 + 1] = (cy - anchors[anchorIdx * 2 + 1]) * 128;
    regs[anchorIdx * 16 + 2] = 0.2 * 128;
    regs[anchorIdx * 16 + 3] = 0.2 * 128;
  }

  return { reg: regs, score: scores };
}

vi.mock('../../../platform/ml/model-loader', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../../platform/ml/model-loader')>();
  return {
    ...actual,
    detectBrowserMlCapabilities: () => ({
      hasWebAssembly: true,
      hasWebAssemblySimd: true,
      hasWebGpu: false,
      recommendedProvider: 'wasm-simd',
    }),
    loadVerifiedModelAsset: vi.fn(async (spec: { id: string }) => ({
      spec,
      bytes: new Uint8Array(spec.id === 'blazeface-short' ? 16 : 32),
      fromCache: true,
    })),
  };
});

vi.mock('onnxruntime-web/wasm', () => {
  class MockTensor {
    data: Float32Array;
    private tracker: { id: string; disposed: boolean };

    constructor(_type: string, data: Float32Array, dims: number[]) {
      this.data = data;
      this.tracker = { id: `input:${dims.join('x')}`, disposed: false };
      trackedTensors.push(this.tracker);
    }

    dispose(): void {
      this.tracker.disposed = true;
    }
  }

  return {
    env: { wasm: { wasmPaths: '', numThreads: 1, simd: true } },
    Tensor: MockTensor,
    InferenceSession: {
      create: vi.fn(async (bytes: Uint8Array) => {
        if (bytes.length === 16) {
          return {
            inputNames: ['input'],
            outputNames: ['regressors', 'classificators'],
            run: vi.fn(async () => {
              const { reg, score } = buildTwoFaceBlazeOutputs();
              return {
                regressors: makeTrackedTensor('blaze-out-reg', reg),
                classificators: makeTrackedTensor('blaze-out-score', score),
              };
            }),
          };
        }
        return {
          inputNames: ['input'],
          outputNames: ['landmarks', 'logit'],
          run: vi.fn(async () => {
            meshCallCount++;
            if (shouldThrowMeshOnCall === meshCallCount) {
              throw new Error('Simulated WASM inference failure');
            }
            const lm = new Float32Array(468 * 3).fill(96);
            const logit = new Float32Array([4.0]);
            return {
              landmarks: makeTrackedTensor('mesh-out-lm', lm),
              logit: makeTrackedTensor('mesh-out-logit', logit),
            };
          }),
        };
      }),
    },
  };
});

describe('blur-photo security guards', () => {
  afterEach(() => {
    trackedTensors.length = 0;
    shouldThrowMeshOnCall = -1;
    meshCallCount = 0;
    resetAiAnalyzerSessionsForTesting();
    vi.restoreAllMocks();
  });

  it('rejects empty buffers, HTML/SVG disguises, and oversized images above 25 MB', () => {
    expect(() => validateImageMagicBytes(new Uint8Array(0))).toThrow(BlurPhotoError);

    const svg = new TextEncoder().encode('<svg onload="alert(1)"></svg>');
    expect(() => validateImageMagicBytes(svg)).toThrow(/Unsupported file header/i);

    const huge = new Uint8Array(MAX_IMAGE_BYTES + 1);
    huge[0] = 0xff;
    huge[1] = 0xd8;
    huge[2] = 0xff;
    expect(() => validateImageMagicBytes(huge)).toThrow(/25 MB/);
  });

  it('accepts valid JPEG, PNG, and WebP magic headers', () => {
    expect(() => validateImageMagicBytes(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).not.toThrow();
    expect(() =>
      validateImageMagicBytes(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
    ).not.toThrow();
    expect(() =>
      validateImageMagicBytes(
        new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]),
      ),
    ).not.toThrow();
  });

  it('disposes all BlazeFace and Face Mesh input/output ONNX tensors across sequential multi-photo runs and errors', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      drawImage: vi.fn(),
      getImageData: (_x: number, _y: number, w: number, h: number) => ({
        data: new Uint8ClampedArray(w * h * 4),
      }),
    } as unknown as CanvasRenderingContext2D);

    const fakePhoto = { width: 640, height: 480 } as ImageBitmap;

    // Sequential analysis of 3 multi-face photos (each triggers 1 BlazeFace + 2 Face Mesh runs)
    for (let photoIdx = 0; photoIdx < 3; photoIdx++) {
      const summary = await analyzePhotoWithAi(fakePhoto);
      expect(summary.note).toBeUndefined();
      expect(summary.status).toBe('ready');
      expect(summary.faceCount).toBe(2);
      expect(trackedTensors.length).toBeGreaterThan(0);
      expect(trackedTensors.every((t) => t.disposed)).toBe(true);
    }

    // Also verify tensors are still disposed if inference fails mid-face
    trackedTensors.length = 0;
    meshCallCount = 0;
    shouldThrowMeshOnCall = 2;
    const failedSummary = await analyzePhotoWithAi(fakePhoto);
    expect(failedSummary.status).toBe('fallback');
    expect(trackedTensors.length).toBeGreaterThan(0);
    expect(trackedTensors.every((t) => t.disposed)).toBe(true);
  });
});
