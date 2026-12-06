/**
 * Free CV Builder & CV Maker Online tool manifest.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'cv-maker',
  path: '/cv-maker/',
  title: 'Free CV Builder & CV Maker Online - Create Resume PDF Free',
  description:
    'Free CV Builder and Resume Maker with 20 ready-made templates, 21 professions, hobbies, auto-save, live preview, and local A4, Letter, or Legal PDF.',
  locales: {
    en: {
      shortName: 'CV Maker',
      title: 'Free CV Builder & CV Maker Online - Create Resume PDF Free',
      description:
        'Free CV Builder and Resume Maker with 20 ready-made templates, 21 professions, hobbies, auto-save, live preview, and local A4, Letter, or Legal PDF.',
    },
    bn: {
      shortName: 'CV মেকার',
      title: 'ফ্রি CV মেকার ও রিজিউম বিল্ডার - ৩ ভাষায় রেডি টেমপ্লেট ও PDF',
      description:
        '২০টি রেডি টেমপ্লেট, ২১টি পেশার ডেমো এবং বাংলা, ইংরেজি ও আরবি ভাষায় লাইভ প্রিভিউসহ বিনামূল্যে CV তৈরি করে A4, Letter বা Legal PDF ডাউনলোড করুন।',
    },
    ar: {
      shortName: 'صانع السيرة الذاتية',
      title: 'صانع السيرة الذاتية مجاناً - ٢٠ قالب جاهز وتصدير PDF بـ ٣ لغات',
      description:
        'صمّم سيرتك الذاتية مجاناً عبر ٢٠ قالباً جاهزاً و٢١ مهنة بالعربية والإنجليزية والبنغالية مع معاينة مباشرة وتصدير PDF محلي بمقاس A4 وLetter.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 6,
  requiresConsent: false,
};

export default manifest;
