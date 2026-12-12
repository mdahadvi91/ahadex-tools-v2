/**
 * Browser-side PDF page splitting and extraction engine built on pdf-lib.
 */

import { PDFDocument } from 'pdf-lib';
import type { SplitPdfChunk, SplitPdfInput, SplitPdfResult } from '../types';
import {
  MAX_SPLIT_EVERY_PAGE_OUTPUTS,
  MAX_SPLIT_EXTRACT_PAGES,
  MAX_SPLIT_SOURCE_PAGES,
  parsePageRanges,
  SplitPdfError,
  validatePdfBuffer,
  validateSourcePageCount,
  validateSplitModeLimits,
} from './validation';

function baseFileName(fileName: string): string {
  return fileName.replace(/\.pdf$/i, '') || 'document';
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new SplitPdfError('aborted', 'PDF splitting was cancelled.');
  }
}

export async function inspectPdfPageCount(
  bytes: ArrayBuffer,
  fileName: string,
  signal?: AbortSignal,
): Promise<number> {
  throwIfAborted(signal);
  const check = validatePdfBuffer(bytes, fileName);
  if (!check.valid) {
    throw new SplitPdfError(check.code ?? 'invalid-pdf', check.reason ?? 'Invalid PDF document.', {
      fileName,
    });
  }

  let doc: PDFDocument;
  try {
    doc = await PDFDocument.load(bytes, { ignoreEncryption: false });
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (msg.toLowerCase().includes('encrypt')) {
      throw new SplitPdfError(
        'encrypted-pdf',
        `${fileName} is encrypted or password-protected.`,
        { fileName },
        { cause: err },
      );
    }
    throw new SplitPdfError(
      'invalid-pdf',
      `Could not inspect ${fileName} as a valid PDF.`,
      { fileName },
      { cause: err },
    );
  }

  throwIfAborted(signal);
  const pageCount = doc.getPageCount();
  const limitCheck = validateSourcePageCount(pageCount, fileName, MAX_SPLIT_SOURCE_PAGES);
  if (!limitCheck.valid) {
    throw new SplitPdfError(
      limitCheck.code ?? 'source-page-limit-exceeded',
      limitCheck.reason ?? `PDF exceeds ${MAX_SPLIT_SOURCE_PAGES} pages.`,
      { fileName, pageCount, maxPages: MAX_SPLIT_SOURCE_PAGES },
    );
  }

  return pageCount;
}

export async function splitPdfBuffer(input: SplitPdfInput): Promise<SplitPdfResult> {
  const start = performance.now();
  throwIfAborted(input.signal);

  const check = validatePdfBuffer(input.bytes, input.fileName);
  if (!check.valid) {
    throw new SplitPdfError(check.code ?? 'invalid-pdf', check.reason ?? 'Invalid PDF input.', {
      fileName: input.fileName,
    });
  }

  let srcDoc: PDFDocument;
  try {
    srcDoc = await PDFDocument.load(input.bytes, { ignoreEncryption: false });
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (msg.toLowerCase().includes('encrypt')) {
      throw new SplitPdfError(
        'encrypted-pdf',
        `${input.fileName} is encrypted or password-protected. Unlock it before splitting.`,
        { fileName: input.fileName },
        { cause: err },
      );
    }
    throw new SplitPdfError(
      'invalid-pdf',
      `Could not parse ${input.fileName} as a valid PDF.`,
      { fileName: input.fileName },
      { cause: err },
    );
  }

  throwIfAborted(input.signal);
  const totalPages = srcDoc.getPageCount();
  const sourceLimitCheck = validateSourcePageCount(
    totalPages,
    input.fileName,
    MAX_SPLIT_SOURCE_PAGES,
  );
  if (!sourceLimitCheck.valid) {
    throw new SplitPdfError(
      sourceLimitCheck.code ?? 'source-page-limit-exceeded',
      sourceLimitCheck.reason ?? `PDF exceeds ${MAX_SPLIT_SOURCE_PAGES} pages.`,
      { fileName: input.fileName, pageCount: totalPages, maxPages: MAX_SPLIT_SOURCE_PAGES },
    );
  }

  const stem = baseFileName(input.fileName);
  const chunks: SplitPdfChunk[] = [];

  try {
    if (input.mode === 'extract-range') {
      const parsed = parsePageRanges(
        input.pageRangeInput ?? '',
        totalPages,
        MAX_SPLIT_EXTRACT_PAGES,
      );
      if (!parsed.valid) {
        throw new SplitPdfError(
          parsed.code ?? 'invalid-page-range',
          parsed.reason ?? 'Invalid page range.',
          {
            fileName: input.fileName,
            selectedCount: parsed.selectedCount,
            maxPages: parsed.maxPages ?? MAX_SPLIT_EXTRACT_PAGES,
            reason: parsed.reason,
          },
        );
      }

      const modeCheck = validateSplitModeLimits(
        'extract-range',
        totalPages,
        parsed.pageNumbers.length,
        input.fileName,
      );
      if (!modeCheck.valid) {
        throw new SplitPdfError(
          modeCheck.code ?? 'extract-limit-exceeded',
          modeCheck.reason ?? 'Selected page count exceeds limit.',
          {
            fileName: input.fileName,
            selectedCount: parsed.pageNumbers.length,
            maxPages: MAX_SPLIT_EXTRACT_PAGES,
          },
        );
      }

      throwIfAborted(input.signal);
      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(srcDoc, parsed.indices);
      for (const page of copied) {
        outDoc.addPage(page);
      }
      const bytes = await outDoc.save({ useObjectStreams: true, addDefaultPage: false });
      throwIfAborted(input.signal);
      chunks.push({
        label: `Extracted pages (${parsed.pageNumbers.join(', ')})`,
        outputName: `${stem}-extracted.pdf`,
        pageNumbers: parsed.pageNumbers,
        pageCount: parsed.pageNumbers.length,
        bytes,
        outputSize: bytes.byteLength,
      });
    } else {
      const modeCheck = validateSplitModeLimits(
        'every-page',
        totalPages,
        totalPages,
        input.fileName,
      );
      if (!modeCheck.valid) {
        throw new SplitPdfError(
          modeCheck.code ?? 'every-page-limit-exceeded',
          modeCheck.reason ?? 'Page count exceeds every-page split limit.',
          {
            fileName: input.fileName,
            pageCount: totalPages,
            maxPages: MAX_SPLIT_EVERY_PAGE_OUTPUTS,
          },
        );
      }

      for (let i = 0; i < totalPages; i++) {
        throwIfAborted(input.signal);
        const outDoc = await PDFDocument.create();
        const [copiedPage] = await outDoc.copyPages(srcDoc, [i]);
        outDoc.addPage(copiedPage);
        const bytes = await outDoc.save({ useObjectStreams: true, addDefaultPage: false });
        throwIfAborted(input.signal);
        const pageNum = i + 1;
        chunks.push({
          label: `Page ${pageNum} of ${totalPages}`,
          outputName: `${stem}-page-${pageNum}.pdf`,
          pageNumbers: [pageNum],
          pageCount: 1,
          bytes,
          outputSize: bytes.byteLength,
        });
        if (pageNum % 5 === 0 && pageNum < totalPages) {
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }
    }
  } catch (err) {
    // Ensure partial buffers are dropped immediately on failure or cancellation.
    chunks.length = 0;
    throw err;
  }

  const durationMs = Math.max(1, Math.round(performance.now() - start));
  return {
    sourcePageCount: totalPages,
    chunks,
    durationMs,
  };
}
