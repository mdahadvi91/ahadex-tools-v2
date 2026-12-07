/**
 * PNG chunk inspector & lossless chunk stripper with strict IEEE CRC-32 validation.
 * Walks PNG chunks, verifies chunk CRCs, inspects eXIf (TIFF/GPS), tEXt, zTXt, iTXt,
 * tIME, and iCCP chunks, and cleanly rebuilds the PNG container without re-encoding IDAT pixels.
 */

import { MetadataEngineError, type ExtractedMetadataTag, type GpsSummary } from '../types';
import { parseTiffExif } from './tiff-exif';
import { extractXmpTags } from './xmp';

export interface PngInspectionParts {
  readonly width?: number;
  readonly height?: number;
  readonly hasGps: boolean;
  readonly hasExif: boolean;
  readonly hasXmp: boolean;
  readonly hasIptc: boolean;
  readonly hasIccProfile: boolean;
  readonly hasComments: boolean;
  readonly crcVerified: boolean;
  readonly gps: GpsSummary | null;
  readonly tags: ExtractedMetadataTag[];
  readonly rawSegments: string[];
}

const PNG_CRC_TABLE = (() => {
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

export function computePngCrc32(typeAndData: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < typeAndData.length; i++) {
    c = PNG_CRC_TABLE[(c ^ typeAndData[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function readU32BE(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset] << 24) |
      (bytes[offset + 1] << 16) |
      (bytes[offset + 2] << 8) |
      bytes[offset + 3]) >>>
    0
  );
}

function readChunkType(bytes: Uint8Array, offset: number): string {
  return String.fromCharCode(
    bytes[offset],
    bytes[offset + 1],
    bytes[offset + 2],
    bytes[offset + 3],
  );
}

export function inspectPng(bytes: Uint8Array): PngInspectionParts {
  const tags: ExtractedMetadataTag[] = [];
  const rawSegments: string[] = [];
  let width: number | undefined;
  let height: number | undefined;
  let hasGps = false;
  let hasExif = false;
  let hasXmp = false;
  const hasIptc = false;
  let hasIccProfile = false;
  let hasComments = false;
  let gps: GpsSummary | null = null;
  let seenIhdr = false;
  let seenIend = false;

  const decoder = new TextDecoder('utf-8', { fatal: false });
  let offset = 8;
  let chunkIndex = 0;

  while (offset + 12 <= bytes.length) {
    const length = readU32BE(bytes, offset);
    const type = readChunkType(bytes, offset + 4);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    if (length > 0x7fffffff || dataEnd + 4 > bytes.length) {
      throw new MetadataEngineError('CORRUPT_HEADER', `Truncated PNG chunk "${type}" header.`);
    }

    const expectedCrc = readU32BE(bytes, dataEnd);
    const computedCrc = computePngCrc32(bytes.subarray(offset + 4, dataEnd));
    if (expectedCrc !== computedCrc) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        `PNG chunk "${type}" failed CRC-32 validation (expected 0x${computedCrc.toString(16)}, got 0x${expectedCrc.toString(16)}).`,
      );
    }

    const payload = bytes.subarray(dataStart, dataEnd);
    chunkIndex++;

    if (type === 'IHDR' && length >= 8) {
      seenIhdr = true;
      width = readU32BE(payload, 0);
      height = readU32BE(payload, 4);
    } else if (type === 'eXIf') {
      hasExif = true;
      rawSegments.push(`eXIf (${length} B)`);
      const parsed = parseTiffExif(payload, `png-exif-${chunkIndex}`);
      tags.push(...parsed.tags);
      if (parsed.gps) {
        hasGps = true;
        gps = parsed.gps;
      }
      if (parsed.tags.length === 0) {
        tags.push({
          id: `png-exif-raw-${chunkIndex}`,
          category: 'other',
          source: 'EXIF',
          key: 'PNG eXIf Block',
          value: `${length} bytes`,
          sensitive: true,
        });
      }
    } else if (type === 'tEXt') {
      hasComments = true;
      rawSegments.push(`tEXt (${length} B)`);
      const nullIdx = payload.indexOf(0);
      const keyword = nullIdx >= 0 ? decoder.decode(payload.subarray(0, nullIdx)).trim() : 'Text';
      const val =
        nullIdx >= 0
          ? decoder
              .decode(payload.subarray(nullIdx + 1, Math.min(payload.length, nullIdx + 181)))
              .trim()
          : '';
      tags.push({
        id: `png-text-${chunkIndex}`,
        category: /software|author|creator|copyright/i.test(keyword) ? 'software' : 'comment',
        source: 'PNG-Chunk',
        key: `tEXt: ${keyword || 'Note'}`,
        value: val || `${length} bytes`,
        sensitive: true,
      });
    } else if (type === 'iTXt') {
      rawSegments.push(`iTXt (${length} B)`);
      const nullIdx = payload.indexOf(0);
      const keyword = nullIdx >= 0 ? decoder.decode(payload.subarray(0, nullIdx)).trim() : 'iTXt';
      if (keyword.includes('com.adobe.xmp')) {
        hasXmp = true;
        tags.push(...extractXmpTags(payload.subarray(nullIdx + 1), `png-xmp-${chunkIndex}`));
      } else {
        hasComments = true;
        const preview = decoder
          .decode(
            payload.subarray(Math.max(0, nullIdx + 5), Math.min(payload.length, nullIdx + 185)),
          )
          .replace(/\0/g, ' ')
          .trim();
        tags.push({
          id: `png-itxt-${chunkIndex}`,
          category: 'comment',
          source: 'PNG-Chunk',
          key: `iTXt: ${keyword || 'Text'}`,
          value: preview || `${length} bytes`,
          sensitive: true,
        });
      }
    } else if (type === 'zTXt') {
      hasComments = true;
      rawSegments.push(`zTXt (${length} B)`);
      const nullIdx = payload.indexOf(0);
      const keyword =
        nullIdx >= 0 ? decoder.decode(payload.subarray(0, nullIdx)).trim() : 'Compressed Text';
      tags.push({
        id: `png-ztxt-${chunkIndex}`,
        category: 'comment',
        source: 'PNG-Chunk',
        key: `zTXt: ${keyword}`,
        value: `${length} compressed bytes`,
        sensitive: true,
      });
    } else if (type === 'tIME' && length === 7) {
      rawSegments.push('tIME (7 B)');
      const year = (payload[0] << 8) | payload[1];
      const month = String(payload[2]).padStart(2, '0');
      const day = String(payload[3]).padStart(2, '0');
      const hour = String(payload[4]).padStart(2, '0');
      const min = String(payload[5]).padStart(2, '0');
      const sec = String(payload[6]).padStart(2, '0');
      tags.push({
        id: `png-time-${chunkIndex}`,
        category: 'datetime',
        source: 'PNG-Chunk',
        key: 'PNG Modification Timestamp (tIME)',
        value: `${year}-${month}-${day} ${hour}:${min}:${sec} UTC`,
        sensitive: true,
      });
    } else if (type === 'iCCP') {
      hasIccProfile = true;
      rawSegments.push(`iCCP (${length} B)`);
      const nullIdx = payload.indexOf(0);
      const profileName =
        nullIdx > 0 ? decoder.decode(payload.subarray(0, nullIdx)).trim() : 'ICC Profile';
      tags.push({
        id: `png-iccp-${chunkIndex}`,
        category: 'color-profile',
        source: 'ICC',
        key: 'PNG Color Profile (iCCP)',
        value: `${profileName} (${length} B)`,
        sensitive: false,
      });
    }

    if (type === 'IEND') {
      seenIend = true;
      break;
    }
    offset = dataEnd + 4;
  }

  if (!seenIhdr || !seenIend) {
    throw new MetadataEngineError('CORRUPT_HEADER', 'PNG missing required IHDR or IEND chunk.');
  }

  return {
    width,
    height,
    hasGps,
    hasExif,
    hasXmp,
    hasIptc,
    hasIccProfile,
    hasComments,
    crcVerified: true,
    gps,
    tags,
    rawSegments,
  };
}

