/**
 * Localized EN, BN, and AR editorial copy for the Remove Background visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Remove Image Backgrounds',
    intro:
      'Follow these three annotated screenshots from the live AI Background Remover to select a photo, run automatic edge-aware cutout segmentation locally in your browser, and download a crisp transparent PNG.',
    steps: [
      {
        stepNumber: 1,
        title: 'Choose Your Photo',
        caption: 'Figure 1 — Local dropzone powered by on-device ONNX segmentation.',
        alt: 'Remove Background upload screen highlighting the dashed image dropzone.',
        summary:
          'Drag a portrait, product photo, or graphic onto the upload box or click to browse your device. The segmentation model runs locally in WebAssembly so your photos stay private.',
        proTipLabel: 'Pro tip',
        proTip:
          'Clear contrast between the subject and background gives the cleanest cutout edges automatically.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Upload Photo',
            explanation:
              'Click here or drop an image to start automatic on-device background removal.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Inspect the Transparent Cutout Preview',
        caption: 'Figure 2 — Live cutout result previewed cleanly before download.',
        alt: 'Remove Background preview area showing the processed subject cutout.',
        summary:
          'After local AI inference completes, inspect the cutout carefully in the preview frame. You can check edges around hair, clothing, or product contours before saving.',
        proTipLabel: 'Pro tip',
        proTip:
          'The first run downloads the compact on-device model once and caches it for instant repeat cutouts.',
        callouts: [
          {
            id: 'cutout-preview',
            pointerLabel: 'Cutout Preview',
            explanation: 'Check how cleanly the subject is separated from its original backdrop.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Transparent PNG',
        caption: 'Figure 3 — One-click export for your clean transparent PNG cutout.',
        alt: 'Remove Background result screen highlighting the Download PNG button.',
        summary:
          'Happy with the cutout? Click the Download button to save a high-resolution transparent PNG ready for thumbnails, stores, or presentations.',
        proTipLabel: 'Pro tip',
        proTip:
          'Place the downloaded PNG straight onto slides, e-commerce listings, or your CV portrait.',
        callouts: [
          {
            id: 'download-png-btn',
            pointerLabel: 'Download PNG',
            explanation:
              'Saves the transparent background cutout directly to your device with no watermark.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির ব্যাকগ্রাউন্ড সরাবেন',
    intro:
      'আসল AI Background Remover-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে ছবি আপলোড করুন, প্রিভিউ যাচাই করুন এবং ট্রান্সপারেন্ট PNG ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ছবি নির্বাচন করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই অন-ডিভাইস AI মডেল চালানোর ড্রপজোন।',
        alt: 'Remove Background আপলোড স্ক্রিনে তীর দিয়ে দেখানো ড্রপজোন।',
        summary:
          'পোর্ট্রেট বা প্রোডাক্ট ছবিটি ড্রপজোনে ছাড়ুন অথবা ক্লিক করে সিলেক্ট করুন। ONNX মডেল আপনার ডিভাইসেই রান হয় বলে কোনো ছবি সার্ভারে যায় না।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'মূল বিষয়বস্তু ও ব্যাকগ্রাউন্ডের মধ্যে ভালো কনট্রাস্ট থাকলে কাটআউট আরও নিখুঁত হয়।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি আপলোড করুন',
            explanation: 'অটোমেটিক ব্যাকগ্রাউন্ড রিমুভ শুরু করতে এখানে ক্লিক করুন বা ছবি ড্রপ করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'কাটআউট প্রিভিউ যাচাই করুন',
        caption: 'চিত্র ২ — ডাউনলোডের আগে ট্রান্সপারেন্ট প্রিভিউ দেখার জায়গা।',
        alt: 'Remove Background প্রিভিউ প্যানেলে কাটআউট ফলাফল চিহ্নিত করা হয়েছে।',
        summary:
          'প্রসেস শেষ হলে প্রিভিউ ফ্রেমে চুল, পোশাক বা প্রোডাক্টের ধারগুলো ঠিকমতো কেটেছে কিনা যাচাই করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'প্রথমবার মডেল একবার লোড হলে পরেরবার থেকে অনেক দ্রুত কাজ করে।',
        callouts: [
          {
            id: 'cutout-preview',
            pointerLabel: 'কাটআউট প্রিভিউ',
            explanation: 'মূল ব্যাকগ্রাউন্ড কত সুন্দরভাবে সরেছে তা এখানে দেখে নিন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ট্রান্সপারেন্ট PNG ডাউনলোড করুন',
        caption: 'চিত্র ৩ — এক ক্লিকেই ওয়াটারমার্কবিহীন PNG ডাউনলোড বাটন।',
        alt: 'Remove Background রেজাল্ট স্ক্রিনে ডাউনলোড বাটন দেখানো হয়েছে।',
        summary: 'ফলাফল পছন্দ হলে Download বাটনে ক্লিক করে হাই-রেজোলিউশন ট্রান্সপারেন্ট PNG সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ডাউনলোড করা PNG সরাসরি থাম্বনেইল, প্রোডাক্ট লিস্টিং বা CV-তে ব্যবহার করতে পারবেন।',
        callouts: [
          {
            id: 'download-png-btn',
            pointerLabel: 'PNG ডাউনলোড',
            explanation: 'ট্রান্সপারেন্ট ব্যাকগ্রাউন্ডসহ ছবিটি সরাসরি ডিভাইসে সেভ করে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: إزالة خلفية الصور',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لاختيار صورتك وتشغيل القص التلقائي محليًا في المتصفح وتحميل صورة PNG شفافة.',
    steps: [
      {
        stepNumber: 1,
        title: 'اختر صورتك',
        caption: 'الشكل ١ — منطقة رفع الصور للمعالجة المحلية بنموذج ONNX.',
        alt: 'شاشة رفع إزالة الخلفية تشير إلى منطقة الإفلات.',
        summary:
          'اسحب صورة شخصية أو منتجًا إلى الإطار أو انقر لاختيارها من جهازك. يعمل النموذج محليًا بالكامل للحفاظ على خصوصيتك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'التباين الواضح بين العنصر والخلفية يمنحك حواف قص أكثر دقة.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'رفع الصورة',
            explanation: 'انقر أو أسقط صورة هنا لبدء إزالة الخلفية تلقائيًا.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'عاين نتيجة القص الشفاف',
        caption: 'الشكل ٢ — معاينة العنصر بعد عزل الخلفية قبل الحفظ.',
        alt: 'منطقة معاينة إزالة الخلفية مع تحديد الصورة المقصوصة.',
        summary:
          'بعد اكتمال المعالجة، راجع حواف القص حول الشعر والملابس أو المنتج داخل إطار المعاينة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يُحفظ النموذج مؤقتًا بعد المرة الأولى لتصبح العمليات التالية أسرع.',
        callouts: [
          {
            id: 'cutout-preview',
            pointerLabel: 'معاينة القص',
            explanation: 'تحقق من نظافة عزل العنصر عن خلفيته الأصلية.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'حمّل صورة PNG شفافة',
        caption: 'الشكل ٣ — زر تحميل ملف PNG بدون خلفية.',
        alt: 'شاشة نتائج إزالة الخلفية تشير إلى زر التحميل.',
        summary: 'انقر على زر التحميل لحفظ صورتك بدقة عالية وخلفية شفافة دون علامة مائية.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'الصورة جاهزة للاستخدام المباشر في التصميمات والعروض والمتاجر الإلكترونية.',
        callouts: [
          {
            id: 'download-png-btn',
            pointerLabel: 'تحميل PNG',
            explanation: 'يحفظ الصورة الشفافة مباشرة على جهازك.',
          },
        ],
      },
    ],
  },
};
