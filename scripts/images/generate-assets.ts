/**
 * Automated Open Graph PNG & Favicon Asset Pipeline for AHADEX Tools.
 *
 * Uses pure Node built-ins (node:zlib + CRC32 + SHA-256) to synthesize:
 *   - Visually & cryptographically distinct 1200x630 Open Graph PNG banners per tool
 *     (`src/tools/<slug>/assets/og-image.png`) and site default (`public/og/default.png`),
 *     with category-calibrated palettes, crisp bitmap typography (tool title, category,
 *     canonical route, and privacy tagline), and bespoke geometric tool emblems.
 *   - A genuine 32x32+48x48 multi-entry Windows `.ico` for `public/favicon.ico`.
 *   - Keeps per-tool `tool-icon.svg` independent under `src/tools/<slug>/assets/`
 *     without duplicating files into `public/icons/`.
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync, inflateSync } from 'node:zlib';
import { ensureDir, fileExists, resolveFromRoot } from '../utils/file-utils';
import { discoverToolsFromFilesystem } from '../utils/route-discovery';

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const ICO_HEADER_PREFIX = Buffer.from([0x00, 0x00, 0x01, 0x00]);
const OG_FORMAT_MARKER = Buffer.from('AHADEX-OG-V2', 'ascii');
const OG_V3_MARKER = Buffer.from('AHADEX-OG-V3', 'ascii');

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, crcInput, crcBuf]);
}

function encodeRgbaPng(width: number, height: number, pixels: Uint8Array): Buffer {
  const stride = 1 + width * 4;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0;
    const srcOffset = y * width * 4;
    raw.set(pixels.subarray(srcOffset, srcOffset + width * 4), rowStart + 1);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    PNG_SIGNATURE,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', deflateSync(raw, { level: 6 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function paethPredictor(a: number, b: number, c: number): number {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodeRgbaPng(
  pngBytes: Buffer,
): { width: number; height: number; pixels: Uint8Array } | null {
  if (pngBytes.length < 33 || !pngBytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return null;
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  const idatParts: Buffer[] = [];

  while (offset + 12 <= pngBytes.length) {
    const length = pngBytes.readUInt32BE(offset);
    const type = pngBytes.subarray(offset + 4, offset + 8).toString('ascii');
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (dataEnd + 4 > pngBytes.length) break;
    const data = pngBytes.subarray(dataStart, dataEnd);

    if (type === 'IHDR' && length >= 13) {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === 'IDAT') {
      idatParts.push(data);
    } else if (type === 'IEND') {
      break;
    }
    offset = dataEnd + 4;
  }

  if (width === 0 || height === 0 || bitDepth !== 8 || interlace !== 0) {
    return null;
  }
  if (colorType !== 6 && colorType !== 2) {
    return null;
  }

  const bpp = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idatParts));
  const scanlineBytes = width * bpp;
  const pixels = new Uint8Array(width * height * 4);
  const prevRow = new Uint8Array(scanlineBytes);
  const currRow = new Uint8Array(scanlineBytes);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * (scanlineBytes + 1);
    const filterType = raw[rowOffset];
    for (let i = 0; i < scanlineBytes; i++) {
      const x = raw[rowOffset + 1 + i];
      const a = i >= bpp ? currRow[i - bpp] : 0;
      const b = prevRow[i];
      const c = i >= bpp ? prevRow[i - bpp] : 0;
      let val = x;
      if (filterType === 1) val = (x + a) & 0xff;
      else if (filterType === 2) val = (x + b) & 0xff;
      else if (filterType === 3) val = (x + Math.floor((a + b) / 2)) & 0xff;
      else if (filterType === 4) val = (x + paethPredictor(a, b, c)) & 0xff;
      currRow[i] = val;
    }
    prevRow.set(currRow);

    for (let px = 0; px < width; px++) {
      const dst = (y * width + px) * 4;
      const src = px * bpp;
      pixels[dst] = currRow[src];
      pixels[dst + 1] = currRow[src + 1];
      pixels[dst + 2] = currRow[src + 2];
      pixels[dst + 3] = bpp === 4 ? currRow[src + 3] : 255;
    }
  }

  return { width, height, pixels };
}

function resizeRgbaAreaAverage(
  srcWidth: number,
  srcHeight: number,
  srcPixels: Uint8Array,
  dstWidth: number,
  dstHeight: number,
): Uint8Array {
  const out = new Uint8Array(dstWidth * dstHeight * 4);
  const scaleX = srcWidth / dstWidth;
  const scaleY = srcHeight / dstHeight;

  for (let dy = 0; dy < dstHeight; dy++) {
    const syStart = dy * scaleY;
    const syEnd = (dy + 1) * scaleY;
    const y0 = Math.floor(syStart);
    const y1 = Math.min(srcHeight - 1, Math.ceil(syEnd) - 1);

    for (let dx = 0; dx < dstWidth; dx++) {
      const sxStart = dx * scaleX;
      const sxEnd = (dx + 1) * scaleX;
      const x0 = Math.floor(sxStart);
      const x1 = Math.min(srcWidth - 1, Math.ceil(sxEnd) - 1);

      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      let weightSum = 0;

      for (let sy = y0; sy <= y1; sy++) {
        const wy = Math.min(syEnd, sy + 1) - Math.max(syStart, sy);
        if (wy <= 0) continue;
        for (let sx = x0; sx <= x1; sx++) {
          const wx = Math.min(sxEnd, sx + 1) - Math.max(sxStart, sx);
          if (wx <= 0) continue;
          const w = wx * wy;
          const sIdx = (sy * srcWidth + sx) * 4;
          const alpha = srcPixels[sIdx + 3];
          r += srcPixels[sIdx] * alpha * w;
          g += srcPixels[sIdx + 1] * alpha * w;
          b += srcPixels[sIdx + 2] * alpha * w;
          a += alpha * w;
          weightSum += w;
        }
      }

      const dIdx = (dy * dstWidth + dx) * 4;
      if (a > 0 && weightSum > 0) {
        out[dIdx] = Math.round(r / a);
        out[dIdx + 1] = Math.round(g / a);
        out[dIdx + 2] = Math.round(b / a);
        out[dIdx + 3] = Math.round(a / weightSum);
      } else {
        out[dIdx] = 0;
        out[dIdx + 1] = 0;
        out[dIdx + 2] = 0;
        out[dIdx + 3] = 0;
      }
    }
  }

  return out;
}

function buildMultiEntryIco(entries: readonly { size: number; png: Buffer }[]): Buffer {
  const count = entries.length;
  const header = Buffer.alloc(6 + count * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  let dataOffset = header.length;
  for (let i = 0; i < count; i++) {
    const { size, png } = entries[i];
    const entryOffset = 6 + i * 16;
    header[entryOffset] = size >= 256 ? 0 : size;
    header[entryOffset + 1] = size >= 256 ? 0 : size;
    header[entryOffset + 2] = 0;
    header[entryOffset + 3] = 0;
    header.writeUInt16LE(1, entryOffset + 4);
    header.writeUInt16LE(32, entryOffset + 6);
    header.writeUInt32LE(png.length, entryOffset + 8);
    header.writeUInt32LE(dataOffset, entryOffset + 12);
    dataOffset += png.length;
  }

  return Buffer.concat([header, ...entries.map((e) => e.png)]);
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function sha256File(filePath: string): string {
  return createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function isExactCurrentOgPng(
  filePath: string,
  expectedWidth: number,
  expectedHeight: number,
): boolean {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 36 || !buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return false;
  }
  if (buf.readUInt32BE(16) !== expectedWidth || buf.readUInt32BE(20) !== expectedHeight) {
    return false;
  }
  return buf.includes(OG_V3_MARKER) || buf.includes(OG_FORMAT_MARKER);
}

// ============================================================================
// Pure-Node Rasterizer for Distinct Per-Tool 1200x630 Open Graph Images
// ============================================================================

type Rgb = readonly [number, number, number];

interface OgPalette {
  readonly bgStart: Rgb;
  readonly bgEnd: Rgb;
  readonly accent: Rgb;
  readonly accentSoft: Rgb;
  readonly emblemBg: Rgb;
  readonly categoryLabel: string;
}

const FONT_5X7: Record<string, readonly number[]> = {
  A: [0b01110, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  B: [0b11110, 0b10001, 0b10001, 0b11110, 0b10001, 0b10001, 0b11110],
  C: [0b01110, 0b10001, 0b10000, 0b10000, 0b10000, 0b10001, 0b01110],
  D: [0b11100, 0b10010, 0b10001, 0b10001, 0b10001, 0b10010, 0b11100],
  E: [0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b11111],
  F: [0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b10000],
  G: [0b01110, 0b10001, 0b10000, 0b10111, 0b10001, 0b10001, 0b01111],
  H: [0b10001, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  I: [0b01110, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110],
  J: [0b00111, 0b00010, 0b00010, 0b00010, 0b10010, 0b10010, 0b01100],
  K: [0b10001, 0b10010, 0b10100, 0b11000, 0b10100, 0b10010, 0b10001],
  L: [0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b11111],
  M: [0b10001, 0b11011, 0b10101, 0b10101, 0b10001, 0b10001, 0b10001],
  N: [0b10001, 0b11001, 0b10101, 0b10011, 0b10001, 0b10001, 0b10001],
  O: [0b01110, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  P: [0b11110, 0b10001, 0b10001, 0b11110, 0b10000, 0b10000, 0b10000],
  Q: [0b01110, 0b10001, 0b10001, 0b10001, 0b10101, 0b10010, 0b01101],
  R: [0b11110, 0b10001, 0b10001, 0b11110, 0b10100, 0b10010, 0b10001],
  S: [0b01111, 0b10000, 0b10000, 0b01110, 0b00001, 0b00001, 0b11110],
  T: [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100],
  U: [0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  V: [0b10001, 0b10001, 0b10001, 0b10001, 0b01010, 0b01010, 0b00100],
  W: [0b10001, 0b10001, 0b10001, 0b10101, 0b10101, 0b11011, 0b10001],
  X: [0b10001, 0b10001, 0b01010, 0b00100, 0b01010, 0b10001, 0b10001],
  Y: [0b10001, 0b10001, 0b01010, 0b00100, 0b00100, 0b00100, 0b00100],
  Z: [0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b10000, 0b11111],
  '0': [0b01110, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001, 0b01110],
  '1': [0b00100, 0b01100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110],
  '2': [0b01110, 0b10001, 0b00001, 0b00110, 0b01000, 0b10000, 0b11111],
  '3': [0b11110, 0b00001, 0b00001, 0b01110, 0b00001, 0b00001, 0b11110],
  '4': [0b00010, 0b00110, 0b01010, 0b10010, 0b11111, 0b00010, 0b00010],
  '5': [0b11111, 0b10000, 0b11110, 0b00001, 0b00001, 0b10001, 0b01110],
  '6': [0b00110, 0b01000, 0b10000, 0b11110, 0b10001, 0b10001, 0b01110],
  '7': [0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b01000, 0b01000],
  '8': [0b01110, 0b10001, 0b10001, 0b01110, 0b10001, 0b10001, 0b01110],
  '9': [0b01110, 0b10001, 0b10001, 0b01111, 0b00001, 0b00010, 0b01100],
  '-': [0b00000, 0b00000, 0b00000, 0b11111, 0b00000, 0b00000, 0b00000],
  '+': [0b00000, 0b00100, 0b00100, 0b11111, 0b00100, 0b00100, 0b00000],
  '/': [0b00001, 0b00010, 0b00010, 0b00100, 0b01000, 0b01000, 0b10000],
  '.': [0b00000, 0b00000, 0b00000, 0b00000, 0b00000, 0b01100, 0b01100],
  ':': [0b00000, 0b01100, 0b01100, 0b00000, 0b01100, 0b01100, 0b00000],
  '&': [0b01100, 0b10010, 0b10100, 0b01000, 0b10101, 0b10010, 0b01101],
  '|': [0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100],
  '%': [0b11001, 0b11010, 0b00010, 0b00100, 0b01000, 0b01011, 0b10011],
  '(': [0b00010, 0b00100, 0b01000, 0b01000, 0b01000, 0b00100, 0b00010],
  ')': [0b01000, 0b00100, 0b00010, 0b00010, 0b00010, 0b00100, 0b01000],
  '{': [0b00110, 0b01000, 0b01000, 0b10000, 0b01000, 0b01000, 0b00110],
  '}': [0b01100, 0b00010, 0b00010, 0b00001, 0b00010, 0b00010, 0b01100],
  '*': [0b00000, 0b10101, 0b01110, 0b11111, 0b01110, 0b10101, 0b00000],
  ',': [0b00000, 0b00000, 0b00000, 0b00000, 0b00110, 0b00100, 0b01000],
  '·': [0b00000, 0b00000, 0b00000, 0b00100, 0b00000, 0b00000, 0b00000],
  ' ': [0, 0, 0, 0, 0, 0, 0],
};

function getSlugPalette(slug: string, category?: string): OgPalette {
  const presets: Record<string, OgPalette> = {
    'ahadex-default': {
      bgStart: [15, 23, 42],
      bgEnd: [29, 78, 216],
      accent: [37, 99, 235],
      accentSoft: [219, 234, 254],
      emblemBg: [239, 246, 255],
      categoryLabel: 'PRIVACY-FIRST BROWSER SUITE',
    },
    'split-pdf': {
      bgStart: [127, 29, 29],
      bgEnd: [220, 38, 38],
      accent: [220, 38, 38],
      accentSoft: [254, 226, 226],
      emblemBg: [254, 242, 242],
      categoryLabel: 'PDF DOCUMENT TOOL',
    },
    'merge-pdf': {
      bgStart: [30, 58, 138],
      bgEnd: [79, 70, 229],
      accent: [67, 56, 202],
      accentSoft: [224, 231, 255],
      emblemBg: [238, 242, 255],
      categoryLabel: 'PDF DOCUMENT TOOL',
    },
    'pdf-compressor': {
      bgStart: [6, 78, 59],
      bgEnd: [5, 150, 105],
      accent: [5, 150, 105],
      accentSoft: [209, 250, 229],
      emblemBg: [236, 253, 245],
      categoryLabel: 'PDF OPTIMIZER',
    },
    'pdf-to-jpg': {
      bgStart: [146, 64, 14],
      bgEnd: [217, 119, 6],
      accent: [217, 119, 6],
      accentSoft: [254, 243, 199],
      emblemBg: [255, 251, 235],
      categoryLabel: 'PDF CONVERTER',
    },
    'image-to-pdf': {
      bgStart: [19, 78, 74],
      bgEnd: [13, 148, 136],
      accent: [13, 148, 136],
      accentSoft: [204, 251, 241],
      emblemBg: [240, 253, 250],
      categoryLabel: 'IMAGE & PDF CONVERTER',
    },
    'image-compressor': {
      bgStart: [12, 74, 110],
      bgEnd: [2, 132, 199],
      accent: [2, 132, 199],
      accentSoft: [224, 242, 254],
      emblemBg: [240, 249, 255],
      categoryLabel: 'IMAGE STUDIO',
    },
    'image-resizer': {
      bgStart: [30, 64, 175],
      bgEnd: [14, 165, 233],
      accent: [14, 165, 233],
      accentSoft: [224, 242, 254],
      emblemBg: [240, 249, 255],
      categoryLabel: 'IMAGE STUDIO',
    },
    'blur-photo': {
      bgStart: [76, 29, 149],
      bgEnd: [124, 58, 237],
      accent: [124, 58, 237],
      accentSoft: [237, 233, 254],
      emblemBg: [245, 243, 255],
      categoryLabel: 'PHOTO PRIVACY TOOL',
    },
    'remove-background': {
      bgStart: [136, 19, 55],
      bgEnd: [225, 29, 72],
      accent: [225, 29, 72],
      accentSoft: [255, 228, 230],
      emblemBg: [255, 241, 242],
      categoryLabel: 'AI CUTOUT STUDIO',
    },
    'image-metadata-remover': {
      bgStart: [15, 23, 42],
      bgEnd: [71, 85, 105],
      accent: [51, 65, 85],
      accentSoft: [226, 232, 240],
      emblemBg: [248, 250, 252],
      categoryLabel: 'EXIF PRIVACY CLEANER',
    },
    'favicon-generator': {
      bgStart: [55, 48, 163],
      bgEnd: [99, 102, 241],
      accent: [79, 70, 229],
      accentSoft: [224, 231, 255],
      emblemBg: [238, 242, 255],
      categoryLabel: 'WEB DEVELOPER TOOL',
    },
    'qr-code-generator': {
      bgStart: [15, 23, 42],
      bgEnd: [14, 116, 144],
      accent: [8, 145, 178],
      accentSoft: [207, 250, 254],
      emblemBg: [236, 254, 255],
      categoryLabel: 'QR & PHOTO BADGE MAKER',
    },
    'color-picker': {
      bgStart: [131, 24, 67],
      bgEnd: [29, 78, 216],
      accent: [219, 39, 119],
      accentSoft: [252, 231, 243],
      emblemBg: [253, 242, 248],
      categoryLabel: 'COLOR & WCAG STUDIO',
    },
    'cv-maker': {
      bgStart: [6, 95, 70],
      bgEnd: [217, 119, 6],
      accent: [15, 118, 110],
      accentSoft: [204, 251, 241],
      emblemBg: [240, 253, 250],
      categoryLabel: '20 TEMPLATES · EN / BN / AR',
    },
    'word-counter': {
      bgStart: [29, 78, 216],
      bgEnd: [8, 145, 178],
      accent: [29, 78, 216],
      accentSoft: [219, 234, 254],
      emblemBg: [239, 246, 255],
      categoryLabel: 'WRITING & TEXT UTILITY',
    },
    'json-to-csv': {
      bgStart: [49, 46, 129],
      bgEnd: [16, 185, 129],
      accent: [5, 150, 105],
      accentSoft: [209, 250, 229],
      emblemBg: [236, 253, 245],
      categoryLabel: 'DATA & DEVELOPER TOOL',
    },
    'online-timer': {
      bgStart: [120, 53, 15],
      bgEnd: [234, 88, 12],
      accent: [234, 88, 12],
      accentSoft: [255, 237, 213],
      emblemBg: [255, 247, 237],
      categoryLabel: 'TIME & FOCUS UTILITY',
    },
    'online-stopwatch': {
      bgStart: [17, 24, 39],
      bgEnd: [37, 99, 235],
      accent: [37, 99, 235],
      accentSoft: [219, 234, 254],
      emblemBg: [239, 246, 255],
      categoryLabel: 'PRECISION LAP TIMING',
    },
    'scientific-calculator': {
      bgStart: [88, 28, 135],
      bgEnd: [30, 58, 138],
      accent: [109, 40, 217],
      accentSoft: [237, 233, 254],
      emblemBg: [245, 243, 255],
      categoryLabel: 'MATH & SCIENCE ENGINE',
    },
  };

  if (presets[slug]) {
    return presets[slug];
  }

  const h = hashSeed(slug);
  const accentChoices: readonly Rgb[] = [
    [37, 99, 235],
    [5, 150, 105],
    [217, 119, 6],
    [124, 58, 237],
    [220, 38, 38],
    [13, 148, 136],
  ];
  const accent = accentChoices[h % accentChoices.length];
  return {
    bgStart: [
      Math.max(15, Math.floor(accent[0] * 0.4)),
      Math.max(20, Math.floor(accent[1] * 0.4)),
      Math.max(35, Math.floor(accent[2] * 0.45)),
    ],
    bgEnd: accent,
    accent,
    accentSoft: [226, 232, 240],
    emblemBg: [248, 250, 252],
    categoryLabel: `${(category ?? 'ONLINE').toUpperCase()} UTILITY`,
  };
}

class PixelCanvas {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.data = new Uint8Array(width * height * 3);
  }

  setPixel(x: number, y: number, color: Rgb, alpha = 1): void {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || ix >= this.width || iy < 0 || iy >= this.height) return;
    const idx = (iy * this.width + ix) * 3;
    if (alpha >= 0.999) {
      this.data[idx] = color[0];
      this.data[idx + 1] = color[1];
      this.data[idx + 2] = color[2];
    } else if (alpha > 0) {
      const inv = 1 - alpha;
      this.data[idx] = Math.round(this.data[idx] * inv + color[0] * alpha);
      this.data[idx + 1] = Math.round(this.data[idx + 1] * inv + color[1] * alpha);
      this.data[idx + 2] = Math.round(this.data[idx + 2] * inv + color[2] * alpha);
    }
  }

  fillRect(x: number, y: number, w: number, h: number, color: Rgb, alpha = 1): void {
    const x0 = Math.max(0, Math.floor(x));
    const y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.width, Math.ceil(x + w));
    const y1 = Math.min(this.height, Math.ceil(y + h));
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        this.setPixel(px, py, color, alpha);
      }
    }
  }

  fillRoundedRect(
    x: number,
    y: number,
    w: number,
    h: number,
    radius: number,
    color: Rgb,
    alpha = 1,
  ): void {
    const r = Math.min(radius, w / 2, h / 2);
    const x0 = Math.max(0, Math.floor(x));
    const y0 = Math.max(0, Math.floor(y));
    const x1 = Math.min(this.width, Math.ceil(x + w));
    const y1 = Math.min(this.height, Math.ceil(y + h));
    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        let inside = true;
        if (px < x + r && py < y + r) {
          inside = Math.hypot(px - (x + r), py - (y + r)) <= r;
        } else if (px >= x + w - r && py < y + r) {
          inside = Math.hypot(px - (x + w - r), py - (y + r)) <= r;
        } else if (px < x + r && py >= y + h - r) {
          inside = Math.hypot(px - (x + r), py - (y + h - r)) <= r;
        } else if (px >= x + w - r && py >= y + h - r) {
          inside = Math.hypot(px - (x + w - r), py - (y + h - r)) <= r;
        }
        if (inside) {
          this.setPixel(px, py, color, alpha);
        }
      }
    }
  }

  strokeRoundedRect(
    x: number,
    y: number,
    w: number,
    h: number,
    radius: number,
    thickness: number,
    color: Rgb,
    alpha = 1,
  ): void {
    const r = Math.min(radius, w / 2, h / 2);
    for (let py = Math.floor(y); py < Math.ceil(y + h); py++) {
      for (let px = Math.floor(x); px < Math.ceil(x + w); px++) {
        const dx = Math.max(x + r - px, 0, px - (x + w - r));
        const dy = Math.max(y + r - py, 0, py - (y + h - r));
        const dist = Math.hypot(dx, dy);
        if (dist <= r && dist >= Math.max(0, r - thickness)) {
          this.setPixel(px, py, color, alpha);
        }
      }
    }
  }

  fillCircle(cx: number, cy: number, radius: number, color: Rgb, alpha = 1): void {
    const x0 = Math.max(0, Math.floor(cx - radius));
    const y0 = Math.max(0, Math.floor(cy - radius));
    const x1 = Math.min(this.width, Math.ceil(cx + radius));
    const y1 = Math.min(this.height, Math.ceil(cy + radius));
    for (let py = y0; py <= y1; py++) {
      for (let px = x0; px <= x1; px++) {
        const dist = Math.hypot(px - cx, py - cy);
        if (dist <= radius) {
          this.setPixel(px, py, color, alpha);
        }
      }
    }
  }

  drawLine(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    thickness: number,
    color: Rgb,
    alpha = 1,
  ): void {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    const radius = Math.max(1, thickness / 2);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const cx = x0 + (x1 - x0) * t;
      const cy = y0 + (y1 - y0) * t;
      this.fillCircle(cx, cy, radius, color, alpha);
    }
  }

  drawText(
    text: string,
    x: number,
    y: number,
    scale: number,
    color: Rgb,
    spacing = Math.max(2, Math.round(scale * 0.9)),
  ): number {
    const upper = text.toUpperCase();
    let cursorX = x;
    for (const ch of upper) {
      const rows = FONT_5X7[ch] ?? FONT_5X7[' '];
      for (let row = 0; row < 7; row++) {
        const bits = rows[row];
        for (let col = 0; col < 5; col++) {
          if ((bits & (1 << (4 - col))) !== 0) {
            this.fillRect(
              cursorX + col * scale,
              y + row * scale,
              Math.max(1, scale),
              Math.max(1, scale),
              color,
            );
          }
        }
      }
      cursorX += 5 * scale + spacing;
    }
    return cursorX - x;
  }

  toRgbPng(): Buffer {
    const stride = 1 + this.width * 3;
    const raw = Buffer.alloc(stride * this.height);
    for (let y = 0; y < this.height; y++) {
      const rowStart = y * stride;
      raw[rowStart] = 0;
      const srcOffset = y * this.width * 3;
      raw.set(this.data.subarray(srcOffset, srcOffset + this.width * 3), rowStart + 1);
    }

    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(this.width, 0);
    ihdr.writeUInt32BE(this.height, 4);
    ihdr[8] = 8;
    ihdr[9] = 2; // RGB
    ihdr[10] = 0;
    ihdr[11] = 0;
    ihdr[12] = 0;

    return Buffer.concat([
      PNG_SIGNATURE,
      pngChunk('IHDR', ihdr),
      pngChunk('IDAT', deflateSync(raw, { level: 6 })),
      pngChunk('tEXt', Buffer.concat([Buffer.from('Software\0', 'ascii'), OG_FORMAT_MARKER])),
      pngChunk('IEND', Buffer.alloc(0)),
    ]);
  }
}

function drawToolEmblem(
  canvas: PixelCanvas,
  slug: string,
  cx: number,
  cy: number,
  palette: OgPalette,
): void {
  const accent = palette.accent;
  const dark: Rgb = [15, 23, 42];
  const white: Rgb = [255, 255, 255];
  const slate: Rgb = [148, 163, 184];

  // Outer emblem tile
  canvas.fillRoundedRect(cx - 120, cy - 120, 240, 240, 32, palette.emblemBg);
  canvas.strokeRoundedRect(cx - 120, cy - 120, 240, 240, 32, 3, accent, 0.25);

  if (slug === 'split-pdf') {
    canvas.fillRoundedRect(cx - 82, cy - 68, 72, 136, 12, white);
    canvas.strokeRoundedRect(cx - 82, cy - 68, 72, 136, 12, 3, accent);
    canvas.fillRoundedRect(cx + 10, cy - 68, 72, 136, 12, white);
    canvas.strokeRoundedRect(cx + 10, cy - 68, 72, 136, 12, 3, accent);
    for (let y = cy - 78; y <= cy + 78; y += 22) {
      canvas.fillRect(cx - 2, y, 4, 12, dark);
    }
    canvas.fillCircle(cx - 46, cy - 10, 14, accent, 0.22);
    canvas.fillCircle(cx + 46, cy - 10, 14, accent, 0.22);
    return;
  }

  if (slug === 'merge-pdf') {
    canvas.fillRoundedRect(cx - 84, cy - 74, 96, 124, 14, accent, 0.16);
    canvas.fillRoundedRect(cx - 12, cy - 50, 96, 124, 14, white);
    canvas.strokeRoundedRect(cx - 12, cy - 50, 96, 124, 14, 4, accent);
    canvas.fillRect(cx + 14, cy + 2, 44, 10, accent);
    canvas.fillRect(cx + 31, cy - 15, 10, 44, accent);
    return;
  }

  if (slug === 'pdf-compressor' || slug === 'image-compressor') {
    canvas.fillRoundedRect(cx - 56, cy - 56, 112, 112, 18, accent);
    canvas.fillRoundedRect(cx - 34, cy - 34, 68, 68, 10, white);
    canvas.drawLine(cx - 94, cy, cx - 64, cy, 8, dark);
    canvas.drawLine(cx + 94, cy, cx + 64, cy, 8, dark);
    canvas.drawLine(cx, cy - 94, cx, cy - 64, 8, dark);
    canvas.drawLine(cx, cy + 94, cx, cy + 64, 8, dark);
    return;
  }

  if (slug === 'pdf-to-jpg' || slug === 'image-to-pdf') {
    const leftAccent = slug === 'pdf-to-jpg' ? accent : dark;
    const rightAccent = slug === 'pdf-to-jpg' ? dark : accent;
    canvas.fillRoundedRect(cx - 92, cy - 56, 76, 104, 12, white);
    canvas.strokeRoundedRect(cx - 92, cy - 56, 76, 104, 12, 4, leftAccent);
    canvas.fillRoundedRect(cx + 16, cy - 48, 76, 104, 12, white);
    canvas.strokeRoundedRect(cx + 16, cy - 48, 76, 104, 12, 4, rightAccent);
    canvas.drawLine(cx - 12, cy, cx + 12, cy, 7, accent);
    canvas.fillCircle(cx + 42, cy - 18, 10, accent);
    return;
  }

  if (slug === 'image-resizer') {
    canvas.strokeRoundedRect(cx - 78, cy - 78, 156, 156, 12, 4, slate);
    canvas.fillRoundedRect(cx - 52, cy - 36, 104, 88, 10, accent, 0.22);
    canvas.strokeRoundedRect(cx - 52, cy - 36, 104, 88, 10, 4, accent);
    canvas.fillRect(cx - 84, cy - 84, 18, 18, dark);
    canvas.fillRect(cx + 66, cy - 84, 18, 18, dark);
    canvas.fillRect(cx - 84, cy + 66, 18, 18, dark);
    canvas.fillRect(cx + 66, cy + 66, 18, 18, dark);
    return;
  }

  if (slug === 'blur-photo') {
    for (let gy = -2; gy <= 2; gy++) {
      for (let gx = -2; gx <= 2; gx++) {
        const shade = (gx + gy) % 2 === 0 ? 0.85 : 0.35;
        canvas.fillRoundedRect(cx + gx * 32 - 14, cy + gy * 32 - 14, 28, 28, 6, accent, shade);
      }
    }
    return;
  }

  if (slug === 'remove-background') {
    for (let gy = 0; gy < 6; gy++) {
      for (let gx = 0; gx < 6; gx++) {
        const tileColor: Rgb = (gx + gy) % 2 === 0 ? [226, 232, 240] : white;
        canvas.fillRect(cx - 78 + gx * 26, cy - 78 + gy * 26, 26, 26, tileColor);
      }
    }
    canvas.fillCircle(cx, cy - 22, 30, accent);
    canvas.fillRoundedRect(cx - 46, cy + 12, 92, 54, 24, accent);
    return;
  }

  if (slug === 'image-metadata-remover') {
    canvas.fillRoundedRect(cx - 76, cy - 58, 152, 116, 16, dark);
    canvas.fillCircle(cx, cy + 4, 34, white);
    canvas.fillCircle(cx, cy + 4, 20, accent);
    canvas.drawLine(cx - 64, cy + 64, cx + 64, cy - 64, 10, [220, 38, 38]);
    return;
  }

  if (slug === 'favicon-generator') {
    canvas.fillRoundedRect(cx - 82, cy - 76, 164, 152, 18, white);
    canvas.strokeRoundedRect(cx - 82, cy - 76, 164, 152, 18, 4, accent);
    canvas.fillRoundedRect(cx - 62, cy - 48, 68, 68, 12, accent);
    canvas.fillRoundedRect(cx + 16, cy - 48, 44, 44, 8, dark);
    canvas.fillRoundedRect(cx + 16, cy + 12, 30, 30, 6, accent, 0.55);
    return;
  }

  if (slug === 'qr-code-generator') {
    canvas.fillRoundedRect(cx - 82, cy - 82, 164, 164, 18, white);
    canvas.strokeRoundedRect(cx - 82, cy - 82, 164, 164, 18, 4, accent);
    canvas.strokeRoundedRect(cx - 62, cy - 62, 52, 52, 8, 8, dark);
    canvas.fillRect(cx - 46, cy - 46, 20, 20, accent);
    canvas.strokeRoundedRect(cx + 10, cy - 62, 52, 52, 8, 8, dark);
    canvas.fillRect(cx + 26, cy - 46, 20, 20, accent);
    canvas.strokeRoundedRect(cx - 62, cy + 10, 52, 52, 8, 8, dark);
    canvas.fillRect(cx - 46, cy + 26, 20, 20, accent);
    canvas.fillRect(cx + 12, cy + 12, 18, 18, dark);
    canvas.fillRect(cx + 38, cy + 12, 22, 18, accent);
    canvas.fillRect(cx + 12, cy + 38, 22, 22, accent);
    canvas.fillRect(cx + 42, cy + 42, 18, 18, dark);
    return;
  }

  if (slug === 'color-picker') {
    canvas.fillRoundedRect(cx - 82, cy - 72, 48, 144, 14, [236, 72, 153]);
    canvas.fillRoundedRect(cx - 24, cy - 72, 48, 144, 14, [59, 130, 246]);
    canvas.fillRoundedRect(cx + 34, cy - 72, 48, 144, 14, [16, 185, 129]);
    canvas.fillCircle(cx, cy, 26, white);
    canvas.fillCircle(cx, cy, 14, dark);
    return;
  }

  if (slug === 'cv-maker') {
    canvas.fillRoundedRect(cx - 68, cy - 84, 136, 168, 12, white);
    canvas.strokeRoundedRect(cx - 68, cy - 84, 136, 168, 12, 4, accent);
    canvas.fillRect(cx - 68, cy - 84, 44, 168, accent);
    canvas.fillCircle(cx - 46, cy - 50, 14, white);
    canvas.fillRect(cx - 10, cy - 58, 64, 12, dark);
    canvas.fillRect(cx - 10, cy - 36, 48, 8, slate);
    canvas.fillRect(cx - 10, cy - 10, 60, 8, accent);
    canvas.fillRect(cx - 10, cy + 12, 56, 8, slate);
    canvas.fillRect(cx - 10, cy + 34, 60, 8, slate);
    return;
  }

  if (slug === 'word-counter') {
    canvas.fillRoundedRect(cx - 72, cy - 82, 144, 164, 14, white);
    canvas.strokeRoundedRect(cx - 72, cy - 82, 144, 164, 14, 4, accent);
    canvas.fillRect(cx - 48, cy - 50, 96, 12, accent);
    canvas.fillRect(cx - 48, cy - 22, 74, 10, dark);
    canvas.fillRect(cx - 48, cy + 4, 92, 10, slate);
    canvas.fillRect(cx - 48, cy + 30, 62, 10, slate);
    return;
  }

  if (slug === 'json-to-csv') {
    canvas.drawText('{ }', cx - 86, cy - 38, 7, accent, 5);
    canvas.fillRect(cx - 8, cy - 52, 86, 104, white);
    canvas.strokeRoundedRect(cx - 8, cy - 52, 86, 104, 8, 3, dark);
    canvas.fillRect(cx - 8, cy - 18, 86, 3, dark);
    canvas.fillRect(cx - 8, cy + 16, 86, 3, dark);
    canvas.fillRect(cx + 34, cy - 52, 3, 104, dark);
    return;
  }

  if (slug === 'online-timer' || slug === 'online-stopwatch') {
    canvas.strokeRoundedRect(cx - 76, cy - 76, 152, 152, 76, 8, accent);
    canvas.fillRect(cx - 18, cy - 92, 36, 14, dark);
    canvas.fillCircle(cx, cy, 10, dark);
    canvas.drawLine(cx, cy, cx, cy - 48, 7, dark);
    canvas.drawLine(cx, cy, cx + 38, cy + 16, 6, accent);
    return;
  }

  if (slug === 'scientific-calculator') {
    canvas.fillRoundedRect(cx - 66, cy - 84, 132, 168, 16, dark);
    canvas.fillRoundedRect(cx - 48, cy - 66, 96, 34, 8, [209, 250, 229]);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const keyColor = row === 2 && col === 2 ? accent : white;
        canvas.fillRoundedRect(cx - 48 + col * 34, cy - 18 + row * 30, 26, 22, 5, keyColor);
      }
    }
    return;
  }

  // Fallback geometric mosaic emblem (handles ahadex-default & future tools cleanly)
  canvas.fillRoundedRect(cx - 72, cy - 72, 64, 64, 14, accent);
  canvas.fillRoundedRect(cx + 8, cy - 72, 64, 64, 14, dark);
  canvas.fillRoundedRect(cx - 72, cy + 8, 64, 64, 14, dark, 0.78);
  canvas.fillRoundedRect(cx + 8, cy + 8, 64, 64, 14, accent, 0.52);
}

function wrapOgTitleLines(title: string, maxCharsPerLine = 17): string[] {
  const clean = title
    .replace(/^Free\s+/i, '')
    .replace(/\s*[-–|].*$/, '')
    .replace(/[^A-Za-z0-9 &/+.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = (clean || 'AHADEX TOOL').split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word.slice(0, maxCharsPerLine);
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

export interface BrandedOgOptions {
  readonly title?: string;
  readonly category?: string;
  readonly tagline?: string;
}

/**
 * Generates a unique, human-readable 1200x630 RGB PNG Open Graph card for any tool or site route.
 */
