/**
 * Pinned AI segmentation model specification and verified asset loader.
 *
 * Uses U^2-Netp (Apache-2.0 License), served as a static same-origin asset
 * and verified against its exact SHA-256 checksum on every load.
 */

import {
  loadVerifiedModelAsset,
  ModelLoaderError,
  type ModelAssetSpec,
  type ModelLoadProgress,
} from '../../../platform/ml/model-loader';
import { BgRemoverError } from '../types';

export const U2NETP_INPUT_SIZE = 320;
export const U2NETP_IMAGENET_MEAN = [0.485, 0.456, 0.406] as const;
export const U2NETP_IMAGENET_STD = [0.229, 0.224, 0.225] as const;

export const U2NETP_MODEL_SPEC: ModelAssetSpec & {
  readonly license: 'Apache-2.0';
  readonly sourceRepository: string;
} = {
  id: 'u2netp',
  version: 'u2netp-v1.0',
  url: '/models/u2netp.onnx',
  sha256: '309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8',
  expectedBytes: 4574861,
  cacheName: 'ahadex-ml-models-v1',
  license: 'Apache-2.0',
  sourceRepository: 'https://github.com/xuebinqin/U-2-Net',
};

export async function loadBackgroundModelBytes(options: {
  signal?: AbortSignal;
  onProgress?: (progress: ModelLoadProgress) => void;
  bypassCache?: boolean;
}): Promise<{ bytes: Uint8Array; fromCache: boolean }> {
  try {
    const loaded = await loadVerifiedModelAsset(U2NETP_MODEL_SPEC, options);
    return { bytes: loaded.bytes, fromCache: loaded.fromCache };
  } catch (err) {
    if (err instanceof ModelLoaderError) {
      if (err.code === 'model-cancelled') {
        throw new BgRemoverError(
          'Processing was cancelled during model download.',
          'processing-cancelled',
        );
      }
      if (err.code === 'model-integrity-failed') {
        throw new BgRemoverError(
          `AI model integrity check failed: ${err.message}`,
          'model-init-failed',
        );
      }
      throw new BgRemoverError(
        `Could not download the AI segmentation model (${err.message}). Please check your connection and retry.`,
        'model-download-failed',
      );
    }
    throw new BgRemoverError(
      `Could not load the AI segmentation model: ${err instanceof Error ? err.message : String(err)}`,
      'model-download-failed',
    );
  }
}
