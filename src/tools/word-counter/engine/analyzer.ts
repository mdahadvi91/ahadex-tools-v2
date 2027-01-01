/**
 * Pure Unicode-aware text analysis engine using Intl.Segmenter with safe regex fallback.
 * Computes word counts, grapheme character counts (with/without spaces), sentences,
 * paragraphs, lines, UTF-8 byte length, reading/speaking times, and keyword density.
 */

import {
  DEFAULT_ANALYSIS_OPTIONS,
  type KeywordFrequencyItem,
  type TextAnalysisOptions,
  type TextAnalysisResult,
} from '../types';

const COMMON_STOP_WORDS = new Set([
  'the',
  'a',
  'an',
  'and',
  'or',
  'but',
  'in',
  'on',
  'at',
  'to',
  'for',
  'of',
  'with',
  'by',
  'from',
  'is',
  'are',
  'was',
  'were',
  'be',
  'been',
  'being',
  'it',
  'this',
  'that',
  'these',
  'those',
  'as',
  'if',
  'not',
  'no',
  'so',
  'can',
  'will',
  'just',
  'into',
  'your',
  'you',
  'we',
  'our',
  'they',
  'their',
  'have',
  'has',
  'had',
  'do',
  'does',
  'did',
]);

const HAS_SEGMENTER = typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function';

const graphemeSegmenter = HAS_SEGMENTER
  ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
  : null;

const wordSegmenter = HAS_SEGMENTER ? new Intl.Segmenter(undefined, { granularity: 'word' }) : null;

const sentenceSegmenter = HAS_SEGMENTER
  ? new Intl.Segmenter(undefined, { granularity: 'sentence' })
  : null;

const textEncoder = new TextEncoder();

const WHITESPACE_ONLY_RE = /^\s+$/u;
const WORD_CHAR_RE = /[\p{L}\p{N}]/u;
const DIGITS_ONLY_RE = /^\d+$/u;
const ASCII_PRINTABLE_RE = /^[\x20-\x7e]+$/;

function isWhitespaceSegment(segment: string): boolean {
  if (segment.length === 1) {
    const code = segment.charCodeAt(0);
    if (code < 128) {
      return (
        code === 32 || // ' '
        code === 10 || // '\n'
        code === 13 || // '\r'
        code === 9 || // '\t'
        code === 11 || // '\v'
        code === 12 // '\f'
      );
    }
  }
  return WHITESPACE_ONLY_RE.test(segment);
}

function measureWordGraphemes(word: string): number {
  if (ASCII_PRINTABLE_RE.test(word)) {
    return word.length;
  }
  if (graphemeSegmenter) {
    let len = 0;
    for (const seg of graphemeSegmenter.segment(word)) {
      if (seg.segment) len++;
    }
    return len;
  }
  return Array.from(word).length;
}

