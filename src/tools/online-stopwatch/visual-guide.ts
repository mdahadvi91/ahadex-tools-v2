/**
 * Localized EN, BN, and AR editorial copy for the Online Stopwatch visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Use the Online Stopwatch',
    intro:
      'Follow these three annotated screenshots from the real Online Stopwatch to start high-precision timing, record split laps effortlessly, and export your lap history to CSV.',
    steps: [
      {
        stepNumber: 1,
        title: 'Start High-Precision Timing',
        caption: 'Figure 1 — Millisecond-accurate stopwatch display and primary Start control.',
        alt: 'Online Stopwatch screen pointing to the digital display and Start button.',
        summary:
          'Press Start to begin tracking elapsed time accurately via performance timestamps. The tabular numerals prevent jitter while counting hundredths of a second.',
        proTipLabel: 'Pro tip',
        proTip:
          'Elapsed time stays completely drift-free even if you minimize or switch browser tabs.',
        callouts: [
          {
            id: 'stopwatch-display',
            pointerLabel: 'Live Elapsed Time',
            explanation: 'Tracks hours, minutes, seconds, and centiseconds smoothly.',
          },
          {
            id: 'start-btn',
            pointerLabel: 'Start Button',
            explanation: 'Starts or pauses the stopwatch immediately on click.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Record Split Laps or Reset',
        caption: 'Figure 2 — Capture lap intervals on the fly without pausing the main clock.',
        alt: 'Online Stopwatch controls highlighting Lap and Reset buttons.',
        summary:
          'Hit Lap at every checkpoint to log split and cumulative times in the table below. When finished, press Reset to clear the session cleanly.',
        proTipLabel: 'Pro tip',
        proTip:
          'Record multiple checkpoints during presentations, workouts, or QA benchmarks to compare pacing.',
        callouts: [
          {
            id: 'lap-btn',
            pointerLabel: 'Record Lap',
            explanation: 'Logs the current split time while the stopwatch keeps running.',
          },
          {
            id: 'reset-btn',
            pointerLabel: 'Reset Clock',
            explanation: 'Clears elapsed time and resets the stopwatch back to zero.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Export Your Lap History to CSV',
        caption: 'Figure 3 — One-click CSV export saves every split and cumulative time.',
        alt: 'Online Stopwatch laps panel pointing to the Export CSV button.',
        summary:
          'Once you have logged one or more laps, click Export to download a clean CSV file ready for Excel, Google Sheets, or coaching notes.',
        proTipLabel: 'Pro tip',
        proTip: 'All timing data stays locally in your browser until you choose to download it.',
        callouts: [
          {
            id: 'export-csv-btn',
            pointerLabel: 'Export Laps CSV',
            explanation: 'Downloads every recorded lap and split interval as a spreadsheet file.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে অনলাইন স্টপওয়াচ ব্যবহার করবেন',
    intro:
      'আসল Online Stopwatch-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে টাইমিং শুরু করুন, ল্যাপ রেকর্ড করুন এবং ল্যাপ তালিকা CSV হিসেবে ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'সঠিক টাইমিং শুরু করুন',
        caption: 'চিত্র ১ — মিলিসেকেন্ড নির্ভুল স্টপওয়াচ ডিসপ্লে ও Start বাটন।',
        alt: 'Online Stopwatch স্ক্রিনে ডিসপ্লে ও Start বাটন দেখানো হয়েছে।',
        summary:
          'Start বাটনে ক্লিক করে সময় মাপা শুরু করুন। ট্যাবুলার নম্বর হওয়ায় সংখ্যাগুলো কাঁপবে না এবং ব্রাউজার ট্যাব পরিবর্তন করলেও সময় ঠিক থাকবে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'দ্রুত নিয়ন্ত্রণের জন্য সরাসরি Start/Pause বাটন ক্লিক করুন।',
        callouts: [
          {
            id: 'stopwatch-display',
            pointerLabel: 'অতিবাহিত সময়',
            explanation: 'ঘণ্টা, মিনিট, সেকেন্ড ও সেন্টিসেকেন্ড স্পষ্টভাবে দেখায়।',
          },
          {
            id: 'start-btn',
            pointerLabel: 'Start বাটন',
            explanation: 'স্টপওয়াচ চালু বা বিরতি দিতে এখানে ক্লিক করুন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ল্যাপ রেকর্ড বা রিসেট করুন',
        caption: 'চিত্র ২ — ঘড়ি না থামিয়েই প্রতিটি ধাপের সময় রেকর্ড করার বাটন।',
        alt: 'Online Stopwatch স্ক্রিনে Lap এবং Reset বাটন চিহ্নিত করা হয়েছে।',
        summary:
          'প্রতিটি চেকপয়েন্টে Lap বাটনে চাপ দিয়ে স্প্লিট ও মোট সময় সেভ করুন। কাজ শেষে Reset চাপলে আবার শূন্য থেকে শুরু হবে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ব্যায়াম বা প্রেজেন্টেশনের গতি তুলনা করতে প্রতিটি অংশে আলাদা ল্যাপ নিন।',
        callouts: [
          {
            id: 'lap-btn',
            pointerLabel: 'Lap বাটন',
            explanation: 'স্টপওয়াচ চলমান রেখেই বর্তমান ল্যাপের সময় নোট করে।',
          },
          {
            id: 'reset-btn',
            pointerLabel: 'Reset বাটন',
            explanation: 'অতিবাহিত সময় মুছে ঘড়ি শূন্যে ফিরিয়ে আনে।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ল্যাপ তালিকা CSV-তে এক্সপোর্ট করুন',
        caption: 'চিত্র ৩ — সবগুলো ল্যাপ একসাথে CSV ফাইলে সেভ করার বাটন।',
        alt: 'Online Stopwatch ল্যাপ প্যানেলে Export বাটন দেখানো হয়েছে।',
        summary:
          'একাধিক ল্যাপ রেকর্ড হলে Export বাটনে ক্লিক করে Excel বা Google Sheets উপযোগী CSV ফাইল ডাউনলোড করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'সব টাইমিং তথ্য আপনার ব্রাউজারেই নিরাপদ থাকে।',
        callouts: [
          {
            id: 'export-csv-btn',
            pointerLabel: 'CSV এক্সপোর্ট',
            explanation: 'সব রেকর্ডকৃত ল্যাপ ও স্প্লিট সময় স্প্রেডশিট ফাইলে ডাউনলোড করে।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: استخدام ساعة الإيقاف أونلاين',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لبدء التوقيت الدقيق وتسجيل اللفات وتصدير السجل إلى ملف CSV.',
    steps: [
      {
        stepNumber: 1,
        title: 'ابدأ قياس الوقت بدقة عالية',
        caption: 'الشكل ١ — شاشة ساعة الإيقاف الرقمية وزر البدء.',
        alt: 'شاشة ساعة الإيقاف تشير إلى العرض الرقمي وزر البدء.',
        summary:
          'اضغط على Start لبدء حساب الوقت بدقة عالية باستخدام الطوابع الزمنية التي تحافظ على الدقة حتى في التبويبات الخلفية.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تمنع الأرقام المتوازنة أي اهتزاز بصري أثناء العد السريع.',
        callouts: [
          {
            id: 'stopwatch-display',
            pointerLabel: 'الوقت المنقضي',
            explanation: 'يعرض الساعات والدقائق والثواني وأجزاء الثانية بسلاسة.',
          },
          {
            id: 'start-btn',
            pointerLabel: 'زر البدء',
            explanation: 'يبدأ الساعة أو يوقفها مؤقتًا فورًا.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'سجّل اللفات أو أعد التعيين',
        caption: 'الشكل ٢ — تسجيل الأوقات الفاصلة دون إيقاف الساعة.',
        alt: 'أزرار ساعة الإيقاف تشير إلى Lap وReset.',
        summary:
          'اضغط على Lap عند كل محطة لتسجيل الزمن الفاصل والإجمالي، واضغط على Reset للبدء من الصفر.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'ممتازة لتوقيت التمارين الرياضية والعروض التقديمية واختبارات الأداء.',
        callouts: [
          {
            id: 'lap-btn',
            pointerLabel: 'تسجيل لفة',
            explanation: 'يحفظ توقيت اللفة الحالية أثناء استمرار الساعة.',
          },
          {
            id: 'reset-btn',
            pointerLabel: 'إعادة التعيين',
            explanation: 'يمسح التوقيت ويعيد الساعة إلى الصفر.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'صدّر سجل اللفات إلى CSV',
        caption: 'الشكل ٣ — زر تصدير جميع اللفات كملف CSV.',
        alt: 'لوحة اللفات تشير إلى زر التصدير.',
        summary:
          'انقر على زر Export لتنزيل كل اللفات المسجلة داخل ملف CSV جاهز لـ Excel وGoogle Sheets.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تبقى جميع بيانات التوقيت محليًا في متصفحك.',
        callouts: [
          {
            id: 'export-csv-btn',
            pointerLabel: 'تصدير CSV',
            explanation: 'ينزّل جميع الأوقات الفاصلة والإجمالية في ملف جدول بيانات.',
          },
        ],
      },
    ],
  },
};
