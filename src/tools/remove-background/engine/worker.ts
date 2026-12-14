/**
 * Web Worker entry for client-side AI background removal.
 * Loads and caches the U^2-Netp ONNX session inside the worker thread
 * so preprocessing, neural inference, mask upscaling, and PNG encoding
 * never block the main UI thread.
 */

/// <reference lib="webworker" />

import {
  BgRemoverError,
  type RemovalProgress,
  type WorkerInbound,
  type WorkerOutbound,
} from '../types';
import { encodeRgbaToPngBytes } from './image-export';
import {
  createSegmentationSession,
  runSegmentationInference,
  type ActiveOrtSession,
} from './inference';
import { loadBackgroundModelBytes, U2NETP_INPUT_SIZE } from './model';
import {
  applyAlphaMaskToRgba,
  normalizeSaliencyMap,
  refineAlphaMask,
  upscaleMaskBilinear,
} from './postprocess';
import { decodeImageWithExif, prepareInputsFromBitmap } from './preprocess';
import { validateImageBuffer } from './validation';

declare const self: DedicatedWorkerGlobalScope;

let cachedSessionPromise: Promise<ActiveOrtSession> | null = null;
let cachedExecutionProvider: 'wasm-simd' | 'wasm' | null = null;

function post(msg: WorkerOutbound, transfer?: Transferable[]): void {
  if (transfer && transfer.length > 0) {
    self.postMessage(msg, transfer);
    return;
  }
  self.postMessage(msg);
}

function sendProgress(id: number, progress: RemovalProgress): void {
  post({ kind: 'progress', id, progress });
}

async function getOrInitSession(jobId: number): Promise<ActiveOrtSession> {
  if (!cachedSessionPromise) {
    cachedSessionPromise = (async () => {
      const { bytes } = await loadBackgroundModelBytes({
        onProgress: (p) => {
          if (p.phase === 'checking-cache') {
            sendProgress(jobId, {
              stage: 'checking-cache',
              message: 'Checking local browser cache for AI model...',
              percent: null,
              fromCache: true,
            });
          } else if (p.phase === 'downloading') {
            sendProgress(jobId, {
              stage: 'downloading-model',
              message:
                p.percent !== null
                  ? `Downloading AI model (${(p.loadedBytes / (1024 * 1024)).toFixed(1)} MB / ${((p.totalBytes ?? 0) / (1024 * 1024)).toFixed(1)} MB)...`
                  : `Downloading AI model (${(p.loadedBytes / (1024 * 1024)).toFixed(1)} MB)...`,
              percent: p.percent,
              loadedBytes: p.loadedBytes,
              totalBytes: p.totalBytes,
              fromCache: false,
            });
          } else if (p.phase === 'verifying') {
            sendProgress(jobId, {
              stage: 'verifying-model',
              message: 'Verifying SHA-256 model integrity...',
              percent: 100,
              loadedBytes: p.loadedBytes,
              totalBytes: p.totalBytes,
              fromCache: p.fromCache,
            });
          }
        },
      });

      sendProgress(jobId, {
        stage: 'initializing-runtime',
        message: 'Initializing WebAssembly AI runtime...',
        percent: null,
      });

      const created = await createSegmentationSession(bytes);
      cachedExecutionProvider = created.executionProvider;
      return created;
    })().catch((err) => {
      cachedSessionPromise = null;
      cachedExecutionProvider = null;
      throw err;
    });
  }

  return cachedSessionPromise;
}

