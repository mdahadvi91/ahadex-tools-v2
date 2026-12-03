/**
 * Free CV Builder & CV Maker Online tool manifest.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'cv-maker',
  path: '/cv-maker/',
  title: 'Free CV Builder & CV Maker Online - Create Resume PDF Free',
  description:
    'Free CV Builder and Resume Maker with 20 ready-made templates, 21 professions, hobbies, auto-save, live preview, and local A4, Letter, or Legal PDF.',
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 6,
  requiresConsent: false,
};

export default manifest;
