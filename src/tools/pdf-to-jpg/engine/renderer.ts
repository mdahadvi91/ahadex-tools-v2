/**
 * Lazy-loaded local PDF.js rasterization engine for AHADEX PDF to JPG Converter.
 * Runs exclusively in browser memory with self-hosted worker assets.
 */

import type { PDFDocumentProxy } from 'pdfjs-dist';
import {
  PdfToJpgError,
  type ImageExportFormat,
  type PdfRenderDpi,
  type PdfThumbnailItem,
  type RenderedPdfPageItem,
} from '../types';
import {
  buildOutputImageFileName,
  dpiToViewportScale,
  isPdfMagicSignature,
} from './page-selection';

let workerConfigured = false;

async function getPdfJsLib() {
  if (typeof window === 'undefined') {
    throw new PdfToJpgError('RENDER_FAILED', 'PDF rasterization requires a browser runtime.');
  }
  const pdfjsLib = await import('pdfjs-dist');
  if (!workerConfigured) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs';
    workerConfigured = true;
  }
  return pdfjsLib;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new PdfToJpgError('RENDER_FAILED', 'Failed to encode rendered page image.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality,
    );
  });
}

function yieldToUi(): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 0);
  });
}

export interface LoadedPdfSession {
  readonly document: PDFDocumentProxy;
  readonly pageCount: number;
  readonly destroy: () => Promise<void>;
}

export async function openPdfDocumentSession(file: File): Promise<LoadedPdfSession> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  if (!isPdfMagicSignature(bytes)) {
    throw new PdfToJpgError('INVALID_PDF_HEADER', 'File does not contain a valid %PDF- header.');
  }

  const pdfjsLib = await getPdfJsLib();
  try {
    const loadingTask = pdfjsLib.getDocument({
      data: bytes,
    });
    const document = await loadingTask.promise;
    if (!document || document.numPages <= 0) {
      await loadingTask.destroy();
      throw new PdfToJpgError('EMPTY_PDF', 'PDF contains zero readable pages.');
    }
    return {
      document,
      pageCount: document.numPages,
      destroy: () => loadingTask.destroy(),
    };
  } catch (err) {
    if (err instanceof PdfToJpgError) throw err;
    const errName = err instanceof Error ? err.name : '';
    const errMsg = err instanceof Error ? err.message : '';
    if (errName === 'PasswordException' || /password/i.test(errMsg)) {
      throw new PdfToJpgError(
        'ENCRYPTED_PDF',
        'Password-protected PDFs cannot be decoded without unlocking first.',
      );
    }
    throw new PdfToJpgError('CORRUPT_PDF', 'Unable to parse PDF structure.');
  }
}

export async function renderPdfThumbnails(
  doc: PDFDocumentProxy,
  options: {
    readonly targetWidthPx?: number;
    readonly signal?: AbortSignal;
    readonly onThumbnail?: (item: PdfThumbnailItem) => void;
  } = {},
): Promise<PdfThumbnailItem[]> {
  const targetWidthPx = options.targetWidthPx ?? 210;
  const items: PdfThumbnailItem[] = [];

  for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber++) {
    if (options.signal?.aborted) {
      throw new PdfToJpgError('CANCELLED', 'Thumbnail loading cancelled.');
    }
    const page = await doc.getPage(pageNumber);
    const baseViewport = page.getViewport({ scale: 1 });
    const thumbScale = Math.max(
      0.15,
      Math.min(1.5, targetWidthPx / Math.max(1, baseViewport.width)),
    );
    const viewport = page.getViewport({ scale: thumbScale });

    const canvas = window.document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      canvas.width = 0;
      canvas.height = 0;
      page.cleanup();
      throw new PdfToJpgError('RENDER_FAILED', 'Canvas 2D context unavailable.');
    }

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    const previewBlob = await canvasToBlob(canvas, 'image/jpeg', 0.78);
    const previewUrl = URL.createObjectURL(previewBlob);

    canvas.width = 0;
    canvas.height = 0;
    page.cleanup();

    const thumb: PdfThumbnailItem = {
      pageNumber,
      widthPt: baseViewport.width,
      heightPt: baseViewport.height,
      previewUrl,
    };
    items.push(thumb);
    options.onThumbnail?.(thumb);

    if (pageNumber % 3 === 0) {
      await yieldToUi();
    }
  }

  return items;
}

export interface ConvertPagesOptions {
  readonly doc: PDFDocumentProxy;
  readonly baseFileName: string;
  readonly selectedPages: readonly number[];
  readonly dpi: PdfRenderDpi;
  readonly format: ImageExportFormat;
  readonly quality: number;
  readonly signal?: AbortSignal;
  readonly onProgress?: (completed: number, total: number, currentPage: number) => void;
}

export async function renderSelectedPdfPages(
  options: ConvertPagesOptions,
): Promise<RenderedPdfPageItem[]> {
  const { doc, baseFileName, selectedPages, dpi, format, quality, signal, onProgress } = options;
  const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
  const clampedQuality = Math.min(0.98, Math.max(0.5, quality / 100));
  const results: RenderedPdfPageItem[] = [];

  for (let i = 0; i < selectedPages.length; i++) {
    if (signal?.aborted) {
      throw new PdfToJpgError('CANCELLED', 'PDF conversion cancelled.');
    }

    const pageNumber = selectedPages[i];
    onProgress?.(i, selectedPages.length, pageNumber);

    const page = await doc.getPage(pageNumber);
    const baseViewport = page.getViewport({ scale: 1 });
    const renderScale = dpiToViewportScale(dpi, baseViewport.width, baseViewport.height);
    const viewport = page.getViewport({ scale: renderScale });

    const canvas = window.document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(viewport.width));
    canvas.height = Math.max(1, Math.round(viewport.height));

    const ctx = canvas.getContext('2d', { alpha: format === 'png' });
    if (!ctx) {
      canvas.width = 0;
      canvas.height = 0;
      page.cleanup();
      throw new PdfToJpgError('RENDER_FAILED', 'Canvas 2D context unavailable.');
    }

    // Paint solid white paper background for opaque JPGs and crisp readability
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport, canvas }).promise;
    const blob = await canvasToBlob(
      canvas,
      mimeType,
      format === 'jpeg' ? clampedQuality : undefined,
    );

    const widthPx = canvas.width;
    const heightPx = canvas.height;
    canvas.width = 0;
    canvas.height = 0;
    page.cleanup();

    const objectUrl = URL.createObjectURL(blob);
    results.push({
      pageNumber,
      fileName: buildOutputImageFileName(baseFileName, pageNumber, doc.numPages, format),
      mimeType,
      widthPx,
      heightPx,
      sizeBytes: blob.size,
      blob,
      objectUrl,
    });

    onProgress?.(i + 1, selectedPages.length, pageNumber);
    await yieldToUi();
  }

  return results;
}
