/**
 * Localized EN, BN, and AR editorial copy for the Remove Background visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Remove Image Backgrounds',
    intro:
      'Follow these three annotated screenshots from the live AI Background Remover to select a photo from your phone or laptop, run automatic edge-aware cutout segmentation locally in your browser, and download a crisp transparent PNG.',
    steps: [
      {
        stepNumber: 1,
        title: 'Choose Your Photo',
        caption: 'Figure 1 — Local dropzone powered by on-device ONNX segmentation.',
        alt: 'Remove Background upload screen highlighting the dashed image dropzone.',
        summary:
          'Drag a portrait, product photo, or graphic onto the upload box or click to browse your device. The segmentation model runs locally in WebAssembly so your photos stay private.',
        proTipLabel: 'Pro tip',
        proTip:
          'Photos with clear lighting and good contrast between the subject and background produce the cleanest edges automatically.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Upload Photo',
            explanation:
              'On a laptop or desktop, drag a portrait, product shot, or logo file from your folder into this dashed frame, or click to browse your computer. On Android or iPhone, tap the box to pick a picture from Photos, Gallery, or Files. The first time you run the tool, the compact AI model downloads into your browser cache once so every photo afterward stays fast and completely private on your device.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Inspect the Transparent Cutout Preview',
        caption: 'Figure 2 — Live cutout result previewed cleanly before download.',
        alt: 'Remove Background preview area showing the processed subject cutout.',
        summary:
          'After local AI inference finishes, review the cutout carefully in the preview frame. You can inspect edges around hair, shoulders, glass, or product contours before saving.',
        proTipLabel: 'Pro tip',
        proTip:
          'Once cached by your browser, repeat cutouts run noticeably faster on the same device without re-downloading the model.',
        callouts: [
          {
            id: 'cutout-preview',
            pointerLabel: 'Cutout Preview',
            explanation:
              'Look closely at the subject edges—especially hair strands, collars, and small gaps around product handles—against the preview background. On a phone, feel free to pinch-zoom the result before saving. If a cluttered backdrop left faint shadows behind, try a slightly brighter photo taken against a plain wall or daylight window for a sharper automatic cutout.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Transparent PNG',
        caption: 'Figure 3 — One-click export for your clean transparent PNG cutout.',
        alt: 'Remove Background result screen highlighting the Download PNG button.',
        summary:
          'Happy with the cutout? Click Download to save a transparent PNG ready for online stores, thumbnails, presentations, or passport-style headshots.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keep PNG format when placing cutouts over colored slides or store banners; converting to JPG turns the transparent area solid white or black.',
        callouts: [
          {
            id: 'download-png-btn',
            pointerLabel: 'Download PNG',
            explanation:
              'Tap or click this button to save the watermark-free transparent PNG straight to your device. On Windows or Mac, look in your Downloads folder and drag it directly into Canva, PowerPoint, Photoshop, or your CV builder. On Android and iPhone, check the Files app or browser Downloads list—do not send it through apps that flatten PNG transparency if you plan to reuse it as a sticker or overlay.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির ব্যাকগ্রাউন্ড সরাবেন',
    intro:
      'আসল AI Background Remover-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে ছবি আপলোড করুন, প্রিভিউ যাচাই করুন এবং ট্রান্সপারেন্ট PNG ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ছবি নির্বাচন করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই অন-ডিভাইস AI মডেল চালানোর ড্রপজোন।',
        alt: 'Remove Background আপলোড স্ক্রিনে তীর দিয়ে দেখানো ড্রপজোন।',
        summary:
          'পোর্ট্রেট বা প্রোডাক্ট ছবিটি ড্রপজোনে ছাড়ুন অথবা ক্লিক করে সিলেক্ট করুন। ONNX মডেল আপনার ডিভাইসেই রান হয় বলে কোনো ছবি সার্ভারে যায় না।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'মূল বিষয়বস্তু ও ব্যাকগ্রাউন্ডের মধ্যে ভালো আলো ও কনট্রাস্ট থাকলে কাটআউট আরও নিখুঁত হয়।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি আপলোড করুন',
            explanation:
              'ল্যাপটপ বা ডেস্কটপে যেকোনো ফোল্ডার থেকে ছবি টেনে এনে এই বক্সে ছাড়ুন অথবা ক্লিক করে সিলেক্ট করুন। Android বা iPhone-এ বক্সটিতে ট্যাপ করে গ্যালারি, Photos বা Files অ্যাপ থেকে ছবি বেছে নিন। প্রথমবার ব্যবহারের সময় ছোট AI মডেলটি ব্রাউজারে একবার ক্যাশ হয়ে যায়, এরপর প্রতিটি ছবি সম্পূর্ণ ব্যক্তিগতভাবে আপনার ডিভাইসেই দ্রুত প্রসেস হয়।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'কাটআউট প্রিভিউ যাচাই করুন',
        caption: 'চিত্র ২ — ডাউনলোডের আগে ট্রান্সপারেন্ট প্রিভিউ দেখার জায়গা।',
        alt: 'Remove Background প্রিভিউ প্যানেলে কাটআউট ফলাফল চিহ্নিত করা হয়েছে।',
        summary:
          'প্রসেস শেষ হলে প্রিভিউ ফ্রেমে চুল, পোশাক বা প্রোডাক্টের ধারগুলো ঠিকমতো কেটেছে কিনা যাচাই করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'প্রথমবার মডেল একবার লোড হলে পরেরবার থেকে অনেক দ্রুত কাজ করে।',
        callouts: [
          {
            id: 'cutout-preview',
            pointerLabel: 'কাটআউট প্রিভিউ',
            explanation:
              'সেভ করার আগে চুলের ধার, কাঁধের বর্ডার এবং প্রোডাক্টের চারপাশ ভালো করে দেখে নিন। মোবাইলে প্রয়োজনে স্ক্রিন জুম করে ধারগুলো পরীক্ষা করুন। খুব জটিল ব্যাকগ্রাউন্ডে যদি সামান্য ছায়া থেকে যায়, তবে একরঙা দেয়াল বা ভালো আলোতে তোলা ছবি ব্যবহার করলে আরও পরিষ্কার ফলাফল পাওয়া যায়।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ট্রান্সপারেন্ট PNG ডাউনলোড করুন',
        caption: 'চিত্র ৩ — এক ক্লিকেই ওয়াটারমার্কবিহীন PNG ডাউনলোড বাটন।',
        alt: 'Remove Background রেজাল্ট স্ক্রিনে ডাউনলোড বাটন দেখানো হয়েছে।',
        summary: 'ফলাফল পছন্দ হলে Download বাটনে ক্লিক করে হাই-রেজোলিউশন ট্রান্সপারেন্ট PNG সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ট্রান্সপারেন্ট ব্যাকগ্রাউন্ড ধরে রাখতে ছবিটি PNG হিসেবেই ব্যবহার করুন; JPG করলে সাদা ব্যাকগ্রাউন্ড চলে আসবে।',
        callouts: [
          {
            id: 'download-png-btn',
            pointerLabel: 'PNG ডাউনলোড',
            explanation:
              'ডাউনলোড বাটনে ট্যাপ বা ক্লিক করলেই ওয়াটারমার্কবিহীন PNG ফাইলটি সরাসরি ডিভাইসে সেভ হবে। কম্পিউটারে Downloads ফোল্ডার থেকে এটি সরাসরি Canva, PowerPoint, ই-কমার্স স্টোর বা CV-তে বসাতে পারবেন। মোবাইলে Files অ্যাপ বা Downloads তালিকা থেকে ফাইলটি নিন—WhatsApp-এর সাধারণ ছবি হিসেবে পাঠালে অনেক সময় স্বচ্ছতা নষ্ট হয়ে যায়, তাই ডকুমেন্ট হিসেবে পাঠান।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: إزالة خلفية الصور',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لاختيار صورتك من الهاتف أو الكمبيوتر وتشغيل القص التلقائي محليًا في المتصفح وتحميل صورة PNG شفافة.',
    steps: [
      {
        stepNumber: 1,
        title: 'اختر صورتك',
        caption: 'الشكل ١ — منطقة رفع الصور للمعالجة المحلية بنموذج ONNX.',
        alt: 'شاشة رفع إزالة الخلفية تشير إلى منطقة الإفلات.',
        summary:
          'اسحب صورة شخصية أو منتجًا إلى الإطار أو انقر لاختيارها من جهازك. يعمل النموذج محليًا بالكامل للحفاظ على خصوصيتك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'الإضاءة الجيدة والتباين الواضح بين العنصر والخلفية يمنحانك حواف قص أكثر دقة.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'رفع الصورة',
            explanation:
              'على الكمبيوتر اسحب الصورة الشخصية أو صورة المنتج مباشرة من مجلداتك إلى الإطار أو انقر للاختيار. وعلى الهاتف (Android أو iPhone)، اضغط على المربع لاختيار صورة من المعرض أو تطبيق الملفات. في المرة الأولى يُحفظ نموذج الذكاء الاصطناعي مؤقتًا داخل متصفحك لتصبح العمليات التالية سريعة وخاصة تمامًا.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'عاين نتيجة القص الشفاف',
        caption: 'الشكل ٢ — معاينة العنصر بعد عزل الخلفية قبل الحفظ.',
        alt: 'منطقة معاينة إزالة الخلفية مع تحديد الصورة المقصوصة.',
        summary:
          'بعد اكتمال المعالجة، راجع حواف القص حول الشعر والملابس أو المنتج داخل إطار المعاينة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يُحفظ النموذج مؤقتًا بعد المرة الأولى لتصبح العمليات التالية أسرع بكثير.',
        callouts: [
          {
            id: 'cutout-preview',
            pointerLabel: 'معاينة القص',
            explanation:
              'افحص تفاصيل الحواف جيدًا حول الشعر والملابس والزوايا الصغيرة قبل التحميل. وعلى الهاتف يمكنك تكبير المعاينة للتأكد من نظافة العزل. إذا بقيت ظلال خفيفة بسبب خلفية مزدحمة، جرّب صورة ملتقطة بإضاءة أوضح أمام جدار هادئ للحصول على قص أنظف.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'حمّل صورة PNG شفافة',
        caption: 'الشكل ٣ — زر تحميل ملف PNG بدون خلفية.',
        alt: 'شاشة نتائج إزالة الخلفية تشير إلى زر التحميل.',
        summary: 'انقر على زر التحميل لحفظ صورتك بدقة عالية وخلفية شفافة دون علامة مائية.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'احتفظ بصيغة PNG للحفاظ على الشفافية؛ لأن تحويلها إلى JPG يحوّل الخلفية إلى لون مصمت.',
        callouts: [
          {
            id: 'download-png-btn',
            pointerLabel: 'تحميل PNG',
            explanation:
              'اضغط لحفظ صورة PNG الشفافة الخالية من العلامة المائية مباشرة على جهازك. على الكمبيوتر تجدها في مجلد التنزيلات ويمكنك إضافتها فورًا إلى العروض التقديمية أو المتاجر الإلكترونية أو السيرة الذاتية. وعلى الهاتف استخدم تطبيق الملفات وشاركها كمستند إذا أردت الحفاظ على الشفافية.',
          },
        ],
      },
    ],
  },
};
