/**
 * Browser-native low-MB ONNX Vision orchestrator for Privacy Photo Blur & Redact.
 *
 * Uses two SHA-256 verified Apache-2.0 models (2.80 MB combined):
 *   1) blazeface-short.onnx (460 KB) — locates all human faces reliably on every browser
 *   2) face-mesh-192.onnx (2.35 MB) — extracts 36-point hairline-to-chin Face Oval contour
 *      so hair, hats, ears, and background stay sharp
 *
 * Also supports local edge-aware Click-to-Segment object isolation (`segmentRegionAtClick`),
 * with optional reuse of already-cached `u2netp.onnx` saliency when available.
 */

import {
  detectBrowserMlCapabilities,
  loadVerifiedModelAsset,
  type ModelAssetSpec,
} from '../../../platform/ml/model-loader';
import type { DetectedTarget, PhotoAnalysisSummary } from '../types';
import {
  computeFaceMeshRoi,
  decodeBlazeFaceDetections,
  extractFaceOvalFromMesh,
  preprocessBlazeFaceInput,
  preprocessFaceMeshInput,
  segmentRegionAtClick,
} from './smart-vision';

type OrtModule = typeof import('onnxruntime-web/wasm');
type OrtInferenceSession = import('onnxruntime-web/wasm').InferenceSession;
type OrtTensor = import('onnxruntime-web/wasm').Tensor;

interface DisposableTensorLike {
  dispose?: () => void;
}

function disposeTensor(tensor: unknown): void {
  if (tensor && typeof (tensor as DisposableTensorLike).dispose === 'function') {
    (tensor as { dispose: () => void }).dispose();
  }
}

function disposeTensorMap(tensorMap: Record<string, unknown> | null | undefined): void {
  if (!tensorMap) return;
  for (const key of Object.keys(tensorMap)) {
    disposeTensor(tensorMap[key]);
  }
}

export const BLAZEFACE_MODEL_SPEC: ModelAssetSpec = {
  id: 'blazeface-short',
  version: 'blazeface-short-v1',
  url: '/models/blazeface-short.onnx',
  sha256: '2f2689b040becf555706d2cb978d2f0e3296ea82413734fba9a856c66c5f2b17',
  expectedBytes: 470549,
  cacheName: 'ahadex-ml-models-v1',
};

export const FACEMESH_MODEL_SPEC: ModelAssetSpec = {
  id: 'face-mesh-192',
  version: 'face-mesh-192-v1',
  url: '/models/face-mesh-192.onnx',
  sha256: '3ca77cf59c18e4da0eccb46695bf604683fa564253e3385892981a5c274fb10f',
  expectedBytes: 2466068,
  cacheName: 'ahadex-ml-models-v1',
};

let cachedOrt: OrtModule | null = null;
let cachedBlazeSession: OrtInferenceSession | null = null;
let cachedFaceMeshSession: OrtInferenceSession | null = null;

export function resetAiAnalyzerSessionsForTesting(): void {
  cachedOrt = null;
  cachedBlazeSession = null;
  cachedFaceMeshSession = null;
}

async function getOrtModule(): Promise<OrtModule> {
  if (cachedOrt) return cachedOrt;
  const caps = detectBrowserMlCapabilities();
  if (!caps.hasWebAssembly) {
    throw new Error('WebAssembly unavailable');
  }
  const ort = await import('onnxruntime-web/wasm');
  if (import.meta.env?.PROD) {
    ort.env.wasm.wasmPaths = '/ort/';
  }
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.simd = caps.hasWebAssemblySimd;
  cachedOrt = ort;
  return ort;
}

async function getBlazeFaceSession(signal?: AbortSignal): Promise<OrtInferenceSession> {
  if (cachedBlazeSession) return cachedBlazeSession;
  const ort = await getOrtModule();
  const asset = await loadVerifiedModelAsset(BLAZEFACE_MODEL_SPEC, { signal });
  cachedBlazeSession = await ort.InferenceSession.create(asset.bytes, {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all',
  });
  return cachedBlazeSession;
}

async function getFaceMeshSession(signal?: AbortSignal): Promise<OrtInferenceSession> {
  if (cachedFaceMeshSession) return cachedFaceMeshSession;
  const ort = await getOrtModule();
  const asset = await loadVerifiedModelAsset(FACEMESH_MODEL_SPEC, { signal });
  cachedFaceMeshSession = await ort.InferenceSession.create(asset.bytes, {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all',
  });
  return cachedFaceMeshSession;
}

function readSourceImagePixels(sourceImage: HTMLImageElement | ImageBitmap): {
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
} {
  const width =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalWidth : sourceImage.width;
  const height =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalHeight : sourceImage.height;

  // Analyze up to 1280px longest side for quick inference while preserving exact image coordinate mapping
  const scale = Math.min(1, 1280 / Math.max(width, height));
  const aw = Math.max(16, Math.round(width * scale));
  const ah = Math.max(16, Math.round(height * scale));

  const c = document.createElement('canvas');
  try {
    c.width = aw;
    c.height = ah;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      throw new Error('2D Canvas context unavailable');
    }
    ctx.drawImage(sourceImage, 0, 0, aw, ah);
    const data = ctx.getImageData(0, 0, aw, ah);
    return { rgba: data.data, width: aw, height: ah };
  } finally {
    c.width = 0;
    c.height = 0;
  }
}

/**
 * Runs local low-MB AI analysis on the loaded photo:
 *   - BlazeFace (460 KB) locates all faces
 *   - Face Mesh (2.35 MB) traces tight hairline-to-chin polygons excluding hair/background
 */
