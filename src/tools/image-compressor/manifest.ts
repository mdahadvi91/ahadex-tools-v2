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
      title: 'ফ্রি ইমেজ কমপ্রেসর – ছবির সাইজ কমান JPG, PNG ও WebP',
      description:
        'আপলোড ছাড়াই ব্রাউজারে একসাথে অনেক ছবির সাইজ ও MB কমান। JPG, PNG ও WebP কমপ্রেস করে চাকরির ফর্ম, পাসপোর্ট বা ওয়েবসাইটের জন্য ZIP ডাউনলোড করুন।',
    },
    ar: {
      shortName: 'ضغط الصور',
      title: 'ضغط الصور مجاناً – تصغير وتقليل حجم JPG وPNG وWebP',
      description:
        'اضغط وصغّر حجم عدة صور JPG وPNG وWebP دفعة واحدة داخل متصفحك بدون رفعها لأي خادم. قلّل الحجم للويب والبريد ونماذج التقديم وحمّلها كملف ZIP.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 1,
  requiresConsent: false,
};

export default manifest;
