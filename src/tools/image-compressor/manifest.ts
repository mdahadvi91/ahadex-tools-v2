/**
 * Image Compressor tool manifest. Single source of truth for route
 * discovery and launch state.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'image-compressor',
  path: '/image-compressor/',
  title: 'Free Image Compressor - Compress JPG, PNG, WebP Without Uploading',
  description:
    'Compress JPG, PNG, WebP, GIF and AVIF images in your browser. Files never leave your device. No signup, no analytics without consent.',
  locales: {
    en: {
      shortName: 'Image Compressor',
      title: 'Free Image Compressor - Compress JPG, PNG, WebP Without Uploading',
      description:
        'Compress JPG, PNG, WebP, GIF and AVIF images in your browser. Files never leave your device. No signup, no analytics without consent.',
    },
    bn: {
      shortName: 'ইমেজ কমপ্রেসর',
      title: 'ফ্রি ইমেজ কমপ্রেসর - আপলোড ছাড়াই JPG, PNG, WebP ছোট করুন',
      description:
        'সরাসরি ব্রাউজারে JPG, PNG, WebP, GIF ও AVIF ছবির ফাইল সাইজ কমান। কোনো আপলোড বা সাইনআপ নেই।',
    },
    ar: {
      shortName: 'ضغط الصور',
      title: 'ضغط الصور مجاناً - ضغط JPG وPNG وWebP بالمتصفح دون رفع',
      description:
        'اضغط صور JPG وPNG وWebP وGIF وAVIF داخل متصفحك مباشرة دون مغادرة ملفاتك لجهازك أو تسجيل حساب.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 1,
  requiresConsent: false,
};

export default manifest;
