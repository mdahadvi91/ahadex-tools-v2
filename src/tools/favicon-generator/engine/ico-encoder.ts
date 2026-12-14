/**
 * Pure binary PNG-in-ICO encoder and inspector for AHADEX Favicon Generator.
 * Follows the Windows ICO specification (ICONDIR + ICONDIRENTRY + PNG payloads)
 * with zero external dependencies.
 */

const PNG_MAGIC = [137, 80, 78, 71, 13, 10, 26, 10] as const;

export interface IcoPngEntry {
  readonly size: number;
  readonly pngBytes: Uint8Array;
}

export interface InspectedIcoEntry {
  readonly width: number;
  readonly height: number;
  readonly colorCount: number;
  readonly planes: number;
  readonly bitCount: number;
  readonly bytesInRes: number;
  readonly imageOffset: number;
  readonly isPngPayload: boolean;
}

export interface InspectedIcoResult {
  readonly validHeader: boolean;
  readonly imageCount: number;
  readonly entries: readonly InspectedIcoEntry[];
}

export function hasPngSignature(bytes: Uint8Array): boolean {
  if (bytes.length < PNG_MAGIC.length) return false;
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (bytes[i] !== PNG_MAGIC[i]) return false;
  }
  return true;
}

export function encodeIcoFromPngEntries(entries: readonly IcoPngEntry[]): Uint8Array {
  if (entries.length === 0) {
    throw new Error('Cannot build ICO archive with zero image entries.');
  }
  if (entries.length > 255) {
    throw new Error('ICO archive supports at most 255 image entries.');
  }

  let totalPngBytes = 0;
  for (const entry of entries) {
    if (!Number.isInteger(entry.size) || entry.size < 1 || entry.size > 256) {
      throw new Error(`Invalid ICO icon size ${entry.size}. Expected integer between 1 and 256.`);
    }
    if (!hasPngSignature(entry.pngBytes)) {
      throw new Error(`ICO entry for ${entry.size}x${entry.size} does not contain valid PNG data.`);
    }
    totalPngBytes += entry.pngBytes.byteLength;
  }

  const headerSize = 6 + entries.length * 16;
  const output = new Uint8Array(headerSize + totalPngBytes);
  const view = new DataView(output.buffer);

  // ICONDIR header (6 bytes)
  view.setUint16(0, 0, true); // Reserved: must be 0
  view.setUint16(2, 1, true); // Resource type: 1 = ICO
  view.setUint16(4, entries.length, true); // Number of images

  let payloadOffset = headerSize;
  for (let i = 0; i < entries.length; i++) {
    const { size, pngBytes } = entries[i];
    const entryOffset = 6 + i * 16;
    const dimByte = size === 256 ? 0 : size;

    output[entryOffset] = dimByte; // Width (0 means 256)
    output[entryOffset + 1] = dimByte; // Height (0 means 256)
    output[entryOffset + 2] = 0; // Color palette count (0 = no palette)
    output[entryOffset + 3] = 0; // Reserved
    view.setUint16(entryOffset + 4, 1, true); // Color planes
    view.setUint16(entryOffset + 6, 32, true); // Bits per pixel (RGBA)
    view.setUint32(entryOffset + 8, pngBytes.byteLength, true); // Image payload size
    view.setUint32(entryOffset + 12, payloadOffset, true); // Offset from start of file

    output.set(pngBytes, payloadOffset);
    payloadOffset += pngBytes.byteLength;
  }

  return output;
}

export function inspectIcoBinary(bytes: Uint8Array): InspectedIcoResult {
  if (bytes.byteLength < 6) {
    return { validHeader: false, imageCount: 0, entries: [] };
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const reserved = view.getUint16(0, true);
  const imageType = view.getUint16(2, true);
  const imageCount = view.getUint16(4, true);

  if (reserved !== 0 || imageType !== 1 || imageCount === 0) {
    return { validHeader: false, imageCount, entries: [] };
  }

  if (bytes.byteLength < 6 + imageCount * 16) {
    return { validHeader: false, imageCount, entries: [] };
  }

  const entries: InspectedIcoEntry[] = [];
  for (let i = 0; i < imageCount; i++) {
    const base = 6 + i * 16;
    const rawW = bytes[base];
    const rawH = bytes[base + 1];
    const width = rawW === 0 ? 256 : rawW;
    const height = rawH === 0 ? 256 : rawH;
    const colorCount = bytes[base + 2];
    const planes = view.getUint16(base + 4, true);
    const bitCount = view.getUint16(base + 6, true);
    const bytesInRes = view.getUint32(base + 8, true);
    const imageOffset = view.getUint32(base + 12, true);

    const payloadSlice =
      imageOffset + bytesInRes <= bytes.byteLength
        ? bytes.subarray(imageOffset, imageOffset + bytesInRes)
        : new Uint8Array(0);

    entries.push({
      width,
      height,
      colorCount,
      planes,
      bitCount,
      bytesInRes,
      imageOffset,
      isPngPayload: hasPngSignature(payloadSlice),
    });
  }

  return {
    validHeader: true,
    imageCount,
    entries,
  };
}
