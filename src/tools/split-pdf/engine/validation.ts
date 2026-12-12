/**
 * Page-range parsing, PDF buffer validation, and resource-limit helpers for Split PDF.
 */

import type { SplitMode, SplitPdfErrorCode } from '../types';

export const MAX_PDF_BYTES = 50 * 1024 * 1024;
export const MAX_SPLIT_SOURCE_PAGES = 200;
export const MAX_SPLIT_EVERY_PAGE_OUTPUTS = 50;
export const MAX_SPLIT_EXTRACT_PAGES = 100;

const PDF_HEADER = '%PDF-';

export interface SplitPdfErrorDetails {
  readonly fileName?: string;
  readonly pageCount?: number;
  readonly selectedCount?: number;
  readonly maxPages?: number;
  readonly reason?: string;
}

export class SplitPdfError extends Error {
  readonly code: SplitPdfErrorCode;
  readonly details: SplitPdfErrorDetails;

  constructor(
    code: SplitPdfErrorCode,
    message: string,
    details: SplitPdfErrorDetails = {},
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = 'SplitPdfError';
    this.code = code;
    this.details = details;
  }
}

export interface RangeParseResult {
  valid: boolean;
  /** Zero-based unique page indices sorted cleanly. */
  indices: number[];
  /** Human-readable 1-based page numbers matching user selection order. */
  pageNumbers: number[];
  code?: SplitPdfErrorCode;
  selectedCount?: number;
  maxPages?: number;
  reason?: string;
}

export function validatePdfBuffer(
  bytes: ArrayBuffer,
  fileName = 'document.pdf',
): { valid: boolean; code?: SplitPdfErrorCode; reason?: string } {
  if (!bytes || bytes.byteLength === 0) {
    return { valid: false, code: 'empty-file', reason: `${fileName} is empty.` };
  }
  if (bytes.byteLength > MAX_PDF_BYTES) {
    return {
      valid: false,
      code: 'file-too-large',
      reason: `${fileName} exceeds the 50 MB size limit.`,
    };
  }
  const header = new TextDecoder('ascii', { fatal: false }).decode(
    new Uint8Array(bytes, 0, Math.min(bytes.byteLength, 1024)),
  );
  if (!header.includes(PDF_HEADER)) {
    return {
      valid: false,
      code: 'invalid-pdf',
      reason: `${fileName} is not a valid PDF file.`,
    };
  }
  return { valid: true };
}

export function validateSourcePageCount(
  pageCount: number,
  fileName = 'document.pdf',
  maxPages: number = MAX_SPLIT_SOURCE_PAGES,
): { valid: boolean; code?: SplitPdfErrorCode; reason?: string } {
  if (!Number.isInteger(pageCount) || pageCount < 1) {
    return {
      valid: false,
      code: 'invalid-pdf',
      reason: `${fileName} does not contain any readable PDF pages.`,
    };
  }
  if (pageCount > maxPages) {
    return {
      valid: false,
      code: 'source-page-limit-exceeded',
      reason: `${fileName} has ${pageCount} pages, which exceeds the ${maxPages}-page limit for Split PDF.`,
    };
  }
  return { valid: true };
}

export function validateSplitModeLimits(
  mode: SplitMode,
  totalPages: number,
  selectedPagesCount: number,
  fileName = 'document.pdf',
): { valid: boolean; code?: SplitPdfErrorCode; reason?: string } {
  const sourceCheck = validateSourcePageCount(totalPages, fileName);
  if (!sourceCheck.valid) {
    return sourceCheck;
  }

  if (mode === 'every-page' && totalPages > MAX_SPLIT_EVERY_PAGE_OUTPUTS) {
    return {
      valid: false,
      code: 'every-page-limit-exceeded',
      reason: `Split every page supports up to ${MAX_SPLIT_EVERY_PAGE_OUTPUTS} pages at once, but ${fileName} has ${totalPages} pages. Switch to Custom Page Range (up to ${MAX_SPLIT_EXTRACT_PAGES} pages per export).`,
    };
  }

  if (mode === 'extract-range' && selectedPagesCount > MAX_SPLIT_EXTRACT_PAGES) {
    return {
      valid: false,
      code: 'extract-limit-exceeded',
      reason: `Selected ${selectedPagesCount} pages for extraction, which exceeds the ${MAX_SPLIT_EXTRACT_PAGES}-page limit per output PDF.`,
    };
  }

  return { valid: true };
}

