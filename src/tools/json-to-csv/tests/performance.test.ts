/**
 * Performance and content size tests for AHADEX JSON to CSV Converter.
 */

import { describe, it, expect } from 'vitest';
import { convertJsonToCsv, formatCsvCell, validateAndParseJsonInput } from '../engine';
import { SECTIONS, FAQ, HOW_IT_WORKS } from '../content';
import { buildSchema } from '../schema';
import { formatBytes } from '../types';

function bench(fn: () => void, iterations: number): number {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) fn();
  return performance.now() - start;
}

describe('json-to-csv pure engine performance', () => {
  it('converts a 2,500-row nested multilingual JSON dataset well under 400ms', () => {
    const records = Array.from({ length: 2500 }, (_, i) => ({
      id: i + 1,
      customer: {
        name: `User ${i}`,
        city: i % 2 === 0 ? 'ঢাকা' : 'Chattogram',
      },
      amount: i * 10.5,
      note: i % 3 === 0 ? 'Call, confirm "order"' : 'Standard',
    }));
    const raw = JSON.stringify(records);

    const start = performance.now();
    const result = convertJsonToCsv(raw);
    const elapsed = performance.now() - start;

    expect(result.stats.rowCount).toBe(2500);
    expect(result.stats.truncatedPreview).toBe(true);
    expect(result.previewRows.length).toBe(100);
    expect(elapsed).toBeLessThan(400);
  });

  it('formatCsvCell handles 10,000 calls under 100ms', () => {
    const elapsed = bench(() => formatCsvCell('hello, "world"', ',', true), 10_000);
    expect(elapsed).toBeLessThan(100);
  });

  it('validateAndParseJsonInput and formatBytes execute swiftly', () => {
    const sample = '{"ok":true,"nested":{"count":42}}';
    const parseMs = bench(() => validateAndParseJsonInput(sample), 1000);
    const bytesMs = bench(() => formatBytes(2048 * 1024), 10_000);
    expect(parseMs).toBeLessThan(150);
    expect(bytesMs).toBeLessThan(100);
  });
});

describe('json-to-csv content and schema byte budgets', () => {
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
