/**
 * Security & resource-exhaustion tests for Split PDF. Verifies file-policy validation,
 * page-range parser bounds, spoofed/encrypted PDF rejection, upfront page limits,
 * and zero partial output or copyPages execution when limits are exceeded.
 */

import { PDFDocument } from 'pdf-lib';
import { describe, expect, it, vi } from 'vitest';
import { validateSingleFile } from '../../../platform/security/file-policy';
import {
  inspectPdfPageCount,
  MAX_PDF_BYTES,
  MAX_SPLIT_EVERY_PAGE_OUTPUTS,
  MAX_SPLIT_EXTRACT_PAGES,
  MAX_SPLIT_SOURCE_PAGES,
  parsePageRanges,
  SplitPdfError,
  splitPdfBuffer,
  validatePdfBuffer,
} from '../engine';

function makeFile(name: string, type: string, size: number): File {
  return new File([new Uint8Array(size)], name, { type });
}

async function makeBlankPdfBuffer(pageCount: number): Promise<ArrayBuffer> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pageCount; i++) {
    doc.addPage([200, 200]);
  }
  const bytes = await doc.save();
  return bytes.slice().buffer;
}

async function makeEncryptedPdfBuffer(): Promise<ArrayBuffer> {
  const doc = await PDFDocument.create();
  doc.addPage([200, 200]);
  const bytes = await doc.save({ useObjectStreams: false });
  const text = new TextDecoder('latin1').decode(bytes).replace('/Root ', '/Encrypt 1 0 R\n/Root ');
  return Uint8Array.from(text, (ch) => ch.charCodeAt(0) & 0xff).buffer;
}

describe('split-pdf security & validation', () => {
  it('accepts valid PDF files and rejects non-PDF or oversized files', () => {
    expect(validateSingleFile(makeFile('manual.pdf', 'application/pdf', 2048), 'pdf').ok).toBe(
      true,
    );
    expect(validateSingleFile(makeFile('empty.pdf', 'application/pdf', 0), 'pdf').ok).toBe(false);
    expect(validateSingleFile(makeFile('script.js', 'text/javascript', 512), 'pdf').ok).toBe(false);
    expect(
      validateSingleFile(makeFile('huge.pdf', 'application/pdf', MAX_PDF_BYTES + 1), 'pdf').ok,
    ).toBe(false);
  });

  it('rejects spoofed PDF headers before parsing', async () => {
    const spoofed = new TextEncoder().encode('PK\x03\x04not-a-pdf').buffer;
    expect(validatePdfBuffer(spoofed, 'fake.pdf').valid).toBe(false);

    await expect(inspectPdfPageCount(spoofed, 'fake.pdf')).rejects.toThrow(/not a valid PDF/i);
    await expect(
      splitPdfBuffer({
        bytes: spoofed,
        fileName: 'fake.pdf',
        mode: 'every-page',
      }),
    ).rejects.toThrow(/not a valid PDF/i);
  });

  it('rejects malicious, negative, zero, reversed, and out-of-range page specifications', () => {
    expect(parsePageRanges('0', 10).valid).toBe(false);
    expect(parsePageRanges('-1-3', 10).valid).toBe(false);
    expect(parsePageRanges('1-999999', 10).valid).toBe(false);
    expect(parsePageRanges('8-2', 10).valid).toBe(false);
    expect(parsePageRanges('1;<script>', 10).valid).toBe(false);
    expect(parsePageRanges('   ', 10).valid).toBe(false);
  });

  it('rejects encrypted PDFs cleanly before generation', async () => {
    const encrypted = await makeEncryptedPdfBuffer();
    await expect(inspectPdfPageCount(encrypted, 'locked.pdf')).rejects.toMatchObject({
      code: 'encrypted-pdf',
    });
    await expect(
      splitPdfBuffer({
        bytes: encrypted,
        fileName: 'locked.pdf',
        mode: 'every-page',
      }),
    ).rejects.toBeInstanceOf(SplitPdfError);
  });

  it('accepts max source page count and rejects max + 1 before generation', async () => {
    const atLimit = await makeBlankPdfBuffer(MAX_SPLIT_SOURCE_PAGES);
    const overLimit = await makeBlankPdfBuffer(MAX_SPLIT_SOURCE_PAGES + 1);

    expect(await inspectPdfPageCount(atLimit, 'max-source.pdf')).toBe(MAX_SPLIT_SOURCE_PAGES);
    await expect(inspectPdfPageCount(overLimit, 'over-source.pdf')).rejects.toMatchObject({
      code: 'source-page-limit-exceeded',
    });

    const copySpy = vi.spyOn(PDFDocument.prototype, 'copyPages');
    try {
      await expect(
        splitPdfBuffer({
          bytes: overLimit,
          fileName: 'over-source.pdf',
          mode: 'extract-range',
          pageRangeInput: '1',
        }),
      ).rejects.toMatchObject({ code: 'source-page-limit-exceeded' });
      expect(copySpy).not.toHaveBeenCalled();
    } finally {
      copySpy.mockRestore();
    }
  });

  it('enforces every-page mode limit at exact threshold and rejects max + 1 without copyPages', async () => {
    const exactLimit = await makeBlankPdfBuffer(MAX_SPLIT_EVERY_PAGE_OUTPUTS);
    const ok = await splitPdfBuffer({
      bytes: exactLimit,
      fileName: 'burst-50.pdf',
      mode: 'every-page',
    });
    expect(ok.chunks).toHaveLength(MAX_SPLIT_EVERY_PAGE_OUTPUTS);

    const overLimit = await makeBlankPdfBuffer(MAX_SPLIT_EVERY_PAGE_OUTPUTS + 1);
    const copySpy = vi.spyOn(PDFDocument.prototype, 'copyPages');
    try {
      await expect(
        splitPdfBuffer({
          bytes: overLimit,
          fileName: 'burst-51.pdf',
          mode: 'every-page',
        }),
      ).rejects.toMatchObject({ code: 'every-page-limit-exceeded' });
      expect(copySpy).not.toHaveBeenCalled();
    } finally {
      copySpy.mockRestore();
    }
  });

  it('enforces extract-range selected page cap without generating partial PDFs', async () => {
    const source = await makeBlankPdfBuffer(MAX_SPLIT_EXTRACT_PAGES + 5);

    const ok = await splitPdfBuffer({
      bytes: source,
      fileName: 'range-limit.pdf',
      mode: 'extract-range',
      pageRangeInput: `1-${MAX_SPLIT_EXTRACT_PAGES}`,
    });
    expect(ok.chunks).toHaveLength(1);
    expect(ok.chunks[0].pageCount).toBe(MAX_SPLIT_EXTRACT_PAGES);

    const copySpy = vi.spyOn(PDFDocument.prototype, 'copyPages');
    try {
      await expect(
        splitPdfBuffer({
          bytes: source,
          fileName: 'range-limit.pdf',
          mode: 'extract-range',
          pageRangeInput: `1-${MAX_SPLIT_EXTRACT_PAGES + 1}`,
        }),
      ).rejects.toMatchObject({ code: 'extract-limit-exceeded' });
      expect(copySpy).not.toHaveBeenCalled();
    } finally {
      copySpy.mockRestore();
    }
  });

  it('aborts cleanly on AbortSignal without returning partial output', async () => {
    const source = await makeBlankPdfBuffer(12);
    const controller = new AbortController();
    controller.abort();

    await expect(
      splitPdfBuffer({
        bytes: source,
        fileName: 'cancelled.pdf',
        mode: 'every-page',
        signal: controller.signal,
      }),
    ).rejects.toMatchObject({ code: 'aborted' });
  });
});
