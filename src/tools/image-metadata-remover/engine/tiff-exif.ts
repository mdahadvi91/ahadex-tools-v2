/**
 * Pure TypeScript, bounds-checked TIFF / EXIF / GPS IFD parser.
 * Supports Little-Endian ('II') and Big-Endian ('MM') byte orders
 * across IFD0, ExifIFD, GPS IFD, and IFD1 (embedded thumbnail detection).
 */

import type { ExtractedMetadataTag, GpsSummary } from '../types';

export interface ParsedExifResult {
  readonly tags: ExtractedMetadataTag[];
  readonly orientation?: number;
  readonly gps: GpsSummary | null;
  readonly hasThumbnail: boolean;
}

const TYPE_SIZES: Record<number, number> = {
  1: 1, // BYTE
  2: 1, // ASCII
  3: 2, // SHORT
  4: 4, // LONG
  5: 8, // RATIONAL
  6: 1, // SBYTE
  7: 1, // UNDEFINED
  8: 2, // SSHORT
  9: 4, // SLONG
  10: 8, // SRATIONAL
  11: 4, // FLOAT
  12: 8, // DOUBLE
};

interface IfdReader {
  bytes: Uint8Array;
  le: boolean;
  u16: (offset: number) => number;
  u32: (offset: number) => number;
  i32: (offset: number) => number;
}

function createReader(bytes: Uint8Array, le: boolean): IfdReader {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return {
    bytes,
    le,
    u16: (off) => (off >= 0 && off + 2 <= bytes.length ? view.getUint16(off, le) : 0),
    u32: (off) => (off >= 0 && off + 4 <= bytes.length ? view.getUint32(off, le) : 0),
    i32: (off) => (off >= 0 && off + 4 <= bytes.length ? view.getInt32(off, le) : 0),
  };
}

function readTagBytes(
  reader: IfdReader,
  type: number,
  count: number,
  valueFieldOffset: number,
): Uint8Array | null {
  const unitSize = TYPE_SIZES[type];
  if (!unitSize || count <= 0 || count > 65536) return null;
  const totalBytes = unitSize * count;
  const dataOffset = totalBytes <= 4 ? valueFieldOffset : reader.u32(valueFieldOffset);
  if (dataOffset < 0 || dataOffset + totalBytes > reader.bytes.length) return null;
  return reader.bytes.subarray(dataOffset, dataOffset + totalBytes);
}

function readAscii(reader: IfdReader, count: number, valueFieldOffset: number): string {
  const slice = readTagBytes(reader, 2, count, valueFieldOffset);
  if (!slice) return '';
  let end = slice.indexOf(0);
  if (end === -1) end = slice.length;
  return new TextDecoder('utf-8', { fatal: false }).decode(slice.subarray(0, end)).trim();
}

function readU16Value(
  reader: IfdReader,
  type: number,
  count: number,
  valueFieldOffset: number,
): number | undefined {
  const slice = readTagBytes(reader, type, count, valueFieldOffset);
  if (!slice) return undefined;
  if (type === 3 && slice.length >= 2) {
    return new DataView(slice.buffer, slice.byteOffset, slice.byteLength).getUint16(0, reader.le);
  }
  if (type === 4 && slice.length >= 4) {
    return new DataView(slice.buffer, slice.byteOffset, slice.byteLength).getUint32(0, reader.le);
  }
  return undefined;
}

function readRationals(
  reader: IfdReader,
  type: number,
  count: number,
  valueFieldOffset: number,
): number[] {
  const slice = readTagBytes(reader, type, count, valueFieldOffset);
  if (!slice) return [];
  const view = new DataView(slice.buffer, slice.byteOffset, slice.byteLength);
  const out: number[] = [];
  const signed = type === 10;
  for (let i = 0; i < count && (i + 1) * 8 <= slice.length; i++) {
    const num = signed ? view.getInt32(i * 8, reader.le) : view.getUint32(i * 8, reader.le);
    const den = signed ? view.getInt32(i * 8 + 4, reader.le) : view.getUint32(i * 8 + 4, reader.le);
    out.push(den === 0 ? 0 : num / den);
  }
  return out;
}

