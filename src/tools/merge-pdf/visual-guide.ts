/**
 * Localized EN, BN, and AR editorial copy for the Merge PDF visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Merge PDF Files',
    intro:
      'Use these annotated screenshots from the live Merge PDF tool to add multiple documents, name your combined file, and download one seamless PDF without uploading anything.',
    steps: [
      {
        stepNumber: 1,
        title: 'Add Two or More PDF Documents',
        caption: 'Figure 1 — Select or drop multiple PDFs into the private browser queue.',
        alt: 'Merge PDF upload screen with arrow highlighting the multi-file PDF dropzone.',
        summary:
          'Drag and drop two or more PDF files onto the dashed upload zone, or click to select them from your device. Every file is inspected locally in memory so confidential contracts never leave your machine.',
        proTipLabel: 'Pro tip',
        proTip:
          'You can add more PDFs later before merging, or reorder them in the queue to control the final reading sequence.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Add PDF Files',
            explanation: 'Drop multiple PDF documents at once or click here to browse your device.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Set the Output Filename and Merge',
        caption: 'Figure 2 — Customize the combined file name and run the lossless merge.',
        alt: 'Merge PDF screen pointing to the output filename input and Merge button.',
        summary:
          'Verify the document order in the list, optionally enter a clean custom filename for your combined PDF, and press Merge to assemble all pages into one file with original fonts and vectors intact.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use descriptive names like client-proposal-final.pdf to keep downloaded archives organized.',
        callouts: [
          {
            id: 'output-filename',
            pointerLabel: 'Output Filename',
            explanation: 'Rename your combined PDF before saving so it is easy to identify later.',
          },
          {
            id: 'merge-action-btn',
            pointerLabel: 'Merge PDFs',
            explanation: 'Combines every queued document in order inside your browser in seconds.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Your Combined PDF',
        caption: 'Figure 3 — One-click download for the freshly merged document.',
        alt: 'Merge PDF result screen highlighting the Download Merged PDF button.',
        summary:
          'When merging completes, the Download button appears beside your result summary. Click it to save the single unified PDF straight to your computer or mobile storage.',
        proTipLabel: 'Pro tip',
        proTip:
          'If the merged file exceeds email attachment limits, open PDF Compressor next to optimize it.',
        callouts: [
          {
            id: 'download-merged-btn',
            pointerLabel: 'Download Merged PDF',
            explanation:
              'Saves the single combined PDF locally with no watermark or page limit penalty.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে PDF মার্জ করবেন',
    intro:
      'আসল Merge PDF টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে একাধিক PDF একত্র করুন, ফাইলের নাম দিন এবং কোনো সার্ভারে আপলোড ছাড়াই ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'দুই বা ততোধিক PDF ফাইল যোগ করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই একাধিক PDF লোড করার ড্রপজোন।',
        alt: 'Merge PDF আপলোড স্ক্রিনে তীর দিয়ে দেখানো ফাইল আপলোড বক্স।',
        summary:
          'একসাথে দুই বা তার বেশি PDF ফাইল ড্র্যাগ করে ড্রপজোনে ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে সিলেক্ট করুন। সব কাজ আপনার ব্রাউজারেই লোকালভাবে সম্পন্ন হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ফাইল যোগ করার পর মার্জ করার আগে কিউতে সাজিয়ে নিতে পারবেন যাতে পেজগুলো সঠিক ক্রমে থাকে।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'PDF ফাইল যোগ করুন',
            explanation: 'একাধিক PDF একসাথে আপলোড করতে এই বক্সে ক্লিক করুন বা ফাইল ড্রপ করুন।',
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
            explanation: 'মার্জ করা PDF কোন নামে সেভ হবে তা এখানে পরিবর্তন করতে পারবেন।',
          },
          {
            id: 'merge-action-btn',
            pointerLabel: 'Merge বাটন',
            explanation: 'তালিকার সব PDF নির্ধারিত ক্রমে একত্রিত করতে এখানে ক্লিক করুন।',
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
            explanation: 'সকল পেজসহ একত্রিত নতুন PDF ফাইলটি নিরাপদে ডিভাইসে সেভ করে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: كيفية دمج ملفات PDF',
    intro:
      'اتبع لقطات الشاشة الموضحة من أداة دمج PDF الفعلية لإضافة عدة مستندات وتسمية الملف الموحد وتحميله بخصوصية كاملة.',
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
            explanation: 'أسقط عدة مستندات PDF دفعة واحدة أو انقر لاستعراض الملفات.',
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
            explanation: 'غيّر اسم ملف PDF المدمج قبل الحفظ مباشرة.',
          },
          {
            id: 'merge-action-btn',
            pointerLabel: 'زر الدمج',
            explanation: 'يدمج جميع الملفات بالترتيب المحدد فورًا داخل متصفحك.',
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
            explanation: 'يحفظ المستند الموحد محليًا بجودته الأصلية الكاملة.',
          },
        ],
      },
    ],
  },
};
