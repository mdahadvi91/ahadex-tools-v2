/**
 * Scientific Calculator tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'scientific-calculator',
  path: '/scientific-calculator/',
  title: 'Scientific Calculator – Free Online Trigonometry & Log Tool',
  description:
    'Solve scientific math equations with sin, cos, tan, log, ln, powers, roots, factorials, DEG/RAD toggle, memory, and clickable history locally in your browser.',
  locales: {
    en: {
      shortName: 'Scientific Calculator',
      title: 'Scientific Calculator – Free Online Trigonometry & Log Tool',
      description:
        'Solve scientific math equations with sin, cos, tan, log, ln, powers, roots, factorials, DEG/RAD toggle, memory, and clickable history locally in your browser.',
    },
    bn: {
      shortName: 'সায়েন্টিফিক ক্যালকুলেটর',
      title: 'সায়েন্টিফিক ক্যালকুলেটর - ত্রিকোণমিতি, লগ ও ফ্যাক্টোরিয়াল ক্যালকুলেটর',
      description:
        'ব্রাউজারে sin, cos, tan, log, ln, পাওয়ার, বর্গমূল, ফ্যাক্টোরিয়াল এবং DEG/RAD মোডে জটিল গণিত সমাধান করুন। হিস্টোরি, ANS ও মেমোরি সুবিধাসহ সম্পূর্ণ ফ্রি।',
    },
    ar: {
      shortName: 'الآلة الحاسبة العلمية',
      title: 'آلة حاسبة علمية مجانية عبر الإنترنت - حساب المثلثات واللوغاريتمات',
      description:
        'احسب الدوال المثلثية sin وcos وtan واللوغاريتمات log وln والأسس والجذور والمضروب بوضعي DEG وRAD مع سجل الحسابات والذاكرة محلياً في متصفحك.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 15,
  requiresConsent: false,
};

export default manifest;
