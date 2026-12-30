/**
 * Localized EN, BN, and AR editorial copy for the 6-step Batch Image Compressor
 * Fullscreen Studio visual guide — based on real screenshots of every control.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Step-by-Step Visual Guide: How to Compress Multiple Photos & Save ZIP',
    intro:
      'Follow these six annotated screenshots captured directly from the live AHADEX Compress Studio to load multiple photos at once, tune format, quality, and max dimensions, compare Original vs Compressed pixels side by side, customize individual images inside a batch, and download everything as one ZIP file.',
    steps: [
      {
        stepNumber: 1,
        title: 'Load One or Many Photos Privately',
        caption:
          'Figure 1 — Drag an entire folder of photos into the local studio, or test with the 3-photo demo batch.',
        alt: 'AHADEX Compress Studio upload card highlighting the multi-photo dropzone and Try Sample Batch button.',
        summary:
          'Drop JPG, PNG, WebP, GIF, or AVIF images directly into the dark studio frame. Every image is decoded and compressed inside your browser tab via a local Web Worker—nothing is uploaded to a server.',
        proTipLabel: 'Pro tip',
        proTip:
          'No photos handy? Click Try Sample Batch (3) to test live quality previews, split comparison, and ZIP packaging on three locally generated sample images.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Multi-Photo Drop',
            explanation:
              'On desktop, select ten or more photos from File Explorer or Finder and drag them all together into this box, or click once to browse. On mobile, tap here to pick multiple images from your Photo Library or Files app in one go.',
          },
          {
            id: 'sample-batch-btn',
            pointerLabel: 'Try Demo Batch',
            explanation:
              'Loads three realistic local samples—a landscape camera JPEG, a studio product PNG, and a UI analytics screenshot—straight into the Fullscreen Studio so you can explore every control safely.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Navigate the Fullscreen Studio & Filmstrip',
        caption:
          'Figure 2 — Switch between photos effortlessly using the bottom filmstrip while keeping the preview large.',
        alt: 'Fullscreen Compress Studio showing the Close button, + Add filmstrip control, and minimized Queue badge.',
        summary:
          'As soon as photos load, the workspace expands to full screen. The active photo fills the center stage with live preview compression, while every photo in your batch sits in the scrollable filmstrip just above the settings dock.',
        proTipLabel: 'Pro tip',
        proTip:
          'Pinch with two fingers on mobile (or hold Ctrl + scroll on desktop) to zoom up to 400% and verify text and hair edges stay crisp after compression.',
        callouts: [
          {
            id: 'fullscreen-close',
            pointerLabel: 'Close (×)',
            explanation:
              'Click × whenever you want to return to the normal page and read the guide below. All loaded images, custom overrides, and compressed results stay intact—click Open Fullscreen Studio anytime to jump back in.',
          },
          {
            id: 'add-filmstrip',
            pointerLabel: '+ Add Photos',
            explanation:
              'Need to add more files mid-session? Tap + Add at the start of the filmstrip to append extra images into the current batch without resetting your existing queue.',
          },
          {
            id: 'queue-badge',
            pointerLabel: 'Queue Badge',
            explanation:
              'By default, your full batch list stays minimized inside this compact glass corner badge showing your total photo count and live overall percentage saved. Tap it anytime to expand the panel.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Set Format, Quality & Download ZIP',
        caption:
          'Figure 3 — Real-time byte savings update on every filmstrip thumbnail before downloading one clean ZIP.',
        alt: 'Fullscreen Compress Studio after batch compression showing format presets, quality slider, and Download ZIP button.',
        summary:
          'Pick WebP, JPG, or PNG, choose a one-tap preset (Smaller, Balanced, or High Quality), and dial the live Quality slider. Click Compress All (N) once—when every photo is ready, the top button switches seamlessly to Download ZIP.',
        proTipLabel: 'Pro tip',
        proTip:
          'For modern websites, WebP at 75% quality routinely cuts camera photos and product PNGs by 60–90% while preserving smooth gradients and crisp text.',
        callouts: [
          {
            id: 'format-presets',
            pointerLabel: 'Format & Presets',
            explanation:
              'Use the segmented bar to switch all photos between WebP (smallest modern web format), JPG (universal for email and government portals), or PNG (lossless transparency and UI graphics).',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'Quality Slider',
            explanation:
              'Slide left for smaller KB file sizes or right for finer photographic detail. The active photo previews every adjustment live inside the center viewport so you never have to guess.',
          },
          {
            id: 'zip-download',
            pointerLabel: 'Download ZIP',
            explanation:
              'Once all queued photos finish compressing, click Download ZIP to bundle every optimized image into a single archive with duplicate filenames safely renamed.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'Inspect Original vs Compressed Pixels',
        caption:
          'Figure 4 — Drag the center split handle to verify visual quality before saving any file.',
        alt: 'Live Before and After comparison slider splitting Original and Compressed images down the middle.',
        summary:
          'Never download blindly. Tap Compare in the top bar to place the raw Original image on the left and your live Compressed output on the right with exact KB labels at each corner.',
        proTipLabel: 'Pro tip',
        proTip:
          'Slide the divider directly over faces, sharp typography, or sunset sky gradients to catch banding or ringing artifacts immediately.',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'Compare Toggle',
            explanation:
              'Click Compare (turns to Exit Compare when active) anytime an active photo has finished its live preview compression. Tap again to return to single-image zoom inspection.',
          },
          {
            id: 'compare-handle',
            pointerLabel: 'Split Handle',
            explanation:
              'Drag the <> handle horizontally across the photo using mouse or touch to inspect raw vs re-encoded pixels smoothly at the exact same scale.',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'Manage the Full Queue Inside the Floating Panel',
        caption:
          'Figure 5 — Download single files, remove unwanted photos, check total byte savings, or minimize back to a badge.',
        alt: 'Expanded floating Queue panel listing 3 compressed images with individual download icons, remove buttons, and Download ZIP.',
        summary:
          'When working with 5, 10, or 30 photos, open the floating Queue panel to review every file vertically with exact before-to-after sizes, save individual images, delete extras, or clear the whole batch.',
        proTipLabel: 'Pro tip',
        proTip:
          'The — button in the top-right corner of the panel collapses it right back into the compact Queue badge so the photo stage stays uncluttered.',
        callouts: [
          {
            id: 'queue-panel',
            pointerLabel: 'Floating Queue',
            explanation:
              'Shows your cumulative savings (for example 990 KB → 57 KB), thumbnail previews, per-file download buttons, quick × remove icons, and a one-click Download ZIP button.',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'Customize One Photo Without Changing the Rest',
        caption:
          'Figure 6 — Keep screenshots as lossless PNG while compressing camera photos as compact WebP in the same batch.',
        alt: 'Floating panel on the This Photo tab showing Customize Only This Photo set to PNG 100% and bottom scope toggle.',
        summary:
          'Mixed batches often need different rules. Switch the bottom scope toggle to This Photo (or open the This Photo tab inside the floating panel) to assign an independent format, quality, or max width to just that image.',
        proTipLabel: 'Pro tip',
        proTip:
          'If switching a photo to PNG increases its file size (shown in amber like +304%), switch back to WebP or JPG for smaller sharing sizes—and use PNG strictly when lossless transparency is required.',
        callouts: [
          {
            id: 'per-photo-tab',
            pointerLabel: 'This Photo Tab',
            explanation:
              'Switch easily between Follow Batch Settings and Customize Only This Photo to control one file independently while the rest of your queue keeps using global settings.',
          },
          {
            id: 'scope-toggle',
            pointerLabel: 'Scope Switch',
            explanation:
              'Whenever two or more photos are loaded, this toggle sits right in the bottom dock so you always know whether slider changes apply to All Photos or only This Photo.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: কীভাবে একসাথে অনেক ছবির সাইজ কমাবেন',
    intro:
      'আসল AHADEX Compress Studio থেকে নেওয়া এই ছয়টি চিহ্নিত স্ক্রিনশট দেখে জানুন কীভাবে একসাথে অনেকগুলো ছবি লোড করবেন, ফরম্যাট ও কোয়ালিটি ঠিক করবেন, Original ও Compressed তুলনা করবেন, ব্যাচের নির্দিষ্ট একটি ছবির আলাদা সেটিংস দেবেন এবং সব ছবি একসাথে ZIP হিসেবে ডাউনলোড করবেন।',
    steps: [
      {
        stepNumber: 1,
        title: 'একটি বা একসাথে অনেক ছবি নিরাপদে লোড করুন',
        caption: 'চিত্র ১ — একসাথে অনেকগুলো ছবি ড্র্যাগ করুন অথবা ৩টি নমুনা ছবি দিয়ে ব্যাচ টেস্ট করুন।',
        alt: 'AHADEX Compress Studio আপলোড কার্ডে মাল্টি-ফটো ড্রপজোন ও Try Sample Batch বাটন দেখানো হয়েছে।',
        summary:
          'JPG, PNG, WebP, GIF বা AVIF ছবি সরাসরি এই ডার্ক স্টুডিও বক্সে ছাড়ুন। সব ছবিই আপনার ব্রাউজারের ভেতরে Web Worker দিয়ে কমপ্রেস হয়—কোনো ছবিই সার্ভারে আপলোড হয় না।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'হাতে ছবি না থাকলে Try Sample Batch (3) বাটনে চাপ দিয়ে ৩টি নমুনা ছবিতে সব ফিচার সরাসরি পরীক্ষা করে নিন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'মাল্টি-ফটো আপলোড',
            explanation:
              'কম্পিউটারে একসাথে ১০–২০টি ছবি সিলেক্ট করে এখানে টেনে ছাড়ুন অথবা ক্লিক করে ফোল্ডার থেকে বেছে নিন। মোবাইলে ট্যাপ করে গ্যালারি বা Files অ্যাপ থেকে একসাথে একাধিক ছবি সিলেক্ট করা যাবে।',
          },
          {
            id: 'sample-batch-btn',
            pointerLabel: 'নমুনা ব্যাচ (৩)',
            explanation:
              'তিনটি আলাদা ধরনের নমুনা ছবি (ক্যামেরা JPEG, প্রোডাক্ট PNG ও UI স্ক্রিনশট) লোড করে সরাসরি ফুলস্ক্রিন স্টুডিওতে প্র্যাকটিস করার সুবিধা দেয়।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ফুলস্ক্রিন স্টুডিও ও নিচের ফিল্মস্ট্রিপ ব্যবহার',
        caption: 'চিত্র ২ — বড় প্রিভিউ রেখেই নিচের থাম্বনেইল স্ট্রিপ থেকে যেকোনো ছবিতে যান।',
        alt: 'ফুলস্ক্রিন Compress Studio-তে Close বাটন, + Add বাটন ও মিনিমাইজড Queue ব্যাজ দেখানো হয়েছে।',
        summary:
          'ছবি লোড হলেই পুরো স্ক্রিনজুড়ে স্টুডিও খুলে যাবে। মাঝখানে সিলেক্ট করা ছবির লাইভ প্রিভিউ এবং নিচের ফিল্মস্ট্রিপে বাকি সব ছবির থাম্বনেইল সাজানো থাকবে।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'মোবাইলে দুই আঙুলে জুম করে (বা ডেস্কটপে Ctrl + স্ক্রল) ৪০০% পর্যন্ত বড় করে লেখা বা সূক্ষ্ম ডিটেইল যাচাই করুন।',
        callouts: [
          {
            id: 'fullscreen-close',
            pointerLabel: 'বন্ধ করুন (×)',
            explanation:
              'গাইড পড়তে বা পেজে ফিরতে চাইলে × বাটনে চাপুন। আপনার সব ছবি ও সেটিংস অক্ষত থাকবে; Open Fullscreen Studio-তে ক্লিক করলেই আবার ফিরে যাবেন।',
          },
          {
            id: 'add-filmstrip',
            pointerLabel: '+ Add ছবি',
            explanation:
              'কাজের মাঝখানে আরও ছবি যোগ করতে চাইলে ফিল্মস্ট্রিপের বামের + Add বাটনে ট্যাপ করুন—আগের তালিকা ঠিক রেখেই নতুন ছবি যুক্ত হবে।',
          },
          {
            id: 'queue-badge',
            pointerLabel: 'কিউ ব্যাজ',
            explanation:
              'ছবি পরিষ্কার দেখানোর জন্য সম্পূর্ণ তালিকাটি কোণার ছোট গ্লাস ব্যাজে মিনিমাইজ করা থাকে, যেখানে মোট ছবি সংখ্যা ও কত শতাংশ সাইজ কমেছে তা দেখা যায়।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ফরম্যাট, কোয়ালিটি সেট করে ZIP ডাউনলোড করুন',
        caption: 'চিত্র ৩ — প্রতিটি থাম্বনেইলে আসল KB/MB সেভিংস দেখে এক ক্লিকেই সব ছবি ZIP করুন।',
        alt: 'ব্যাচ কমপ্রেশন শেষে ফরম্যাট, কোয়ালিটি স্লাইডার ও Download ZIP বাটন দেখানো হয়েছে।',
        summary:
          'WebP, JPG বা PNG নির্বাচন করুন, প্রিসেট (Smaller, Balanced বা High Quality) বেছে নিন এবং Quality স্লাইডার ঘোরান। Compress All (N) চাপলে সব ছবি শেষ হওয়ার পর উপরের বাটনটি Download ZIP হয়ে যাবে।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ওয়েবসাইটের দ্রুত লোডের জন্য ৭৫% কোয়ালিটিতে WebP ব্যবহার করলে চোখে তেমন পার্থক্য ছাড়াই ৬০–৯০% সাইজ কমে।',
        callouts: [
          {
            id: 'format-presets',
            pointerLabel: 'ফরম্যাট ও প্রিসেট',
            explanation:
              'দ্রুত ওয়েব ব্যবহারের জন্য WebP, ইমেইল ও সরকারি ফর্মের জন্য JPG, এবং ট্রান্সপারেন্ট লোগো বা শার্প স্ক্রিনশটের জন্য PNG বেছে নিন।',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'কোয়ালিটি স্লাইডার',
            explanation:
              'বামে সরালে ফাইলের সাইজ ছোট হয় এবং ডানে নিলে ডিটেইল বেশি থাকে। পরিবর্তন করার সাথে সাথেই মাঝের ছবিতে লাইভ প্রিভিউ আপডেট হয়।',
          },
          {
            id: 'zip-download',
            pointerLabel: 'ZIP ডাউনলোড',
            explanation:
              'সব ছবি প্রস্তুত হয়ে গেলে Download ZIP বাটনে ক্লিক করে এক ফোল্ডারেই সব ছবি একসাথে নামিয়ে নিন।',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'মূল ছবি ও কমপ্রেসড ছবি পাশাপাশি তুলনা করুন',
        caption: 'চিত্র ৪ — মাঝের স্লাইডার ডানে-বামে টেনে ডাউনলোডের আগেই মানের পার্থক্য দেখে নিন।',
        alt: 'Original ও Compressed ছবির মধ্যে লাইভ স্প্লিট তুলনা স্লাইডার দেখানো হয়েছে।',
        summary:
          'উপরের Compare বাটনে ট্যাপ করলে বামে মূল ছবি ও ডানে কমপ্রেসড ছবি একই সাথে দেখা যাবে, দুই কোণায় সঠিক KB সাইজসহ।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'স্লাইডারটি সরাসরি মুখ, লেখা বা আকাশের রঙের ওপর নিয়ে মান যাচাই করুন।',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'Compare বাটন',
            explanation:
              'যেকোনো ছবির প্রিভিউ তৈরি হয়ে গেলে Compare বাটনে ক্লিক করে তুলনা চালু বা বন্ধ (Exit Compare) করতে পারবেন।',
          },
          {
            id: 'compare-handle',
            pointerLabel: 'স্প্লিট হ্যান্ডেল',
            explanation:
              'মাঝের <> হ্যান্ডেল আঙুল বা মাউস দিয়ে সরিয়ে পিক্সেল-বাই-পিক্সেল স্বচ্ছতা যাচাই করুন।',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'ভাসমান Queue প্যানেল থেকে পুরো তালিকা নিয়ন্ত্রণ',
        caption: 'চিত্র ৫ — যেকোনো একটি ছবি আলাদাভাবে ডাউনলোড করুন, বাদ দিন অথবা একসাথে ZIP নিন।',
        alt: 'খোলা ভাসমান Queue প্যানেলে ৩টি ছবির আগের-পরের সাইজ ও ডাউনলোড আইকন দেখানো হয়েছে।',
        summary:
          'অনেকগুলো ছবির তালিকা এক নজরে দেখতে কোণার Queue ব্যাজে ট্যাপ করুন। এখানে প্রতিটি ছবির আগে ও পরের সাইজ, আলাদা ডাউনলোড, রিমুভ এবং মোট সেভিংস দেখা যাবে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'প্যানেলের উপরের — বাটনে চাপ দিলে আবার কোণার ছোট ব্যাজে মিনিমাইজ হয়ে যাবে।',
        callouts: [
          {
            id: 'queue-panel',
            pointerLabel: 'ভাসমান তালিকা',
            explanation:
              'মোট ফাইল সাইজ কত কমেছে (যেমন 990 KB → 57 KB) তা দেখায় এবং প্রতিটি ফাইলের জন্য আলাদা ডাউনলোড ও রিমুভ বাটন রাখে।',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'ব্যাচের নির্দিষ্ট একটি ছবির আলাদা সেটিংস দিন',
        caption: 'চিত্র ৬ — বাকি ছবি WebP রেখেই শুধু একটি স্ক্রিনশট PNG ফরম্যাটে আলাদা রাখুন।',
        alt: 'This Photo ট্যাবে Customize Only This Photo চালু করে PNG সেটিংস দেখানো হয়েছে।',
        summary:
          'একই ব্যাচে সব ছবির চাহিদা একরকম নাও হতে পারে। নিচের All Photos / This Photo সুইচ (বা ভাসমান প্যানেলের This Photo ট্যাব) দিয়ে শুধু নির্বাচিত ছবির ফরম্যাট বা কোয়ালিটি আলাদা করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ক্যামেরার JPG ছবিকে PNG বানালে সাইজ বেড়ে যেতে পারে (যেমন +304%)—তাই ছোট সাইজের জন্য WebP/JPG বেছে নিন।',
        callouts: [
          {
            id: 'per-photo-tab',
            pointerLabel: 'This Photo ট্যাব',
            explanation:
              'Follow Batch Settings অথবা Customize Only This Photo বাটনে ট্যাপ করে একটি ছবির সেটিংস স্বাধীনভাবে বদলান।',
          },
          {
            id: 'scope-toggle',
            pointerLabel: 'স্কোপ সুইচ',
            explanation:
              'একাধিক ছবি থাকলে নিচের ডকে এই সুইচ দেখা যায়, যাতে আপনি সহজেই বুঝতে পারেন পরিবর্তনটি সব ছবিতে নাকি শুধু এই ছবিতে প্রয়োগ হচ্ছে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: طريقة ضغط وتصغير حجم عدة صور وتنزيلها ZIP',
    intro:
      'اتبع لقطات الشاشة الست المأخوذة مباشرة من استوديو AHADEX Compress لتحميل عدة صور معًا، وضبط الصيغة والجودة، والمقارنة بين الأصلية والمضغوطة، وتخصيص إعدادات صورة محددة داخل الدفعة، وتنزيل الجميع في ملف ZIP واحد.',
    steps: [
      {
        stepNumber: 1,
        title: 'أضف صورة واحدة أو عدة صور بخصوصية',
        caption: 'الشكل ١ — اسحب مجموعة كاملة من الصور أو اختبر الاستوديو بثلاث صور تجريبية.',
        alt: 'بطاقة رفع ضغط الصور توضح منطقة الإفلات وزر Try Sample Batch.',
        summary:
          'أفلت صور JPG أو PNG أو WebP أو GIF أو AVIF مباشرة هنا. تتم المعالجة بالكامل داخل متصفحك عبر Web Worker دون رفع ملفاتك إلى أي خادم.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اضغط Try Sample Batch (3) لتجربة المعاينة الحية والمقارنة وملف ZIP فورًا.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'رفع متعدد',
            explanation:
              'على الكمبيوتر اسحب عدة صور معًا إلى الإطار، وعلى الهاتف اضغط لاختيار مجموعة صور من المعرض أو تطبيق الملفات دفعة واحدة.',
          },
          {
            id: 'sample-batch-btn',
            pointerLabel: 'دفعة تجريبية',
            explanation:
              'يحمّل 3 صور محلية متنوعة (صورة كاميرا JPEG ومنتج PNG ولقطة شاشة) داخل استوديو ملء الشاشة لتجربة جميع الأدوات بسهولة.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'التنقل داخل الاستوديو وشريط الصور المصغّرة',
        caption: 'الشكل ٢ — تنقل بين الصور بسرعة من الشريط السفلي مع بقاء المعاينة كبيرة.',
        alt: 'استوديو الضغط بملء الشاشة يوضح زر الإغلاق وزر + Add وشارة القائمة المصغّرة.',
        summary:
          'تُفتح الصور فورًا في وضع ملء الشاشة مع معاينة حية للضغط في المنتصف وشريط أفقي بالأسفل لعرض كل الصور.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'قرّب بإصبعين على الهاتف أو Ctrl + عجلة الماوس للتأكد من وضوح النصوص والتفاصيل.',
        callouts: [
          {
            id: 'fullscreen-close',
            pointerLabel: 'إغلاق (×)',
            explanation:
              'يتيح زر × العودة إلى الصفحة العادية مع بقاء كل الصور والنتائج محفوظة للرجوع إليها لاحقًا.',
          },
          {
            id: 'add-filmstrip',
            pointerLabel: 'إضافة صور',
            explanation:
              'اضغط + Add لإضافة صور جديدة إلى الدفعة الحالية دون فقدان قائمة الصور الموجودة.',
          },
          {
            id: 'queue-badge',
            pointerLabel: 'شارة القائمة',
            explanation:
              'تبقى القائمة كاملة مصغّرة كشارة زجاجية تعرض عدد الصور ونسبة التوفير الإجمالية؛ اضغطها لفتح اللوحة.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ضبط الصيغة والجودة وتنزيل ZIP',
        caption: 'الشكل ٣ — تظهر نسب التوفير الفعلية على كل صورة قبل التنزيل في ملف ZIP واحد.',
        alt: 'استوديو الضغط بعد المعالجة الجماعية مع تحديد الصيغة والجودة وزر Download ZIP.',
        summary:
          'اختر WebP أو JPG أو PNG وحدد الإعداد الجاهز وجودة الضغط. بعد اكتمال الضغط يتحول الزر العلوي مباشرة إلى Download ZIP.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'صيغة WebP بجودة 75% توفر غالبًا بين 60% و90% من حجم الصور لمواقع الويب.',
        callouts: [
          {
            id: 'format-presets',
            pointerLabel: 'الصيغة والإعداد',
            explanation:
              'اختر WebP للويب السريع أو JPG للبريد ونماذج التقديم أو PNG للشفافية والرسوميات الحادة.',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'شريط الجودة',
            explanation:
              'اسحب لليسار لحجم أصغر ولليمين لتفاصيل أدق مع تحديث المعاينة الحية للصورة النشطة فورًا.',
          },
          {
            id: 'zip-download',
            pointerLabel: 'تحميل ZIP',
            explanation:
              'يجمع جميع الصور المضغوطة داخل ملف ZIP واحد مع إعادة تسمية الملفات المتشابهة تلقائيًا.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'مقارنة الصورة الأصلية والمضغوطة جنبًا إلى جنب',
        caption: 'الشكل ٤ — اسحب الفاصل الأوسط للتحقق من الجودة قبل حفظ أي ملف.',
        alt: 'مقارنة حية بين الصورة الأصلية والمضغوطة عبر شريط سحب منزلق.',
        summary:
          'اضغط Compare في الشريط العلوي لعرض النسخة الأصلية يسارًا والمضغوطة يمينًا مع عرض الحجم الدقيق في الزوايا.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'حرّك الفاصل فوق النصوص والوجوه والتدرجات اللونية لاكتشاف أي فقدان في الوضوح.',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'زر المقارنة',
            explanation: 'بدّل بين وضع المقارنة والعرض العادي في أي وقت بنقرة واحدة.',
          },
          {
            id: 'compare-handle',
            pointerLabel: 'مقبض الفصل',
            explanation: 'اسحب المقبض <> يمينًا ويسارًا بالماوس أو اللمس لفحص البكسلات بدقة.',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'إدارة القائمة الكاملة من اللوحة العائمة',
        caption: 'الشكل ٥ — حمّل كل صورة منفردة أو احذف غير المطلوب أو نزّل الجميع كـ ZIP.',
        alt: 'لوحة Queue العائمة تعرض 3 صور مضغوطة مع أزرار التنزيل والحذف.',
        summary:
          'افتح لوحة Queue لمراجعة جميع الصور بشكل رأسي مع الحجم قبل وبعد، وأزرار تنزيل وحذف سريعة لكل ملف.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اضغط زر — لإعادة تصغير اللوحة إلى الشارة الزجاجية في الزاوية.',
        callouts: [
          {
            id: 'queue-panel',
            pointerLabel: 'القائمة العائمة',
            explanation: 'تعرض التوفير الإجمالي وقائمة الملفات وأزرار التنزيل الفردي وملف ZIP.',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'تخصيص صورة واحدة دون تغيير باقي الدفعة',
        caption: 'الشكل ٦ — احتفظ بلقطة شاشة بصيغة PNG بينما تُضغط الصور الأخرى بصيغة WebP.',
        alt: 'تبويب This Photo مع تفعيل التخصيص المستقل لصيغة PNG وشريط النطاق السفلي.',
        summary:
          'اختر This Photo من الشريط السفلي أو اللوحة العائمة لمنح صورة واحدة صيغة وجودة وحجمًا مستقلًا عن بقية القائمة.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'تحويل صور الكاميرا إلى PNG قد يزيد حجمها (كما يظهر باللون الكهرماني مثل +304%)؛ استخدم WebP أو JPG للصور الفوتوغرافية.',
        callouts: [
          {
            id: 'per-photo-tab',
            pointerLabel: 'تبويب هذه الصورة',
            explanation: 'بدّل بين اتّباع إعدادات الدفعة وتخصيص الصورة الحالية وحدها بكل مرونة.',
          },
          {
            id: 'scope-toggle',
            pointerLabel: 'مفتاح النطاق',
            explanation:
              'يوضح بوضوح ما إذا كانت تعديلات الشريط تنطبق على جميع الصور أو على الصورة الحالية فقط.',
          },
        ],
      },
    ],
  },
};
