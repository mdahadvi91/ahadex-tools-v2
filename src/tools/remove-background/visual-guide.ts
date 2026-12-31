/**
 * Localized EN, BN, and AR editorial copy for the 6-step Remove Background
 * Fullscreen Cutout Studio visual guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Remove Image Backgrounds',
    intro:
      'Follow these six annotated screenshots from the live Cutout Studio to upload a photo, inspect the local AI cutout, touch up edges with Erase and Restore brushes, compare before/after splits, swap backdrop colors, and export transparent PNG or solid-background files.',
    steps: [
      {
        stepNumber: 1,
        title: 'Upload a Photo or Try the Sample Studio Shot',
        caption:
          'Figure 1 — Obsidian upload card with direct Choose Photo and instant demo launch.',
        alt: 'Remove Background upload screen highlighting Choose Photo and Try Sample Photo buttons.',
        summary:
          'Drop a JPG, JPEG, PNG, or WebP file into the workspace to run U²-Netp AI locally, or click Try Sample Photo to explore the fullscreen Cutout Studio instantly.',
        proTipLabel: 'Pro tip',
        proTip:
          'Clear contrast between your subject and wall or tabletop background gives the cleanest automatic cutout right away.',
        callouts: [
          {
            id: 'upload-btn',
            pointerLabel: 'Choose Photo',
            explanation:
              'Click Choose Photo (or drop a file anywhere inside the dashed frame) to pick a portrait, product shot, or graphic from your phone or computer. All pixel decoding and AI segmentation stay 100% inside your browser tab.',
          },
          {
            id: 'sample-btn',
            pointerLabel: 'Try Sample Photo',
            explanation:
              'Want to test the brushes, backdrop colors, and History panel before choosing your own photo? Click Try Sample Photo to launch the fullscreen Cutout Studio instantaneously with a pre-built camera sample.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Inspect the Cutout Inside the Fullscreen Studio',
        caption: 'Figure 2 — Transparent checkerboard canvas with minimizable History badge.',
        alt: 'Fullscreen Cutout Studio showing the camera subject isolated on a dark checkerboard with History badge in the corner.',
        summary:
          'Your isolated subject opens immediately in a distraction-free fullscreen studio over a crisp transparency checkerboard so you can spot leftover fringes or faint halos.',
        proTipLabel: 'Pro tip',
        proTip:
          'Tap the Light/Dark toggle in the top bar anytime if checking dark hair or black products against a brighter canvas feels easier.',
        callouts: [
          {
            id: 'cutout-canvas',
            pointerLabel: 'Cutout Canvas',
            explanation:
              'Every visible checkerboard square represents genuine 0% alpha transparency—nothing is painted behind the subject unless you explicitly enable backdrop export later. On phones, pinch with two fingers to zoom in on fine corners.',
          },
          {
            id: 'history-badge',
            pointerLabel: 'History Badge',
            explanation:
              'Just like a desktop photo editor, the History panel stays neatly tucked away as a compact corner badge until you tap it to review past steps or switch export backdrops.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Refine Edges With Erase & Restore Brushes',
        caption: 'Figure 3 — Live circular brush cursor with instant Undo/Redo support.',
        alt: 'Cutout Studio with Erase brush active, visible circular cursor ring on the camera body, and enabled Undo button.',
        summary:
          'Use the Erase and Restore brushes in the bottom dock to remove stray background patches or bring back accidentally trimmed edges with soft or hard tips.',
        proTipLabel: 'Pro tip',
        proTip:
          'Switch between Soft and Hard brush tips and adjust the Brush slider (8–120 px) for hair edges versus crisp product corners.',
        callouts: [
          {
            id: 'erase-brush',
            pointerLabel: 'Erase Brush',
            explanation:
              'Drag directly over leftover background spots, chair legs, or shadows to erase them smoothly to true transparency. The live red ring mirrors your exact brush diameter on screen.',
          },
          {
            id: 'restore-brush',
            pointerLabel: 'Restore Brush',
            explanation:
              'Accidentally trimmed a strap, glass rim, or sleeve? Switch to Restore (green ring) and paint over the missing area to reveal the original untouched pixels immediately.',
          },
          {
            id: 'undo-btn',
            pointerLabel: 'Undo & Redo',
            explanation:
              'Every stroke creates a clean Undo snapshot automatically. Click Undo (or press Ctrl+Z / Cmd+Z) to step back without losing earlier work.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'Verify Details With the Split Compare Slider',
        caption: 'Figure 4 — Pixel-aligned Original vs. Cutout side-by-side split view.',
        alt: 'Cutout Studio compare view showing original studio photo on the left and transparent cutout on the right.',
        summary:
          'Toggle Compare in the top bar to slide smoothly between the untouched original photograph and your refined cutout at exact 1:1 alignment.',
        proTipLabel: 'Pro tip',
        proTip:
          'Drag the divider slowly across shoulders, camera straps, or product edges to verify no important detail vanished during segmentation.',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'Compare Toggle',
            explanation:
              'Click Compare anytime during editing to jump between live brush canvas mode and side-by-side Original vs. Cutout inspection.',
          },
          {
            id: 'compare-stage',
            pointerLabel: 'Split Stage',
            explanation:
              'Drag the white vertical handle directly on the photo—or use the accessible slider below—to inspect left (Original) versus right (Cutout) down to the exact pixel.',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'Swap Backdrop Colors & Optional Solid Export',
        caption: 'Figure 5 — Passport Blue backdrop preview with optional baked export toggle.',
        alt: 'Cutout Studio showing the Backdrop panel open with Blue swatch selected and Include selected backdrop color checked.',
        summary:
          'Preview your cutout against White, Black, Blue, Red, Green, Amber, or any custom hex color—and optionally bake that color directly into a PNG or JPG export.',
        proTipLabel: 'Pro tip',
        proTip:
          'Leave "Include selected backdrop color" unchecked for stickers and overlays; check it for pure white ecommerce product shots or blue passport photos.',
        callouts: [
          {
            id: 'backdrop-swatch',
            pointerLabel: 'Backdrop Colors',
            explanation:
              'Tap any swatch inside the Backdrop tab (or quick row along the bottom dock) to preview how your cutout sits on white, black, blue, or custom colors—with zero rectangular borders.',
          },
          {
            id: 'include-backdrop',
            pointerLabel: 'Include Backdrop',
            explanation:
              'When this box is checked, the export button switches from Transparent PNG to composited PNG or JPG with your chosen background color cleanly baked in.',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'Review History Steps & Download Your Cutout',
        caption:
          'Figure 6 — Recorded edit stack over pure white ecommerce backdrop with Download CTA.',
        alt: 'Cutout Studio over a white backdrop showing the expanded History panel with recorded steps and the Download button.',
        summary:
          'Open the History tab to jump back to any previous state (or click Reset Mask), then click Download to save your watermark-free image straight to your device.',
        proTipLabel: 'Pro tip',
        proTip:
          'Choose PNG when transparency matters; use JPG with a solid white or blue backdrop whenever a smaller upload file size is required.',
        callouts: [
          {
            id: 'history-panel',
            pointerLabel: 'History Stack',
            explanation:
              'Every AI cutout, Erase stroke, Restore stroke, and Edge Feather change is listed with its transparent pixel percentage. Click any row to restore that exact moment or press Reset Mask to start over.',
          },
          {
            id: 'download-btn',
            pointerLabel: 'Download',
            explanation:
              'Click Download to save your finished file locally with zero watermark and zero server upload. Click Done (×) anytime to close fullscreen and jump to Compress or Resize next.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবির ব্যাকগ্রাউন্ড রিমুভ ও পরিবর্তন করবেন',
    intro:
      'আসল কাটআউট স্টুডিওর নিচের ছয়টি চিহ্নিত স্ক্রিনশট দেখে ছবি আপলোড করুন, ইরেজ ও রিস্টোর ব্রাশ দিয়ে ধার নিখুঁত করুন, আগে/পরে তুলনা করুন, নীল বা সাদা ব্যাকগ্রাউন্ড বসান এবং স্বচ্ছ PNG ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ছবি বেছে নিন অথবা স্যাম্পল দিয়ে শুরু করুন',
        caption: 'চিত্র ১ — সরাসরি ছবি আপলোড ও দ্রুত স্যাম্পল স্টুডিও চালুর কার্ড।',
        alt: 'ব্যাকগ্রাউন্ড রিমুভার আপলোড স্ক্রিনে Choose Photo ও Try Sample Photo বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'নিজের JPG, JPEG, PNG বা WebP ছবি আপলোড করে লোকাল AI চালান, অথবা Try Sample Photo ক্লিক করে সাথে সাথে ফুলস্ক্রিন স্টুডিও দেখুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'মূল বিষয় ও পেছনের দেয়ালের রঙের পার্থক্য স্পষ্ট হলে AI প্রথমবারেই খুব পরিষ্কার কাটআউট দেয়।',
        callouts: [
          {
            id: 'upload-btn',
            pointerLabel: 'ছবি বেছে নিন',
            explanation:
              'ফোন বা কম্পিউটার থেকে ছবি বেছে নিতে এই বাটনে ক্লিক করুন অথবা ড্যাশড বক্সের ভেতরে ছবি ড্রপ করুন। সম্পূর্ণ প্রসেসিং আপনার ব্রাউজারেই হয়—সার্ভারে কিছুই পাঠানো হয় না।',
          },
          {
            id: 'sample-btn',
            pointerLabel: 'স্যাম্পল ছবি',
            explanation:
              'নিজের ছবি দেওয়ার আগেই ব্রাশ, আনডু/রিডু ও ব্যাকগ্রাউন্ড কালার পরীক্ষা করতে চাইলে Try Sample Photo বাটনে ক্লিক করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ফুলস্ক্রিন স্টুডিওতে কাটআউট যাচাই করুন',
        caption: 'চিত্র ২ — স্বচ্ছ চেকারবোর্ড ক্যানভাস ও মিনিমাইজ করা হিস্ট্রি ব্যাজ।',
        alt: 'ফুলস্ক্রিন কাটআউট স্টুডিওতে স্বচ্ছ চেকারবোর্ডের ওপর ক্যামেরার কাটআউট ও হিস্ট্রি ব্যাজ।',
        summary:
          'ছবি প্রক্রিয়া শেষ হলে সরাসরি ফুলস্ক্রিন কাটআউট স্টুডিও খুলে যায়, যেখানে স্বচ্ছ চেকারবোর্ডের ওপর প্রতিটি ধার স্পষ্টভাবে দেখা যায়।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'কালো পণ্য বা চুলের ধার ভালো করে দেখতে উপরের বার থেকে Light/Dark থিম বদলে নিন।',
        callouts: [
          {
            id: 'cutout-canvas',
            pointerLabel: 'কাটআউট ক্যানভাস',
            explanation:
              'চেকারবোর্ডের প্রতিটি ঘর মানে আসল স্বচ্ছ অংশ। মোবাইলে দুই আঙুল দিয়ে জুম করে সূক্ষ্ম ধার ভালোভাবে পরীক্ষা করতে পারবেন।',
          },
          {
            id: 'history-badge',
            pointerLabel: 'হিস্ট্রি ব্যাজ',
            explanation:
              'ডান কোণায় ছোট ব্যাজ আকারে হিস্ট্রি প্যানেল থাকে, যাতে কাজের সময় স্ক্রিন ফাঁকা থাকে। প্রয়োজনমতো ক্লিক করলেই প্যানেল খুলে যাবে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ইরেজ ও রিস্টোর ব্রাশ দিয়ে ধার নিখুঁত করুন',
        caption: 'চিত্র ৩ — লাইভ ব্রাশ রিং ও আনডু/রিডু সুবিধা।',
        alt: 'কাটআউট স্টুডিওতে ইরেজ ব্রাশ, রিস্টোর ব্রাশ ও সক্রিয় আনডু বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'নিচের বার থেকে Erase (মুছুন) অথবা Restore (ফেরান) ব্রাশ বেছে নিয়ে ছবির যেকোনো বাড়তি অংশ মুছুন বা ভুলবশত কেটে যাওয়া অংশ ফিরিয়ে আনুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'চুলের ধারের জন্য Soft টিপ এবং পণ্যের সোজা ধারের জন্য Hard টিপ ও ব্রাশ সাইজ (8–120 px) ব্যবহার করুন।',
        callouts: [
          {
            id: 'erase-brush',
            pointerLabel: 'ইরেজ ব্রাশ',
            explanation:
              'পেছনের কোনো ছায়া বা বাড়তি অংশ থেকে গেলে Erase ব্রাশ দিয়ে সরাসরি আঙুল বা মাউস ঘুরিয়ে মুছে ফেলুন।',
          },
          {
            id: 'restore-brush',
            pointerLabel: 'রিস্টোর ব্রাশ',
            explanation:
              'ভুলে জামা, হাত বা পণ্যের অংশ কেটে গেলে Restore (সবুজ রিং) নিয়ে ঘষে মূল পিক্সেল ফিরিয়ে আনুন।',
          },
          {
            id: 'undo-btn',
            pointerLabel: 'আনডু ও রিডু',
            explanation:
              'বেশি মুছে ফেললে উপরের Undo বাটন (অথবা Ctrl+Z) চেপে আগের অবস্থায় ফিরতে পারবেন।',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'আগে/পরে স্লাইডার দিয়ে মিলিয়ে দেখুন',
        caption: 'চিত্র ৪ — পিক্সেল-মিলানো Original বনাম Cutout তুলনা।',
        alt: 'কাটআউট স্টুডিওর তুলনা মোডে বামে আসল ছবি ও ডানে স্বচ্ছ কাটআউট।',
        summary:
          'উপরের Compare বাটনে ক্লিক করে আসল ছবি ও কাটআউট পাশাপাশি টেনে দেখুন কোনো দরকারি অংশ বাদ পড়েছে কিনা।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'স্লাইডার ধীরে ধীরে কাঁধ বা পণ্যের কোণা দিয়ে টানলে ধারগুলো নিখুঁত হয়েছে কিনা সহজেই বোঝা যায়।',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'তুলনা বাটন',
            explanation:
              'এডিট করার যেকোনো সময় Compare বাটনে ক্লিক করে মূল ছবি ও কাটআউটের পার্থক্য যাচাই করুন।',
          },
          {
            id: 'compare-stage',
            pointerLabel: 'তুলনা স্টেজ',
            explanation:
              'সাদা হ্যান্ডেলটি ডানে-বামে টেনে (অথবা নিচের স্লাইডার সরিয়ে) আগে ও পরের দৃশ্য নিখুঁতভাবে মিলিয়ে দেখুন।',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'পাসপোর্ট নীল, সাদা বা কাস্টম ব্যাকগ্রাউন্ড দিন',
        caption: 'চিত্র ৫ — ব্যাকগ্রাউন্ড রঙ পরিবর্তন ও রঙসহ এক্সপোর্ট অপশন।',
        alt: 'হিস্ট্রি প্যানেলের ব্যাকগ্রাউন্ড ট্যাবে নীল রঙ ও রঙসহ সেভ করার চেকবক্স।',
        summary:
          'সাদা, কালো, নীল, লাল, সবুজ বা যেকোনো কাস্টম রঙে প্রিভিউ দেখুন এবং চাইলে সেই রঙসহ PNG বা JPG ফাইল সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'স্টিকার বা ডিজাইনের জন্য চেকবক্সটি বন্ধ রাখুন; আর পাসপোর্ট বা ই-কমার্স ছবির জন্য চালু করে রঙসহ ডাউনলোড করুন।',
        callouts: [
          {
            id: 'backdrop-swatch',
            pointerLabel: 'ব্যাকগ্রাউন্ড রঙ',
            explanation:
              'নীল, সাদা, কালো বা যেকোনো রঙ বাছলেই পুরো ক্যানভাস জুড়ে কোনো বর্ডার ছাড়াই আসল স্টুডিও প্রিভিউ দেখা যাবে।',
          },
          {
            id: 'include-backdrop',
            pointerLabel: 'রঙসহ সেভ করুন',
            explanation:
              'এই অপশনটি চালু করলে ডাউনলোড করা ছবিটি স্বচ্ছ না হয়ে নির্বাচিত ব্যাকগ্রাউন্ড রঙসহ PNG বা JPG হিসেবে সেভ হবে।',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'হিস্ট্রি দেখে ওয়াটারমার্কবিহীন ফাইল ডাউনলোড করুন',
        caption: 'চিত্র ৬ — সাদা ব্যাকগ্রাউন্ডে হিস্ট্রি তালিকা ও ডাউনলোড বাটন।',
        alt: 'সাদা ব্যাকগ্রাউন্ডের ওপর খোলা হিস্ট্রি প্যানেল ও উপরের ডাউনলোড বাটন।',
        summary:
          'হিস্ট্রি ট্যাবে প্রতিটি পরিবর্তন তালিকাভুক্ত থাকে। যেকোনো ধাপে ফিরে যান বা Download ক্লিক করে ফাইলটি ডিভাইসে সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'স্বচ্ছ ব্যাকগ্রাউন্ড চাইলে PNG নিন, আর ছোট ফাইল সাইজে সাদা/নীল ব্যাকগ্রাউন্ডের জন্য JPG ব্যবহার করুন।',
        callouts: [
          {
            id: 'history-panel',
            pointerLabel: 'হিস্ট্রি তালিকা',
            explanation:
              'প্রতিটি AI কাটআউট, ইরেজ, রিস্টোর ও এজ ফেদার ধাপ এখানে জমা থাকে। যেকোনো সারিতে ক্লিক করে আগের অবস্থায় ফিরতে পারবেন।',
          },
          {
            id: 'download-btn',
            pointerLabel: 'ডাউনলোড বাটন',
            explanation:
              'কোনো ওয়াটারমার্ক ছাড়াই ছবিটি সরাসরি সেভ করতে এখানে ক্লিক করুন। কাজ শেষে Done (×) চেপে কমপ্রেস বা রিসাইজ টুলে যেতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: إزالة وتغيير خلفية الصور بالذكاء الاصطناعي',
    intro:
      'اتبع لقطات الشاشة الست من استوديو القص الفعلي لرفع صورتك وتفريغ الخلفية محلياً وتعديل الحواف بفرش المسح والاستعادة والمقارنة قبل وبعد وتغيير لون الخلفية وحفظ ملف PNG شفاف.',
    steps: [
      {
        stepNumber: 1,
        title: 'اختر صورتك أو جرّب الصورة التجريبية',
        caption: 'الشكل ١ — بطاقة الرفع الداكنة مع خيار التجربة الفورية.',
        alt: 'شاشة رفع الصور مع تحديد زري اختيار الصورة وتجربة الصورة التجريبية.',
        summary:
          'أفلت صورة بصيغة JPG أو JPEG أو PNG أو WebP لتشغيل نموذج U²-Netp محلياً، أو اضغط تجربة صورة تجريبية لفتح الاستوديو فوراً.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'التباين الواضح بين العنصر والخلفية يمنحك قصاً تلقائياً أنظف من المرة الأولى.',
        callouts: [
          {
            id: 'upload-btn',
            pointerLabel: 'اختر صورة',
            explanation:
              'انقر لاختيار صورة شخصية أو منتج من جهازك أو أسقط الملف داخل الإطار المتقطع. تتم المعالجة بالكامل داخل متصفحك دون رفع أي صورة إلى الخادم.',
          },
          {
            id: 'sample-btn',
            pointerLabel: 'صورة تجريبية',
            explanation:
              'اضغط هنا لتجربة فرش المسح والاستعادة وألوان الخلفية ولوحة السجل مباشرة قبل استخدام صورتك الخاصة.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'افحص القص داخل استوديو ملء الشاشة',
        caption: 'الشكل ٢ — خلفية الشفافية الشطرنجية مع شارة السجل القابلة للتصغير.',
        alt: 'استوديو القص بملء الشاشة يعرض العنصر المعزول فوق شبكة الشفافية مع شارة السجل.',
        summary:
          'يُفتح العنصر المعزول مباشرة في استوديو بملء الشاشة فوق شبكة شفافة واضحة لتفحص الحواف والتأكد من نظافة العزل.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'يمكنك التبديل بين الوضع الداكن والفاتح في الشريط العلوي لفحص العناصر الداكنة أو الشعر بوضوح أكبر.',
        callouts: [
          {
            id: 'cutout-canvas',
            pointerLabel: 'لوحة القص',
            explanation:
              'تمثل مربعات الشبكة شفافية حقيقية بنسبة 100%. على الهاتف يمكنك التقريب بإصبعين لفحص أدق تفاصيل الحواف.',
          },
          {
            id: 'history-badge',
            pointerLabel: 'شارة السجل',
            explanation:
              'تظل لوحة السجل مطوية في الزاوية كشارة أنيقة لإبقاء مساحة الرسم واسعة، ويمكنك فتحها بنقرة واحدة متى احتجت إليها.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'عدّل الحواف بفرش المسح والاستعادة',
        caption: 'الشكل ٣ — مؤشر الفرشاة الحي مع زر التراجع والإعادة الفوري.',
        alt: 'استوديو القص مع تفعيل فرشاة المسح وإظهار حلقة الفرشاة وزر التراجع.',
        summary:
          'استخدم فرشاة المسح (Erase) لإزالة بقايا الخلفية أو فرشاة الاستعادة (Restore) لإظهار أي جزء اقتُطع بالخطأ بحافة ناعمة أو حادة.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'استخدم حافة ناعمة لتفاصيل الشعر وحافة حادة لحواف المنتجات، مع ضبط الحجم من 8 إلى 120 بكسل.',
        callouts: [
          {
            id: 'erase-brush',
            pointerLabel: 'فرشاة المسح',
            explanation:
              'مرّر الفرشاة فوق أي بقايا أو ظلال خلفية غير مرغوب بها لمسحها إلى شفافية كاملة. تُظهر الحلقة الحمراء الحجم الفعلي للفرشاة.',
          },
          {
            id: 'restore-brush',
            pointerLabel: 'فرشاة الاستعادة',
            explanation:
              'إذا مسحت جزءاً من العنصر عن طريق الخطأ، اختر الاستعادة (الحلقة الخضراء) وامسح فوقه لإرجاع البكسلات الأصلية فوراً.',
          },
          {
            id: 'undo-btn',
            pointerLabel: 'تراجع وإعادة',
            explanation:
              'يُحفظ كل تمرير كخطوة مستقلة؛ اضغط تراجع أو استخدم Ctrl+Z للعودة عن آخر تعديل في أي وقت.',
          },
        ],
      },
      {
        stepNumber: 4,
        title: 'تحقق من الدقة عبر شريط المقارنة',
        caption: 'الشكل ٤ — مقارنة مطابقة بكسل ببكسل بين الأصل والقص.',
        alt: 'وضع المقارنة في استوديو القص يعرض الصورة الأصلية يساراً والصورة المعزولة يميناً.',
        summary:
          'اضغط زر المقارنة في الشريط العلوي لتسحب الفاصل بين الصورة الأصلية والنتيجة المعزولة بتطابق كامل.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'حرّك الفاصل ببطء عبر الحواف الدقيقة للتأكد من عدم فقدان أي تفصيلة مهمة أثناء العزل.',
        callouts: [
          {
            id: 'compare-toggle',
            pointerLabel: 'زر المقارنة',
            explanation: 'بدّل بين وضع الرسم والمقارنة المباشرة في أي لحظة أثناء التعديل.',
          },
          {
            id: 'compare-stage',
            pointerLabel: 'منصة المقارنة',
            explanation:
              'اسحب المقبض الأبيض يميناً ويساراً أو استخدم الشريط أسفل الصورة لمقارنة الأصل بالقص بدقة عالية.',
          },
        ],
      },
      {
        stepNumber: 5,
        title: 'تغيير لون الخلفية والتصدير الاختياري بها',
        caption: 'الشكل ٥ — معاينة خلفية زرقاء مع خيار تضمين اللون في الحفظ.',
        alt: 'لوحة الخلفية مفتوحة مع اختيار اللون الأزرق وتفعيل تضمين لون الخلفية.',
        summary:
          'معاينة العنصر على أبيض أو أسود أو أزرق أو أحمر أو أخضر أو لون مخصص، مع إمكانية حفظ اللون داخل ملف PNG أو JPG.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'اترك خيار تضمين الخلفية غير مفعّل للملصقات الشفافة، وفعّله لصور المنتجات البيضاء أو صور الهوية الزرقاء.',
        callouts: [
          {
            id: 'backdrop-swatch',
            pointerLabel: 'ألوان الخلفية',
            explanation:
              'انقر أي لون داخل تبويب الخلفية لمعاينة صورتك فوق خلفية متجانسة دون أي إطارات أو حدود مزعجة.',
          },
          {
            id: 'include-backdrop',
            pointerLabel: 'تضمين الخلفية',
            explanation:
              'عند تفعيل هذا الخيار، يتحول الحفظ من PNG شفاف إلى ملف PNG أو JPG يتضمن لون الخلفية المختار.',
          },
        ],
      },
      {
        stepNumber: 6,
        title: 'راجع السجل وحمّل صورتك بدون علامة مائية',
        caption: 'الشكل ٦ — قائمة التعديلات فوق خلفية بيضاء جاهزة للتصدير.',
        alt: 'خلفية بيضاء نظيفة مع لوحة السجل المفتوحة وزر التنزيل.',
        summary:
          'تصفّح جميع خطواتك في تبويب السجل أو اضغط تنزيل لحفظ الصورة عالية الدقة على جهازك مباشرة.',
        proTipLabel: 'نصيحة احترافية',
        proTip:
          'اختر PNG للحفاظ على الشفافية، أو JPG مع خلفية بيضاء أو زرقاء للحصول على حجم ملف أصغر.',
        callouts: [
          {
            id: 'history-panel',
            pointerLabel: 'قائمة السجل',
            explanation:
              'تسجّل اللوحة كل خطوة قص ومسح واستعادة وتنعيم حواف مع نسبة الشفافية؛ انقر أي صف للعودة إليه فوراً.',
          },
          {
            id: 'download-btn',
            pointerLabel: 'زر التنزيل',
            explanation:
              'انقر لتنزيل الملف فوراً دون علامة مائية أو رفع للخادم. اضغط (×) لإغلاق الاستوديو والانتقال لضغط أو تغيير حجم الصورة.',
          },
        ],
      },
    ],
  },
};
