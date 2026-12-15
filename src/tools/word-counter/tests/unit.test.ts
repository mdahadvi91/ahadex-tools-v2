import { describe, expect, it } from 'vitest';
import { analyzeText, collapseExtraSpaces } from '../engine';
import { buildSchema } from '../schema';
import { WORD_COUNTER_TRANSLATIONS } from '../translations';

describe('Word Counter Engine Unit Tests', () => {
  it('accurately counts English, Bengali, and Arabic words and characters', () => {
    const sample = 'Hello world! বাংলা ভাষা সুন্দর।\n\nمرحبا بكم.';
    const res = analyzeText(sample, { readingWpm: 200, speakingWpm: 130, excludeStopWords: true });
    expect(res.words).toBe(7);
    expect(res.paragraphs).toBe(2);
    expect(res.lines).toBe(3);
    expect(res.sentences).toBeGreaterThanOrEqual(3);
    expect(res.utf8Bytes).toBeGreaterThan(res.charactersWithSpaces);
    expect(res.readingSeconds).toBeGreaterThanOrEqual(1);
    expect(res.speakingSeconds).toBeGreaterThanOrEqual(1);
  });

  it('filters stop words cleanly in keyword density analysis', () => {
    const text = 'the privacy browser tool runs privacy checks in the browser';
    const filtered = analyzeText(text, { excludeStopWords: true });
    expect(filtered.topKeywords[0]?.word).toBe('browser');
    expect(filtered.topKeywords[0]?.count).toBe(2);
    expect(filtered.topKeywords.some((k) => k.word === 'the')).toBe(false);
  });

  it('normalizes whitespace while preserving paragraph breaks', () => {
    expect(collapseExtraSpaces('  Hello    world  \n\n\n\n  Next line  ')).toBe(
      'Hello world\n\nNext line',
    );
  });

  it('builds localized schema and dictionaries across EN, BN, and AR', () => {
    const schema = buildSchema('https://ahadex.online', 'ar');
    const app = schema['@graph'][0] as Record<string, unknown>;
    expect(app.url).toBe('https://ahadex.online/ar/word-counter/');
    expect(app.inLanguage).toBe('ar');
    expect(WORD_COUNTER_TRANSLATIONS.bn.hero.h1.length).toBeGreaterThan(0);
  });
});
