import { describe, expect, it } from 'vitest';
import { FAQ, HOW_IT_WORKS, SECTIONS } from '../content';
import { addSecondsToRemainingMs, computeCompletionPercent } from '../engine';
import { buildSchema } from '../schema';
import { computeCountdownRemainingMs, formatDurationMs } from '../../../lib/timing';

describe('online-timer performance & size budgets', () => {
  it('computes 25,000 countdown ticks cleanly under 100ms', () => {
    const start = performance.now();
    for (let i = 0; i < 25_000; i++) {
      const rem = computeCountdownRemainingMs(1_500_000 + i, 1_500_000);
      addSecondsToRemainingMs(rem, 1);
      computeCompletionPercent(rem, 1_500_000);
      formatDurationMs(rem, 'ceil');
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
