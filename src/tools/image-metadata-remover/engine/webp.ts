/**
 * WebP RIFF container inspector & lossless metadata stripper.
 * Inspects VP8X feature flags, EXIF, XMP, and ICCP chunks, then cleanly
 * strips metadata chunks while updating VP8X flags and the RIFF container length.
 */

import { MetadataEngineError, type ExtractedMetadataTag, type GpsSummary } from '../types';
import { parseTiffExif } from './tiff-exif';
import { extractXmpTags } from './xmp';

export interface WebpInspectionParts {
  readonly width?: number;
  readonly height?: number;
  readonly hasGps: boolean;
  readonly hasExif: boolean;
  readonly hasXmp: boolean;
  readonly hasIccProfile: boolean;
  readonly gps: GpsSummary | null;
  readonly tags: ExtractedMetadataTag[];
  readonly rawSegments: string[];
}

interface ParsedWebpChunk {
  readonly fourcc: string;
  readonly offset: number;
  readonly size: number;
  readonly chunkEnd: number;
  readonly payload: Uint8Array;
}

function readU32LE(bytes: Uint8Array, offset: number): number {
  return (
    (bytes[offset] |
      (bytes[offset + 1] << 8) |
      (bytes[offset + 2] << 16) |
      (bytes[offset + 3] << 24)) >>>
    0
  );
}

function writeU32LE(bytes: Uint8Array, offset: number, val: number): void {
  bytes[offset] = val & 0xff;
  bytes[offset + 1] = (val >>> 8) & 0xff;
  bytes[offset + 2] = (val >>> 16) & 0xff;
  bytes[offset + 3] = (val >>> 24) & 0xff;
}

function readFourCC(bytes: Uint8Array, offset: number): string {
  return String.fromCharCode(
    bytes[offset],
    bytes[offset + 1],
    bytes[offset + 2],
    bytes[offset + 3],
  );
}

function hasExifPrefix(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 6 &&
    bytes[0] === 0x45 &&
    bytes[1] === 0x78 &&
    bytes[2] === 0x69 &&
    bytes[3] === 0x66 &&
    bytes[4] === 0x00 &&
    bytes[5] === 0x00
  );
}

function parseWebpChunks(bytes: Uint8Array): ParsedWebpChunk[] {
  if (bytes.length < 12) {
    throw new MetadataEngineError('CORRUPT_HEADER', 'Truncated WebP RIFF container header.');
  }

  if (readFourCC(bytes, 0) !== 'RIFF' || readFourCC(bytes, 8) !== 'WEBP') {
    throw new MetadataEngineError('CORRUPT_HEADER', 'Invalid WebP RIFF/WEBP container signature.');
  }

  const riffSize = readU32LE(bytes, 4);
  const riffEnd = 8 + riffSize;
  if (riffSize < 4 || riffEnd > bytes.length || riffEnd !== bytes.length) {
    throw new MetadataEngineError(
      'CORRUPT_HEADER',
      `Malformed WebP RIFF size (${riffSize} bytes declared for ${bytes.length}-byte file).`,
    );
  }

  const chunks: ParsedWebpChunk[] = [];
  let offset = 12;
  let hasImagePayloadChunk = false;

  while (offset < riffEnd) {
    if (offset + 8 > riffEnd) {
      throw new MetadataEngineError('CORRUPT_HEADER', 'Truncated WebP chunk header.');
    }

    const fourcc = readFourCC(bytes, offset);
    const size = readU32LE(bytes, offset + 4);
    const payloadStart = offset + 8;
    const payloadEnd = payloadStart + size;
    const padded = size + (size & 1);
    const chunkEnd = payloadStart + padded;

    if (payloadEnd > bytes.length || chunkEnd > riffEnd) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        `Truncated or out-of-bounds WebP "${fourcc}" chunk (declared ${size} bytes).`,
      );
    }

    const payload = bytes.subarray(payloadStart, payloadEnd);
    if (fourcc === 'VP8X' && payload.length < 10) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        `Invalid WebP VP8X chunk length (${payload.length} bytes; expected at least 10).`,
      );
    }
    if (fourcc === 'VP8 ' || fourcc === 'VP8L' || fourcc === 'ANMF') {
      hasImagePayloadChunk = true;
    }

    chunks.push({ fourcc, offset, size, chunkEnd, payload });
    offset = chunkEnd;
  }

  if (!hasImagePayloadChunk) {
    throw new MetadataEngineError(
      'CORRUPT_HEADER',
      'WebP container is missing required image bitstream chunks (VP8, VP8L, or ANMF).',
    );
  }

  return chunks;
}

