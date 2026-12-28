/**
 * Localized EN, BN, and AR editorial copy for the QR Code Generator visual step-by-step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Create a QR Code or Photo Badge',
    intro:
      'Follow these four real screenshots from the step-by-step QR Code Generator wizard to optionally add a photo from your phone or laptop, pick one of 12 payloads, customize position and colors, and download cleanly on the final step.',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1 — Select a Photo (Optional) or Skip',
        caption: 'Figure 1 — Clean first screen with optional photo upload and Next button.',
        alt: 'QR Code Generator Step 1 showing the optional photo dropzone and Next button.',
        summary:
          'Upload a PNG, JPG, or WebP photo if you want your QR code overlaid as a movable badge on a flyer, product card, or business poster. Click Skip Photo & Continue for a standalone QR code.',
        proTipLabel: 'Pro tip',
        proTip:
          'Pick a poster or product image with a calm, uncluttered corner so the white QR badge stands out clearly to phone cameras.',
        callouts: [
          {
            id: 'photo-dropzone',
            pointerLabel: 'Photo Dropzone',
            explanation:
              'On a laptop, drag a flyer or product photo directly from your folder into this box (or click to browse). On Android or iPhone, tap here to choose a photo from Gallery, Photos, or Files. Leave this empty if you only need a standard black-and-white or colored QR code.',
          },
          {
            id: 'step1-next',
            pointerLabel: 'Next / Skip Button',
            explanation:
              'Tap or click this button once you are ready to move to Step 2. Whether you uploaded a background image or skipped straight past it, your session stays 100% private inside your browser tab.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Step 2 — Choose a Payload & Watch the Live Preview',
        caption:
          'Figure 2 — 12 QR payload types with focused input fields and instant live preview.',
        alt: 'QR Code Generator Step 2 showing payload buttons and real-time QR preview.',
        summary:
          'Select exactly what your QR code should open—Website Link, Phone, WhatsApp, Wi-Fi, vCard, Email, SMS, UPI, and more. Only the matching fields display below.',
        proTipLabel: 'Pro tip',
        proTip:
          'Always check the encoded payload text underneath the QR preview and test-scan with your phone camera before printing flyers.',
        callouts: [
          {
            id: 'payload-grid',
            pointerLabel: '12 Payload Options',
            explanation:
              'Tap the exact action you want scanners to trigger—for instance, WhatsApp opens a pre-filled chat, Wi-Fi joins guests automatically without typing passwords, and vCard saves your contact details straight to a phone address book. Switching modes swaps only the relevant fields underneath.',
          },
          {
            id: 'live-preview',
            pointerLabel: 'Live QR Preview',
            explanation:
              'As you type a URL, phone number, or Wi-Fi password, this scannable QR updates instantly on screen. Point a second phone camera right at your laptop monitor to verify that it opens the exact link or message you intended.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Step 3 — Position the Badge & Customize Style',
        caption: 'Figure 3 — Badge position presets, drag placement, colors, and error correction.',
        alt: 'QR Code Generator Step 3 showing badge positioning and color style controls.',
        summary:
          'When using a photo, drag the QR badge to any corner or tap a 9-point placement preset. Adjust dot color, background, quiet zone padding, and error correction with live contrast feedback.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keep foreground/background contrast above 4:1 (dark dots on a light background always scan fastest) and pick error correction Q or H for outdoor stickers.',
        callouts: [
          {
            id: 'style-controls',
            pointerLabel: 'Position & Style',
            explanation:
              'Use these controls to resize the badge, pick a corner preset (or drag with your mouse/finger on the photo preview), customize brand colors, and increase the white quiet zone margin around the dots. Never use light dots on a light background—scanners will fail in dim light.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'Step 4 — Review & Download Only on the Final Page',
        caption: 'Figure 4 — Final preview screen with PNG, JPG, WebP, SVG, and Copy Image.',
        alt: 'QR Code Generator Step 4 final download screen with export format buttons.',
        summary:
          'Once your QR code or photo badge passes your test scan, export it in PNG, JPG, WebP, or crisp vector SVG—or copy it directly to your clipboard.',
        proTipLabel: 'Pro tip',
        proTip:
          'Choose SVG for large-format print banners and menus (scales infinitely with zero blur) and 1024–2048 px PNG for photo badges and digital posts.',
        callouts: [
          {
            id: 'download-buttons',
            pointerLabel: 'Download Options',
            explanation:
              'All export buttons live neatly on this final step so nothing clutters earlier screens. On a laptop, saved files land in Downloads; on Android or iPhone, grab them from the Files app or use Copy Image to paste right into WhatsApp, Canva, or documents.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে QR কোড বা ফটো ব্যাজ বানাবেন',
    intro:
      'আসল ৪-ধাপের QR Code Generator উইজার্ডের এই চারটি স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে ছবি সিলেক্ট, ১২টি পেলোড থেকে নির্বাচন, পজিশন/রঙ সাজানো এবং শেষ ধাপে ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ধাপ ১ — ছবি সিলেক্ট করুন (অপশনাল) বা স্কিপ করুন',
        caption: 'চিত্র ১ — প্রথম পেজে শুধু ছবি সিলেক্ট ও Next বাটন।',
        alt: 'QR কোড জেনারেটর ধাপ ১ স্ক্রিনে ছবি ড্রপজোন ও Next বাটন।',
        summary:
          'পোস্টার, ভিজিটিং কার্ড বা প্রোডাক্ট ছবির ওপর QR ব্যাজ বসাতে PNG, JPG বা WebP ছবি সিলেক্ট করুন। শুধু QR চাইলে Skip Photo & Continue বাটনে ক্লিক করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'পোস্টারের ফাঁকা ও একরঙা কোণায় সাদা QR ব্যাজ বসালে ফোনের ক্যামেরায় খুব দ্রুত স্ক্যান হয়।',
        callouts: [
          {
            id: 'photo-dropzone',
            pointerLabel: 'ছবি আপলোড ঘর',
            explanation:
              'ল্যাপটপে ফোল্ডার থেকে ছবি টেনে এখানে ছাড়ুন বা ক্লিক করে সিলেক্ট করুন। মোবাইলে (Android/iPhone) ট্যাপ করে গ্যালারি বা Files অ্যাপ থেকে ছবি বেছে নিন। শুধু সাধারণ QR কোড বানাতে চাইলে ঘরটি খালি রেখে দিন।',
          },
          {
            id: 'step1-next',
            pointerLabel: 'Next / Skip বাটন',
            explanation:
              'ছবি বেছে নেওয়া হলে বা স্কিপ করতে চাইলে এই বাটনে ক্লিক করে ২য় ধাপে যান। সব তথ্য সম্পূর্ণ আপনার ব্রাউজারেই নিরাপদ থাকে।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ধাপ ২ — পেলোড বেছে নিন ও লাইভ প্রিভিউ দেখুন',
        caption: 'চিত্র ২ — ১২টি QR পেলোড, ডাইনামিক ইনপুট ও লাইভ প্রিভিউ।',
        alt: 'QR কোড জেনারেটর ধাপ ২ পেলোড বাটন ও লাইভ প্রিভিউ।',
        summary:
          'Link, Phone, WhatsApp, Wi-Fi, vCard, UPI ইত্যাদি বেছে নিন। নিচে শুধু ওই পেলোডের ঘর আসবে আর লিখলেই সাথে সাথে আসল QR আপডেট হবে।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'প্রিন্ট করার আগে নিজের ফোনের ক্যামেরা দিয়ে একবার স্ক্যান করে নম্বর বা লিংক ঠিক আছে কিনা পরীক্ষা করুন।',
        callouts: [
          {
            id: 'payload-grid',
            pointerLabel: '১২টি পেলোড অপশন',
            explanation:
              'QR স্ক্যান করলে কী খুলবে তা এখান থেকে বেছে নিন—যেমন WhatsApp দিলে সরাসরি চ্যাট খুলে যাবে, Wi-Fi দিলে পাসওয়ার্ড না লিখেই কানেক্ট হবে, আর vCard দিলে কন্টাক্ট নম্বর সেভ হবে।',
          },
          {
            id: 'live-preview',
            pointerLabel: 'লাইভ QR প্রিভিউ',
            explanation:
              'তথ্য লেখার সাথে সাথেই আসল স্ক্যানযোগ্য QR এখানে আপডেট হয়। অন্য একটি ফোনের ক্যামেরা ধরে সহজেই পরীক্ষা করে দেখতে পারেন যে সঠিক লিংক বা মেসেজ আসছে কিনা।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ধাপ ৩ — ব্যাজের পজিশন, রঙ ও কোয়ালিটি সাজান',
        caption: 'চিত্র ৩ — ছবির যেকোনো পাশে ব্যাজ বসানো ও রঙের কনট্রাস্ট চেক।',
        alt: 'QR কোড জেনারেটর ধাপ ৩ স্টাইল ও পজিশন কন্ট্রোল।',
        summary:
          'ছবি থাকলে ব্যাজ ড্র্যাগ করে অথবা ৯টি পজিশন বাটনে যেকোনো পাশে নিন। রঙ, কুয়েট জোন ও এরর কারেকশন ঠিক করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'হালকা ব্যাকগ্রাউন্ডে গাঢ় রঙের ডট রাখুন (কনট্রাস্ট ৪:১-এর বেশি) এবং বাইরের স্টিকারের জন্য Q বা H এরর কারেকশন বেছে নিন।',
        callouts: [
          {
            id: 'style-controls',
            pointerLabel: 'পজিশন ও স্টাইল',
            explanation:
              'এখান থেকে ব্যাজের সাইজ, কোণা (ছবির ওপর মাউস বা আঙুল দিয়ে ড্র্যাগ করেও সরানো যায়), ব্র্যান্ডের রঙ ও চারপাশের সাদা মার্জিন ঠিক করুন—যাতে কম আলোতেও সহজে স্ক্যান হয়।',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'ধাপ ৪ — শেষ পেজ থেকে ফাইনাল ডাউনলোড করুন',
        caption: 'চিত্র ৪ — শুধুমাত্র শেষ ধাপেই PNG, JPG, WebP ও SVG ডাউনলোড বাটন।',
        alt: 'QR কোড জেনারেটর ধাপ ৪ ডাউনলোড অপশন পেজ।',
        summary:
          'ফাইনাল প্রিভিউ দেখে PNG, JPG, WebP বা SVG ফরম্যাটে ডাউনলোড করুন অথবা Copy Image দিয়ে কপি করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'বড় ব্যানার বা মেনু প্রিন্ট করতে SVG এবং ফটো ব্যাজ বা সোশ্যাল পোস্টের জন্য 1024–2048 px PNG বেছে নিন।',
        callouts: [
          {
            id: 'download-buttons',
            pointerLabel: 'ডাউনলোড বাটনসমূহ',
            explanation:
              'সব ডাউনলোড অপশন এই শেষ ধাপে গুছিয়ে রাখা হয়েছে। ল্যাপটপে ফাইল Downloads ফোল্ডারে জমা হয়; মোবাইলে Files অ্যাপ থেকে নিতে বা Copy Image দিয়ে সরাসরি WhatsApp/Canva-তে পেস্ট করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: إنشاء رمز QR أو شارة فوق الصورة',
    intro:
      'اتبع لقطات الشاشة الأربع الحقيقية من معالج مولد رمز QR لاختيار صورة اختيارية من الهاتف أو الكمبيوتر ثم تحديد المحتوى وتخصيص الموضع والألوان والتحميل في الخطوة الأخيرة فقط.',
    steps: [
      {
        stepNumber: 1,
        title: 'الخطوة 1 — اختر صورة (اختياري) أو تخطَّ',
        caption: 'الشكل 1 — الشاشة الأولى مخصصة لاختيار الصورة وزر التالي.',
        alt: 'الخطوة 1 في مولد رمز QR تعرض منطقة اختيار الصورة وزر التالي.',
        summary:
          'ارفع صورة PNG أو JPG أو WebP لوضع رمز QR كشارة فوقها، أو اضغط تخطي الصورة لإنشاء رمز QR مستقل فقط.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اختر صورة تحتوي على زاوية هادئة لتسهيل مسح شارة QR البيضاء.',
        callouts: [
          {
            id: 'photo-dropzone',
            pointerLabel: 'منطقة الصورة',
            explanation:
              'على الكمبيوتر اسحب الصورة إلى هنا أو انقر للاختيار، وعلى الهاتف اخترها من المعرض أو الملفات؛ اتركها فارغة إذا أردت رمز QR مستقلًا فقط.',
          },
          {
            id: 'step1-next',
            pointerLabel: 'زر التالي / تخطي',
            explanation:
              'اضغط هنا للانتقال إلى الخطوة 2 لاختيار نوع المحتوى وإدخال البيانات؛ تبقى كل البيانات محليًا داخل متصفحك.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'الخطوة 2 — اختر نوع المحتوى وشاهد المعاينة المباشرة',
        caption: 'الشكل 2 — 12 نوع محتوى QR مع حقول مخصصة ومعاينة فورية.',
        alt: 'الخطوة 2 تعرض خيارات المحتوى والمعاينة المباشرة.',
        summary:
          'اختر رابطًا أو رقم هاتف أو واتساب أو Wi-Fi أو vCard أو UPI، وتظهر فقط حقول هذا النوع مع تحديث فوري للرمز.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'جرّب مسح الرمز بكاميرا هاتفك قبل طباعة المنشورات أو البطاقات.',
        callouts: [
          {
            id: 'payload-grid',
            pointerLabel: '12 نوع محتوى',
            explanation:
              'حدّد الوظيفة المطلوبة مثل فتح محادثة واتساب أو الاتصال بشبكة Wi-Fi تلقائيًا أو حفظ بطاقة اتصال vCard.',
          },
          {
            id: 'live-preview',
            pointerLabel: 'معاينة QR المباشرة',
            explanation:
              'يتحدث الرمز القابل للمسح فورًا أثناء الكتابة، ويمكنك توجيه كاميرا هاتفك نحوه للتحقق من النتيجة مباشرة.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'الخطوة 3 — اضبط موضع الشارة والألوان والجودة',
        caption: 'الشكل 3 — مواضع الشارة التسعة والألوان وفحص التباين.',
        alt: 'الخطوة 3 تعرض إعدادات موضع الشارة والألوان.',
        summary:
          'اسحب الشارة إلى أي جهة أو اختر أحد المواضع التسعة، وعدّل الألوان والهامش وتصحيح الأخطاء.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'حافظ على تباين أعلى من 4:1 واختر Q أو H للملصقات الخارجية.',
        callouts: [
          {
            id: 'style-controls',
            pointerLabel: 'الموضع والتصميم',
            explanation:
              'اضبط حجم ومكان الشارة والألوان والهامش الأبيض حول النقاط لضمان مسح سريع حتى في الإضاءة الخافتة.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'الخطوة 4 — المراجعة والتحميل في الصفحة الأخيرة فقط',
        caption: 'الشكل 4 — جميع خيارات التحميل تظهر فقط في الخطوة الأخيرة.',
        alt: 'الخطوة 4 تعرض شاشة التحميل النهائية لـ PNG وJPG وWebP وSVG.',
        summary:
          'حمّل النتيجة النهائية بصيغة PNG أو JPG أو WebP أو SVG أو انسخها مباشرة إلى الحافظة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'استخدم SVG للطباعة الكبيرة وPNG بدقة 1024–2048 لشارة الصورة.',
        callouts: [
          {
            id: 'download-buttons',
            pointerLabel: 'خيارات التحميل',
            explanation:
              'جميع أزرار التصدير مجمّعة في الخطوة الرابعة؛ تجد الملفات في التنزيلات على الكمبيوتر أو تطبيق الملفات على الهاتف، ويمكنك استخدام النسخ المباشر للصق في واتساب أو Canva.',
          },
        ],
      },
    ],
  },
};
