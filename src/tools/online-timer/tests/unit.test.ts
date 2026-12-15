import { describe, expect, it } from 'vitest';
import { addSecondsToRemainingMs, computeCompletionPercent, TIMER_PRESETS } from '../engine';
import { manifest } from '../manifest';
import { buildSchema } from '../schema';
import { ONLINE_TIMER_TRANSLATIONS } from '../translations';

describe('Online Timer Engine Unit Tests', () => {
  it('exposes standard study and pomodoro presets', () => {
    expect(TIMER_PRESETS.some((p) => p.id === '25m' && p.seconds === 1500)).toBe(true);
    expect(TIMER_PRESETS.length).toBe(8);
  });

  it('adds and subtracts seconds safely within zero bounds', () => {
    expect(addSecondsToRemainingMs(60_000, 60)).toBe(120_000);
    expect(addSecondsToRemainingMs(10_000, -30)).toBe(0);
  });

  it('computes countdown completion percentage accurately', () => {
    expect(computeCompletionPercent(150_000, 300_000)).toBe(50);
    expect(computeCompletionPercent(0, 300_000)).toBe(100);
    expect(computeCompletionPercent(0, 0)).toBe(0);
  });

  it('generates localized schema and dictionary entries', () => {
    const schema = buildSchema('https://ahadex.online', 'bn');
    const app = schema['@graph'][0] as Record<string, unknown>;
    expect(manifest.slug).toBe('online-timer');
    expect(app.url).toBe('https://ahadex.online/bn/online-timer/');
    expect(app.inLanguage).toBe('bn');
    expect(ONLINE_TIMER_TRANSLATIONS.ar.hero.h1.length).toBeGreaterThan(0);
  });
});
