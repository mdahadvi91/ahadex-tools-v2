/**
 * Localized EN, BN, and AR editorial copy for the 6-step Image Resizer
 * Pro Studio visual guide with natural search and guide keywords.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: Batch Image Resizer Tutorial',
    intro:
      'Follow these six annotated screenshots from the live fullscreen Image Resizer Studio to resize photos without stretching or blurring, switch social media dimensions, inspect before-and-after clarity, customize individual images, and export a clean ZIP archive.',
    steps: [
      {
        stepNumber: 1,
        title: 'Add Photos or Try the Sample Batch',
        caption: 'Figure 1 — Dark Obsidian upload card with multi-photo picker and sample batch.',
        alt: 'Image Resizer upload screen highlighting the dashed dropzone and Try Sample Batch button.',
        summary:
          'Select one or multiple JPG, PNG, WebP, GIF, or AVIF photos straight from your phone or computer. Everything stays inside browser memory with zero upload.',
        proTipLabel: 'Pro tip',
        proTip:
          'Click Try Sample Batch (3) to test landscape (16:9), square (1:1), and portrait (2:3) resizing immediately without selecting personal photos.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Dropzone',
            explanation:
              'Drag images straight into this dashed frame on desktop or tap once on Android or iPhone to pick multiple photos from your Gallery or Files app. As soon as files load, the studio opens in fullscreen mode.',
          },
          {
            id: 'try-sample-btn',
            pointerLabel: 'Sample Batch',
            explanation:
              'Generates three realistic test photos with different aspect ratios locally on Canvas so you can preview how aspect-ratio lock and social presets behave across mixed batches.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Work in the Fullscreen Batch Studio',
        caption: 'Figure 2 — Fullscreen canvas with bottom filmstrip and minimized Queue badge.',
        alt: 'Fullscreen Image Resizer studio pointing to the filmstrip Add button and minimized Queue badge.',
        summary:
          'Your active photo fills the center canvas with pinch-to-zoom and pan support, while every loaded image lines up neatly along the bottom filmstrip.',
        proTipLabel: 'Pro tip',
        proTip:
          'Tap the small Queue badge in the corner only when you want to inspect the vertical file list, keeping maximum editing space on small phones.',
        callouts: [
          {
            id: 'filmstrip-add',
            pointerLabel: '+ Add Photos',
            explanation:
              'Append more images to your active batch anytime without losing your chosen dimensions or custom per-photo overrides. Each thumbnail displays its live predicted pixel dimensions.',
          },
          {
            id: 'queue-badge',
            pointerLabel: 'Queue Badge',
            explanation:
              'Shows how many photos are queued and how many resized previews are ready. Click or tap to expand the floating panel like a desktop Photoshop layer list.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Set Exact Pixels, Lock Ratio & Export ZIP',
        caption: 'Figure 3 — Bottom resize dock with W × H, Aspect Ratio Lock, and ZIP button.',
        alt: 'Image Resizer dock highlighting width input, Lock ratio button, and Download ZIP action.',
        summary:
          'Type an exact target width or height, keep Aspect Ratio Lock enabled so portraits and logos never stretch, and save all resized copies together.',
        proTipLabel: 'Pro tip',
        proTip:
          'When downscaling mixed photos for a blog or store, lock the ratio and set Width to 1080 or 1200 px so every image shares a clean uniform width.',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'Target Width',
            explanation:
              'Enter the pixel width you need (for example 1080 for Instagram or 800 for fast blog pages). With Lock ratio turned on, height updates automatically to preserve true proportions.',
          },
          {
            id: 'aspect-lock',
            pointerLabel: 'Lock Ratio',
            explanation:
              'Toggle between proportional resizing (recommended for photos and faces) and free resizing when a portal demands two strict independent pixel dimensions.',
          },
          {
            id: 'zip-btn',
            pointerLabel: 'Download ZIP',
            explanation:
              'Once every photo in the batch is resized, click this button to bundle all outputs cleanly into a single watermark-free ZIP archive.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'Inspect Original vs Resized with Split Compare',
        caption: 'Figure 4 — Live before-and-after compare slider with pixel and KB badges.',
        alt: 'Image Resizer split compare slider showing Original versus Resized dimensions side by side.',
        summary:
          'Toggle Compare mode to drag a razor-sharp vertical divider across your active photo and verify text sharpness, edge clarity, and file-size reduction.',
        proTipLabel: 'Pro tip',
        proTip:
          'Check both corner badges before saving—you see exact original dimensions and KB on the left versus new resized dimensions and KB on the right.',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'Compare View',
            explanation:
              'Switches instantly between Single View (zoom and pan) and Split Compare mode so you can verify sharpness after switching between WebP, JPG, or PNG.',
          },
          {
            id: 'compare-slider',
            pointerLabel: 'Drag Divider',
            explanation:
              'Slide left or right with a finger or mouse to compare the untouched original photo against the freshly resampled preview pixel-for-pixel.',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'Manage Batch Exports in the Floating Queue',
        caption: 'Figure 5 — Expanded Queue panel listing every W×H transition and KB delta.',
        alt: 'Expanded Image Resizer floating Queue panel showing resized dimensions and minimize button.',
        summary:
          'Review every photo in one vertical desktop-style panel, download single files individually, remove unwanted items, or trigger a full ZIP download.',
        proTipLabel: 'Pro tip',
        proTip:
          'Click the top-right minus button anytime to collapse the panel back into a tiny corner badge whenever you want an unobstructed canvas.',
        callouts: [
          {
            id: 'queue-panel',
            pointerLabel: 'Queue List',
            explanation:
              'Each row shows a thumbnail, filename, before-and-after pixel dimensions (such as 1600×900 → 1080×608), file-size delta, single download icon, and remove button.',
          },
          {
            id: 'minimize-btn',
            pointerLabel: 'Minimize',
            explanation:
              'Collapses the floating panel smoothly back to the compact corner badge without resetting your queue or custom image settings.',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'Apply Social Presets or Custom Per-Photo Sizes',
        caption: 'Figure 6 — This Photo override paired with YouTube 1280×720 preset.',
        alt: 'Image Resizer studio highlighting Customize Only This Photo, YouTube preset, and This Photo scope toggle.',
        summary:
          'Need one image sized as a 1280×720 YouTube thumbnail while the rest stay 1080 px wide? Switch to This Photo and assign an independent preset or pixel size.',
        proTipLabel: 'Pro tip',
        proTip:
          'A star badge (★) appears on filmstrip thumbnails that have custom settings so you always know which photos differ from the global batch.',
        callouts: [
          {
            id: 'customize-this',
            pointerLabel: 'This Photo',
            explanation:
              'Switch the selected photo from Follow Batch Settings to Customize Only This Photo so changing its preset, format, or dimensions never alters the rest of the queue.',
          },
          {
            id: 'preset-yt',
            pointerLabel: 'YT 1280×720',
            explanation:
              'Presets give one-tap standard dimensions for Instagram Square, Story 9:16, YouTube 1280×720, Full HD 1920×1080, Facebook Cover, Web 800, and Passport ID 300×300.',
          },
          {
            id: 'scope-this',
            pointerLabel: 'Edit Scope',
            explanation:
              'Toggle between All Photos and This Photo directly from the bottom dock while editing on mobile or desktop.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির মাপ পরিবর্তন ও ব্যাচ রিসাইজ করবেন',
    intro:
      'আসল ফুলস্ক্রিন ইমেজ রিসাইজার স্টুডিওর এই ৬টি চিহ্নিত স্ক্রিনশট দেখে ছবি চ্যাপ্টা বা ঝাপসা না করেই পিক্সেল মাপ পরিবর্তন, সোশ্যাল ও পাসপোর্ট সাইজ প্রিসেট, লাইভ তুলনা এবং একসাথে অনেক ছবি রিসাইজ করে ZIP ডাউনলোড শিখুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ছবি যোগ করুন অথবা স্যাম্পল ব্যাচ দিয়ে পরীক্ষা করুন',
        caption: 'চিত্র ১ — একাধিক ছবি নির্বাচন ও স্যাম্পল ব্যাচ বাটনসহ ডার্ক আপলোড কার্ড।',
        alt: 'Image Resizer আপলোড স্ক্রিনে ড্রপজোন ও Try Sample Batch বাটন চিহ্নিত।',
        summary:
          'ফোন বা কম্পিউটার থেকে এক বা একাধিক JPG, PNG, WebP, GIF বা AVIF ছবি সরাসরি ব্রাউজারে লোড করুন। কোনো ছবি সার্ভারে আপলোড হয় না।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'নিজের ছবি ছাড়াই ১৬:৯, ১:১ ও ২:৩ অনুপাতের ৩টি ছবিতে রেশিও লক পরীক্ষা করতে Try Sample Batch (3) বাটনে ক্লিক করুন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি ড্রপ করুন',
            explanation:
              'ডেস্কটপে ফোল্ডার থেকে ছবি টেনে এই বক্সে ছাড়ুন অথবা মোবাইলে ট্যাপ করে গ্যালারি বা Files অ্যাপ থেকে একসাথে অনেক ছবি সিলেক্ট করুন। ছবি লোড হলেই ফুলস্ক্রিন স্টুডিও চালু হবে।',
          },
          {
            id: 'try-sample-btn',
            pointerLabel: 'স্যাম্পল ব্যাচ',
            explanation:
              'আলাদা অনুপাতের তিনটি নমুনা ছবি ব্রাউজারেই তৈরি করে দেখায় যাতে রিসাইজ প্রিসেট ও তুলনা স্লাইডার সহজে বুঝতে পারেন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ফুলস্ক্রিন ব্যাচ স্টুডিওতে কাজ করুন',
        caption: 'চিত্র ২ — নিচের ফিল্মস্ট্রিপ, + Add বাটন এবং মিনিমাইজড Queue ব্যাজ।',
        alt: 'ফুলস্ক্রিন Image Resizer স্টুডিওতে + Add বাটন ও Queue ব্যাজ চিহ্নিত।',
        summary:
          'মাঝখানের বড় ক্যানভাসে ২ আঙুলে জুম ও প্যান করে ছবি দেখুন এবং নিচের ফিল্মস্ট্রিপ থেকে এক ট্যাপে অন্য ছবিতে যান।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'মোবাইলে বড় স্ক্রিন পেতে Queue ব্যাজটি ছোট রাখুন এবং শুধু সম্পূর্ণ তালিকা দেখার সময় ক্লিক করে বড় করুন।',
        callouts: [
          {
            id: 'filmstrip-add',
            pointerLabel: '+ ছবি যোগ',
            explanation:
              'চলমান ব্যাচে যেকোনো সময় আরও ছবি যোগ করুন; আগের সেটিংস বা আলাদা ছবির কাস্টম মাপ মুছে যাবে না।',
          },
          {
            id: 'queue-badge',
            pointerLabel: 'Queue ব্যাজ',
            explanation:
              'মোট কতটি ছবি আছে এবং কয়টি রিসাইজ হয়ে প্রস্তুত হয়েছে তা দেখায়। ক্লিক করলে ফটোশপের মতো ভাসমান প্যানেল খুলবে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'পিক্সেল মাপ, রেশিও লক ও ZIP ডাউনলোড',
        caption: 'চিত্র ৩ — নিচের ডকে W × H, রেশিও লক ও উপরের Download ZIP বাটন।',
        alt: 'Image Resizer ডকে প্রস্থ ইনপুট, রেশিও লক ও Download ZIP বাটন চিহ্নিত।',
        summary:
          'সঠিক প্রস্থ বা উচ্চতা লিখুন, মুখ বা লোগো চ্যাপ্টা না হতে রেশিও লক চালু রাখুন এবং সব ছবি একসাথে ZIP হিসেবে সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ব্লগ বা অনলাইন দোকানের সব ছবির প্রস্থ সমান রাখতে Lock ratio অন রেখে শুধু প্রস্থ 1080 বা 1200 px দিন।',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'প্রস্থ (px)',
            explanation:
              'প্রয়োজনীয় পিক্সেল প্রস্থ লিখুন—যেমন ইনস্টাগ্রামের জন্য 1080 বা ওয়েবসাইটের জন্য 800। রেশিও লক থাকলে উচ্চতা নিজে থেকেই ঠিক হবে।',
          },
          {
            id: 'aspect-lock',
            pointerLabel: 'রেশিও লক',
            explanation:
              'অনুপাত ঠিক রেখে রিসাইজ করতে চালু রাখুন; কোনো সরকারি ফর্মে দুটো ভিন্ন মাপ লাগলে বন্ধ করে স্বাধীনভাবে লিখুন।',
          },
          {
            id: 'zip-btn',
            pointerLabel: 'ZIP ডাউনলোড',
            explanation:
              'সব ছবি রিসাইজ হয়ে গেলে এক ক্লিকেই ওয়াটারমার্ক-মুক্ত একটি ZIP ফাইলে সব ছবি সংরক্ষণ করুন।',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'তুলনা স্লাইডার দিয়ে আগের ও পরের মান দেখুন',
        caption: 'চিত্র ৪ — Original বনাম Resized স্প্লিট তুলনা স্লাইডার ও KB ব্যাজ।',
        alt: 'Original ও Resized ছবির স্প্লিট তুলনা স্লাইডার স্ক্রিনশট।',
        summary:
          'Compare চালু করে সাদা লাইনটি ডানে-বামে টেনে দেখুন রিসাইজের পর লেখার স্পষ্টতা, ছবির মান ও ফাইল সাইজ কতটুকু বদলেছে।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'নিচের দুই কোনায় মূল ছবির মাপ ও KB (বামে) এবং নতুন রিসাইজড মাপ ও KB (ডানে) একসাথে যাচাই করে নিন।',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'Compare ভিউ',
            explanation: 'সাধারণ জুম ভিউ ও স্প্লিট তুলনা ভিউয়ের মধ্যে এক ক্লিকেই পরিবর্তন করুন।',
          },
          {
            id: 'compare-slider',
            pointerLabel: 'স্লাইডার টানুন',
            explanation:
              'আঙুল বা মাউস দিয়ে মাঝের হ্যান্ডেলটি ডানে-বামে সরিয়ে আসল ও রিসাইজড ছবির পার্থক্য স্পষ্টভাবে দেখুন।',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'Queue প্যানেলে সব ছবি একসাথে পরিচালনা করুন',
        caption: 'চিত্র ৫ — ভাসমান Queue প্যানেলে প্রতিটি ছবির মাপ পরিবর্তন ও ফাইল সাইজ।',
        alt: 'খোলা Queue প্যানেলে ছবির তালিকা ও মিনিমাইজ বাটন চিহ্নিত।',
        summary:
          'একটি তালিকায় সব ছবির নতুন মাপ (যেমন 1600×900 → 1080×608) দেখুন, আলাদা ছবি ডাউনলোড করুন বা পুরো ZIP নামান।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'কাজের জায়গা বড় করতে উপরের মিনিমাইজ (—) বাটনে ক্লিক করে প্যানেলটি আবার ছোট ব্যাজে পরিণত করুন।',
        callouts: [
          {
            id: 'queue-panel',
            pointerLabel: 'ছবির তালিকা',
            explanation:
              'প্রতিটি সারিতে থাম্বনেইল, ফাইলের নাম, আগের ও পরের পিক্সেল মাপ, ডাউনলোড আইকন এবং মুছে ফেলার বাটন রয়েছে।',
          },
          {
            id: 'minimize-btn',
            pointerLabel: 'মিনিমাইজ',
            explanation: 'তালিকা বা সেটিংস না হারিয়েই প্যানেলটি ছোট করে উপরের কোনায় পাঠিয়ে দিন।',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'সোশ্যাল প্রিসেট বা নির্দিষ্ট ছবির আলাদা মাপ',
        caption: 'চিত্র ৬ — This Photo ও YouTube 1280×720 প্রিসেট নির্বাচন।',
        alt: 'Image Resizer স্টুডিওতে Customize Only This Photo ও YT 1280×720 প্রিসেট চিহ্নিত।',
        summary:
          'একই ব্যাচের একটি ছবিকে ইউটিউব থাম্বনেইল (১২৮০×৭২০) বা পাসপোর্ট সাইজ (৩০০×৩০০) করতে চাইলে This Photo সিলেক্ট করে আলাদা প্রিসেট দিন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'যে ছবিতে আলাদা কাস্টম মাপ দেওয়া থাকে তার নিচের থাম্বনেইলে তারকা চিহ্ন (★) দেখা যায়।',
        callouts: [
          {
            id: 'customize-this',
            pointerLabel: 'এই ছবি কাস্টম',
            explanation:
              'Follow Batch Settings থেকে Customize Only This Photo চালু করলে শুধু এই ছবির মাপ ও ফরম্যাট আলাদা হবে।',
          },
          {
            id: 'preset-yt',
            pointerLabel: 'YT 1280×720',
            explanation:
              'ইনস্টাগ্রাম বর্গাকার, স্টোরি ৯:১৬, ইউটিউব থাম্বনেইল ১২৮০×৭২০, ফেসবুক কভার ও পাসপোর্ট সাইজ ৩০০×৩০০ প্রিসেট এক ট্যাপেই পান।',
          },
          {
            id: 'scope-this',
            pointerLabel: 'স্কোপ সুইচ',
            explanation: 'নিচের ডক থেকেই সরাসরি "সব ছবি" অথবা "শুধু এই ছবি" মোডে পরিবর্তন করুন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: شرح تغيير مقاس الصورة بالبكسل',
    intro:
      'اتبع لقطات الشاشة الست من استوديو تغيير حجم الصور بملء الشاشة لتتعلّم تعديل أبعاد الصورة دون تشويه أو تمطيط، واستخدام مقاسات صور انستقرام ويوتيوب، والمقارنة المباشرة، وتنزيل عدة صور دفعة واحدة في ملف ZIP.',
    steps: [
      {
        stepNumber: 1,
        title: 'أضف الصور أو جرّب الدفعة التجريبية',
        caption: 'الشكل ١ — بطاقة الرفع الداكنة مع زر اختيار الصور والدفعة التجريبية.',
        alt: 'شاشة رفع تغيير حجم الصور تشير إلى منطقة الإفلات وزر الدفعة التجريبية.',
        summary:
          'اختر صورة أو عدة صور JPG أو PNG أو WebP أو GIF أو AVIF مباشرة من جهازك. تتم جميع العمليات محلياً داخل المتصفح دون رفعها للإنترنت.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'اضغط على "جرّب الدفعة التجريبية (3)" لاختبار قفل النسبة مع 3 صور بنسب أبعاد مختلفة (16:9 و1:1 و2:3) فوراً.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'منطقة الإفلات',
            explanation:
              'اسحب الصور إلى الإطار المتقطع على الكمبيوتر أو اضغط من الهاتف لاختيار صور متعددة من المعرض أو الملفات ليفتح الاستوديو بملء الشاشة.',
          },
          {
            id: 'try-sample-btn',
            pointerLabel: 'دفعة تجريبية',
            explanation:
              'تنشئ 3 صور تجريبية محلياً داخل المتصفح بنسب أبعاد متنوعة حتى تختبر القوالب والمقارنة قبل استخدام صورك الخاصة.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'استخدم الاستوديو بملء الشاشة وشريط المصغّرات',
        caption: 'الشكل ٢ — لوحة العمل مع شريط المصغّرات وشارة القائمة المصغّرة.',
        alt: 'استوديو تغيير حجم الصور بملء الشاشة مع تحديد زر الإضافة وشارة القائمة.',
        summary:
          'تظهر الصورة النشطة في منتصف الشاشة مع دعم التكبير والتحريك بإصبعين، بينما تصطف جميع الصور في الشريط السفلي.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'أبقِ شارة القائمة مصغّرة على شاشات الهاتف لتحصل على أكبر مساحة عرض ممكنة للصورة.',
        callouts: [
          {
            id: 'filmstrip-add',
            pointerLabel: '+ إضافة صور',
            explanation:
              'أضف صوراً إضافية في أي وقت دون فقدان الأبعاد المحددة أو التخصيصات الفردية السابقة.',
          },
          {
            id: 'queue-badge',
            pointerLabel: 'شارة القائمة',
            explanation:
              'تعرض عدد الصور في الدفعة وعدد الصور الجاهزة. انقر عليها لفتح اللوحة العائمة شبيهة ببرامج التصميم المكتبية.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'حدّد الأبعاد بالبكسل واقفل النسبة ونزّل ZIP',
        caption: 'الشكل ٣ — شريط التحكم بالأبعاد مع قفل النسبة وزر تنزيل ZIP.',
        alt: 'شريط إعدادات تغيير حجم الصور مع تحديد العرض وقفل النسبة وزر ZIP.',
        summary:
          'أدخل العرض المطلوب بالبكسل، وحافظ على قفل نسبة العرض إلى الارتفاع لمنع تمدّد الوجوه أو الشعارات، ثم نزّل جميع النتائج معاً.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'لتوحيد عرض صور المقالات أو المتاجر الإلكترونية، فعّل قفل النسبة وأدخل العرض 1080 أو 1200 بكسل.',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'العرض بالبكسل',
            explanation:
              'اكتب العرض الدقيق المطلوب مثل 1080 لإنستغرام أو 800 للمدونات. عند تفعيل القفل يُحسب الارتفاع تلقائياً.',
          },
          {
            id: 'aspect-lock',
            pointerLabel: 'قفل النسبة',
            explanation:
              'حافظ على التناسب الطبيعي للصورة، أو ألغِ القفل فقط عندما يتطلب النموذج بُعدَين مستقلَّين ثابتَين.',
          },
          {
            id: 'zip-btn',
            pointerLabel: 'تنزيل ZIP',
            explanation:
              'بمجرد اكتمال معالجة الصور، يجمعها هذا الزر في ملف ZIP واحد جاهز بدون علامة مائية.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'قارن الصورة الأصلية والمعدّلة بشريط المقارنة',
        caption: 'الشكل ٤ — شريط المقارنة المباشر مع أبعاد البكسل والحجم بالكيلوبايت.',
        alt: 'شريط مقارنة الأصلية مقابل بعد التعديل داخل استوديو تغيير حجم الصور.',
        summary:
          'فعّل وضع المقارنة واسحب الفاصل العمودي لمراجعة حدة النص والتفاصيل وملاحظة انخفاض حجم الملف بالكيلوبايت.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'راجع الشارتين في الأسفل للتأكد من الأبعاد الأصلية (يسار) مقارنةً بالأبعاد والحجم الجديدين (يمين).',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'وضع المقارنة',
            explanation: 'ينقلك فوراً بين العرض المنفرد (للتكبير والتحريك) وشريط المقارنة المنقسم.',
          },
          {
            id: 'compare-slider',
            pointerLabel: 'اسحب الفاصل',
            explanation:
              'اسحب المقبض يميناً أو يساراً بإصبعك أو بالفأرة لفحص الفرق الدقيق بين الأصل والنسخة المعدّلة.',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'أدِر جميع الصور من اللوحة العائمة',
        caption: 'الشكل ٥ — لوحة القائمة الموسّعة تعرض تحوّل الأبعاد لكل صورة.',
        alt: 'لوحة القائمة الموسّعة في تغيير حجم الصور تشير إلى القائمة وزر التصغير.',
        summary:
          'تحقق من كل صورة في قائمة عمودية واضحة تعرض الأبعاد قبل وبعد التعديل، وحمّل أي ملف منفرداً أو الدفعة كاملةً كملف ZIP.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اضغط على زر التصغير (—) لإعادة إخفاء اللوحة في الزاوية متى أردت مساحة رؤية كاملة.',
        callouts: [
          {
            id: 'queue-panel',
            pointerLabel: 'قائمة الدفعة',
            explanation:
              'يعرض كل صف الصورة المصغّرة والاسم والأبعاد القديمة والجديدة (مثل 1600×900 → 1080×608) مع زرَي التنزيل والإزالة.',
          },
          {
            id: 'minimize-btn',
            pointerLabel: 'تصغير اللوحة',
            explanation: 'يطوي اللوحة العائمة بهدوء دون مسح القائمة أو فقدان الإعدادات المخصصة.',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'قوالب التواصل الجاهزة وتخصيص صورة منفردة',
        caption: 'الشكل ٦ — تخصيص صورة واحدة بمقاس مصغّرة يوتيوب 1280×720.',
        alt: 'استوديو تغيير حجم الصور يشير إلى خيار تخصيص هذه الصورة وقالب يوتيوب ونطاق التعديل.',
        summary:
          'هل تحتاج لتجهيز صورة واحدة كمصغّرة يوتيوب 1280×720 مع بقاء بقية الصور بعرض 1080؟ اختر "هذه الصورة" وحدّد قالباً مستقلاً.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تظهر علامة نجمة (★) بجوار المصغّرة التي تحمل مقاساً مخصصاً مختلفاً عن إعدادات الدفعة.',
        callouts: [
          {
            id: 'customize-this',
            pointerLabel: 'هذه الصورة',
            explanation:
              'انقل الصورة المحددة من اتباع الدفعة إلى تخصيص مستقل حتى لا تتأثر بقية الصور.',
          },
          {
            id: 'preset-yt',
            pointerLabel: 'يوتيوب 1280×720',
            explanation:
              'قوالب جاهزة بضغطة واحدة: مربع إنستغرام، ستوري 9:16، مصغّرة يوتيوب 1280×720، غلاف فيسبوك، ويب 800، وصورة هوية 300×300.',
          },
          {
            id: 'scope-this',
            pointerLabel: 'نطاق التطبيق',
            explanation:
              'بدّل بين "كل الصور" و"هذه الصورة" مباشرةً من الشريط السفلي على الهاتف أو الكمبيوتر.',
          },
        ],
      },
    ],
  },
};
