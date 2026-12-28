/**
 * Localized EN, BN, and AR editorial copy for the Word Counter visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Count Words & Reading Time',
    intro:
      'Follow these three annotated screenshots from the real Word Counter tool to type or paste text from your phone or laptop, track live word and character totals, and tune reading and speaking speed estimates.',
    steps: [
      {
        stepNumber: 1,
        title: 'Type or Paste Your Text',
        caption:
          'Figure 1 — Clean local writing box supporting English, Bengali, Arabic, and Unicode.',
        alt: 'Word Counter input screen highlighting the main text editor box.',
        summary:
          'Start typing directly inside the editor or paste an essay, blog post, email, or social caption. Counting runs immediately inside your browser tab so confidential drafts stay completely private.',
        proTipLabel: 'Pro tip',
        proTip:
          'Multilingual drafts in English, Bengali, and Arabic are counted cleanly right on your device without sending keystrokes to any server.',
        callouts: [
          {
            id: 'text-editor',
            pointerLabel: 'Paste or Type Text',
            explanation:
              'On a laptop or desktop, click inside the box and paste text copied from Word, Google Docs, or Notepad using Ctrl+V (Windows) or Cmd+V (Mac). On Android or iPhone, tap inside once and choose Paste from the pop-up menu—or type directly with your phone keyboard. Formatting clutter is ignored so you get accurate counts instantly.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Track Live Word, Character & Sentence Totals',
        caption: 'Figure 2 — Real-time metric cards update on every keystroke above the editor.',
        alt: 'Word Counter metrics screen highlighting the live Words card and synced editor.',
        summary:
          'As you edit below, watch the top stat cards refresh immediately for words, characters, sentences, paragraphs, and estimated reading duration.',
        proTipLabel: 'Pro tip',
        proTip:
          'Watch the character counter when trimming SEO meta descriptions (150–160 characters), YouTube titles, or X/Twitter posts.',
        callouts: [
          {
            id: 'words-metric',
            pointerLabel: 'Live Word Count',
            explanation:
              'Check this bold metric whenever you are aiming for an exact assignment target (for example, a 500-word scholarship essay or a 1,000-word blog article). Because it updates on every keystroke, you immediately see whether to expand a section or tighten wordy sentences without hitting a separate Count button.',
          },
          {
            id: 'editor-live-sync',
            pointerLabel: 'Live Editor Area',
            explanation:
              'Trim filler words, split long paragraphs, or fix spacing right inside this area and watch every stat card above recalculate instantaneously. On mobile, scroll slightly down to edit comfortably and glance back up to confirm you fit inside the required limit before copying your final text back out.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Adjust Reading & Speaking Pace Estimates',
        caption: 'Figure 3 — Customize words-per-minute (WPM) targets for articles or speeches.',
        alt: 'Word Counter pacing panel highlighting Reading WPM and Speaking WPM inputs.',
        summary:
          'Fine-tune the Reading WPM and Speaking WPM values to match your audience—whether you are estimating blog read time or rehearsing a timed speech.',
        proTipLabel: 'Pro tip',
        proTip:
          'Most adults read silently at 200–250 WPM and speak clearly aloud at 120–150 WPM during presentations or videos.',
        callouts: [
          {
            id: 'reading-wpm',
            pointerLabel: 'Reading Speed (WPM)',
            explanation:
              'Change this number if your readers skim technical guides faster (250–300 WPM) or read complex academic material more slowly (150–180 WPM). The estimated read time refreshes right away so you can label blog posts, newsletters, or study handouts accurately.',
          },
          {
            id: 'speaking-wpm',
            pointerLabel: 'Speaking Speed (WPM)',
            explanation:
              'Enter your real rehearsed pace when preparing a YouTube script, podcast intro, wedding speech, or 5-minute interview pitch. For example, a calm 130 WPM pace helps ensure you leave breathing room for pauses and slides without running over your allotted time.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে শব্দ ও পড়ার সময় গণনা করবেন',
    intro:
      'আসল Word Counter টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে লেখা পেস্ট করুন, লাইভ শব্দ সংখ্যা দেখুন এবং পড়ার ও বলার গতি অনুযায়ী সময় হিসাব করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'লেখা টাইপ বা পেস্ট করুন',
        caption: 'চিত্র ১ — বাংলা, ইংরেজি ও আরবিসহ ইউনিকোড সমর্থিত এডিটর বক্স।',
        alt: 'Word Counter ইনপুট স্ক্রিনে তীর দিয়ে দেখানো টেক্সট এডিটর বক্স।',
        summary:
          'এডিটরে সরাসরি লিখুন অথবা যেকোনো প্রবন্ধ, ব্লগ পোস্ট বা স্ক্রিপ্ট পেস্ট করুন। সম্পূর্ণ গণনা আপনার ব্রাউজারেই হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'আপনার কোনো খসড়া লেখা কখনোই সার্ভারে পাঠানো হয় না।',
        callouts: [
          {
            id: 'text-editor',
            pointerLabel: 'লেখা পেস্ট করুন',
            explanation:
              'কম্পিউটারে Word, Google Docs বা নোটপ্যাড থেকে লেখা কপি করে Ctrl+V (Windows) বা Cmd+V (Mac) দিয়ে এখানে পেস্ট করুন। মোবাইলে বক্সের ভেতরে ট্যাপ করে Paste চাপুন অথবা সরাসরি বাংলা বা ইংরেজিতে লিখুন—অতিরিক্ত কোনো বাটন চাপতে হবে না।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'লাইভ শব্দ ও অক্ষর সংখ্যা দেখুন',
        caption: 'চিত্র ২ — প্রতি অক্ষর টাইপ করার সাথে সাথেই ওপরে আপডেট হওয়া কার্ডসমূহ।',
        alt: 'Word Counter স্ক্রিনে Words কার্ড ও লাইভ এডিটর চিহ্নিত করা হয়েছে।',
        summary:
          'নিচের বক্সে লেখা সম্পাদনা করার সাথে সাথেই ওপরে মোট শব্দ, অক্ষর, বাক্য ও অনুচ্ছেদের সংখ্যা স্বয়ংক্রিয়ভাবে আপডেট হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip:
          'SEO মেটা ডেস্ক্রিপশন (১৫০–১৬০ অক্ষর) বা সোশ্যাল পোস্ট লেখার সময় অক্ষর সীমা সহজেই মাপতে পারবেন।',
        callouts: [
          {
            id: 'words-metric',
            pointerLabel: 'মোট শব্দ সংখ্যা',
            explanation:
              'অ্যাসাইনমেন্ট, চাকরির আবেদন বা ব্লগ পোস্টে নির্দিষ্ট শব্দসীমা (যেমন ৫০০ বা ১,০০০ শব্দ) পূরণ করতে এই লাইভ কাউন্টারটি দেখুন। প্রতিবার লেখা যোগ বা বাদ দেওয়ার সাথে সাথেই সংখ্যাটি আপডেট হয়।',
          },
          {
            id: 'editor-live-sync',
            pointerLabel: 'লাইভ এডিটর',
            explanation:
              'অপ্রয়োজনীয় শব্দ কাটছাঁট বা প্যারাগ্রাফ সাজানোর কাজ সরাসরি এই বক্সেই করুন—ওপরের সব হিসাব মুহূর্তেই বদলে যাবে। কাজ শেষে ফাইনাল লেখা কপি করে নিয়ে যান।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'পড়ার ও বলার গতি (WPM) ঠিক করুন',
        caption: 'চিত্র ৩ — আর্টিকেল বা উপস্থাপনার জন্য কাস্টম WPM সেটিংস।',
        alt: 'Word Counter পেসিং প্যানেলে Reading ও Speaking WPM বক্স দেখানো হয়েছে।',
        summary:
          'আপনার পাঠক বা দর্শকের ধরন অনুযায়ী Reading WPM এবং Speaking WPM পরিবর্তন করে নিখুঁত সময় বের করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'সাধারণত মানুষ প্রতি মিনিটে ২০০–২৫০ শব্দ পড়ে এবং ১২০–১৫০ শব্দ স্পষ্টভাবে বলে।',
        callouts: [
          {
            id: 'reading-wpm',
            pointerLabel: 'পড়ার গতি (WPM)',
            explanation:
              'সাধারণ ব্লগ পাঠকের জন্য ২০০–২৫০ WPM ঠিক থাকে, আর কঠিন অ্যাকাডেমিক লেখার জন্য ১৫০–১৮০ WPM দিয়ে আসল পড়ার সময় হিসাব করতে পারবেন।',
          },
          {
            id: 'speaking-wpm',
            pointerLabel: 'বলার গতি (WPM)',
            explanation:
              'ইউটিউব ভিডিও স্ক্রিপ্ট, পডকাস্ট বা ক্লাস প্রেজেন্টেশনের সময় আগে থেকেই মাপতে ১৩০–১৫০ WPM বসিয়ে নিন—তাহলে নির্ধারিত সময়ের মধ্যে বক্তব্য শেষ করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: عدّ الكلمات وحساب وقت القراءة',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لكتابة النص أو لصقه من الهاتف أو الكمبيوتر ومتابعة عداد الكلمات المباشر وضبط سرعة القراءة والتحدث.',
    steps: [
      {
        stepNumber: 1,
        title: 'اكتب النص أو الصقه',
        caption: 'الشكل ١ — محرر نصوص محلي يدعم العربية والإنجليزية والبنغالية.',
        alt: 'شاشة عداد الكلمات تشير إلى مربع النص الرئيسي.',
        summary:
          'اكتب مقالك أو الصق نصك مباشرة داخل المربع. تتم جميع الحسابات محليًا داخل متصفحك بخصوصية تامة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'لا يتم إرسال مسوداتك أو نصوصك إلى أي خادم خارجي.',
        callouts: [
          {
            id: 'text-editor',
            pointerLabel: 'أدخل النص هنا',
            explanation:
              'على الكمبيوتر الصق النص المنسوخ من Word أو Google Docs عبر Ctrl+V أو Cmd+V. وعلى الهاتف اضغط داخل المربع واختر لصق أو اكتب مباشرة؛ تظهر الأرقام فورًا دون إرسال مسودتك لأي خادم.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'تابع إجمالي الكلمات والحروف مباشرة',
        caption: 'الشكل ٢ — بطاقات الإحصاء الفورية تتحدث مع كل حرف.',
        alt: 'شاشة الإحصائيات تشير إلى بطاقة الكلمات والمحرر المباشر.',
        summary:
          'عند التعديل في المربع السفلي، تتحدث البطاقات العلوية فورًا لتعرض عدد الكلمات والحروف والجمل والفقرات.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'مفيد جدًا لضبط أطوال أوصاف SEO (150–160 حرفًا) أو منشورات الشبكات الاجتماعية.',
        callouts: [
          {
            id: 'words-metric',
            pointerLabel: 'عدد الكلمات',
            explanation:
              'تابع هذا الرقم عند كتابة مقال أو واجب دراسي له حد معين من الكلمات، إذ يتحدث تلقائيًا مع كل تعديل دون الحاجة لضغط أي زر.',
          },
          {
            id: 'editor-live-sync',
            pointerLabel: 'المحرر المباشر',
            explanation:
              'حرّر الفقرات أو اختصر الجمل الطويلة هنا لتشاهد كل الإحصاءات بالأعلى تتغير لحظيًا قبل نسخ النص النهائي.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'اضبط سرعة القراءة والتحدث',
        caption: 'الشكل ٣ — تخصيص عدد الكلمات في الدقيقة (WPM).',
        alt: 'لوحة السرعة تشير إلى حقول القراءة والتحدث.',
        summary:
          'عدّل سرعة القراءة وسرعة التحدث بما يناسب جمهورك لحساب زمن القراءة أو إلقاء العرض التقديمي بدقة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'المعدل الشائع للقراءة الصامتة هو 200–250 كلمة في الدقيقة، وللتحدث 120–150 كلمة.',
        callouts: [
          {
            id: 'reading-wpm',
            pointerLabel: 'سرعة القراءة',
            explanation:
              'غيّر الرقم ليعكس سرعة جمهورك (أبطأ للنصوص العلمية وأسرع للمقالات الخفيفة) لمعرفة وقت القراءة الفعلي.',
          },
          {
            id: 'speaking-wpm',
            pointerLabel: 'سرعة التحدث',
            explanation:
              'مناسبة لحساب مدة نصوص الفيديو والبودكاست والعروض التقديمية بدقة قبل التسجيل أو الإلقاء.',
          },
        ],
      },
    ],
  },
};
