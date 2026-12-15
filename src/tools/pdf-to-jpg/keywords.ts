/**
 * Unique keyword map for PDF to JPG Converter.
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'pdf to jpg converter',
  secondary: [
    'convert pdf to jpg online',
    'pdf to image converter free',
    'pdf to png in browser',
    'export pdf pages as jpg',
    'high resolution pdf to jpg',
    'private pdf to jpg',
    'save pdf pages as images',
  ],
  longTail: [
    'convert pdf to jpg 300 dpi without uploading',
    'extract selected pdf pages to jpg zip',
    'client side pdf to image converter no server',
    'convert confidential pdf document to jpg locally',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