export function createBrandedOgPng(
  seedName: string,
  width = 1200,
  height = 630,
  options: BrandedOgOptions = {},
): Buffer {
  const palette = getSlugPalette(seedName, options.category);
  const canvas = new PixelCanvas(width, height);

  // 1. Rich diagonal gradient canvas
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const t = Math.min(1, Math.max(0, (x / width) * 0.65 + (y / height) * 0.35));
      const r = Math.round(palette.bgStart[0] + (palette.bgEnd[0] - palette.bgStart[0]) * t);
      const g = Math.round(palette.bgStart[1] + (palette.bgEnd[1] - palette.bgStart[1]) * t);
      const b = Math.round(palette.bgStart[2] + (palette.bgEnd[2] - palette.bgStart[2]) * t);
      canvas.setPixel(x, y, [r, g, b]);
    }
  }

  // Subtle geometric dot matrix accent in outer border
  for (let y = 32; y < height; y += 36) {
    for (let x = 32; x < width; x += 36) {
      canvas.fillRect(x, y, 2, 2, [255, 255, 255], 0.14);
    }
  }

  // 2. Crisp elevated editorial card
  const cardX = 56;
  const cardY = 54;
  const cardW = width - 112;
  const cardH = height - 108;
  canvas.fillRoundedRect(cardX, cardY, cardW, cardH, 28, [255, 255, 255]);
  canvas.fillRoundedRect(cardX, cardY, cardW, 14, 14, palette.accent);

  // 3. Brand + Category Header
  const leftX = 112;
  canvas.fillRoundedRect(leftX, 110, 32, 32, 8, palette.accent);
  canvas.drawText('A', leftX + 8, 116, 3, [255, 255, 255], 2);
  canvas.drawText('AHADEX.ONLINE', leftX + 46, 115, 3, [15, 23, 42], 3);

  const badgeText = palette.categoryLabel.slice(0, 28);
  canvas.fillRoundedRect(leftX, 166, badgeText.length * 14 + 34, 34, 10, palette.accentSoft);
  canvas.drawText(badgeText, leftX + 16, 174, 2, palette.accent, 2);

  // 4. Primary Display Tool Title (2 lines max)
  const rawTitle =
    options.title ??
    (seedName === 'ahadex-default' ? 'AHADEX TOOLS' : seedName.replace(/-/g, ' ').toUpperCase());
  const titleLines = wrapOgTitleLines(rawTitle, 15);
  let titleY = 232;
  for (const line of titleLines) {
    canvas.drawText(line, leftX, titleY, 7, [15, 23, 42], 4);
    titleY += 68;
  }

  // 5. Subtitle & Canonical Route Footer
  const tagline = (options.tagline ?? '100% BROWSER · ZERO UPLOADS · FREE').slice(0, 42);
  canvas.drawText(tagline, leftX, Math.max(titleY + 14, 386), 2, [71, 85, 105], 2);

  const routeLabel =
    seedName === 'ahadex-default' ? 'AHADEX.ONLINE/' : `/${seedName.toUpperCase()}/`;
  canvas.fillRoundedRect(leftX, 464, routeLabel.length * 17 + 44, 48, 12, palette.accent);
  canvas.drawText(routeLabel, leftX + 20, 478, 3, [255, 255, 255], 2);

  // 6. Right-side Bespoke Emblem unique to this slug
  drawToolEmblem(canvas, seedName, width - 256, height / 2, palette);

  return canvas.toRgbPng();
}

