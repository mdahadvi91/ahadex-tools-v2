/**
 * PDF Compressor tool manifest. Single source of truth for route
 * discovery and launch state.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'pdf-compressor',
  path: '/pdf-compressor/',
  title: 'Free PDF Compressor - Optimize PDF Size in Your Browser',
  description:
    'Optimize and shrink PDF files locally in your browser. Strip metadata and compress object streams with no server upload or signup.',
  locales: {
    en: {
      shortName: 'PDF Compressor',
      title: 'Free PDF Compressor - Optimize PDF Size in Your Browser',
      description:
        'Optimize and shrink PDF files locally in your browser. Strip metadata and compress object streams with no server upload or signup.',
    },
    bn: {
      shortName: 'PDF কমপ্রেসর',
      title: 'ফ্রি PDF কমপ্রেসর - ব্রাউজারেই PDF ফাইলের সাইজ কমান',
      description:
        'আপলোড ছাড়াই সরাসরি ব্রাউজারে PDF ফাইল অপ্টিমাইজ করুন। অবজেক্ট স্ট্রিম কম্প্রেস ও মেটাডেটা মুছে লেখার মান ঠিক রেখেই ফাইলের সাইজ কমান।',
    },
    ar: {
      shortName: 'ضغط ملفات PDF',
      title: 'ضغط PDF مجاناً - تقليل حجم ملفات PDF داخل متصفحك',
      description:
        'حسّن وقلّل حجم ملفات PDF محلياً في متصفحك عبر ضغط تدفقات الكائنات وإزالة بيانات التعريف مع الحفاظ على وضوح النصوص دون رفع الملفات.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 3,
  requiresConsent: false,
};

export default manifest;
