/**
 * Shared read-only static ML model asset loader and runtime capability detector.
 *
 * Strictly downloads pinned static model weights (never transmits user files or
 * image data), streams real byte progress when Content-Length is available,
 * caches verified weights in browser CacheStorage, and validates SHA-256
 * integrity before returning model bytes.
 */

export interface ModelAssetSpec {
  readonly id: string;
  readonly version: string;
  readonly url: string;
  readonly sha256: string;
  readonly expectedBytes?: number;
  readonly cacheName?: string;
}

export interface ModelLoadProgress {
  readonly phase: 'checking-cache' | 'downloading' | 'verifying' | 'ready';
  readonly loadedBytes: number;
  readonly totalBytes: number | null;
  readonly percent: number | null;
  readonly fromCache: boolean;
}

export interface LoadedModelAsset {
  readonly bytes: Uint8Array;
  readonly sha256: string;
  readonly fromCache: boolean;
}

export interface BrowserMlCapabilities {
  readonly hasWebAssembly: boolean;
  readonly hasWebAssemblySimd: boolean;
  readonly hasWebGpu: boolean;
  readonly hasWorker: boolean;
  readonly hasOffscreenCanvas: boolean;
  readonly hasCacheApi: boolean;
}

export class ModelLoaderError extends Error {
  readonly code:
    'model-download-failed' | 'model-integrity-failed' | 'model-cancelled' | 'invalid-model-url';

  constructor(
    message: string,
    code:
      'model-download-failed' | 'model-integrity-failed' | 'model-cancelled' | 'invalid-model-url',
  ) {
    super(message);
    this.name = 'ModelLoaderError';
    this.code = code;
  }
}

const DEFAULT_CACHE_NAME = 'ahadex-ml-models-v1';

/**
 * Validates that the model URL is either a same-origin static path (e.g. /models/...)
 * or an explicit HTTPS URL. Rejects arbitrary schemes or query injection.
 */
