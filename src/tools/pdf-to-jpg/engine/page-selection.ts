/**
 * Pure PDF validation, page-range parsing, DPI clamping, and output naming
 * helpers for AHADEX PDF to JPG Converter.
 */

import { PdfToJpgError, type ImageExportFormat, type PdfRenderDpi } from '../types';

const MAX_SAFE_EDGE_PX = 8192;
const MAX_SAFE_CANVAS_PIXELS = 24_000_000;

/**
 * Verifies the `%PDF-` binary header signature within the first 1024 bytes.
 */
export function isPdfMagicSignature(bytes: Uint8Array): boolean {
  const limit = Math.min(bytes.length, 1024);
  for (let i = 0; i <= limit - 5; i++) {
    if (
      bytes[i] === 0x25 && // %
      bytes[i + 1] === 0x50 && // P
      bytes[i + 2] === 0x44 && // D
      bytes[i + 3] === 0x46 && // F
      bytes[i + 4] === 0x2d // -
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Parses a human page range string such as "1, 3-5, 8" into sorted unique
 * 1-based page numbers bounded by [1, totalPages].
 */
export function parsePageSelectionRange(rawInput: string, totalPages: number): number[] {
  if (!Number.isInteger(totalPages) || totalPages <= 0) {
    throw new PdfToJpgError('EMPTY_PDF', 'Document has zero pages.');
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  const selected = new Set<number>();
  const segments = trimmed
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (segments.length === 0) {
    throw new PdfToJpgError('INVALID_PAGE_RANGE', 'Page range cannot be empty.');
  }

  for (const segment of segments) {
    if (/^\d+$/.test(segment)) {
      const page = Number(segment);
      if (page < 1 || page > totalPages) {
        throw new PdfToJpgError('INVALID_PAGE_RANGE', `Page ${page} is outside 1–${totalPages}.`);
      }
      selected.add(page);
      continue;
    }

    const rangeMatch = /^(\d+)\s*-\s*(\d+)$/.exec(segment);
    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);
      if (start < 1 || end > totalPages || start > end) {
        throw new PdfToJpgError(
          'INVALID_PAGE_RANGE',
          `Range "${segment}" is invalid for ${totalPages} pages.`,
        );
      }
      for (let p = start; p <= end; p++) {
        selected.add(p);
      }
      continue;
    }

    throw new PdfToJpgError('INVALID_PAGE_RANGE', `Invalid page syntax "${segment}".`);
  }

  return Array.from(selected).sort((a, b) => a - b);
}

/**
 * Formats selected 1-based page numbers into compact ranges (e.g. "1-3, 5").
 */
export function formatPageSelectionRange(pages: readonly number[]): string {
  if (pages.length === 0) return '';
  const sorted = Array.from(new Set(pages)).sort((a, b) => a - b);
  const ranges: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const curr = sorted[i];
    if (curr === prev + 1) {
      prev = curr;
      continue;
    }
    ranges.push(start === prev ? String(start) : `${start}-${prev}`);
    start = curr;
    prev = curr;
  }
  ranges.push(start === prev ? String(start) : `${start}-${prev}`);
  return ranges.join(', ');
}

/**
 * Computes a viewport scale for target DPI while safely clamping against
 * excessive canvas allocations on oversized PDF media boxes.
 */
export function dpiToViewportScale(
  dpi: PdfRenderDpi,
  pageWidthPt: number,
  pageHeightPt: number,
): number {
  if (!Number.isFinite(dpi) || dpi <= 0) {
    throw new PdfToJpgError('RENDER_FAILED', 'Render DPI must be a positive finite number.');
  }
  if (
    !Number.isFinite(pageWidthPt) ||
    !Number.isFinite(pageHeightPt) ||
    pageWidthPt <= 0 ||
    pageHeightPt <= 0
  ) {
    throw new PdfToJpgError('RENDER_FAILED', 'PDF page dimensions must be positive finite values.');
  }

  const desiredScale = dpi / 72;
  const edgeClamp = Math.min(MAX_SAFE_EDGE_PX / pageWidthPt, MAX_SAFE_EDGE_PX / pageHeightPt);
  const areaClamp = Math.sqrt(MAX_SAFE_CANVAS_PIXELS / (pageWidthPt * pageHeightPt));

  const safeScale = Math.min(desiredScale, edgeClamp, areaClamp);
  if (!Number.isFinite(safeScale) || safeScale <= 0) {
    throw new PdfToJpgError('RENDER_FAILED', 'PDF page dimensions exceed safe canvas limits.');
  }

  return safeScale;
}

export function buildOutputImageFileName(
  basePdfName: string,
  pageNumber: number,
  totalPages: number,
  format: ImageExportFormat,
): string {
  const stem =
    basePdfName
      .replace(/\.pdf$/i, '')
      .replace(/[^a-zA-Z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'document';
  const digits = Math.max(2, String(totalPages).length);
  const padded = String(pageNumber).padStart(digits, '0');
  const ext = format === 'png' ? 'png' : 'jpg';
  return `${stem}-page-${padded}.${ext}`;
}
