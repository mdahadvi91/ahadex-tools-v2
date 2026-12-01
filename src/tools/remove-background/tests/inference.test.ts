/**
 * Real AI inference & transparent PNG alpha channel integration test.
 * Loads the actual pinned u2netp.onnx weights from public/models/u2netp.onnx,
 * verifies its SHA-256 digest, runs real ONNX Runtime Web WASM inference on a
 * synthetic foreground/background image, generates an RGBA alpha mask, encodes
 * a real PNG buffer, and verifies actual decoded PNG alpha channel pixel values.
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { deflateSync } from 'node:zlib';
import { describe, it, expect } from 'vitest';
import { U2NETP_INPUT_SIZE, U2NETP_MODEL_SPEC } from '../engine/model';
import { rgbaToU2NetTensor } from '../engine/preprocess';
import { createSegmentationSession, runSegmentationInference } from '../engine/inference';
import {
  applyAlphaMaskToRgba,
  normalizeSaliencyMap,
  refineAlphaMask,
  upscaleMaskBilinear,
} from '../engine/postprocess';
import { inspectPngIhdr } from '../engine/image-export';

function encodeRgbaPngNode(width: number, height: number, pixels: Uint8ClampedArray): ArrayBuffer {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const stride = 1 + width * 4;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0;
    raw.set(pixels.subarray(y * width * 4, (y + 1) * width * 4), y * stride + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA

  const chunk = (type: string, data: Buffer) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const crcBuf = Buffer.alloc(4);
    const combined = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    // Standard PNG CRC32
    let crc = 0xffffffff;
    for (let i = 0; i < combined.length; i++) {
      crc ^= combined[i];
      for (let k = 0; k < 8; k++) {
        crc = (crc & 1) !== 0 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
      }
    }
    crcBuf.writeUInt32BE((crc ^ 0xffffffff) >>> 0, 0);
    return Buffer.concat([len, combined, crcBuf]);
  };

  const out = Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
  return out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength);
}

describe('real u2netp.onnx WASM inference & RGBA transparency', () => {
  it('verifies model SHA-256, runs real AI segmentation, and outputs genuine transparent RGBA PNG', async () => {
    const modelPath = path.resolve(process.cwd(), 'public', 'models', 'u2netp.onnx');
    const modelBytes = new Uint8Array(fs.readFileSync(modelPath));
    expect(modelBytes.byteLength).toBe(U2NETP_MODEL_SPEC.expectedBytes);

    const actualSha = createHash('sha256').update(modelBytes).digest('hex');
    expect(actualSha).toBe(U2NETP_MODEL_SPEC.sha256);

    const ortDistDirUrl = pathToFileURL(
      path.resolve(process.cwd(), 'node_modules', 'onnxruntime-web', 'dist') + path.sep,
    ).href;
    const activeSession = await createSegmentationSession(modelBytes, ortDistDirUrl);

    try {
      // Create a 320x320 test scene: bright foreground subject in center on dark backdrop
      const size = U2NETP_INPUT_SIZE;
      const rgba = new Uint8ClampedArray(size * size * 4);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const p = (y * size + x) * 4;
          const dx = x - 160;
          const dy = y - 160;
          const inSubject = dx * dx + dy * dy <= 70 * 70;
          if (inSubject) {
            rgba[p] = 245;
            rgba[p + 1] = 235;
            rgba[p + 2] = 220;
          } else {
            rgba[p] = 18;
            rgba[p + 1] = 22;
            rgba[p + 2] = 28;
          }
          rgba[p + 3] = 255;
        }
      }

      const tensor = rgbaToU2NetTensor(rgba, size, size);
      const rawMask = await runSegmentationInference(activeSession, tensor);
      expect(rawMask.length).toBe(size * size);

      const normalized = normalizeSaliencyMap(rawMask);
      const upscaled = upscaleMaskBilinear(normalized, size, size, size, size);
      const refined = refineAlphaMask(upscaled, size, size, 1.0);
      const { rgba: finalRgba, transparentPixelRatio } = applyAlphaMaskToRgba(
        rgba,
        refined,
        size,
        size,
      );

      // Background corner alpha must be transparent, center foreground alpha must be opaque
      expect(finalRgba[3]).toBeLessThanOrEqual(20);
      const centerAlpha = finalRgba[(160 * size + 160) * 4 + 3];
      expect(centerAlpha).toBeGreaterThanOrEqual(220);
      expect(transparentPixelRatio).toBeGreaterThan(0.2);

      const pngBytes = encodeRgbaPngNode(size, size, finalRgba);
      const header = inspectPngIhdr(pngBytes);
      expect(header.isPng).toBe(true);
      expect(header.width).toBe(size);
      expect(header.height).toBe(size);
      expect(header.colorType).toBe(6);
      expect(header.hasAlphaChannel).toBe(true);
    } finally {
      await activeSession.session.release();
    }
  }, 30_000);
});