export function isAllowedModelUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.startsWith('/models/') || trimmed.startsWith('/ort/')) {
    return !trimmed.includes('..');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Computes lowercase hex SHA-256 digest using Web Crypto API.
 */
export async function computeSha256Hex(bytes: Uint8Array): Promise<string> {
  if (typeof globalThis.crypto === 'undefined' || !globalThis.crypto.subtle) {
    throw new ModelLoaderError(
      'Web Crypto API (crypto.subtle) is unavailable to verify model integrity.',
      'model-integrity-failed',
    );
  }
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', copy.buffer);
  const hashArray = Array.from(new Uint8Array(digest));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Detects browser WebAssembly, WASM SIMD, WebGPU, Worker, OffscreenCanvas, and Cache API support.
 */
export function detectBrowserMlCapabilities(): BrowserMlCapabilities {
  const hasWebAssembly = typeof WebAssembly !== 'undefined';

  // Minimal valid WASM module containing v128.const SIMD instruction (0xfd 0x0c)
  let hasWebAssemblySimd = false;
  if (hasWebAssembly && typeof WebAssembly.validate === 'function') {
    try {
      const simdTestModule = new Uint8Array([
        0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00, 0x01, 0x05, 0x01, 0x60, 0x00, 0x01, 0x7b,
        0x03, 0x02, 0x01, 0x00, 0x0a, 0x16, 0x01, 0x14, 0x00, 0xfd, 0x0c, 0x00, 0x00, 0x00, 0x00,
        0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x0b,
      ]);
      hasWebAssemblySimd = WebAssembly.validate(simdTestModule);
    } catch {
      hasWebAssemblySimd = false;
    }
  }

  const nav = typeof navigator !== 'undefined' ? navigator : undefined;
  const hasWebGpu = Boolean(nav && 'gpu' in nav && (nav as { gpu?: unknown }).gpu);
  const hasWorker = typeof Worker !== 'undefined';
  const hasOffscreenCanvas = typeof OffscreenCanvas !== 'undefined';
  const hasCacheApi = typeof caches !== 'undefined';

  return {
    hasWebAssembly,
    hasWebAssemblySimd,
    hasWebGpu,
    hasWorker,
    hasOffscreenCanvas,
    hasCacheApi,
  };
}

async function readStreamWithProgress(
  response: Response,
  expectedBytes: number | undefined,
  signal: AbortSignal | undefined,
  onProgress?: (progress: ModelLoadProgress) => void,
): Promise<Uint8Array> {
  const headerLength = response.headers.get('content-length');
  const parsedLength = headerLength ? Number.parseInt(headerLength, 10) : NaN;
  const totalBytes =
    Number.isFinite(parsedLength) && parsedLength > 0 ? parsedLength : (expectedBytes ?? null);

  if (!response.body) {
    const ab = await response.arrayBuffer();
    const bytes = new Uint8Array(ab);
    onProgress?.({
      phase: 'downloading',
      loadedBytes: bytes.byteLength,
      totalBytes: totalBytes ?? bytes.byteLength,
      percent: 100,
      fromCache: false,
    });
    return bytes;
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let loadedBytes = 0;

  while (true) {
    if (signal?.aborted) {
      await reader.cancel().catch(() => undefined);
      throw new ModelLoaderError('Model download was cancelled.', 'model-cancelled');
    }
    const { done, value } = await reader.read();
    if (done) break;
    if (value && value.byteLength > 0) {
      chunks.push(value);
      loadedBytes += value.byteLength;
      const percent =
        totalBytes && totalBytes > 0
          ? Math.min(100, Math.round((loadedBytes / totalBytes) * 100))
          : null;
      onProgress?.({
        phase: 'downloading',
        loadedBytes,
        totalBytes,
        percent,
        fromCache: false,
      });
    }
  }

  const merged = new Uint8Array(loadedBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

/**
 * Loads a pinned ML model asset, checks CacheStorage first, falls back to network fetch
 * with real streaming progress, and verifies SHA-256 hash integrity before returning bytes.
 */
export async function loadVerifiedModelAsset(
  spec: ModelAssetSpec,
  options: {
    signal?: AbortSignal;
    onProgress?: (progress: ModelLoadProgress) => void;
    bypassCache?: boolean;
  } = {},
): Promise<LoadedModelAsset> {
  if (!isAllowedModelUrl(spec.url)) {
    throw new ModelLoaderError(`Blocked disallowed model URL: ${spec.url}`, 'invalid-model-url');
  }

  if (options.signal?.aborted) {
    throw new ModelLoaderError('Model download was cancelled.', 'model-cancelled');
  }

  const cacheKey = `${spec.url}?v=${encodeURIComponent(spec.version)}`;
  const cacheName = spec.cacheName ?? DEFAULT_CACHE_NAME;
  const cacheStorage = typeof caches !== 'undefined' ? caches : null;

  // 1. Attempt verified read from browser CacheStorage
  if (cacheStorage && !options.bypassCache) {
    options.onProgress?.({
      phase: 'checking-cache',
      loadedBytes: 0,
      totalBytes: spec.expectedBytes ?? null,
      percent: null,
      fromCache: true,
    });
    try {
      const cache = await cacheStorage.open(cacheName);
      const cached = await cache.match(cacheKey);
      if (cached && cached.ok) {
        const cachedBytes = new Uint8Array(await cached.arrayBuffer());
        options.onProgress?.({
          phase: 'verifying',
          loadedBytes: cachedBytes.byteLength,
          totalBytes: cachedBytes.byteLength,
          percent: 100,
          fromCache: true,
        });
        const cachedHash = await computeSha256Hex(cachedBytes);
        if (cachedHash === spec.sha256.toLowerCase()) {
          options.onProgress?.({
            phase: 'ready',
            loadedBytes: cachedBytes.byteLength,
            totalBytes: cachedBytes.byteLength,
            percent: 100,
            fromCache: true,
          });
          return { bytes: cachedBytes, sha256: cachedHash, fromCache: true };
        }
        // Evict corrupted cached copy and fall through to clean fetch
        await cache.delete(cacheKey).catch(() => undefined);
      }
    } catch {
      // Cache API unavailable or restricted (e.g. private browsing); continue to fetch
    }
  }

  // 2. Fetch model weights from pinned static path
  let response: Response;
  try {
    response = await fetch(spec.url, {
      method: 'GET',
      cache: options.bypassCache ? 'reload' : 'default',
      credentials: 'same-origin',
      signal: options.signal,
    });
  } catch (err) {
    if (options.signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
      throw new ModelLoaderError('Model download was cancelled.', 'model-cancelled');
    }
    throw new ModelLoaderError(
      `Failed to download AI model weights: ${err instanceof Error ? err.message : String(err)}`,
      'model-download-failed',
    );
  }

  if (!response.ok) {
    throw new ModelLoaderError(
      `AI model download returned HTTP ${response.status} ${response.statusText}.`,
      'model-download-failed',
    );
  }

  const bytes = await readStreamWithProgress(
    response,
    spec.expectedBytes,
    options.signal,
    options.onProgress,
  );

  if (spec.expectedBytes !== undefined && bytes.byteLength !== spec.expectedBytes) {
    throw new ModelLoaderError(
      `Downloaded model size (${bytes.byteLength} bytes) does not match expected size (${spec.expectedBytes} bytes).`,
      'model-integrity-failed',
    );
  }

  options.onProgress?.({
    phase: 'verifying',
    loadedBytes: bytes.byteLength,
    totalBytes: bytes.byteLength,
    percent: 100,
    fromCache: false,
  });

  const actualHash = await computeSha256Hex(bytes);
  if (actualHash !== spec.sha256.toLowerCase()) {
    throw new ModelLoaderError(
      `Model SHA-256 verification failed. Expected ${spec.sha256.slice(0, 12)}..., got ${actualHash.slice(0, 12)}...`,
      'model-integrity-failed',
    );
  }

  // 3. Persist verified bytes into browser CacheStorage for instant reuse
  if (cacheStorage) {
    try {
      const cache = await cacheStorage.open(cacheName);
      const copy = new Uint8Array(bytes.byteLength);
      copy.set(bytes);
      await cache.put(
        cacheKey,
        new Response(copy.buffer, {
          status: 200,
          headers: {
            'Content-Type': 'application/octet-stream',
            'Cache-Control': 'public, max-age=31536000, immutable',
          },
        }),
      );
    } catch {
      // Non-fatal if cache quota is full
    }
  }

  options.onProgress?.({
    phase: 'ready',
    loadedBytes: bytes.byteLength,
    totalBytes: bytes.byteLength,
    percent: 100,
    fromCache: false,
  });

  return { bytes, sha256: actualHash, fromCache: false };
}
