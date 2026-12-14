/**
 * Public engine controller for the AI Image Background Remover.
 *
 * Manages the Web Worker lifecycle, prevents duplicate concurrent jobs,
 * delivers real progress updates, and supports genuine mid-flight cancellation
 * (terminates the active worker and respawns a clean worker instance).
 * Falls back cleanly to main-thread pipeline if Web Workers are unavailable.
 */

import { detectBrowserMlCapabilities } from '../../../platform/ml/model-loader';
import {
  BgRemoverError,
  type RemovalInput,
  type RemovalProgress,
  type RemovalResult,
  type SupportedImageMime,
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
import BackgroundRemoverWorkerClass from './worker?worker';

interface ActiveJob {
  id: number;
  resolve: (value: RemovalResult | 'warmup') => void;
  reject: (err: Error) => void;
  onProgress?: (progress: RemovalProgress) => void;
}

export class BackgroundRemoverEngine {
  private worker: Worker | null = null;
  private fallbackSession: ActiveOrtSession | null = null;
  private fallbackAbort: AbortController | null = null;
  private nextId = 1;
  private disposed = false;
  private activeJob: ActiveJob | null = null;

  private readonly onMessage = (event: MessageEvent<WorkerOutbound>): void => {
    const msg = event.data;
    if (!msg || typeof msg !== 'object') return;
    if (msg.kind === 'pong') return;

    const job = this.activeJob;
    if (!job || msg.id !== job.id) return;

    if (msg.kind === 'progress') {
      job.onProgress?.(msg.progress);
      return;
    }

    this.activeJob = null;
    if (msg.kind === 'result') {
      job.resolve(msg.result);
    } else if (msg.kind === 'warmup-complete') {
      job.resolve('warmup');
    } else if (msg.kind === 'error') {
      job.reject(new BgRemoverError(msg.message, msg.code));
    }
  };

  private readonly onError = (event: ErrorEvent): void => {
    const job = this.activeJob;
    this.activeJob = null;
    this.teardownWorker();
    if (job) {
      job.reject(
        new BgRemoverError(
          `Background worker failed: ${event.message || 'unknown runtime error'}`,
          'inference-failed',
        ),
      );
    }
  };

  private readonly onMessageError = (): void => {
    const job = this.activeJob;
    this.activeJob = null;
    if (job) {
      job.reject(
        new BgRemoverError(
          'Could not deserialize response from background worker.',
          'inference-failed',
        ),
      );
    }
  };

  private canUseWorker(): boolean {
    return typeof window !== 'undefined' && typeof Worker !== 'undefined';
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    const w = new BackgroundRemoverWorkerClass();
    w.addEventListener('message', this.onMessage as EventListener);
    w.addEventListener('error', this.onError as EventListener);
    w.addEventListener('messageerror', this.onMessageError as EventListener);
    this.worker = w;
    return w;
  }

  private teardownWorker(): void {
    if (!this.worker) return;
    this.worker.removeEventListener('message', this.onMessage as EventListener);
    this.worker.removeEventListener('error', this.onError as EventListener);
    this.worker.removeEventListener('messageerror', this.onMessageError as EventListener);
    this.worker.terminate();
    this.worker = null;
  }

  isBusy(): boolean {
    return this.activeJob !== null || this.fallbackAbort !== null;
  }

  cancel(): void {
    if (this.fallbackAbort) {
      this.fallbackAbort.abort();
      this.fallbackAbort = null;
    }
    const job = this.activeJob;
    if (!job) return;
    this.activeJob = null;
    // Terminate running worker immediately to halt model download or WASM execution
    this.teardownWorker();
    job.reject(new BgRemoverError('Background removal was cancelled.', 'processing-cancelled'));
  }

  async removeBackground(
    input: RemovalInput,
    onProgress?: (progress: RemovalProgress) => void,
  ): Promise<RemovalResult> {
    if (this.disposed) {
      throw new BgRemoverError('Background remover engine has been disposed.', 'inference-failed');
    }
    if (this.isBusy()) {
      throw new BgRemoverError(
        'Another background removal job is already running. Please wait or cancel first.',
        'inference-failed',
      );
    }

    if (!this.canUseWorker()) {
      return this.runOnMainThreadFallback(input, onProgress);
    }

    const id = this.nextId++;
    const worker = this.ensureWorker();
    const bytesCopy = input.bytes.slice(0);
    const payload: WorkerInbound = {
      kind: 'remove-background',
      id,
      input: {
        ...input,
        bytes: bytesCopy,
      },
    };

    const result = await new Promise<RemovalResult | 'warmup'>((resolve, reject) => {
      this.activeJob = { id, resolve, reject, onProgress };
      try {
        worker.postMessage(payload, [bytesCopy]);
      } catch (err) {
        this.activeJob = null;
        reject(
          new BgRemoverError(
            `Failed to dispatch job to worker: ${err instanceof Error ? err.message : String(err)}`,
            'inference-failed',
          ),
        );
      }
    });

    return result as RemovalResult;
  }

  async refeather(
    sourceBytes: ArrayBuffer,
    sourceMime: SupportedImageMime,
    rawMask320: Float32Array,
    featherRadius: number,
    onProgress?: (progress: RemovalProgress) => void,
  ): Promise<RemovalResult> {
    if (this.disposed) {
      throw new BgRemoverError('Background remover engine has been disposed.', 'inference-failed');
    }
    if (this.isBusy()) {
      throw new BgRemoverError('Engine is currently busy.', 'inference-failed');
    }

    if (!this.canUseWorker()) {
      const bitmap = await decodeImageWithExif(sourceBytes, sourceMime);
      let width: number;
      let height: number;
      let originalRgba: Uint8ClampedArray;
      try {
        const prepared = prepareInputsFromBitmap(bitmap);
        width = prepared.width;
        height = prepared.height;
        originalRgba = prepared.originalRgba;
      } finally {
        bitmap.close();
      }
      const normalized = normalizeSaliencyMap(rawMask320);
      const upscaled = upscaleMaskBilinear(
        normalized,
        U2NETP_INPUT_SIZE,
        U2NETP_INPUT_SIZE,
        width,
        height,
      );
      const refined = refineAlphaMask(upscaled, width, height, featherRadius);
      const { rgba, transparentPixelRatio } = applyAlphaMaskToRgba(
        originalRgba,
        refined,
        width,
        height,
      );
      const pngBytes = await encodeRgbaToPngBytes(rgba, width, height);
      return {
        pngBytes,
        width,
        height,
        inputSize: sourceBytes.byteLength,
        outputSize: pngBytes.byteLength,
        rawMask320: new Float32Array(rawMask320),
        durationMs: 0,
        executionProvider:
          this.fallbackSession?.executionProvider ??
          (detectBrowserMlCapabilities().hasWebAssemblySimd ? 'wasm-simd' : 'wasm'),
        transparentPixelRatio,
      };
    }

    const id = this.nextId++;
    const worker = this.ensureWorker();
    const bytesCopy = sourceBytes.slice(0);
    const maskCopy = new Float32Array(rawMask320);
    const payload: WorkerInbound = {
      kind: 'refeather',
      id,
      sourceBytes: bytesCopy,
      sourceMime,
      rawMask320: maskCopy,
      featherRadius,
    };

    const result = await new Promise<RemovalResult | 'warmup'>((resolve, reject) => {
      this.activeJob = { id, resolve, reject, onProgress };
      try {
        worker.postMessage(payload, [bytesCopy, maskCopy.buffer]);
      } catch (err) {
        this.activeJob = null;
        reject(
          new BgRemoverError(
            `Failed to refine edge feathering: ${err instanceof Error ? err.message : String(err)}`,
            'inference-failed',
          ),
        );
      }
    });

    return result as RemovalResult;
  }

  private async runOnMainThreadFallback(
    input: RemovalInput,
    onProgress?: (progress: RemovalProgress) => void,
  ): Promise<RemovalResult> {
    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const controller = new AbortController();
    this.fallbackAbort = controller;

    try {
      const verifiedMime = validateImageBuffer(input.bytes, input.fileName, input.inputMime);
      if (!this.fallbackSession) {
        const { bytes } = await loadBackgroundModelBytes({
          signal: controller.signal,
          onProgress: (p) => {
            onProgress?.({
              stage:
                p.phase === 'checking-cache'
                  ? 'checking-cache'
                  : p.phase === 'downloading'
                    ? 'downloading-model'
                    : 'verifying-model',
              message:
                p.phase === 'downloading'
                  ? `Downloading AI model (${p.percent ?? 0}%)...`
                  : 'Preparing AI model...',
              percent: p.percent,
              loadedBytes: p.loadedBytes,
              totalBytes: p.totalBytes,
              fromCache: p.fromCache,
            });
          },
        });
        this.fallbackSession = await createSegmentationSession(bytes);
      }

      if (controller.signal.aborted) {
        throw new BgRemoverError('Background removal was cancelled.', 'processing-cancelled');
      }

      onProgress?.({
        stage: 'preprocessing',
        message: 'Decoding image & preparing 320×320 AI input...',
        percent: 20,
      });

      const bitmap = await decodeImageWithExif(input.bytes, verifiedMime);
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

      if (controller.signal.aborted) {
        throw new BgRemoverError('Background removal was cancelled.', 'processing-cancelled');
      }

      onProgress?.({
        stage: 'inference',
        message: 'Detecting subject & removing background with AI...',
        percent: 60,
      });

      const rawMask320 = await runSegmentationInference(this.fallbackSession, modelTensorData);

      onProgress?.({
        stage: 'postprocessing',
        message: 'Upscaling alpha mask & refining edges...',
        percent: 85,
      });

      const normalized = normalizeSaliencyMap(rawMask320);
      const upscaled = upscaleMaskBilinear(
        normalized,
        U2NETP_INPUT_SIZE,
        U2NETP_INPUT_SIZE,
        width,
        height,
      );
      const refined = refineAlphaMask(upscaled, width, height, input.options.featherRadius);
      const { rgba, transparentPixelRatio } = applyAlphaMaskToRgba(
        originalRgba,
        refined,
        width,
        height,
      );

      onProgress?.({
        stage: 'encoding',
        message: 'Generating transparent PNG...',
        percent: 95,
      });

      const pngBytes = await encodeRgbaToPngBytes(rgba, width, height);
      const end = typeof performance !== 'undefined' ? performance.now() : Date.now();

      return {
        pngBytes,
        width,
        height,
        inputSize: input.bytes.byteLength,
        outputSize: pngBytes.byteLength,
        rawMask320,
        durationMs: Math.round(end - startedAt),
        executionProvider: this.fallbackSession.executionProvider,
        transparentPixelRatio,
      };
    } finally {
      this.fallbackAbort = null;
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.cancel();
    this.disposed = true;
    this.teardownWorker();
    if (this.fallbackSession) {
      void this.fallbackSession.session.release();
      this.fallbackSession = null;
    }
  }
}

export function createEngine(): BackgroundRemoverEngine {
  return new BackgroundRemoverEngine();
}
