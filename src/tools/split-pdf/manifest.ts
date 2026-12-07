/**
 * Split PDF tool manifest.
 */

import type { ToolManifest } from '../../config/tools';

export const manifest: ToolManifest = {
  slug: 'split-pdf',
  path: '/split-pdf/',
  title: 'Free Split PDF - Extract Pages & Split PDFs in Your Browser',
  description:
    'Extract specific PDF page ranges or burst pages into separate PDFs directly in your browser. Zero uploads, zero signup, instant save.',
  locales: {
    en: {
      shortName: 'Split PDF',
      title: 'Free Split PDF - Extract Pages & Split PDFs in Your Browser',
      description:
        'Extract specific PDF page ranges or burst pages into separate PDFs directly in your browser. Zero uploads, zero signup, instant save.',
    },
    bn: {
      shortName: 'PDF স্প্লিট করুন',
      title: 'ফ্রি PDF স্প্লিট - ব্রাউজারেই PDF-এর পৃষ্ঠা আলাদা করুন',
      description:
        'আপলোড ছাড়াই সরাসরি ব্রাউজারে PDF থেকে নির্দিষ্ট পৃষ্ঠার রেঞ্জ বের করুন বা প্রতিটি পৃষ্ঠাকে আলাদা PDF ফাইলে ভাগ করে ZIP বা একক ডাউনলোড করুন।',
    },
    ar: {
      shortName: 'تقسيم ملف PDF',
      title: 'تقسيم PDF مجاناً - استخراج الصفحات وتقسيم الملفات بالمتصفح',
      description:
        'استخرج نطاقات صفحات محددة أو قسّم كل صفحة من ملف PDF إلى ملفات منفصلة مباشرة داخل متصفحك مع حفظ الجودة دون رفع الملفات.',
    },
  },
  indexable: true,
  sitemap: true,
  status: 'live',
  launchOrder: 5,
  requiresConsent: false,
};

export default manifest;
