/**
 * Localized EN, BN, and AR editorial copy for the PDF to JPG visual step guide.
 * Strictly documents only supported output formats: JPG and PNG (Finding #12).
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Convert PDF to JPG',
    intro:
      'Follow these three annotated screenshots from the real PDF to JPG converter to choose your PDF, set output image format (JPG or PNG) and DPI resolution, and export individual pages or a ZIP bundle.',
    steps: [
      {
        stepNumber: 1,
        title: 'Upload Your PDF File',
        caption:
          'Figure 1 — Client-side dropzone that renders PDF pages using local canvas graphics.',
        alt: 'PDF to JPG upload screen pointing to the dashed file dropzone.',
        summary:
          'Drag and drop a PDF into the upload box or click to browse your device. Pages are rendered directly in browser memory via PDF.js so private documents never touch a remote server.',
        proTipLabel: 'Pro tip',
        proTip:
          'Wait a moment after selecting a multi-page file while the workspace counts pages and prepares the thumbnail selector.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Choose PDF File',
            explanation: 'Click inside this zone or drag a PDF here to load all its pages locally.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Pick Output Format and Resolution (DPI)',
        caption: 'Figure 2 — Select JPG or PNG and choose crisp render resolution.',
        alt: 'PDF to JPG settings highlighting the image format dropdown and DPI selector.',
        summary:
          'Choose your preferred image format (JPG for photos and smaller sizes, or PNG for crisp text diagrams) and pick the DPI resolution that matches how you will share or print the images.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use 150 DPI for slides and emails, or 300 DPI for sharp printing and detailed charts.',
        callouts: [
          {
            id: 'format-select',
            pointerLabel: 'Image Format',
            explanation: 'Switch between JPG and PNG before clicking convert below the options.',
          },
          {
            id: 'dpi-select',
            pointerLabel: 'DPI Resolution',
            explanation: 'Controls rendered pixel sharpness for every converted page.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Preview Converted Pages and Download ZIP',
        caption: 'Figure 3 — Rendered page gallery with one-click Download All ZIP export.',
        alt: 'PDF to JPG results screen showing the ZIP button and rendered image gallery.',
        summary:
          'Once conversion completes, every rendered page appears in the gallery below. Download individual page images directly or grab all converted images in one tidy ZIP archive.',
        proTipLabel: 'Pro tip',
        proTip:
          'Need even smaller web assets? Run the downloaded images through our Image Compressor tool next.',
        callouts: [
          {
            id: 'download-zip-btn',
            pointerLabel: 'Download ZIP',
            explanation:
              'Bundles every converted page image into a single ZIP file for instant saving.',
          },
          {
            id: 'rendered-results',
            pointerLabel: 'Page Gallery',
            explanation: 'Inspect each rendered image preview and save single pages as needed.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে PDF থেকে JPG তৈরি করবেন',
    intro:
      'আসল PDF to JPG টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে PDF আপলোড করুন, JPG বা PNG ফরম্যাট ও DPI ঠিক করুন এবং এক ক্লিকে সব ছবি ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'PDF ফাইল আপলোড করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই PDF পেজ রেন্ডার করার নিরাপদ ড্রপজোন।',
        alt: 'PDF to JPG আপলোড স্ক্রিনে তীর দিয়ে দেখানো ফাইল আপলোড বক্স।',
        summary:
          'আপলোড বক্সে আপনার PDF ড্র্যাগ করুন অথবা ক্লিক করে ডিভাইস থেকে সিলেক্ট করুন। PDF.js দিয়ে ব্রাউজারেই সব পেজ ইমেজে রূপান্তরিত হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'বেশি পেজের PDF হলে প্রিভিউ লোড হওয়ার জন্য এক-দুই সেকেন্ড অপেক্ষা করুন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'PDF বেছে নিন',
            explanation: 'সব পেজ ব্রাউজারে লোড করতে এখানে ক্লিক করুন বা ফাইল ছাড়ুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ফরম্যাট ও DPI রেজোলিউশন ঠিক করুন',
        caption: 'চিত্র ২ — JPG অথবা PNG ফরম্যাট এবং ছবির স্পষ্টতা (DPI) নির্বাচন।',
        alt: 'PDF to JPG সেটিংসে ফরম্যাট ও DPI সিলেক্টর চিহ্নিত করা হয়েছে।',
        summary:
          'প্রয়োজন অনুযায়ী JPG বা PNG ফরম্যাট বেছে নিন এবং স্লাইড, ওয়েব বা প্রিন্টের জন্য উপযুক্ত DPI রেজোলিউশন সিলেক্ট করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'সাধারণ শেয়ারিংয়ের জন্য 150 DPI এবং প্রিন্টিং বা চার্টের জন্য 300 DPI সবচেয়ে ভালো।',
        callouts: [
          {
            id: 'format-select',
            pointerLabel: 'ইমেজ ফরম্যাট',
            explanation: 'আউটপুট ছবির ধরন (JPG অথবা PNG) এখান থেকে পরিবর্তন করুন।',
          },
          {
            id: 'dpi-select',
            pointerLabel: 'DPI রেজোলিউশন',
            explanation: 'প্রতিটি রূপান্তরিত পেজের পিক্সেল ও শার্পনেস নিয়ন্ত্রণ করে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ছবি দেখে ZIP ডাউনলোড করুন',
        caption: 'চিত্র ৩ — রূপান্তরিত পেজ গ্যালারি ও Download ZIP বাটন।',
        alt: 'PDF to JPG রেজাল্ট স্ক্রিনে ZIP বাটন ও গ্যালারি দেখানো হয়েছে।',
        summary:
          'কনভার্শন শেষ হলে সব ছবি নিচের গ্যালারিতে দেখা যাবে। আলাদা আলাদা ছবি অথবা এক ক্লিকেই সব ছবি একটি ZIP ফাইলে ডাউনলোড করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ওয়েবসাইটে আপলোড করার আগে Image Compressor দিয়ে ছবিগুলো আরও হালকা করে নিতে পারবেন।',
        callouts: [
          {
            id: 'download-zip-btn',
            pointerLabel: 'ZIP ডাউনলোড',
            explanation: 'সবগুলো পেজ ইমেজ একসাথে একটি ZIP ফাইলে সেভ করে।',
          },
          {
            id: 'rendered-results',
            pointerLabel: 'রেজাল্ট গ্যালারি',
            explanation: 'প্রতিটি পেজের প্রিভিউ দেখে আলাদাভাবেও সেভ করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تحويل PDF إلى JPG',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لاختيار ملف PDF وضبط صيغة JPG أو PNG ودقة DPI وتحميل الصفحات منفردة أو داخل ملف ZIP.',
    steps: [
      {
        stepNumber: 1,
        title: 'ارفع ملف PDF',
        caption: 'الشكل ١ — منطقة رفع الملف لمعالجة الصفحات محليًا عبر المتصفح.',
        alt: 'شاشة رفع تحويل PDF إلى JPG تشير إلى منطقة الإفلات.',
        summary:
          'اسحب ملف PDF إلى مربع الرفع أو انقر لاختياره من جهازك. تتم عملية التصيير بالكامل داخل ذاكرة المتصفح للحفاظ على خصوصيتك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'انتظر لحظة عند تحميل ملف كبير حتى يجهز المتصفح عدد الصفحات والمعاينات.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'اختر ملف PDF',
            explanation: 'انقر أو أسقط المستند هنا لتحميل صفحاته محليًا.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'اختر الصيغة ودقة العرض (DPI)',
        caption: 'الشكل ٢ — تحديد صيغة JPG أو PNG ودقة التصيير.',
        alt: 'إعدادات تحويل PDF إلى JPG مع تحديد الصيغة والدقة.',
        summary:
          'اختر الصيغة المناسبة لاستخدامك (JPG للصور والأحجام الأصغر، أو PNG للنصوص الواضحة والرسوم) وحدد دقة DPI المناسبة للعرض أو الطباعة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اختر 150 DPI للعروض والويب، أو 300 DPI للطباعة عالية الوضوح.',
        callouts: [
          {
            id: 'format-select',
            pointerLabel: 'صيغة الصورة',
            explanation: 'بدّل بين JPG وPNG قبل تشغيل التحويل.',
          },
          {
            id: 'dpi-select',
            pointerLabel: 'دقة DPI',
            explanation: 'تتحكم في وضوح وحدّة كل صفحة بعد تحويلها إلى صورة.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'عاين الصور وحمّل ملف ZIP',
        caption: 'الشكل ٣ — معرض الصفحات المحولة وزر تحميل الكل بصيغة ZIP.',
        alt: 'شاشة نتائج تحويل PDF إلى JPG تشير إلى زر ZIP ومعرض الصور.',
        summary:
          'بعد اكتمال التحويل، تظهر كل الصفحات في المعرض أدناه. يمكنك تحميل كل صورة على حدة أو تنزيل جميع الصفحات في ملف ZIP واحد.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'لتقليل حجم الصور أكثر للنشر على الويب، استخدم أداة ضغط الصور بعد التحويل.',
        callouts: [
          {
            id: 'download-zip-btn',
            pointerLabel: 'تحميل ZIP',
            explanation: 'يجمع كل الصور المحولة في ملف مضغوط واحد للتنزيل الفوري.',
          },
          {
            id: 'rendered-results',
            pointerLabel: 'معرض الصفحات',
            explanation: 'عاين كل صفحة وتصفّح الصور أو احفظ ما تحتاجه منفردًا.',
          },
        ],
      },
    ],
  },
};
