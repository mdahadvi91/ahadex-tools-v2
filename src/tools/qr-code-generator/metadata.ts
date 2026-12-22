/**
 * Authoritative enterprise metadata export for QR Code Generator.
 */

import type { ToolMetadata } from '../../types/tool';
import { keywords } from './keywords';
import { manifest } from './manifest';

export const metadata: ToolMetadata = {
  slug: manifest.slug,
  name: 'QR Code Generator',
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
  supportedFormats: ['PNG', 'JPG', 'WebP', 'SVG'],
  iconPath: '/src/tools/qr-code-generator/assets/tool-icon.svg',
  ogImagePath: '/src/tools/qr-code-generator/assets/og-image.png',
};

export default metadata;
