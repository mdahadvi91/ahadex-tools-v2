/**
 * Unique keyword map for Online Timer tool.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'online timer',
  secondary: [
    'countdown timer online',
    'free online timer with alarm',
    'study timer online',
    'pomodoro countdown timer',
    'browser countdown clock',
    '10 minute timer online',
    '25 minute timer with sound',
    'fullscreen countdown timer',
  ],
  longTail: [
    'free online countdown timer that works in background tab',
    'custom hours minutes seconds timer with chime alert',
    'ad free distraction free study timer in browser',
    'no download online kitchen and workout timer',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
