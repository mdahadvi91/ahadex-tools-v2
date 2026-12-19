/**
 * Localized EN, BN, and AR editorial copy for the Image to PDF visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Convert Images to PDF',
    intro:
      'Follow these three annotated screenshots from the real Image to PDF workspace to drop photos, arrange their order in the queue, and export a clean multi-page PDF locally.',
    steps: [
      {
        stepNumber: 1,
        title: 'Add JPG, PNG, or WebP Images',
        caption: 'Figure 1 — Drag multiple photos or scans into the local upload zone.',
        alt: 'Image to PDF upload screen pointing to the dashed image dropzone.',
        summary:
          'Drag one or more images onto the dropzone, or click to select photos from your computer or phone. Every image is decoded inside your browser with zero uploads.',
        proTipLabel: 'Pro tip',
        proTip:
          'You can mix JPG, PNG, and WebP photos in the same PDF document—they are normalized cleanly to PDF pages.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Add Images',
            explanation: 'Click here or drop photos directly to build your PDF page queue.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Review and Arrange Your Image Queue',
        caption: 'Figure 2 — Check thumbnails and ordering before generating the PDF.',
        alt: 'Image to PDF queue screen highlighting the loaded image cards and controls.',
        summary:
          'Inspect the queued images to confirm they appear in the exact page order you want. Scroll below the queue to adjust page size, orientation, or margins before pressing Create PDF.',
        proTipLabel: 'Pro tip',
        proTip:
          'Remove accidental duplicates directly from the queue card before generating the final file.',
        callouts: [
          {
            id: 'image-queue',
            pointerLabel: 'Image Page Queue',
            explanation:
              'Preview every image queued for the PDF and reorder or remove pages before exporting.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Preview Result and Download PDF',
        caption: 'Figure 3 — Instant download button and generated PDF details panel.',
        alt: 'Image to PDF result screen highlighting the Download PDF button and output card.',
        summary:
          'When your PDF finishes building, check the summary card and click Download PDF to save your multi-page document directly to your device.',
        proTipLabel: 'Pro tip',
        proTip:
          'Want to attach extra text pages later? Combine this output with another document using Merge PDF.',
        callouts: [
          {
            id: 'download-pdf-btn',
            pointerLabel: 'Download PDF',
            explanation: 'Saves the freshly compiled multi-page PDF locally with no watermark.',
          },
          {
            id: 'result-panel',
            pointerLabel: 'PDF Output Panel',
            explanation: 'Displays the final page summary and keeps the download link ready.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবি থেকে PDF বানাবেন',
    intro:
      'আসল Image to PDF ইন্টারফেসের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে একাধিক ছবি সাজান এবং কোনো আপলোড ছাড়াই পরিষ্কার PDF তৈরি করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'JPG, PNG বা WebP ছবি যোগ করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই একাধিক ছবি লোড করার ড্রপজোন।',
        alt: 'Image to PDF আপলোড স্ক্রিনে তীর দিয়ে দেখানো ইমেজ ড্রপজোন।',
        summary:
          'এক বা একাধিক ছবি ড্র্যাগ করে আপলোড বক্সে ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে সিলেক্ট করুন। সব ছবি ব্রাউজারেই প্রসেস হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'একই PDF-এর ভেতর JPG, PNG ও WebP—সব ফরম্যাটের ছবি একসাথে ব্যবহার করতে পারবেন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি যোগ করুন',
            explanation: 'PDF তৈরি করার জন্য ছবি নির্বাচন করতে এখানে ক্লিক করুন বা ড্রপ করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ছবির কিউ যাচাই ও সাজান',
        caption: 'চিত্র ২ — PDF তৈরির আগে ছবির থাম্বনেইল ও ক্রম যাচাই করুন।',
        alt: 'Image to PDF কিউ স্ক্রিনে ছবির তালিকা ও কন্ট্রোল চিহ্নিত করা হয়েছে।',
        summary:
          'কিউতে থাকা ছবিগুলো সঠিক ক্রমে আছে কিনা দেখে নিন। নিচে স্ক্রল করে পেজ সাইজ, ওরিয়েন্টেশন বা মার্জিন ঠিক করে PDF তৈরি করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ভুলবশত যুক্ত হওয়া অতিরিক্ত ছবি কিউ থেকেই মুছে ফেলতে পারবেন।',
        callouts: [
          {
            id: 'image-queue',
            pointerLabel: 'ছবির কিউ তালিকা',
            explanation: 'এক্সপোর্টের আগে প্রতিটি ছবির ক্রম ও প্রিভিউ এখান থেকে দেখে নিন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ফলাফল দেখে PDF ডাউনলোড করুন',
        caption: 'চিত্র ৩ — তৈরি হওয়া PDF-এর প্যানেল ও সরাসরি ডাউনলোড বাটন।',
        alt: 'Image to PDF রেজাল্ট স্ক্রিনে ডাউনলোড বাটন ও আউটপুট প্যানেল দেখানো হয়েছে।',
        summary:
          'PDF তৈরি শেষ হলে সামারি কার্ডে তথ্য দেখে Download PDF বাটনে ক্লিক করে সরাসরি ডিভাইসে সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'আরও ডকুমেন্ট যুক্ত করতে চাইলে এই ফাইলটি Merge PDF টুলে নিয়ে ব্যবহার করুন।',
        callouts: [
          {
            id: 'download-pdf-btn',
            pointerLabel: 'PDF ডাউনলোড',
            explanation: 'ওয়াটারমার্ক ছাড়াই নতুন তৈরি মাল্টি-পেজ PDF সেভ করে।',
          },
          {
            id: 'result-panel',
            pointerLabel: 'আউটপুট প্যানেল',
            explanation: 'তৈরি হওয়া PDF-এর বিস্তারিত সারাংশ এখানে দেখা যায়।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تحويل الصور إلى PDF',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة من أداة تحويل الصور إلى PDF الفعلية لإضافة الصور وترتيبها وتصدير مستند PDF متعدد الصفحات محليًا.',
    steps: [
      {
        stepNumber: 1,
        title: 'أضف صور JPG أو PNG أو WebP',
        caption: 'الشكل ١ — منطقة رفع الصور داخل المتصفح دون رفعها للخادم.',
        alt: 'شاشة رفع تحويل الصور إلى PDF تشير إلى منطقة الإفلات.',
        summary:
          'اسحب صورة أو عدة صور إلى مربع الرفع أو انقر لاختيارها من جهازك. تتم معالجة الصور بالكامل داخل متصفحك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يمكنك خلط صور JPG وPNG وWebP داخل نفس مستند PDF بسهولة.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'إضافة صور',
            explanation: 'انقر هنا أو أسقط الصور مباشرة لبناء صفحات ملف PDF.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'راجع قائمة الصور ورتّبها',
        caption: 'الشكل ٢ — معاينة الصور المصغّرة وترتيبها قبل إنشاء الملف.',
        alt: 'شاشة قائمة الصور مع تحديد بطاقات الصور المضافة.',
        summary:
          'تأكد من ترتيب الصور حسب تسلسل الصفحات المطلوب. مرّر لأسفل لضبط حجم الصفحة والهوامش والاتجاه قبل إنشاء الملف.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'احذف أي صورة مكررة مباشرة من بطاقة القائمة قبل التصدير النهائي.',
        callouts: [
          {
            id: 'image-queue',
            pointerLabel: 'قائمة الصور',
            explanation: 'اعرض كل الصور المضافة وتحقق من ترتيبها قبل التحويل.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'عاين النتيجة وحمّل ملف PDF',
        caption: 'الشكل ٣ — زر التحميل المباشر ولوحة تفاصيل ملف PDF الناتج.',
        alt: 'شاشة نتائج تحويل الصور إلى PDF تشير إلى زر التحميل.',
        summary:
          'بعد اكتمال الإنشاء، اضغط على زر تحميل PDF لحفظ المستند متعدد الصفحات مباشرة على جهازك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'لإضافة مستندات أخرى إلى هذا الملف، استخدم أداة دمج PDF بعد التنزيل.',
        callouts: [
          {
            id: 'download-pdf-btn',
            pointerLabel: 'تحميل PDF',
            explanation: 'يحفظ ملف PDF الجديد محليًا دون علامة مائية.',
          },
          {
            id: 'result-panel',
            pointerLabel: 'لوحة النتيجة',
            explanation: 'تعرض ملخص الملف الناتج وتُبقي رابط التحميل جاهزًا.',
          },
        ],
      },
    ],
  },
};
