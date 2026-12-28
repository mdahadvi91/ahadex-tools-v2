/**
 * Localized EN, BN, and AR editorial copy for the Image Compressor visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Compress Images',
    intro:
      'Use these three annotated screenshots from the real Image Compressor tool to load photos from your phone or laptop, balance output format and quality, and download smaller images right from your browser.',
    steps: [
      {
        stepNumber: 1,
        title: 'Drop or Pick Your Images',
        caption: 'Figure 1 — Batch dropzone for JPG, PNG, WebP, GIF, and AVIF files.',
        alt: 'Image Compressor upload screen pointing to the dashed file dropzone.',
        summary:
          'Start by placing one or more photos into the dashed upload box. Compression runs entirely inside your browser memory using native image encoders, so private documents and personal pictures are never sent to a remote server.',
        proTipLabel: 'Pro tip',
        proTip:
          'Compress an entire gallery in one batch to save time and keep consistent visual quality across every page or product listing.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Upload Images',
            explanation:
              'On a laptop or desktop, drag image files directly from File Explorer (Windows) or Finder (Mac) into this dashed box, or click it to browse your Downloads, Desktop, or Pictures folder. On a phone (Android or iPhone), tap the box to pick one or several shots from your Gallery, Photo Library, or Files app—you can also take a fresh photo with the camera if your browser offers it. JPG, PNG, WebP, GIF, and AVIF files are all accepted here.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Tune Format, Quality, and Compress',
        caption: 'Figure 2 — Pick WebP/JPG/PNG format, set quality, and launch compression.',
        alt: 'Image Compressor settings highlighting format dropdown, quality slider, and Compress button.',
        summary:
          'Before running compression, choose the right export format and quality level for your goal. The numbered controls let you pick between maximum compatibility, transparency support, and the smallest possible file size.',
        proTipLabel: 'Pro tip',
        proTip:
          'For blog hero photos and e-commerce thumbnails, WebP at 75–82% quality usually saves 40–70% with negligible visual change on both mobile and desktop screens.',
        callouts: [
          {
            id: 'output-format',
            pointerLabel: 'Output Format',
            explanation:
              'Open this dropdown to keep the original format or convert all queued images at once. Pick WebP for modern websites that need fast loading, JPG for email attachments, visa forms, or older portals that reject WebP, and PNG only when you need crisp UI text, logos, or transparent backgrounds (PNG files stay larger than JPG or WebP).',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'Quality Slider',
            explanation:
              'Drag left for smaller KB file sizes and right to keep finer hair, text, and shadow details. For everyday web photos and WhatsApp sharing, 75–82% is the sweet spot. If an online form asks for a strict limit such as under 100 KB, try 60–70% first and check the result before going lower so faces and text stay readable.',
          },
          {
            id: 'compress-btn',
            pointerLabel: 'Compress Images',
            explanation:
              'Click or tap this button once your format and quality are set. Each queued photo is re-encoded locally inside your browser tab (no upload wait time) and shows the exact before-and-after byte savings so you can confirm whether to download right away or adjust the slider and run it again.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Compressed Files',
        caption: 'Figure 3 — One-click download beside your compressed result.',
        alt: 'Image Compressor result screen highlighting the Download button.',
        summary:
          'Verify the reduced file size listed on each result row, then save the optimized copies straight to your device with zero watermarks or sign-in prompts.',
        proTipLabel: 'Pro tip',
        proTip:
          'Before publishing personal photos online, run them through Image Metadata Remover to strip GPS location coordinates and camera serial details.',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'Download Image',
            explanation:
              'Tap or click Download beside a finished row to save the smaller copy without overwriting your original file. On Windows or Mac, it lands in your browser Downloads folder (check the top-right download icon if you cannot find it). On Android and iPhone, open the Files app (or your browser Downloads list) and move or share the image directly to email, WhatsApp, or an application portal.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবি কমপ্রেস করবেন',
    intro:
      'আসল Image Compressor টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে ছবি আপলোড করুন, কোয়ালিটি ও ফরম্যাট ঠিক করুন এবং হালকা সাইজের ছবি ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ছবি ড্রপ বা নির্বাচন করুন',
        caption: 'চিত্র ১ — JPG, PNG, WebP ও AVIF একসাথে লোড করার ড্রপজোন।',
        alt: 'Image Compressor আপলোড স্ক্রিনে তীর দিয়ে দেখানো ইমেজ ড্রপজোন।',
        summary:
          'ড্যাশড আপলোড বক্সে এক বা একাধিক ছবি রেখে কাজ শুরু করুন। পুরো কমপ্রেশন প্রক্রিয়াটি আপনার ব্রাউজারের মেমোরিতেই সম্পন্ন হয়, তাই ব্যক্তিগত ছবি বা ডকুমেন্ট কখনো সার্ভারে পাঠানো হয় না।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'একসাথে অনেকগুলো ছবি ব্যাচে কমপ্রেস করলে সময় বাঁচে এবং ওয়েবসাইটের সব ছবির কোয়ালিটি সমান থাকে।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি আপলোড বক্স',
            explanation:
              'ল্যাপটপ বা ডেস্কটপে File Explorer (Windows) কিংবা Finder (Mac) থেকে ছবি টেনে এনে এই ড্যাশড বক্সে ছাড়ুন, অথবা বক্সে ক্লিক করে Pictures বা Downloads ফোল্ডার থেকে বেছে নিন। মোবাইল (Android বা iPhone) হলে এই বক্সে ট্যাপ করে গ্যালারি, Photo Library বা Files অ্যাপ থেকে এক বা একাধিক ছবি সিলেক্ট করুন। এখানে JPG, PNG, WebP, GIF ও AVIF ফরম্যাটের ছবি সাপোর্ট করে।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ফরম্যাট ও কোয়ালিটি সেট করে কমপ্রেস করুন',
        caption: 'চিত্র ২ — আউটপুট ফরম্যাট, কোয়ালিটি স্লাইডার ও Compress বাটন।',
        alt: 'Image Compressor সেটিংসে ফরম্যাট, কোয়ালিটি স্লাইডার ও Compress বাটন দেখানো হয়েছে।',
        summary:
          'কমপ্রেস চালু করার আগে আপনার কাজের ধরন অনুযায়ী সঠিক আউটপুট ফরম্যাট ও কোয়ালিটি ঠিক করে নিন। নিচের প্রতিটি মার্ক করা অপশন ছবির মান ও KB/MB সাইজ নিয়ন্ত্রণ করে।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ওয়েবসাইটের ছবির জন্য 75–82% কোয়ালিটিতে WebP ব্যবহার করলে চোখে তেমন পার্থক্য ছাড়াই ৪০–৭০% সাইজ কমে যায়।',
        callouts: [
          {
            id: 'output-format',
            pointerLabel: 'আউটপুট ফরম্যাট',
            explanation:
              'এই ড্রপডাউন থেকে ছবির আসল ফরম্যাট রাখতে পারেন অথবা নতুন ফরম্যাটে রূপান্তর করতে পারেন। দ্রুত লোড হওয়া ওয়েবসাইটের জন্য WebP সেরা; ইমেইল, চাকরির ফর্ম বা সরকারি পোর্টালে (যেখানে WebP নেয় না) JPG বেছে নিন; আর স্বচ্ছ ব্যাকগ্রাউন্ড বা শার্প লোগো/স্ক্রিনশটের জন্য PNG ব্যবহার করুন (PNG সাধারণত বড় সাইজের হয়)।',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'কোয়ালিটি স্লাইডার',
            explanation:
              'স্লাইডার বামে সরালে ফাইলের সাইজ দ্রুত কমে এবং ডানে নিলে ছবির সূক্ষ্ম ডিটেইল ও লেখা বেশি স্পষ্ট থাকে। সাধারণ ছবি বা ওয়েবসাইটের জন্য ৭৫–৮২% সবচেয়ে ভালো। কোনো অনলাইন ফর্ম যদি ১০০ KB-এর নিচে ছবি চায়, তবে প্রথমে ৬০–৭০% দিয়ে পরীক্ষা করুন এবং চেহারা বা লেখা পরিষ্কার আছে কিনা দেখে নিন।',
          },
          {
            id: 'compress-btn',
            pointerLabel: 'Compress বাটন',
            explanation:
              'ফরম্যাট ও কোয়ালিটি ঠিক করা হয়ে গেলে এই বাটনে ক্লিক বা ট্যাপ করুন। কোনো আপলোড অপেক্ষা ছাড়াই ব্রাউজার ট্যাবের ভেতরে প্রতিটি ছবি কমপ্রেস হয়ে যাবে এবং আগের ও পরের সঠিক ফাইল সাইজ (কত শতাংশ কমলো) স্ক্রিনে দেখাবে। পছন্দ না হলে স্লাইডার বদলে আবারও চেষ্টা করতে পারবেন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'কমপ্রেস করা ছবি ডাউনলোড করুন',
        caption: 'চিত্র ৩ — ফলাফলের পাশে সরাসরি ডাউনলোড বাটন।',
        alt: 'Image Compressor রেজাল্ট স্ক্রিনে ডাউনলোড বাটন দেখানো হয়েছে।',
        summary:
          'প্রতিটি ছবির নতুন সাইজ যাচাই করে Download বাটনে ক্লিক করুন এবং ওয়াটারমার্ক বা লগইন ছাড়াই সরাসরি ডিভাইসে সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'সোশ্যাল মিডিয়ায় ছবি দেওয়ার আগে GPS লোকেশন ও ক্যামেরার তথ্য মুছতে Image Metadata Remover ব্যবহার করুন।',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'ছবি ডাউনলোড',
            explanation:
              'কাজ শেষ হলে Download বাটনে ট্যাপ বা ক্লিক করুন—মূল ছবিটি অক্ষত রেখে নতুন হালকা কপিটি সেভ হবে। কম্পিউটারে ফাইলটি সাধারণত Downloads ফোল্ডারে জমা হয়। মোবাইলে (Android/iPhone) ফাইলটি Files অ্যাপ বা ব্রাউজারের Downloads তালিকা থেকে খুঁজে সরাসরি WhatsApp, ইমেইল বা অনলাইন ফর্মে আপলোড করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: ضغط الصور بجودة عالية',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لرفع صورك من الهاتف أو الكمبيوتر وضبط الصيغة ومستوى الجودة وتحميل النسخ الأصغر مباشرة من المتصفح.',
    steps: [
      {
        stepNumber: 1,
        title: 'اسحب الصور أو اخترها',
        caption: 'الشكل ١ — منطقة رفع صور JPG وPNG وWebP وAVIF دفعة واحدة.',
        alt: 'شاشة رفع ضغط الصور تشير إلى منطقة الإفلات.',
        summary:
          'ابدأ بإضافة صورة واحدة أو عدة صور إلى الإطار المتقطع. تتم عملية الضغط بالكامل داخل ذاكرة المتصفح، لذلك لا تُرسل صورك الخاصة أو مستنداتك إلى أي خادم.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اضغط عدة صور في دفعة واحدة لتوفير الوقت والحفاظ على تناسق الجودة في موقعك.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'رفع الصور',
            explanation:
              'على الكمبيوتر المحمول أو المكتبي، اسحب الصور مباشرة من مستكشف الملفات (Windows) أو Finder (Mac) وأفلتها هنا، أو انقر لتصفح مجلداتك. وعلى الهاتف (Android أو iPhone)، اضغط على المربع لاختيار صورة أو عدة صور من المعرض أو تطبيق الملفات. تدعم الأداة صيغ JPG وPNG وWebP وGIF وAVIF.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'اضبط الصيغة والجودة ثم اضغط',
        caption: 'الشكل ٢ — اختيار الصيغة وشريط الجودة وزر الضغط.',
        alt: 'إعدادات ضغط الصور تشير إلى الصيغة وشريط الجودة وزر الضغط.',
        summary:
          'قبل بدء الضغط، اختر صيغة الإخراج ومستوى الجودة الأنسب لهدفك باستخدام العناصر المرقمة أدناه للحصول على أفضل توازن بين الحجم والوضوح.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'صيغة WebP بجودة 75–82% ممتازة لتسريع مواقع الويب دون فرق بصري ملحوظ.',
        callouts: [
          {
            id: 'output-format',
            pointerLabel: 'صيغة الإخراج',
            explanation:
              'استخدم هذه القائمة للاحتفاظ بالصيغة الأصلية أو تحويل الصور دفعة واحدة. اختر WebP لمواقع الويب السريعة، وJPG للمرفقات البريدية ونماذج التقديم التي ترفض WebP، وPNG فقط للشعارات أو الصور ذات الخلفية الشفافة أو لقطات الشاشة الحادة (حيث يكون حجم PNG أكبر عادةً).',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'شريط الجودة',
            explanation:
              'اسحب لليسار للحصول على حجم ملف أصغر، ولليمين للاحتفاظ بتفاصيل أدق للوجوه والنصوص. القيمة بين 75–82% مثالية لمعظم صور الويب، وإذا كان النموذج يشترط أقل من 100 كيلوبايت فجرّب 60–70% أولًا ثم عاين الوضوح قبل تقليل الجودة أكثر.',
          },
          {
            id: 'compress-btn',
            pointerLabel: 'ضغط الصور',
            explanation:
              'انقر أو اضغط على هذا الزر بعد ضبط الإعدادات لتشغيل الضغط المحلي فورًا دون انتظار رفع الملفات. ستظهر النسبة الدقيقة لتوفير الحجم بجانب كل صورة، ويمكنك تعديل الشريط وإعادة الضغط إذا أردت حجمًا أصغر.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'حمّل الصور المضغوطة',
        caption: 'الشكل ٣ — زر التحميل المباشر بجوار كل نتيجة.',
        alt: 'شاشة نتائج ضغط الصور تشير إلى زر التحميل.',
        summary: 'تحقق من الحجم الجديد ثم اضغط على زر التحميل لحفظ صورتك مباشرة دون علامة مائية.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'لإزالة بيانات الموقع والكاميرا قبل النشر، استخدم أداة إزالة البيانات الوصفية.',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'تحميل الصورة',
            explanation:
              'اضغط على زر التحميل لحفظ النسخة المضغوطة دون استبدال الصورة الأصلية. على الكمبيوتر تجد الملف في مجلد التنزيلات (Downloads)، وعلى الهاتف افتح تطبيق الملفات أو قائمة تنزيلات المتصفح لإرساله عبر البريد الإلكتروني أو واتساب أو رفعه في النموذج المطلوب.',
          },
        ],
      },
    ],
  },
};
