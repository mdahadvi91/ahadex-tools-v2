/**
 * Security & abuse-resistance tests for Image to PDF Converter.
 */

import { describe, expect, it } from 'vitest';
import {
  MAX_FILES_PER_BATCH,
  MAX_TOTAL_BATCH_BYTES,
  generatePdfFromImages,
  sanitizePdfFilename,
  validateBatchCapacity,
  validateImageBuffer,
  validateImageDimensions,
  validateImageFileMeta,
} from '../engine';
import { ImageToPdfError } from '../types';

describe('image-to-pdf security guards', () => {
  it('blocks SVG/HTML payloads masquerading as PNG or JPG filenames', () => {
    const xssPayload = new TextEncoder().encode('<svg onload="alert(1)"></svg>');
    expect(() => validateImageBuffer(xssPayload.buffer, 'avatar.png')).toThrow(ImageToPdfError);
    expect(() => validateImageBuffer(xssPayload.buffer, 'photo.jpg')).toThrow(ImageToPdfError);

    const pdfPayload = new TextEncoder().encode('%PDF-1.7\n1 0 obj');
    expect(() => validateImageBuffer(pdfPayload.buffer, 'doc.webp')).toThrow(ImageToPdfError);
  });

  it('rejects path-traversal or control characters in custom output filenames', () => {
    const traversed = sanitizePdfFilename('../../etc/passwd');
    expect(traversed).not.toContain('..');
    expect(traversed).not.toContain('/');
    expect(traversed.endsWith('.pdf')).toBe(true);

    const winPath = sanitizePdfFilename('C:\\Windows\\system32\\cmd.exe');
    expect(winPath).not.toContain('\\');
    expect(winPath).not.toContain(':');
    expect(winPath.endsWith('.pdf')).toBe(true);

    expect(sanitizePdfFilename('...hidden')).toBe('hidden.pdf');
  });

  it('blocks batch flooding (>50 files or >200 MB) and extreme image allocations', () => {
    expect(() => validateBatchCapacity(45, 50_000_000, 6, 10_000_000)).toThrow(
      new RegExp(`${MAX_FILES_PER_BATCH} images`),
    );
    expect(() => validateBatchCapacity(10, MAX_TOTAL_BATCH_BYTES, 1, 1)).toThrow(/200 MB/);
    expect(() => validateImageDimensions(9000, 9000, 'bomb.png')).toThrow(/8192×8192/);
    expect(() =>
      validateImageFileMeta({ name: 'bad.exe', size: 512, type: 'application/octet-stream' }),
    ).toThrow();
  });

  it('aborts cleanly via AbortSignal without returning partial invalid PDF bytes', async () => {
    const controller = new AbortController();
    controller.abort();

    await expect(
      generatePdfFromImages(
        [
          {
            name: 'one.png',
            mime: 'image/png',
            width: 100,
            height: 100,
            readBytes: async () =>
              new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 1]).buffer,
          },
        ],
        {
          pageSize: 'a4',
          orientation: 'auto',
          margin: 'small',
          fitMode: 'fit',
          backgroundHex: '#ffffff',
        },
        { outputName: 'aborted.pdf', signal: controller.signal },
      ),
    ).rejects.toMatchObject({ code: 'cancelled' });
  });
});
