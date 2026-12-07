/**
 * WebP RIFF container inspector & lossless metadata stripper.
 * Inspects VP8X feature flags, EXIF, XMP, and ICCP chunks, then cleanly
 * strips metadata chunks while updating VP8X flags and the RIFF container length.
 */

import type { ExtractedMetadataTag, GpsSummary } from '../types';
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

export function inspectWebp(bytes: Uint8Array): WebpInspectionParts {
  const tags: ExtractedMetadataTag[] = [];
  const rawSegments: string[] = [];
  let width: number | undefined;
  let height: number | undefined;
  let hasGps = false;
  let hasExif = false;
  let hasXmp = false;
  let hasIccProfile = false;
  let gps: GpsSummary | null = null;

  let offset = 12; // Skip 'RIFF' + size(4) + 'WEBP'
  let chunkIdx = 0;

  while (offset + 8 <= bytes.length) {
    const fourcc = readFourCC(bytes, offset);
    const size = readU32LE(bytes, offset + 4);
    const payloadStart = offset + 8;
    const payloadEnd = Math.min(bytes.length, payloadStart + size);
    const payload = bytes.subarray(payloadStart, payloadEnd);
    chunkIdx++;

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

    const padded = size + (size & 1);
    offset = payloadStart + padded;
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
  const chunks: Uint8Array[] = [];
  const header = new Uint8Array(12);
  header.set(bytes.subarray(0, 12), 0); // RIFF....WEBP
  chunks.push(header);

  let offset = 12;
  let totalPayloadAfterRiff = 4; // 'WEBP'

  while (offset + 8 <= bytes.length) {
    const fourcc = readFourCC(bytes, offset);
    const size = readU32LE(bytes, offset + 4);
    const padded = size + (size & 1);
    const chunkEnd = Math.min(bytes.length, offset + 8 + padded);

    const dropChunk =
      fourcc === 'EXIF' || fourcc === 'XMP ' || (fourcc === 'ICCP' && !preserveColorProfile);

    if (!dropChunk) {
      const chunkCopy = new Uint8Array(chunkEnd - offset);
      chunkCopy.set(bytes.subarray(offset, chunkEnd), 0);

      if (fourcc === 'VP8X' && chunkCopy.length >= 12) {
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

    offset = offset + 8 + padded;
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
