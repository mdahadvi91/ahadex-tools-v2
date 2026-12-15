/**
 * SEO metadata for Online Stopwatch.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'Online Stopwatch – Free Browser Lap & Split Timer | AHADEX',
  description:
    'Measure elapsed time accurately in your browser using monotonic timestamps. Record unlimited laps, spot fastest/slowest splits, and export CSV or TXT reports.',
  path: '/online-stopwatch/',
  canonicalPath: '/online-stopwatch/',
  ogImage: 'https://ahadex.online/og/online-stopwatch.png',
  image: '/og/online-stopwatch.png',
  type: 'website',
  indexable: true,
  noIndex: false,
};

export const ogImageAlt =
  'AHADEX Online Stopwatch displaying centisecond elapsed readout, fastest/slowest lap splits, and CSV export controls';

export default metadata;
