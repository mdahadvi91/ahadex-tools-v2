/**
 * Zero-dependency Store-mode ZIP archive builder (PKZIP 2.0 / UTF-8 filenames).
 *
 * Uses method 0 (STORE) with full IEEE 802.3 CRC-32 checksums so already-compressed
 * assets (JPG, WebP, PNG, PDF) pack instantaneously in browser memory without
 * inflating the JS bundle budget or allocating duplicate archive-wide buffers.
 */

export interface ZipEntryInput {
  readonly fileName: string;
  readonly bytes: Uint8Array;
  readonly modifiedAt?: Date;
}

interface ZipHeaderRecord {
  readonly localHeader: Uint8Array;
  readonly centralHeader: Uint8Array;
}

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

export function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function sanitizeZipFileName(rawName: string): string {
  const joined = rawName
    .replaceAll('\\', '/')
    .split('/')
    .filter((segment) => segment.length > 0 && segment !== '.' && segment !== '..')
    .join('_')
    .replace(/[<>:"|?*]/g, '_');
  const normalized = Array.from(joined, (ch) => (ch.charCodeAt(0) < 32 ? '_' : ch))
    .join('')
    .trim();
  return normalized || 'file.bin';
}

function deduplicateName(name: string, used: Set<string>): string {
  const key = name.toLowerCase();
  if (!used.has(key)) {
    used.add(key);
    return name;
  }
  const dotIdx = name.lastIndexOf('.');
  const stem = dotIdx > 0 ? name.slice(0, dotIdx) : name;
  const ext = dotIdx > 0 ? name.slice(dotIdx) : '';
  let counter = 1;
  while (true) {
    const candidate = `${stem} (${counter})${ext}`;
    const candidateKey = candidate.toLowerCase();
    if (!used.has(candidateKey)) {
      used.add(candidateKey);
      return candidate;
    }
    counter++;
  }
}

function toDosTimeDate(date: Date): { dosTime: number; dosDate: number } {
  const year = Math.max(1980, Math.min(2107, date.getFullYear()));
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);

  const dosTime = ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f);
  const dosDate = (((year - 1980) & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f);
  return { dosTime, dosDate };
}

function buildZipHeaderRecord(
  encoder: TextEncoder,
  usedNames: Set<string>,
  rawFileName: string,
  byteLength: number,
  checksum: number,
  localOffset: number,
  modifiedAt: Date,
): ZipHeaderRecord {
  const cleanName = deduplicateName(sanitizeZipFileName(rawFileName), usedNames);
  const nameBytes = encoder.encode(cleanName);
  const { dosTime, dosDate } = toDosTimeDate(modifiedAt);

  // Local file header (30 bytes + filename)
  const localHeader = new Uint8Array(30 + nameBytes.length);
  const lv = new DataView(localHeader.buffer);
  lv.setUint32(0, 0x04034b50, true); // Local file header signature
  lv.setUint16(4, 20, true); // Version needed (2.0)
  lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
  lv.setUint16(8, 0, true); // Compression method: 0 (STORE)
  lv.setUint16(10, dosTime, true);
  lv.setUint16(12, dosDate, true);
  lv.setUint32(14, checksum, true);
  lv.setUint32(18, byteLength, true);
  lv.setUint32(22, byteLength, true);
  lv.setUint16(26, nameBytes.length, true);
  lv.setUint16(28, 0, true); // Extra field length
  localHeader.set(nameBytes, 30);

  // Central directory header (46 bytes + filename)
  const centralHeader = new Uint8Array(46 + nameBytes.length);
  const cv = new DataView(centralHeader.buffer);
  cv.setUint32(0, 0x02014b50, true); // Central file header signature
  cv.setUint16(4, 20, true); // Version made by
  cv.setUint16(6, 20, true); // Version needed
  cv.setUint16(8, 0x0800, true); // UTF-8 filename flag
  cv.setUint16(10, 0, true); // Compression method: 0 (STORE)
  cv.setUint16(12, dosTime, true);
  cv.setUint16(14, dosDate, true);
  cv.setUint32(16, checksum, true);
  cv.setUint32(20, byteLength, true);
  cv.setUint32(24, byteLength, true);
  cv.setUint16(28, nameBytes.length, true);
  cv.setUint16(30, 0, true); // Extra length
  cv.setUint16(32, 0, true); // Comment length
  cv.setUint16(34, 0, true); // Disk number start
  cv.setUint16(36, 0, true); // Internal attrs
  cv.setUint32(38, 0, true); // External attrs
  cv.setUint32(42, localOffset, true); // Relative offset of local header
  centralHeader.set(nameBytes, 46);

  return { localHeader, centralHeader };
}

function buildEocdRecord(
  entryCount: number,
  centralDirectorySize: number,
  centralDirectoryOffset: number,
): Uint8Array {
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true); // End of central directory signature
  ev.setUint16(4, 0, true); // Number of this disk
  ev.setUint16(6, 0, true); // Disk where central directory starts
  ev.setUint16(8, entryCount, true);
  ev.setUint16(10, entryCount, true);
  ev.setUint32(12, centralDirectorySize, true);
  ev.setUint32(16, centralDirectoryOffset, true);
  ev.setUint16(20, 0, true); // Comment length
  return eocd;
}

