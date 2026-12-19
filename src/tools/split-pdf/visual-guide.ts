/**
 * Localized EN, BN, and AR editorial copy for the Split PDF visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Split a PDF',
    intro:
      'Follow these three annotated screenshots from the live Split PDF workspace to upload a document, extract exact page ranges or single pages, and save your split files privately in your browser.',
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
          'You can split large multi-page reports quickly, and unlock password-protected files beforehand if they prevent reading.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Select or Drop PDF',
            explanation:
              'Click inside the dashed frame or drop a PDF here to read its total page count instantly.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Choose a Split Mode and Page Range',
        caption: 'Figure 2 — Switch between custom range extraction and splitting every page.',
        alt: 'Split PDF configuration panel highlighting mode toggle, page range input, and extract button.',
        summary:
          'After your file loads, decide whether you want to extract selected pages into a new PDF or split every page into separate single-page files. Enter comma-separated numbers or hyphen ranges such as 1-3, 5.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use ranges like 1-2, 4 to combine non-adjacent pages into one clean handout while leaving the rest out.',
        callouts: [
          {
            id: 'split-mode',
            pointerLabel: 'Split Mode Option',
            explanation:
              'Toggle to split every page individually when you need one PDF file per page.',
          },
          {
            id: 'page-range-input',
            pointerLabel: 'Page Range Input',
            explanation:
              'Type exact page numbers or ranges separated by commas to pick only the pages you need.',
          },
          {
            id: 'extract-button',
            pointerLabel: 'Extract Pages',
            explanation:
              'Click this action button to rebuild the selected pages losslessly inside your browser.',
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
          'Once extraction finishes, check the generated filename and file count shown in the summary line. Click Download to save your new PDF straight to your device.',
        proTipLabel: 'Pro tip',
        proTip:
          'Need to keep working? Use our Merge PDF or PDF Compressor tools right after splitting to package or shrink the output.',
        callouts: [
          {
            id: 'result-summary',
            pointerLabel: 'Output Summary',
            explanation:
              'Confirm the generated PDF filename and total extracted pages before saving.',
          },
          {
            id: 'download-pdf-btn',
            pointerLabel: 'Download File',
            explanation:
              'Saves the freshly split PDF locally with no watermark and full vector sharpness.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে PDF ভাগ করবেন',
    intro:
      'আসল Split PDF ইন্টারফেসের নিচের তিনটি মার্ক করা স্ক্রিনশট দেখে সহজেই ফাইল আপলোড করুন, নির্দিষ্ট পেজ রেঞ্জ আলাদা করুন এবং ব্রাউজারেই নিরাপদে ডাউনলোড করুন।',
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
            explanation: 'ফাইল বেছে নিতে বা ড্র্যাগ-অ্যান্ড-ড্রপ করতে এই ড্যাশড বক্সে ক্লিক করুন।',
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
            explanation: 'প্রতিটি পেজকে আলাদা আলাদা PDF ফাইল করতে চাইলে এই মোড নির্বাচন করুন।',
          },
          {
            id: 'page-range-input',
            pointerLabel: 'পেজ রেঞ্জ বক্স',
            explanation: 'যেসব পেজ দরকার সেগুলোর নম্বর বা রেঞ্জ কমা দিয়ে এখানে লিখুন।',
          },
          {
            id: 'extract-button',
            pointerLabel: 'Extract বাটন',
            explanation: 'নির্বাচিত পেজগুলো দিয়ে নতুন লসলেস PDF তৈরি করতে এখানে ক্লিক করুন।',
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
            explanation: 'ডাউনলোডের আগে ফাইলের নাম ও আলাদা করা পেজ সংখ্যা নিশ্চিত করুন।',
          },
          {
            id: 'download-pdf-btn',
            pointerLabel: 'ডাউনলোড বাটন',
            explanation: 'নতুন তৈরি PDF ফাইলটি মূল কোয়ালিটি ঠিক রেখে ডিভাইসে সেভ করে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: كيفية تقسيم ملف PDF',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة من واجهة تقسيم PDF الفعلية لرفع مستندك واستخراج صفحات محددة وحفظ الملفات بأمان داخل متصفحك.',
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
            explanation: 'انقر داخل الإطار أو أسقط ملف PDF هنا لقراءة عدد صفحاته فورًا.',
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
            explanation: 'بدّل إلى هذا الخيار لفصل كل صفحة في ملف PDF منفرد.',
          },
          {
            id: 'page-range-input',
            pointerLabel: 'نطاق الصفحات',
            explanation: 'أدخل أرقام الصفحات أو النطاقات المفصولة بفواصل لتحديد الصفحات المطلوبة.',
          },
          {
            id: 'extract-button',
            pointerLabel: 'استخراج الصفحات',
            explanation: 'انقر لإنشاء ملف PDF الجديد محليًا داخل متصفحك فورًا.',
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
            explanation: 'تأكد من اسم الملف وعدد الصفحات المستخرجة قبل الحفظ.',
          },
          {
            id: 'download-pdf-btn',
            pointerLabel: 'تحميل الملف',
            explanation: 'يحفظ ملف PDF المقسم مباشرة بجودته الأصلية الكاملة.',
          },
        ],
      },
    ],
  },
};
