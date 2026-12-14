/**
 * JSON to CSV Converter tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'json-to-csv',
  path: '/json-to-csv/',
  title: 'JSON to CSV Converter – Flatten & Export CSV Online Free',
  description:
    'Convert JSON arrays and nested objects into clean RFC 4180 CSV spreadsheets in your browser. Includes flattening, formula guard, and instant UTF-8 export.',
  locales: {
    en: {
      shortName: 'JSON to CSV',
      title: 'JSON to CSV Converter – Flatten & Export CSV Online Free',
      description:
        'Convert JSON arrays and nested objects into clean RFC 4180 CSV spreadsheets in your browser. Includes flattening, formula guard, and instant UTF-8 export.',
    },
    bn: {
      shortName: 'JSON থেকে CSV',
      title: 'JSON থেকে CSV রূপান্তরকারী - নেস্টেড ডেটা সহজে এক্সপোর্ট করুন',
      description:
        'আপলোড ছাড়াই সরাসরি ব্রাউজারে JSON ডেটা বা ফাইলকে RFC 4180 CSV টেবিলে রূপান্তর করুন। নেস্টেড ফ্ল্যাটেনিং, বাংলা UTF-8 BOM ও ফর্মুলা নিরাপত্তা সমর্থিত।',
    },
    ar: {
      shortName: 'تحويل JSON إلى CSV',
      title: 'محول JSON إلى CSV مجاناً - تسطيح البيانات وتصدير الجداول محلياً',
      description:
        'حوّل مصفوفات وكائنات JSON المتداخلة إلى ملفات CSV متوافقة مع Excel محلياً داخل متصفحك مع حماية من حقن الصيغ ودعم كامل للغة العربية و UTF-8.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 11,
  requiresConsent: false,
};

export default manifest;
