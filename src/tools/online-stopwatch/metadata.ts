/**
 * Enterprise metadata export for Online Stopwatch.
 */

import type { ToolMetadata } from '../../types/tool';
import { keywords } from './keywords';
import { manifest } from './manifest';

export const metadata: ToolMetadata = {
  slug: manifest.slug,
  name: 'Online Stopwatch',
  title: manifest.title,
  description: manifest.description,
  keywords: [keywords.primary, ...keywords.secondary, ...keywords.longTail],
  category: 'utility',
  canonical: `https://ahadex.online${manifest.path}`,
  status: manifest.status,
  indexable: manifest.indexable,
  sitemap: manifest.sitemap,
  launchOrder: manifest.launchOrder,
  featured: false,
  requiresConsent: manifest.requiresConsent,
  supportedFormats: ['Browser Clock', 'CSV', 'TXT'],
  iconPath: '/src/tools/online-stopwatch/assets/tool-icon.svg',
  ogImagePath: '/src/tools/online-stopwatch/assets/og-image.png',
};

export default metadata;
