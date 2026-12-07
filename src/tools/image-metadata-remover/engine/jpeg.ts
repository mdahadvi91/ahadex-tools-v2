/**
 * JPEG segment scanner & lossless metadata stripper.
 * Walks JPEG markers (FF E0..FF FE) up to SOS (FF DA) to extract EXIF, GPS,
 * XMP, IPTC, ICC Profile, and COM comments, then losslessly rebuilds the image
 * stream without re-encoding pixels (or keeping Adobe/ICC color data if requested).
 */

import type { ExtractedMetadataTag, GpsSummary } from '../types';
import { parseTiffExif } from './tiff-exif';
import { decodeSafeAscii, extractXmpTags } from './xmp';

export interface JpegInspectionParts {
  readonly width?: number;
  readonly height?: number;
  readonly orientation?: number;
  readonly hasGps: boolean;
  readonly hasExif: boolean;
  readonly hasXmp: boolean;
  readonly hasIptc: boolean;
  readonly hasIccProfile: boolean;
  readonly hasThumbnail: boolean;
  readonly hasComments: boolean;
  readonly gps: GpsSummary | null;
  readonly tags: ExtractedMetadataTag[];
  readonly rawSegments: string[];
}

function startsWithAscii(bytes: Uint8Array, prefix: string): boolean {
  if (bytes.length < prefix.length) return false;
  for (let i = 0; i < prefix.length; i++) {
    if (bytes[i] !== prefix.charCodeAt(i)) return false;
  }
  return true;
}

export function inspectJpeg(bytes: Uint8Array): JpegInspectionParts {
  const tags: ExtractedMetadataTag[] = [];
  const rawSegments: string[] = [];
  let width: number | undefined;
  let height: number | undefined;
  let orientation: number | undefined;
  let hasGps = false;
  let hasExif = false;
  let hasXmp = false;
  let hasIptc = false;
  let hasIccProfile = false;
  let hasThumbnail = false;
  let hasComments = false;
  let gps: GpsSummary | null = null;

  let offset = 2;
  let segIndex = 0;

  while (offset + 1 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset++;
      continue;
    }
    while (offset + 1 < bytes.length && bytes[offset + 1] === 0xff) {
      offset++;
    }
    if (offset + 1 >= bytes.length) break;

    const marker = bytes[offset + 1];
    if (marker === 0xd9 || marker === 0xda) {
      break;
    }
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      offset += 2;
      continue;
    }

    if (offset + 4 > bytes.length) break;
    const segLen = (bytes[offset + 2] << 8) | bytes[offset + 3];
    if (segLen < 2 || offset + 2 + segLen > bytes.length) break;

    const payload = bytes.subarray(offset + 4, offset + 2 + segLen);
    segIndex++;

    if (marker >= 0xc0 && marker <= 0xc3 && payload.length >= 5) {
      height = (payload[1] << 8) | payload[2];
      width = (payload[3] << 8) | payload[4];
    } else if (marker === 0xe1) {
      if (startsWithAscii(payload, 'Exif\0\0')) {
        hasExif = true;
        rawSegments.push(`APP1 Exif (${payload.length} B)`);
        const parsed = parseTiffExif(payload.subarray(6), `jpg-app1-${segIndex}`);
        tags.push(...parsed.tags);
        if (parsed.orientation !== undefined) orientation = parsed.orientation;
        if (parsed.hasThumbnail) hasThumbnail = true;
        if (parsed.gps) {
          hasGps = true;
          gps = parsed.gps;
        }
        if (parsed.tags.length === 0) {
          tags.push({
            id: `jpg-exif-raw-${segIndex}`,
            category: 'other',
            source: 'EXIF',
            key: 'EXIF Header Block',
            value: `${payload.length} bytes`,
            sensitive: true,
          });
        }
      } else if (startsWithAscii(payload, 'http://ns.adobe.com/xap/1.0/\0')) {
        hasXmp = true;
        rawSegments.push(`APP1 XMP (${payload.length} B)`);
        tags.push(...extractXmpTags(payload.subarray(29), `jpg-xmp-${segIndex}`));
      } else {
        rawSegments.push(`APP1 Extension (${payload.length} B)`);
        tags.push({
          id: `jpg-app1-other-${segIndex}`,
          category: 'other',
          source: 'EXIF',
          key: 'APP1 Extended Metadata',
          value: `${payload.length} bytes`,
          sensitive: true,
        });
      }
    } else if (marker === 0xe2 && startsWithAscii(payload, 'ICC_PROFILE\0')) {
      if (!hasIccProfile) {
        hasIccProfile = true;
        rawSegments.push(`APP2 ICC Profile (${payload.length} B)`);
        const iccDesc = decodeSafeAscii(payload.subarray(14, Math.min(payload.length, 96)), 64);
        tags.push({
          id: `jpg-icc-${segIndex}`,
          category: 'color-profile',
          source: 'ICC',
          key: 'ICC Color Profile',
          value: iccDesc ? `${iccDesc} (${payload.length} B)` : `${payload.length} bytes`,
          sensitive: false,
        });
      }
    } else if (marker === 0xed) {
      hasIptc = true;
      rawSegments.push(`APP13 IPTC/Photoshop (${payload.length} B)`);
      tags.push({
        id: `jpg-app13-${segIndex}`,
        category: 'xmp-iptc',
        source: 'IPTC',
        key: 'IPTC / Photoshop 8BIM Data',
        value: `${payload.length} bytes`,
        sensitive: true,
      });
    } else if (marker === 0xfe) {
      hasComments = true;
      rawSegments.push(`COM Comment (${payload.length} B)`);
      const text = decodeSafeAscii(payload, 140) || `${payload.length} bytes`;
      tags.push({
        id: `jpg-com-${segIndex}`,
        category: 'comment',
        source: 'Comment',
        key: 'JPEG Comment (COM)',
        value: text,
        sensitive: true,
      });
    } else if (marker >= 0xe3 && marker <= 0xef) {
      // Preserve notice of non-Adobe APPn segments
      if (!(marker === 0xee && startsWithAscii(payload, 'Adobe'))) {
        rawSegments.push(`APP${marker - 0xe0} (${payload.length} B)`);
        tags.push({
          id: `jpg-app${marker - 0xe0}-${segIndex}`,
          category: 'software',
          source: 'EXIF',
          key: `APP${marker - 0xe0} Application Block`,
          value: decodeSafeAscii(payload, 48) || `${payload.length} bytes`,
          sensitive: true,
        });
      }
    }

    offset += 2 + segLen;
  }

  return {
    width,
    height,
    orientation,
    hasGps,
    hasExif,
    hasXmp,
    hasIptc,
    hasIccProfile,
    hasThumbnail,
    hasComments,
    gps,
    tags,
    rawSegments,
  };
}

