/**
 * SEO metadata module for Online Timer.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'Online Timer – Free Countdown, Study & Alarm | AHADEX',
  description:
    'Set drift-free countdown timers for study, cooking & workouts right in your browser. Works in background tabs with chime alerts & fullscreen focus mode.',
  path: '/online-timer/',
  canonicalPath: '/online-timer/',
  ogImage: 'https://ahadex.online/og/online-timer.png',
  image: '/og/online-timer.png',
  type: 'website',
  indexable: true,
  noIndex: false,
};

export const ogImageAlt =
  'AHADEX Online Timer countdown interface with presets, custom duration, and browser alarm alert';

export default metadata;
