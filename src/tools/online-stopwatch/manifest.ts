/**
 * Online Stopwatch tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'online-stopwatch',
  path: '/online-stopwatch/',
  title: 'Online Stopwatch – Free Lap Timer & Millisecond Split Tool',
  description:
    'Track elapsed time with centisecond precision, unlimited lap splits, fastest/slowest lap analysis, and instant CSV or TXT export in your browser.',
  locales: {
    en: {
      shortName: 'Online Stopwatch',
      title: 'Online Stopwatch – Free Lap Timer & Millisecond Split Tool',
      description:
        'Track elapsed time with centisecond precision, unlimited lap splits, fastest/slowest lap analysis, and instant CSV or TXT export in your browser.',
    },
    bn: {
      shortName: 'অনলাইন স্টপওয়াচ',
      title: 'অনলাইন স্টপওয়াচ - ফ্রি ল্যাপ টাইমার ও মিলিসেকেন্ড স্প্লিট ট্র্যাকার',
      description:
        'ব্রাউজারে মিলিসেকেন্ড নির্ভুলতায় সময় মাপুন। সীমাহীন ল্যাপ রেকর্ড, দ্রুততম/ধীরতম ল্যাপ বিশ্লেষণ, কিবোর্ড শর্টকাট এবং তাৎক্ষণিক CSV বা TXT এক্সপোর্ট সুবিধাসহ সম্পূর্ণ ফ্রি।',
    },
    ar: {
      shortName: 'ساعة إيقاف عبر الإنترنت',
      title: 'ساعة إيقاف مجانية عبر الإنترنت - حساب اللفات والفواصل الزمنية بدقة',
      description:
        'قس الوقت المنقضي بدقة أجزاء الثانية مباشرة في متصفحك مع تسجيل عدد غير محدود من اللفات وتحديد أسرع وأبطأ لفة وتصدير فوري لملفات CSV وTXT.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 17,
  requiresConsent: false,
};

export default manifest;
