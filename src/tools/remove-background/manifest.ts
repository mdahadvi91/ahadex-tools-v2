/**
 * AI Image Background Remover manifest. Single source of truth for route
 * discovery, sitemap inclusion, and launch state.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'remove-background',
  path: '/remove-background/',
  title: 'Remove Image Background - Free AI Cutout Studio (PNG)',
  description:
    'Remove image backgrounds locally with browser AI. Refine edges with erase/restore brushes, swap backdrop colors, and export true transparent PNG.',
  locales: {
    en: {
      shortName: 'Remove Image Background',
      title: 'Remove Image Background - Free AI Cutout Studio (PNG)',
      description:
        'Remove image backgrounds locally with browser AI. Refine edges with erase/restore brushes, swap backdrop colors, and export true transparent PNG.',
    },
    bn: {
      shortName: 'ব্যাকগ্রাউন্ড রিমুভার',
      title: 'ব্যাকগ্রাউন্ড রিমুভ - ফ্রি AI ছবির ব্যাকগ্রাউন্ড রিমুভার',
      description:
        'আপলোড ছাড়াই ব্রাউজারে AI দিয়ে ছবির ব্যাকগ্রাউন্ড রিমুভ করুন। ইরেজ ও রিস্টোর ব্রাশ, সাদা বা নীল ব্যাকগ্রাউন্ড পরিবর্তন এবং স্বচ্ছ PNG ডাউনলোড।',
    },
    ar: {
      shortName: 'إزالة خلفية الصور',
      title: 'إزالة خلفية الصورة مجاناً - حذف الخلفية وPNG شفاف',
      description:
        'أزل خلفية الصور بالذكاء الاصطناعي مجاناً داخل متصفحك. عدّل الحواف بفرش المسح والاستعادة وغيّر لون الخلفية وصدّر PNG شفاف دون رفع للخادم.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 7,
  requiresConsent: false,
};

export default manifest;
