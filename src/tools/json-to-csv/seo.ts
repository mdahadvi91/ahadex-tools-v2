/**
 * SEO metadata module for JSON to CSV Converter.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'JSON to CSV Converter – Free Online Data Tool | AHADEX',
  description:
    'Parse JSON text or files into RFC 4180 CSV tables locally in your browser. Flatten nested objects, handle Unicode text, and protect Excel exports.',
  path: '/json-to-csv/',
  canonicalPath: '/json-to-csv/',
  ogImage: 'https://ahadex.online/og/json-to-csv.png',
  image: '/og/json-to-csv.png',
  type: 'website',
  indexable: true,
  noIndex: false,
};

export const ogImageAlt =
  'AHADEX JSON to CSV Converter flattening nested JSON objects into RFC 4180 CSV columns locally';

export default metadata;
