/**
 * Localized EN, BN, and AR editorial copy for the PDF Compressor visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Compress a PDF',
    intro:
      'Follow these three annotated screenshots from the real PDF Compressor interface to load a PDF, run local structural optimization, and download the smaller file with crisp text intact.',
    steps: [
      {
        stepNumber: 1,
        title: 'Load Your PDF Document',
        caption: 'Figure 1 — Drag-and-drop zone for zero-upload local PDF compression.',
        alt: 'PDF Compressor upload screen pointing to the dashed PDF dropzone.',
        summary:
          'Drop a PDF directly into the upload box or click to choose one from your device. Everything runs locally in your browser so invoices, resumes, and legal files stay strictly private.',
        proTipLabel: 'Pro tip',
        proTip:
          'Best savings occur on PDFs containing redundant metadata, unoptimized object streams, or incremental save history.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Upload PDF File',
            explanation:
              'Click or drop your PDF document here to queue it for browser-side compression.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Start Lossless Optimization',
        caption: 'Figure 2 — One-click structural compression keeping vector text sharp.',
        alt: 'PDF Compressor screen with arrow highlighting the Compress PDF button.',
        summary:
          'Once your document appears in the queue, click Compress PDF. The optimizer strips redundant metadata, compacts internal object streams, and preserves selectable text and vector graphics without blurring.',
        proTipLabel: 'Pro tip',
        proTip:
          'Unlike aggressive rasterizers, selectable text remains searchable and print-ready after compression.',
        callouts: [
          {
            id: 'compress-action-btn',
            pointerLabel: 'Compress PDF',
            explanation: 'Starts local PDF stream compaction and metadata cleanup immediately.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Inspect Savings and Download',
        caption: 'Figure 3 — View the optimized file summary and download the result.',
        alt: 'PDF Compressor results screen highlighting the summary line and Download button.',
        summary:
          'Compare the before-and-after file sizes shown in the summary line, then click Download to save your smaller PDF right away.',
        proTipLabel: 'Pro tip',
        proTip:
          'If your PDF is mainly full-page scanned photos, try PDF to JPG + Image Compressor + Image to PDF for maximum shrinkage.',
        callouts: [
          {
            id: 'savings-summary',
            pointerLabel: 'Size Summary',
            explanation: 'Check the optimized filename and size reduction before saving.',
          },
          {
            id: 'download-compressed-btn',
            pointerLabel: 'Download PDF',
            explanation: 'Downloads the compressed, watermark-free PDF straight to your device.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে PDF কমপ্রেস করবেন',
    intro:
      'আসল PDF Compressor ইন্টারফেসের তিনটি চিহ্নিত স্ক্রিনশট দেখে আপনার PDF ফাইলটি অপটিমাইজ করুন এবং টেক্সট কোয়ালিটি নষ্ট না করেই ছোট সাইজের ফাইল ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'PDF ফাইল লোড করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই সরাসরি PDF কমপ্রেস করার ড্রপজোন।',
        alt: 'PDF Compressor আপলোড স্ক্রিনে তীর দিয়ে দেখানো ফাইল আপলোড বক্স।',
        summary:
          'ফাইলটি ড্র্যাগ করে ড্যাশড বক্সে ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে বেছে নিন। কোনো ফাইল সার্ভারে আপলোড হয় না বলে গোপনীয় ডকুমেন্টও নিরাপদ থাকে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'অতিরিক্ত মেটাডেটা ও আন-অপটিমাইজড অবজেক্ট স্ট্রিম থাকা PDF-এ সবচেয়ে ভালো সাইজ কমে।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'PDF আপলোড করুন',
            explanation: 'কমপ্রেস করার জন্য ফাইল বেছে নিতে বা ছাড়তে এই বক্সে ক্লিক করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'অপটিমাইজেশন শুরু করুন',
        caption: 'চিত্র ২ — টেক্সট শার্প রেখে এক ক্লিকেই PDF কমপ্রেস বাটন।',
        alt: 'PDF Compressor স্ক্রিনে Compress PDF বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'ফাইল যুক্ত হওয়ার পর Compress PDF বাটনে ক্লিক করুন। এটি অপ্রয়োজনীয় মেটাডেটা সরিয়ে অবজেক্ট স্ট্রিম সংকুচিত করে, তাই টেক্সট ও ভেক্টর ঝাপসা হয় না।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'কমপ্রেস করার পরও আপনার PDF-এর টেক্সট সার্চেবল এবং প্রিন্ট করার উপযোগী থাকবে।',
        callouts: [
          {
            id: 'compress-action-btn',
            pointerLabel: 'Compress PDF বাটন',
            explanation: 'ব্রাউজারের ভেতরেই লোকাল PDF অপটিমাইজেশন শুরু করে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'সাইজ দেখে ডাউনলোড করুন',
        caption: 'চিত্র ৩ — অপটিমাইজড ফাইলের সারাংশ ও ডাউনলোড বাটন।',
        alt: 'PDF Compressor রেজাল্ট স্ক্রিনে সারাংশ ও ডাউনলোড বাটন দেখানো হয়েছে।',
        summary:
          'প্রসেস শেষ হলে নতুন ও পুরোনো সাইজের তুলনা দেখে নিন এবং Download বাটনে ক্লিক করে ফাইলটি সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'স্ক্যান করা ছবিনির্ভর PDF আরও ছোট করতে চাইলে PDF to JPG ও Image Compressor ব্যবহার করতে পারেন।',
        callouts: [
          {
            id: 'savings-summary',
            pointerLabel: 'সাইজ সারাংশ',
            explanation: 'ডাউনলোডের আগে ফাইলের নাম ও সাইজ কতটুকু কমেছে তা যাচাই করুন।',
          },
          {
            id: 'download-compressed-btn',
            pointerLabel: 'ডাউনলোড বাটন',
            explanation: 'ওয়াটারমার্ক ছাড়াই কমপ্রেস করা PDF ফাইলটি ডিভাইসে সেভ করে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: كيفية ضغط ملف PDF',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة من أداة ضغط PDF الفعلية لتحميل ملفك وتحسين بنيته محليًا وحفظ نسخة أصغر بجودة نصية واضحة.',
    steps: [
      {
        stepNumber: 1,
        title: 'حمّل ملف PDF',
        caption: 'الشكل ١ — منطقة رفع الملف لضغطه محليًا داخل المتصفح.',
        alt: 'شاشة رفع ملف ضغط PDF تشير إلى منطقة الإفلات.',
        summary:
          'اسحب ملف PDF إلى مربع الرفع أو انقر لاختياره من جهازك. تتم العملية بالكامل في المتصفح لحماية مستنداتك الخاصة.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'تحقق أكبر توفير في الحجم مع الملفات التي تحتوي على بيانات وصفية زائدة وتدفقات كائنات غير مضغوطة.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'رفع ملف PDF',
            explanation: 'انقر أو أسقط المستند هنا لإضافته إلى قائمة الضغط.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ابدأ التحسين بدون فقدان جودة النص',
        caption: 'الشكل ٢ — زر الضغط المحلي للحفاظ على وضوح النصوص والرسومات.',
        alt: 'شاشة ضغط PDF مع سهم يشير إلى زر Compress PDF.',
        summary:
          'انقر على زر ضغط PDF لإزالة البيانات الوصفية غير الضرورية وضغط البنية الداخلية مع بقاء النصوص قابلة للبحث والتحديد.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'على عكس الأدوات التي تحوّل الصفحات إلى صور ضبابية، يظل النص واضحًا وجاهزًا للطباعة.',
        callouts: [
          {
            id: 'compress-action-btn',
            pointerLabel: 'ضغط PDF',
            explanation: 'يبدأ تحسين الملف وتصغير حجمه مباشرة داخل متصفحك.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'تحقق من الحجم وحمّل الملف',
        caption: 'الشكل ٣ — ملخص النتيجة وزر تحميل النسخة المضغوطة.',
        alt: 'شاشة نتائج ضغط PDF تشير إلى الملخص وزر التحميل.',
        summary:
          'قارن الحجم الجديد بالحجم الأصلي في سطر الملخص، ثم انقر فوق تحميل لحفظ الملف المضغوط مباشرة.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'للملفات الممسوحة ضوئيًا المليئة بالصور، جرّب تحويل الصفحات إلى صور وضغطها ثم إعادتها إلى PDF.',
        callouts: [
          {
            id: 'savings-summary',
            pointerLabel: 'ملخص الحجم',
            explanation: 'راجع اسم الملف ونسبة التوفير قبل حفظ النتيجة.',
          },
          {
            id: 'download-compressed-btn',
            pointerLabel: 'تحميل PDF',
            explanation: 'يحفظ النسخة المضغوطة دون علامة مائية على جهازك.',
          },
        ],
      },
    ],
  },
};