export function inspectWebp(bytes: Uint8Array): WebpInspectionParts {
  const chunks = parseWebpChunks(bytes);
  const tags: ExtractedMetadataTag[] = [];
  const rawSegments: string[] = [];
  let width: number | undefined;
  let height: number | undefined;
  let hasGps = false;
  let hasExif = false;
  let hasXmp = false;
  let hasIccProfile = false;
  let gps: GpsSummary | null = null;

  for (let i = 0; i < chunks.length; i++) {
    const { fourcc, size, payload } = chunks[i];
    const chunkIdx = i + 1;

    if (fourcc === 'VP8X' && payload.length >= 10) {
      width = 1 + (payload[4] | (payload[5] << 8) | (payload[6] << 16));
      height = 1 + (payload[7] | (payload[8] << 8) | (payload[9] << 16));
    } else if (fourcc === 'VP8 ' && payload.length >= 10 && width === undefined) {
      if (payload[3] === 0x9d && payload[4] === 0x01 && payload[5] === 0x2a) {
        width = (payload[6] | (payload[7] << 8)) & 0x3fff;
        height = (payload[8] | (payload[9] << 8)) & 0x3fff;
      }
    } else if (fourcc === 'VP8L' && payload.length >= 5 && width === undefined) {
      if (payload[0] === 0x2f) {
        const b1 = payload[1];
        const b2 = payload[2];
        const b3 = payload[3];
        const b4 = payload[4];
        width = 1 + (((b2 & 0x3f) << 8) | b1);
        height = 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6));
      }
    } else if (fourcc === 'EXIF') {
      hasExif = true;
      rawSegments.push(`EXIF (${size} B)`);
      const tiffSlice = hasExifPrefix(payload) ? payload.subarray(6) : payload;
      const parsed = parseTiffExif(tiffSlice, `webp-exif-${chunkIdx}`);
      tags.push(...parsed.tags);
      if (parsed.gps) {
        hasGps = true;
        gps = parsed.gps;
      }
      if (parsed.tags.length === 0) {
        tags.push({
          id: `webp-exif-raw-${chunkIdx}`,
          category: 'other',
          source: 'EXIF',
          key: 'WebP EXIF Chunk',
          value: `${size} bytes`,
          sensitive: true,
        });
      }
    } else if (fourcc === 'XMP ') {
      hasXmp = true;
      rawSegments.push(`XMP (${size} B)`);
      tags.push(...extractXmpTags(payload, `webp-xmp-${chunkIdx}`));
    } else if (fourcc === 'ICCP') {
      hasIccProfile = true;
      rawSegments.push(`ICCP (${size} B)`);
      tags.push({
        id: `webp-icc-${chunkIdx}`,
        category: 'color-profile',
        source: 'ICC',
        key: 'WebP Color Profile (ICCP)',
        value: `${size} bytes`,
        sensitive: false,
      });
    }
  }

  return {
    width,
    height,
    hasGps,
    hasExif,
    hasXmp,
    hasIccProfile,
    gps,
    tags,
    rawSegments,
  };
}

/**
 * Losslessly removes EXIF, XMP, and optionally ICCP chunks from WebP RIFF containers,
 * clearing the corresponding VP8X capability bits and updating RIFF payload size.
 */
export function stripWebpLossless(bytes: Uint8Array, preserveColorProfile: boolean): Uint8Array {
  const validatedChunks = parseWebpChunks(bytes);
  const chunks: Uint8Array[] = [];
  const header = new Uint8Array(12);
  header.set(bytes.subarray(0, 12), 0); // RIFF....WEBP
  chunks.push(header);

  let totalPayloadAfterRiff = 4; // 'WEBP'

  for (const chunk of validatedChunks) {
    const dropChunk =
      chunk.fourcc === 'EXIF' ||
      chunk.fourcc === 'XMP ' ||
      (chunk.fourcc === 'ICCP' && !preserveColorProfile);

    if (!dropChunk) {
      const chunkCopy = new Uint8Array(chunk.chunkEnd - chunk.offset);
      chunkCopy.set(bytes.subarray(chunk.offset, chunk.chunkEnd), 0);

      if (chunk.fourcc === 'VP8X' && chunkCopy.length >= 12) {
        // Bit 0x20 = ICC, Bit 0x08 = EXIF, Bit 0x04 = XMP
        let flags = chunkCopy[8];
        flags &= ~(0x08 | 0x04);
        if (!preserveColorProfile) {
          flags &= ~0x20;
        }
        chunkCopy[8] = flags;
      }

      chunks.push(chunkCopy);
      totalPayloadAfterRiff += chunkCopy.length;
    }
  }

  const out = new Uint8Array(8 + totalPayloadAfterRiff);
  let pos = 0;
  for (const part of chunks) {
    out.set(part, pos);
    pos += part.length;
  }
  writeU32LE(out, 4, totalPayloadAfterRiff);
  return out;
}
