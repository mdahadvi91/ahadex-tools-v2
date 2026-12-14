/**
 * Favicon Generator tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'favicon-generator',
  path: '/favicon-generator/',
  title: 'Favicon Generator – Create ICO & PNG App Icons Online Free',
  description:
    'Generate 16x16 to 512x512 PNG icons, Apple Touch Icons, and multi-size favicon.ico files from PNG, JPG, or SVG images locally in your browser without uploads.',
  locales: {
    en: {
      shortName: 'Favicon Generator',
      title: 'Favicon Generator – Create ICO & PNG App Icons Online Free',
      description:
        'Generate 16x16 to 512x512 PNG icons, Apple Touch Icons, and multi-size favicon.ico files from PNG, JPG, or SVG images locally in your browser without uploads.',
    },
    bn: {
      shortName: 'ফ্যাভিকন জেনারেটর',
      title: 'ফ্যাভিকন জেনারেটর - ওয়েবসাইটের ICO ও PNG আইকন তৈরি করুন',
      description:
        'আপলোড ছাড়াই ব্রাউজারে PNG, JPG বা SVG থেকে ১৬x১৬ থেকে ৫১২x৫১২ সাইজের PNG আইকন, Apple Touch Icon এবং মাল্টি-সাইজ favicon.ico তৈরি করে ZIP-এ ডাউনলোড করুন।',
    },
    ar: {
      shortName: 'مولد أيقونات المواقع',
      title: 'مولد Favicon مجاناً - إنشاء ملفات ICO وأيقونات PNG و PWA محلياً',
      description:
        'أنشئ أيقونات PNG بأحجام 16 إلى 512 بكسل و Apple Touch Icon وملف favicon.ico متعدد الأحجام من صور PNG أو JPG أو SVG مباشرة في متصفحك دون رفع ملفات.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 12,
  requiresConsent: false,
};

export default manifest;
