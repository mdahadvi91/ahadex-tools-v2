/**
 * Unique keyword map for Word Counter tool.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'word counter',
  secondary: [
    'online word counter',
    'character counter without spaces',
    'sentence and paragraph counter',
    'reading time calculator',
    'keyword density checker online',
    'free word count tool',
    'bengali word counter',
    'arabic character counter',
  ],
  longTail: [
    'count words and characters in browser without uploading text',
    'live reading time and speaking time estimator for essays',
    'multilingual word counter supporting bengali and arabic script',
    'seo keyword frequency analyzer inside word counter',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
