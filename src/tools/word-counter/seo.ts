/**
 * SEO metadata module for Word Counter.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'Word Counter – Words, Characters & Reading Time Free',
  description:
    'Count words, characters with/without spaces, sentences, reading time & keyword density locally. Supports English, Bengali & Arabic text with zero uploads.',
  path: '/word-counter/',
  canonicalPath: '/word-counter/',
  ogImage: 'https://ahadex.online/og/word-counter.png',
  image: '/og/word-counter.png',
  type: 'website',
  indexable: true,
  noIndex: false,
};

export const ogImageAlt =
  'AHADEX Word Counter showing live word count, character statistics, reading time, and keyword density';

export default metadata;
