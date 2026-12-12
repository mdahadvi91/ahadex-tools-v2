/**
 * Shared types for the Merge PDF tool.
 */

export type MergePdfErrorCode =
  | 'min-files'
  | 'max-files'
  | 'empty-file'
  | 'file-too-large'
  | 'batch-too-large'
  | 'invalid-pdf'
  | 'encrypted-pdf'
  | 'page-limit-exceeded'
  | 'aborted';

export interface MergeSourceInput {
  fileName: string;
  bytes: ArrayBuffer;
}

export interface MergePdfOptions {
  signal?: AbortSignal;
}

export interface MergePdfResult {
  bytes: Uint8Array;
  sourceCount: number;
  totalPages: number;
  inputTotalBytes: number;
  outputSize: number;
  durationMs: number;
}
