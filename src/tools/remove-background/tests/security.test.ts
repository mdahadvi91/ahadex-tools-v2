/**
 * Security, validation, and model integrity tests for AI Image Background Remover.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  MAX_DIMENSION_PX,
  MAX_INPUT_BYTES,
  detectMagicMime,
  validateImageBuffer,
  validateImageDimensions,
  validateSelectedFileMeta,
} from '../engine/validation';
import { isAllowedModelUrl, loadVerifiedModelAsset } from '../../../platform/ml/model-loader';

function makeHeader(sig: number[], totalLen = 64): ArrayBuffer {
  const buf = new ArrayBuffer(totalLen);
  const view = new Uint8Array(buf);
  view.set(sig, 0);
  return buf;
}

describe('magic-byte and container validation', () => {
  it('accepts genuine JPEG, PNG, and WebP containers', () => {
    const jpg = makeHeader([0xff, 0xd8, 0xff, 0xe0]);
    const png = makeHeader([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const webp = makeHeader([
      0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
    ]);

    expect(detectMagicMime(new Uint8Array(jpg))).toBe('image/jpeg');
    expect(detectMagicMime(new Uint8Array(png))).toBe('image/png');
    expect(detectMagicMime(new Uint8Array(webp))).toBe('image/webp');

    expect(validateImageBuffer(jpg, 'portrait.jpg', 'image/jpeg')).toBe('image/jpeg');
    expect(validateImageBuffer(png, 'product.png', 'image/png')).toBe('image/png');
    expect(validateImageBuffer(webp, 'hero.webp', 'image/webp')).toBe('image/webp');
  });

  it('rejects SVG, GIF, and text files masquerading with a .png extension', () => {
    const svgBytes = new TextEncoder().encode(
      '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
    ).buffer;
    const gifBytes = makeHeader([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]);

    expect(() => validateImageBuffer(svgBytes, 'spoofed.png', 'image/png')).toThrow(
      /invalid or unsupported image/i,
    );
    expect(() => validateImageBuffer(gifBytes, 'animated.png', 'image/png')).toThrow(
      /invalid or unsupported image/i,
    );
  });

  it('rejects unsupported extensions, empty files, and oversized files (>25 MB)', () => {
    expect(() =>
      validateSelectedFileMeta({ name: 'vector.svg', size: 1024, type: 'image/svg+xml' }),
    ).toThrow(/unsupported file extension/i);

    expect(() =>
      validateSelectedFileMeta({ name: 'empty.png', size: 0, type: 'image/png' }),
    ).toThrow(/empty/i);

    expect(() =>
      validateSelectedFileMeta({
        name: 'huge.jpg',
        size: MAX_INPUT_BYTES + 1,
        type: 'image/jpeg',
      }),
    ).toThrow(/exceeds the 25 MB/i);
  });

  it('enforces maximum pixel dimensions and 16 MP memory safety limit', () => {
    expect(() => validateImageDimensions(1920, 1080)).not.toThrow();
    expect(() => validateImageDimensions(MAX_DIMENSION_PX + 1, 500)).toThrow(/exceed/i);
    expect(() => validateImageDimensions(4096, 4096)).toThrow(/16 MP/i);
  });
});

describe('model URL policy and SHA-256 verification', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('allows pinned local model paths and HTTPS URLs while blocking traversal or HTTP', () => {
    expect(isAllowedModelUrl('/models/u2netp.onnx')).toBe(true);
    expect(isAllowedModelUrl('/models/../secret.txt')).toBe(false);
    expect(isAllowedModelUrl('http://insecure.example.com/u2netp.onnx')).toBe(false);
    expect(isAllowedModelUrl('javascript:alert(1)')).toBe(false);
  });

  it('rejects tampered model bytes via SHA-256 mismatch and handles network failures cleanly', async () => {
    const fakeBytes = new Uint8Array([1, 2, 3, 4]);
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(fakeBytes, {
          status: 200,
          headers: { 'content-length': String(fakeBytes.byteLength) },
        }),
      ),
    );

    await expect(
      loadVerifiedModelAsset(
        {
          id: 'u2netp',
          version: 'test',
          url: '/models/u2netp.onnx',
          sha256: '0000000000000000000000000000000000000000000000000000000000000000',
          expectedBytes: 4,
        },
        { bypassCache: true },
      ),
    ).rejects.toMatchObject({ code: 'model-integrity-failed' });

    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network offline')));
    await expect(
      loadVerifiedModelAsset(
        {
          id: 'u2netp',
          version: 'test',
          url: '/models/u2netp.onnx',
          sha256: '0000000000000000000000000000000000000000000000000000000000000000',
        },
        { bypassCache: true },
      ),
    ).rejects.toMatchObject({ code: 'model-download-failed' });

    vi.unstubAllGlobals();
  });
});
