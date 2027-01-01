/**
 * Validation helpers and resource limits for Merge PDF source lists.
 */

import type { MergePdfErrorCode } from '../types';

export const MIN_MERGE_FILES = 2;
export const MAX_MERGE_FILES = 20;
export const MAX_PDF_BYTES = 50 * 1024 * 1024;
export const MAX_BATCH_BYTES = 200 * 1024 * 1024;
export const MAX_MERGED_PAGES = 200;

export interface MergePdfErrorDetails {
  readonly fileName?: string;
  readonly totalPages?: number;
  readonly maxPages?: number;
  readonly maxFiles?: number;
}

export class MergePdfError extends Error {
  readonly code: MergePdfErrorCode;
  readonly details: MergePdfErrorDetails;

  constructor(
    code: MergePdfErrorCode,
    message: string,
    details: MergePdfErrorDetails = {},
    options?: ErrorOptions,
  ) {
    super(message, options);
    this.name = 'MergePdfError';
    this.code = code;
    this.details = details;
  }
}

export interface MergeValidationResult {
  valid: boolean;
  code?: MergePdfErrorCode;
  reason?: string;
  details?: MergePdfErrorDetails;
}

export function validateSingleMergeBuffer(item: {
  fileName: string;
  bytes: ArrayBuffer;
}): MergeValidationResult {
  if (!item.bytes || item.bytes.byteLength === 0) {
    return {
      valid: false,
      code: 'empty-file',
      reason: `${item.fileName} is empty.`,
      details: { fileName: item.fileName },
    };
  }
  if (item.bytes.byteLength > MAX_PDF_BYTES) {
    return {
      valid: false,
      code: 'file-too-large',
      reason: `${item.fileName} exceeds the 50 MB per-file limit.`,
      details: { fileName: item.fileName },
    };
  }
  const headLen = Math.min(item.bytes.byteLength, 1024);
  const head = new Uint8Array(item.bytes, 0, headLen);
  let hasPdfHeader = false;
  for (let i = 0; i <= headLen - 5; i++) {
    if (
      head[i] === 0x25 && // '%'
      head[i + 1] === 0x50 && // 'P'
      head[i + 2] === 0x44 && // 'D'
      head[i + 3] === 0x46 && // 'F'
      head[i + 4] === 0x2d // '-'
    ) {
      hasPdfHeader = true;
      break;
    }
  }
  if (!hasPdfHeader) {
    return {
      valid: false,
      code: 'invalid-pdf',
      reason: `${item.fileName} is not a valid PDF document.`,
      details: { fileName: item.fileName },
    };
  }
  return { valid: true };
}

export function validateMergeInputs(
  inputs: readonly { fileName: string; bytes: ArrayBuffer }[],
): MergeValidationResult {
  if (inputs.length < MIN_MERGE_FILES) {
    return {
      valid: false,
      code: 'min-files',
      reason: 'Select at least 2 PDF files to merge.',
    };
  }
  if (inputs.length > MAX_MERGE_FILES) {
    return {
      valid: false,
      code: 'max-files',
      reason: `You can merge up to ${MAX_MERGE_FILES} PDF files at once.`,
      details: { maxFiles: MAX_MERGE_FILES },
    };
  }

  let totalBytes = 0;
  for (const item of inputs) {
    const single = validateSingleMergeBuffer(item);
    if (!single.valid) {
      return single;
    }
    totalBytes += item.bytes.byteLength;
  }

  if (totalBytes > MAX_BATCH_BYTES) {
    return {
      valid: false,
      code: 'batch-too-large',
      reason: 'Total selected batch size exceeds the 200 MB limit.',
    };
  }

  return { valid: true };
}

export function validateTotalMergedPages(
  pageCounts: readonly number[],
  maxPages: number = MAX_MERGED_PAGES,
): { valid: boolean; totalPages: number; maxPages: number; reason?: string } {
  const totalPages = pageCounts.reduce((sum, count) => sum + count, 0);
  if (totalPages > maxPages) {
    return {
      valid: false,
      totalPages,
      maxPages,
      reason: `Combined total of ${totalPages} pages exceeds the ${maxPages}-page limit for Merge PDF.`,
    };
  }
  return { valid: true, totalPages, maxPages };
}
