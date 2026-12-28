/**
 * Localized EN, BN, and AR editorial copy for the Online Stopwatch visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Use the Online Stopwatch',
    intro:
      'Follow these three annotated screenshots from the real Online Stopwatch to start high-precision timing on a phone or laptop, record split laps effortlessly, and export your lap history to CSV.',
    steps: [
      {
        stepNumber: 1,
        title: 'Start High-Precision Timing',
        caption: 'Figure 1 — Millisecond-accurate stopwatch display and primary Start control.',
        alt: 'Online Stopwatch screen pointing to the digital display and Start button.',
        summary:
          'Press Start to begin tracking elapsed time accurately via performance timestamps. Fixed-width tabular numerals prevent visual jitter while counting hundredths of a second.',
        proTipLabel: 'Pro tip',
        proTip:
          'Elapsed time stays completely drift-free even if you minimize or switch browser tabs during a long task.',
        callouts: [
          {
            id: 'stopwatch-display',
            pointerLabel: 'Live Elapsed Time',
            explanation:
              'Watch hours, minutes, seconds, and centiseconds count smoothly in a single clear line. Because every digit shares the same width, the display never shakes sideways—making it comfortable to monitor on a phone screen at the gym or on a laptop during a timed presentation rehearsal.',
          },
          {
            id: 'start-btn',
            pointerLabel: 'Start Button',
            explanation:
              'Click (or tap on mobile) to start counting immediately, then hit the same button anytime to pause without wiping your current reading. You can pause for a quick interruption and resume cleanly from the exact millisecond you stopped.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Record Split Laps or Reset',
        caption: 'Figure 2 — Capture lap intervals on the fly without pausing the main clock.',
        alt: 'Online Stopwatch controls highlighting Lap and Reset buttons.',
        summary:
          'Hit Lap at every checkpoint to log split and cumulative times in the table below. When finished, press Reset to clear the session back to zero.',
        proTipLabel: 'Pro tip',
        proTip:
          'Record a lap at each slide change during a talk rehearsal or after each set at the gym to compare pacing later.',
        callouts: [
          {
            id: 'lap-btn',
            pointerLabel: 'Record Lap',
            explanation:
              'Tap or click Lap whenever you pass a milestone—such as finishing a running lap, completing one task block, or moving to the next presentation slide. The main timer keeps rolling uninterrupted while logging both that individual split length and the running total time.',
          },
          {
            id: 'reset-btn',
            pointerLabel: 'Reset Clock',
            explanation:
              'Press Reset only after you are done (or have exported your laps to CSV) because it clears the current elapsed reading and lap table back to 00:00:00.00 for a clean fresh run.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Export Your Lap History to CSV',
        caption: 'Figure 3 — One-click CSV export saves every split and cumulative time.',
        alt: 'Online Stopwatch laps panel pointing to the Export CSV button.',
        summary:
          'Once you have logged one or more laps, click Export to download a clean CSV file ready for Excel, Google Sheets, or coaching logs.',
        proTipLabel: 'Pro tip',
        proTip:
          'All timing data stays strictly inside your browser tab until you choose to download the CSV file.',
        callouts: [
          {
            id: 'export-csv-btn',
            pointerLabel: 'Export Laps CSV',
            explanation:
              'Click or tap this button to save your full lap table as a lightweight CSV spreadsheet. On a laptop it goes straight into Downloads so you can chart progress in Excel or Google Sheets; on Android or iPhone open it from Files or share it with a coach, teacher, or teammate.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে অনলাইন স্টপওয়াচ ব্যবহার করবেন',
    intro:
      'আসল Online Stopwatch-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপে টাইমিং শুরু করুন, ল্যাপ রেকর্ড করুন এবং ল্যাপ তালিকা CSV হিসেবে ডাউনলোড করুন।',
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
            explanation:
              'ঘণ্টা, মিনিট, সেকেন্ড ও সেন্টিসেকেন্ড এক লাইনে স্পষ্টভাবে দেখা যায়। প্রতিটি অঙ্কের প্রস্থ সমান হওয়ায় সংখ্যা কাঁপে না—ফলে মোবাইল বা ল্যাপটপ স্ক্রিনে দূর থেকেই সহজে পড়া যায়।',
          },
          {
            id: 'start-btn',
            pointerLabel: 'Start বাটন',
            explanation:
              'সময় গণনা শুরু করতে এখানে ক্লিক বা ট্যাপ করুন। মাঝে বিরতি দিতে একই বাটনে চাপ দিলে সময় না মুছে ঠিক সেখানেই থেমে যাবে এবং পরে আবার একই জায়গা থেকে চালু করা যাবে।',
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
            explanation:
              'দৌড়, ব্যায়াম বা প্রেজেন্টেশনের প্রতিটি ধাপ শেষ হলেই Lap চাপুন। মূল ঘড়ি থামবে না, বরং নিচের তালিকায় ওই ধাপের আলাদা সময় ও মোট সময় দুটোই জমা হতে থাকবে।',
          },
          {
            id: 'reset-btn',
            pointerLabel: 'Reset বাটন',
            explanation:
              'নতুন করে শুরু করার জন্য ঘড়ি ও ল্যাপ তালিকা শূন্যে ফিরিয়ে আনে। দরকারি ল্যাপ রেকর্ড থাকলে Reset চাপার আগে CSV হিসেবে ডাউনলোড করে রাখুন।',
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
            explanation:
              'এক ক্লিকেই সব ল্যাপ ও স্প্লিট সময় CSV ফাইলে সেভ হয়। কম্পিউটারের Downloads ফোল্ডার থেকে Excel বা Google Sheets-এ খুলে সহজেই হিসাব বা চার্ট করতে পারবেন, আর মোবাইলে Files অ্যাপ থেকে শেয়ার করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: استخدام ساعة الإيقاف أونلاين',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لبدء التوقيت الدقيق على الهاتف أو الكمبيوتر وتسجيل اللفات وتصدير السجل إلى ملف CSV.',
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
            explanation:
              'يعرض الساعات والدقائق والثواني وأجزاء الثانية بوضوح ثابت دون اهتزاز، مما يسهل متابعته على شاشة الهاتف أو الكمبيوتر.',
          },
          {
            id: 'start-btn',
            pointerLabel: 'زر البدء',
            explanation:
              'يبدأ الحساب فورًا، ويمكن الضغط عليه مجددًا للإيقاف المؤقت دون فقدان الوقت ثم الاستئناف من نفس اللحظة.',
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
            explanation:
              'يحفظ توقيت كل جولة أو شريحة في الجدول بالأسفل مع استمرار الساعة في العمل دون توقف.',
          },
          {
            id: 'reset-btn',
            pointerLabel: 'إعادة التعيين',
            explanation:
              'يمسح التوقيت الحالي وجدول اللفات ويعيد الساعة إلى الصفر؛ احرص على تصدير ملف CSV أولًا إذا كنت تحتاج السجل.',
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
            explanation:
              'يحفظ جميع الأوقات الفاصلة والإجمالية في ملف جدول بيانات تجده في التنزيلات على الكمبيوتر أو تطبيق الملفات على الهاتف.',
          },
        ],
      },
    ],
  },
};
