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
    'Resize JPG, PNG, WebP, GIF and AVIF images to exact pixel dimensions in your browser. Files stay on your device; no analytics unless consented.',
  locales: {
    en: {
      shortName: 'Image Resizer',
      title: 'Free Image Resizer - Resize JPG, PNG, WebP Without Uploading',
      description:
        'Resize JPG, PNG, WebP, GIF and AVIF images to exact pixel dimensions in your browser. Files stay on your device; no analytics unless consented.',
    },
    bn: {
      shortName: 'ইমেজ রিসাইজার',
      title: 'ফ্রি ইমেজ রিসাইজার - আপলোড ছাড়াই ছবির পিক্সেল মাপ পরিবর্তন করুন',
      description:
        'সরাসরি ব্রাউজারে JPG, PNG, WebP, GIF ও AVIF ছবির পিক্সেল মাপ, শতাংশ বা সোশ্যাল প্রিসেট দিয়ে রিসাইজ করুন। আপলোড ও ওয়াটারমার্ক ছাড়াই দ্রুত রেডি করুন।',
    },
    ar: {
      shortName: 'تغيير حجم الصور',
      title: 'تغيير حجم الصور مجاناً - تعديل أبعاد JPG وPNG وWebP بالمتصفح',
      description:
        'غيّر أبعاد صور JPG وPNG وWebP وGIF وAVIF بالبكسل أو النسبة المئوية أو مقاسات التواصل الجاهزة داخل المتصفح مباشرة دون رفع الملفات أو علامة مائية.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 2,
  requiresConsent: false,
};

export default manifest;
