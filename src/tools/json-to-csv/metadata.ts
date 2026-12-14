/**
 * Authoritative enterprise metadata export for JSON to CSV Converter.
 */

import type { ToolMetadata } from '../../types/tool';
import { keywords } from './keywords';
import { manifest } from './manifest';

export const metadata: ToolMetadata = {
  slug: manifest.slug,
  name: 'JSON to CSV Converter',
  title: manifest.title,
  description: manifest.description,
  keywords: [keywords.primary, ...keywords.secondary, ...keywords.longTail],
  category: 'utility',
  canonical: `https://ahadex.online${manifest.path}`,
  status: manifest.status,
  indexable: manifest.indexable,
  sitemap: manifest.sitemap,
  launchOrder: manifest.launchOrder,
  featured: true,
  requiresConsent: manifest.requiresConsent,
  supportedFormats: ['JSON', 'CSV'],
  iconPath: '/src/tools/json-to-csv/assets/tool-icon.svg',
  ogImagePath: '/src/tools/json-to-csv/assets/og-image.png',
};

export default metadata;
