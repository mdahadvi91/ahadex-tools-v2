/**
 * SEO metadata module for Word Counter.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'Word Counter Online – Free Words & Character Counter | AHADEX',
  description:
    'Analyze word count, characters with or without spaces, reading speed, and keyword frequency locally in your browser with AHADEX Word Counter. Zero uploads.',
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
