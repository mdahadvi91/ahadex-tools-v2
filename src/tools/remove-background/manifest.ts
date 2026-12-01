/**
 * AI Image Background Remover manifest. Single source of truth for route
 * discovery, sitemap inclusion, and launch state.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'remove-background',
  path: '/remove-background/',
  title: 'Remove Image Background - Free AI Background Remover Tool',
  description:
    'Remove image backgrounds online with AI in your browser. Create transparent PNG cutouts from JPG, PNG, and WebP without server uploads.',
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 7,
  requiresConsent: false,
};

export default manifest;
