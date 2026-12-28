/**
 * Localized EN, BN, and AR editorial copy for the Image Resizer visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Resize an Image',
    intro:
      'Follow these three annotated screenshots from the real Image Resizer interface to load images from a phone or laptop, enter exact pixel dimensions and format, and save crisp resized copies locally.',
    steps: [
      {
        stepNumber: 1,
        title: 'Upload One or More Images',
        caption: 'Figure 1 — Drag photos or graphics into the local browser dropzone.',
        alt: 'Image Resizer upload screen highlighting the dashed file dropzone.',
        summary:
          'Load your JPG, PNG, WebP, GIF, or AVIF images straight into browser memory. Current pixel width and height are detected immediately without uploading anything to a server.',
        proTipLabel: 'Pro tip',
        proTip:
          'Resize multiple photos in one batch when preparing product galleries, course slides, or blog thumbnails with matching widths.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Choose Images',
            explanation:
              'On Windows or Mac, drag photos straight from your desktop or folder into this dashed frame, or click once to open the system file picker. On Android or iPhone, tap the box and select pictures from Photos, Gallery, or Files. Note that large photos from phone cameras (such as 4000×3000 px) work best when resized down rather than stretched upward.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Enter Pixel Width, Format, and Resize',
        caption: 'Figure 2 — Set exact target width, output format, and run the resize.',
        alt: 'Image Resizer controls highlighting width input, format selector, and Resize button.',
        summary:
          'Choose the exact width required by your website, form, or social network, pick an export format, and click Resize to resample the image cleanly inside your browser.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keep aspect ratio locked to avoid stretching faces, round logos, or square product photos.',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'Target Width',
            explanation:
              'Type the exact pixel width you need—for example, 1080 for Instagram posts, 1280 for YouTube thumbnails, or 800 for lightweight email attachments. When aspect-ratio lock stays enabled, the matching height is calculated automatically so your subject never looks squished or stretched. Avoid entering a width larger than the original if you want sharp output.',
          },
          {
            id: 'format-select',
            pointerLabel: 'Output Format',
            explanation:
              'Pick whether to keep the original format or convert while resizing. Choose JPG for photographs and strict application portals, WebP for faster websites and blogs, and PNG for logos or icons that must keep transparent backgrounds. Animated GIFs export as a single resized frame.',
          },
          {
            id: 'resize-btn',
            pointerLabel: 'Resize Action',
            explanation:
              'Click or tap this button to resample every queued file using browser Canvas rendering. Processing takes only a moment locally, and your original photos remain untouched on your phone or computer so you can safely test another dimension if needed.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Your Resized Image',
        caption: 'Figure 3 — One-click download for each resized image result.',
        alt: 'Image Resizer results screen pointing to the Download button.',
        summary:
          'Check the updated pixel dimensions beside each row and save the finished copy directly with no watermark.',
        proTipLabel: 'Pro tip',
        proTip:
          'Follow up with Image Compressor if you also need to squeeze file size under a strict KB limit after resizing.',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'Download File',
            explanation:
              'Tap or click Download to save the newly resized copy. On a laptop, check your Downloads folder or browser download tray to locate the file quickly. On mobile, open your Files app or browser Downloads section, confirm the new pixel dimensions in the preview details, and upload it straight to your site, social app, or form.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির সাইজ (Resize) করবেন',
    intro:
      'আসল Image Resizer টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে ছবি আপলোড করুন, নির্দিষ্ট পিক্সেল মাপ ও ফরম্যাট দিন এবং ব্রাউজার থেকেই ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'এক বা একাধিক ছবি আপলোড করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই ছবি লোড করার নিরাপদ ড্রপজোন।',
        alt: 'Image Resizer আপলোড স্ক্রিনে তীর দিয়ে দেখানো ইমেজ ড্রপজোন।',
        summary:
          'ড্র্যাগ করে ছবি ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে সিলেক্ট করুন। ছবির বর্তমান পিক্সেল মাপ সাথে সাথেই ব্রাউজারে দেখা যাবে এবং কোনো ছবি সার্ভারে যাবে না।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ব্লগ বা ই-কমার্সের সব ছবির প্রস্থ একরকম রাখতে একসাথে ব্যাচ রিসাইজ করুন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি নির্বাচন করুন',
            explanation:
              'Windows বা Mac ল্যাপটপে যেকোনো ফোল্ডার থেকে ছবি টেনে এনে এই ড্যাশড বক্সে ছাড়ুন অথবা ক্লিক করে সিলেক্ট করুন। Android বা iPhone-এ বক্সটিতে ট্যাপ করে গ্যালারি, Photos বা Files অ্যাপ থেকে ছবি বেছে নিন। ফোনের ক্যামেরায় তোলা বড় ছবি (যেমন 4000×3000 px) ছোট করলে মান খুব সুন্দর থাকে, কিন্তু ছোট ছবি জোর করে বড় করলে ঝাপসা হতে পারে।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'পিক্সেল প্রস্থ ও ফরম্যাট দিয়ে রিসাইজ করুন',
        caption: 'চিত্র ২ — নতুন Width, ফরম্যাট সিলেক্টর ও Resize বাটন।',
        alt: 'Image Resizer সেটিংসে Width বক্স, ফরম্যাট সিলেক্টর ও Resize বাটন চিহ্নিত।',
        summary:
          'কাঙ্ক্ষিত প্রস্থ (Width) পিক্সেলে লিখুন, আউটপুট ফরম্যাট বেছে নিন এবং Resize বাটনে ক্লিক করে ব্রাউজারের ভেতরেই নতুন মাপ তৈরি করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ছবি যাতে চ্যাপ্টা বা লম্বা না হয়ে যায় সেজন্য অ্যাসপেক্ট রেশিও লক অন রাখুন।',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'টার্গেট প্রস্থ (px)',
            explanation:
              'এখানে প্রয়োজনীয় পিক্সেল প্রস্থ লিখুন—যেমন ইনস্টাগ্রামের জন্য 1080, ইউটিউব থাম্বনেইলের জন্য 1280 অথবা ইমেইলে পাঠানোর জন্য 800। অ্যাসপেক্ট রেশিও লক চালু থাকলে উচ্চতা নিজে থেকেই ঠিক হয়ে যায়, তাই মুখ বা লোগো বিকৃত হয় না। ছবি পরিষ্কার রাখতে আসল মাপের চেয়ে বড় সংখ্যা না দেওয়াই ভালো।',
          },
          {
            id: 'format-select',
            pointerLabel: 'আউটপুট ফরম্যাট',
            explanation:
              'রিসাইজের সাথে সাথে ফরম্যাটও বদলাতে পারবেন। সাধারণ ছবি বা সরকারি পোর্টালের জন্য JPG, ওয়েবসাইটে দ্রুত লোড করার জন্য WebP এবং স্বচ্ছ ব্যাকগ্রাউন্ডযুক্ত লোগো বা আইকনের জন্য PNG বেছে নিন। অ্যানিমেটেড GIF রিসাইজ করলে প্রথম ফ্রেমটি এক্সপোর্ট হয়।',
          },
          {
            id: 'resize-btn',
            pointerLabel: 'Resize বাটন',
            explanation:
              'মাপ ও ফরম্যাট ঠিক হলে এই বাটনে ক্লিক বা ট্যাপ করুন। ব্রাউজারের Canvas ইঞ্জিন দিয়ে মুহূর্তেই নতুন মাপের ছবি তৈরি হবে। আপনার মূল ফাইলটি আগের মতোই অক্ষত থাকবে, তাই চাইলে আলাদা মাপ দিয়েও আবার চেষ্টা করতে পারবেন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'রিসাইজ করা ছবি ডাউনলোড করুন',
        caption: 'চিত্র ৩ — নতুন মাপের ছবির পাশে সরাসরি ডাউনলোড বাটন।',
        alt: 'Image Resizer রেজাল্ট স্ক্রিনে ডাউনলোড বাটন দেখানো হয়েছে।',
        summary: 'ফাইলের নতুন মাপ দেখে Download বাটনে ক্লিক করে ওয়াটারমার্ক ছাড়াই ছবিটি সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ফাইলের KB সাইজ আরও কমাতে চাইলে রিসাইজের পর Image Compressor ব্যবহার করুন।',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'ডাউনলোড বাটন',
            explanation:
              'নতুন পিক্সেল মাপ ঠিক আছে কিনা দেখে Download বাটনে ট্যাপ বা ক্লিক করুন। ল্যাপটপে ফাইলটি Downloads ফোল্ডারে সেভ হবে। মোবাইলে Files অ্যাপ বা ব্রাউজারের Downloads তালিকা খুলে ছবিটি খুঁজে পাবেন এবং সেখান থেকেই সরাসরি ওয়েবসাইট, সোশ্যাল মিডিয়া বা অনলাইন ফর্মে আপলোড করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تغيير حجم الصور بالبكسل',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لرفع الصور من الهاتف أو الكمبيوتر وتحديد الأبعاد الدقيقة وصيغة الإخراج وحفظ النسخ المعدّلة محليًا.',
    steps: [
      {
        stepNumber: 1,
        title: 'ارفع صورة أو عدة صور',
        caption: 'الشكل ١ — منطقة رفع الصور داخل المتصفح مباشرة.',
        alt: 'شاشة رفع تغيير حجم الصور تشير إلى منطقة الإفلات.',
        summary:
          'اسحب الصور إلى الإطار المتقطع أو انقر لاختيارها من جهازك لتقرأ الأبعاد الأصلية فورًا دون رفعها لأي خادم.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'استخدم الدفعات عند تجهيز صور المنتجات أو المقالات بنفس العرض.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'اختر الصور',
            explanation:
              'على الكمبيوتر (Windows أو Mac)، اسحب الصور مباشرة من مجلداتك إلى الإطار المتقطع أو انقر لفتح نافذة الاختيار. وعلى الهاتف (Android أو iPhone)، اضغط على المربع واختر الصور من المعرض أو تطبيق الملفات. تعطي الصور الكبيرة الملتقطة بالهاتف نتائج أفضل عند تصغيرها بدلًا من تكبير الصور الصغيرة.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'حدد العرض والصيغة ثم غيّر الحجم',
        caption: 'الشكل ٢ — حقل العرض وقائمة الصيغة وزر تغيير الحجم.',
        alt: 'إعدادات تغيير حجم الصور مع تحديد العرض والصيغة وزر Resize.',
        summary:
          'أدخل العرض المطلوب بالبكسل واختر صيغة الإخراج المناسبة، ثم انقر على زر Resize لإنشاء الصورة الجديدة داخل المتصفح.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'حافظ على قفل نسبة العرض إلى الارتفاع لمنع تشوّه الوجوه أو الشعارات.',
        callouts: [
          {
            id: 'width-input',
            pointerLabel: 'العرض المطلوب',
            explanation:
              'اكتب العرض الدقيق بالبكسل مثل 1080 لمنشورات إنستغرام أو 1280 لمصغّرات يوتيوب أو 800 لمرفقات البريد الإلكتروني. عند إبقاء قفل النسبة مفعّلًا يُحسب الارتفاع تلقائيًا حتى لا تتمدد الصورة. تجنب إدخال عرض أكبر من الأصل للحصول على أفضل حدة.',
          },
          {
            id: 'format-select',
            pointerLabel: 'صيغة الإخراج',
            explanation:
              'اختر الاحتفاظ بالصيغة الأصلية أو التحويل أثناء تغيير المقاس. استخدم JPG للصور والنماذج الرسمية، وWebP لتسريع صفحات الويب، وPNG للشعارات والأيقونات ذات الخلفية الشفافة. تُصدَّر صور GIF المتحركة كإطار واحد.',
          },
          {
            id: 'resize-btn',
            pointerLabel: 'تغيير الحجم',
            explanation:
              'انقر على هذا الزر لإعادة تحجيم جميع الصور محليًا عبر Canvas داخل المتصفح. تبقى ملفاتك الأصلية محفوظة دون تعديل على جهازك، ويمكنك تجربة أبعاد مختلفة في أي وقت.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'حمّل الصورة الجديدة',
        caption: 'الشكل ٣ — زر التحميل المباشر بجوار كل صورة.',
        alt: 'شاشة نتائج تغيير حجم الصور تشير إلى زر التحميل.',
        summary:
          'راجع الأبعاد الجديدة ثم اضغط على زر التحميل لحفظ الصورة على جهازك دون علامة مائية.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يمكنك استخدام ضاغط الصور بعدها لتقليل حجم الملف بالكيلوبايت.',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'تحميل الملف',
            explanation:
              'اضغط على زر التحميل لحفظ النسخة المعدّلة فورًا. على الكمبيوتر تجدها في مجلد التنزيلات (Downloads)، وعلى الهاتف افتح تطبيق الملفات أو تنزيلات المتصفح للوصول إليها ورفعها مباشرة في موقعك أو التطبيق المطلوب.',
          },
        ],
      },
    ],
  },
};
