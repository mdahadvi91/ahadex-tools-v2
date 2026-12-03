/**
 * Authoritative enterprise metadata export for Image to PDF Converter.
 */

import type { ToolMetadata } from '../../types/tool';
import { keywords } from './keywords';
import { manifest } from './manifest';

export const metadata: ToolMetadata = {
  slug: manifest.slug,
  name: 'Image to PDF',
  title: manifest.title,
  description: manifest.description,
  keywords: [keywords.primary, ...keywords.secondary, ...keywords.longTail],
  category: 'pdf',
  canonical: `https://ahadex.online${manifest.path}`,
  status: manifest.status,
  indexable: manifest.indexable,
  sitemap: manifest.sitemap,
  launchOrder: manifest.launchOrder,
  featured: true,
  requiresConsent: manifest.requiresConsent,
  supportedFormats: ['JPG', 'JPEG', 'PNG', 'WebP'],
  iconPath: '/src/tools/image-to-pdf/assets/tool-icon.svg',
  ogImagePath: '/src/tools/image-to-pdf/assets/og-image.png',
};

export default metadata;
