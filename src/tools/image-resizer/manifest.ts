/**
 * Image Resizer tool manifest. Single source of truth for route
 * discovery and launch state.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'image-resizer',
  path: '/image-resizer/',
  title: 'Free Image Resizer - Resize JPG, PNG, WebP Without Uploading',
  description:
    'Resize JPG, PNG, WebP, GIF and AVIF images to exact pixel dimensions in your browser. Your files never leave your device. No signup, no tracking.',
  locales: {
    en: {
      shortName: 'Image Resizer',
      title: 'Free Image Resizer - Resize JPG, PNG, WebP Without Uploading',
      description:
        'Resize JPG, PNG, WebP, GIF and AVIF images to exact pixel dimensions in your browser. Your files never leave your device. No signup, no tracking.',
    },
    bn: {
      shortName: 'ইমেজ রিসাইজার',
      title: 'ফ্রি ইমেজ রিসাইজার - আপলোড ছাড়াই ছবির পিক্সেল মাপ পরিবর্তন করুন',
      description:
        'সরাসরি ব্রাউজারে JPG, PNG, WebP, GIF ও AVIF ছবির মাপ পরিবর্তন করুন। পিক্সেল, শতাংশ বা সোশ্যাল প্রিসেট বেছে নিন।',
    },
    ar: {
      shortName: 'تغيير حجم الصور',
      title: 'تغيير حجم الصور مجاناً - تعديل أبعاد JPG وPNG وWebP بالمتصفح',
      description:
        'عدّل أبعاد صور JPG وPNG وWebP وGIF وAVIF بالبكسل أو النسبة المئوية داخل متصفحك مباشرة دون رفع الملفات.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 2,
  requiresConsent: false,
};

export default manifest;
