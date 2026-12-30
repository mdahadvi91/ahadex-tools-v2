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
      title: 'Blur Photo Online – Face Blur & Photo Redact | AHADEX',
      description:
        'Blur faces, pixelate license plates, and redact ID cards or screenshots on JPG, PNG & WebP photos locally in your browser. No uploads, no watermark, free.',
    },
    bn: {
      shortName: 'ছবি ব্লার ও রিড্যাক্ট',
      title: 'ছবি ব্লার ও মুখ ঝাপসা করার টুল – নম্বর প্লেট ও NID ঢাকুন',
      description:
        'সার্ভারে আপলোড না করেই ব্রাউজারে ছবি ব্লার, মুখ ঝাপসা করা, নম্বর প্লেট ও NID কার্ডের গোপন তথ্য Pixelate বা সলিড বক্স দিয়ে নিরাপদে ঢাকুন।',
    },
    ar: {
      shortName: 'تمويه وتغبيش الصور',
      title: 'تمويه وتغبيش الصور – طمس الوجه وإخفاء الأرقام مجاناً',
      description:
        'قم بتمويه وتغبيش الوجوه وطمس لوحات السيارات وأرقام الهوية في صور JPG وPNG وWebP داخل متصفحك مجاناً بدون رفع الملفات لأي خادم.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 10,
  requiresConsent: false,
};

export default manifest;
