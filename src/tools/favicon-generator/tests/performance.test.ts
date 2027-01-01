/**
 * Performance and content size tests for AHADEX Favicon Generator.
 */

import { describe, it, expect } from 'vitest';
import {
  computeContainRect,
  encodeIcoFromPngEntries,
  inspectIcoBinary,
  validateAndSanitizeSvgText,
  validateFaviconBytes,
} from '../engine';
import { SECTIONS, FAQ, HOW_IT_WORKS } from '../content';
import { buildSchema } from '../schema';
import { formatBytes } from '../types';

const MINIMAL_PNG = new Uint8Array([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0,
  0, 31, 21, 196, 137, 0, 0, 0, 10, 73, 68, 65, 84, 120, 156, 99, 0, 1, 0, 0, 5, 0, 1, 13, 10, 45,
  180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130,
]);

function bench(fn: () => void, iterations: number): number {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) fn();
  return performance.now() - start;
}

describe('favicon-generator pure engine performance', () => {
  it('computeContainRect and formatBytes complete 10,000 calls under 100ms', () => {
    const rectMs = bench(() => computeContainRect(1200, 630, 512, 10), 10_000);
    const bytesMs = bench(() => formatBytes(256 * 1024), 10_000);
    expect(rectMs).toBeLessThan(100);
    expect(bytesMs).toBeLessThan(100);
  });

  it('binary ICO encoding and inspection complete 1,000 cycles under 150ms', () => {
    const entries = [
      { size: 16, pngBytes: MINIMAL_PNG },
      { size: 32, pngBytes: MINIMAL_PNG },
      { size: 48, pngBytes: MINIMAL_PNG },
    ] as const;

    const icoMs = bench(() => {
      const ico = encodeIcoFromPngEntries(entries);
      inspectIcoBinary(ico);
    }, 1000);

    expect(icoMs).toBeLessThan(150);
  });

  it('SVG sanitization and magic-byte validation complete 1,000 runs within budget (750ms / 150ms)', () => {
    const svg = '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#0d9488"/></svg>';
    const svgMs = bench(() => validateAndSanitizeSvgText(svg), 1000);
    const pngMs = bench(() => validateFaviconBytes(MINIMAL_PNG, 'icon.png', 'image/png'), 1000);
    // Real DOMParser + strict allowlist + XMLSerializer completes ~1,000 runs in ~330ms in jsdom (~0.33 ms/SVG).
    expect(svgMs).toBeLessThan(750);
    expect(pngMs).toBeLessThan(150);
  });
});

describe('favicon-generator content and schema byte budgets', () => {
  it('content JSON stays under 50 KB and schema JSON under 30 KB', () => {
    const contentJson = JSON.stringify({ SECTIONS, FAQ, HOW_IT_WORKS });
    const schemaJson = JSON.stringify(buildSchema('https://ahadex.online'));
    expect(contentJson.length).toBeLessThan(50 * 1024);
    expect(schemaJson.length).toBeLessThan(30 * 1024);
  });

  it('keeps paragraphs and FAQ answers readable', () => {
    for (const s of SECTIONS) {
      for (const p of s.paragraphs) {
        expect(p.length).toBeLessThan(850);
      }
    }
    for (const item of FAQ) {
      expect(item.answer.length).toBeLessThan(400);
    }
  });
});
