/**
 * Localized EN, BN, and AR editorial copy for the QR Code Generator visual step-by-step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Create a QR Code or Photo Badge',
    intro:
      'Follow these four real screenshots from the step-by-step QR Code Generator wizard to optionally add a photo, choose one of 12 payloads, customize position and colors, and download on the final step.',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1 — Select a Photo (Optional) or Skip',
        caption: 'Figure 1 — Clean first screen with optional photo upload and Next button.',
        alt: 'QR Code Generator Step 1 showing the optional photo dropzone and Next button.',
        summary:
          'Upload a PNG, JPG, or WebP photo if you want your QR code overlaid as a movable badge. Click Skip Photo & Continue if you only want a standalone QR code.',
        proTipLabel: 'Pro tip',
        proTip:
          'Pick a poster or product image with a calm corner so the white QR badge stands out.',
        callouts: [
          {
            id: 'photo-dropzone',
            pointerLabel: 'Photo Dropzone',
            explanation: 'Drop a photo here for Photo Badge Mode, or leave empty for QR-only mode.',
          },
          {
            id: 'step1-next',
            pointerLabel: 'Next / Skip Button',
            explanation: 'Advance to Step 2 to choose your QR payload and enter details.',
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
          'Select what your QR code does—Link, Phone, WhatsApp, Wi-Fi, vCard, UPI, and more. Only the fields for that type appear, and typing updates the real QR preview immediately.',
        proTipLabel: 'Pro tip',
        proTip:
          'Open the encoded payload preview below the QR image to double-check phone numbers or URLs.',
        callouts: [
          {
            id: 'payload-grid',
            pointerLabel: '12 Payload Options',
            explanation: 'Pick the exact QR purpose; only matching input fields display below.',
          },
          {
            id: 'live-preview',
            pointerLabel: 'Live QR Preview',
            explanation: 'Updates instantly with a real scannable QR code as you type.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Step 3 — Position the Badge & Customize Style',
        caption: 'Figure 3 — Badge position presets, drag placement, colors, and error correction.',
        alt: 'QR Code Generator Step 3 showing badge positioning and color style controls.',
        summary:
          'When a photo is loaded, drag the badge to any side or click a 9-point preset. Fine-tune dot color, background, quiet zone, and error correction with live contrast checking.',
        proTipLabel: 'Pro tip',
        proTip: 'Keep contrast above 4:1 and use error correction Q or H for outdoor stickers.',
        callouts: [
          {
            id: 'style-controls',
            pointerLabel: 'Position & Style',
            explanation:
              'Adjust badge corner/size (when using a photo), colors, quiet zone, and resolution.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'Step 4 — Review & Download Only on the Final Page',
        caption: 'Figure 4 — Final preview screen with PNG, JPG, WebP, SVG, and Copy Image.',
        alt: 'QR Code Generator Step 4 final download screen with export format buttons.',
        summary:
          'Once your QR code or photo badge looks right, export in PNG, JPG, WebP, or vector SVG—or copy the image straight to your clipboard. Use Back to tweak anything anytime.',
        proTipLabel: 'Pro tip',
        proTip: 'Use SVG for crisp standalone print banners and 1024–2048 px PNG for photo badges.',
        callouts: [
          {
            id: 'download-buttons',
            pointerLabel: 'Download Options',
            explanation:
              'All downloads live cleanly on Step 4 after you finish configuring your QR.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে QR কোড বা ফটো ব্যাজ বানাবেন',
    intro:
      'আসল ৪-ধাপের QR Code Generator উইজার্ডের এই চারটি স্ক্রিনশট দেখে সহজে ছবি সিলেক্ট, ১২টি পেলোড থেকে নির্বাচন, পজিশন/রঙ সাজানো এবং শেষ ধাপে ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ধাপ ১ — ছবি সিলেক্ট করুন (অপশনাল) বা স্কিপ করুন',
        caption: 'চিত্র ১ — প্রথম পেজে শুধু ছবি সিলেক্ট ও Next বাটন।',
        alt: 'QR কোড জেনারেটর ধাপ ১ স্ক্রিনে ছবি ড্রপজোন ও Next বাটন।',
        summary:
          'ছবির ওপর QR ব্যাজ বসাতে PNG, JPG বা WebP ছবি সিলেক্ট করুন। শুধু QR চাইলে Skip Photo & Continue বাটনে ক্লিক করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'পোস্টারের যেকোনো ফাঁকা কোণায় সাদা QR ব্যাজ সবচেয়ে ভালো স্ক্যান হয়।',
        callouts: [
          {
            id: 'photo-dropzone',
            pointerLabel: 'ছবি আপলোড ঘর',
            explanation: 'ফটো ব্যাজের জন্য ছবি দিন অথবা খালি রেখে শুধু QR বানান।',
          },
          {
            id: 'step1-next',
            pointerLabel: 'Next / Skip বাটন',
            explanation: 'পেলোড বাছাই ও তথ্য লেখার জন্য পরের ধাপে যান।',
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
        proTip: 'ডাউনলোডের আগে QR-এর নিচে থাকা এনকোডেড ডেটা দেখে নম্বর/লিংক মিলিয়ে নিন।',
        callouts: [
          {
            id: 'payload-grid',
            pointerLabel: '১২টি পেলোড অপশন',
            explanation: 'যেকোনো কাজ সিলেক্ট করলে শুধু তার ইনপুট ঘর দেখাবে।',
          },
          {
            id: 'live-preview',
            pointerLabel: 'লাইভ QR প্রিভিউ',
            explanation: 'টাইপ করার সাথে সাথেই আসল স্ক্যানযোগ্য QR দেখায়।',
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
        proTip: 'বাইরে প্রিন্ট করার জন্য কনট্রাস্ট ৪:১-এর বেশি ও এরর কারেকশন Q/H রাখুন।',
        callouts: [
          {
            id: 'style-controls',
            pointerLabel: 'পজিশন ও স্টাইল',
            explanation: 'ব্যাজের কোণা, সাইজ, রঙ ও ডাউনলোড রেজোলিউশন ঠিক করুন।',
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
        proTip: 'শুধু QR প্রিন্টে SVG এবং ছবিসহ ব্যাজে PNG (1024/2048 px) ব্যবহার করুন।',
        callouts: [
          {
            id: 'download-buttons',
            pointerLabel: 'ডাউনলোড বাটনসমূহ',
            explanation: 'সব ডাউনলোড অপশন শুধুমাত্র এই ৪র্থ শেষ ধাপেই পাওয়া যাবে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: إنشاء رمز QR أو شارة فوق الصورة',
    intro:
      'اتبع لقطات الشاشة الأربع الحقيقية من معالج مولد رمز QR لاختيار صورة اختيارية ثم تحديد المحتوى وتخصيص الموضع والألوان والتحميل في الخطوة الأخيرة فقط.',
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
            explanation: 'أضف صورة لوضع الشارة أو اتركها فارغة لإنشاء QR فقط.',
          },
          {
            id: 'step1-next',
            pointerLabel: 'زر التالي / تخطي',
            explanation: 'انتقل إلى الخطوة 2 لاختيار نوع المحتوى وإدخال البيانات.',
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
        proTip: 'تحقق من البيانات المرمّزة أسفل المعاينة للتأكد من صحة الرقم أو الرابط.',
        callouts: [
          {
            id: 'payload-grid',
            pointerLabel: '12 نوع محتوى',
            explanation: 'اختر الاستخدام المطلوب لتظهر فقط حقوله المناسبة.',
          },
          {
            id: 'live-preview',
            pointerLabel: 'معاينة QR المباشرة',
            explanation: 'تتحدث فورًا برمز حقيقي قابل للمسح أثناء الكتابة.',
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
            explanation: 'تحكم في زاوية وحجم الشارة والألوان ودقة التصدير.',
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
        proTip: 'استخدم SVG لطباعة رمز QR مستقل وPNG بدقة 1024–2048 لشارة الصورة.',
        callouts: [
          {
            id: 'download-buttons',
            pointerLabel: 'خيارات التحميل',
            explanation: 'جميع أزرار التحميل مجمّعة في الخطوة الرابعة والأخيرة.',
          },
        ],
      },
    ],
  },
};
