/**
 * Browser-side PDF merging engine built on pdf-lib with upfront page-count limits.
 */

import { PDFDocument } from 'pdf-lib';
import type { MergePdfOptions, MergePdfResult, MergeSourceInput } from '../types';
import {
  MAX_MERGED_PAGES,
  MergePdfError,
  validateMergeInputs,
  validateSingleMergeBuffer,
  validateTotalMergedPages,
} from './validation';

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new MergePdfError('aborted', 'PDF merging was cancelled.');
  }
}

async function loadPdfForMerge(
  source: MergeSourceInput,
  signal?: AbortSignal,
): Promise<{ doc: PDFDocument; pageCount: number }> {
  throwIfAborted(signal);
  try {
    const doc = await PDFDocument.load(source.bytes, { ignoreEncryption: false });
    const pageCount = doc.getPageCount();
    if (pageCount < 1) {
      throw new MergePdfError(
        'invalid-pdf',
        `${source.fileName} does not contain any readable PDF pages.`,
        { fileName: source.fileName },
      );
    }
    return { doc, pageCount };
  } catch (err) {
    if (err instanceof MergePdfError) {
      throw err;
    }
    const msg = err instanceof Error ? err.message : '';
    if (msg.toLowerCase().includes('encrypt')) {
      throw new MergePdfError(
        'encrypted-pdf',
        `${source.fileName} is encrypted or password-protected. Unlock it before merging.`,
        { fileName: source.fileName },
        { cause: err },
      );
    }
    throw new MergePdfError(
      'invalid-pdf',
      `Could not parse ${source.fileName} as a readable PDF.`,
      { fileName: source.fileName },
      { cause: err },
    );
  }
}

export async function inspectMergePdfPageCount(
  bytes: ArrayBuffer,
  fileName: string,
  signal?: AbortSignal,
): Promise<number> {
  const singleCheck = validateSingleMergeBuffer({ fileName, bytes });
  if (!singleCheck.valid) {
    throw new MergePdfError(
      singleCheck.code ?? 'invalid-pdf',
      singleCheck.reason ?? 'Invalid PDF file.',
      singleCheck.details,
    );
  }
  const { pageCount } = await loadPdfForMerge({ fileName, bytes }, signal);
  return pageCount;
}

export async function mergePdfBuffers(
  sources: readonly MergeSourceInput[],
  options: MergePdfOptions = {},
): Promise<MergePdfResult> {
  const start = performance.now();
  throwIfAborted(options.signal);

  const validation = validateMergeInputs(sources);
  if (!validation.valid) {
    throw new MergePdfError(
      validation.code ?? 'invalid-pdf',
      validation.reason ?? 'Invalid PDF merge inputs.',
      validation.details,
    );
  }

  // Pass 1: Read every source PDF and count total pages BEFORE calling copyPages().
  const loadedSources: Array<{ doc: PDFDocument; pageCount: number }> = [];
  const pageCounts: number[] = [];
  let inputTotalBytes = 0;

  try {
    for (const source of sources) {
      throwIfAborted(options.signal);
      inputTotalBytes += source.bytes.byteLength;
      const loaded = await loadPdfForMerge(source, options.signal);
      loadedSources.push(loaded);
      pageCounts.push(loaded.pageCount);
    }

    const pageCheck = validateTotalMergedPages(pageCounts, MAX_MERGED_PAGES);
    if (!pageCheck.valid) {
      loadedSources.length = 0;
      throw new MergePdfError(
        'page-limit-exceeded',
        pageCheck.reason ??
          `Combined total of ${pageCheck.totalPages} pages exceeds the ${MAX_MERGED_PAGES}-page limit.`,
        { totalPages: pageCheck.totalPages, maxPages: MAX_MERGED_PAGES },
      );
    }

    // Pass 2: Only after passing total page limit check, allocate output document and copyPages().
    const mergedPdf = await PDFDocument.create();
    for (const loaded of loadedSources) {
      throwIfAborted(options.signal);
      const pageIndices = loaded.doc.getPageIndices();
      const copiedPages = await mergedPdf.copyPages(loaded.doc, pageIndices);
      for (const page of copiedPages) {
        mergedPdf.addPage(page);
      }
    }

    throwIfAborted(options.signal);
    const bytes = await mergedPdf.save({
      useObjectStreams: true,
      addDefaultPage: false,
      objectsPerTick: 50,
    });
    throwIfAborted(options.signal);

    const durationMs = Math.max(1, Math.round(performance.now() - start));

    return {
      bytes,
      sourceCount: sources.length,
      totalPages: pageCheck.totalPages,
      inputTotalBytes,
      outputSize: bytes.byteLength,
      durationMs,
    };
  } catch (err) {
    loadedSources.length = 0;
    throw err;
  }
}
