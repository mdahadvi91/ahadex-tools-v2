/**
 * Localized EN, BN, and AR editorial copy for the Scientific Calculator visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Use the Scientific Calculator',
    intro:
      'Follow these three annotated screenshots from the real Scientific Calculator to enter expressions with your keyboard or mobile touch keypad, copy evaluated results, and reuse formulas from Calculation History.',
    steps: [
      {
        stepNumber: 1,
        title: 'Enter a Mathematical Expression',
        caption:
          'Figure 1 — Type full expressions like sin(30) + sqrt(144) and see instant output.',
        alt: 'Scientific Calculator screen pointing to the expression input and result line.',
        summary:
          'Type full multi-step equations directly from your keyboard—or build them using the scientific keypad below. The live evaluator computes answers cleanly inside your browser.',
        proTipLabel: 'Pro tip',
        proTip:
          'Always double-check DEG versus RAD mode above the input whenever computing trigonometric functions like sin, cos, or tan.',
        callouts: [
          {
            id: 'expression-input',
            pointerLabel: 'Expression Input',
            explanation:
              'On a laptop or desktop, click inside this bar and type full expressions directly—such as (12 + 8) * 3^2, sin(30), log(100), or sqrt(144). On a phone, tap the keypad buttons below (or type via your keyboard) to avoid syntax typos with matching parentheses.',
          },
          {
            id: 'live-result',
            pointerLabel: 'Live Result',
            explanation:
              'Watch the evaluated answer update right underneath your equation as you type. Because it refreshes live, you can spot missing brackets or unit mistakes immediately instead of waiting until you press Enter.',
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
          'Tap the ANS key on the keypad to pull your previous evaluated value straight into the next formula without retyping decimals.',
        callouts: [
          {
            id: 'copy-result-btn',
            pointerLabel: 'Copy Result',
            explanation:
              'Click or tap here to copy the full unrounded numeric answer to your clipboard. Paste it directly into Excel, Google Sheets, an engineering report, or a Word assignment so you never mistype long decimal digits.',
          },
          {
            id: 'evaluated-output',
            pointerLabel: 'Computed Answer',
            explanation:
              'Verify your high-precision output here alongside the active angle mode (DEG for degrees like 30°/45°/90°, or RAD for calculus and physics radians). Switching DEG/RAD recalculates trigonometric expressions instantly.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Use Scientific Keypad & History Tape',
        caption: 'Figure 3 — Full scientific function keys plus interactive Calculation History.',
        alt: 'Scientific Calculator screen highlighting the scientific keypad and Calculation History panel.',
        summary:
          'Use memory buttons (MC, MR, M+, M−), logarithms, roots, factorials, and trig keys on the keypad. Every solved equation is saved locally inside Calculation History.',
        proTipLabel: 'Pro tip',
        proTip:
          'Press Clear History anytime you want a fresh workspace before starting a new exam review or budget calculation.',
        callouts: [
          {
            id: 'scientific-keypad',
            pointerLabel: 'Scientific Keypad',
            explanation:
              'Tap these dedicated buttons for trig, inverse trig, natural and base-10 logs, powers, factorials, π, e, and memory storage (M+, M−, MR, MC). Ideal on mobile screens and tablets where typing symbols on a standard phone keyboard feels slow.',
          },
          {
            id: 'calculation-history',
            pointerLabel: 'Calculation History',
            explanation:
              'Every equation you evaluate appears in this scrollable tape inside your browser. Click any saved expression to re-edit it or tap its result to drop it straight into your next calculation—great for checking multi-step homework or comparing two financial estimates.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে সায়েন্টিফিক ক্যালকুলেটর ব্যবহার করবেন',
    intro:
      'আসল Scientific Calculator-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে ল্যাপটপ বা মোবাইলে এক্সপ্রেশন লিখুন, এক ক্লিকে ফলাফল কপি করুন এবং Calculation History থেকে পুরোনো হিসাব আবার ব্যবহার করুন।',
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
            explanation:
              'কম্পিউটারে সরাসরি কীবোর্ডে (12 + 8) * 3^2, sin(30) বা sqrt(144) টাইপ করুন। মোবাইলে নিচের সায়েন্টিফিক কিপ্যাড বাটনগুলোতে ট্যাপ করে বন্ধনী ও চিহ্ন বসালে ভুল হওয়ার ঝুঁকি কমে।',
          },
          {
            id: 'live-result',
            pointerLabel: 'লাইভ ফলাফল',
            explanation:
              'সমীকরণ টাইপ করার সাথে সাথেই নিচে উত্তর আপডেট হয়—ফলে কোথাও বন্ধনী বাদ পড়লে বা ভুল চিহ্ন পড়লে সাথে সাথেই বোঝা যায়।',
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
            explanation:
              'দশমিকের পরের বড় সংখ্যা হাতে টাইপ করার ঝামেলা এড়াতে এখানে ক্লিক বা ট্যাপ করে সরাসরি Excel, Google Sheets বা অ্যাসাইনমেন্টে পেস্ট করুন।',
          },
          {
            id: 'evaluated-output',
            pointerLabel: 'নির্ণীত উত্তর',
            explanation:
              'সক্রিয় DEG (ডিগ্রি) অথবা RAD (রেডিয়ান) মোড অনুযায়ী পূর্ণ নির্ভুল উত্তর এখানে দেখায়। মোড বদলালেই উত্তর স্বয়ংক্রিয়ভাবে নতুন করে হিসাব হয়।',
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
            explanation:
              'ত্রিকোণমিতি, লগ, রুট, পাওয়ার, π, e এবং মেমোরি বাটনগুলো (M+, M−, MR, MC) এখানে সাজানো আছে—মোবাইল ও ট্যাবলেটে ব্যবহার করা খুবই সহজ।',
          },
          {
            id: 'calculation-history',
            pointerLabel: 'হিসাবের ইতিহাস',
            explanation:
              'আগের সব সমীকরণ ব্রাউজারেই তালিকা আকারে জমা থাকে। যেকোনো পুরোনো সমীকরণ বা উত্তরে ক্লিক করে আবার নতুন হিসাবে বসাতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: استخدام الآلة الحاسبة العلمية',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لإدخال المعادلات من الكمبيوتر أو الهاتف ونسخ النتائج بنقرة واحدة وإعادة استخدام الحسابات من السجل.',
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
            explanation:
              'على الكمبيوتر اكتب المعادلات كاملة مباشرة، وعلى الهاتف استخدم الأزرار العلمية بالأسفل لتجنب أخطاء الأقواس والرموز.',
          },
          {
            id: 'live-result',
            pointerLabel: 'النتيجة الفورية',
            explanation:
              'تتحدث الإجابة لحظيًا أسفل المعادلة أثناء الكتابة لاكتشاف أي خطأ رياضي فورًا.',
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
            explanation:
              'ينسخ الإجابة الرقمية الكاملة إلى الحافظة للصقها مباشرة في Excel أو واجباتك دون أخطاء كتابية.',
          },
          {
            id: 'evaluated-output',
            pointerLabel: 'الإجابة المحسوبة',
            explanation: 'يعرض الناتج الدقيق وفق وضع الزوايا النشط (DEG للدرجات أو RAD للراديان).',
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
            explanation:
              'توفر الدوال المثلثية واللوغاريتمات والجذور والثوابت وأزرار الذاكرة بسهولة على الكمبيوتر والهاتف.',
          },
          {
            id: 'calculation-history',
            pointerLabel: 'سجل الحسابات',
            explanation:
              'يحفظ جميع معادلاتك السابقة محليًا لإعادة استخدام أي تعبير أو نتيجة بنقرة واحدة.',
          },
        ],
      },
    ],
  },
};
