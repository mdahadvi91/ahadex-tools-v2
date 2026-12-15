import { describe, expect, it } from 'vitest';
import { FAQ, HOW_IT_WORKS, SECTIONS } from '../content';
import {
  dpiToViewportScale,
  formatPageSelectionRange,
  parsePageSelectionRange,
} from '../engine/page-selection';
import { buildSchema } from '../schema';

describe('pdf-to-jpg performance & size budgets', () => {
  it('parses and formats 1,000 multi-range page selections under 100ms', () => {
    const start = performance.now();
    for (let i = 0; i < 1000; i++) {
      const pages = parsePageSelectionRange('1-25, 30, 35-60, 75-100', 120);
      formatPageSelectionRange(pages);
      dpiToViewportScale(300, 612, 792);
    }
    expect(performance.now() - start).toBeLessThan(100);
  });

  it('keeps content and schema payloads compact', () => {
    const contentJson = JSON.stringify({ SECTIONS, FAQ, HOW_IT_WORKS });
    const schemaJson = JSON.stringify(buildSchema('https://ahadex.online', 'en'));
    expect(contentJson.length).toBeLessThan(50 * 1024);
    expect(schemaJson.length).toBeLessThan(30 * 1024);
  });
});
