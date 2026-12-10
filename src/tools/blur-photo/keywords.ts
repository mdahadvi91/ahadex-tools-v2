/**
 * Non-overlapping search keyword map dedicated to Privacy Photo Blur & Redact.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'blur photo online',
  secondary: [
    'pixelate image online',
    'censor photo online',
    'face blur tool',
    'redact image online',
    'hide sensitive info in photo',
    'blur license plate in photo',
    'solid black redact image',
  ],
  longTail: [
    'how to blur faces in a photo without uploading',
    'pixelate text and numbers in screenshot',
    'censor id card details before sharing',
    'black out sensitive information on image',
    'blur image regions in browser safely',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
