/**
 * Authoritative tool metadata for Online Timer.
 */

import type { ToolMetadata } from '../../types/tool';

export const metadata: ToolMetadata = {
  slug: 'online-timer',
  name: 'Online Timer',
  title: 'Online Timer – Free Countdown Timer with Alarm Sound',
  description:
    'Start a free online countdown timer with presets, custom hours, minutes, seconds, and Web Audio alarm alerts. Drift-free local browser timing with zero uploads.',
  keywords: ['online timer', 'countdown timer', 'alarm timer', 'pomodoro timer'],
  category: 'utility',
  canonical: 'https://ahadex.online/online-timer/',
  status: 'live',
  indexable: true,
  sitemap: true,
  launchOrder: 13,
  featured: true,
  requiresConsent: false,
  supportedFormats: ['Hours / Minutes / Seconds', 'Web Audio Chime', 'Browser Tab Title'],
  iconPath: '/src/tools/online-timer/assets/tool-icon.svg',
  ogImagePath: '/src/tools/online-timer/assets/og-image.png',
};

export default metadata;
