/**
 * Keyword map for Image to PDF Converter.
 * Targets unique image-to-PDF conversion queries without overlapping sibling tools.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'image to pdf converter',
  secondary: [
    'convert image to pdf',
    'jpg to pdf converter',
    'png to pdf converter',
    'webp to pdf',
    'combine images into pdf',
    'photos to pdf online',
    'free image to pdf',
  ],
  longTail: [
    'convert multiple images to one pdf in browser',
    'convert jpg png webp to pdf without uploading',
    'combine scanned photos into a4 pdf locally',
    'reorder images and save as pdf free no signup',
    'browser image to pdf converter no watermark',
    'convert screenshots to multi page pdf locally',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
