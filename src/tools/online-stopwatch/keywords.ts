/**
 * Unique keyword map for Online Stopwatch.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'online stopwatch',
  secondary: [
    'lap stopwatch online',
    'free millisecond stopwatch',
    'split time stopwatch',
    'stopwatch with csv export',
    'fullscreen online stopwatch',
    'browser sports stopwatch',
    'study & workout stopwatch',
  ],
  longTail: [
    'online stopwatch with lap times and fastest slowest analysis',
    'export stopwatch lap splits to csv file',
    'drift free online stopwatch that keeps running in background tab',
    'keyboard shortcut stopwatch space start l lap',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
