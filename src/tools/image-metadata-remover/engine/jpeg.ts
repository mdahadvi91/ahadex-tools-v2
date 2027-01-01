/**
 * JPEG segment scanner & lossless metadata stripper.
 * Walks JPEG markers (FF E0..FF FE) up to SOS (FF DA) to extract EXIF, GPS,
 * XMP, IPTC, ICC Profile, and COM comments, then losslessly rebuilds the image
 * stream without re-encoding pixels (or keeping Adobe/ICC color data if requested).
 * Rejects truncated/malformed JPEG segments and missing SOS/EOI terminators.
 */

import { MetadataEngineError, type ExtractedMetadataTag, type GpsSummary } from '../types';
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

function assertValidJpegSoi(bytes: Uint8Array): void {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new MetadataEngineError(
      'CORRUPT_HEADER',
      'JPEG file is truncated or missing a valid SOI marker (FF D8).',
    );
  }
}

/**
 * Validates that a JPEG scan starting at `sosOffset` (pointing at FF DA) has a
 * complete SOS header and terminates at a real EOI marker (FF D9), skipping
 * entropy-stuffed FF 00 bytes, restart markers (FF D0..D7), and additional
 * progressive SOS scan headers.
 */
function assertCompleteSosToEoi(bytes: Uint8Array, sosOffset: number): void {
  if (sosOffset + 4 > bytes.length) {
    throw new MetadataEngineError('CORRUPT_HEADER', 'JPEG SOS segment header is truncated.');
  }
  const sosLen = (bytes[sosOffset + 2] << 8) | bytes[sosOffset + 3];
  const sosEnd = sosOffset + 2 + sosLen;
  if (sosLen < 6 || sosEnd > bytes.length) {
    throw new MetadataEngineError(
      'CORRUPT_HEADER',
      'JPEG SOS segment length is invalid or truncated.',
    );
  }

  let i = sosEnd;
  while (i < bytes.length) {
    const ffIdx = bytes.indexOf(0xff, i);
    if (ffIdx === -1) break;
    i = ffIdx;
    // Consume fill bytes (0xFF)
    while (i + 1 < bytes.length && bytes[i + 1] === 0xff) {
      i++;
    }
    if (i + 1 >= bytes.length) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        'JPEG scan stream ended on an incomplete marker.',
      );
    }

    const marker = bytes[i + 1];
    if (marker === 0x00 || (marker >= 0xd0 && marker <= 0xd7)) {
      // Entropy-stuffed 0xFF byte or restart marker inside scan data.
      i += 2;
      continue;
    }
    if (marker === 0xd9) {
      return; // Found genuine EOI marker.
    }
    if (marker === 0xda) {
      // Additional progressive scan header.
      if (i + 4 > bytes.length) {
        throw new MetadataEngineError(
          'CORRUPT_HEADER',
          'Progressive JPEG SOS header is truncated.',
        );
      }
      const nextSosLen = (bytes[i + 2] << 8) | bytes[i + 3];
      const nextSosEnd = i + 2 + nextSosLen;
      if (nextSosLen < 6 || nextSosEnd > bytes.length) {
        throw new MetadataEngineError(
          'CORRUPT_HEADER',
          'Progressive JPEG SOS segment length is invalid or truncated.',
        );
      }
      i = nextSosEnd;
      continue;
    }

    // Any other standalone/variable marker encountered in entropy stream (e.g. DNL/DHT/DQT in progressive)
    if (marker === 0x01 || marker === 0xd8) {
      i += 2;
      continue;
    }
    if (i + 4 > bytes.length) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        'JPEG segment inside scan stream is truncated.',
      );
    }
    const segLen = (bytes[i + 2] << 8) | bytes[i + 3];
    const segEnd = i + 2 + segLen;
    if (segLen < 2 || segEnd > bytes.length) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        'JPEG segment length inside scan stream is invalid or truncated.',
      );
    }
    i = segEnd;
  }

  throw new MetadataEngineError(
    'CORRUPT_HEADER',
    'JPEG scan stream is truncated and missing an EOI marker (FF D9).',
  );
}

export interface JpegValidationOptions {
  /** Internal fast path when the exact buffer or scan slice was already validated. */
  readonly skipScanValidation?: boolean;
}

