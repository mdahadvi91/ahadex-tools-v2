/**
 * Localized EN, BN, and AR editorial copy for the Split PDF visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Split a PDF',
    intro:
      'Follow these three annotated screenshots from the live Split PDF workspace to load a document from your phone or laptop, extract exact page ranges or single pages, and save your split files privately in your browser.',
    steps: [
      {
        stepNumber: 1,
        title: 'Drop or Choose Your PDF File',
        caption:
          'Figure 1 — The local PDF dropzone loads your document entirely in browser memory.',
        alt: 'Split PDF upload screen showing the dashed dropzone highlighted with an arrow.',
        summary:
          'Open the Split PDF workspace and drag a PDF file directly onto the upload panel, or click to pick one from your computer or phone. Because parsing happens locally with pdf-lib, no bytes are sent to any server.',
        proTipLabel: 'Pro tip',
        proTip:
          'Password-protected PDFs should be unlocked first so every page can be parsed and extracted cleanly.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Select or Drop PDF',
            explanation:
              'On a laptop or desktop, drag your PDF from File Explorer or Finder right into this dashed frame, or click once to browse your folders. On Android or iPhone, tap here and choose the PDF from your Files app or Downloads list. Total page count appears right away inside your browser—nothing is ever uploaded.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Choose a Split Mode and Page Range',
        caption: 'Figure 2 — Switch between custom range extraction and splitting every page.',
        alt: 'Split PDF configuration panel highlighting mode toggle, page range input, and extract button.',
        summary:
          'After your file loads, decide whether you want selected pages inside one new PDF or separate single-page files. Enter comma-separated numbers or hyphen ranges such as 1-3, 5.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use ranges like 1-2, 4 to extract non-adjacent pages into one tidy handout while dropping everything else.',
        callouts: [
          {
            id: 'split-mode',
            pointerLabel: 'Split Mode Option',
            explanation:
              'Use this toggle to choose between extracting specific ranges into one PDF or bursting the whole document into individual single-page PDFs (ideal when separating monthly payslips, individual certificates, or scanned chapters to email separately).',
          },
          {
            id: 'page-range-input',
            pointerLabel: 'Page Range Input',
            explanation:
              'Enter exact page numbers separated by commas and hyphens—for example, 1-3, 7 keeps pages 1, 2, 3, and 7 while leaving out pages 4–6. Double-check the total page count shown above so you do not accidentally type a page number that exceeds the document length.',
          },
          {
            id: 'extract-button',
            pointerLabel: 'Extract Pages',
            explanation:
              'Click or tap this button once your mode and page selection look right. The browser copies the chosen pages losslessly (keeping original text, links, and print quality crisp) while leaving your original source PDF completely unchanged.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Review Output and Download Immediately',
        caption:
          'Figure 3 — Generated PDF output appears with its size and direct download button.',
        alt: 'Split PDF results screen pointing to the extracted file summary and Download button.',
        summary:
          'Once extraction finishes, check the generated filename and file count shown in the summary line, then save your new PDF directly to your device.',
        proTipLabel: 'Pro tip',
        proTip:
          'Need to keep working? Use Merge PDF or PDF Compressor right after splitting to reorganize or shrink the extracted document.',
        callouts: [
          {
            id: 'result-summary',
            pointerLabel: 'Output Summary',
            explanation:
              'Check this line to confirm the extracted filename, total page count, and file size before you close the tab. This helps you catch typos like typing 1-2 instead of 1-12 before emailing an important document.',
          },
          {
            id: 'download-pdf-btn',
            pointerLabel: 'Download File',
            explanation:
              'Tap or click Download to save your freshly split PDF (or ZIP bundle when splitting every page) with zero watermarks. On Windows or Mac, open your Downloads folder; on Android or iPhone, grab it from the Files app or browser Downloads menu.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে PDF ভাগ করবেন',
    intro:
      'আসল Split PDF ইন্টারফেসের নিচের তিনটি মার্ক করা স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে সহজেই ফাইল আপলোড করুন, নির্দিষ্ট পেজ রেঞ্জ আলাদা করুন এবং ব্রাউজারেই নিরাপদে ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'PDF ফাইল ড্রপ বা নির্বাচন করুন',
        caption: 'চিত্র ১ — ব্রাউজার মেমোরিতেই সরাসরি PDF লোড করার ড্রপজোন।',
        alt: 'Split PDF আপলোড স্ক্রিনে তীর চিহ্ন দিয়ে দেখানো PDF ড্রপজোন।',
        summary:
          'Split PDF ওয়ার্কস্পেস খুলে ফাইলটি ড্র্যাগ করে আপলোড বক্সে ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে বেছে নিন। সম্পূর্ণ কাজ আপনার ব্রাউজারেই হয় বলে কোনো সার্ভারে ফাইল যায় না।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'পাসওয়ার্ড দেওয়া PDF হলে আগে আনলক করে নিন যাতে সব পেজ নির্ভুলভাবে পড়া যায়।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'PDF আপলোড বক্স',
            explanation:
              'ল্যাপটপ বা ডেস্কটপে File Explorer বা Finder থেকে PDF টেনে এনে এই ড্যাশড বক্সে ছাড়ুন বা ক্লিক করে ফাইল বেছে নিন। মোবাইল (Android/iPhone) হলে এখানে ট্যাপ করে Files অ্যাপ বা Downloads ফোল্ডার থেকে PDF নিন। সাথে সাথেই মোট পেজ সংখ্যা দেখা যাবে।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'স্প্লিট মোড ও পেজ রেঞ্জ সেট করুন',
        caption: 'চিত্র ২ — কাস্টম পেজ রেঞ্জ অথবা প্রতিটি পেজ আলাদা করার অপশন।',
        alt: 'Split PDF সেটিংস প্যানেলে মোড টগল, পেজ রেঞ্জ ইনপুট এবং Extract বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'ফাইল লোড হওয়ার পর আপনি নির্দিষ্ট পেজ নিয়ে নতুন PDF চান নাকি প্রতিটি পেজ আলাদা ফাইল হিসেবে চান তা বেছে নিন। কমা বা হাইফেন দিয়ে পেজ নম্বর লিখুন, যেমন: 1-3, 5।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'একসাথে বিচ্ছিন্ন পেজ নিতে 1-2, 4 ফরম্যাট ব্যবহার করে একটি পরিষ্কার হ্যান্ডআউট তৈরি করুন।',
        callouts: [
          {
            id: 'split-mode',
            pointerLabel: 'স্প্লিট মোড অপশন',
            explanation:
              'একটি নির্দিষ্ট পেজ রেঞ্জ বের করতে নাকি প্রতিটি পৃষ্ঠাকে আলাদা আলাদা PDF বানাতে চান তা এখান থেকে ঠিক করুন। আলাদা আলাদা সার্টিফিকেট, বেতন রসিদ বা অধ্যায় ভাগ করতে “প্রতিটি পেজ আলাদা” মোডটি দারুণ কাজের।',
          },
          {
            id: 'page-range-input',
            pointerLabel: 'পেজ রেঞ্জ বক্স',
            explanation:
              'যেসব পেজ নিতে চান তার নম্বর কমা ও হাইফেন দিয়ে লিখুন—যেমন 1-3, 7 লিখলে ১, ২, ৩ ও ৭ নম্বর পেজ থাকবে এবং ৪–৬ বাদ যাবে। মোট পেজ সংখ্যার চেয়ে বড় সংখ্যা যেন না পড়ে সেদিকে খেয়াল রাখুন।',
          },
          {
            id: 'extract-button',
            pointerLabel: 'Extract বাটন',
            explanation:
              'মোড ও পেজ নম্বর ঠিক থাকলে এই বাটনে ক্লিক বা ট্যাপ করুন। মূল লেখা, লিংক ও প্রিন্ট কোয়ালিটি নষ্ট না করেই ব্রাউজারে নতুন PDF তৈরি হবে, আর আপনার মূল ফাইলটি আগের মতোই অক্ষত থাকবে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ফলাফল যাচাই করে ডাউনলোড করুন',
        caption: 'চিত্র ৩ — তৈরি হওয়া PDF-এর তথ্য ও সরাসরি ডাউনলোড বাটন।',
        alt: 'Split PDF রেজাল্ট স্ক্রিনে আউটপুট সারাংশ এবং ডাউনলোড বাটন তীর দিয়ে দেখানো হয়েছে।',
        summary:
          'প্রসেসিং শেষ হলে তৈরি হওয়া ফাইলের নাম ও পেজ সংখ্যা দেখে নিন। এরপর Download বাটনে ক্লিক করে ওয়াটারমার্ক ছাড়াই ফাইলটি সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'সাইজ আরও কমাতে চাইলে স্প্লিট করা ফাইলটি আমাদের PDF Compressor দিয়ে অপটিমাইজ করুন।',
        callouts: [
          {
            id: 'result-summary',
            pointerLabel: 'ফলাফলের সারাংশ',
            explanation:
              'ট্যাব বন্ধ করার আগে এখানে ফাইলের নাম, মোট বের হওয়া পেজ সংখ্যা ও সাইজ মিলিয়ে নিন—যাতে ভুল রেঞ্জ (যেমন 1-12 এর বদলে 1-2) ডাউনলোড হওয়ার আগেই ধরা পড়ে।',
          },
          {
            id: 'download-pdf-btn',
            pointerLabel: 'ডাউনলোড বাটন',
            explanation:
              'বাটনে ট্যাপ বা ক্লিক করলেই নতুন ভাগ করা PDF ফাইলটি (অথবা সব পেজ আলাদা করলে ZIP) ডিভাইসে সেভ হবে। কম্পিউটারে Downloads ফোল্ডারে ও মোবাইলে Files অ্যাপে ফাইলটি পেয়ে যাবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: كيفية تقسيم ملف PDF',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لرفع مستندك من الهاتف أو الكمبيوتر واستخراج صفحات محددة وحفظ الملفات بأمان داخل متصفحك.',
    steps: [
      {
        stepNumber: 1,
        title: 'اسحب ملف PDF أو اختره',
        caption: 'الشكل ١ — منطقة رفع الملفات المحلية داخل ذاكرة المتصفح.',
        alt: 'شاشة رفع ملف PDF مع سهم يشير إلى منطقة الإفلات المتقطعة.',
        summary:
          'افتح أداة تقسيم PDF واسحب ملفك إلى مربع الرفع أو انقر لاختياره من جهازك. تتم قراءة الملف محليًا بالكامل دون رفع أي بيانات إلى الخادم.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'إذا كان المستند محميًا بكلمة مرور، قم بإزالتها أولًا لضمان قراءة جميع الصفحات.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'اختيار ملف PDF',
            explanation:
              'على الكمبيوتر اسحب ملف PDF مباشرة إلى هنا أو انقر لاختياره. وعلى الهاتف (Android أو iPhone)، اضغط على المربع واختر الملف من تطبيق الملفات أو التنزيلات ليظهر عدد الصفحات فورًا داخل متصفحك.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'حدد وضع التقسيم ونطاق الصفحات',
        caption: 'الشكل ٢ — التبديل بين استخراج نطاق مخصص وفصل كل صفحة.',
        alt: 'لوحة إعدادات تقسيم PDF مع تحديد زر الوضع وحقل النطاق وزر الاستخراج.',
        summary:
          'اختر بين فصل كل صفحة في ملف مستقل أو استخراج نطاق معين مثل 1-3, 5 داخل ملف PDF جديد دون فقدان الجودة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'استخدم فواصل مثل 1-2, 4 لدمج صفحات متفرقة في ملف واحد مرتب.',
        callouts: [
          {
            id: 'split-mode',
            pointerLabel: 'وضع التقسيم',
            explanation:
              'استخدم هذا الخيار للتبديل بين استخراج نطاق صفحات محدد في ملف واحد أو فصل المستند بالكامل إلى ملفات PDF منفردة (مثالي للشهادات وكشوف الرواتب).',
          },
          {
            id: 'page-range-input',
            pointerLabel: 'نطاق الصفحات',
            explanation:
              'اكتب أرقام الصفحات أو النطاقات مفصولة بفواصل مثل 1-3, 7 لاستخراج تلك الصفحات فقط وحذف البقية. تأكد أن الأرقام لا تتجاوز عدد صفحات الملف.',
          },
          {
            id: 'extract-button',
            pointerLabel: 'استخراج الصفحات',
            explanation:
              'انقر على هذا الزر لإنشاء ملف PDF الجديد محليًا داخل متصفحك دون فقدان جودة النصوص أو الروابط، مع بقاء ملفك الأصلي كما هو.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'راجع النتيجة وحمّل الملف مباشرة',
        caption: 'الشكل ٣ — ملخص الملف الناتج مع زر التحميل المباشر.',
        alt: 'شاشة نتائج تقسيم PDF تشير إلى ملخص الملف وزر التحميل.',
        summary:
          'بعد اكتمال الاستخراج، تحقق من اسم الملف وعدد الصفحات ثم اضغط على زر التحميل لحفظ ملف PDF على جهازك دون علامة مائية.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'يمكنك استخدام أداة ضغط PDF مباشرة بعد التقسيم لتقليل حجم الملف عند الإرسال بالبريد.',
        callouts: [
          {
            id: 'result-summary',
            pointerLabel: 'ملخص المخرجات',
            explanation:
              'تأكد هنا من اسم الملف وعدد الصفحات المستخرجة وحجمه قبل إغلاق الصفحة لتجنب أي خطأ في النطاق.',
          },
          {
            id: 'download-pdf-btn',
            pointerLabel: 'تحميل الملف',
            explanation:
              'يحفظ ملف PDF المقسّم (أو ملف ZIP عند فصل جميع الصفحات) دون علامة مائية في التنزيلات على الكمبيوتر أو تطبيق الملفات على الهاتف.',
          },
        ],
      },
    ],
  },
};
