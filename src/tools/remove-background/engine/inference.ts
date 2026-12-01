/**
 * ONNX Runtime Web WASM inference session manager and forward-pass runner.
 *
 * Uses onnxruntime-web/wasm with single-threaded SIMD execution inside the
 * background Web Worker so UI stays responsive without needing COOP/COEP headers.
 */

import { detectBrowserMlCapabilities } from '../../../platform/ml/model-loader';
import { BgRemoverError } from '../types';
import { U2NETP_INPUT_SIZE } from './model';

type OrtModule = typeof import('onnxruntime-web/wasm');
type OrtInferenceSession = import('onnxruntime-web/wasm').InferenceSession;

export interface ActiveOrtSession {
  readonly ort: OrtModule;
  readonly session: OrtInferenceSession;
  readonly executionProvider: 'wasm-simd' | 'wasm';
}

/**
 * Dynamically imports onnxruntime-web/wasm and creates an InferenceSession from model bytes.
 */
export async function createSegmentationSession(
  modelBytes: Uint8Array,
  wasmPaths?: string,
): Promise<ActiveOrtSession> {
  const caps = detectBrowserMlCapabilities();
  if (!caps.hasWebAssembly) {
    throw new BgRemoverError(
      'WebAssembly is not supported or is disabled in this browser.',
      'wasm-init-failed',
    );
  }

  let ort: OrtModule;
  try {
    ort = await import('onnxruntime-web/wasm');
  } catch (err) {
    throw new BgRemoverError(
      `Failed to initialize ONNX Runtime Web: ${err instanceof Error ? err.message : String(err)}`,
      'wasm-init-failed',
    );
  }

  const resolvedWasmPaths = wasmPaths ?? (import.meta.env?.PROD ? '/ort/' : undefined);
  if (resolvedWasmPaths) {
    ort.env.wasm.wasmPaths = resolvedWasmPaths;
  }
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.simd = caps.hasWebAssemblySimd;

  let session: OrtInferenceSession;
  try {
    session = await ort.InferenceSession.create(modelBytes, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
    });
  } catch (err) {
    throw new BgRemoverError(
      `Could not initialize AI segmentation session: ${err instanceof Error ? err.message : String(err)}`,
      'model-init-failed',
    );
  }

  return {
    ort,
    session,
    executionProvider: caps.hasWebAssemblySimd ? 'wasm-simd' : 'wasm',
  };
}

/**
 * Executes U^2-Netp inference on a [1, 3, 320, 320] Float32Array and returns
 * the raw 320x320 saliency probability map (102,400 float32 values).
 */
export async function runSegmentationInference(
  active: ActiveOrtSession,
  tensorData: Float32Array,
): Promise<Float32Array> {
  const { ort, session } = active;
  const inputName = session.inputNames[0];
  const outputName = session.outputNames[0];
  if (!inputName || !outputName) {
    throw new BgRemoverError(
      'Loaded ONNX model is missing expected input/output tensors.',
      'model-init-failed',
    );
  }

  const inputTensor = new ort.Tensor('float32', tensorData, [
    1,
    3,
    U2NETP_INPUT_SIZE,
    U2NETP_INPUT_SIZE,
  ]);

  let outputs: Record<string, import('onnxruntime-web/wasm').Tensor> | null = null;
  try {
    outputs = await session.run({ [inputName]: inputTensor });
    const rawOut = outputs[outputName];
    if (!rawOut || !(rawOut.data instanceof Float32Array)) {
      throw new BgRemoverError(
        'AI inference returned an unexpected output tensor format.',
        'inference-failed',
      );
    }

    const expectedLen = U2NETP_INPUT_SIZE * U2NETP_INPUT_SIZE;
    if (rawOut.data.length < expectedLen) {
      throw new BgRemoverError(
        `AI inference output length ${rawOut.data.length} is smaller than ${expectedLen}.`,
        'inference-failed',
      );
    }

    const maskCopy = new Float32Array(expectedLen);
    maskCopy.set(rawOut.data.subarray(0, expectedLen));
    return maskCopy;
  } catch (err) {
    if (err instanceof BgRemoverError) throw err;
    throw new BgRemoverError(
      `AI segmentation failed: ${err instanceof Error ? err.message : String(err)}`,
      'inference-failed',
    );
  } finally {
    if (typeof (inputTensor as { dispose?: () => void }).dispose === 'function') {
      (inputTensor as { dispose: () => void }).dispose();
    }
    if (outputs) {
      for (const key of Object.keys(outputs)) {
        const t = outputs[key] as { dispose?: () => void } | undefined;
        if (t && typeof t.dispose === 'function') {
          t.dispose();
        }
      }
    }
  }
}
