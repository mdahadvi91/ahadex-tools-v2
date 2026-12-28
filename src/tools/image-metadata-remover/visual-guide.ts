/**
 * Localized EN, BN, and AR editorial copy for the Image Metadata Remover visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Remove EXIF & GPS Metadata',
    intro:
      'Follow these three annotated screenshots from the real Image Metadata Remover to load photos from your phone or laptop, inspect hidden tags, keep natural colors and upright orientation, and download verified clean copies.',
    steps: [
      {
        stepNumber: 1,
        title: 'Scan Photos in the Private Dropzone',
        caption: 'Figure 1 — Drag photos to inspect EXIF, GPS, XMP, and camera headers locally.',
        alt: 'Image Metadata Remover upload screen highlighting the dashed dropzone.',
        summary:
          'Drop one or more photos onto the upload box or click to browse your device. Hidden EXIF, GPS coordinates, lens serial numbers, capture timestamps, and editing software tags are scanned strictly inside your browser tab.',
        proTipLabel: 'Pro tip',
        proTip:
          'Always strip GPS tags from photos taken at home, marketplace item listings, and school or family snapshots before posting publicly online.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Scan Images',
            explanation:
              'On Windows or Mac, drag original JPG, PNG, or WebP files from your folder directly into this dashed box, or click once to open the file picker. On Android or iPhone, tap the box and choose the original photo from Photos, Gallery, or Files (avoid selecting already-forwarded chat copies if you want to inspect real camera GPS tags). Every embedded header is read locally in seconds without sending your image anywhere.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Choose Color Profile and Orientation Rules',
        caption: 'Figure 2 — Preserve monitor color calibration and fix rotated phone photos.',
        alt: 'Image Metadata Remover cleaning options highlighting ICC profile and orientation checkboxes.',
        summary:
          'Before stripping hidden metadata, decide whether to keep Display P3/sRGB color profiles intact and whether to rotate portrait photos permanently upright so they never flip sideways in other apps.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keeping "Fix Rotation" enabled stops vertical phone shots from turning sideways after their EXIF Orientation tag is deleted.',
        callouts: [
          {
            id: 'preserve-icc',
            pointerLabel: 'Preserve ICC Profile',
            explanation:
              'Leave this option checked if your photo was shot on a modern phone or edited in Lightroom/Photoshop using Display P3 or Adobe RGB colors. Keeping the ICC profile prevents colors from looking washed out or dull while still removing every private GPS coordinate, camera serial number, timestamp, and author tag.',
          },
          {
            id: 'bake-orientation',
            pointerLabel: 'Fix Rotation',
            explanation:
              'Smartphones often store portrait photos sideways and rely on a tiny EXIF Orientation flag to tell viewers to rotate them. Checking this option physically rotates the image pixels upright before stripping metadata, ensuring your photo opens right-side up in Windows viewers, web portals, email clients, and older devices.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Verify Zero Tags and Download Clean Files',
        caption:
          'Figure 3 — Verified cleaned files appear with individual and batch download buttons.',
        alt: 'Image Metadata Remover results screen highlighting Download All and Download Clean buttons.',
        summary:
          'Once stripping finishes, review the verification notice confirming zero sensitive metadata tags remain. Save a single image or grab the entire cleaned batch immediately.',
        proTipLabel: 'Pro tip',
        proTip:
          'Drop a freshly downloaded copy right back into Step 1 anytime you want independent confirmation that every GPS and EXIF header is gone.',
        callouts: [
          {
            id: 'download-all-btn',
            pointerLabel: 'Download All',
            explanation:
              'Use this shortcut when you cleaned multiple photos at once—such as a batch of product pictures or travel shots. It downloads every verified metadata-free image together so you do not have to click each row one by one. On mobile phones, confirm you allow multiple downloads if the browser asks.',
          },
          {
            id: 'download-clean-btn',
            pointerLabel: 'Download Clean',
            explanation:
              'Click or tap here beside an individual file to save only that cleaned copy without replacing your original archive. On a laptop it saves to your Downloads folder; on Android or iPhone open the Files app or browser Downloads list to share it straight to listings, forums, or social apps.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির EXIF ও GPS মেটাডেটা মুছবেন',
    intro:
      'আসল Image Metadata Remover-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে ছবি এনে গোপন ট্যাগ স্ক্যান করুন, কালার ও রোটেশন ঠিক করুন এবং পরিষ্কার কপি ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ছবি স্ক্যান করতে আপলোড করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই EXIF, GPS ও ক্যামেরা তথ্য দেখার নিরাপদ ড্রপজোন।',
        alt: 'Image Metadata Remover আপলোড স্ক্রিনে তীর দিয়ে দেখানো ড্রপজোন।',
        summary:
          'এক বা একাধিক ছবি ড্র্যাগ করে ছাড়ুন বা ক্লিক করে সিলেক্ট করুন। ছবির ভেতরে লুকানো GPS লোকেশন, ক্যামেরার মডেল, তোলার সময় ও সফটওয়্যার ট্যাগ সরাসরি ব্রাউজারেই স্ক্যান হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'সোশ্যাল মিডিয়া বা অনলাইন মার্কেটপ্লেসে পোস্ট করার আগে বাসা বা ব্যক্তিগত ছবির GPS ট্যাগ অবশ্যই মুছে নিন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি স্ক্যান করুন',
            explanation:
              'Windows বা Mac ল্যাপটপে ফোল্ডার থেকে মূল JPG, PNG বা WebP ছবি টেনে এনে এই ড্যাশড বক্সে ছাড়ুন অথবা ক্লিক করে বেছে নিন। Android বা iPhone-এ এখানে ট্যাপ করে Photos, গ্যালারি বা Files অ্যাপ থেকে মূল ছবিটি সিলেক্ট করুন। ছবিটি কোনো সার্ভারে পাঠানো হয় না—ব্রাউজারেই ভেতরের সব লুকানো ট্যাগ সাথে সাথে দেখাবে।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'কালার ও রোটেশন অপশন ঠিক করুন',
        caption: 'চিত্র ২ — ICC কালার প্রোফাইল ও অটো-রোটেশন ফিক্স অপশন।',
        alt: 'Image Metadata Remover অপশনে ICC প্রোফাইল ও রোটেশন চেকবক্স চিহ্নিত করা হয়েছে।',
        summary:
          'ট্যাগ মোছার আগে ঠিক করুন Display P3/sRGB কালার প্রোফাইল রাখবেন কিনা এবং মোবাইল ছবির রোটেশন পিক্সেলেই ফিক্স করবেন কিনা।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'রোটেশন ফিক্স অপশন চালু রাখলে EXIF মুছে ফেললেও পোর্ট্রেট ছবি কখনো কাত হয়ে যাবে না।',
        callouts: [
          {
            id: 'preserve-icc',
            pointerLabel: 'ICC কালার রাখুন',
            explanation:
              'নতুন ফোন বা ক্যামেরায় তোলা কিংবা Photoshop/Lightroom-এ এডিট করা ছবির আসল রঙ ঠিক রাখতে এই অপশনটি চালু রাখুন। এটি চালু থাকলেও গোপন GPS লোকেশন, ক্যামেরা সিরিয়াল নম্বর, সময় ও লেখকের নামসহ সব ব্যক্তিগত ট্যাগ সম্পূর্ণ মুছে যাবে।',
          },
          {
            id: 'bake-orientation',
            pointerLabel: 'রোটেশন ফিক্স',
            explanation:
              'অনেক স্মার্টফোন লম্বা ছবিকে ভেতরে কাত করে সেভ করে এবং EXIF Orientation ট্যাগের মাধ্যমে সোজা করে দেখায়। এই অপশন চালু রাখলে ট্যাগ মোছার আগেই ছবির পিক্সেল স্থায়ীভাবে সোজা হয়ে যাবে—ফলে কম্পিউটার, ওয়েবসাইট বা ইমেইল কোথাও ছবি উল্টো দেখাবে না।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'যাচাই করে পরিষ্কার ছবি ডাউনলোড করুন',
        caption: 'চিত্র ৩ — Verified Cleaned Files এবং ডাউনলোড বাটনসমূহ।',
        alt: 'Image Metadata Remover রেজাল্ট স্ক্রিনে Download All এবং Download Clean বাটন দেখানো হয়েছে।',
        summary:
          'প্রসেস শেষ হলে শূন্য সেন্সিটিভ ট্যাগ নিশ্চিত করে Download Clean বা Download All বাটনে ক্লিক করে ফাইল সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ইচ্ছে করলে ক্লিন করা ফাইলটি আবার ইনস্পেক্টরে ফেলে নিশ্চিত হতে পারেন যে কোনো গোপন তথ্য বাকি নেই।',
        callouts: [
          {
            id: 'download-all-btn',
            pointerLabel: 'Download All',
            explanation:
              'একসাথে একাধিক ছবি পরিষ্কার করলে (যেমন অনলাইন শপের প্রোডাক্ট ছবি বা ভ্রমণের ছবি) এই বাটন দিয়ে সবকটি মেটাডেটামুক্ত ছবি একসাথে ডাউনলোড করতে পারবেন। মোবাইলে একাধিক ডাউনলোডের অনুমতি চাইলে Allow চাপুন।',
          },
          {
            id: 'download-clean-btn',
            pointerLabel: 'Download Clean',
            explanation:
              'নির্দিষ্ট যেকোনো একটি ছবির পরিষ্কার কপি সেভ করতে এর পাশের Download Clean বাটনে ট্যাপ বা ক্লিক করুন। মূল ছবিটি নিরাপদ থাকবে এবং নতুন ফাইলটি ল্যাপটপের Downloads ফোল্ডারে বা মোবাইলের Files অ্যাপে জমা হবে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: إزالة بيانات EXIF وGPS من الصور',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لفحص البيانات المخفية من الهاتف أو الكمبيوتر وضبط خيارات الألوان والاتجاه وتحميل نسخ نظيفة ومُتحقق منها.',
    steps: [
      {
        stepNumber: 1,
        title: 'افحص الصور في منطقة الرفع الآمنة',
        caption: 'الشكل ١ — منطقة فحص بيانات EXIF وGPS وXMP محليًا داخل المتصفح.',
        alt: 'شاشة رفع إزالة البيانات الوصفية تشير إلى منطقة الإفلات.',
        summary:
          'اسحب الصور إلى الإطار المتقطع أو اخترها من جهازك لقراءة إحداثيات GPS ومعلومات الكاميرا والتطبيقات داخل المتصفح دون رفعها.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'احذف بيانات الموقع دائمًا من الصور الشخصية وصور الإعلانات قبل نشرها على الإنترنت.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'فحص الصور',
            explanation:
              'على الكمبيوتر اسحب صور JPG أو PNG أو WebP الأصلية مباشرة إلى المربع أو انقر للاختيار. وعلى الهاتف (Android أو iPhone)، اضغط هنا واختر الصورة الأصلية من المعرض أو تطبيق الملفات لقراءة كل البيانات المخفية محليًا دون إرسال أي بيانات إلى الخادم.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'اضبط ملف الألوان واتجاه الصورة',
        caption: 'الشكل ٢ — خيارات الحفاظ على الألوان وتصحيح التدوير.',
        alt: 'خيارات تنظيف البيانات الوصفية مع تحديد مربعي ICC والاتجاه.',
        summary:
          'اختر ما إذا كنت تريد الاحتفاظ بملف ألوان الشاشة وتثبيت اتجاه الصورة داخل البكسلات قبل حذف وسم الاتجاه.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تفعيل تصحيح الاتجاه يمنع انقلاب صور الهاتف العمودية بعد حذف بيانات EXIF.',
        callouts: [
          {
            id: 'preserve-icc',
            pointerLabel: 'حفظ ملف ICC',
            explanation:
              'أبقِ هذا الخيار مفعّلًا للحفاظ على دقة ألوان الصور الحديثة أو المعدّلة في برامج التصميم، بينما تُزال جميع إحداثيات GPS وأرقام الكاميرا والتواريخ الخاصة تمامًا.',
          },
          {
            id: 'bake-orientation',
            pointerLabel: 'تصحيح التدوير',
            explanation:
              'تعتمد الهواتف غالبًا على وسم EXIF لتدوير الصور العمودية. يثبّت هذا الخيار الصورة في وضعها الصحيح داخل البكسلات قبل حذف الوسوم حتى لا تظهر مقلوبة في البرامج الأخرى.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'تحقق وحمّل النسخ النظيفة',
        caption: 'الشكل ٣ — الملفات النظيفة المُتحقق منها مع أزرار التحميل.',
        alt: 'شاشة نتائج إزالة البيانات الوصفية تشير إلى أزرار التحميل.',
        summary:
          'تأكد من رسالة عدم بقاء أي بيانات حساسة، ثم استخدم Download Clean لحفظ كل ملف أو Download All لتنزيل الدفعة كاملة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يمكنك إعادة إدخال الصورة النظيفة في الفاحص للتأكد من خلوها تمامًا من أي بيانات.',
        callouts: [
          {
            id: 'download-all-btn',
            pointerLabel: 'تحميل الكل',
            explanation:
              'خيار مثالي عندما تنظّف عدة صور دفعة واحدة لتحميل جميع النسخ الخالية من البيانات الوصفية معًا بضغطة واحدة.',
          },
          {
            id: 'download-clean-btn',
            pointerLabel: 'تحميل النظيفة',
            explanation:
              'يحفظ النسخة النظيفة من هذه الصورة وحدها دون استبدال ملفك الأصلي؛ تجدها في التنزيلات على الكمبيوتر أو تطبيق الملفات على الهاتف.',
          },
        ],
      },
    ],
  },
};
