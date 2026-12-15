/**
 * Authoritative tool metadata for Word Counter.
 */

import type { ToolMetadata } from '../../types/tool';

export const metadata: ToolMetadata = {
  slug: 'word-counter',
  name: 'Word Counter',
  title: 'Word Counter – Count Words, Characters & Reading Time Online',
  description:
    'Count words, characters, sentences, paragraphs, lines, reading time, and top keyword density directly in your browser. Supports English, Bengali, and Arabic.',
  keywords: ['word counter', 'character counter', 'reading time', 'keyword density'],
  category: 'utility',
  canonical: 'https://ahadex.online/word-counter/',
  status: 'live',
  indexable: true,
  sitemap: true,
  launchOrder: 14,
  featured: true,
  requiresConsent: false,
  supportedFormats: ['Plain Text (.txt)', 'Markdown (.md)', 'Unicode EN / BN / AR'],
  iconPath: '/src/tools/word-counter/assets/tool-icon.svg',
  ogImagePath: '/src/tools/word-counter/assets/og-image.png',
};

export default metadata;