function dmsToDecimal(dms: number[], ref: string): number | undefined {
  if (dms.length < 3 || dms.some((n) => !Number.isFinite(n))) return undefined;
  let dec = Math.abs(dms[0]) + dms[1] / 60 + dms[2] / 3600;
  const upper = ref.trim().toUpperCase();
  if (upper === 'S' || upper === 'W') {
    dec = -dec;
  }
  return Number.isFinite(dec) ? dec : undefined;
}

function formatShutter(val: number): string {
  if (!Number.isFinite(val) || val <= 0) return '0 s';
  if (val >= 1) return `${Number(val.toFixed(2))} s`;
  const recip = Math.round(1 / val);
  return `1/${recip} s`;
}

export function parseTiffExif(tiffBytes: Uint8Array, idPrefix = 'exif'): ParsedExifResult {
  const empty: ParsedExifResult = { tags: [], gps: null, hasThumbnail: false };
  if (tiffBytes.length < 8) return empty;

  const bom = (tiffBytes[0] << 8) | tiffBytes[1];
  const le = bom === 0x4949 ? true : bom === 0x4d4d ? false : null;
  if (le === null) return empty;

  const reader = createReader(tiffBytes, le);
  if (reader.u16(2) !== 42) return empty;

  const firstIfdOffset = reader.u32(4);
  if (firstIfdOffset < 8 || firstIfdOffset >= tiffBytes.length) return empty;

  const tags: ExtractedMetadataTag[] = [];
  const visited = new Set<number>();
  let orientation: number | undefined;
  let hasThumbnail = false;
  let exifIfdOffset: number | undefined;
  let gpsIfdOffset: number | undefined;

  function scanIfd(
    ifdOffset: number,
    scope: 'ifd0' | 'exif' | 'gps',
  ): {
    nextIfd: number;
    gpsState?: {
      latRef?: string;
      lonRef?: string;
      latDms?: number[];
      lonDms?: number[];
      alt?: number;
      altRef?: number;
    };
  } {
    if (ifdOffset < 8 || ifdOffset + 2 > tiffBytes.length || visited.has(ifdOffset)) {
      return { nextIfd: 0 };
    }
    visited.add(ifdOffset);

    const entryCount = Math.min(reader.u16(ifdOffset), 256);
    const gpsState: {
      latRef?: string;
      lonRef?: string;
      latDms?: number[];
      lonDms?: number[];
      alt?: number;
      altRef?: number;
    } = {};

    for (let i = 0; i < entryCount; i++) {
      const entryOffset = ifdOffset + 2 + i * 12;
      if (entryOffset + 12 > tiffBytes.length) break;

      const tagId = reader.u16(entryOffset);
      const type = reader.u16(entryOffset + 2);
      const count = reader.u32(entryOffset + 4);
      const valOff = entryOffset + 8;

      if (scope === 'ifd0') {
        if (tagId === 0x8769) {
          exifIfdOffset = reader.u32(valOff);
          continue;
        }
        if (tagId === 0x8825) {
          gpsIfdOffset = reader.u32(valOff);
          continue;
        }
        if (tagId === 0x0112) {
          orientation = readU16Value(reader, type, count, valOff);
          if (orientation !== undefined) {
            tags.push({
              id: `${idPrefix}-ifd0-orientation`,
              category: 'camera',
              source: 'EXIF',
              key: 'Orientation',
              value: `${orientation}`,
              sensitive: false,
            });
          }
          continue;
        }
        const ifd0TextSpecs: Record<
          number,
          { key: string; category: ExtractedMetadataTag['category']; sensitive: boolean }
        > = {
          0x010f: { key: 'Camera Make', category: 'camera', sensitive: true },
          0x0110: { key: 'Camera Model', category: 'camera', sensitive: true },
          0x0131: { key: 'Software', category: 'software', sensitive: true },
          0x0132: { key: 'Modify Date', category: 'datetime', sensitive: true },
          0x013b: { key: 'Artist / Owner', category: 'software', sensitive: true },
          0x013c: { key: 'Host Computer', category: 'software', sensitive: true },
          0x8298: { key: 'Copyright', category: 'software', sensitive: true },
          0x010e: { key: 'Image Description', category: 'comment', sensitive: true },
        };
        const spec = ifd0TextSpecs[tagId];
        if (spec && type === 2) {
          const val = readAscii(reader, count, valOff);
          if (val) {
            tags.push({
              id: `${idPrefix}-ifd0-${tagId.toString(16)}`,
              category: spec.category,
              source: 'EXIF',
              key: spec.key,
              value: val,
              sensitive: spec.sensitive,
            });
          }
        }
      } else if (scope === 'exif') {
        const exifTextSpecs: Record<
          number,
          { key: string; category: ExtractedMetadataTag['category']; sensitive: boolean }
        > = {
          0x9003: { key: 'Date Taken (Original)', category: 'datetime', sensitive: true },
          0x9004: { key: 'Create Date (Digitized)', category: 'datetime', sensitive: true },
          0x9011: { key: 'Time Zone Offset', category: 'datetime', sensitive: true },
          0xa420: { key: 'Image Unique ID', category: 'software', sensitive: true },
          0xa430: { key: 'Camera Owner Name', category: 'software', sensitive: true },
          0xa431: { key: 'Camera Serial Number', category: 'camera', sensitive: true },
          0xa433: { key: 'Lens Make', category: 'camera', sensitive: true },
          0xa434: { key: 'Lens Model', category: 'camera', sensitive: true },
          0xa435: { key: 'Lens Serial Number', category: 'camera', sensitive: true },
        };
        const textSpec = exifTextSpecs[tagId];
        if (textSpec && type === 2) {
          const val = readAscii(reader, count, valOff);
          if (val) {
            tags.push({
              id: `${idPrefix}-exif-${tagId.toString(16)}`,
              category: textSpec.category,
              source: 'EXIF',
              key: textSpec.key,
              value: val,
              sensitive: textSpec.sensitive,
            });
          }
          continue;
        }
        if (tagId === 0x829a && (type === 5 || type === 10)) {
          const [exp] = readRationals(reader, type, count, valOff);
          if (exp !== undefined && exp > 0) {
            tags.push({
              id: `${idPrefix}-exif-exposure`,
              category: 'camera',
              source: 'EXIF',
              key: 'Exposure Time',
              value: formatShutter(exp),
              sensitive: false,
            });
          }
        } else if (tagId === 0x829d && (type === 5 || type === 10)) {
          const [fnum] = readRationals(reader, type, count, valOff);
          if (fnum !== undefined && fnum > 0) {
            tags.push({
              id: `${idPrefix}-exif-fnumber`,
              category: 'camera',
              source: 'EXIF',
              key: 'Aperture (F-Number)',
              value: `f/${Number(fnum.toFixed(1))}`,
              sensitive: false,
            });
          }
        } else if (tagId === 0x8827) {
          const iso = readU16Value(reader, type, count, valOff);
          if (iso !== undefined && iso > 0) {
            tags.push({
              id: `${idPrefix}-exif-iso`,
              category: 'camera',
              source: 'EXIF',
              key: 'ISO Sensitivity',
              value: `ISO ${iso}`,
              sensitive: false,
            });
          }
        } else if (tagId === 0x920a && (type === 5 || type === 10)) {
          const [fl] = readRationals(reader, type, count, valOff);
          if (fl !== undefined && fl > 0) {
            tags.push({
              id: `${idPrefix}-exif-focal`,
              category: 'camera',
              source: 'EXIF',
              key: 'Focal Length',
              value: `${Number(fl.toFixed(1))} mm`,
              sensitive: false,
            });
          }
        }
      } else if (scope === 'gps') {
        if (tagId === 1 && type === 2) gpsState.latRef = readAscii(reader, count, valOff);
        else if (tagId === 2 && (type === 5 || type === 10))
          gpsState.latDms = readRationals(reader, type, count, valOff);
        else if (tagId === 3 && type === 2) gpsState.lonRef = readAscii(reader, count, valOff);
        else if (tagId === 4 && (type === 5 || type === 10))
          gpsState.lonDms = readRationals(reader, type, count, valOff);
        else if (tagId === 5) {
          const slice = readTagBytes(reader, type, count, valOff);
          if (slice && slice.length >= 1) gpsState.altRef = slice[0];
        } else if (tagId === 6 && (type === 5 || type === 10)) {
          const [alt] = readRationals(reader, type, count, valOff);
          if (alt !== undefined) gpsState.alt = alt;
        } else if (tagId === 29 && type === 2) {
          const dateVal = readAscii(reader, count, valOff);
          if (dateVal) {
            tags.push({
              id: `${idPrefix}-gps-date`,
              category: 'gps',
              source: 'GPS',
              key: 'GPS Date Stamp',
              value: dateVal,
              sensitive: true,
            });
          }
        }
      }
    }

    const nextOffPos = ifdOffset + 2 + entryCount * 12;
    const nextIfd = nextOffPos + 4 <= tiffBytes.length ? reader.u32(nextOffPos) : 0;
    return { nextIfd, gpsState };
  }

  const ifd0Res = scanIfd(firstIfdOffset, 'ifd0');
  if (ifd0Res.nextIfd > 0 && ifd0Res.nextIfd < tiffBytes.length) {
    hasThumbnail = true;
    tags.push({
      id: `${idPrefix}-ifd1-thumb`,
      category: 'other',
      source: 'EXIF',
      key: 'Embedded EXIF Thumbnail',
      value: 'Present (IFD1)',
      sensitive: true,
    });
  }

  if (exifIfdOffset) {
    scanIfd(exifIfdOffset, 'exif');
  }

  let gps: GpsSummary | null = null;
  if (gpsIfdOffset) {
    const gpsRes = scanIfd(gpsIfdOffset, 'gps');
    const st = gpsRes.gpsState;
    if (st?.latDms && st?.lonDms) {
      const lat = dmsToDecimal(st.latDms, st.latRef ?? 'N');
      const lon = dmsToDecimal(st.lonDms, st.lonRef ?? 'E');
      if (lat !== undefined && lon !== undefined) {
        const latHem = lat >= 0 ? 'N' : 'S';
        const lonHem = lon >= 0 ? 'E' : 'W';
        const formatted = `${Math.abs(lat).toFixed(5)}° ${latHem}, ${Math.abs(lon).toFixed(5)}° ${lonHem}`;
        const signedAlt =
          st.alt !== undefined ? (st.altRef === 1 ? -Math.abs(st.alt) : st.alt) : undefined;

        gps = {
          latitude: Number(lat.toFixed(6)),
          longitude: Number(lon.toFixed(6)),
          altitude: signedAlt !== undefined ? Number(signedAlt.toFixed(1)) : undefined,
          formatted,
        };

        tags.unshift({
          id: `${idPrefix}-gps-coords`,
          category: 'gps',
          source: 'GPS',
          key: 'GPS Coordinates',
          value: formatted,
          sensitive: true,
        });
        if (gps.altitude !== undefined) {
          tags.push({
            id: `${idPrefix}-gps-alt`,
            category: 'gps',
            source: 'GPS',
            key: 'GPS Altitude',
            value: `${gps.altitude} m`,
            sensitive: true,
          });
        }
      }
    }
  }

  return { tags, orientation, gps, hasThumbnail };
}
