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
  locales: {
    en: {
      shortName: 'Remove Image Background',
      title: 'Remove Image Background - Free AI Background Remover Tool',
      description:
        'Remove image backgrounds online with AI in your browser. Create transparent PNG cutouts from JPG, PNG, and WebP without server uploads.',
    },
    bn: {
      shortName: 'ব্যাকগ্রাউন্ড রিমুভার',
      title: 'AI ছবির ব্যাকগ্রাউন্ড রিমুভার - ব্রাউজারে ফ্রি স্বচ্ছ PNG বানান',
      description:
        'সার্ভারে আপলোড ছাড়াই ব্রাউজারে AI দিয়ে JPG, PNG ও WebP ছবির ব্যাকগ্রাউন্ড সরান। প্রিভিউ ও এজ ফেদারিং মিলিয়ে সরাসরি আসল স্বচ্ছ PNG ডাউনলোড করুন।',
    },
    ar: {
      shortName: 'إزالة خلفية الصور',
      title: 'إزالة خلفية الصور بالذكاء الاصطناعي مجاناً - PNG شفاف بالمتصفح',
      description:
        'أزل خلفية صور JPG وPNG وWebP بالذكاء الاصطناعي محلياً داخل متصفحك مع معاينة فورية وتنعيم الحواف، وصدّر صوراً شفافة بصيغة PNG دون رفع للخادم.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 7,
  requiresConsent: false,
};

export default manifest;
