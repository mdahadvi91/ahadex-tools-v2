/**
 * Privacy Photo Blur & Redact tool manifest (filesystem-discovered).
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'blur-photo',
  path: '/blur-photo/',
  title: 'Blur Photo Online – Pixelate Faces & Redact Sensitive Info Free',
  description:
    'Blur faces, pixelate license plates, and redact sensitive numbers on JPG, PNG, and WebP images directly in your browser without uploading files to any server.',
  locales: {
    en: {
      shortName: 'Blur & Redact Photo',
      title: 'Blur Photo Online – Pixelate Faces & Redact Sensitive Info Free',
      description:
        'Blur faces, pixelate license plates, and redact sensitive numbers on JPG, PNG, and WebP images directly in your browser without uploading files to any server.',
    },
    bn: {
      shortName: 'ছবি ব্লার ও রিড্যাক্ট',
      title: 'ছবি ব্লার ও সেন্সর টুল – মুখ, নম্বর প্লেট ও গোপন তথ্য ঢাকুন',
      description:
        'সার্ভারে আপলোড না করেই ব্রাউজারে ছবি থেকে মুখ, গাড়ির নম্বর প্লেট, NID বা স্ক্রিনশটের সংবেদনশীল অংশ Blur, Pixelate ও কালো বক্স দিয়ে ঢাকুন।',
    },
    ar: {
      shortName: 'تمويه وإخفاء الصور',
      title: 'أداة تمويه وتغطية الصور – إخفاء الوجوه والبيانات الحساسة مجاناً',
      description:
        'قم بتمويه الوجوه وتغطية لوحات السيارات والأرقام الحساسة في صور JPG وPNG وWebP مباشرة داخل متصفحك دون رفع الملفات لأي خادم.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 10,
  requiresConsent: false,
};

export default manifest;
