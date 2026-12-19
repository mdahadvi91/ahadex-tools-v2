/**
 * Localized EN, BN, and AR editorial copy for the Scientific Calculator visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Use the Scientific Calculator',
    intro:
      'Follow these three annotated screenshots from the real Scientific Calculator to enter expressions with keyboard or buttons, copy evaluated results, and reuse formulas from Calculation History.',
    steps: [
      {
        stepNumber: 1,
        title: 'Enter a Mathematical Expression',
        caption:
          'Figure 1 — Type full expressions like sin(30) + sqrt(144) and see instant output.',
        alt: 'Scientific Calculator screen pointing to the expression input and result line.',
        summary:
          'Type equations directly from your keyboard—or build them using the scientific keypad below. The live evaluator computes answers cleanly using a safe recursive-descent parser.',
        proTipLabel: 'Pro tip',
        proTip:
          'Switch between DEG and RAD mode above the input whenever working with trigonometric functions.',
        callouts: [
          {
            id: 'expression-input',
            pointerLabel: 'Expression Input',
            explanation:
              'Type parentheses, trig, roots, logs, powers, and constants directly here.',
          },
          {
            id: 'live-result',
            pointerLabel: 'Live Result',
            explanation: 'Shows the exact computed answer right underneath your expression.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Copy Your Evaluated Result in One Click',
        caption: 'Figure 2 — Quick Copy Result button beside the mode bar.',
        alt: 'Scientific Calculator screen highlighting the Copy Result button and final answer.',
        summary:
          'Once your calculation finishes, click Copy Result to place the exact numeric answer on your clipboard ready for homework, spreadsheets, or code.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use the ANS button on the keypad to feed your last computed result directly into the next equation.',
        callouts: [
          {
            id: 'copy-result-btn',
            pointerLabel: 'Copy Result',
            explanation: 'Copies the current numeric output cleanly to your clipboard.',
          },
          {
            id: 'evaluated-output',
            pointerLabel: 'Computed Answer',
            explanation: 'Displays the full precision answer for the active DEG/RAD mode.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Use Scientific Keypad & History Tape',
        caption: 'Figure 3 — Full scientific function keys plus interactive Calculation History.',
        alt: 'Scientific Calculator screen highlighting the scientific keypad and Calculation History panel.',
        summary:
          'Tap memory keys (MC, MR, M+, M−), logarithms, roots, factorials, and trig buttons on the keypad. Every solved equation is saved inside the Calculation History tape so you can re-insert past formulas or results anytime.',
        proTipLabel: 'Pro tip',
        proTip:
          'Click Clear History whenever you want to start a fresh homework or budgeting session.',
        callouts: [
          {
            id: 'scientific-keypad',
            pointerLabel: 'Scientific Keypad',
            explanation:
              'Provides trig, inverse trig, logs, roots, powers, constants, and memory keys.',
          },
          {
            id: 'calculation-history',
            pointerLabel: 'Calculation History',
            explanation:
              'Lists solved equations so you can reuse any Expression or + Result with one click.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে সায়েন্টিফিক ক্যালকুলেটর ব্যবহার করবেন',
    intro:
      'আসল Scientific Calculator-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে এক্সপ্রেশন লিখুন, এক ক্লিকে ফলাফল কপি করুন এবং Calculation History থেকে পুরোনো হিসাব আবার ব্যবহার করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'গাণিতিক এক্সপ্রেশন লিখুন',
        caption: 'চিত্র ১ — কীবোর্ড বা বাটন দিয়ে sin(30) + sqrt(144)-এর মতো পূর্ণ সমীকরণ লিখুন।',
        alt: 'Scientific Calculator স্ক্রিনে এক্সপ্রেশন ইনপুট ও ফলাফল লাইন দেখানো হয়েছে।',
        summary:
          'সরাসরি কীবোর্ডে টাইপ করুন অথবা নিচের সায়েন্টিফিক কিপ্যাড ব্যবহার করুন। সাথে সাথেই নিচে নির্ভুল উত্তর দেখাবে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ত্রিকোণমিতিক হিসাবের সময় ওপরে DEG এবং RAD মোড সঠিক আছে কিনা দেখে নিন।',
        callouts: [
          {
            id: 'expression-input',
            pointerLabel: 'এক্সপ্রেশন বক্স',
            explanation: 'বন্ধনী, sin/cos, বর্গমূল, লগ ও ঘাতসহ সম্পূর্ণ সমীকরণ এখানে লিখুন।',
          },
          {
            id: 'live-result',
            pointerLabel: 'লাইভ ফলাফল',
            explanation: 'সমীকরণের নিচেই সাথে সাথে নির্ভুল উত্তর প্রদর্শিত হয়।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'এক ক্লিকে ফলাফল কপি করুন',
        caption: 'চিত্র ২ — দ্রুত উত্তর কপি করার Copy Result বাটন।',
        alt: 'Scientific Calculator স্ক্রিনে Copy Result বাটন ও উত্তর চিহ্নিত করা হয়েছে।',
        summary:
          'হিসাব হয়ে গেলে Copy Result বাটনে ক্লিক করে উত্তরটি ক্লিপবোর্ডে কপি করুন এবং অ্যাসাইনমেন্ট বা শিটে পেস্ট করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'আগের উত্তর পরের সমীকরণে ব্যবহার করতে কিপ্যাডের ANS বাটন চাপুন।',
        callouts: [
          {
            id: 'copy-result-btn',
            pointerLabel: 'Copy Result বাটন',
            explanation: 'বর্তমান উত্তরটি এক ক্লিকে ক্লিপবোর্ডে কপি করে।',
          },
          {
            id: 'evaluated-output',
            pointerLabel: 'নির্ণীত উত্তর',
            explanation: 'সক্রিয় DEG/RAD মোড অনুযায়ী পূর্ণ মানের উত্তর দেখায়।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'সায়েন্টিফিক কিপ্যাড ও হিস্ট্রি ব্যবহার করুন',
        caption: 'চিত্র ৩ — পূর্ণ সায়েন্টিফিক বাটন ও ডানপাশের Calculation History প্যানেল।',
        alt: 'Scientific Calculator স্ক্রিনে কিপ্যাড ও Calculation History প্যানেল দেখানো হয়েছে।',
        summary:
          'মেমোরি বাটন (MC, MR, M+, M−), লগ ও রুট ব্যবহার করুন এবং ডানপাশের হিস্ট্রি থেকে যেকোনো পুরোনো সমীকরণ বা উত্তর পুনরায় বসান।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'নতুন হিসাব শুরু করতে চাইলে Clear History বাটনে ক্লিক করে তালিকা পরিষ্কার করুন।',
        callouts: [
          {
            id: 'scientific-keypad',
            pointerLabel: 'সায়েন্টিফিক কিপ্যাড',
            explanation: 'ত্রিকোণমিতি, লগ, রুট, পাওয়ার ও মেমোরি ফাংশনগুলোর পূর্ণ কিপ্যাড।',
          },
          {
            id: 'calculation-history',
            pointerLabel: 'হিসাবের ইতিহাস',
            explanation: 'পূর্ববর্তী সমীকরণ ও উত্তর এক ক্লিকে আবার ব্যবহার করার তালিকা।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: استخدام الآلة الحاسبة العلمية',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لإدخال المعادلات ونسخ النتائج بنقرة واحدة وإعادة استخدام الحسابات من السجل.',
    steps: [
      {
        stepNumber: 1,
        title: 'أدخل التعبير الرياضي',
        caption: 'الشكل ١ — اكتب معادلات كاملة مثل sin(30) + sqrt(144) وشاهد الناتج فورًا.',
        alt: 'شاشة الآلة الحاسبة العلمية تشير إلى حقل التعبير والنتيجة.',
        summary:
          'اكتب المعادلة مباشرة عبر لوحة المفاتيح أو باستخدام الأزرار العلمية بالأسفل لتحصل على إجابة دقيقة فورًا.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تأكد من اختيار وضع DEG أو RAD المناسب قبل حساب الدوال المثلثية.',
        callouts: [
          {
            id: 'expression-input',
            pointerLabel: 'حقل التعبير',
            explanation: 'أدخل الأقواس والجذور واللوغاريتمات والدوال المثلثية هنا.',
          },
          {
            id: 'live-result',
            pointerLabel: 'النتيجة الفورية',
            explanation: 'تعرض الإجابة الدقيقة مباشرة أسفل المعادلة.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'انسخ النتيجة بنقرة واحدة',
        caption: 'الشكل ٢ — زر نسخ النتيجة السريع بجانب شريط الوضع.',
        alt: 'شاشة الآلة الحاسبة تشير إلى زر Copy Result والناتج.',
        summary:
          'بعد ظهور الناتج، اضغط على Copy Result لنسخ الإجابة الرقمية إلى الحافظة واستخدامها فورًا في تقاريرك أو جداولك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'استخدم زر ANS لإدخال آخر نتيجة في المعادلة التالية مباشرة.',
        callouts: [
          {
            id: 'copy-result-btn',
            pointerLabel: 'نسخ النتيجة',
            explanation: 'ينسخ الناتج الحالي مباشرة إلى الحافظة.',
          },
          {
            id: 'evaluated-output',
            pointerLabel: 'الإجابة المحسوبة',
            explanation: 'تعرض القيمة الدقيقة وفق وضع DEG/RAD النشط.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'استخدم الأزرار العلمية وسجل الحسابات',
        caption: 'الشكل ٣ — لوحة الدوال العلمية وسجل Calculation History التفاعلي.',
        alt: 'شاشة الآلة الحاسبة تشير إلى لوحة المفاتيح العلمية ولوحة السجل.',
        summary:
          'استخدم أزرار الذاكرة والدوال المتقدمة، وأعد إدراج أي معادلة أو نتيجة سابقة من سجل الحسابات على اليمين.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اضغط على Clear History لبدء جلسة حساب جديدة ونظيفة.',
        callouts: [
          {
            id: 'scientific-keypad',
            pointerLabel: 'لوحة الأزرار العلمية',
            explanation: 'تضم الدوال المثلثية واللوغاريتمات والجذور والأسس وأزرار الذاكرة.',
          },
          {
            id: 'calculation-history',
            pointerLabel: 'سجل الحسابات',
            explanation: 'يحفظ المعادلات المحلولة لإعادة استخدام أي تعبير أو نتيجة بنقرة واحدة.',
          },
        ],
      },
    ],
  },
};
