import { describe, expect, it } from 'vitest';
import { FAQ, HOW_IT_WORKS, SECTIONS } from '../content';
import { analyzeText } from '../engine';
import { buildSchema } from '../schema';

describe('word-counter performance & size budgets', () => {
  it('analyzes a 50,000-word multilingual document well under 1200ms', () => {
    const block = 'Privacy browser utility word count analysis বাংলা পরীক্ষা تجربة عربية.\n';
    const largeText = block.repeat(5000);
    const start = performance.now();
    const res = analyzeText(largeText);
    const elapsed = performance.now() - start;

    expect(res.words).toBe(50_000);
    expect(elapsed).toBeLessThan(1200);
  });

  it('keeps content and schema payloads compact', () => {
    const contentJson = JSON.stringify({ SECTIONS, FAQ, HOW_IT_WORKS });
    const schemaJson = JSON.stringify(buildSchema('https://ahadex.online', 'en'));
    expect(contentJson.length).toBeLessThan(50 * 1024);
    expect(schemaJson.length).toBeLessThan(30 * 1024);
  });
});
