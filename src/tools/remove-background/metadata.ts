/**
 * Authoritative enterprise metadata export for AI Image Background Remover.
 */

import type { ToolMetadata } from '../../types/tool';
import { keywords } from './keywords';
import { manifest } from './manifest';

export const metadata: ToolMetadata = {
  slug: manifest.slug,
  name: 'Remove Image Background',
  title: manifest.title,
  description: manifest.description,
  keywords: [
    keywords.primary,
    ...keywords.secondary,
    ...keywords.longTail,
    ...keywords.guideKeywords,
  ],
  category: 'image',
  canonical: `https://ahadex.online${manifest.path}`,
  status: manifest.status,
  indexable: manifest.indexable,
  sitemap: manifest.sitemap,
  launchOrder: manifest.launchOrder,
  featured: true,
  requiresConsent: manifest.requiresConsent,
  supportedFormats: ['JPG', 'JPEG', 'PNG', 'WebP'],
  iconPath: '/src/tools/remove-background/assets/tool-icon.svg',
  ogImagePath: '/src/tools/remove-background/assets/og-image.png',
};

export default metadata;
