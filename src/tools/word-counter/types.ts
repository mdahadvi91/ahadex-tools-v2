/**
 * Type contracts for AHADEX Word Counter.
 */

export interface KeywordFrequencyItem {
  readonly word: string;
  readonly count: number;
  readonly percentage: number;
}

export interface TextAnalysisOptions {
  readonly readingWpm: number;
  readonly speakingWpm: number;
  readonly excludeStopWords: boolean;
}

export interface TextAnalysisResult {
  readonly words: number;
  readonly charactersWithSpaces: number;
  readonly charactersWithoutSpaces: number;
  readonly sentences: number;
  readonly paragraphs: number;
  readonly lines: number;
  readonly utf8Bytes: number;
  readonly uniqueWords: number;
  readonly averageWordLength: number;
  readonly longestWordLength: number;
  readonly readingSeconds: number;
  readonly speakingSeconds: number;
  readonly topKeywords: readonly KeywordFrequencyItem[];
}

export const MAX_TEXT_INPUT_BYTES = 5 * 1024 * 1024;
export const MAX_TEXT_CHARS = 2_000_000;

export const DEFAULT_ANALYSIS_OPTIONS: TextAnalysisOptions = {
  readingWpm: 200,
  speakingWpm: 130,
  excludeStopWords: true,
};
