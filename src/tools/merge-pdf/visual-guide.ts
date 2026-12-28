/**
 * Localized EN, BN, and AR editorial copy for the Merge PDF visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Merge PDF Files',
    intro:
      'Use these annotated screenshots from the live Merge PDF tool to add multiple documents from your phone or laptop, name your combined file, and download one seamless PDF without uploading anything.',
    steps: [
      {
        stepNumber: 1,
        title: 'Add Two or More PDF Documents',
        caption: 'Figure 1 — Select or drop multiple PDFs into the private browser queue.',
        alt: 'Merge PDF upload screen with arrow highlighting the multi-file PDF dropzone.',
        summary:
          'Drag and drop two or more PDF files onto the dashed upload zone, or click to select them from your device. Every file stays inside browser memory so confidential contracts, resumes, and certificates never leave your machine.',
        proTipLabel: 'Pro tip',
        proTip:
          'You can add extra PDFs later before merging, or reorder queued items to control the exact reading sequence.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Add PDF Files',
            explanation:
              'On a laptop or desktop, select multiple PDFs in File Explorer (Windows) or Finder (Mac) by holding Ctrl/Cmd and drag them straight into this box, or click once to browse. On Android or iPhone, tap the box to pick files from your Files app or Downloads folder—you can also add PDFs one at a time until every document you need appears in the list below.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Set the Output Filename and Merge',
        caption: 'Figure 2 — Customize the combined file name and run the lossless merge.',
        alt: 'Merge PDF screen pointing to the output filename input and Merge button.',
        summary:
          'Verify the document order in the queue, enter a clean custom filename for your combined PDF if you like, and press Merge to assemble all pages with original fonts and vectors intact.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use clear names like visa-application-bundle.pdf or invoice-pack-2026.pdf so downloaded archives stay easy to locate.',
        callouts: [
          {
            id: 'output-filename',
            pointerLabel: 'Output Filename',
            explanation:
              'Type a descriptive name before merging (the .pdf extension is kept automatically). Naming your file cleanly now saves you from hunting through generic downloads like merged.pdf when attaching documents to an HR portal, university application, or client email.',
          },
          {
            id: 'merge-action-btn',
            pointerLabel: 'Merge PDFs',
            explanation:
              'Click or tap here once your documents are listed in the exact order you want (for example: Cover Letter first, CV second, Certificates third). The browser combines every page losslessly in seconds while leaving your separate source files untouched on your device.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Your Combined PDF',
        caption: 'Figure 3 — One-click download for the freshly merged document.',
        alt: 'Merge PDF result screen highlighting the Download Merged PDF button.',
        summary:
          'When merging completes, the Download button appears beside your result summary. Save the single unified PDF directly to your computer or phone storage with zero watermarks.',
        proTipLabel: 'Pro tip',
        proTip:
          'If the combined PDF exceeds an email attachment limit, run it through PDF Compressor right after saving.',
        callouts: [
          {
            id: 'download-merged-btn',
            pointerLabel: 'Download Merged PDF',
            explanation:
              'Tap or click this button to save the unified PDF. On Windows or Mac, open your Downloads folder and double-check that every page opens in the right order before sending it out. On Android or iPhone, locate the file in your Files app or browser Downloads list to share it straight over email or WhatsApp.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে PDF মার্জ করবেন',
    intro:
      'আসল Merge PDF টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে একাধিক PDF একত্র করুন, ফাইলের নাম দিন এবং কোনো সার্ভারে আপলোড ছাড়াই ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'দুই বা ততোধিক PDF ফাইল যোগ করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই একাধিক PDF লোড করার ড্রপজোন।',
        alt: 'Merge PDF আপলোড স্ক্রিনে তীর দিয়ে দেখানো ফাইল আপলোড বক্স।',
        summary:
          'একসাথে দুই বা তার বেশি PDF ফাইল ড্র্যাগ করে ড্রপজোনে ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে সিলেক্ট করুন। সব কাজ আপনার ব্রাউজারেই লোকালভাবে সম্পন্ন হয় বলে গোপনীয় ফাইলও নিরাপদ থাকে।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ফাইল যোগ করার পর মার্জ করার আগে কিউতে সাজিয়ে নিতে পারবেন যাতে পেজগুলো সঠিক ক্রমে থাকে।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'PDF ফাইল যোগ করুন',
            explanation:
              'কম্পিউটারে Ctrl বা Cmd চেপে একাধিক PDF একসাথে সিলেক্ট করে এই বক্সে ড্র্যাগ করুন অথবা ক্লিক করে ফোল্ডার থেকে বেছে নিন। মোবাইল (Android/iPhone) হলে ট্যাপ করে Files অ্যাপ বা Downloads ফোল্ডার থেকে ফাইল নিন—প্রয়োজনে একটি একটি করেও সবগুলো PDF যুক্ত করতে পারবেন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'আউটপুট ফাইলের নাম দিয়ে মার্জ করুন',
        caption: 'চিত্র ২ — নতুন PDF ফাইলের নাম ও Merge বাটন।',
        alt: 'Merge PDF স্ক্রিনে ফাইলের নাম বক্স এবং Merge বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'প্রয়োজনমতো আউটপুট ফাইলের সুন্দর একটি নাম লিখুন এবং Merge বাটনে ক্লিক করুন। সব পেজ মূল ফন্ট ও ভেক্টর কোয়ালিটি বজায় রেখে একটি ফাইলে যুক্ত হবে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'পরে সহজে খুঁজে পেতে ফাইলের নামের মধ্যে তারিখ বা প্রজেক্টের নাম রাখুন।',
        callouts: [
          {
            id: 'output-filename',
            pointerLabel: 'ফাইলের নাম',
            explanation:
              'মার্জ করার আগেই পছন্দমতো সুন্দর একটি নাম লিখুন (যেমন: cv-and-certificates বা visa-documents)। এতে পরে ইমেইল বা চাকরির পোর্টালে আপলোড করার সময় সঠিক ফাইলটি খুঁজে পাওয়া অনেক সহজ হয়।',
          },
          {
            id: 'merge-action-btn',
            pointerLabel: 'Merge বাটন',
            explanation:
              'সব PDF সঠিক ক্রমে সাজানো হয়ে গেলে (যেমন: কভার লেটার প্রথমে, এরপর CV, তারপর সার্টিফিকেট) এই বাটনে ক্লিক বা ট্যাপ করুন। কয়েক সেকেন্ডেই ব্রাউজারে একটি একক PDF তৈরি হয়ে যাবে, আর আপনার আসল ফাইলগুলো অপরিবর্তিত থাকবে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'একত্রিত PDF ডাউনলোড করুন',
        caption: 'চিত্র ৩ — তৈরি হওয়া মার্জড PDF ডাউনলোড করার বাটন।',
        alt: 'Merge PDF রেজাল্ট স্ক্রিনে ডাউনলোড বাটন তীর দিয়ে দেখানো হয়েছে।',
        summary:
          'মার্জ শেষ হলেই ডাউনলোড বাটন দেখাবে। সেখানে ক্লিক করে ওয়াটারমার্ক ছাড়াই একত্রিত PDF ফাইলটি সরাসরি ডিভাইসে সংরক্ষণ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'মার্জ করা ফাইল বড় হলে ইমেইলে পাঠানোর আগে আমাদের PDF Compressor দিয়ে ছোট করে নিন।',
        callouts: [
          {
            id: 'download-merged-btn',
            pointerLabel: 'মার্জড PDF ডাউনলোড',
            explanation:
              'বাটনে ট্যাপ বা ক্লিক করলেই একত্রিত PDF ফাইলটি ডিভাইসে সেভ হবে। কম্পিউটারে Downloads ফোল্ডার খুলে পাঠানোর আগে পেজগুলো একবার দেখে নিন; মোবাইলে Files অ্যাপ বা ব্রাউজারের Downloads তালিকা থেকে সরাসরি ইমেইল বা WhatsApp-এ শেয়ার করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: كيفية دمج ملفات PDF',
    intro:
      'اتبع لقطات الشاشة الموضحة لإضافة عدة مستندات من الهاتف أو الكمبيوتر وتسمية الملف الموحد وتحميله بخصوصية كاملة.',
    steps: [
      {
        stepNumber: 1,
        title: 'أضف ملفي PDF أو أكثر',
        caption: 'الشكل ١ — منطقة إضافة عدة ملفات PDF داخل المتصفح.',
        alt: 'شاشة رفع ملفات دمج PDF تشير إلى منطقة الإفلات.',
        summary:
          'اسحب عدة ملفات PDF إلى مربع الرفع أو انقر لاختيارها من جهازك. تتم معالجة جميع المستندات محليًا دون مغادرة جهازك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يمكنك إضافة المزيد من الملفات أو إعادة ترتيبها قبل الضغط على زر الدمج.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'إضافة ملفات PDF',
            explanation:
              'على الكمبيوتر حدّد عدة ملفات PDF واسحبها معًا إلى هذا المربع أو انقر لتصفح مجلداتك. وعلى الهاتف (Android أو iPhone)، اضغط هنا لاختيار الملفات من تطبيق الملفات أو التنزيلات، ويمكنك إضافتها واحدًا تلو الآخر حتى تكتمل القائمة.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'اكتب اسم الملف وابدأ الدمج',
        caption: 'الشكل ٢ — تخصيص اسم الملف الناتج وتشغيل الدمج.',
        alt: 'شاشة دمج PDF توضح حقل اسم الملف وزر الدمج.',
        summary:
          'أدخل اسمًا واضحًا للملف المدمج إن رغبت، ثم انقر فوق زر الدمج لجمع كل الصفحات مع الحفاظ على الخطوط والجودة الأصلية.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اختر اسمًا وصفيًا لتسهيل أرشفة الملف والبحث عنه لاحقًا.',
        callouts: [
          {
            id: 'output-filename',
            pointerLabel: 'اسم الملف الناتج',
            explanation:
              'اكتب اسمًا واضحًا قبل الدمج (مثل ملف السيرة الذاتية والشهادات) ليسهل العثور على المستند وإرفاقه بالبريد الإلكتروني أو بوابات التوظيف دون الحاجة لإعادة التسمية لاحقًا.',
          },
          {
            id: 'merge-action-btn',
            pointerLabel: 'زر الدمج',
            explanation:
              'بعد التأكد من ترتيب المستندات، انقر على هذا الزر لدمج جميع الصفحات محليًا داخل متصفحك خلال ثوانٍ مع بقاء ملفاتك الأصلية محفوظة دون تغيير.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'حمّل ملف PDF الموحد',
        caption: 'الشكل ٣ — زر التحميل المباشر للملف المدمج.',
        alt: 'شاشة نتائج دمج PDF تشير إلى زر تحميل الملف المدمج.',
        summary:
          'عند اكتمال الدمج، اضغط على زر التحميل لحفظ ملف PDF الواحد على جهازك دون أي علامة مائية.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'إذا كان حجم الملف كبيرًا، استخدم أداة ضغط PDF لتصغيره قبل الإرسال.',
        callouts: [
          {
            id: 'download-merged-btn',
            pointerLabel: 'تحميل الملف المدمج',
            explanation:
              'يحفظ ملف PDF المدمج في مجلد التنزيلات على الكمبيوتر أو تطبيق الملفات على الهاتف؛ راجع ترتيب الصفحات سريعًا قبل مشاركته عبر البريد أو واتساب.',
          },
        ],
      },
    ],
  },
};
