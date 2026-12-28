/**
 * Localized EN, BN, and AR editorial copy for the Blur Photo visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Blur Parts of a Photo',
    intro:
      'Follow these three annotated screenshots from the real Blur Photo editor to open an image privately from your phone or laptop, dial in blur strength and output format, and paint redaction zones right on the live canvas.',
    steps: [
      {
        stepNumber: 1,
        title: 'Open Your Image Locally',
        caption: 'Figure 1 — Drag screenshots or photos into the private browser editor.',
        alt: 'Blur Photo upload screen pointing to the dashed dropzone.',
        summary:
          'Drop a sensitive screenshot, document photo, or portrait directly into the editor box. Pixels stay completely inside your browser tab, making it safe for IDs, addresses, bank details, and faces.',
        proTipLabel: 'Pro tip',
        proTip:
          'High-resolution screenshots open smoothly and preserve sharp text outside the exact areas you choose to blur.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Load Photo',
            explanation:
              'On a laptop or desktop, drag a screenshot or photo straight from File Explorer or Finder into this box, or click once to pick a file from your folders. On Android or iPhone, tap here to select an image from your Screenshots album, Camera Roll, or Files app. Because processing stays local, you can safely blur private receipts, ID cards, or chat screenshots without uploading them anywhere.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Adjust Blur Strength and Output Format',
        caption: 'Figure 2 — Set blur intensity slider and select your export file format.',
        alt: 'Blur Photo toolbar highlighting the strength slider and format dropdown.',
        summary:
          'Set how strongly masked areas should be hidden and pick the file format that fits where you plan to share the finished image.',
        proTipLabel: 'Pro tip',
        proTip:
          'Always use higher blur strength for phone numbers, email addresses, QR codes, and license plates so characters cannot be guessed from faint shapes.',
        callouts: [
          {
            id: 'blur-strength',
            pointerLabel: 'Blur Strength',
            explanation:
              'Drag this slider right to increase blur intensity and left for a lighter softening effect. Subtle settings work well for distracting room backgrounds, while high intensity is essential for redacting account numbers, faces of children, home addresses, or license plates before sharing on WhatsApp, forums, or social media.',
          },
          {
            id: 'output-format',
            pointerLabel: 'Output Format',
            explanation:
              'Choose PNG for UI screenshots, receipts, and text-heavy images so surrounding letters stay crisp. Choose JPG or WebP for camera photos when you want a smaller download size for quick messaging or website uploads.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Drag to Blur Directly on the Canvas',
        caption: 'Figure 3 — Live interactive canvas previews every masked region immediately.',
        alt: 'Blur Photo interactive canvas editor highlighted with a callout arrow.',
        summary:
          'Apply blur boxes or brush strokes right across the private regions you want to cover. Review the image carefully before clicking export below the canvas.',
        proTipLabel: 'Pro tip',
        proTip:
          'Unlike floating stickers that can sometimes be lifted in PDF editors, exported raster images permanently flatten blurred pixels.',
        callouts: [
          {
            id: 'interactive-canvas',
            pointerLabel: 'Blur Canvas',
            explanation:
              'On a laptop, click and drag your mouse or trackpad across each face, email, or number you want to hide. On a mobile phone, slide one finger steadily over the target area. Zoom in slightly or double-check thin text edges before exporting so no extra digits peek outside the blurred area, then use the download button below to save the flattened copy.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির অংশ ব্লার করবেন',
    intro:
      'আসল Blur Photo এডিটরের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে ছবি লোড করুন, ব্লার শক্তি ঠিক করুন এবং ক্যানভাসে সরাসরি গোপন অংশ ঢেকে দিন।',
    steps: [
      {
        stepNumber: 1,
        title: 'নিরাপদে ছবি ওপেন করুন',
        caption: 'চিত্র ১ — ব্রাউজার মেমোরিতেই স্ক্রিনশট বা ছবি লোড করার ড্রপজোন।',
        alt: 'Blur Photo আপলোড স্ক্রিনে তীর দিয়ে দেখানো ড্রপজোন।',
        summary:
          'সংবেদনশীল স্ক্রিনশট বা ছবি আপলোড বক্সে ড্র্যাগ করুন। ছবি কখনো কোনো সার্ভারে যায় না, তাই মুখ, ঠিকানা, রসিদ বা আইডি কার্ডের তথ্য সম্পূর্ণ নিরাপদ থাকে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ব্লার করা অংশ ছাড়া ছবির বাকি লেখা ও অংশ একদম শার্প ও পরিষ্কার থাকে।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি লোড করুন',
            explanation:
              'কম্পিউটারে File Explorer বা Finder থেকে ছবি টেনে এনে এই বক্সে ছাড়ুন অথবা ক্লিক করে ফাইল সিলেক্ট করুন। মোবাইল (Android/iPhone) হলে এখানে ট্যাপ করে Screenshots, গ্যালারি বা Files অ্যাপ থেকে ছবি আনুন। পুরো কাজ ব্রাউজারেই হয় বলে ব্যক্তিগত চ্যাট, ব্যাংক রসিদ বা আইডির ছবি নিরাপদে এডিট করতে পারবেন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ব্লার শক্তি ও আউটপুট ফরম্যাট সেট করুন',
        caption: 'চিত্র ২ — ব্লার স্ট্রেংথ স্লাইডার ও এক্সপোর্ট ফরম্যাট সিলেক্টর।',
        alt: 'Blur Photo টুলবারে ব্লার স্লাইডার ও ফরম্যাট অপশন চিহ্নিত করা হয়েছে।',
        summary:
          'মাস্ক করা অংশ কতটা ঝাপসা হবে তা স্লাইডার দিয়ে ঠিক করুন এবং কোথায় শেয়ার করবেন সে অনুযায়ী PNG, JPG বা WebP ফরম্যাট বেছে নিন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ফোন নম্বর, ইমেইল বা গাড়ির নম্বর প্লেট ঢাকতে সবসময় বেশি ব্লার স্ট্রেংথ ব্যবহার করুন যাতে অক্ষর বোঝা না যায়।',
        callouts: [
          {
            id: 'blur-strength',
            pointerLabel: 'ব্লার শক্তি',
            explanation:
              'স্লাইডার ডানে সরালে ব্লার বেশি গাঢ় হয় আর বামে রাখলে হালকা হয়। সাধারণ ব্যাকগ্রাউন্ড হালকা ঝাপসা করতে কম শক্তি ঠিক আছে, তবে ফোন নম্বর, ঠিকানা, শিশুর মুখ বা অ্যাকাউন্ট নম্বর লুকানোর সময় অবশ্যই বেশি শক্তি দিন যাতে কোনো তথ্যই অনুমান করা না যায়।',
          },
          {
            id: 'output-format',
            pointerLabel: 'আউটপুট ফরম্যাট',
            explanation:
              'স্ক্রিনশট বা লেখাসমৃদ্ধ ছবির জন্য PNG বেছে নিলে বাকি লেখাগুলো পরিষ্কার থাকে। আর ক্যামেরার সাধারণ ছবি ছোট সাইজে ডাউনলোড করতে বা WhatsApp/ওয়েবসাইটে দ্রুত পাঠাতে JPG বা WebP বেছে নিন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ক্যানভাসে ড্র্যাগ করে ব্লার করুন',
        caption: 'চিত্র ৩ — লাইভ ক্যানভাস যেখানে সরাসরি অংশ ব্লার করে দেখা যায়।',
        alt: 'Blur Photo লাইভ ক্যানভাস এরিয়া তীর দিয়ে দেখানো হয়েছে।',
        summary:
          'যেখানে ব্লার দরকার সেখানে মাউস বা আঙুল দিয়ে ড্র্যাগ করুন। ভুল হলে Undo করুন এবং ভালো করে দেখে নিয়ে এক্সপোর্ট করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ডাউনলোড করা ছবিতে ব্লার স্থায়ীভাবে পিক্সেলের সাথে মিশে যায়, তাই কেউ তা আবার সরাতে পারে না।',
        callouts: [
          {
            id: 'interactive-canvas',
            pointerLabel: 'ব্লার ক্যানভাস',
            explanation:
              'ল্যাপটপে মাউস বা ট্র্যাকপ্যাড চেপে ধরে মুখ, ইমেইল বা গোপন লেখার ওপর ড্র্যাগ করুন। মোবাইলে আঙুল দিয়ে ধীরে ধীরে অংশটির ওপর ঘষে দিন। সেভ করার আগে ভালো করে খেয়াল করুন যেন কোনো সংখ্যার ধার বা অক্ষর ব্লারের বাইরে বেরিয়ে না থাকে, এরপর নিচের বাটন দিয়ে ফাইনাল ছবি ডাউনলোড করুন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تمويه أجزاء من الصورة',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لفتح صورتك بخصوصية من الهاتف أو الكمبيوتر وضبط قوة التمويه وصيغة الحفظ وتمويه البيانات الحساسة مباشرة على اللوحة.',
    steps: [
      {
        stepNumber: 1,
        title: 'افتح صورتك محليًا',
        caption: 'الشكل ١ — منطقة رفع الصور داخل المتصفح لحماية خصوصيتك.',
        alt: 'شاشة رفع أداة تمويه الصور تشير إلى منطقة الإفلات.',
        summary:
          'اسحب لقطة الشاشة أو الصورة إلى الإطار المتقطع أو اخترها من جهازك. لا تغادر البيانات جهازك أبدًا، لذا فهي مناسبة للهويات والفواتير والوجوه.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تبقى الأجزاء والنصوص غير المموّهة في الصورة حادة وواضحة تمامًا.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'تحميل الصورة',
            explanation:
              'على الكمبيوتر اسحب الصورة أو لقطة الشاشة مباشرة من مجلداتك إلى هنا أو انقر لاختيارها. وعلى الهاتف (Android أو iPhone)، اضغط على المربع لاختيارها من ألبوم لقطات الشاشة أو المعرض أو تطبيق الملفات. بما أن المعالجة محلية بالكامل، يمكنك إخفاء المعلومات الخاصة بأمان تام.',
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
          'استخدم شدة تمويه مرتفعة لإخفاء أرقام الهواتف والبريد الإلكتروني ولوحات السيارات بشكل لا يمكن تخمينه.',
        callouts: [
          {
            id: 'blur-strength',
            pointerLabel: 'قوة التمويه',
            explanation:
              'اسحب الشريط لليمين لتمويه أقوى ولليسار لتنعيم خفيف. الدرجة الخفيفة تناسب الخلفيات، أما الدرجة القوية فهي ضرورية لإخفاء أرقام الحسابات والعناوين والوجوه قبل مشاركتها عبر واتساب أو الشبكات الاجتماعية.',
          },
          {
            id: 'output-format',
            pointerLabel: 'صيغة الإخراج',
            explanation:
              'اختر PNG للقطات الشاشة والإيصالات للحفاظ على وضوح النصوص المحيطة، أو JPG/WebP للصور الفوتوغرافية عندما تريد ملفًا أصغر حجمًا وأسرع في المشاركة.',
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
        proTip: 'تُدمج البكسلات المموّهة بشكل دائم داخل الملف النهائي ولا يمكن إزالتها لاحقًا.',
        callouts: [
          {
            id: 'interactive-canvas',
            pointerLabel: 'لوحة التمويه',
            explanation:
              'على الكمبيوتر اضغط واسحب بالماوس فوق كل وجه أو رقم تريد إخفاءه، وعلى الهاتف مرّر إصبعك برفق فوق المنطقة المطلوبة. تأكد قبل التصدير من عدم بقاء أي أحرف ظاهرة على الحواف ثم احفظ النسخة النهائية عبر زر التحميل.',
          },
        ],
      },
    ],
  },
};
