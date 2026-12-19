/**
 * Localized EN, BN, and AR editorial copy for the Online Timer visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Use the Online Timer',
    intro:
      'Follow these three annotated screenshots from the live Online Timer to view the drift-free countdown display, enter custom durations, and pick an alert chime and volume level.',
    steps: [
      {
        stepNumber: 1,
        title: 'Monitor the Live Countdown Display',
        caption: 'Figure 1 — Large tabular countdown readout visible from across the room.',
        alt: 'Online Timer screen highlighting the main countdown clock display.',
        summary:
          'The bold tabular clock stays easy to read during study sessions, workouts, cooking, or meetings—even when you switch to fullscreen or keep it open in a side tab.',
        proTipLabel: 'Pro tip',
        proTip:
          'Because timing uses absolute timestamps instead of naive intervals, the countdown stays accurate even in background browser tabs.',
        callouts: [
          {
            id: 'countdown-display',
            pointerLabel: 'Countdown Clock',
            explanation:
              'Displays remaining hours, minutes, and seconds with crisp tabular alignment.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Enter Custom Minutes and Seconds',
        caption: 'Figure 2 — Set exact countdown length using the numeric duration fields.',
        alt: 'Online Timer setup controls pointing to Minutes and Seconds input fields.',
        summary:
          'Type any custom duration directly into the Minutes and Seconds inputs (or click a quick preset) before starting your session.',
        proTipLabel: 'Pro tip',
        proTip:
          'Try 25 minutes for focused Pomodoro sprints or 5 minutes for quick stretch breaks.',
        callouts: [
          {
            id: 'minutes-input',
            pointerLabel: 'Minutes',
            explanation: 'Enter the number of minutes for your focus block or task.',
          },
          {
            id: 'seconds-input',
            pointerLabel: 'Seconds',
            explanation: 'Fine-tune exact seconds for workouts, cooking, or timed quizzes.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Pick Your Alarm Tone and Volume',
        caption: 'Figure 3 — Built-in Web Audio chime selector and smooth volume slider.',
        alt: 'Online Timer sound settings pointing to the alert tone dropdown and volume slider.',
        summary:
          'Choose a gentle bell or crisp digital chime and slide volume to the level that works best for your room or headphones—all synthesized locally with Web Audio.',
        proTipLabel: 'Pro tip',
        proTip:
          'Test your chime before a long focus session to make sure your system audio is not muted.',
        callouts: [
          {
            id: 'alert-tone',
            pointerLabel: 'Alarm Tone',
            explanation: 'Select which synthesized sound plays when the countdown reaches zero.',
          },
          {
            id: 'volume-slider',
            pointerLabel: 'Alert Volume',
            explanation: 'Adjust alarm loudness cleanly without leaving the timer screen.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে অনলাইন টাইমার ব্যবহার করবেন',
    intro:
      'আসল Online Timer-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে কাউন্টডাউন ডিসপ্লে, কাস্টম সময় সেটিং এবং অ্যালার্ম সাউন্ড কন্ট্রোল সহজেই শিখে নিন।',
    steps: [
      {
        stepNumber: 1,
        title: 'বড় কাউন্টডাউন ডিসপ্লে দেখুন',
        caption: 'চিত্র ১ — দূর থেকেও সহজে পড়ার মতো ট্যাবুলার কাউন্টডাউন ঘড়ি।',
        alt: 'Online Timer স্ক্রিনে তীর দিয়ে দেখানো মূল কাউন্টডাউন ডিসপ্লে।',
        summary:
          'পড়াশোনা, রান্না, ব্যায়াম বা মিটিংয়ের সময় বড় ঘড়িটি সহজেই দেখা যায়। ব্রাউজার ট্যাব ব্যাকগ্রাউন্ডে থাকলেও সময় একদম নিখুঁত থাকে।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'মনোযোগ ধরে রাখতে ফুলস্ক্রিন মোডে টাইমার চালিয়ে রাখুন।',
        callouts: [
          {
            id: 'countdown-display',
            pointerLabel: 'কাউন্টডাউন ঘড়ি',
            explanation: 'অবশিষ্ট ঘণ্টা, মিনিট ও সেকেন্ড স্পষ্টভাবে দেখায়।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'মিনিট ও সেকেন্ড সেট করুন',
        caption: 'চিত্র ২ — কাস্টম সময় বসানোর মিনিট ও সেকেন্ড ইনপুট বক্স।',
        alt: 'Online Timer সেটআপে মিনিট ও সেকেন্ড ইনপুট বক্স চিহ্নিত করা হয়েছে।',
        summary:
          'আপনার প্রয়োজনীয় মিনিট ও সেকেন্ড সরাসরি টাইপ করুন অথবা কুইক প্রিসেট ক্লিক করে সাথে সাথে শুরু করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'পোমোডোরো টেকনিকের জন্য ২৫ মিনিট কাজ ও ৫ মিনিট বিরতির টাইমার দারুণ কার্যকর।',
        callouts: [
          {
            id: 'minutes-input',
            pointerLabel: 'মিনিট',
            explanation: 'আপনার কাজ বা পড়ার জন্য কত মিনিট চান তা লিখুন।',
          },
          {
            id: 'seconds-input',
            pointerLabel: 'সেকেন্ড',
            explanation: 'ব্যায়াম বা কুইজের জন্য নিখুঁত সেকেন্ড নির্ধারণ করুন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'অ্যালার্ম টোন ও ভলিউম বেছে নিন',
        caption: 'চিত্র ৩ — বিল্ট-ইন Web Audio অ্যালার্ম টোন ও ভলিউম স্লাইডার।',
        alt: 'Online Timer সাউন্ড সেটিংসে টোন ও ভলিউম স্লাইডার দেখানো হয়েছে।',
        summary:
          'পছন্দের অ্যালার্ম টোন সিলেক্ট করুন এবং স্লাইডার দিয়ে ভলিউম ঠিক করুন। কোনো অতিরিক্ত ফাইল ডাউনলোড হয় না।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'লম্বা সেশন শুরুর আগে ডিভাইসের সাউন্ড মিউট আছে কিনা একবার পরীক্ষা করে নিন।',
        callouts: [
          {
            id: 'alert-tone',
            pointerLabel: 'অ্যালার্ম টোন',
            explanation: 'সময় শেষ হলে কোন শব্দ বাজবে তা এখান থেকে বেছে নিন।',
          },
          {
            id: 'volume-slider',
            pointerLabel: 'ভলিউম স্লাইডার',
            explanation: 'সহজেই অ্যালার্মের আওয়াজ কম বা বেশি করুন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: استخدام المؤقت أونلاين',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لمتابعة شاشة العد التنازلي وضبط المدة المخصصة واختيار نغمة التنبيه ومستوى الصوت.',
    steps: [
      {
        stepNumber: 1,
        title: 'راقب شاشة العد التنازلي الكبيرة',
        caption: 'الشكل ١ — عرض رقمي واضح وسهل القراءة من مسافة بعيدة.',
        alt: 'شاشة المؤقت أونلاين تشير إلى ساعة العد التنازلي.',
        summary:
          'تبقى الساعة واضحة للدراسة أو التمارين أو الطهي أو الاجتماعات، وتظل دقيقة حتى عند التبديل إلى علامة تبويب أخرى.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'استخدم وضع ملء الشاشة للتركيز التام أثناء جلسات العمل.',
        callouts: [
          {
            id: 'countdown-display',
            pointerLabel: 'ساعة العد التنازلي',
            explanation: 'تعرض الساعات والدقائق والثواني المتبقية بدقة عالية.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'أدخل الدقائق والثواني المخصصة',
        caption: 'الشكل ٢ — حقول تحديد مدة المؤقت بدقة.',
        alt: 'إعدادات المؤقت تشير إلى حقول الدقائق والثواني.',
        summary:
          'اكتب الدقائق والثواني المطلوبة مباشرة أو اختر أحد الإعدادات السريعة قبل بدء المؤقت.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'جرّب 25 دقيقة للتركيز تليها 5 دقائق راحة بأسلوب بومودورو.',
        callouts: [
          {
            id: 'minutes-input',
            pointerLabel: 'الدقائق',
            explanation: 'أدخل عدد الدقائق المطلوبة لمهمتك.',
          },
          {
            id: 'seconds-input',
            pointerLabel: 'الثواني',
            explanation: 'اضبط الثواني بدقة للتمارين أو الاختبارات.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'اختر نغمة التنبيه ومستوى الصوت',
        caption: 'الشكل ٣ — نغمات Web Audio المدمجة وشريط الصوت.',
        alt: 'إعدادات الصوت تشير إلى قائمة النغمات وشريط الصوت.',
        summary: 'اختر نغمة هادئة أو واضحة واضبط مستوى الصوت المناسب مباشرة داخل المتصفح.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'تأكد من أن صوت جهازك غير مكتوم قبل بدء جلسة طويلة.',
        callouts: [
          {
            id: 'alert-tone',
            pointerLabel: 'نغمة التنبيه',
            explanation: 'اختر الصوت الذي يعمل عند انتهاء العد التنازلي.',
          },
          {
            id: 'volume-slider',
            pointerLabel: 'مستوى الصوت',
            explanation: 'اضبط ارتفاع صوت التنبيه بسهولة.',
          },
        ],
      },
    ],
  },
};
