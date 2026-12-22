/**
 * Localized EN, BN, and AR editorial copy for the Color Picker visual step-by-step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Pick Colors & Check WCAG Contrast',
    intro:
      'Follow these three real screenshots from the Color Picker wizard to pick or sample a hex color, inspect color harmonies and WCAG 2.2 contrast ratios, and export clean code or swatch cards on the final step.',
    steps: [
      {
        stepNumber: 1,
        title: 'Step 1 — Pick a Color or Sample From a Photo',
        caption:
          'Figure 1 — Synchronized HEX, RGB, HSL, HSV, CMYK controls and optional photo eyedropper.',
        alt: 'Color Picker Step 1 showing the hex color selector, sliders, and photo eyedropper panel.',
        summary:
          'Choose a hue with the native color input, type any 3- or 6-digit hex code, fine-tune RGB/HSL sliders, or upload a photo locally to click pixels and view 6 dominant colors.',
        proTipLabel: 'Pro tip',
        proTip:
          'On desktop Chrome or Edge, click Screen Eyedropper to pick any pixel outside your browser tab.',
        callouts: [
          {
            id: 'hex-input-panel',
            pointerLabel: 'HEX / RGB / HSL Sync',
            explanation:
              'Edit any color field and watch every other format update instantaneously.',
          },
          {
            id: 'photo-sampler',
            pointerLabel: 'Photo Eyedropper',
            explanation:
              'Optionally drop a photo to click exact pixels and extract 6 dominant swatches.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Step 2 — Explore Harmonies & Check WCAG 2.2 Contrast',
        caption:
          'Figure 2 — Five color-theory harmonies, 9-step scale, and live AA/AAA contrast ratings.',
        alt: 'Color Picker Step 2 showing color harmonies, tint-to-shade scale, and WCAG contrast checker.',
        summary:
          'Review complementary, analogous, triadic, split-complementary, and tetradic schemes plus a 9-step scale, and test foreground/background text legibility against W3C WCAG 2.2 thresholds.',
        proTipLabel: 'Pro tip',
        proTip: 'Click any harmony swatch to make it your new active brand color immediately.',
        callouts: [
          {
            id: 'harmonies-grid',
            pointerLabel: 'Harmonies & 50–900 Scale',
            explanation:
              'Five balanced schemes and a full tint-to-shade ramp generated from your hue.',
          },
          {
            id: 'wcag-checker',
            pointerLabel: 'WCAG 2.2 Contrast',
            explanation:
              'Checks AA Normal (4.5:1), AA Large (3:1), AAA Normal (7:1), and AAA Large (4.5:1).',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Step 3 — Export Code & Download Swatch Card',
        caption: 'Figure 3 — All copy and download options live cleanly on the final step.',
        alt: 'Color Picker Step 3 export screen with CSS, Tailwind v4, JSON, SVG, and PNG swatch downloads.',
        summary:
          'Once your palette and contrast pass review, copy CSS variables, Tailwind v4 @theme tokens, or JSON—or download crisp SVG and PNG swatch cards.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use Tailwind v4 @theme for modern stylesheets or PNG swatch cards for client brand decks.',
        callouts: [
          {
            id: 'export-downloads',
            pointerLabel: 'Final Exports & Downloads',
            explanation:
              'Copy CSS/Tailwind/JSON or download SVG/PNG swatch cards strictly on Step 3.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে রঙ বাছাই ও WCAG কনট্রাস্ট চেক করবেন',
    intro:
      'আসল ৩-ধাপের Color Picker উইজার্ডের এই স্ক্রিনশটগুলো দেখে হেক্স রঙ বাছাই, ছবি থেকে রঙ নেওয়া, কালার হারমনি ও WCAG কনট্রাস্ট পরীক্ষা এবং শেষ ধাপে ফাইল ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'ধাপ ১ — রঙ বাছাই করুন বা ছবি থেকে নিন',
        caption: 'চিত্র ১ — HEX, RGB, HSL, HSV, CMYK ও অপশনাল ফটো আইড্রপার।',
        alt: 'কালার পিকার ধাপ ১ স্ক্রিনে হেক্স সিলেক্টর, স্লাইডার ও ফটো স্যাম্পলার।',
        summary:
          'কালার সিলেক্টর থেকে রঙ বেছে নিন, ৩ বা ৬ সংখ্যার HEX লিখুন অথবা যেকোনো ছবি আপলোড করে তার ওপর ক্লিক করে আসল রঙ ও ৬টি ডমিন্যান্ট কালার বের করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'ডেস্কটপ Chrome/Edge-এ Screen Eyedropper দিয়ে স্ক্রিনের যেকোনো পিক্সেল থেকে রঙ নিতে পারবেন।',
        callouts: [
          {
            id: 'hex-input-panel',
            pointerLabel: 'HEX / RGB / HSL সিঙ্ক',
            explanation: 'যেকোনো একটি মান বদলালেই বাকি সব ফরম্যাট সাথে সাথে আপডেট হয়।',
          },
          {
            id: 'photo-sampler',
            pointerLabel: 'ফটো আইড্রপার',
            explanation: 'অপশনাল ছবি দিয়ে ক্লিক করে রঙ নিন ও ৬টি প্রধান রঙের প্যালেট পান।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ধাপ ২ — কালার হারমনি ও WCAG 2.2 কনট্রাস্ট চেক',
        caption: 'চিত্র ২ — ৫টি কালার হারমনি, ৯-ধাপের স্কেল ও AA/AAA কনট্রাস্ট ফলাফল।',
        alt: 'কালার পিকার ধাপ ২ স্ক্রিনে কালার হারমনি ও WCAG কনট্রাস্ট চেকার।',
        summary:
          'কমপ্লিমেন্টারি, অ্যানালগাস, ট্রায়াডিক ইত্যাদি স্কিম এবং সাদা, কালো বা কাস্টম ব্যাকগ্রাউন্ডের বিপরীতে টেক্সটের WCAG 2.2 রিডেবিলিটি যাচাই করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'যেকোনো হারমনি সোয়াচে ক্লিক করলে সেটিই সাথে সাথে আপনার মূল রঙ হয়ে যাবে।',
        callouts: [
          {
            id: 'harmonies-grid',
            pointerLabel: 'হারমনি ও 50–900 স্কেল',
            explanation: 'একই রঙ থেকে ৫টি স্কিম ও হালকা-গাঢ় ৯টি শেড তৈরি হয়।',
          },
          {
            id: 'wcag-checker',
            pointerLabel: 'WCAG 2.2 কনট্রাস্ট',
            explanation: 'AA Normal (4.5:1), AA Large (3:1), AAA Normal (7:1) পাস/ফেল দেখায়।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ধাপ ৩ — শেষ পেজ থেকে কোড ও সোয়াচ কার্ড ডাউনলোড',
        caption: 'চিত্র ৩ — সব এক্সপোর্ট ও ডাউনলোড বাটন শুধুমাত্র শেষ ধাপেই।',
        alt: 'কালার পিকার ধাপ ৩ এক্সপোর্ট স্ক্রিনে CSS, Tailwind, JSON, SVG ও PNG বাটন।',
        summary:
          'সব ঠিক থাকলে শেষ ধাপ থেকে CSS ভেরিয়েবল, Tailwind v4 @theme, JSON কপি করুন অথবা SVG ও PNG সোয়াচ কার্ড ডাউনলোড করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'প্রজেক্টে ব্যবহারের জন্য Tailwind v4 কোড এবং ক্লায়েন্ট প্রেজেন্টেশনের জন্য PNG কার্ড বেছে নিন।',
        callouts: [
          {
            id: 'export-downloads',
            pointerLabel: 'ডাউনলোড ও এক্সপোর্ট',
            explanation: 'সব ডাউনলোড ও কপি অপশন পরিষ্কারভাবে এই ৩য় শেষ ধাপেই রাখা হয়েছে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: اختيار الألوان وفحص تباين WCAG',
    intro:
      'اتبع هذه اللقطات الثلاث الحقيقية من معالج منتقي الألوان لاختيار لون HEX أو استخراجه من صورة، واستكشاف التناغمات اللونية وتباين WCAG 2.2، والتصدير في الخطوة الأخيرة فقط.',
    steps: [
      {
        stepNumber: 1,
        title: 'الخطوة 1 — اختر لونًا أو التقطه من صورة',
        caption: 'الشكل 1 — تحويل فوري بين HEX وRGB وHSL وHSV وCMYK مع قطارة الصور.',
        alt: 'الخطوة 1 من منتقي الألوان تعرض محدد HEX وأداة التقاط اللون من الصورة.',
        summary:
          'اختر اللون عبر المحدد أو أدخل كود HEX من 3 أو 6 خانات أو ارفع صورة محليًا للنقر على أي بكسل واستخراج 6 ألوان سائدة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'في متصفح Chrome أو Edge على الحاسوب يمكنك استخدام قطارة الشاشة لالتقاط أي لون.',
        callouts: [
          {
            id: 'hex-input-panel',
            pointerLabel: 'مزامنة الصيغ',
            explanation: 'تحديث تلقائي وفوري لجميع القيم عند تعديل أي صيغة لونية.',
          },
          {
            id: 'photo-sampler',
            pointerLabel: 'قطارة الصور',
            explanation: 'أضف صورة اختياريًا لالتقاط الألوان واستخراج 6 درجات رئيسية.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'الخطوة 2 — استكشف التناغمات وفحص تباين WCAG 2.2',
        caption: 'الشكل 2 — خمسة تناغمات لونية وتدرّج 50–900 ونتائج AA/AAA.',
        alt: 'الخطوة 2 تعرض التناغمات اللونية وفاحص تباين WCAG.',
        summary:
          'اطّلع على التناغمات اللونية الخمسة وسلّم التدرجات، واختبر وضوح النصوص أمام الأبيض أو الداكن أو أي لون مخصص.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'انقر على أي لون متناغم لاعتماده فورًا كلونك الأساسي.',
        callouts: [
          {
            id: 'harmonies-grid',
            pointerLabel: 'التناغمات والتدرجات',
            explanation: 'خمس مخططات متوازنة وتدرج كامل من الفاتح إلى الداكن.',
          },
          {
            id: 'wcag-checker',
            pointerLabel: 'فحص تباين WCAG 2.2',
            explanation: 'يقيس نسب AA وAAA للنص العادي والكبير بدقة.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'الخطوة 3 — التصدير والتحميل في الصفحة الأخيرة فقط',
        caption: 'الشكل 3 — جميع خيارات النسخ والتحميل في الخطوة الأخيرة.',
        alt: 'الخطوة 3 تعرض تصدير CSS وTailwind وJSON وSVG وPNG.',
        summary:
          'انسخ متغيرات CSS أو Tailwind v4 @theme أو JSON أو حمّل بطاقة الألوان بصيغة SVG أو PNG في الخطوة الأخيرة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'استخدم Tailwind v4 لمشاريع الويب وبطاقة PNG للعروض التقديمية.',
        callouts: [
          {
            id: 'export-downloads',
            pointerLabel: 'خيارات التصدير والتحميل',
            explanation: 'تظهر جميع أزرار التحميل في الخطوة الثالثة والأخيرة فقط.',
          },
        ],
      },
    ],
  },
};
