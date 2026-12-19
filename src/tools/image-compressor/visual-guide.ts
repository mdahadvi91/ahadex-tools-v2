/**
 * Localized EN, BN, and AR editorial copy for the Image Compressor visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Compress Images',
    intro:
      'Use these three annotated screenshots from the real Image Compressor tool to load photos, tune output format and quality, and download smaller images right from your browser.',
    steps: [
      {
        stepNumber: 1,
        title: 'Drop or Pick Your Images',
        caption: 'Figure 1 — Batch dropzone for JPG, PNG, WebP, GIF, and AVIF files.',
        alt: 'Image Compressor upload screen pointing to the dashed file dropzone.',
        summary:
          'Drag one or multiple photos onto the dashed panel, or click to select files from your device. Compression runs entirely on your device using native Canvas and codec APIs.',
        proTipLabel: 'Pro tip',
        proTip:
          'Compress an entire gallery in one batch to save time and ensure consistent quality across pages.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Upload Images',
            explanation: 'Click here or drag image files onto the dropzone to queue them locally.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Tune Format, Quality, and Compress',
        caption: 'Figure 2 — Pick WebP/JPG/PNG format, set quality, and launch compression.',
        alt: 'Image Compressor settings highlighting format dropdown, quality slider, and Compress button.',
        summary:
          'Choose whether to keep the original format or convert to WebP/JPG for much smaller web payloads. Slide the quality level until file size and visual clarity balance well, then click Compress.',
        proTipLabel: 'Pro tip',
        proTip:
          'For blog hero photos and e-commerce thumbnails, WebP at 75–82% quality usually saves 40–70% with negligible visual change.',
        callouts: [
          {
            id: 'output-format',
            pointerLabel: 'Output Format',
            explanation: 'Select JPG, PNG, WebP, or original format for every compressed output.',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'Quality Slider',
            explanation:
              'Lower values shrink files faster; higher values retain finer texture detail.',
          },
          {
            id: 'compress-btn',
            pointerLabel: 'Compress Images',
            explanation: 'Runs batch browser compression and displays exact byte savings.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Download Compressed Files',
        caption: 'Figure 3 — One-click download beside your compressed result.',
        alt: 'Image Compressor result screen highlighting the Download button.',
        summary:
          'Verify the reduced file size listed on each result row, then click Download to save your optimized image immediately with zero watermarks.',
        proTipLabel: 'Pro tip',
        proTip:
          'Before publishing sensitive photos online, strip GPS and camera tags with Image Metadata Remover.',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'Download Image',
            explanation: 'Saves the freshly compressed image file directly to your device.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবি কমপ্রেস করবেন',
    intro:
      'আসল Image Compressor টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে ছবি আপলোড করুন, কোয়ালিটি ও ফরম্যাট ঠিক করুন এবং হালকা সাইজের ছবি ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ছবি ড্রপ বা নির্বাচন করুন',
        caption: 'চিত্র ১ — JPG, PNG, WebP ও AVIF একসাথে লোড করার ড্রপজোন।',
        alt: 'Image Compressor আপলোড স্ক্রিনে তীর দিয়ে দেখানো ইমেজ ড্রপজোন।',
        summary:
          'এক বা একাধিক ছবি ড্র্যাগ করে ড্যাশড বক্সে ছাড়ুন অথবা ক্লিক করে সিলেক্ট করুন। সব প্রসেসিং আপনার ব্রাউজারেই সম্পন্ন হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'একসাথে অনেকগুলো ছবি ব্যাচে কমপ্রেস করলে সব ছবির কোয়ালিটি সমান থাকে।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি আপলোড বক্স',
            explanation: 'কমপ্রেস করার জন্য ছবি বেছে নিতে বা ড্রপ করতে এখানে ক্লিক করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ফরম্যাট ও কোয়ালিটি সেট করে কমপ্রেস করুন',
        caption: 'চিত্র ২ — আউটপুট ফরম্যাট, কোয়ালিটি স্লাইডার ও Compress বাটন।',
        alt: 'Image Compressor সেটিংসে ফরম্যাট, কোয়ালিটি স্লাইডার ও Compress বাটন দেখানো হয়েছে।',
        summary:
          'ফাইলের সাইজ বেশি কমাতে WebP বা JPG বেছে নিন, স্লাইডারে কোয়ালিটি ঠিক করুন এবং Compress বাটনে ক্লিক করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ওয়েবসাইটের ছবির জন্য 75–82% কোয়ালিটিতে WebP ব্যবহার করলে মান ঠিক রেখেই বড় সাইজ কমে।',
        callouts: [
          {
            id: 'output-format',
            pointerLabel: 'আউটপুট ফরম্যাট',
            explanation: 'JPG, PNG, WebP অথবা মূল ফরম্যাট এখান থেকে বেছে নিন।',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'কোয়ালিটি স্লাইডার',
            explanation: 'বামে নিলে সাইজ বেশি কমে, ডানে নিলে ডিটেইল বেশি থাকে।',
          },
          {
            id: 'compress-btn',
            pointerLabel: 'Compress বাটন',
            explanation: 'ব্রাউজারেই কমপ্রেশন শুরু করে কত শতাংশ সাইজ কমেছে তা দেখায়।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'কমপ্রেস করা ছবি ডাউনলোড করুন',
        caption: 'চিত্র ৩ — ফলাফলের পাশে সরাসরি ডাউনলোড বাটন।',
        alt: 'Image Compressor রেজাল্ট স্ক্রিনে ডাউনলোড বাটন দেখানো হয়েছে।',
        summary: 'নতুন ফাইলের সাইজ দেখে Download বাটনে ক্লিক করে ওয়াটারমার্ক ছাড়াই ছবিটি সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ছবি শেয়ার করার আগে GPS বা ক্যামেরা তথ্য মুছতে Image Metadata Remover ব্যবহার করুন।',
        callouts: [
          {
            id: 'download-btn',
            pointerLabel: 'ছবি ডাউনলোড',
            explanation: 'কমপ্রেস হওয়া ফাইলটি সরাসরি আপনার ডিভাইসে সংরক্ষণ করে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: ضغط الصور بجودة عالية',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لرفع صورك وضبط الصيغة ومستوى الجودة وتحميل النسخ الأصغر مباشرة من المتصفح.',
    steps: [
      {
        stepNumber: 1,
        title: 'اسحب الصور أو اخترها',
        caption: 'الشكل ١ — منطقة رفع صور JPG وPNG وWebP وAVIF دفعة واحدة.',
        alt: 'شاشة رفع ضغط الصور تشير إلى منطقة الإفلات.',
        summary:
          'اسحب صورة أو عدة صور إلى الإطار المتقطع أو انقر لاختيارها من جهازك. تتم المعالجة بالكامل محليًا.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اضغط عدة صور في دفعة واحدة لتوفير الوقت والحفاظ على تناسق الجودة.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'رفع الصور',
            explanation: 'انقر أو أسقط ملفات الصور هنا لإضافتها إلى قائمة الضغط.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'اضبط الصيغة والجودة ثم اضغط',
        caption: 'الشكل ٢ — اختيار الصيغة وشريط الجودة وزر الضغط.',
        alt: 'إعدادات ضغط الصور تشير إلى الصيغة وشريط الجودة وزر الضغط.',
        summary:
          'اختر صيغة الإخراج مثل WebP أو JPG وحرّك شريط الجودة لتحقيق التوازن المثالي بين الحجم والوضوح، ثم اضغط على زر الضغط.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'صيغة WebP بجودة 75–82% ممتازة لتسريع مواقع الويب دون فرق بصري ملحوظ.',
        callouts: [
          {
            id: 'output-format',
            pointerLabel: 'صيغة الإخراج',
            explanation: 'اختر JPG أو PNG أو WebP أو الاحتفاظ بالصيغة الأصلية.',
          },
          {
            id: 'quality-slider',
            pointerLabel: 'شريط الجودة',
            explanation: 'القيم الأقل تقلل الحجم أكثر والقيم الأعلى تحفظ تفاصيل أدق.',
          },
          {
            id: 'compress-btn',
            pointerLabel: 'ضغط الصور',
            explanation: 'يشغّل الضغط المحلي ويعرض مقدار التوفير في الحجم.',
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
            explanation: 'يحفظ الصورة المضغوطة مباشرة على جهازك.',
          },
        ],
      },
    ],
  },
};
