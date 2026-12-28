/**
 * Localized EN, BN, and AR editorial copy for the Favicon Generator visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Generate Favicons',
    intro:
      'Follow these three annotated screenshots from the real Favicon Generator to upload your logo from a phone or laptop, tune background and padding cleanly, and copy ready-to-paste HTML link tags for your site.',
    steps: [
      {
        stepNumber: 1,
        title: 'Upload Your Brand Logo or Icon',
        caption: 'Figure 1 — Drag a square PNG, SVG, JPG, or WebP logo into the generator.',
        alt: 'Favicon Generator upload screen highlighting the dashed logo dropzone.',
        summary:
          'Drop a high-resolution logo or click to browse your device. Every icon size—ICO, PNG, Apple Touch Icon, and manifest assets—is rendered directly in your browser.',
        proTipLabel: 'Pro tip',
        proTip:
          'A square 512×512 PNG or clean vector SVG produces the sharpest edges across Retina displays, browser tabs, and mobile home screens.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Upload Logo',
            explanation:
              'On a laptop or desktop, drag your logo PNG, SVG, JPG, or WebP directly from your design folder into this dashed box, or click to select it. On a phone or tablet, tap here to pick the file from Photos or Files. Use a simple, high-contrast square mark without tiny text because browser tabs display favicons at only 16×16 pixels.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Customize Background Mode and Padding',
        caption: 'Figure 2 — Fine-tune icon breathing room and transparent or solid backgrounds.',
        alt: 'Favicon Generator customization panel highlighting background selector and padding slider.',
        summary:
          'Pick transparent or solid color backgrounds so your icon stays legible in both light and dark browser tabs, then slide padding to give mobile home-screen icons balanced margins.',
        proTipLabel: 'Pro tip',
        proTip:
          'Apple Touch Icons (180×180) look cleanest with a solid background color and 8–12% inner padding so rounded iOS corners never clip your logo.',
        callouts: [
          {
            id: 'bg-mode-select',
            pointerLabel: 'Background Mode',
            explanation:
              'Switch between transparent, pure white, dark, or a custom brand hex color. Dark logos disappear on dark browser tabs when left transparent—if your mark is black, choose a white or brand-tinted background so it remains visible everywhere, especially on Google search results and iPhone home screens.',
          },
          {
            id: 'padding-slider',
            pointerLabel: 'Padding Slider',
            explanation:
              'Drag right to add breathing room around your icon and left to make the logo fill more of the canvas. For browser tabs, 0–6% keeps tiny marks bold and readable; for Android adaptive icons and Apple Touch Icons, 8–14% prevents corners or circles from cutting off edges.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Copy the HTML Head Snippet & Export Icons',
        caption: 'Figure 3 — Ready-to-paste HTML link tags matching your generated favicon bundle.',
        alt: 'Favicon Generator output panel pointing to the HTML head snippet code block.',
        summary:
          'Download the full ZIP bundle above, extract the generated icons into your website root or public folder, and paste this exact HTML snippet inside your page <head> tag.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keep the generated web manifest link so Android and desktop Chrome browsers display the right icon and theme color when visitors pin your site.',
        callouts: [
          {
            id: 'html-snippet',
            pointerLabel: 'HTML Link Tags',
            explanation:
              'Highlight and copy these exact <link> tags, then paste them inside the <head> section of your index.html, WordPress theme header, or Next.js layout file. After uploading the extracted icon files to your site root, clear your browser cache (or open an incognito tab) to verify the updated icon appears in the tab bar.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে Favicon তৈরি করবেন',
    intro:
      'আসল Favicon Generator-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে লোগো আপলোড করুন, ব্যাকগ্রাউন্ড ও প্যাডিং ঠিক করুন এবং ওয়েবসাইটের HTML কোড কপি করুন।',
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
            explanation:
              'ল্যাপটপ বা ডেস্কটপে ফোল্ডার থেকে আপনার PNG, SVG, JPG বা WebP লোগোটি টেনে এনে এখানে ছাড়ুন বা ক্লিক করে সিলেক্ট করুন। মোবাইলে ট্যাপ করে Photos বা Files অ্যাপ থেকে বেছে নিন। ব্রাউজার ট্যাবে আইকনটি মাত্র 16×16 পিক্সেলে দেখায় বলে ছোট লেখার বদলে পরিষ্কার বর্গাকার লোগো ব্যবহার করলে সবচেয়ে ভালো ফলাফল পাবেন।',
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
            explanation:
              'ট্রান্সপারেন্ট, সাদা, কালো অথবা আপনার ব্র্যান্ডের রঙ এখান থেকে বেছে নিন। আপনার লোগো যদি কালো রঙের হয়, তবে ডার্ক মোড ব্রাউজার ট্যাবে ট্রান্সপারেন্ট রাখলে তা দেখা যাবে না—সেক্ষেত্রে সাদা বা হালকা ব্যাকগ্রাউন্ড দিলে Google সার্চ ও iPhone হোম স্ক্রিন সব জায়গায় পরিষ্কার দেখাবে।',
          },
          {
            id: 'padding-slider',
            pointerLabel: 'প্যাডিং স্লাইডার',
            explanation:
              'স্লাইডার ডানে নিলে লোগোর চারপাশে ফাঁকা জায়গা বাড়ে এবং বামে রাখলে লোগোটি বড় দেখায়। ব্রাউজার ট্যাবের জন্য ০–৬% এবং Android/iPhone হোম স্ক্রিন আইকনের জন্য ৮–১৪% প্যাডিং রাখলে কোণা কেটে যাওয়ার ভয় থাকে না।',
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
            explanation:
              'এই <link> ট্যাগগুলো কপি করে আপনার ওয়েবসাইটের index.html, WordPress হেডার বা লেআউট ফাইলের <head> অংশে পেস্ট করুন। ZIP থেকে বের করা আইকন ফাইলগুলো public বা root ফোল্ডারে আপলোড করার পর ইনকগনিটো ট্যাব খুলে চেক করুন নতুন ফ্যাভিকন ঠিকমতো দেখাচ্ছে কিনা।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: إنشاء أيقونات Favicon',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لرفع شعارك من الهاتف أو الكمبيوتر وتخصيص الخلفية والهوامش ونسخ أكواد HTML الجاهزة لموقعك.',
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
            explanation:
              'على الكمبيوتر اسحب شعارك بصيغة PNG أو SVG أو JPG أو WebP إلى هذا الإطار أو انقر لاختياره. وعلى الهاتف اضغط لاختياره من الصور أو الملفات. يُفضَّل استخدام رمز مربع واضح دون نصوص صغيرة لأن علامة التبويب تعرض الأيقونة بحجم 16×16 بكسل فقط.',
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
            explanation:
              'بدّل بين الخلفية الشفافة أو البيضاء أو الداكنة أو لون علامتك. إذا كان شعارك داكنًا، فإن الخلفية الشفافة قد تخفيه في الوضع الليلي للمتصفح؛ اختر خلفية فاتحة ليبقى واضحًا في تبويبات المتصفح ونتائج بحث Google.',
          },
          {
            id: 'padding-slider',
            pointerLabel: 'شريط الهوامش',
            explanation:
              'حرّك الشريط لليمين لإضافة مساحة مريحة حول الشعار ولليسار لتكبيره داخل الإطار. النسبة 0–6% تناسب علامات التبويب و8–14% تحمي حواف أيقونات Android وApple Touch من القص.',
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
            explanation:
              'انسخ وسوم <link> هذه والصقها داخل قسم <head> في ملف index.html أو قالب موقعك، وبعد رفع ملفات الأيقونات إلى المجلد الرئيسي جرّب فتح الموقع في نافذة تصفح متخفٍّ للتأكد من ظهور الأيقونة الجديدة.',
          },
        ],
      },
    ],
  },
};
