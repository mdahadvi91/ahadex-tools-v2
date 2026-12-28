/**
 * Localized EN, BN, and AR editorial copy for the Online Timer visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Use the Online Timer',
    intro:
      'Follow these three annotated screenshots from the live Online Timer to view the drift-free countdown display on a phone or laptop, enter custom durations, and pick an alert chime and volume level.',
    steps: [
      {
        stepNumber: 1,
        title: 'Monitor the Live Countdown Display',
        caption: 'Figure 1 — Large tabular countdown readout visible from across the room.',
        alt: 'Online Timer screen highlighting the main countdown clock display.',
        summary:
          'The bold tabular clock stays crisp and easy to read during study sessions, workouts, cooking, or meetings—even when you switch to fullscreen or keep it open in a background tab.',
        proTipLabel: 'Pro tip',
        proTip:
          'Because timing relies on absolute timestamps instead of naive ticks, the countdown stays accurate even when your laptop tab is unfocused.',
        callouts: [
          {
            id: 'countdown-display',
            pointerLabel: 'Countdown Clock',
            explanation:
              'Prop your laptop up on a desk or open this page on your phone screen during exams, workouts, or kitchen prep. Fixed-width tabular digits prevent the clock from jumping sideways every second, making remaining hours, minutes, and seconds effortless to glance at from several feet away.',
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
          'Try 25 minutes for focused Pomodoro sprints followed by a 5-minute stretch break to prevent fatigue.',
        callouts: [
          {
            id: 'minutes-input',
            pointerLabel: 'Minutes',
            explanation:
              'Click or tap this field to type your focus or cooking duration—such as 10 for boiling eggs, 25 for a study block, or 45 for a class activity. On a phone, the numeric keypad pops up automatically so entering a time takes only a second.',
          },
          {
            id: 'seconds-input',
            pointerLabel: 'Seconds',
            explanation:
              'Use this field when exact seconds matter, such as 30-second plank holds, 90-second presentation Q&A limits, or 45-second interval training sets. You can pair it with Minutes (for example, 1 minute 30 seconds) or enter seconds alone with Minutes set to 0.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Pick Your Alarm Tone and Volume',
        caption: 'Figure 3 — Built-in Web Audio chime selector and smooth volume slider.',
        alt: 'Online Timer sound settings pointing to the alert tone dropdown and volume slider.',
        summary:
          'Choose a gentle bell or crisp digital chime and slide volume to suit your room or headphones—all synthesized locally with Web Audio.',
        proTipLabel: 'Pro tip',
        proTip:
          'Keep your browser tab unmuted and double-check your phone silent switch before starting an important exam or cooking timer.',
        callouts: [
          {
            id: 'alert-tone',
            pointerLabel: 'Alarm Tone',
            explanation:
              'Open this selector to pick a sound that fits your setting—a soft chime works nicely for quiet libraries or offices, while a brighter tone cuts through kitchen or gym background noise. Every tone is generated locally inside the browser with no external MP3 download required.',
          },
          {
            id: 'volume-slider',
            pointerLabel: 'Alert Volume',
            explanation:
              'Drag left for a gentle cue when wearing earbuds and right when you need to hear the alarm from across the room. Remember that overall loudness still respects your laptop or phone hardware volume buttons.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে অনলাইন টাইমার ব্যবহার করবেন',
    intro:
      'আসল Online Timer-এর নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপে কাউন্টডাউন ডিসপ্লে, কাস্টম সময় সেটিং এবং অ্যালার্ম সাউন্ড কন্ট্রোল সহজেই শিখে নিন।',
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
            explanation:
              'পড়াশোনার টেবিলে ল্যাপটপ বা রান্নাঘরে ফোন সামনে রাখলেও বড় সংখ্যাগুলোর কারণে দূর থেকেই সহজে সময় দেখা যায়। প্রতি সেকেন্ডে অক্ষর কাঁপে না এবং অন্য ট্যাবে কাজ করলেও সময় কখনো পিছিয়ে পড়ে না।',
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
            explanation:
              'এখানে ক্লিক বা ট্যাপ করে প্রয়োজনীয় মিনিট লিখুন—যেমন রান্নার জন্য ১০, পড়ার জন্য ২৫ বা পরীক্ষার জন্য ৪৫ মিনিট। মোবাইলে সরাসরি নম্বর কিপ্যাড খুলে যায় বলে খুব দ্রুত সময় সেট করা যায়।',
          },
          {
            id: 'seconds-input',
            pointerLabel: 'সেকেন্ড',
            explanation:
              'ব্যায়াম (যেমন ৩০ সেকেন্ড প্ল্যাংক) বা কুইজের জন্য নিখুঁত সেকেন্ড বসাতে এই বক্স ব্যবহার করুন। মিনিট ০ রেখে শুধু সেকেন্ড দিতে পারেন অথবা ১ মিনিট ৩০ সেকেন্ড এভাবে দুটো মিলিয়েও সেট করা যায়।',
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
            explanation:
              'অফিস বা লাইব্রেরির জন্য হালকা চিম আর রান্নাঘর বা জিমের জন্য স্পষ্ট ও জোরালো টোন এখান থেকে বেছে নিন। সব শব্দই ব্রাউজারে সরাসরি তৈরি হয়—আলাদা MP3 লাগে না।',
          },
          {
            id: 'volume-slider',
            pointerLabel: 'ভলিউম স্লাইডার',
            explanation:
              'হেডফোন পরা থাকলে ভলিউম কম রাখুন, আর রুমের দূর থেকে শোনার জন্য ডানে বাড়িয়ে দিন। পাশাপাশি ফোন বা ল্যাপটপের নিজস্ব ভলিউম অন আছে কিনা খেয়াল রাখুন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: استخدام المؤقت أونلاين',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لمتابعة شاشة العد التنازلي على الهاتف أو الكمبيوتر وضبط المدة المخصصة واختيار نغمة التنبيه ومستوى الصوت.',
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
            explanation:
              'تظهر الأرقام الثابتة بوضوح سواء كنت تضع الكمبيوتر على المكتب أو الهاتف في المطبخ، دون اهتزاز ومع بقاء التوقيت دقيقًا حتى في التبويبات الخلفية.',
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
            explanation:
              'أدخل مدة جلستك مثل 10 للطهي أو 25 للدراسة أو 45 للمحاضرات؛ على الهاتف تظهر لوحة الأرقام مباشرة لتسهيل الإدخال.',
          },
          {
            id: 'seconds-input',
            pointerLabel: 'الثواني',
            explanation:
              'مفيد للتمارين أو الاختبارات القصيرة التي تحتاج لدقة بالثواني، ويمكن دمجه مع الدقائق أو استخدامه بمفرده.',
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
            explanation:
              'اختر نغمة هادئة للمكتب أو الدراسة أو نغمة واضحة للأماكن المزدحمة؛ تُولَّد جميع النغمات محليًا داخل المتصفح.',
          },
          {
            id: 'volume-slider',
            pointerLabel: 'مستوى الصوت',
            explanation:
              'اضبط مستوى التنبيه ليناسب السماعات أو الغرفة، وتأكد أيضًا من رفع صوت الهاتف أو الكمبيوتر نفسه.',
          },
        ],
      },
    ],
  },
};
