/**
 * Authoritative enterprise metadata export for Color Picker.
 */

import type { ToolMetadata } from '../../types/tool';
import { keywords } from './keywords';
import { manifest } from './manifest';

export const metadata: ToolMetadata = {
  slug: manifest.slug,
  name: 'Color Picker',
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
  supportedFormats: ['HEX', 'RGB', 'HSL', 'CMYK', 'CSS', 'JSON', 'SVG', 'PNG'],
  iconPath: '/src/tools/color-picker/assets/tool-icon.svg',
  ogImagePath: '/src/tools/color-picker/assets/og-image.png',
};

export default metadata;
