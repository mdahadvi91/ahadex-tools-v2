/**
 * Keyword map for Color Picker targeting Search Console queries and WCAG accessibility intent.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'hex color picker',
  secondary: [
    'hex colour picker',
    'hexadecimal color selector',
    'color selector hex',
    'color picker from image',
    'wcag contrast checker',
    'rgb to hex converter',
    'hsl color picker',
    'cmyk color converter',
    'color palette generator',
    'eyedropper color tool',
  ],
  longTail: [
    'free hex color picker with rgb hsl hsv and cmyk conversion',
    'pick dominant hex color palette from an uploaded photo locally',
    'check wcag 2.2 aa and aaa contrast ratio for text and background',
    'generate complementary triadic analogous color harmonies online',
    'export tailwind v4 theme and css variables color scale free',
    'browser color selector hex without signup or uploads',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