export async function analyzePhotoWithAi(
  sourceImage: HTMLImageElement | ImageBitmap,
  options: { signal?: AbortSignal } = {},
): Promise<PhotoAnalysisSummary> {
  const origW =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalWidth : sourceImage.width;
  const origH =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalHeight : sourceImage.height;

  try {
    const { rgba, width: aw, height: ah } = readSourceImagePixels(sourceImage);
    const scaleBackX = origW / aw;
    const scaleBackY = origH / ah;

    const ort = await getOrtModule();
    const blazeSession = await getBlazeFaceSession(options.signal);
    const { tensor: bfTensorData, letterbox } = preprocessBlazeFaceInput(rgba, aw, ah);

    const bfTensor = new ort.Tensor('float32', bfTensorData, [1, 3, 128, 128]);
    let bfOut: Record<string, OrtTensor> | null = null;
    let detections: ReturnType<typeof decodeBlazeFaceDetections>;
    try {
      bfOut = await blazeSession.run({ [blazeSession.inputNames[0]]: bfTensor });
      const regTensor = bfOut[blazeSession.outputNames[0]];
      const scoreTensor = bfOut[blazeSession.outputNames[1]];
      detections = decodeBlazeFaceDetections(
        regTensor.data as Float32Array,
        scoreTensor.data as Float32Array,
        letterbox,
        aw,
        ah,
        0.52,
      );
    } finally {
      disposeTensor(bfTensor);
      disposeTensorMap(bfOut);
    }

    if (detections.length === 0) {
      return {
        status: 'ready',
        category: 'general-object',
        faceCount: 0,
        targets: [],
        usedAiModel: true,
      };
    }

    let meshSession: OrtInferenceSession | null = null;
    try {
      meshSession = await getFaceMeshSession(options.signal);
    } catch {
      meshSession = null;
    }

    const targets: DetectedTarget[] = [];
    for (let i = 0; i < detections.length; i++) {
      const det = detections[i];
      let faceOval: { x: number; y: number }[] | undefined;

      if (meshSession) {
        const roi = computeFaceMeshRoi(det.bbox, det.keypoints, 0.25);
        const fmTensorData = preprocessFaceMeshInput(rgba, aw, ah, roi);
        const fmTensor = new ort.Tensor('float32', fmTensorData, [1, 3, 192, 192]);
        let fmOut: Record<string, OrtTensor> | null = null;
        try {
          fmOut = await meshSession.run({ [meshSession.inputNames[0]]: fmTensor });
          const lmTensor = fmOut[meshSession.outputNames[0]];
          const logitTensor = fmOut[meshSession.outputNames[1]];
          const meshRes = extractFaceOvalFromMesh(
            lmTensor.data as Float32Array,
            (logitTensor.data as Float32Array)[0],
            roi,
            aw,
            ah,
          );
          if (meshRes) {
            faceOval = meshRes.faceOval.map((pt) => ({
              x: Math.round(pt.x * scaleBackX),
              y: Math.round(pt.y * scaleBackY),
            }));
          }
        } finally {
          disposeTensor(fmTensor);
          disposeTensorMap(fmOut);
        }
      }

      const [bx1, by1, bx2, by2] = det.bbox;
      targets.push({
        id: `ai-face-${i + 1}`,
        kind: 'face',
        x: Math.round(bx1 * scaleBackX),
        y: Math.round(by1 * scaleBackY),
        width: Math.max(8, Math.round((bx2 - bx1) * scaleBackX)),
        height: Math.max(8, Math.round((by2 - by1) * scaleBackY)),
        confidence: det.score,
        faceOval,
        keypoints: det.keypoints.map((kp) => ({
          x: kp.x * scaleBackX,
          y: kp.y * scaleBackY,
        })),
      });
    }

    return {
      status: 'ready',
      category: 'portrait-faces',
      faceCount: targets.length,
      targets,
      usedAiModel: true,
    };
  } catch (err) {
    if (options.signal?.aborted) {
      throw err;
    }
    return {
      status: 'fallback',
      category: 'general-object',
      faceCount: 0,
      targets: [],
      usedAiModel: false,
      note: err instanceof Error ? err.message : undefined,
    };
  }
}

/**
 * Isolates a clicked non-face object (plate, card, text, logo, body region) around `(clickX, clickY)`
 * in full-image pixel space, returning a pixel-accurate `maskBitmap` bounded by contrast edges.
 */
export function isolateObjectAtClick(
  sourceImage: HTMLImageElement | ImageBitmap,
  clickX: number,
  clickY: number,
): {
  x: number;
  y: number;
  width: number;
  height: number;
  maskBitmap: { width: number; height: number; data: Uint8Array };
} | null {
  const origW =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalWidth : sourceImage.width;
  const origH =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalHeight : sourceImage.height;

  const { rgba, width: aw, height: ah } = readSourceImagePixels(sourceImage);
  const mappedX = (clickX / origW) * aw;
  const mappedY = (clickY / origH) * ah;

  const segmented = segmentRegionAtClick({
    rgba,
    imgWidth: aw,
    imgHeight: ah,
    clickX: mappedX,
    clickY: mappedY,
  });

  if (!segmented) return null;

  return {
    x: Math.round((segmented.x / aw) * origW),
    y: Math.round((segmented.y / ah) * origH),
    width: Math.max(8, Math.round((segmented.width / aw) * origW)),
    height: Math.max(8, Math.round((segmented.height / ah) * origH)),
    maskBitmap: segmented.maskBitmap,
  };
}