/**
 * Creates a compliant 32x32 PNG-encoded ICO binary fallback when no brand PNG is present.
 */
export function createValidFaviconIco(): Buffer {
  const size = 32;
  const pixels = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const isBorder = x < 2 || x >= size - 2 || y < 2 || y >= size - 2;
      const isLetterA =
        y >= 8 &&
        y <= 24 &&
        Math.abs(x - 16) <= Math.floor((y - 6) / 3) + 1 &&
        !(y >= 17 && y <= 24 && Math.abs(x - 16) <= 2);

      if (isLetterA) {
        pixels[idx] = 255;
        pixels[idx + 1] = 255;
        pixels[idx + 2] = 255;
        pixels[idx + 3] = 255;
      } else {
        pixels[idx] = isBorder ? 30 : 37;
        pixels[idx + 1] = isBorder ? 64 : 99;
        pixels[idx + 2] = isBorder ? 175 : 235;
        pixels[idx + 3] = 255;
      }
    }
  }

  return buildMultiEntryIco([{ size, png: encodeRgbaPng(size, size, pixels) }]);
}

export interface AssetGenerationSummary {
  readonly generatedCount: number;
  readonly syncedPublicCount: number;
  readonly syncedDistCount: number;
  readonly generatedPaths: readonly string[];
}

