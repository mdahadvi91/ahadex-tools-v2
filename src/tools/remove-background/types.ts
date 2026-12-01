/**
 * Shared types for the AI Image Background Remover tool and its Web Worker engine.
 */

export type SupportedImageMime = 'image/jpeg' | 'image/png' | 'image/webp';

export type PreviewBackgroundMode = 'transparent' | 'white' | 'black' | 'custom';

export type BgRemoverErrorCode =
  | 'unsupported-file'
  | 'invalid-image'
  | 'file-too-large'
  | 'dimensions-too-large'
  | 'model-download-failed'
  | 'model-init-failed'
  | 'insufficient-memory'
  | 'webgpu-unavailable'
  | 'wasm-init-failed'
  | 'inference-failed'
  | 'png-export-failed'
  | 'processing-cancelled';

export class BgRemoverError extends Error {
  readonly code: BgRemoverErrorCode;

  constructor(message: string, code: BgRemoverErrorCode) {
    super(message);
    this.name = 'BgRemoverError';
    this.code = code;
  }
}

export type RemovalStage =
  | 'checking-cache'
  | 'downloading-model'
  | 'verifying-model'
  | 'initializing-runtime'
  | 'preprocessing'
  | 'inference'
  | 'postprocessing'
  | 'encoding';

export interface RemovalProgress {
  readonly stage: RemovalStage;
  readonly message: string;
  readonly percent: number | null;
  readonly loadedBytes?: number;
  readonly totalBytes?: number | null;
  readonly fromCache?: boolean;
}

export interface RemovalOptions {
  readonly featherRadius: number;
}

export interface RemovalInput {
  readonly bytes: ArrayBuffer;
  readonly inputMime: SupportedImageMime;
  readonly fileName: string;
  readonly options: RemovalOptions;
}

export interface RemovalResult {
  readonly pngBytes: ArrayBuffer;
  readonly width: number;
  readonly height: number;
  readonly inputSize: number;
  readonly outputSize: number;
  readonly rawMask320: Float32Array;
  readonly durationMs: number;
  readonly executionProvider: 'wasm-simd' | 'wasm';
  readonly transparentPixelRatio: number;
}

export type WorkerInbound =
  | { kind: 'ping'; id: number }
  | { kind: 'warmup'; id: number }
  | { kind: 'remove-background'; id: number; input: RemovalInput }
  | {
      kind: 'refeather';
      id: number;
      sourceBytes: ArrayBuffer;
      sourceMime: SupportedImageMime;
      rawMask320: Float32Array;
      featherRadius: number;
    };

export type WorkerOutbound =
  | { kind: 'pong'; id: number }
  | { kind: 'progress'; id: number; progress: RemovalProgress }
  | { kind: 'warmup-complete'; id: number; executionProvider: 'wasm-simd' | 'wasm' }
  | { kind: 'result'; id: number; result: RemovalResult }
  | { kind: 'error'; id: number; code: BgRemoverErrorCode; message: string };
