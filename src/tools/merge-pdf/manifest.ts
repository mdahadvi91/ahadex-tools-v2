/**
 * Merge PDF tool manifest.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'merge-pdf',
  path: '/merge-pdf/',
  title: 'Free Merge PDF - Combine Multiple PDF Files in Your Browser',
  description:
    'Combine multiple PDF documents in any order directly in your browser. Reorder pages, preview page counts, and download locally.',
  locales: {
    en: {
      shortName: 'Merge PDF',
      title: 'Free Merge PDF - Combine Multiple PDF Files in Your Browser',
      description:
        'Combine multiple PDF documents in any order directly in your browser. Reorder pages, preview page counts, and download locally.',
    },
    bn: {
      shortName: 'PDF মার্জ করুন',
      title: 'ফ্রি PDF মার্জ - ব্রাউজারে একাধিক PDF ফাইল একত্রিত করুন',
      description:
        'আপলোড ছাড়াই সরাসরি ব্রাউজারে একাধিক PDF ফাইল পছন্দের ক্রমে জোড়া দিন। ফাইলের ক্রম সাজিয়ে তাৎক্ষণিক ডাউনলোড করুন।',
    },
    ar: {
      shortName: 'دمج ملفات PDF',
      title: 'دمج PDF مجاناً - اجمع عدة ملفات PDF في متصفحك',
      description:
        'اجمع عدة مستندات PDF بأي ترتيب مباشرة داخل متصفحك دون رفع ملفات. أعد ترتيب الصفحات وحمّل الملف فوراً.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 4,
  requiresConsent: false,
};

export default manifest;