export function extractWords(text: string): string[] {
  if (!text.trim()) return [];
  if (wordSegmenter) {
    const words: string[] = [];
    for (const seg of wordSegmenter.segment(text)) {
      if (seg.isWordLike) {
        words.push(seg.segment);
      }
    }
    return words;
  }
  const matches = text.match(/[\p{L}\p{N}\p{M}]+(?:['’-][\p{L}\p{N}\p{M}]+)*/gu);
  return matches ?? [];
}

export function countGraphemes(text: string): { total: number; withoutSpaces: number } {
  if (!text) return { total: 0, withoutSpaces: 0 };
  if (graphemeSegmenter) {
    let total = 0;
    let withoutSpaces = 0;
    for (const seg of graphemeSegmenter.segment(text)) {
      total++;
      if (!isWhitespaceSegment(seg.segment)) {
        withoutSpaces++;
      }
    }
    return { total, withoutSpaces };
  }
  const chars = Array.from(text);
  const withoutSpaces = chars.filter((ch) => !/\s/u.test(ch)).length;
  return { total: chars.length, withoutSpaces };
}

export function countSentences(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;

  if (sentenceSegmenter) {
    let count = 0;
    for (const seg of sentenceSegmenter.segment(trimmed)) {
      if (WORD_CHAR_RE.test(seg.segment)) {
        count++;
      }
    }
    if (count > 0) return count;
  }

  const parts = trimmed
    .split(/[.!?।؟\n]+/u)
    .map((p) => p.trim())
    .filter((p) => /[\p{L}\p{N}]/u.test(p));
  return Math.max(parts.length, 1);
}

export function countParagraphs(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed
    .split(/\r?\n\s*\r?\n+/u)
    .map((p) => p.trim())
    .filter((p) => p.length > 0).length;
}

export function countLines(text: string): number {
  if (!text) return 0;
  return text.split(/\r?\n/).length;
}

export function computeTopKeywords(
  words: readonly string[],
  excludeStopWords: boolean,
  limit = 10,
): KeywordFrequencyItem[] {
  if (words.length === 0) return [];
  const counts = new Map<string, number>();
  let totalCandidateWords = 0;

  for (const raw of words) {
    const normalized = raw.toLowerCase().trim();
    if (!normalized) continue;
    if (DIGITS_ONLY_RE.test(normalized)) continue;
    if (excludeStopWords && COMMON_STOP_WORDS.has(normalized)) continue;
    totalCandidateWords++;
    counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
  }

  if (totalCandidateWords === 0) return [];

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({
      word,
      count,
      percentage: Number(((count / words.length) * 100).toFixed(1)),
    }));
}

export function collapseExtraSpaces(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .trim();
}

export function analyzeText(
  text: string,
  optionsInput: Partial<TextAnalysisOptions> = {},
): TextAnalysisResult {
  const options: TextAnalysisOptions = {
    ...DEFAULT_ANALYSIS_OPTIONS,
    ...optionsInput,
  };

  const readingWpm = Math.max(50, Math.min(600, Math.round(options.readingWpm) || 200));
  const speakingWpm = Math.max(50, Math.min(400, Math.round(options.speakingWpm) || 130));

  const wordsList = extractWords(text);
  const { total: charactersWithSpaces, withoutSpaces: charactersWithoutSpaces } =
    countGraphemes(text);

  let totalWordChars = 0;
  let longestWordLength = 0;
  const wordLengthCache = new Map<string, number>();
  const uniqueSet = new Set<string>();
  const keywordCounts = new Map<string, number>();
  let totalCandidateWords = 0;

  for (const word of wordsList) {
    let len = wordLengthCache.get(word);
    if (len === undefined) {
      len = measureWordGraphemes(word);
      wordLengthCache.set(word, len);
    }
    totalWordChars += len;
    if (len > longestWordLength) longestWordLength = len;

    const lower = word.toLowerCase();
    uniqueSet.add(lower);

    const normalized = lower.trim();
    if (
      normalized &&
      !DIGITS_ONLY_RE.test(normalized) &&
      !(options.excludeStopWords && COMMON_STOP_WORDS.has(normalized))
    ) {
      totalCandidateWords++;
      keywordCounts.set(normalized, (keywordCounts.get(normalized) ?? 0) + 1);
    }
  }

  const wordCount = wordsList.length;
  const readingSeconds = wordCount > 0 ? Math.max(1, Math.ceil((wordCount / readingWpm) * 60)) : 0;
  const speakingSeconds =
    wordCount > 0 ? Math.max(1, Math.ceil((wordCount / speakingWpm) * 60)) : 0;

  const topKeywords: KeywordFrequencyItem[] =
    totalCandidateWords === 0
      ? []
      : Array.from(keywordCounts.entries())
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
          .slice(0, 10)
          .map(([word, count]) => ({
            word,
            count,
            percentage: Number(((count / wordCount) * 100).toFixed(1)),
          }));

  return {
    words: wordCount,
    charactersWithSpaces,
    charactersWithoutSpaces,
    sentences: countSentences(text),
    paragraphs: countParagraphs(text),
    lines: countLines(text),
    utf8Bytes: textEncoder.encode(text).byteLength,
    uniqueWords: uniqueSet.size,
    averageWordLength: wordCount > 0 ? Number((totalWordChars / wordCount).toFixed(1)) : 0,
    longestWordLength,
    readingSeconds,
    speakingSeconds,
    topKeywords,
  };
}