function toArrayBufferBlobPart(bytes: Uint8Array): BlobPart {
  if (bytes.buffer instanceof ArrayBuffer) {
    if (bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength) {
      return bytes.buffer;
    }
    return new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  }
  return bytes.slice().buffer;
}

export function createZipArchiveBytes(entries: readonly ZipEntryInput[]): Uint8Array {
  if (entries.length === 0) {
    throw new Error('Cannot build a ZIP archive with zero entries.');
  }

  const encoder = new TextEncoder();
  const usedNames = new Set<string>();
  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let localOffset = 0;

  for (const entry of entries) {
    const data = entry.bytes;
    const checksum = crc32(data);
    const { localHeader, centralHeader } = buildZipHeaderRecord(
      encoder,
      usedNames,
      entry.fileName,
      data.byteLength,
      checksum,
      localOffset,
      entry.modifiedAt ?? new Date(),
    );

    localParts.push(localHeader, data);
    centralParts.push(centralHeader);
    localOffset += localHeader.byteLength + data.byteLength;
  }

  const centralDirectorySize = centralParts.reduce((sum, part) => sum + part.byteLength, 0);
  const eocd = buildEocdRecord(entries.length, centralDirectorySize, localOffset);

  const totalBytes = localOffset + centralDirectorySize + eocd.byteLength;
  const archive = new Uint8Array(totalBytes);
  let cursor = 0;
  for (const part of localParts) {
    archive.set(part, cursor);
    cursor += part.byteLength;
  }
  for (const part of centralParts) {
    archive.set(part, cursor);
    cursor += part.byteLength;
  }
  archive.set(eocd, cursor);

  return archive;
}

export function buildZipBlob(entries: readonly ZipEntryInput[]): Blob {
  if (entries.length === 0) {
    throw new Error('Cannot build a ZIP archive with zero entries.');
  }

  const encoder = new TextEncoder();
  const usedNames = new Set<string>();
  const localParts: BlobPart[] = [];
  const centralParts: BlobPart[] = [];
  let localOffset = 0;
  let centralDirectorySize = 0;

  for (const entry of entries) {
    const data = entry.bytes;
    const checksum = crc32(data);
    const { localHeader, centralHeader } = buildZipHeaderRecord(
      encoder,
      usedNames,
      entry.fileName,
      data.byteLength,
      checksum,
      localOffset,
      entry.modifiedAt ?? new Date(),
    );

    localParts.push(toArrayBufferBlobPart(localHeader), toArrayBufferBlobPart(data));
    centralParts.push(toArrayBufferBlobPart(centralHeader));
    localOffset += localHeader.byteLength + data.byteLength;
    centralDirectorySize += centralHeader.byteLength;
  }

  const eocd = buildEocdRecord(entries.length, centralDirectorySize, localOffset);
  return new Blob([...localParts, ...centralParts, toArrayBufferBlobPart(eocd)], {
    type: 'application/zip',
  });
}

export async function buildZipBlobFromItems(
  items: ReadonlyArray<{ readonly blob: Blob; readonly fileName: string }>,
): Promise<Blob> {
  if (items.length === 0) {
    throw new Error('Cannot build a ZIP archive with zero entries.');
  }

  const encoder = new TextEncoder();
  const usedNames = new Set<string>();
  const localParts: BlobPart[] = [];
  const centralParts: BlobPart[] = [];
  let localOffset = 0;
  let centralDirectorySize = 0;

  // Compute CRC-32 one Blob at a time and compose the final ZIP Blob directly
  // from existing item Blobs so transient byte arrays never pile up in memory.
  for (const item of items) {
    const bytes = new Uint8Array(await item.blob.arrayBuffer());
    const checksum = crc32(bytes);
    const byteLength = bytes.byteLength;

    const { localHeader, centralHeader } = buildZipHeaderRecord(
      encoder,
      usedNames,
      item.fileName,
      byteLength,
      checksum,
      localOffset,
      new Date(),
    );

    localParts.push(toArrayBufferBlobPart(localHeader), item.blob);
    centralParts.push(toArrayBufferBlobPart(centralHeader));
    localOffset += localHeader.byteLength + byteLength;
    centralDirectorySize += centralHeader.byteLength;
  }

  const eocd = buildEocdRecord(items.length, centralDirectorySize, localOffset);
  return new Blob([...localParts, ...centralParts, toArrayBufferBlobPart(eocd)], {
    type: 'application/zip',
  });
}
