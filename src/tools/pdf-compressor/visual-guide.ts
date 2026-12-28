/**
 * Localized EN, BN, and AR editorial copy for the PDF Compressor visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Compress a PDF',
    intro:
      'Follow these three annotated screenshots from the real PDF Compressor interface to load a PDF from your phone or laptop, run local structural optimization, and download the smaller file with crisp text intact.',
    steps: [
      {
        stepNumber: 1,
        title: 'Load Your PDF Document',
        caption: 'Figure 1 — Drag-and-drop zone for zero-upload local PDF compression.',
        alt: 'PDF Compressor upload screen pointing to the dashed PDF dropzone.',
        summary:
          'Drop a PDF directly into the upload box or click to choose one from your device. Everything runs locally inside your browser tab so invoices, resumes, contracts, and bank statements stay strictly private.',
        proTipLabel: 'Pro tip',
        proTip:
          'Best savings occur on PDFs containing redundant metadata, unoptimized object streams, or repeated incremental save history.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Upload PDF File',
            explanation:
              'On a laptop or desktop, drag your PDF from File Explorer or Finder into this dashed dropzone, or click once to select it from Documents or Downloads. On Android or iPhone, tap here to pick a PDF from your Files app, Downloads folder, or cloud storage. Each file stays strictly in browser memory with a generous 50 MB per-file limit.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Start Lossless Optimization',
        caption: 'Figure 2 — One-click structural compression keeping vector text sharp.',
        alt: 'PDF Compressor screen with arrow highlighting the Compress PDF button.',
        summary:
          'Once your document appears in the queue, click Compress PDF. The optimizer strips redundant metadata, compacts internal object streams, and preserves selectable text and vector graphics without turning pages into blurry pictures.',
        proTipLabel: 'Pro tip',
        proTip:
          'Unlike aggressive rasterizers, selectable text remains searchable, copyable, and print-ready after optimization.',
        callouts: [
          {
            id: 'compress-action-btn',
            pointerLabel: 'Compress PDF',
            explanation:
              'Click or tap this button to launch local stream compaction and metadata cleanup immediately. Because the engine never blurs embedded text or fonts, your CV, invoices, and contracts stay razor-sharp for printing and recruiter ATS scanners—while trimming unused internal PDF bloat behind the scenes.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Inspect Savings and Download',
        caption: 'Figure 3 — View the optimized file summary and download the result.',
        alt: 'PDF Compressor results screen highlighting the summary line and Download button.',
        summary:
          'Compare the before-and-after file sizes shown in the summary line, then save your optimized PDF directly to your device.',
        proTipLabel: 'Pro tip',
        proTip:
          'If your PDF consists mostly of heavy full-page phone scans, convert pages via PDF to JPG, shrink the images with Image Compressor, and rebuild them with Image to PDF for maximum reduction.',
        callouts: [
          {
            id: 'savings-summary',
            pointerLabel: 'Size Summary',
            explanation:
              'Read the exact byte and percentage difference right here before downloading. If a tiny, already-optimized PDF only changes by a few bytes (or slightly grows due to header rewriting), you can keep your original copy with full transparency and zero guesswork.',
          },
          {
            id: 'download-compressed-btn',
            pointerLabel: 'Download PDF',
            explanation:
              'Tap or click Download to save your smaller, watermark-free PDF without modifying the source document. On Windows or Mac, open your Downloads folder to attach it to Gmail or Outlook; on Android or iPhone, grab it from Files or browser Downloads to send straight to WhatsApp or an online application portal.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে PDF কমপ্রেস করবেন',
    intro:
      'আসল PDF Compressor ইন্টারফেসের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে আপনার PDF ফাইলটি অপটিমাইজ করুন এবং টেক্সট কোয়ালিটি নষ্ট না করেই ছোট সাইজের ফাইল ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'PDF ফাইল লোড করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই সরাসরি PDF কমপ্রেস করার ড্রপজোন।',
        alt: 'PDF Compressor আপলোড স্ক্রিনে তীর দিয়ে দেখানো ফাইল আপলোড বক্স।',
        summary:
          'ফাইলটি ড্র্যাগ করে ড্যাশড বক্সে ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে বেছে নিন। কোনো ফাইল সার্ভারে আপলোড হয় না বলে গোপনীয় ডকুমেন্ট, CV ও ব্যাংক স্টেটমেন্ট নিরাপদ থাকে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'অতিরিক্ত মেটাডেটা ও আন-অপটিমাইজড অবজেক্ট স্ট্রিম থাকা PDF-এ সবচেয়ে ভালো সাইজ কমে।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'PDF আপলোড করুন',
            explanation:
              'কম্পিউটারে File Explorer বা Finder থেকে PDF ফাইলটি টেনে এনে এই বক্সে ছাড়ুন অথবা ক্লিক করে সিলেক্ট করুন। মোবাইল (Android/iPhone) হলে এখানে ট্যাপ করে Files অ্যাপ বা Downloads ফোল্ডার থেকে PDF বেছে নিন। প্রতিটি ফাইল সর্বোচ্চ ৫০ MB পর্যন্ত সম্পূর্ণ ব্রাউজারের ভেতরেই নিরাপদে লোড হয়।',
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
            explanation:
              'এই বাটনে ক্লিক বা ট্যাপ করলে ব্রাউজারেই অপ্রয়োজনীয় মেটাডেটা ও অভ্যন্তরীণ ফালতু ডেটা পরিষ্কার হয়ে ফাইলটি ছোট হয়। লেখা কখনো ছবিতে পরিণত হয় না বলে আপনার CV, ইনভয়েস ও চুক্তিপত্রের লেখা একদম পরিষ্কার ও প্রিন্টের উপযোগী থাকে।',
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
          'স্ক্যান করা ছবিনির্ভর PDF আরও ছোট করতে চাইলে PDF to JPG, Image Compressor ও Image to PDF একসাথে ব্যবহার করুন।',
        callouts: [
          {
            id: 'savings-summary',
            pointerLabel: 'সাইজ সারাংশ',
            explanation:
              'ডাউনলোডের আগে আগের ও পরের সঠিক ফাইল সাইজ ও কত শতাংশ কমলো তা এখান থেকেই দেখে নিন। খুব ছোট বা আগে থেকেই অপটিমাইজ করা কোনো PDF-এ যদি সাইজ না কমে, তবে আপনি সহজেই মূল ফাইলটি রেখে দিতে পারবেন।',
          },
          {
            id: 'download-compressed-btn',
            pointerLabel: 'ডাউনলোড বাটন',
            explanation:
              'ওয়াটারমার্ক ছাড়াই নতুন হালকা PDF ফাইলটি সেভ করতে এখানে ট্যাপ বা ক্লিক করুন। ল্যাপটপে ফাইলটি Downloads ফোল্ডারে জমা হয়; মোবাইলে Files অ্যাপ থেকে নিয়ে সরাসরি Gmail, WhatsApp বা অনলাইন আবেদন ফর্মে আপলোড করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: كيفية ضغط ملف PDF',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لتحميل ملفك من الهاتف أو الكمبيوتر وتحسين بنيته محليًا وحفظ نسخة أصغر بجودة نصية واضحة.',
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
            explanation:
              'على الكمبيوتر اسحب ملف PDF إلى هنا أو انقر لاختياره من مجلداتك. وعلى الهاتف (Android أو iPhone)، اضغط على المربع واختر الملف من تطبيق الملفات أو التنزيلات. يدعم المتصفح ملفات حتى 50 ميجابايت محليًا دون رفعها إلى أي خادم.',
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
            explanation:
              'اضغط هنا لبدء ضغط تدفقات الكائنات الداخلية وتنظيف البيانات الوصفية مباشرة داخل المتصفح، مع بقاء الخطوط والنصوص في السيرة الذاتية والعقود حادة وقابلة للبحث والطباعة.',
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
            explanation:
              'قارن الحجم الأصلي والحجم الجديد بدقة قبل التحميل؛ إذا كان الملف صغيرًا ومضغوطًا مسبقًا ولم ينخفض حجمه يمكنك الاحتفاظ بنسختك الأصلية بسهولة.',
          },
          {
            id: 'download-compressed-btn',
            pointerLabel: 'تحميل PDF',
            explanation:
              'يحفظ النسخة المضغوطة دون علامة مائية في مجلد التنزيلات على الكمبيوتر أو تطبيق الملفات على الهاتف لإرفاقها فورًا في البريد الإلكتروني أو واتساب.',
          },
        ],
      },
    ],
  },
};
