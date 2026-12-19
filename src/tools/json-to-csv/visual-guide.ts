/**
 * Localized EN, BN, and AR editorial copy for the JSON to CSV visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Convert JSON to CSV',
    intro:
      'Follow these three annotated screenshots from the live JSON to CSV converter to paste structured JSON data, choose delimiter and nested array rules, and download clean spreadsheet-ready CSV output.',
    steps: [
      {
        stepNumber: 1,
        title: 'Paste or Load Your JSON Data',
        caption: 'Figure 1 — Local JSON input box for arrays of objects and nested API payloads.',
        alt: 'JSON to CSV input screen pointing to the JSON editor box.',
        summary:
          'Paste raw JSON directly into the editor (or upload a .json file). Parsing runs strictly inside your browser so API responses, exports, and customer records stay confidential.',
        proTipLabel: 'Pro tip',
        proTip:
          'Nested objects like user.address.city are automatically flattened into readable column headers.',
        callouts: [
          {
            id: 'json-input',
            pointerLabel: 'JSON Input Box',
            explanation:
              'Paste valid JSON arrays or objects here to convert them into tabular rows.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Select Delimiter and Array Handling',
        caption: 'Figure 2 — Configure separator character and how nested lists are exported.',
        alt: 'JSON to CSV options highlighting delimiter and array mode dropdowns.',
        summary:
          'Choose comma, semicolon, or tab delimiter to match Excel or Google Sheets regional settings, then pick how nested arrays should appear inside CSV cells.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use semicolon delimiters when opening CSV files directly in European-locale Excel installations.',
        callouts: [
          {
            id: 'delimiter-select',
            pointerLabel: 'Delimiter',
            explanation: 'Pick comma, semicolon, or tab to match your spreadsheet tool.',
          },
          {
            id: 'array-mode-select',
            pointerLabel: 'Array Mode',
            explanation:
              'Control whether nested arrays are joined cleanly or serialized as JSON text.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Spreadsheet-Ready CSV',
        caption: 'Figure 3 — One-click Download CSV button next to your live output preview.',
        alt: 'JSON to CSV output screen highlighting the Download CSV button.',
        summary:
          'Inspect the converted table preview to confirm columns and values look accurate, then click Download CSV to save the UTF-8 file immediately.',
        proTipLabel: 'Pro tip',
        proTip:
          'Converted CSV files open cleanly in Excel, Google Sheets, Numbers, and SQL importers.',
        callouts: [
          {
            id: 'download-csv-btn',
            pointerLabel: 'Download CSV',
            explanation: 'Saves the converted tabular CSV file straight to your device.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে JSON থেকে CSV তৈরি করবেন',
    intro:
      'আসল JSON to CSV টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে JSON পেস্ট করুন, ডেলিমিটার ও অ্যারে অপশন ঠিক করুন এবং স্প্রেডশিটের জন্য CSV ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'JSON ডেটা পেস্ট করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই API বা নেস্টেড JSON ডেটা ইনপুট করার বক্স।',
        alt: 'JSON to CSV ইনপুট স্ক্রিনে তীর দিয়ে দেখানো JSON এডিটর বক্স।',
        summary:
          'আপনার JSON ডেটা সরাসরি বক্সে পেস্ট করুন। সব রূপান্তর আপনার ব্রাউজারেই সম্পন্ন হয় বলে কোনো গোপন ডেটা সার্ভারে যায় না।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'নেস্টেড অবজেক্ট স্বয়ংক্রিয়ভাবে পরিষ্কার কলাম হেডারে রূপান্তরিত হয়।',
        callouts: [
          {
            id: 'json-input',
            pointerLabel: 'JSON ইনপুট বক্স',
            explanation: 'সারণিতে রূপান্তর করতে বৈধ JSON অ্যারে বা অবজেক্ট এখানে পেস্ট করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ডেলিমিটার ও অ্যারে মোড ঠিক করুন',
        caption: 'চিত্র ২ — কমা/সেমিকোলন/ট্যাব এবং নেস্টেড অ্যারে হ্যান্ডলিং।',
        alt: 'JSON to CSV অপশনে ডেলিমিটার ও অ্যারে মোড সিলেক্টর দেখানো হয়েছে।',
        summary:
          'Excel বা Google Sheets অনুযায়ী কমা, সেমিকোলন বা ট্যাব বেছে নিন এবং নেস্টেড অ্যারে কীভাবে কলামে বসবে তা নির্ধারণ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ইউরোপীয় Excel সেটিংসের জন্য সেমিকোলন ডেলিমিটার দারুণ কাজ করে।',
        callouts: [
          {
            id: 'delimiter-select',
            pointerLabel: 'ডেলিমিটার',
            explanation: 'আপনার স্প্রেডশিট অনুযায়ী কমা, সেমিকোলন বা ট্যাব বেছে নিন।',
          },
          {
            id: 'array-mode-select',
            pointerLabel: 'অ্যারে মোড',
            explanation: 'নেস্টেড তালিকাগুলো কীভাবে সেলে যুক্ত হবে তা নিয়ন্ত্রণ করে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'CSV ফাইল ডাউনলোড করুন',
        caption: 'চিত্র ৩ — প্রিভিউর পাশে সরাসরি Download CSV বাটন।',
        alt: 'JSON to CSV রেজাল্ট স্ক্রিনে Download CSV বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'কলাম ও মানগুলো ঠিক আছে কিনা দেখে Download CSV বাটনে ক্লিক করে সরাসরি ফাইলটি সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ডাউনলোড করা CSV ফাইল Excel, Google Sheets ও ডাটাবেজ ইমপোর্টারে সরাসরি খোলে।',
        callouts: [
          {
            id: 'download-csv-btn',
            pointerLabel: 'CSV ডাউনলোড',
            explanation: 'রূপান্তরিত CSV ফাইলটি সরাসরি ডিভাইসে সংরক্ষণ করে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تحويل JSON إلى CSV',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة للصق بيانات JSON وضبط الفواصل ومعالجة المصفوفات وتحميل ملف CSV جاهز لجداول البيانات.',
    steps: [
      {
        stepNumber: 1,
        title: 'الصق بيانات JSON',
        caption: 'الشكل ١ — مربع إدخال JSON المحلي داخل المتصفح.',
        alt: 'شاشة إدخال تحويل JSON إلى CSV تشير إلى مربع التحرير.',
        summary:
          'الصق بيانات JSON مباشرة داخل المحرر. تتم المعالجة بالكامل محليًا للحفاظ على سرية بياناتك وواجهات API.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يتم تسطيح الكائنات المتداخلة تلقائيًا إلى أعمدة واضحة ومرتبة.',
        callouts: [
          {
            id: 'json-input',
            pointerLabel: 'إدخال JSON',
            explanation: 'الصق مصفوفات أو كائنات JSON صالحة لتحويلها إلى صفوف جدولية.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'اختر الفاصل ووضع المصفوفات',
        caption: 'الشكل ٢ — ضبط رمز الفصل وكيفية تصدير القوائم المتداخلة.',
        alt: 'خيارات تحويل JSON إلى CSV تشير إلى الفاصل ووضع المصفوفة.',
        summary:
          'حدد الفاصلة أو الفاصلة المنقوطة أو علامة الجدولة لتناسب Excel أو Google Sheets، ثم اختر طريقة عرض المصفوفات.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'استخدم الفاصلة المنقوطة عند فتح الملفات مباشرة في إصدارات Excel الإقليمية.',
        callouts: [
          {
            id: 'delimiter-select',
            pointerLabel: 'رمز الفصل',
            explanation: 'اختر فاصلة أو فاصلة منقوطة أو تبويبًا ليناسب برنامج الجداول.',
          },
          {
            id: 'array-mode-select',
            pointerLabel: 'وضع المصفوفات',
            explanation: 'يتحكم في كيفية تنسيق المصفوفات المتداخلة داخل خلايا CSV.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'حمّل ملف CSV الجاهز',
        caption: 'الشكل ٣ — زر Download CSV المباشر بجانب المعاينة.',
        alt: 'شاشة مخرجات تحويل JSON إلى CSV تشير إلى زر التحميل.',
        summary: 'تأكد من دقة الأعمدة والقيم ثم اضغط على Download CSV لحفظ الملف مباشرة على جهازك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يفتح ملف CSV الناتج بسهولة في Excel وGoogle Sheets وقواعد البيانات.',
        callouts: [
          {
            id: 'download-csv-btn',
            pointerLabel: 'تحميل CSV',
            explanation: 'يحفظ ملف CSV الجدولي مباشرة على جهازك.',
          },
        ],
      },
    ],
  },
};
