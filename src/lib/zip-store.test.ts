import { describe, expect, it } from 'vitest';
import { buildZipBlob, buildZipBlobFromItems, crc32, createZipArchiveBytes } from './zip-store';

describe('zip-store utility', () => {
  it('computes standard IEEE 802.3 CRC-32 checksums accurately', () => {
    const sample = new TextEncoder().encode('123456789');
    expect(crc32(sample)).toBe(0xcbf43926);
  });

  it('builds a valid PKZIP archive with local, central, and EOCD records', () => {
    const fileA = new TextEncoder().encode('hello ahadex');
    const fileB = new Uint8Array([1, 2, 3, 4, 5]);
    const fileC = new Uint8Array([6, 7, 8]);
    const zip = createZipArchiveBytes([
      { fileName: 'folder/../hello.txt', bytes: fileA },
      { fileName: 'hello.txt', bytes: fileB },
      { fileName: 'hello.txt', bytes: fileC },
    ]);

    const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
    // Local file header PK\x03\x04
    expect(view.getUint32(0, true)).toBe(0x04034b50);
    // End of central directory PK\x05\x06 at tail
    const eocdOffset = zip.byteLength - 22;
    expect(view.getUint32(eocdOffset, true)).toBe(0x06054b50);
    expect(view.getUint16(eocdOffset + 8, true)).toBe(3);
    expect(view.getUint16(eocdOffset + 10, true)).toBe(3);

    // Path traversal segments stripped and duplicate filename deduplicated cleanly
    const decoded = new TextDecoder().decode(zip);
    expect(decoded).toContain('folder_hello.txt');
    expect(decoded).toContain('hello (1).txt');
  });

  it('throws on empty entry lists and builds application/zip Blob matching raw ZIP bytes', async () => {
    expect(() => createZipArchiveBytes([])).toThrow();
    expect(() => buildZipBlob([])).toThrow();
    await expect(buildZipBlobFromItems([])).rejects.toThrow();

    const fixedDate = new Date();
    const sampleBytes = new Uint8Array([9, 8, 7, 6]);
    const blob = buildZipBlob([
      { fileName: 'sample.bin', bytes: sampleBytes, modifiedAt: fixedDate },
    ]);
    expect(blob.type).toBe('application/zip');
    expect(blob.size).toBeGreaterThan(50);

    const blobFromItems = await buildZipBlobFromItems([
      {
        fileName: 'sample.bin',
        blob: new Blob([sampleBytes], { type: 'application/pdf' }),
      },
    ]);
    expect(blobFromItems.type).toBe('application/zip');
    expect(blobFromItems.size).toBe(blob.size);
    const bytesFromItems = new Uint8Array(await blobFromItems.arrayBuffer());
    expect(new DataView(bytesFromItems.buffer).getUint32(0, true)).toBe(0x04034b50);
  });
});
