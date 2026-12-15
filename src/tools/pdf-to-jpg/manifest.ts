/**
 * PDF to JPG Converter tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'pdf-to-jpg',
  path: '/pdf-to-jpg/',
  title: 'PDF to JPG Converter – Convert PDF Pages to Images Free',
  description:
    'Convert PDF pages to crisp JPG or PNG images directly in your browser. Preview thumbnails, choose 72–300 DPI, and download individual pages or a ZIP archive.',
  locales: {
    en: {
      shortName: 'PDF to JPG',
      title: 'PDF to JPG Converter – Convert PDF Pages to Images Free',
      description:
        'Convert PDF pages to crisp JPG or PNG images directly in your browser. Preview thumbnails, choose 72–300 DPI, and download individual pages or a ZIP archive.',
    },
    bn: {
      shortName: 'PDF থেকে JPG',
      title: 'PDF থেকে JPG কনভার্টার - আপলোড ছাড়াই PDF পেজ ছবিতে রূপান্তর করুন',
      description:
        'সার্ভারে আপলোড না করে সরাসরি ব্রাউজারে PDF ফাইল থেকে উচ্চমানের JPG বা PNG ছবি তৈরি করুন। থাম্বনেইল প্রিভিউ, ৩০০ DPI, নির্দিষ্ট পেজ বাছাই ও ZIP ডাউনলোড সুবিধাসহ ফ্রি।',
    },
    ar: {
      shortName: 'تحويل PDF إلى JPG',
      title: 'محول PDF إلى JPG مجاناً - استخراج صفحات PDF كصور عالية الدقة',
      description:
        'حوّل صفحات PDF إلى صور JPG أو PNG واضحة محلياً في متصفحك دون رفع الملفات. عاين الصفحات واختر دقة حتى 300 DPI وحمّل الصور منفردة أو في ملف ZIP.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 16,
  requiresConsent: false,
};

export default manifest;