/**
 * Losslessly strips EXIF, GPS, XMP, IPTC, thumbnails, comments, and unwanted APPn markers
 * while copying DQT/DHT/SOF/SOS..EOI scan bytes verbatim (zero quality loss).
 */
export function stripJpegLossless(bytes: Uint8Array, preserveColorProfile: boolean): Uint8Array {
  const chunks: Uint8Array[] = [bytes.subarray(0, 2)]; // SOI FF D8
  let offset = 2;

  while (offset + 1 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      // Unexpected padding before SOS; keep remaining bytes safely
      chunks.push(bytes.subarray(offset));
      return concatChunks(chunks);
    }

    let ffEnd = offset;
    while (ffEnd + 1 < bytes.length && bytes[ffEnd + 1] === 0xff) {
      ffEnd++;
    }
    if (ffEnd + 1 >= bytes.length) break;

    const marker = bytes[ffEnd + 1];

    if (marker === 0xda) {
      // SOS (Start of Scan): append everything from SOS to EOI intact
      chunks.push(bytes.subarray(ffEnd));
      return concatChunks(chunks);
    }
    if (marker === 0xd9) {
      chunks.push(bytes.subarray(ffEnd, ffEnd + 2));
      return concatChunks(chunks);
    }
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      chunks.push(bytes.subarray(ffEnd, ffEnd + 2));
      offset = ffEnd + 2;
      continue;
    }

    if (ffEnd + 4 > bytes.length) break;
    const segLen = (bytes[ffEnd + 2] << 8) | bytes[ffEnd + 3];
    const segEnd = ffEnd + 2 + segLen;
    if (segLen < 2 || segEnd > bytes.length) break;

    const payload = bytes.subarray(ffEnd + 4, segEnd);

    const isApp0Jfif = marker === 0xe0;
    const isApp2Icc = marker === 0xe2 && startsWithAscii(payload, 'ICC_PROFILE\0');
    const isApp14Adobe = marker === 0xee && startsWithAscii(payload, 'Adobe');
    const isAppOrComment = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;

    const shouldKeep =
      !isAppOrComment || isApp0Jfif || (isApp2Icc && preserveColorProfile) || isApp14Adobe;

    if (shouldKeep) {
      chunks.push(bytes.subarray(ffEnd, segEnd));
    }

    offset = segEnd;
  }

  return concatChunks(chunks);
}

function concatChunks(chunks: readonly Uint8Array[]): Uint8Array {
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
