import { describe, expect, it } from 'vitest';
import { FAQ, HOW_IT_WORKS, SECTIONS } from '../content';
import { evaluateExpression } from '../engine/index';
import { buildSchema } from '../schema';

describe('scientific-calculator performance & size budgets', () => {
  it('evaluates 2,000 complex trigonometric & logarithmic expressions under 250ms', () => {
    const start = performance.now();
    for (let i = 1; i <= 2000; i++) {
      evaluateExpression(`sin(${i % 89}) + log(${i + 10}) * sqrt(${i})`, { angleMode: 'DEG' });
    }
    expect(performance.now() - start).toBeLessThan(250);
  });

  it('keeps content and schema payloads compact', () => {
    const contentJson = JSON.stringify({ SECTIONS, FAQ, HOW_IT_WORKS });
    const schemaJson = JSON.stringify(buildSchema('https://ahadex.online', 'en'));
    expect(contentJson.length).toBeLessThan(50 * 1024);
    expect(schemaJson.length).toBeLessThan(30 * 1024);
  });
});
