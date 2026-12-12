/**
 * Security & resource-exhaustion tests for Merge PDF. Verifies file-policy validation,
 * batch bounds (20 files / 50 MB / 200 MB), upfront MAX_MERGED_PAGES checks before copyPages(),
 * encrypted PDF rejection, and abort cleanup.
 */

import { PDFDocument } from 'pdf-lib';
import { describe, expect, it, vi } from 'vitest';
import { validateBatch, validateSingleFile } from '../../../platform/security/file-policy';
import {
  MAX_BATCH_BYTES,
  MAX_MERGE_FILES,
  MAX_MERGED_PAGES,
  MAX_PDF_BYTES,
  MergePdfError,
  mergePdfBuffers,
  validateMergeInputs,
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

describe('merge-pdf security & file policy', () => {
  it('accepts valid PDF files and rejects image/HTML uploads or empty files', () => {
    expect(validateSingleFile(makeFile('part-1.pdf', 'application/pdf', 2048), 'pdf').ok).toBe(
      true,
    );
    expect(validateSingleFile(makeFile('empty.pdf', 'application/pdf', 0), 'pdf').ok).toBe(false);
    expect(validateSingleFile(makeFile('image.jpg', 'image/jpeg', 2048), 'pdf').ok).toBe(false);
    expect(validateSingleFile(makeFile('payload.svg', 'image/svg+xml', 512), 'pdf').ok).toBe(false);
  });

  it('enforces max per-file size, max batch file count, and 200 MB batch limit', () => {
    const oversized = makeFile('huge.pdf', 'application/pdf', MAX_PDF_BYTES + 1);
    expect(validateSingleFile(oversized, 'pdf').ok).toBe(false);

    const tooMany = Array.from({ length: MAX_MERGE_FILES + 1 }, (_, i) =>
      makeFile(`part-${i}.pdf`, 'application/pdf', 1024),
    );
    expect(validateBatch(tooMany, 'pdf').ok).toBe(false);

    const overBatchBytes = Array.from({ length: 5 }, (_, i) =>
      makeFile(`heavy-${i}.pdf`, 'application/pdf', MAX_PDF_BYTES - 1024),
    );
    expect(overBatchBytes.reduce((sum, f) => sum + f.size, 0)).toBeGreaterThan(MAX_BATCH_BYTES);
    expect(validateBatch(overBatchBytes, 'pdf').ok).toBe(false);
  });

  it('rejects spoofed non-PDF headers in merge inputs before pdf-lib parses them', async () => {
    const validHeader = new TextEncoder().encode('%PDF-1.7\n').buffer;
    const spoofed = new TextEncoder().encode('<html>not a pdf</html>').buffer;

    const check = validateMergeInputs([
      { fileName: 'a.pdf', bytes: validHeader },
      { fileName: 'evil.pdf', bytes: spoofed },
    ]);
    expect(check.valid).toBe(false);

    await expect(
      mergePdfBuffers([
        { fileName: 'a.pdf', bytes: validHeader },
        { fileName: 'evil.pdf', bytes: spoofed },
      ]),
    ).rejects.toThrow(/not a valid PDF/i);
  });

  it('handles path traversal characters cleanly in file policy validation', () => {
    const check = validateSingleFile(
      makeFile('..\\..\\secret.pdf', 'application/pdf', 1024),
      'pdf',
    );
    expect(check.ok).toBe(true);
    expect(check.violations).toEqual([]);
  });

  it('accepts exact MAX_MERGED_PAGES total across PDFs and rejects max + 1 before copyPages', async () => {
    const half = Math.floor(MAX_MERGED_PAGES / 2);
    const pdf100 = await makeBlankPdfBuffer(half);
    const pdfExactOther = await makeBlankPdfBuffer(MAX_MERGED_PAGES - half);
    const pdfOverOther = await makeBlankPdfBuffer(MAX_MERGED_PAGES - half + 1);

    const ok = await mergePdfBuffers([
      { fileName: 'part-a.pdf', bytes: pdf100 },
      { fileName: 'part-b.pdf', bytes: pdfExactOther },
    ]);
    expect(ok.totalPages).toBe(MAX_MERGED_PAGES);

    const copySpy = vi.spyOn(PDFDocument.prototype, 'copyPages');
    try {
      let caught: unknown;
      try {
        await mergePdfBuffers([
          { fileName: 'part-a.pdf', bytes: pdf100 },
          { fileName: 'part-over.pdf', bytes: pdfOverOther },
        ]);
      } catch (err) {
        caught = err;
      }

      expect(caught).toBeInstanceOf(MergePdfError);
      expect((caught as MergePdfError).code).toBe('page-limit-exceeded');
      expect((caught as MergePdfError).message).toContain(String(MAX_MERGED_PAGES + 1));
      expect((caught as MergePdfError).message).toContain(String(MAX_MERGED_PAGES));
      expect(copySpy).not.toHaveBeenCalled();
    } finally {
      copySpy.mockRestore();
    }
  });

  it('rejects multiple PDFs when combined page count exceeds MAX_MERGED_PAGES before copyPages', async () => {
    const fiveDocs = await Promise.all(
      Array.from({ length: 5 }, async (_, idx) => ({
        fileName: `batch-${idx + 1}.pdf`,
        bytes: await makeBlankPdfBuffer(45), // 5 * 45 = 225 > 200
      })),
    );

    const copySpy = vi.spyOn(PDFDocument.prototype, 'copyPages');
    try {
      await expect(mergePdfBuffers(fiveDocs)).rejects.toMatchObject({
        code: 'page-limit-exceeded',
      });
      expect(copySpy).not.toHaveBeenCalled();
    } finally {
      copySpy.mockRestore();
    }
  });

  it('rejects encrypted PDFs cleanly before copyPages', async () => {
    const normal = await makeBlankPdfBuffer(2);
    const encrypted = await makeEncryptedPdfBuffer();
    const copySpy = vi.spyOn(PDFDocument.prototype, 'copyPages');
    try {
      await expect(
        mergePdfBuffers([
          { fileName: 'normal.pdf', bytes: normal },
          { fileName: 'locked.pdf', bytes: encrypted },
        ]),
      ).rejects.toMatchObject({ code: 'encrypted-pdf' });
      expect(copySpy).not.toHaveBeenCalled();
    } finally {
      copySpy.mockRestore();
    }
  });

  it('aborts cleanly on AbortSignal without producing partial output', async () => {
    const a = await makeBlankPdfBuffer(2);
    const b = await makeBlankPdfBuffer(3);
    const controller = new AbortController();
    controller.abort();

    await expect(
      mergePdfBuffers(
        [
          { fileName: 'a.pdf', bytes: a },
          { fileName: 'b.pdf', bytes: b },
        ],
        { signal: controller.signal },
      ),
    ).rejects.toMatchObject({ code: 'aborted' });
  });
});
