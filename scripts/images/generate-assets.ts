/**
 * Automated Open Graph PNG & Favicon Asset Pipeline for AHADEX Tools.
 *
 * Uses pure Node built-ins (node:zlib + CRC32 + SHA-256) to synthesize:
 *   - Unique 1200x630 Open Graph PNG banners per tool (`src/tools/<slug>/assets/og-image.png`)
 *     and site default (`public/og/default.png`), regenerating any missing, mis-sized,
 *     or duplicate-binary OG image automatically.
 *   - A genuine 32x32 Windows `.ico` (PNG-inside-ICO container) for `public/favicon.ico`.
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
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // image type: ICO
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

function isExactPngSize(filePath: string, expectedWidth: number, expectedHeight: number): boolean {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return false;
  }
  return buf.readUInt32BE(16) === expectedWidth && buf.readUInt32BE(20) === expectedHeight;
}

/**
 * Generates a unique 1200x630 RGB PNG with an AHADEX architectural card and
 * deterministic per-slug stripe pattern so every tool has a visually and
 * cryptographically distinct OG image.
 */
export function createBrandedOgPng(seedName: string, width = 1200, height = 630): Buffer {
  const seed = hashSeed(seedName);
  const accentBlueR = 24 + (seed % 28);
  const accentBlueG = 72 + ((seed >> 4) % 44);
  const accentBlueB = 200 + ((seed >> 8) % 48);
  const badgeBarOffset = 460 + (seed % 220);

  const stride = 1 + width * 3;
  const raw = Buffer.alloc(stride * height);

  const cardLeft = 96;
  const cardRight = width - 96;
  const cardTop = 84;
  const cardBottom = height - 84;

  for (let y = 0; y < height; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0;

    for (let x = 0; x < width; x++) {
      const idx = rowStart + 1 + x * 3;
      let r = 248;
      let g = 250;
      let b = 252;

      if (x % 48 === 0 || y % 48 === 0) {
        r = 238;
        g = 242;
        b = 247;
      }

      if (x >= cardLeft && x <= cardRight && y >= cardTop && y <= cardBottom) {
        r = 255;
        g = 255;
        b = 255;

        if (y <= cardTop + 14) {
          r = accentBlueR;
          g = accentBlueG;
          b = accentBlueB;
        } else if (x === cardLeft || x === cardRight || y === cardBottom) {
          r = 226;
          g = 232;
          b = 240;
        } else if (x >= 160 && x <= 256 && y >= 156 && y <= 252) {
          r = accentBlueR;
          g = accentBlueG;
          b = accentBlueB;
        } else if (x >= 160 && x <= badgeBarOffset + 220 && y >= 292 && y <= 324) {
          r = 15;
          g = 23;
          b = 42;
        } else if (x >= 160 && x <= 620 && y >= 348 && y <= 368) {
          r = 71;
          g = 85;
          b = 105;
        } else if (x >= 160 && x <= 380 && y >= 430 && y <= 466) {
          r = accentBlueR;
          g = accentBlueG;
          b = accentBlueB;
        }
      }

      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = deflateSync(raw, { level: 6 });

  return Buffer.concat([
    PNG_SIGNATURE,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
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

  // 1. Sync brand logo + multi-size PNG icons + compliant ICO from paid brand logo without altering design.
  const originalBrandLogo = path.join(publicDir, 'assets', 'aistudio', 'hridoyvi_695400c0.png');
  const publicBrandLogo = path.join(publicDir, 'brand-logo.png');
  if (fileExists(originalBrandLogo) && !fileExists(publicBrandLogo)) {
    ensureDir(path.dirname(publicBrandLogo));
    fs.copyFileSync(originalBrandLogo, publicBrandLogo);
    generatedCount++;
    generatedPaths.push(path.relative(process.cwd(), publicBrandLogo));
  }

  const brandSource = fileExists(publicBrandLogo)
    ? publicBrandLogo
    : fileExists(originalBrandLogo)
      ? originalBrandLogo
      : null;
  const decodedBrand = brandSource ? decodeRgbaPng(fs.readFileSync(brandSource)) : null;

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
      if (!fileExists(targetPath) || !isExactPngSize(targetPath, target.size, target.size)) {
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
  if (!fileExists(defaultOgPublic) || !isExactPngSize(defaultOgPublic, 1200, 630)) {
    ensureDir(path.dirname(defaultOgPublic));
    fs.writeFileSync(defaultOgPublic, createBrandedOgPng('ahadex-default'));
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

  // 4. Per-tool 1200x630 OG banners (regenerate missing, wrong-sized, or duplicate images)
  const tools = await discoverToolsFromFilesystem(options.toolsRoot);
  for (const tool of tools) {
    if (!tool.implemented) continue;

    const toolAssetsDir = path.join(tool.directory, 'assets');
    const sourceOg = path.join(toolAssetsDir, 'og-image.png');

    const exists = fileExists(sourceOg);
    const validSize = exists && isExactPngSize(sourceOg, 1200, 630);
    const currentHash = exists ? sha256File(sourceOg) : '';
    const duplicate = exists && seenOgHashes.has(currentHash);

    if (!exists || !validSize || duplicate) {
      ensureDir(toolAssetsDir);
      fs.writeFileSync(sourceOg, createBrandedOgPng(tool.slug, 1200, 630));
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
  }

  return {
    generatedCount,
    syncedPublicCount,
    syncedDistCount,
    generatedPaths,
  };
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const summary = await generateAndSyncAssets();
  console.log(
    `[PASS] assets:generate — generated=${summary.generatedCount}, public_synced=${summary.syncedPublicCount}, dist_synced=${summary.syncedDistCount}`,
  );
  for (const created of summary.generatedPaths) {
    console.log(`  + updated ${created}`);
  }
}
