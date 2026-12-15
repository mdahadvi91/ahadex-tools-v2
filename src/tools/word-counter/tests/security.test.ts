import { describe, expect, it } from 'vitest';
import { analyzeText, collapseExtraSpaces } from '../engine';
import { MAX_TEXT_CHARS, MAX_TEXT_INPUT_BYTES } from '../types';

describe('word-counter Security & Input Boundary Guardrails', () => {
  it('handles special tokens, __proto__, and control characters safely using Map', () => {
    const res = analyzeText('constructor __proto__ prototype <b>safe</b> \u0000 text', {
      readingWpm: 0,
      speakingWpm: -50,
    });
    expect(res.words).toBeGreaterThan(0);
    expect(res.readingSeconds).toBeGreaterThanOrEqual(1);
    expect(res.speakingSeconds).toBeGreaterThanOrEqual(1);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });

  it('normalizes mixed line endings and defines strict memory cap constants', () => {
    expect(MAX_TEXT_INPUT_BYTES).toBe(5 * 1024 * 1024);
    expect(MAX_TEXT_CHARS).toBe(2_000_000);
    expect(collapseExtraSpaces('line1\r\n\r\n\r\n\r\nline2')).toBe('line1\n\nline2');
  });
});