/**
 * Losslessly removes eXIf, tEXt, zTXt, iTXt, tIME, and private ancillary metadata chunks.
 * Optionally retains iCCP / sRGB / gAMA / cHRM color chunks when preserveColorProfile is true.
 * Rejects PNG inputs with corrupted CRC checksums before writing cleaned bytes.
 */
export function stripPngLossless(bytes: Uint8Array, preserveColorProfile: boolean): Uint8Array {
  const chunks: Uint8Array[] = [bytes.subarray(0, 8)]; // 8-byte PNG signature
  let offset = 8;

  const METADATA_CHUNKS = new Set(['eXIf', 'tEXt', 'zTXt', 'iTXt', 'tIME', 'oFFs', 'pCAL', 'sCAL']);
  const COLOR_CHUNKS = new Set(['iCCP', 'sRGB', 'gAMA', 'cHRM']);

  while (offset + 12 <= bytes.length) {
    const length = readU32BE(bytes, offset);
    const type = readChunkType(bytes, offset + 4);
    const dataEnd = offset + 8 + length;
    const chunkEnd = dataEnd + 4;
    if (length > 0x7fffffff || chunkEnd > bytes.length) {
      throw new MetadataEngineError('CORRUPT_HEADER', `Truncated PNG chunk "${type}".`);
    }

    const expectedCrc = readU32BE(bytes, dataEnd);
    const computedCrc = computePngCrc32(bytes.subarray(offset + 4, dataEnd));
    if (expectedCrc !== computedCrc) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        `PNG chunk "${type}" failed CRC-32 integrity check.`,
      );
    }

    const isStrippedColor = COLOR_CHUNKS.has(type) && !preserveColorProfile;
    const shouldDrop = METADATA_CHUNKS.has(type) || isStrippedColor;

    if (!shouldDrop) {
      chunks.push(bytes.subarray(offset, chunkEnd));
    }

    offset = chunkEnd;
    if (type === 'IEND') break;
  }

  let total = 0;
  for (const c of chunks) total += c.length;
  const out = new Uint8Array(total);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}
