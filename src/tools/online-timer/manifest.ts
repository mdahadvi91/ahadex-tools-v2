/**
 * Online Timer tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'online-timer',
  path: '/online-timer/',
  title: 'Online Timer – Free Countdown Timer with Alarm Sound',
  description:
    'Start a free online countdown timer with presets, custom hours, minutes, seconds, and Web Audio alarm alerts. Drift-free local browser timing with zero uploads.',
  locales: {
    en: {
      shortName: 'Online Timer',
      title: 'Online Timer – Free Countdown Timer with Alarm Sound',
      description:
        'Start a free online countdown timer with presets, custom hours, minutes, seconds, and Web Audio alarm alerts. Drift-free local browser timing with zero uploads.',
    },
    bn: {
      shortName: 'অনলাইন টাইমার',
      title: 'অনলাইন টাইমার - ফ্রি কাউন্টডাউন টাইমার ও অ্যালার্ম সাউন্ড',
      description:
        'প্রিসেট বা কাস্টম ঘণ্টা, মিনিট ও সেকেন্ড সেট করে ব্রাউজারে নির্ভুল কাউন্টডাউন টাইমার চালান। অ্যালার্ম সাউন্ড, ফোকাস মোড ও লাইভ ট্যাব ডিসপ্লে সহ সম্পূর্ণ ফ্রি।',
    },
    ar: {
      shortName: 'مؤقت تنازلي عبر الإنترنت',
      title: 'مؤقت تنازلي مجاني عبر الإنترنت مع صوت تنبيه - مؤقت تركيز دقيق',
      description:
        'اضبط مؤقت عد تنازلي دقيقاً في متصفحك باستخدام الإعدادات السريعة أو الساعات والدقائق والثواني المخصصة مع أصوات تنبيه مدمجة ووضع ملء الشاشة مجاناً.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 13,
  requiresConsent: false,
};

export default manifest;
