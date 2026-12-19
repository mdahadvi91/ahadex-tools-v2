/**
 * Localized EN, BN, and AR editorial copy for the Favicon Generator visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Generate Favicons',
    intro:
      'Follow these three annotated screenshots from the real Favicon Generator to upload your logo, tune background and padding cleanly, and copy ready-to-paste HTML link tags for your site.',
    steps: [
      {
        stepNumber: 1,
        title: 'Upload Your Brand Logo or Icon',
        caption: 'Figure 1 — Drag a square PNG, SVG, JPG, or WebP logo into the generator.',
        alt: 'Favicon Generator upload screen highlighting the dashed logo dropzone.',
        summary:
          'Drop a high-resolution logo or click to browse your device. All icon sizes—ICO, PNG, Apple Touch Icon, and manifest assets—are rendered right in your browser.',
        proTipLabel: 'Pro tip',
        proTip:
          'A square 512×512 PNG or clean vector SVG produces the sharpest icons across Retina and mobile screens.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Upload Logo',
            explanation:
              'Click or drop your source logo file here to generate a full favicon suite.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Customize Background Mode and Padding',
        caption: 'Figure 2 — Fine-tune icon breathing room and transparent or solid backgrounds.',
        alt: 'Favicon Generator customization panel highlighting background selector and padding slider.',
        summary:
          'Pick transparent or solid color backgrounds so your icon looks crisp in both light and dark browser tabs, then slide padding to give mobile home screen icons balanced margins.',
        proTipLabel: 'Pro tip',
        proTip: 'Apple Touch Icons look cleanest with a solid background and 8–12% inner padding.',
        callouts: [
          {
            id: 'bg-mode-select',
            pointerLabel: 'Background Mode',
            explanation:
              'Switch between transparent, white, black, or custom brand background colors.',
          },
          {
            id: 'padding-slider',
            pointerLabel: 'Padding Slider',
            explanation:
              'Controls inner spacing around your logo inside every generated icon size.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Copy the HTML Head Snippet & Export Icons',
        caption: 'Figure 3 — Ready-to-paste HTML link tags matching your generated favicon bundle.',
        alt: 'Favicon Generator output panel pointing to the HTML head snippet code block.',
        summary:
          'Download the full ZIP bundle above, place the generated icons in your website root or public folder, and paste this exact HTML snippet inside your page <head> tag.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keep the generated web manifest link so Android and desktop browsers can install your site cleanly.',
        callouts: [
          {
            id: 'html-snippet',
            pointerLabel: 'HTML Link Tags',
            explanation:
              'Copy and paste these exact favicon and manifest tags inside your HTML <head>.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে Favicon তৈরি করবেন',
    intro:
      'আসল Favicon Generator-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে লোগো আপলোড করুন, ব্যাকগ্রাউন্ড ও প্যাডিং ঠিক করুন এবং ওয়েবসাইটের HTML কোড কপি করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'আপনার ব্র্যান্ড লোগো আপলোড করুন',
        caption: 'চিত্র ১ — বর্গাকার PNG, SVG, JPG বা WebP লোগো আপলোডের ড্রপজোন।',
        alt: 'Favicon Generator আপলোড স্ক্রিনে তীর দিয়ে দেখানো লোগো ড্রপজোন।',
        summary:
          'হাই-রেজোলিউশন লোগোটি ড্রপজোনে ছাড়ুন অথবা ক্লিক করে সিলেক্ট করুন। ICO, PNG ও Apple Touch Icon—সব সাইজ ব্রাউজারেই তৈরি হবে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'সবচেয়ে পরিষ্কার আইকনের জন্য 512×512 PNG অথবা ভেক্টর SVG ব্যবহার করুন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'লোগো আপলোড করুন',
            explanation: 'সম্পূর্ণ ফ্যাভিকন প্যাক তৈরি করতে এখানে ক্লিক করুন বা লোগো ড্রপ করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ব্যাকগ্রাউন্ড ও প্যাডিং সাজান',
        caption: 'চিত্র ২ — ট্রান্সপারেন্ট/সলিড ব্যাকগ্রাউন্ড ও প্যাডিং স্লাইডার।',
        alt: 'Favicon Generator কাস্টমাইজ প্যানেলে ব্যাকগ্রাউন্ড ও প্যাডিং চিহ্নিত করা হয়েছে।',
        summary:
          'লাইট ও ডার্ক ট্যাবে লোগো সুন্দর দেখাতে ব্যাকগ্রাউন্ড মোড বেছে নিন এবং চারপাশে সুন্দর ফাঁকা জায়গা রাখতে প্যাডিং স্লাইডার ঠিক করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'Apple Touch Icon-এর জন্য সলিড ব্যাকগ্রাউন্ড এবং 8–12% প্যাডিং দারুণ দেখায়।',
        callouts: [
          {
            id: 'bg-mode-select',
            pointerLabel: 'ব্যাকগ্রাউন্ড মোড',
            explanation: 'ট্রান্সপারেন্ট বা পছন্দের সলিড রঙ বেছে নিন।',
          },
          {
            id: 'padding-slider',
            pointerLabel: 'প্যাডিং স্লাইডার',
            explanation: 'লোগোর চারপাশের অভ্যন্তরীণ ফাঁকা জায়গা নিয়ন্ত্রণ করে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'HTML কোড কপি করে সাইটে বসান',
        caption: 'চিত্র ৩ — ওয়েবসাইটের <head> ট্যাগে বসানোর প্রস্তুত HTML কোড।',
        alt: 'Favicon Generator আউটপুট প্যানেলে HTML কোড ব্লক দেখানো হয়েছে।',
        summary:
          'ওপরের ZIP প্যাক ডাউনলোড করে ফাইলগুলো সাইটের রুট ফোল্ডারে রাখুন এবং এই HTML কোডটি আপনার <head> সেকশনে পেস্ট করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ম্যানিফেস্ট লিংকসহ পুরো কোডটি রাখলে মোবাইল ও ডেস্কটপে আইকন একদম সঠিকভাবে দেখায়।',
        callouts: [
          {
            id: 'html-snippet',
            pointerLabel: 'HTML লিংক কোড',
            explanation: 'আপনার ওয়েবসাইটের <head> ট্যাগে বসানোর জন্য কপি করুন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: إنشاء أيقونات Favicon',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لرفع شعارك وتخصيص الخلفية والهوامش ونسخ أكواد HTML الجاهزة لموقعك.',
    steps: [
      {
        stepNumber: 1,
        title: 'ارفع شعار موقعك',
        caption: 'الشكل ١ — منطقة رفع شعار PNG أو SVG أو JPG أو WebP مربع.',
        alt: 'شاشة رفع مولّد Favicon تشير إلى منطقة الإفلات.',
        summary:
          'اسحب شعارك عالي الدقة أو اختره من جهازك لتوليد جميع مقاسات ICO وPNG وApple Touch Icon محليًا في المتصفح.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'الشعار المربع 512×512 PNG أو ملف SVG يعطي أوضح نتيجة على جميع الشاشات.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'رفع الشعار',
            explanation: 'انقر أو أسقط ملف الشعار هنا لإنشاء حزمة الأيقونات كاملة.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'خصّص الخلفية والهوامش الداخلية',
        caption: 'الشكل ٢ — ضبط لون الخلفية وشريط التباعد الداخلي.',
        alt: 'لوحة تخصيص مولّد Favicon تشير إلى الخلفية والهوامش.',
        summary:
          'اختر خلفية شفافة أو صلبة ليناسب الشعار الأوضاع الفاتحة والداكنة، ثم عدّل الهوامش لتظهر الأيقونة متوازنة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تبدو أيقونات Apple Touch بأفضل شكل مع خلفية صلبة وهامش 8–12%.',
        callouts: [
          {
            id: 'bg-mode-select',
            pointerLabel: 'وضع الخلفية',
            explanation: 'بدّل بين الخلفية الشفافة أو الألوان الصلبة المناسبة لعلامتك.',
          },
          {
            id: 'padding-slider',
            pointerLabel: 'شريط الهوامش',
            explanation: 'يتحكم في المساحة الفارغة حول شعارك داخل الأيقونات.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'انسخ كود HTML لموقعك',
        caption: 'الشكل ٣ — وسوم HTML الجاهزة للصق داخل وسم <head>.',
        alt: 'لوحة مخرجات مولّد Favicon تشير إلى كتلة كود HTML.',
        summary:
          'حمّل ملف ZIP للأيقونات وضعه في جذر موقعك، ثم انسخ هذه الوسوم وضعها مباشرة داخل وسم <head> في صفحتك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'احتفظ برابط ملف manifest لضمان عرض الأيقونة بشكل صحيح على الهواتف والمتصفحات.',
        callouts: [
          {
            id: 'html-snippet',
            pointerLabel: 'وسوم HTML',
            explanation: 'انسخ هذه الوسوم وضعها داخل <head> لتفعيل جميع الأيقونات.',
          },
        ],
      },
    ],
  },
};
