/**
 * Authoritative TypeScript types for AHADEX Image to PDF Converter.
 */

export type SupportedImageMime = 'image/jpeg' | 'image/png' | 'image/webp';

export type PageSizeOption = 'a4' | 'letter' | 'legal' | 'fit-to-image';

export type PageOrientationOption = 'auto' | 'portrait' | 'landscape';

export type PageMarginOption = 'none' | 'small' | 'medium' | 'large';

export type ImageFitMode = 'fit' | 'fill';

export type PdfBackgroundMode = 'white' | 'light-gray' | 'black' | 'custom';

export interface PdfConversionConfig {
  readonly pageSize: PageSizeOption;
  readonly orientation: PageOrientationOption;
  readonly margin: PageMarginOption;
  readonly fitMode: ImageFitMode;
  readonly backgroundHex: string;
}

export interface QueuedImageItem {
  readonly id: string;
  readonly file: File;
  readonly name: string;
  readonly size: number;
  readonly mime: SupportedImageMime;
  readonly width: number;
  readonly height: number;
  readonly previewUrl: string;
  readonly isDuplicate: boolean;
}

export type PdfProgressStage =
  | 'preparing'
  | 'validating'
  | 'processing-image'
  | 'embedding'
  | 'generating'
  | 'finalizing'
  | 'ready';

export interface PdfGenerationProgress {
  readonly stage: PdfProgressStage;
  readonly message: string;
  readonly currentIndex?: number;
  readonly totalImages?: number;
  /** Exact 0-100 when deterministic step count is known; null when indeterminate. */
  readonly percent: number | null;
  readonly cancellable: boolean;
}

export interface PdfPageSummary {
  readonly pageNumber: number;
  readonly sourceName: string;
  readonly widthPt: number;
  readonly heightPt: number;
  readonly orientation: 'portrait' | 'landscape';
}

export interface GeneratedPdfResult {
  readonly bytes: Uint8Array;
  readonly outputName: string;
  readonly pageCount: number;
  readonly inputTotalBytes: number;
  readonly outputSize: number;
  readonly durationMs: number;
  readonly pageSummaries: readonly PdfPageSummary[];
}

export type ImageToPdfErrorCode =
  | 'no-images'
  | 'unsupported-file'
  | 'invalid-image'
  | 'corrupted-image'
  | 'decode-failed'
  | 'file-too-large'
  | 'dimensions-too-large'
  | 'batch-too-large'
  | 'memory-limit'
  | 'canvas-failed'
  | 'embedding-failed'
  | 'pdf-generation-failed'
  | 'cancelled'
  | 'unexpected-error';

export class ImageToPdfError extends Error {
  public readonly code: ImageToPdfErrorCode;

  constructor(message: string, code: ImageToPdfErrorCode, options?: { cause?: unknown }) {
    super(message, options);
    this.name = 'ImageToPdfError';
    this.code = code;
  }
}
