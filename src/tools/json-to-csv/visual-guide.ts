/**
 * Localized EN, BN, and AR editorial copy for the JSON to CSV visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Convert JSON to CSV',
    intro:
      'Follow these three annotated screenshots from the live JSON to CSV converter to paste or upload structured JSON data from a laptop or phone, choose delimiter and nested array rules, and download clean spreadsheet-ready CSV output.',
    steps: [
      {
        stepNumber: 1,
        title: 'Paste or Load Your JSON Data',
        caption: 'Figure 1 — Local JSON input box for arrays of objects and nested API payloads.',
        alt: 'JSON to CSV input screen pointing to the JSON editor box.',
        summary:
          'Paste raw JSON directly into the editor (or upload a .json file). Parsing runs strictly inside your browser so API responses, database exports, and customer records stay confidential.',
        proTipLabel: 'Pro tip',
        proTip:
          'Nested objects like user.address.city are automatically flattened into clean, readable column headers.',
        callouts: [
          {
            id: 'json-input',
            pointerLabel: 'JSON Input Box',
            explanation:
              'On a laptop or desktop, paste JSON copied from Postman, VS Code, or your browser dev tools straight inside this box (Ctrl+V / Cmd+V), or upload a .json file from your folder. On a phone, tap inside the editor and paste text from your clipboard or notes app. Make sure keys and strings use double quotes ("key": "value") so parsing succeeds immediately.',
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
          'Use semicolon delimiters when opening CSV files directly in European-locale Excel installations so columns split properly.',
        callouts: [
          {
            id: 'delimiter-select',
            pointerLabel: 'Delimiter',
            explanation:
              'Pick comma (,) for Google Sheets, US/UK Excel, and database imports; pick semicolon (;) if your regional Excel puts everything into one column; or pick tab (TSV) when pasting straight into spreadsheet sheets without worrying about commas inside text values.',
          },
          {
            id: 'array-mode-select',
            pointerLabel: 'Array Mode',
            explanation:
              'Decide how lists such as "tags": ["seo", "pdf"] should appear in your spreadsheet. Join mode puts readable values into one cell (seo, pdf) for quick human review, while JSON string mode preserves exact array brackets for developers re-importing data back into scripts or databases.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Spreadsheet-Ready CSV',
        caption: 'Figure 3 — One-click Download CSV button next to your live output preview.',
        alt: 'JSON to CSV output screen highlighting the Download CSV button.',
        summary:
          'Inspect the converted table preview to confirm column headers and rows look accurate, then click Download CSV to save the UTF-8 file immediately.',
        proTipLabel: 'Pro tip',
        proTip:
          'Converted CSV files open cleanly in Excel, Google Sheets, Apple Numbers, and SQL importers while preserving Bengali, Arabic, and emoji text.',
        callouts: [
          {
            id: 'download-csv-btn',
            pointerLabel: 'Download CSV',
            explanation:
              'Click or tap here to download the UTF-8 CSV file straight to your device. On Windows or Mac, open it from Downloads in Microsoft Excel or import it into Google Sheets (File → Import → Upload) so Unicode characters like বাংলা or العربية render accurately without garbled symbols.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে JSON থেকে CSV তৈরি করবেন',
    intro:
      'আসল JSON to CSV টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে ল্যাপটপ বা মোবাইল থেকে JSON পেস্ট করুন, ডেলিমিটার ও অ্যারে অপশন ঠিক করুন এবং স্প্রেডশিটের জন্য CSV ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'JSON ডেটা পেস্ট করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই API বা নেস্টেড JSON ডেটা ইনপুট করার বক্স।',
        alt: 'JSON to CSV ইনপুট স্ক্রিনে তীর দিয়ে দেখানো JSON এডিটর বক্স।',
        summary:
          'আপনার JSON ডেটা সরাসরি বক্সে পেস্ট করুন। সব রূপান্তর আপনার ব্রাউজারেই সম্পন্ন হয় বলে কোনো গোপন API বা গ্রাহকের ডেটা সার্ভারে যায় না।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'নেস্টেড অবজেক্ট স্বয়ংক্রিয়ভাবে পরিষ্কার কলাম হেডারে রূপান্তরিত হয়।',
        callouts: [
          {
            id: 'json-input',
            pointerLabel: 'JSON ইনপুট বক্স',
            explanation:
              'কম্পিউটারে VS Code, Postman বা ব্রাউজার থেকে কপি করা JSON সরাসরি এখানে পেস্ট করুন (Ctrl+V / Cmd+V) অথবা .json ফাইল আপলোড করুন। মোবাইলে ক্লিপবোর্ড বা নোট অ্যাপ থেকে পেস্ট করলেই হবে। সঠিকভাবে কনভার্ট হওয়ার জন্য সব key ও স্ট্রিংয়ে ডাবল কোট ("name": "value") আছে কিনা দেখে নিন।',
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
            explanation:
              'Google Sheets ও সাধারণ Excel-এর জন্য কমা (,) বেছে নিন। যদি আপনার Excel-এ সব ডেটা এক কলামে ঢুকে যায় তবে সেমিকোলন (;) ব্যবহার করুন, আর লেখার ভেতরে অনেক কমা থাকলে ট্যাব (Tab) বেছে নেওয়া নিরাপদ।',
          },
          {
            id: 'array-mode-select',
            pointerLabel: 'অ্যারে মোড',
            explanation:
              'JSON-এর ভেতরের তালিকা (যেমন "tags": ["seo", "pdf"]) কীভাবে সেলে বসবে তা এখান থেকে ঠিক করুন। সহজে পড়ার জন্য Join মোড রাখলে একটি সেলে কমা দিয়ে মানগুলো বসে, আর ডেটাবেজ বা স্ক্রিপ্টে পুনরায় ব্যবহার করতে হলে JSON স্ট্রিং মোড বেছে নিন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'CSV ফাইল ডাউনলোড করুন',
        caption: 'চিত্র ৩ — প্রিভিউর পাশে সরাসরি Download CSV বাটন।',
        alt: 'JSON to CSV রেজাল্ট স্ক্রিনে Download CSV বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'কলাম ও মানগুলো ঠিক আছে কিনা দেখে Download CSV বাটনে ক্লিক করে সরাসরি UTF-8 ফাইলটি সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ডাউনলোড করা CSV ফাইল Excel, Google Sheets ও ডাটাবেজ ইমপোর্টারে সরাসরি খোলে।',
        callouts: [
          {
            id: 'download-csv-btn',
            pointerLabel: 'CSV ডাউনলোড',
            explanation:
              'এই বাটনে ক্লিক বা ট্যাপ করলেই UTF-8 CSV ফাইলটি ডিভাইসে সেভ হবে। বাংলা বা আরবি অক্ষর ভেঙে যাওয়া এড়াতে Google Sheets-এ (File → Import → Upload) অথবা আধুনিক Excel-এ ফাইলটি ওপেন করুন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تحويل JSON إلى CSV',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة للصق بيانات JSON من الكمبيوتر أو الهاتف وضبط الفواصل ومعالجة المصفوفات وتحميل ملف CSV جاهز لجداول البيانات.',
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
            explanation:
              'على الكمبيوتر الصق نص JSON المنسوخ من Postman أو VS Code مباشرة هنا أو ارفع ملف .json. وعلى الهاتف الصق البيانات من الحافظة وتأكد من استخدام علامات الاقتباس المزدوجة حول المفاتيح والنصوص ليتم التحليل فورًا.',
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
            explanation:
              'اختر الفاصلة (,) لـ Google Sheets ومعظم قواعد البيانات، والفاصلة المنقوطة (;) إذا كانت نسختك من Excel تجمع الأعمدة في خلية واحدة، وعلامة الجدولة (Tab) للنصوص المليئة بالفواصل.',
          },
          {
            id: 'array-mode-select',
            pointerLabel: 'وضع المصفوفات',
            explanation:
              'حدّد طريقة عرض القوائم المتداخلة داخل خلايا الجدول: وضع الدمج يسهل قراءتها بشريًا داخل خلية واحدة، بينما وضع نص JSON يحافظ على الصيغة البرمجية الأصلية لإعادة الاستيراد.',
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
            explanation:
              'يحفظ ملف CSV بترميز UTF-8 مباشرة على جهازك؛ افتحه عبر Google Sheets أو Excel الحديث لضمان ظهور النصوص العربية والبنغالية بشكل سليم دون رموز غريبة.',
          },
        ],
      },
    ],
  },
};
