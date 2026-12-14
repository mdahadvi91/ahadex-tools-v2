/**
 * Authoritative enterprise metadata export for Favicon Generator.
 */

import type { ToolMetadata } from '../../types/tool';
import { keywords } from './keywords';
import { manifest } from './manifest';

export const metadata: ToolMetadata = {
  slug: manifest.slug,
  name: 'Favicon Generator',
  title: manifest.title,
  description: manifest.description,
  keywords: [keywords.primary, ...keywords.secondary, ...keywords.longTail],
  category: 'image',
  canonical: `https://ahadex.online${manifest.path}`,
  status: manifest.status,
  indexable: manifest.indexable,
  sitemap: manifest.sitemap,
  launchOrder: manifest.launchOrder,
  featured: true,
  requiresConsent: manifest.requiresConsent,
  supportedFormats: ['PNG', 'JPG', 'JPEG', 'SVG', 'ICO', 'ZIP'],
  iconPath: '/src/tools/favicon-generator/assets/tool-icon.svg',
  ogImagePath: '/src/tools/favicon-generator/assets/og-image.png',
};

export default metadata;
