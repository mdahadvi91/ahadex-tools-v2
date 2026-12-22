/**
 * Color Picker tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'color-picker',
  path: '/color-picker/',
  title: 'Hex Color Picker – Color Selector, Palette & WCAG | AHADEX',
  description:
    'Free hex color picker and hexadecimal color selector. Convert HEX, RGB, HSL, HSV & CMYK, sample photos, check WCAG 2.2 contrast, and export CSS or PNG.',
  locales: {
    en: {
      shortName: 'Color Picker',
      title: 'Hex Color Picker – Color Selector, Palette & WCAG | AHADEX',
      description:
        'Free hex color picker and hexadecimal color selector. Convert HEX, RGB, HSL, HSV & CMYK, sample photos, check WCAG 2.2 contrast, and export CSS or PNG.',
    },
    bn: {
      shortName: 'কালার পিকার',
      title: 'হেক্স কালার পিকার – RGB, HSL, প্যালেট ও WCAG | AHADEX',
      description:
        'ফ্রি হেক্স কালার পিকার ও কালার সিলেক্টর। HEX, RGB, HSL, HSV ও CMYK কনভার্ট করুন, ছবি থেকে রঙ নিন, WCAG কনট্রাস্ট চেক করে CSS, JSON বা PNG ডাউনলোড করুন।',
    },
    ar: {
      shortName: 'منتقي الألوان',
      title: 'منتقي ألوان HEX – محوّل RGB وHSL وفحص WCAG | AHADEX',
      description:
        'منتقي ألوان HEX مجاني لتحويل HEX وRGB وHSL وHSV وCMYK واستخراج الألوان من الصور وفحص تباين WCAG 2.2 وتصدير CSS أو Tailwind أو JSON أو SVG أو PNG.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 19,
  requiresConsent: false,
};

export default manifest;