export async function generateAndSyncAssets(
  options: {
    toolsRoot?: string;
    publicDir?: string;
    distDir?: string;
    forceOg?: boolean;
  } = {},
): Promise<AssetGenerationSummary> {
  const publicDir = options.publicDir ?? resolveFromRoot('public');
  const distDir = options.distDir ?? resolveFromRoot('dist');
  const hasDist = fileExists(distDir);
  const generatedPaths: string[] = [];
  const seenOgHashes = new Set<string>();

  let generatedCount = 0;
  let syncedPublicCount = 0;
  let syncedDistCount = 0;

  // 1. Sync multi-size PNG icons + compliant ICO from public/brand-logo.png without altering design.
  const publicBrandLogo = path.join(publicDir, 'brand-logo.png');
  const decodedBrand = fileExists(publicBrandLogo)
    ? decodeRgbaPng(fs.readFileSync(publicBrandLogo))
    : null;

  const faviconPublic = path.join(publicDir, 'favicon.ico');
  if (decodedBrand) {
    const iconTargets: readonly { name: string; size: number }[] = [
      { name: 'favicon-48x48.png', size: 48 },
      { name: 'apple-touch-icon.png', size: 180 },
      { name: 'icon-192.png', size: 192 },
      { name: 'icon-512.png', size: 512 },
    ];

    for (const target of iconTargets) {
      const targetPath = path.join(publicDir, target.name);
      if (!fileExists(targetPath) || !isExactCurrentPngSize(targetPath, target.size, target.size)) {
        const resized =
          decodedBrand.width === target.size && decodedBrand.height === target.size
            ? decodedBrand.pixels
            : resizeRgbaAreaAverage(
                decodedBrand.width,
                decodedBrand.height,
                decodedBrand.pixels,
                target.size,
                target.size,
              );
        fs.writeFileSync(targetPath, encodeRgbaPng(target.size, target.size, resized));
        generatedCount++;
        generatedPaths.push(path.relative(process.cwd(), targetPath));
      }
      if (hasDist) {
        const distTarget = path.join(distDir, target.name);
        fs.copyFileSync(targetPath, distTarget);
        syncedDistCount++;
      }
    }

    const png32 = encodeRgbaPng(
      32,
      32,
      resizeRgbaAreaAverage(decodedBrand.width, decodedBrand.height, decodedBrand.pixels, 32, 32),
    );
    const png48 = fs.readFileSync(path.join(publicDir, 'favicon-48x48.png'));
    const brandIco = buildMultiEntryIco([
      { size: 32, png: png32 },
      { size: 48, png: png48 },
    ]);
    const currentHash = fileExists(faviconPublic)
      ? createHash('sha256').update(fs.readFileSync(faviconPublic)).digest('hex')
      : '';
    const expectedHash = createHash('sha256').update(brandIco).digest('hex');
    if (currentHash !== expectedHash) {
      ensureDir(path.dirname(faviconPublic));
      fs.writeFileSync(faviconPublic, brandIco);
      generatedCount++;
      generatedPaths.push(path.relative(process.cwd(), faviconPublic));
    }
  } else {
    const needsFavicon =
      !fileExists(faviconPublic) ||
      !fs.readFileSync(faviconPublic).subarray(0, 4).equals(ICO_HEADER_PREFIX);
    if (needsFavicon) {
      ensureDir(path.dirname(faviconPublic));
      fs.writeFileSync(faviconPublic, createValidFaviconIco());
      generatedCount++;
      generatedPaths.push(path.relative(process.cwd(), faviconPublic));
    }
  }

  if (hasDist && fileExists(faviconPublic)) {
    fs.copyFileSync(faviconPublic, path.join(distDir, 'favicon.ico'));
    syncedDistCount++;
  }
  if (hasDist && fileExists(publicBrandLogo)) {
    fs.copyFileSync(publicBrandLogo, path.join(distDir, 'brand-logo.png'));
    syncedDistCount++;
  }

  // 2. Clean up deprecated duplicate public/icons directory if present.
  const deprecatedIconsDir = path.join(publicDir, 'icons');
  if (fs.existsSync(deprecatedIconsDir)) {
    fs.rmSync(deprecatedIconsDir, { recursive: true, force: true });
  }

  // 3. Default site OG banner -> public/og/default.png (must be unique 1200x630 PNG)
  const defaultOgPublic = path.join(publicDir, 'og', 'default.png');
  if (
    options.forceOg ||
    !fileExists(defaultOgPublic) ||
    !isExactCurrentOgPng(defaultOgPublic, 1200, 630)
  ) {
    ensureDir(path.dirname(defaultOgPublic));
    fs.writeFileSync(
      defaultOgPublic,
      createBrandedOgPng('ahadex-default', 1200, 630, {
        title: 'AHADEX TOOLS',
        category: 'SUITE',
        tagline: 'PRIVACY-FIRST ONLINE TOOLS · ZERO UPLOADS',
      }),
    );
    generatedCount++;
    generatedPaths.push(path.relative(process.cwd(), defaultOgPublic));
  }
  seenOgHashes.add(sha256File(defaultOgPublic));
  syncedPublicCount++;
  if (hasDist) {
    const defaultOgDist = path.join(distDir, 'og', 'default.png');
    ensureDir(path.dirname(defaultOgDist));
    fs.copyFileSync(defaultOgPublic, defaultOgDist);
    syncedDistCount++;
  }

  // 4. Per-tool 1200x630 OG banners (regenerate missing, wrong-sized, v1 lookalikes, or duplicate images)
  const tools = await discoverToolsFromFilesystem(options.toolsRoot);
  for (const tool of tools) {
    if (!tool.implemented) continue;

    const toolAssetsDir = path.join(tool.directory, 'assets');
    const sourceOg = path.join(toolAssetsDir, 'og-image.png');

    const exists = fileExists(sourceOg);
    const validCurrent = exists && isExactCurrentOgPng(sourceOg, 1200, 630);
    const currentHash = exists ? sha256File(sourceOg) : '';
    const duplicate = exists && seenOgHashes.has(currentHash);

    if (options.forceOg || !exists || !validCurrent || duplicate) {
      ensureDir(toolAssetsDir);
      const displayTitle = tool.locales?.en?.shortName ?? tool.metadata?.name ?? tool.title;
      fs.writeFileSync(
        sourceOg,
        createBrandedOgPng(tool.slug, 1200, 630, {
          title: displayTitle,
          category: tool.metadata?.category,
          tagline: '100% CLIENT-SIDE · NO SERVER UPLOAD · FREE',
        }),
      );
      generatedCount++;
      generatedPaths.push(path.relative(process.cwd(), sourceOg));
    }

    seenOgHashes.add(sha256File(sourceOg));

    const publicOg = path.join(publicDir, 'og', `${tool.slug}.png`);
    ensureDir(path.dirname(publicOg));
    fs.copyFileSync(sourceOg, publicOg);
    syncedPublicCount++;

    if (hasDist) {
      const distOg = path.join(distDir, 'og', `${tool.slug}.png`);
      ensureDir(path.dirname(distOg));
      fs.copyFileSync(sourceOg, distOg);
      syncedDistCount++;
    }

    // 5. Sync per-tool annotated guide WebP screenshots into public/guide/<slug>/ and dist/guide/<slug>/
    const srcGuideDir = path.join(toolAssetsDir, 'guide');
    if (fs.existsSync(srcGuideDir)) {
      const guideFiles = fs
        .readdirSync(srcGuideDir)
        .filter((f) => f.toLowerCase().endsWith('.webp'))
        .sort();
      for (const fileName of guideFiles) {
        const srcGuideFile = path.join(srcGuideDir, fileName);
        const publicGuideFile = path.join(publicDir, 'guide', tool.slug, fileName);
        ensureDir(path.dirname(publicGuideFile));
        fs.copyFileSync(srcGuideFile, publicGuideFile);
        syncedPublicCount++;

        if (hasDist) {
          const distGuideFile = path.join(distDir, 'guide', tool.slug, fileName);
          ensureDir(path.dirname(distGuideFile));
          fs.copyFileSync(srcGuideFile, distGuideFile);
          syncedDistCount++;
        }
      }
    }
  }

  return {
    generatedCount,
    syncedPublicCount,
    syncedDistCount,
    generatedPaths,
  };
}

function isExactCurrentPngSize(
  filePath: string,
  expectedWidth: number,
  expectedHeight: number,
): boolean {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return false;
  }
  return buf.readUInt32BE(16) === expectedWidth && buf.readUInt32BE(20) === expectedHeight;
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const forceOg = process.argv.includes('--force');
  const summary = await generateAndSyncAssets({ forceOg });
  console.log(
    `[PASS] assets:generate — generated=${summary.generatedCount}, public_synced=${summary.syncedPublicCount}, dist_synced=${summary.syncedDistCount}`,
  );
  for (const created of summary.generatedPaths) {
    console.log(`  + updated ${created}`);
  }
}