/**
 * Parses a 1-based range string like "1-3, 5, 7-8" against totalPages and maxSelectablePages.
 */
export function parsePageRanges(
  rawInput: string,
  totalPages: number,
  maxSelectablePages: number = MAX_SPLIT_EXTRACT_PAGES,
): RangeParseResult {
  if (totalPages < 1) {
    return {
      valid: false,
      indices: [],
      pageNumbers: [],
      code: 'invalid-page-range',
      reason: 'Document has no pages.',
    };
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      indices: [],
      pageNumbers: [],
      code: 'invalid-page-range',
      reason: `Enter a page number or range between 1 and ${totalPages} (for example: 1-${Math.min(2, totalPages)}).`,
    };
  }

  const tokens = trimmed
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    return {
      valid: false,
      indices: [],
      pageNumbers: [],
      code: 'invalid-page-range',
      reason: 'No valid page numbers found.',
    };
  }

  const seen = new Set<number>();
  const pageNumbers: number[] = [];

  for (const token of tokens) {
    if (/^\d+$/.test(token)) {
      const page = Number.parseInt(token, 10);
      if (page < 1 || page > totalPages) {
        return {
          valid: false,
          indices: [],
          pageNumbers: [],
          code: 'invalid-page-range',
          reason: `Page ${page} is out of range (document has ${totalPages} page${totalPages === 1 ? '' : 's'}).`,
        };
      }
      if (!seen.has(page)) {
        seen.add(page);
        pageNumbers.push(page);
        if (pageNumbers.length > maxSelectablePages) {
          return {
            valid: false,
            indices: [],
            pageNumbers: [],
            code: 'extract-limit-exceeded',
            selectedCount: pageNumbers.length,
            maxPages: maxSelectablePages,
            reason: `Selected more than the maximum ${maxSelectablePages} pages allowed per extracted PDF.`,
          };
        }
      }
      continue;
    }

    const rangeMatch = /^(\d+)\s*-\s*(\d+)$/.exec(token);
    if (!rangeMatch) {
      return {
        valid: false,
        indices: [],
        pageNumbers: [],
        code: 'invalid-page-range',
        reason: `Invalid range syntax "${token}". Use numbers or ranges like 1-3, 5.`,
      };
    }

    const start = Number.parseInt(rangeMatch[1], 10);
    const end = Number.parseInt(rangeMatch[2], 10);

    if (start < 1 || end > totalPages || start > end) {
      return {
        valid: false,
        indices: [],
        pageNumbers: [],
        code: 'invalid-page-range',
        reason: `Range "${token}" is invalid for a ${totalPages}-page PDF.`,
      };
    }

    for (let p = start; p <= end; p++) {
      if (!seen.has(p)) {
        seen.add(p);
        pageNumbers.push(p);
      }
    }

    if (pageNumbers.length > maxSelectablePages) {
      return {
        valid: false,
        indices: [],
        pageNumbers: [],
        code: 'extract-limit-exceeded',
        selectedCount: pageNumbers.length,
        maxPages: maxSelectablePages,
        reason: `Selected ${pageNumbers.length} pages for extraction, which exceeds the ${maxSelectablePages}-page limit per output PDF.`,
      };
    }
  }

  return {
    valid: true,
    indices: pageNumbers.map((p) => p - 1),
    pageNumbers,
  };
}
