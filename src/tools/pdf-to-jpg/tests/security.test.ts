import { describe, expect, it } from 'vitest';
import {
  buildOutputImageFileName,
  dpiToViewportScale,
  isPdfMagicSignature,
  parsePageSelectionRange,
} from '../engine/page-selection';
import { PdfToJpgError } from '../types';

describe('pdf-to-jpg Security & Resource Guardrails', () => {
  it('rejects spoofed non-PDF files via %PDF- magic byte verification', () => {
    expect(isPdfMagicSignature(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a]))).toBe(false);
    expect(isPdfMagicSignature(new TextEncoder().encode('<html/>'))).toBe(false);
    expect(isPdfMagicSignature(new TextEncoder().encode('%PDF-1.4'))).toBe(true);
  });

  it('sanitizes filenames against path traversal and strips unsafe characters', () => {
    const clean = buildOutputImageFileName('../../etc/passwd<script>.pdf', 1, 10, 'jpeg');
    expect(clean).not.toContain('..');
    expect(clean).not.toContain('/');
    expect(clean).not.toContain('<');
    expect(clean).toMatch(/^[A-Za-z0-9_-]+-page-01\.jpg$/);
  });

  it('caps extreme canvas dimensions to prevent tab memory exhaustion', () => {
    const clampedScale = dpiToViewportScale(300, 12_000, 12_000);
    expect(12_000 * clampedScale).toBeLessThanOrEqual(4900);

    // Extreme media box must NOT be raised back to 0.2 by a floor clamp
    const extremeScale = dpiToViewportScale(300, 100_000, 100_000);
    expect(extremeScale).toBeLessThan(0.1);
    expect(100_000 * extremeScale).toBeLessThanOrEqual(4900);
    expect(100_000 * extremeScale * (100_000 * extremeScale)).toBeLessThanOrEqual(24_000_000);

    // Non-positive or non-finite page dimensions must fail cleanly
    expect(() => dpiToViewportScale(150, 0, 500)).toThrowError(PdfToJpgError);
    expect(() => dpiToViewportScale(150, Number.NaN, 500)).toThrowError(PdfToJpgError);
    expect(() => parsePageSelectionRange('1-999', 5)).toThrowError(PdfToJpgError);
  });
});
