/**
 * Word Counter tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'word-counter',
  path: '/word-counter/',
  title: 'Word Counter – Count Words, Characters & Reading Time Online',
  description:
    'Count words, characters, sentences, paragraphs, lines, reading time, and top keyword density directly in your browser. Supports English, Bengali, and Arabic.',
  locales: {
    en: {
      shortName: 'Word Counter',
      title: 'Word Counter – Count Words, Characters & Reading Time Online',
      description:
        'Count words, characters, sentences, paragraphs, lines, reading time, and top keyword density directly in your browser. Supports English, Bengali, and Arabic.',
    },
    bn: {
      shortName: 'ওয়ার্ড কাউন্টার',
      title: 'ওয়ার্ড কাউন্টার - শব্দ, অক্ষর, বাক্য ও পড়ার সময় গণনার ফ্রি টুল',
      description:
        'ব্রাউজারে তাৎক্ষণিকভাবে শব্দ, স্পেসসহ ও স্পেসছাড়া অক্ষর, বাক্য, অনুচ্ছেদ, পড়ার সময় এবং কিওয়ার্ড ঘনত্ব মাপুন। বাংলা, ইংরেজি ও আরবি টেক্সট সম্পূর্ণ সমর্থিত।',
    },
    ar: {
      shortName: 'عداد الكلمات',
      title: 'عداد الكلمات والأحرف مجاناً - حساب وقت القراءة وكثافة الكلمات محلياً',
      description:
        'احسب عدد الكلمات والأحرف مع وبدون مسافات والجمل والفقرات وزمن القراءة وتكرار الكلمات المفتاحية فوراً في متصفحك مع دعم كامل للعربية والإنجليزية والبنغالية.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 14,
  requiresConsent: false,
};

export default manifest;
