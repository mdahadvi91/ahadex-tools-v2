import { describe, expect, it } from 'vitest';
import {
  buildOutputImageFileName,
  dpiToViewportScale,
  formatPageSelectionRange,
  isPdfMagicSignature,
  parsePageSelectionRange,
} from '../engine/page-selection';
import { PdfToJpgError } from '../types';

describe('PDF to JPG Engine Unit Tests', () => {
  it('verifies %PDF- binary magic header cleanly', () => {
    const valid = new TextEncoder().encode('%PDF-1.7\n%...');
    expect(isPdfMagicSignature(valid)).toBe(true);

    const invalid = new TextEncoder().encode('PNG\r\nnot-a-pdf');
    expect(isPdfMagicSignature(invalid)).toBe(false);
  });

  it('parses and formats page ranges cleanly', () => {
    expect(parsePageSelectionRange('1, 3-5, 8', 10)).toEqual([1, 3, 4, 5, 8]);
    expect(formatPageSelectionRange([1, 3, 4, 5, 8])).toBe('1, 3-5, 8');
    expect(parsePageSelectionRange('', 3)).toEqual([1, 2, 3]);

    expect(() => parsePageSelectionRange('2-9', 5)).toThrowError(PdfToJpgError);
    expect(() => parsePageSelectionRange('abc', 5)).toThrowError(PdfToJpgError);
  });

  it('clamps DPI scale safely against oversized canvas bounds and builds clean names', () => {
    const letterScale = dpiToViewportScale(300, 612, 792);
    expect(Math.abs(letterScale - 300 / 72)).toBeLessThan(0.001);

    const hugeScale = dpiToViewportScale(300, 5000, 5000);
    expect(5000 * hugeScale).toBeLessThanOrEqual(4900);

    expect(buildOutputImageFileName('My Report (Final).pdf', 3, 12, 'jpeg')).toBe(
      'My-Report-Final-page-03.jpg',
    );
    expect(buildOutputImageFileName('slides.pdf', 1, 5, 'png')).toBe('slides-page-01.png');
  });
});
