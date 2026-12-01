/**
 * Keyword map for AI Image Background Remover.
 * Distinct organic search targets with zero overlap across sibling image/PDF tools.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'image background remover',
  secondary: [
    'remove background',
    'background remover',
    'remove background from image',
    'transparent background maker',
    'free background remover online',
    'ai background remover',
    'transparent png maker',
  ],
  longTail: [
    'remove image background in browser without uploading',
    'free ai background remover no signup',
    'make image background transparent png online',
    'remove background from product photo locally',
    'client side ai background removal wasm',
    'cut out subject from photo transparent png',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
