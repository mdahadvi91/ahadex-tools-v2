/**
 * Localized EN, BN, and AR editorial copy for the Image Resizer visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Resize an Image',
    intro:
      'Follow these three annotated screenshots from the real Image Resizer interface to load images, set exact pixel dimensions and output format, and save crisp resized copies locally.',
    steps: [
      {
        stepNumber: 1,
        title: 'Upload One or More Images',
        caption: 'Figure 1 — Drag photos or graphics into the local browser dropzone.',
        alt: 'Image Resizer upload screen highlighting the dashed file dropzone.',
        summary:
          'Drag your JPG, PNG, WebP, or AVIF images into the upload panel or click to select from your device. Original pixel dimensions are read instantly in browser memory.',
        proTipLabel: 'Pro tip',
        proTip:
          'Resize photos in batches when preparing product galleries or blog thumbnails with matching widths.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Choose Images',
            explanation:
              'Click inside the frame or drop files here to add them to the resize queue.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Enter Pixel Width, Format, and Resize',
        caption: 'Figure 2 — Set exact target width, output format, and run the resize.',
        alt: 'Image Resizer controls highlighting width input, format selector, and Resize button.',
        summary:
          'Type your target pixel width (height adjusts automatically when aspect lock is on), choose an output format such as WebP, JPG, or PNG, and click Resize.',
        proTipLabel: 'Pro tip',
        proTip: 'Keep aspect ratio locked to avoid stretching portraits, logos, or product shots.',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'Target Width',
            explanation:
              'Enter the exact width in pixels required for your website, social post, or form.',
          },
          {
            id: 'format-select',
            pointerLabel: 'Output Format',
            explanation: 'Export as JPG, PNG, WebP, or preserve the original file format.',
          },
          {
            id: 'resize-btn',
            pointerLabel: 'Resize Action',
            explanation: 'Generates crisp resized images locally inside your browser.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Your Resized Image',
        caption: 'Figure 3 — One-click download for each resized image result.',
        alt: 'Image Resizer results screen pointing to the Download button.',
        summary:
          'Check the new dimensions displayed beside each file and click Download to save your resized image directly with no watermark.',
        proTipLabel: 'Pro tip',
        proTip:
          'Follow up with Image Compressor if you also need to squeeze file size under a strict KB limit.',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'Download File',
            explanation: 'Saves the resized image directly to your computer or phone.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির সাইজ (Resize) করবেন',
    intro:
      'আসল Image Resizer টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে ছবি আপলোড করুন, নির্দিষ্ট পিক্সেল মাপ ও ফরম্যাট দিন এবং ব্রাউজার থেকেই ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'এক বা একাধিক ছবি আপলোড করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই ছবি লোড করার নিরাপদ ড্রপজোন।',
        alt: 'Image Resizer আপলোড স্ক্রিনে তীর দিয়ে দেখানো ইমেজ ড্রপজোন।',
        summary:
          'ড্র্যাগ করে ছবি ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে সিলেক্ট করুন। ছবির বর্তমান পিক্সেল মাপ সাথে সাথেই ব্রাউজারে দেখা যাবে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ব্লগ বা ই-কমার্সের সব ছবির প্রস্থ একরকম রাখতে একসাথে ব্যাচ রিসাইজ করুন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি নির্বাচন করুন',
            explanation: 'রিসাইজ কিউতে ছবি যোগ করতে এখানে ক্লিক করুন বা ফাইল ড্রপ করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'পিক্সেল প্রস্থ ও ফরম্যাট দিয়ে রিসাইজ করুন',
        caption: 'চিত্র ২ — নতুন Width, ফরম্যাট সিলেক্টর ও Resize বাটন।',
        alt: 'Image Resizer সেটিংসে Width বক্স, ফরম্যাট সিলেক্টর ও Resize বাটন চিহ্নিত।',
        summary:
          'কাঙ্ক্ষিত প্রস্থ (Width) পিক্সেলে লিখুন, আউটপুট ফরম্যাট বেছে নিন এবং Resize বাটনে ক্লিক করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ছবি যাতে চ্যাপ্টা বা লম্বা না হয়ে যায় সেজন্য অ্যাসপেক্ট রেশিও লক অন রাখুন।',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'টার্গেট প্রস্থ (px)',
            explanation: 'ওয়েবসাইট বা ফর্মের জন্য প্রয়োজনীয় সঠিক পিক্সেল প্রস্থ এখানে লিখুন।',
          },
          {
            id: 'format-select',
            pointerLabel: 'আউটপুট ফরম্যাট',
            explanation: 'JPG, PNG, WebP অথবা আসল ফরম্যাটে এক্সপোর্ট করুন।',
          },
          {
            id: 'resize-btn',
            pointerLabel: 'Resize বাটন',
            explanation: 'ব্রাউজারের ভেতরেই নতুন মাপের ছবি তৈরি করতে এখানে ক্লিক করুন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'রিসাইজ করা ছবি ডাউনলোড করুন',
        caption: 'চিত্র ৩ — নতুন মাপের ছবির পাশে সরাসরি ডাউনলোড বাটন।',
        alt: 'Image Resizer রেজাল্ট স্ক্রিনে ডাউনলোড বাটন দেখানো হয়েছে।',
        summary: 'ফাইলের নতুন মাপ দেখে Download বাটনে ক্লিক করে ওয়াটারমার্ক ছাড়াই ছবিটি সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ফাইলের KB সাইজ আরও কমাতে চাইলে রিসাইজের পর Image Compressor ব্যবহার করুন।',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'ডাউনলোড বাটন',
            explanation: 'রিসাইজ করা ছবিটি সরাসরি ডিভাইসে সংরক্ষণ করে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تغيير حجم الصور بالبكسل',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لرفع الصور وتحديد الأبعاد الدقيقة وصيغة الإخراج وحفظ النسخ المعدّلة محليًا.',
    steps: [
      {
        stepNumber: 1,
        title: 'ارفع صورة أو عدة صور',
        caption: 'الشكل ١ — منطقة رفع الصور داخل المتصفح مباشرة.',
        alt: 'شاشة رفع تغيير حجم الصور تشير إلى منطقة الإفلات.',
        summary:
          'اسحب الصور إلى الإطار المتقطع أو انقر لاختيارها من جهازك لتقرأ الأبعاد الأصلية فورًا دون رفعها لأي خادم.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'استخدم الدفعات عند تجهيز صور المنتجات أو المقالات بنفس العرض.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'اختر الصور',
            explanation: 'انقر أو أسقط الصور هنا لإضافتها إلى قائمة تغيير الحجم.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'حدد العرض والصيغة ثم غيّر الحجم',
        caption: 'الشكل ٢ — حقل العرض وقائمة الصيغة وزر تغيير الحجم.',
        alt: 'إعدادات تغيير حجم الصور مع تحديد العرض والصيغة وزر Resize.',
        summary:
          'أدخل العرض المطلوب بالبكسل واختر صيغة الإخراج المناسبة، ثم انقر على زر Resize لإنشاء الصورة الجديدة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'حافظ على قفل نسبة العرض إلى الارتفاع لمنع تشوّه الصور.',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'العرض المطلوب',
            explanation: 'اكتب العرض الدقيق بالبكسل لموقعك أو منصات التواصل.',
          },
          {
            id: 'format-select',
            pointerLabel: 'صيغة الإخراج',
            explanation: 'اختر JPG أو PNG أو WebP أو الاحتفاظ بالصيغة الأصلية.',
          },
          {
            id: 'resize-btn',
            pointerLabel: 'تغيير الحجم',
            explanation: 'يولّد النسخ المعدّلة فورًا داخل متصفحك.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'حمّل الصورة الجديدة',
        caption: 'الشكل ٣ — زر التحميل المباشر بجوار كل صورة.',
        alt: 'شاشة نتائج تغيير حجم الصور تشير إلى زر التحميل.',
        summary:
          'راجع الأبعاد الجديدة ثم اضغط على زر التحميل لحفظ الصورة على جهازك دون علامة مائية.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يمكنك استخدام ضاغط الصور بعدها لتقليل حجم الملف بالكيلوبايت.',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'تحميل الملف',
            explanation: 'يحفظ الصورة ذات الأبعاد الجديدة مباشرة على جهازك.',
          },
        ],
      },
    ],
  },
};
