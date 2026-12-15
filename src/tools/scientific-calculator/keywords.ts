/**
 * Unique keyword map for Scientific Calculator tool.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'scientific calculator',
  secondary: [
    'online scientific calculator',
    'free scientific calculator with history',
    'trigonometry calculator deg rad',
    'logarithm and exponent calculator',
    'factorial and square root calculator',
    'engineering math calculator online',
    'scientific calculator with memory',
    'keyboard scientific calculator',
  ],
  longTail: [
    'browser scientific calculator with sin cos tan deg rad toggle',
    'online scientific calculator with clickable calculation tape',
    'privacy safe math calculator with ans and memory buttons',
    'calculate logarithms exponents and factorials online free',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