self.addEventListener('message', async (event: MessageEvent<WorkerInbound>) => {
  const msg = event.data;
  if (!msg || typeof msg !== 'object') return;

  if (msg.kind === 'ping') {
    post({ kind: 'pong', id: msg.id });
    return;
  }

  try {
    if (msg.kind === 'warmup') {
      const active = await getOrInitSession(msg.id);
      post({ kind: 'warmup-complete', id: msg.id, executionProvider: active.executionProvider });
      return;
    }

    if (msg.kind === 'refeather') {
      sendProgress(msg.id, {
        stage: 'postprocessing',
        message: 'Refining edge feathering...',
        percent: 50,
      });
      const bitmap = await decodeImageWithExif(msg.sourceBytes, msg.sourceMime);
      let width = 0;
      let height = 0;
      let originalRgba: Uint8ClampedArray;
      try {
        const prepared = prepareInputsFromBitmap(bitmap);
        width = prepared.width;
        height = prepared.height;
        originalRgba = prepared.originalRgba;
      } finally {
        bitmap.close();
      }
      const normalized = normalizeSaliencyMap(msg.rawMask320);
      const upscaled = upscaleMaskBilinear(
        normalized,
        U2NETP_INPUT_SIZE,
        U2NETP_INPUT_SIZE,
        width,
        height,
      );
      const refined = refineAlphaMask(upscaled, width, height, msg.featherRadius);
      const { rgba, transparentPixelRatio } = applyAlphaMaskToRgba(
        originalRgba,
        refined,
        width,
        height,
      );
      sendProgress(msg.id, {
        stage: 'encoding',
        message: 'Encoding transparent PNG...',
        percent: 90,
      });
      const pngBytes = await encodeRgbaToPngBytes(rgba, width, height);
      const maskCopy = new Float32Array(msg.rawMask320);
      post(
        {
          kind: 'result',
          id: msg.id,
          result: {
            pngBytes,
            width,
            height,
            inputSize: msg.sourceBytes.byteLength,
            outputSize: pngBytes.byteLength,
            rawMask320: maskCopy,
            durationMs: 0,
            executionProvider: cachedExecutionProvider ?? 'wasm',
            transparentPixelRatio,
          },
        },
        [pngBytes, maskCopy.buffer],
      );
      return;
    }

    if (msg.kind === 'remove-background') {
      const startedAt = performance.now();
      const verifiedMime = validateImageBuffer(
        msg.input.bytes,
        msg.input.fileName,
        msg.input.inputMime,
      );

      const active = await getOrInitSession(msg.id);

      sendProgress(msg.id, {
        stage: 'preprocessing',
        message: 'Decoding image & preparing 320×320 AI input...',
        percent: 15,
      });

      const bitmap = await decodeImageWithExif(msg.input.bytes, verifiedMime);
      let width = 0;
      let height = 0;
      let originalRgba: Uint8ClampedArray;
      let modelTensorData: Float32Array;
      try {
        const prepared = prepareInputsFromBitmap(bitmap);
        width = prepared.width;
        height = prepared.height;
        originalRgba = prepared.originalRgba;
        modelTensorData = prepared.modelTensorData;
      } finally {
        bitmap.close();
      }

      sendProgress(msg.id, {
        stage: 'inference',
        message: 'Detecting subject & removing background with AI...',
        percent: 55,
      });

      const rawMask320 = await runSegmentationInference(active, modelTensorData);

      sendProgress(msg.id, {
        stage: 'postprocessing',
        message: 'Upscaling alpha mask & refining edges...',
        percent: 80,
      });

      const normalized = normalizeSaliencyMap(rawMask320);
      const upscaled = upscaleMaskBilinear(
        normalized,
        U2NETP_INPUT_SIZE,
        U2NETP_INPUT_SIZE,
        width,
        height,
      );
      const refined = refineAlphaMask(upscaled, width, height, msg.input.options.featherRadius);
      const { rgba, transparentPixelRatio } = applyAlphaMaskToRgba(
        originalRgba,
        refined,
        width,
        height,
      );

      sendProgress(msg.id, {
        stage: 'encoding',
        message: 'Generating transparent PNG...',
        percent: 95,
      });

      const pngBytes = await encodeRgbaToPngBytes(rgba, width, height);
      const maskTransfer = new Float32Array(rawMask320);

      post(
        {
          kind: 'result',
          id: msg.id,
          result: {
            pngBytes,
            width,
            height,
            inputSize: msg.input.bytes.byteLength,
            outputSize: pngBytes.byteLength,
            rawMask320: maskTransfer,
            durationMs: Math.round(performance.now() - startedAt),
            executionProvider: active.executionProvider,
            transparentPixelRatio,
          },
        },
        [pngBytes, maskTransfer.buffer],
      );
    }
  } catch (err) {
    const code = err instanceof BgRemoverError ? err.code : 'inference-failed';
    const message =
      err instanceof Error
        ? err.message
        : 'An unexpected error occurred during background removal.';
    post({ kind: 'error', id: msg.id, code, message });
  }
});
