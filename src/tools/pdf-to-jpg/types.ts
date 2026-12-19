/**
 * Type contracts for AHADEX PDF to JPG Converter.
 */

export type ImageExportFormat = 'jpeg' | 'png';

export type PdfRenderDpi = 72 | 150 | 200 | 300;

export const MAX_PDF_TO_JPG_PAGES = 100;

export type PdfToJpgErrorCode =
  | 'INVALID_PDF_HEADER'
  | 'ENCRYPTED_PDF'
  | 'CORRUPT_PDF'
  | 'EMPTY_PDF'
  | 'PAGE_LIMIT_EXCEEDED'
  | 'INVALID_PAGE_RANGE'
  | 'CANCELLED'
  | 'RENDER_FAILED';

export class PdfToJpgError extends Error {
  readonly code: PdfToJpgErrorCode;

  constructor(code: PdfToJpgErrorCode, message: string) {
    super(message);
    this.name = 'PdfToJpgError';
    this.code = code;
  }
}

export interface PdfThumbnailItem {
  readonly pageNumber: number;
  readonly widthPt: number;
  readonly heightPt: number;
  readonly previewUrl: string;
}

export interface RenderedPdfPageItem {
  readonly pageNumber: number;
  readonly fileName: string;
  readonly mimeType: string;
  readonly widthPx: number;
  readonly heightPx: number;
  readonly sizeBytes: number;
  readonly blob: Blob;
  readonly objectUrl: string;
}
