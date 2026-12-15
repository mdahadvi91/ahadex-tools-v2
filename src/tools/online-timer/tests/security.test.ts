import { describe, expect, it } from 'vitest';
import { addSecondsToRemainingMs, computeCompletionPercent } from '../engine';
import { computeCountdownRemainingMs, parseHmsToMs, splitMsToHms } from '../../../lib/timing';

describe('online-timer Security & Input Boundary Guardrails', () => {
  it('clamps extreme or negative HMS inputs without overflow or NaN', () => {
    expect(parseHmsToMs(-100, -50, -25)).toBe(0);
    expect(parseHmsToMs(9999, 999, 999)).toBe(parseHmsToMs(99, 59, 59));
    expect(splitMsToHms(-5000)).toEqual({ hours: 0, minutes: 0, seconds: 0 });
  });

  it('prevents negative remaining times or NaN completion percentages', () => {
    expect(addSecondsToRemainingMs(5_000, -120)).toBe(0);
    expect(addSecondsToRemainingMs(Number.NaN, 30)).toBe(30_000);
    expect(computeCompletionPercent(-100, 1000)).toBe(100);
    expect(computeCompletionPercent(5000, 1000)).toBe(0);
    expect(computeCountdownRemainingMs(1000, 2500)).toBe(0);
    expect(computeCountdownRemainingMs(Number.NaN, 100)).toBe(0);
  });
});
