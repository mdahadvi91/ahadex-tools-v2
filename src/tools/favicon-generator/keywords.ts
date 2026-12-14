/**
 * Keyword map for Favicon Generator.
 * Unique non-overlapping queries dedicated to ICO, PNG app icon, and Apple Touch Icon generation.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'favicon generator',
  secondary: [
    'create favicon ico online',
    'png to ico favicon converter',
    'svg to favicon generator',
    'apple touch icon generator',
    'pwa icon generator',
    'multi size favicon ico',
    'website icon maker',
    'free favicon maker',
    'favicon zip generator',
  ],
  longTail: [
    'how to generate 16x16 32x32 48x48 favicon ico in browser',
    'create apple touch icon 180x180 and pwa 512x512 png',
    'convert svg logo to multi size favicon ico without uploading',
    'privacy safe favicon generator with transparent background',
    'generate favicon pack and html link tags locally',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