export function inspectJpeg(
  bytes: Uint8Array,
  options: JpegValidationOptions = {},
): JpegInspectionParts {
  assertValidJpegSoi(bytes);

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
  let foundTerminator = false;

  let offset = 2;
  let segIndex = 0;

  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        'JPEG file contains unexpected non-marker bytes before SOS.',
      );
    }
    while (offset + 1 < bytes.length && bytes[offset + 1] === 0xff) {
      offset++;
    }
    if (offset + 1 >= bytes.length) {
      throw new MetadataEngineError('CORRUPT_HEADER', 'JPEG marker header is truncated.');
    }

    const marker = bytes[offset + 1];
    if (marker === 0xd9) {
      foundTerminator = true;
      break;
    }
    if (marker === 0xda) {
      if (!options.skipScanValidation) {
        assertCompleteSosToEoi(bytes, offset);
      }
      foundTerminator = true;
      break;
    }
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      offset += 2;
      continue;
    }

    if (offset + 4 > bytes.length) {
      throw new MetadataEngineError('CORRUPT_HEADER', 'JPEG segment length field is truncated.');
    }
    const segLen = (bytes[offset + 2] << 8) | bytes[offset + 3];
    const segEnd = offset + 2 + segLen;
    if (segLen < 2 || segEnd > bytes.length) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        'JPEG segment length is invalid or extends past end of file.',
      );
    }

    const payload = bytes.subarray(offset + 4, segEnd);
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

    offset = segEnd;
  }

  if (!foundTerminator) {
    throw new MetadataEngineError(
      'CORRUPT_HEADER',
      'JPEG file ended unexpectedly before SOS/EOI marker.',
    );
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
 * Throws MetadataEngineError('CORRUPT_HEADER') if the JPEG is malformed or incomplete.
 */
export function stripJpegLossless(
  bytes: Uint8Array,
  preserveColorProfile: boolean,
  options: JpegValidationOptions = {},
): Uint8Array {
  assertValidJpegSoi(bytes);

  const chunks: Uint8Array[] = [bytes.subarray(0, 2)]; // SOI FF D8
  let totalBytes = 2;
  let offset = 2;

  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        'JPEG file contains unexpected non-marker bytes before SOS.',
      );
    }

    let ffEnd = offset;
    while (ffEnd + 1 < bytes.length && bytes[ffEnd + 1] === 0xff) {
      ffEnd++;
    }
    if (ffEnd + 1 >= bytes.length) {
      throw new MetadataEngineError('CORRUPT_HEADER', 'JPEG marker header is truncated.');
    }

    const marker = bytes[ffEnd + 1];

    if (marker === 0xda) {
      if (!options.skipScanValidation) {
        assertCompleteSosToEoi(bytes, ffEnd);
      }
      // SOS (Start of Scan): append everything from SOS to EOI intact
      const scanSlice = bytes.subarray(ffEnd);
      chunks.push(scanSlice);
      totalBytes += scanSlice.length;
      return concatChunks(chunks, totalBytes);
    }
    if (marker === 0xd9) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        'JPEG file contains no image scan data (missing SOS marker).',
      );
    }
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      chunks.push(bytes.subarray(ffEnd, ffEnd + 2));
      totalBytes += 2;
      offset = ffEnd + 2;
      continue;
    }

    if (ffEnd + 4 > bytes.length) {
      throw new MetadataEngineError('CORRUPT_HEADER', 'JPEG segment length field is truncated.');
    }
    const segLen = (bytes[ffEnd + 2] << 8) | bytes[ffEnd + 3];
    const segEnd = ffEnd + 2 + segLen;
    if (segLen < 2 || segEnd > bytes.length) {
      throw new MetadataEngineError(
        'CORRUPT_HEADER',
        'JPEG segment length is invalid or extends past end of file.',
      );
    }

    const payload = bytes.subarray(ffEnd + 4, segEnd);

    const isApp0Jfif = marker === 0xe0;
    const isApp2Icc = marker === 0xe2 && startsWithAscii(payload, 'ICC_PROFILE\0');
    const isApp14Adobe = marker === 0xee && startsWithAscii(payload, 'Adobe');
    const isAppOrComment = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;

    const shouldKeep =
      !isAppOrComment || isApp0Jfif || (isApp2Icc && preserveColorProfile) || isApp14Adobe;

    if (shouldKeep) {
      const segSlice = bytes.subarray(ffEnd, segEnd);
      chunks.push(segSlice);
      totalBytes += segSlice.length;
    }

    offset = segEnd;
  }

  throw new MetadataEngineError(
    'CORRUPT_HEADER',
    'JPEG file ended unexpectedly before SOS/EOI marker.',
  );
}

function concatChunks(chunks: readonly Uint8Array[], totalBytes: number): Uint8Array {
  const out = new Uint8Array(totalBytes);
  let pos = 0;
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    out.set(chunk, pos);
    pos += chunk.length;
  }
  return out;
}
