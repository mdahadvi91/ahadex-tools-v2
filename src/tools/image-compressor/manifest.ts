/**
 * Image Compressor tool manifest. Single source of truth for route
 * discovery and launch state.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'image-compressor',
  path: '/image-compressor/',
  title: 'Free Image Compressor – Reduce JPG, PNG & WebP (No Upload)',
  description:
    'Compress JPG, PNG, WebP, GIF & AVIF photos in batches right in your browser. Zero uploads, no watermark, no signup—shrink files for web, email & form limits.',
  locales: {
    en: {
      shortName: 'Image Compressor',
      title: 'Free Image Compressor – Reduce JPG, PNG & WebP (No Upload)',
      description:
        'Compress JPG, PNG, WebP, GIF & AVIF photos in batches right in your browser. Zero uploads, no watermark, no signup—shrink files for web, email & form limits.',
    },
    bn: {
      shortName: 'ইমেজ কমপ্রেসর',
      title: 'ফ্রি ইমেজ কমপ্রেসর - JPG, PNG ও WebP সাইজ কমান (আপলোড ছাড়া)',
      description:
        'সরাসরি ব্রাউজারে আপলোড ছাড়াই JPG, PNG, WebP, GIF ও AVIF ছবি একসাথে ছোট করুন। চাকরির ফর্ম, পাসপোর্ট সাইজ, ওয়েবসাইট ও ইমেইলের জন্য ফ্রি ও ওয়াটারমার্ক-মুক্ত।',
    },
    ar: {
      shortName: 'ضغط الصور',
      title: 'ضغط الصور مجاناً - تقليل حجم JPG وPNG وWebP بدون رفع',
      description:
        'اضغط صور JPG وPNG وWebP وGIF وAVIF دفعة واحدة داخل متصفحك دون رفعها لأي خادم. قلّل حجم الصور للبريد ونماذج التقديم والمواقع مجاناً وبدون علامة مائية.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 1,
  requiresConsent: false,
};

export default manifest;
