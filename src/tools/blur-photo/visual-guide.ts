/**
 * Localized EN, BN, and AR editorial copy for the Blur Photo visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Blur Parts of a Photo',
    intro:
      'Follow these three annotated screenshots from the real Blur Photo editor to open an image privately, dial in blur strength and output format, and paint redaction zones right on the live canvas.',
    steps: [
      {
        stepNumber: 1,
        title: 'Open Your Image Locally',
        caption: 'Figure 1 — Drag screenshots or photos into the private browser editor.',
        alt: 'Blur Photo upload screen pointing to the dashed dropzone.',
        summary:
          'Drop a sensitive screenshot, document photo, or portrait directly into the editor box. Pixels never leave your device, making it safe for IDs, addresses, and faces.',
        proTipLabel: 'Pro tip',
        proTip:
          'High-resolution screenshots open smoothly and preserve sharp text outside the areas you blur.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Load Photo',
            explanation:
              'Click or drop an image file here to open it on the interactive blur canvas.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Adjust Blur Strength and Output Format',
        caption: 'Figure 2 — Set blur intensity slider and select your export file format.',
        alt: 'Blur Photo toolbar highlighting the strength slider and format dropdown.',
        summary:
          'Use the strength slider to choose between subtle softening and heavy privacy redaction, then select PNG, JPG, or WebP as your download format.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use higher blur strength (or pixelate mode) for phone numbers, emails, and license plates so text cannot be guessed.',
        callouts: [
          {
            id: 'blur-strength',
            pointerLabel: 'Blur Strength',
            explanation: 'Drag the slider to control how heavily masked regions are obscured.',
          },
          {
            id: 'output-format',
            pointerLabel: 'Output Format',
            explanation:
              'Pick PNG for crisp UI screenshots or JPG/WebP for smaller photo downloads.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Drag to Blur Directly on the Canvas',
        caption: 'Figure 3 — Live interactive canvas previews every masked region immediately.',
        alt: 'Blur Photo interactive canvas editor highlighted with a callout arrow.',
        summary:
          'Paint or drag directly across the areas you want to obscure—faces, emails, account numbers, or backgrounds. Undo if needed, then click the export button below the canvas to save.',
        proTipLabel: 'Pro tip',
        proTip:
          'Unlike overlay stickers that can be removed in PDF viewers, exported images permanently flatten blurred pixels.',
        callouts: [
          {
            id: 'interactive-canvas',
            pointerLabel: 'Blur Canvas',
            explanation:
              'Click and drag over faces, addresses, or private data to redact them permanently.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির অংশ ব্লার করবেন',
    intro:
      'আসল Blur Photo এডিটরের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে ছবি লোড করুন, ব্লার শক্তি ঠিক করুন এবং ক্যানভাসে সরাসরি গোপন অংশ ঢেকে দিন।',
    steps: [
      {
        stepNumber: 1,
        title: 'নিরাপদে ছবি ওপেন করুন',
        caption: 'চিত্র ১ — ব্রাউজার মেমোরিতেই স্ক্রিনশট বা ছবি লোড করার ড্রপজোন।',
        alt: 'Blur Photo আপলোড স্ক্রিনে তীর দিয়ে দেখানো ড্রপজোন।',
        summary:
          'সংবেদনশীল স্ক্রিনশট বা ছবি আপলোড বক্সে ড্র্যাগ করুন। ছবি কখনো কোনো সার্ভারে যায় না, তাই মুখ, ঠিকানা বা আইডি নিরাপদ থাকে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ব্লার করা অংশ ছাড়া ছবির বাকি অংশ একদম শার্প ও পরিষ্কার থাকে।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি লোড করুন',
            explanation: 'ক্যানভাসে ছবি ওপেন করতে এখানে ক্লিক করুন বা ফাইল ছাড়ুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ব্লার শক্তি ও আউটপুট ফরম্যাট সেট করুন',
        caption: 'চিত্র ২ — ব্লার স্ট্রেংথ স্লাইডার ও এক্সপোর্ট ফরম্যাট সিলেক্টর।',
        alt: 'Blur Photo টুলবারে ব্লার স্লাইডার ও ফরম্যাট অপশন চিহ্নিত করা হয়েছে।',
        summary:
          'স্লাইডার ঘুরিয়ে হালকা বা গাঢ় ব্লার বেছে নিন এবং PNG, JPG বা WebP ফরম্যাট নির্বাচন করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ফোন নম্বর বা ইমেইল ঢাকতে সবসময় বেশি ব্লার স্ট্রেংথ ব্যবহার করুন যাতে লেখা পড়া না যায়।',
        callouts: [
          {
            id: 'blur-strength',
            pointerLabel: 'ব্লার শক্তি',
            explanation: 'মাস্ক করা অংশ কতটা ঝাপসা হবে তা এখান থেকে নিয়ন্ত্রণ করুন।',
          },
          {
            id: 'output-format',
            pointerLabel: 'আউটপুট ফরম্যাট',
            explanation: 'স্ক্রিনশটের জন্য PNG এবং ছবির জন্য JPG বা WebP বেছে নিন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ক্যানভাসে ড্র্যাগ করে ব্লার করুন',
        caption: 'চিত্র ৩ — লাইভ ক্যানভাস যেখানে সরাসরি অংশ ব্লার করে দেখা যায়।',
        alt: 'Blur Photo লাইভ ক্যানভাস এরিয়া তীর দিয়ে দেখানো হয়েছে।',
        summary:
          'যেখানে ব্লার দরকার সেখানে মাউস বা আঙুল দিয়ে ড্র্যাগ করুন। ভুল হলে Undo করুন এবং নিচের এক্সপোর্ট বাটন থেকে সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ডাউনলোড করা ছবিতে ব্লার স্থায়ীভাবে মিশে যায়, তাই কেউ তা আবার সরাতে পারে না।',
        callouts: [
          {
            id: 'interactive-canvas',
            pointerLabel: 'ব্লার ক্যানভাস',
            explanation: 'মুখ, ঠিকানা বা গোপন তথ্যের ওপর ড্র্যাগ করে স্থায়ীভাবে ঢেকে দিন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تمويه أجزاء من الصورة',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لفتح صورتك بخصوصية وضبط قوة التمويه وصيغة الحفظ وتمويه البيانات الحساسة مباشرة على اللوحة.',
    steps: [
      {
        stepNumber: 1,
        title: 'افتح صورتك محليًا',
        caption: 'الشكل ١ — منطقة رفع الصور داخل المتصفح لحماية خصوصيتك.',
        alt: 'شاشة رفع أداة تمويه الصور تشير إلى منطقة الإفلات.',
        summary:
          'اسحب لقطة الشاشة أو الصورة إلى الإطار المتقطع أو اخترها من جهازك. لا تغادر البيانات جهازك أبدًا.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تبقى الأجزاء غير المموّهة من الصورة حادة وواضحة تمامًا.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'تحميل الصورة',
            explanation: 'انقر أو أسقط الصورة هنا لفتحها على لوحة التمويه.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'اضبط قوة التمويه وصيغة الحفظ',
        caption: 'الشكل ٢ — شريط شدة التمويه واختيار صيغة التصدير.',
        alt: 'شريط أدوات تمويه الصور يشير إلى شريط القوة وقائمة الصيغة.',
        summary:
          'اختر شدة التمويه المناسبة باستخدام الشريط ثم حدد صيغة PNG أو JPG أو WebP قبل الحفظ.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'استخدم شدة تمويه مرتفعة لإخفاء أرقام الهواتف والبريد الإلكتروني بشكل لا يمكن قراءته.',
        callouts: [
          {
            id: 'blur-strength',
            pointerLabel: 'قوة التمويه',
            explanation: 'تتحكم في مدى إخفاء المناطق المحددة.',
          },
          {
            id: 'output-format',
            pointerLabel: 'صيغة الإخراج',
            explanation: 'اختر PNG للقطات الشاشة أو JPG/WebP للصور الأصغر حجمًا.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'اسحب مباشرة على اللوحة للتمويه',
        caption: 'الشكل ٣ — لوحة المعاينة التفاعلية الحية للتمويه.',
        alt: 'لوحة تحرير تمويه الصور مشار إليها بسهم.',
        summary:
          'اسحب بالمؤشر أو الإصبع فوق الوجوه أو المعلومات الخاصة لتمويهها فورًا، ثم صدّر الصورة المحمية من الزر أدناه.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تُدمج البكسلات المموّهة بشكل دائم داخل الملف النهائي ولا يمكن التراجع عنها.',
        callouts: [
          {
            id: 'interactive-canvas',
            pointerLabel: 'لوحة التمويه',
            explanation: 'اسحب فوق أي بيانات حساسة لإخفائها بشكل دائم.',
          },
        ],
      },
    ],
  },
};
