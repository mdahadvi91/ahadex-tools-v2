/**
 * Image to PDF Converter tool manifest.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'image-to-pdf',
  path: '/image-to-pdf/',
  title: 'Image to PDF Converter – Convert Images to PDF Free | AHADEX',
  description:
    'Convert JPG, PNG, and WebP images into a multi-page PDF locally in your browser. Reorder photos, choose page size and margins, and save cleanly.',
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 8,
  requiresConsent: false,
};

export default manifest;
