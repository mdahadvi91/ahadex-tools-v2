/**
 * Localized EN, BN, and AR editorial copy for the Word Counter visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Count Words & Reading Time',
    intro:
      'Follow these three annotated screenshots from the real Word Counter tool to type or paste text, track live word and character totals, and tune reading and speaking speed estimates.',
    steps: [
      {
        stepNumber: 1,
        title: 'Type or Paste Your Text',
        caption:
          'Figure 1 — Clean local writing box supporting English, Bengali, Arabic, and Unicode.',
        alt: 'Word Counter input screen highlighting the main text editor box.',
        summary:
          'Start typing directly inside the editor or paste an essay, blog post, email, or social caption. Counting happens immediately in your browser so drafts stay completely private.',
        proTipLabel: 'Pro tip',
        proTip:
          'Your draft handles multilingual scripts cleanly without sending keystrokes to any server.',
        callouts: [
          {
            id: 'text-editor',
            pointerLabel: 'Paste or Type Text',
            explanation:
              'Enter or paste any article, assignment, or script here for instant metrics.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Track Live Word, Character & Sentence Totals',
        caption: 'Figure 2 — Real-time metric cards update on every keystroke above the editor.',
        alt: 'Word Counter metrics screen highlighting the live Words card and synced editor.',
        summary:
          'As you edit below, watch the top stat cards update instantaneously for words, characters, sentences, paragraphs, and estimated reading duration.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keep an eye on character limits while trimming SEO meta descriptions, tweets, or ad copy.',
        callouts: [
          {
            id: 'words-metric',
            pointerLabel: 'Live Word Count',
            explanation: 'Displays the exact total word count updated immediately as you type.',
          },
          {
            id: 'editor-live-sync',
            pointerLabel: 'Live Editor Area',
            explanation: 'Edit sentences here and watch every count above refresh automatically.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Adjust Reading & Speaking Pace Estimates',
        caption: 'Figure 3 — Customize words-per-minute (WPM) targets for articles or speeches.',
        alt: 'Word Counter pacing panel highlighting Reading WPM and Speaking WPM inputs.',
        summary:
          'Fine-tune the Reading WPM and Speaking WPM values to match your audience—whether you are estimating blog read time or rehearsing a timed presentation.',
        proTipLabel: 'Pro tip',
        proTip:
          'Most adults read around 200–250 WPM silently and speak comfortably at 120–150 WPM aloud.',
        callouts: [
          {
            id: 'reading-wpm',
            pointerLabel: 'Reading Speed (WPM)',
            explanation: 'Set silent reading pace to calculate accurate blog or essay read times.',
          },
          {
            id: 'speaking-wpm',
            pointerLabel: 'Speaking Speed (WPM)',
            explanation: 'Tune aloud pace for presentations, podcasts, or YouTube scripts.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে শব্দ ও পড়ার সময় গণনা করবেন',
    intro:
      'আসল Word Counter টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে লেখা পেস্ট করুন, লাইভ শব্দ সংখ্যা দেখুন এবং পড়ার ও বলার গতি অনুযায়ী সময় হিসাব করুন।',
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
            explanation: 'তাৎক্ষণিক গণনার জন্য আপনার লেখা এখানে টাইপ বা পেস্ট করুন।',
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
        proTip: 'SEO মেটা ডেস্ক্রিপশন বা সোশ্যাল পোস্ট লেখার সময় অক্ষর সীমা সহজেই মাপতে পারবেন।',
        callouts: [
          {
            id: 'words-metric',
            pointerLabel: 'মোট শব্দ সংখ্যা',
            explanation: 'আপনার লেখায় ঠিক কতটি শব্দ আছে তা লাইভ দেখায়।',
          },
          {
            id: 'editor-live-sync',
            pointerLabel: 'লাইভ এডিটর',
            explanation: 'এখানে লেখা পরিবর্তন করলেই ওপরের সব হিসাব সাথে সাথে আপডেট হয়।',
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
        proTip: 'সাধারণত মানুষ প্রতি মিনিটে ২০০–২৫০ শব্দ পড়ে এবং ১২–১৫০ শব্দ স্পষ্টভাবে বলে।',
        callouts: [
          {
            id: 'reading-wpm',
            pointerLabel: 'পড়ার গতি (WPM)',
            explanation: 'ব্লগ বা আর্টিকেল পড়ার সঠিক সময় জানতে এটি পরিবর্তন করুন।',
          },
          {
            id: 'speaking-wpm',
            pointerLabel: 'বলার গতি (WPM)',
            explanation: 'ভিডিও স্ক্রিপ্ট বা প্রেজেন্টেশনের সময় হিসাব করতে এটি ব্যবহার করুন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: عدّ الكلمات وحساب وقت القراءة',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لكتابة النص أو لصقه ومتابعة عداد الكلمات المباشر وضبط سرعة القراءة والتحدث.',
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
            explanation: 'اكتب أو الصق أي مقال أو نص للحصول على الإحصائيات فورًا.',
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
        proTip: 'مفيد جدًا لضبط أطوال أوصاف SEO أو منشورات الشبكات الاجتماعية.',
        callouts: [
          {
            id: 'words-metric',
            pointerLabel: 'عدد الكلمات',
            explanation: 'يعرض العدد الإجمالي الدقيق للكلمات مباشرة.',
          },
          {
            id: 'editor-live-sync',
            pointerLabel: 'المحرر المباشر',
            explanation: 'عدّل النص هنا لتتحدث كل الأرقام بالأعلى تلقائيًا.',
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
            explanation: 'اضبطها لحساب مدة قراءة المقالات والمدونات بدقة.',
          },
          {
            id: 'speaking-wpm',
            pointerLabel: 'سرعة التحدث',
            explanation: 'استخدمها لتقدير مدة الخطابات ومقاطع الفيديو.',
          },
        ],
      },
    ],
  },
};
