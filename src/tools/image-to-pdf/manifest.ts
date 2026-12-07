/**
 * Image to PDF Converter tool manifest.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'image-to-pdf',
  path: '/image-to-pdf/',
  title: 'Image to PDF Converter – Convert Images to PDF Free | AHADEX',
  description:
    'Convert JPG, PNG, and WebP images into a multi-page PDF locally in your browser. Reorder photos, choose page size and margins, and save cleanly.',
  locales: {
    en: {
      shortName: 'Image to PDF Converter',
      title: 'Image to PDF Converter – Convert Images to PDF Free | AHADEX',
      description:
        'Convert JPG, PNG, and WebP images into a multi-page PDF locally in your browser. Reorder photos, choose page size and margins, and save cleanly.',
    },
    bn: {
      shortName: 'ইমেজ থেকে PDF',
      title: 'ইমেজ থেকে PDF রূপান্তরকারী - ব্রাউজারে ফ্রি ছবি থেকে PDF বানান',
      description:
        'আপলোড ছাড়াই ব্রাউজারে JPG, PNG ও WebP ছবি থেকে মাল্টি-পেজ PDF বানান। পাতার ক্রম সাজিয়ে A4 বা Letter মাপ, মার্জিন ও ব্যাকগ্রাউন্ড ঠিক করে সেভ করুন।',
    },
    ar: {
      shortName: 'تحويل الصور إلى PDF',
      title: 'تحويل الصور إلى PDF مجاناً - حوّل JPG وPNG وWebP بالمتصفح',
      description:
        'حوّل صور JPG وPNG وWebP إلى ملف PDF متعدد الصفحات محلياً في متصفحك مع إعادة ترتيب الصفحات وضبط مقاس A4 أو Letter والهوامش ولون الخلفية دون رفع.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 8,
  requiresConsent: false,
};

export default manifest;
