/**
 * SEO metadata module for Color Picker.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'Hex Color Picker – Color Selector, Palette & WCAG | AHADEX',
  description:
    'Free hex color picker and hexadecimal color selector. Convert HEX, RGB, HSL, HSV & CMYK, sample photos, check WCAG 2.2 contrast, and export CSS or PNG.',
  path: '/color-picker/',
  canonicalPath: '/color-picker/',
  ogImage: 'https://ahadex.online/og/color-picker.png',
  image: '/og/color-picker.png',
  type: 'website',
  indexable: true,
  noIndex: false,
};

export const ogImageAlt =
  'AHADEX Hex Color Picker showing live HEX, RGB, HSL, HSV, CMYK conversion, color harmonies, and WCAG contrast checking';

export default metadata;
