/**
 * Image Resizer tool manifest. Single source of truth for route
 * discovery and launch state.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'image-resizer',
  path: '/image-resizer/',
  title: 'Free Image Resizer – Resize Photos by Pixels & Presets',
  description:
    'Resize JPG, PNG, WebP, GIF & AVIF images to exact pixels, percentages, or social presets locally. Fullscreen batch editor, aspect lock, compare slider, and ZIP.',
  locales: {
    en: {
      shortName: 'Image Resizer',
      title: 'Free Image Resizer – Resize Photos by Pixels & Presets',
      description:
        'Resize JPG, PNG, WebP, GIF & AVIF images to exact pixels, percentages, or social presets locally. Fullscreen batch editor, aspect lock, compare slider, and ZIP.',
    },
    bn: {
      shortName: 'ইমেজ রিসাইজার',
      title: 'ফ্রি ইমেজ রিসাইজার – ছবির মাপ পরিবর্তন ও ব্যাচ রিসাইজ স্টুডিও',
      description:
        'আপলোড ছাড়াই ব্রাউজারে JPG, PNG, WebP, GIF ও AVIF ছবির পিক্সেল মাপ, শতাংশ, পাসপোর্ট বা সোশ্যাল প্রিসেট পরিবর্তন করুন। তুলনা স্লাইডার ও ZIP ডাউনলোডসহ ফ্রি।',
    },
    ar: {
      shortName: 'تغيير حجم الصور',
      title: 'تغيير حجم الصور مجاناً – تعديل مقاس وأبعاد الصور بالبكسل',
      description:
        'عدّل مقاس وأبعاد صور JPG وPNG وWebP وGIF وAVIF بالبكسل أو النسبة المئوية أو قوالب إنستغرام ويوتيوب محلياً دون رفع الملفات، مع مقارنة فورية وتنزيل ZIP.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 2,
  requiresConsent: false,
};

export default manifest;
