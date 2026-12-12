/**
 * Shared types for the Split PDF tool.
 */

export type SplitMode = 'extract-range' | 'every-page';

export type SplitPdfErrorCode =
  | 'empty-file'
  | 'file-too-large'
  | 'invalid-pdf'
  | 'encrypted-pdf'
  | 'source-page-limit-exceeded'
  | 'every-page-limit-exceeded'
  | 'extract-limit-exceeded'
  | 'invalid-page-range'
  | 'aborted';

export interface SplitPdfInput {
  bytes: ArrayBuffer;
  fileName: string;
  mode: SplitMode;
  pageRangeInput?: string;
  signal?: AbortSignal;
}

export interface SplitPdfChunk {
  label: string;
  outputName: string;
  pageNumbers: readonly number[];
  pageCount: number;
  bytes: Uint8Array;
  outputSize: number;
}

export interface SplitPdfResult {
  sourcePageCount: number;
  chunks: readonly SplitPdfChunk[];
  durationMs: number;
}
