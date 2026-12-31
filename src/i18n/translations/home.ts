import type { AppLocale } from '../config';

export type StaticRouteSlug =
  | 'home'
  | 'about'
  | 'contact'
  | 'privacy-policy'
  | 'terms'
  | 'disclaimer'
  | 'cookie-policy'
  | 'guides'
  | 'guides/compress-image-under-100kb'
  | 'guides/remove-gps-exif-before-sharing'
  | 'guides/shrink-pdf-for-email'
  | 'guides/build-ats-friendly-cv-pdf'
  | 'guides/create-photo-badge-qr-code'
  | 'guides/pick-hex-colors-wcag-contrast';

export interface StaticPageSeoMeta {
  readonly title: string;
  readonly description: string;
}

export interface HomeTranslationDictionary {
  readonly seoJsonLd: {
    readonly siteName: string;
    readonly websiteDescription: string;
    readonly itemListName: string;
    readonly contactType: string;
    readonly availableLanguages: readonly string[];
    readonly shareSummary: string;
  };
  readonly hero: {
    readonly h1: string;
    readonly subtitle: string;
    readonly badgeClientSide: string;
    readonly badgeZeroUpload: string;
    readonly badgeNoSignup: string;
  };
  readonly allTools: {
    readonly heading: string;
    readonly countTemplate: string;
    readonly noMatchTemplate: string;
  };
  readonly popularTools: {
    readonly heading: string;
    readonly subheading: string;
    readonly browseDirectory: string;
    readonly highlights: Readonly<Record<string, string>>;
  };
  readonly categories: {
    readonly heading: string;
    readonly subheading: string;
    readonly toolSingular: string;
    readonly toolPlural: string;
    readonly items: {
      readonly image: { readonly title: string; readonly description: string };
      readonly pdf: { readonly title: string; readonly description: string };
      readonly document: { readonly title: string; readonly description: string };
      readonly utility: { readonly title: string; readonly description: string };
    };
  };
  readonly howItWorks: {
    readonly heading: string;
    readonly subheading: string;
    readonly steps: readonly {
      readonly number: string;
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly benefits: {
    readonly heading: string;
    readonly subheading: string;
    readonly items: readonly {
      readonly icon: 'lock' | 'bolt' | 'gift' | 'user';
      readonly title: string;
      readonly description: string;
    }[];
  };
  readonly article: {
    readonly heading: string;
    readonly intro: string;
    readonly sections: readonly {
      readonly heading: string;
      readonly paragraphs: readonly string[];
    }[];
  };
  readonly faq: {
    readonly heading: string;
    readonly subheading: string;
    readonly items: readonly {
      readonly question: string;
      readonly answer: string;
    }[];
  };
  readonly relatedTools: {
    readonly ariaLabel: string;
    readonly heading: string;
    readonly subheading: string;
    readonly viewAllTools: string;
  };
}

export const STATIC_META_TRANSLATIONS: Record<
  AppLocale,
  Record<StaticRouteSlug | 'not-found', StaticPageSeoMeta>
> = {
  en: {
    home: {
      title: 'AHADEX Tools – Free Image, PDF & CV Tools (No Upload)',
      description:
        'Compress images, optimize PDFs, remove backgrounds & build CVs locally in your browser. Free, no signup, no watermarks—English, Bengali & Arabic (RTL).',
    },
    about: {
      title: 'About AHADEX Tools - Privacy-First Browser Utilities',
      description:
        'Learn how AHADEX Tools processes images and documents locally in your browser without uploading files to external servers.',
    },
    contact: {
      title: 'Contact AHADEX Tools - Feedback & Support',
      description:
        'Get in touch with the AHADEX Tools team for bug reports, feature suggestions, privacy questions, or general inquiries.',
    },
    'privacy-policy': {
      title: 'Privacy Policy - Local Browser File Processing | AHADEX Tools',
      description:
        'Read the AHADEX Tools privacy policy explaining local browser-based file processing, analytics consent, cookies, and strict data handling.',
    },
    terms: {
      title: 'Terms of Service - Browser File Utilities | AHADEX Tools',
      description:
        'Review the terms of service governing the free client-side image and PDF utilities provided on AHADEX Tools, including acceptable use limits.',
    },
    disclaimer: {
      title: 'Disclaimer - Browser File Processing & Limits | AHADEX Tools',
      description:
        'Important disclaimers regarding client-side file processing, output verification, and service availability across AHADEX Tools.',
    },
    'cookie-policy': {
      title: 'Cookie Policy - Consent Storage & Preferences | AHADEX Tools',
      description:
        'Details on how AHADEX Tools uses essential browser storage, consent preferences, and optional analytics cookies cleanly and transparently.',
    },
    guides: {
      title: 'Practical Guides – Image, PDF & CV Tips | AHADEX Tools',
      description:
        'Step-by-step browser guides to compress images under 100 KB, remove GPS EXIF data, shrink PDFs for email, and build ATS-friendly CVs with zero uploads.',
    },
    'guides/compress-image-under-100kb': {
      title: 'Compress an Image Under 100 KB or 200 KB Free | AHADEX',
      description:
        'Step-by-step guide to shrinking JPG, PNG & WebP photos under 100 KB or 200 KB for visa, passport & job portals locally with zero server uploads.',
    },
    'guides/remove-gps-exif-before-sharing': {
      title: 'Remove GPS Location & EXIF Data from Photos | AHADEX',
      description:
        'Learn what hidden GPS, camera & timestamp tags live inside iPhone and Android photos and how to strip EXIF metadata locally before sharing online.',
    },
    'guides/shrink-pdf-for-email': {
      title: 'Shrink a PDF for Email Without Blurry Text | AHADEX',
      description:
        'Learn when lossless PDF object-stream optimization shrinks documents instantly and how to handle bulky scanned PDFs safely inside your browser.',
    },
    'guides/build-ats-friendly-cv-pdf': {
      title: 'Build an ATS-Friendly CV in EN, BN & Arabic | AHADEX',
      description:
        'Practical guide to choosing clean single-column CV templates, handling Bengali & Arabic RTL PDF text, and exporting job-ready resumes locally for free.',
    },
    'guides/create-photo-badge-qr-code': {
      title: 'Create a Scannable QR Code on Any Photo Badge | AHADEX',
      description:
        'Learn how to add scannable URL, phone, WhatsApp, Wi-Fi & vCard QR badges onto posters, menus & photos without cropping or blur—100% locally in your browser.',
    },
    'guides/pick-hex-colors-wcag-contrast': {
      title: 'Pick Exact HEX Colors from Photos & Pass WCAG 2.2 | AHADEX',
      description:
        'Use zoom and a pixel loupe to sample exact HEX, RGB & HSL codes from any photo, build balanced color palettes, and verify WCAG 2.2 AA/AAA text contrast.',
    },
    'not-found': {
      title: 'Page Not Found | AHADEX Tools',
      description: 'The requested page could not be found on AHADEX Tools.',
    },
  },
  bn: {
    home: {
      title: 'AHADEX Tools - ফ্রি ও প্রাইভেসি-প্রথম অনলাইন ইমেজ ও পিডিএফ টুলস',
      description:
        'কোনো সার্ভার আপলোড ছাড়াই সরাসরি আপনার ব্রাউজারে ছবি ও পিডিএফ কম্প্রেস, রিসাইজ, মার্জ, স্প্লিট এবং পেশাদার সিভি তৈরি করুন। সম্পূর্ণ ফ্রি ও তাৎক্ষণিক ফলাফল।',
    },
    about: {
      title: 'AHADEX Tools সম্পর্কে - ব্রাউজার-ভিত্তিক প্রাইভেসি টুলস',
      description:
        'জানুন কীভাবে AHADEX Tools কোনো বহিরাগত সার্ভারে ফাইল আপলোড না করেই আপনার ব্রাউজারের ভেতরে ছবি ও ডকুমেন্ট লোকালি প্রসেস করে।',
    },
    contact: {
      title: 'যোগাযোগ করুন - AHADEX Tools সাপোর্ট ও মতামত',
      description:
        'বাগ রিপোর্ট, নতুন ফিচারের পরামর্শ, প্রাইভেসি সংক্রান্ত প্রশ্ন বা সাধারণ যোগাযোগের জন্য AHADEX Tools টিমের সাথে যোগাযোগ করুন।',
    },
    'privacy-policy': {
      title: 'প্রাইভেসি পলিসি - লোকাল ব্রাউজার ফাইল প্রসেসিং | AHADEX Tools',
      description:
        'AHADEX Tools-এর প্রাইভেসি পলিসি পড়ুন: লোকাল ফাইল প্রসেসিং, সিভি ড্রাফটের localStorage ব্যবহার, কুকি ও সম্মতি নিয়ন্ত্রণের বিস্তারিত বিবরণ।',
    },
    terms: {
      title: 'ব্যবহারের শর্তাবলি - ফ্রি ব্রাউজার ফাইল ইউটিলিটি | AHADEX Tools',
      description:
        'AHADEX Tools-এর ফ্রি ক্লায়েন্ট-সাইড ইমেজ, পিডিএফ ও সিভি টুল ব্যবহারের নীতিমালা, গ্রহণযোগ্য ব্যবহার এবং দায়বদ্ধতার শর্তাবলি পড়ুন।',
    },
    disclaimer: {
      title: 'দায়মুক্তি (ডিসক্লেইমার) - লোকাল প্রসেসিং ও সীমাবদ্ধতা | AHADEX Tools',
      description:
        'ক্লায়েন্ট-সাইড ফাইল প্রসেসিং, আউটপুট যাচাই, লোকাল সিভি ড্রাফট এবং সাইটের প্রাপ্যতা সম্পর্কিত গুরুত্বপূর্ণ দায়মুক্তি বিবরণী।',
    },
    'cookie-policy': {
      title: 'কুকি ও স্টোরেজ নীতিমালা - সম্মতি ও পছন্দ | AHADEX Tools',
      description:
        'AHADEX Tools কীভাবে প্রয়োজনীয় ব্রাউজার localStorage, সম্মতি পছন্দ এবং ঐচ্ছিক অ্যানালিটিক্স কুকি স্বচ্ছভাবে ব্যবহার করে তার বিস্তারিত।',
    },
    guides: {
      title: 'ব্যবহারিক গাইড – ইমেজ, PDF ও CV টিপস | AHADEX Tools',
      description:
        '১০০ KB-এর নিচে ছবি কমানো, ছবি থেকে GPS EXIF মোছা, ইমেইলের জন্য PDF ছোট করা এবং ATS-ফ্রেন্ডলি CV বানানোর সহজ বাংলা গাইড—আপলোড ছাড়াই।',
    },
    'guides/compress-image-under-100kb': {
      title: 'ছবি ১০০ KB বা ২০০ KB-এর নিচে কমানোর উপায় | AHADEX',
      description:
        'আপলোড ছাড়াই ব্রাউজারে পাসপোর্ট, ভিসা ও চাকরির ফর্মের জন্য JPG, PNG ও WebP ছবি ১০০ KB বা ২০০ KB-এর নিচে নামানোর সহজ ধাপে ধাপে গাইড।',
    },
    'guides/remove-gps-exif-before-sharing': {
      title: 'ছবি থেকে GPS লোকেশন ও EXIF মেটাডেটা মুছুন | AHADEX',
      description:
        'iPhone ও Android ছবিতে লুকানো GPS লোকেশন, ক্যামেরা তথ্য ও সময় কীভাবে থাকে এবং আপলোড ছাড়াই ব্রাউজারে নিরাপদে মুছে ফেলার সহজ নির্দেশিকা।',
    },
    'guides/shrink-pdf-for-email': {
      title: 'মান নষ্ট না করে ইমেইলের PDF ছোট করুন | AHADEX',
      description:
        'লেখা ঝাপসা না করে লসলেস অবজেক্ট-স্ট্রিম অপটিমাইজেশনে PDF ছোট করার নিয়ম এবং বড় স্ক্যান করা PDF সামলানোর নিরাপদ ব্রাউজার গাইড।',
    },
    'guides/build-ats-friendly-cv-pdf': {
      title: 'বাংলা, ইংরেজি ও আরবিতে ATS-ফ্রেন্ডলি CV গাইড | AHADEX',
      description:
        'কর্পোরেট ও আন্তর্জাতিক চাকরির জন্য সঠিক সিঙ্গেল-কলাম টেমপ্লেট বাছাই, বাংলা ও আরবি RTL PDF এক্সপোর্ট এবং ফ্রি লোকাল CV তৈরির বাস্তব নির্দেশিকা।',
    },
    'guides/create-photo-badge-qr-code': {
      title: 'যেকোনো ছবির ওপর স্ক্যানযোগ্য QR ব্যাজ তৈরির গাইড | AHADEX',
      description:
        'পোস্টার, মেনু বা ফটোতে URL, ফোন, WhatsApp, Wi-Fi ও vCard QR কোড ব্যাজ হিসেবে বসান এবং ঝাপসা না করে ডাউনলোড করুন—আপলোড ছাড়াই আপনার ব্রাউজারে।',
    },
    'guides/pick-hex-colors-wcag-contrast': {
      title: 'ছবি থেকে সঠিক HEX রঙ নিন ও WCAG কনট্রাস্ট মাপুন | AHADEX',
      description:
        'জুম ও পিক্সেল লুপ দিয়ে ছবি থেকে হুবহু HEX, RGB ও HSL রঙ বের করুন, ৫ ধরনের কালার হারমনি তৈরি করুন এবং WCAG 2.2 AA/AAA কনট্রাস্ট পরীক্ষা করুন।',
    },
    'not-found': {
      title: 'পেজ পাওয়া যায়নি (৪০৪) | AHADEX Tools',
      description: 'আপনি যে পেজটি খুঁজছেন তা AHADEX Tools-এ পাওয়া যায়নি।',
    },
  },
  ar: {
    home: {
      title: 'أدوات AHADEX - أدوات صور و PDF مجانية عبر الإنترنت تحفظ خصوصيتك',
      description:
        'اضغط الصور وغيّر أبعادها وأزل خلفيتها وادمج وقسم ملفات PDF وأنشئ سيرتك الذاتية مباشرة داخل متصفحك. دون رفع ملفات للخادم أو تسجيل حساب.',
    },
    about: {
      title: 'من نحن - أدوات AHADEX المحلية للخصوصية أولاً',
      description:
        'تعرّف على كيفية قيام أدوات AHADEX بمعالجة الصور والمستندات محلياً داخل متصفحك دون رفع الملفات إلى خوادم خارجية.',
    },
    contact: {
      title: 'اتصل بنا - الدعم والملاحظات | أدوات AHADEX',
      description:
        'تواصل مع فريق أدوات AHADEX للإبلاغ عن الأخطاء أو اقتراح الميزات أو الاستفسارات المتعلقة بالخصوصية والدعم.',
    },
    'privacy-policy': {
      title: 'سياسة الخصوصية - معالجة الملفات محلياً في المتصفح | أدوات AHADEX',
      description:
        'اقرأ سياسة الخصوصية الخاصة بأدوات AHADEX التي توضح معالجة الملفات محلياً، وحفظ مسودات السيرة الذاتية، وإدارة موافقة التحليلات وملفات الارتباط.',
    },
    terms: {
      title: 'شروط الخدمة - أدوات المتصفح للملفات | أدوات AHADEX',
      description:
        'راجع شروط الخدمة التي تحكم استخدام أدوات الصور و PDF والسيرة الذاتية المجانية على أدوات AHADEX وحدود الاستخدام المقبول.',
    },
    disclaimer: {
      title: 'إخلاء المسؤولية - معالجة المتصفح المحلية والقيود | أدوات AHADEX',
      description:
        'إخلاءات مسؤولية مهمة حول المعالجة المحلية في المتصفح، ومراجعة النتائج، وتوفر الخدمة عبر أدوات AHADEX.',
    },
    'cookie-policy': {
      title: 'سياسة ملفات الارتباط والتخزين - تفضيلات الموافقة | أدوات AHADEX',
      description:
        'تفاصيل حول كيفية استخدام أدوات AHADEX لتخزين المتصفح الأساسي وتفضيلات الموافقة وملفات الارتباط الاختيارية بكل شفافية.',
    },
    guides: {
      title: 'أدلة عملية – نصائح الصور وPDF والسيرة الذاتية | AHADEX',
      description:
        'شروحات عملية لضغط الصور لأقل من 100 كيلوبايت وإزالة GPS وEXIF وتقليص ملفات PDF للبريد وبناء سيرة ذاتية متوافقة مع ATS دون رفع الملفات.',
    },
    'guides/compress-image-under-100kb': {
      title: 'ضغط الصورة لأقل من 100 أو 200 كيلوبايت مجاناً | AHADEX',
      description:
        'دليل عملي خطوة بخطوة لتقليل حجم صور JPG وPNG وWebP لأقل من 100 أو 200 كيلوبايت لجوازات السفر وطلبات الوظائف محلياً دون رفع الملفات.',
    },
    'guides/remove-gps-exif-before-sharing': {
      title: 'إزالة موقع GPS وبيانات EXIF من الصور بأمان | AHADEX',
      description:
        'تعرّف على بيانات الموقع والكاميرا المخفية داخل صور iPhone وAndroid وكيفية حذف بيانات EXIF محلياً في متصفحك قبل مشاركتها عبر الإنترنت.',
    },
    'guides/shrink-pdf-for-email': {
      title: 'تقليل حجم ملف PDF للبريد الإلكتروني بوضوح | AHADEX',
      description:
        'تعرّف على متى ينجح ضغط تدفقات كائنات PDF بدون فقدان وكيف تتعامل مع ملفات PDF الممسوحة ضوئياً كبيرة الحجم محلياً داخل متصفحك.',
    },
    'guides/build-ats-friendly-cv-pdf': {
      title: 'إنشاء سيرة ذاتية متوافقة مع ATS بالعربية | AHADEX',
      description:
        'دليل عملي لاختيار قوالب السيرة الذاتية أحادية العمود وتصدير ملفات PDF عربية (RTL) وإنجليزية وبنغالية جاهزة للتقديم محلياً ومجاناً.',
    },
    'guides/create-photo-badge-qr-code': {
      title: 'إنشاء رمز QR قابل للمسح على أي صورة كشارة | AHADEX',
      description:
        'تعلّم كيفية وضع رموز QR للروابط والهاتف وواتساب وWi-Fi وvCard كشارة واضحة على الملصقات والصور دون تشويش أو رفع ملفات للخادم.',
    },
    'guides/pick-hex-colors-wcag-contrast': {
      title: 'التقاط ألوان HEX من الصور وفحص تباين WCAG 2.2 | AHADEX',
      description:
        'استخدم التكبير ومكبّر البكسل لالتقاط أكواد HEX وRGB وHSL من أي صورة، وأنشئ لوحات متناسقة وتحقق من معايير التباين AA وAAA.',
    },
    'not-found': {
      title: 'الصفحة غير موجودة (404) | أدوات AHADEX',
      description: 'تعذر العثور على الصفحة المطلوبة على موقع أدوات AHADEX.',
    },
  },
};

export function getLocalizedStaticMeta(
  slug: StaticRouteSlug | 'not-found',
  locale: AppLocale,
): StaticPageSeoMeta {
  return STATIC_META_TRANSLATIONS[locale]?.[slug] ?? STATIC_META_TRANSLATIONS.en[slug];
}

export const HOME_TRANSLATIONS: Record<AppLocale, HomeTranslationDictionary> = {
  en: {
    seoJsonLd: {
      siteName: 'AHADEX Tools',
      websiteDescription:
        'Privacy-first browser-based image and document utilities with zero server uploads.',
      itemListName: 'AHADEX Free Browser Tools',
      contactType: 'customer support',
      availableLanguages: ['English', 'Bengali', 'Arabic'],
      shareSummary: 'Free browser-based image and PDF tools with zero server uploads.',
    },
    hero: {
      h1: 'Fast, Privacy-First Online File Tools',
      subtitle:
        'Compress, resize, blur faces, strip EXIF tags, remove backgrounds, build CVs, and merge or split PDFs—100% free and processed locally in your browser with zero server uploads.',
      badgeClientSide: '100% Client-Side',
      badgeZeroUpload: '0 Bytes Uploaded',
      badgeNoSignup: 'No Signup Required',
    },
    allTools: {
      heading: 'All Tools',
      countTemplate: '({filtered} of {total})',
      noMatchTemplate: 'No tools matched "{query}".',
    },
    popularTools: {
      heading: 'Popular Tools',
      subheading: 'Quick-start workflows for everyday image optimization and PDF preparation',
      browseDirectory: 'Browse directory ↑',
      highlights: {
        'image-compressor':
          'Shrink photo file weights with live side-by-side quality preview and batch ZIP export.',
        'image-resizer':
          'Lock aspect ratios or crop to exact social and ID pixel sizes without quality drift.',
        'pdf-compressor':
          'Reduce bloated PDF reports for email attachments and web portals in local browser memory.',
        'merge-pdf':
          'Drag, reorder pages across multiple PDFs, and combine them into one crisp document.',
        'online-timer':
          'Run a drift-free browser countdown timer with presets, HMS inputs, and Web Audio chime alerts.',
        'word-counter':
          'Count words, characters, sentences, reading time, and keyword density for EN, BN, and AR text.',
        'scientific-calculator':
          'Solve trig, log, powers, roots, and factorials in DEG/RAD mode with memory and history tape.',
        'pdf-to-jpg':
          'Convert PDF pages to crisp JPG or PNG images at up to 300 DPI with thumbnail selection and ZIP export.',
        'online-stopwatch':
          'Measure centisecond elapsed time, unlimited lap splits, fastest/slowest analysis, and CSV export.',
      },
    },
    categories: {
      heading: 'Browse by Category',
      subheading: 'Select a file category to jump directly to the utility you need',
      toolSingular: 'tool',
      toolPlural: 'tools',
      items: {
        image: {
          title: 'Image Optimization, Privacy & AI',
          description:
            'Compress, resize, strip EXIF/GPS metadata, blur faces, or remove image backgrounds locally.',
        },
        pdf: {
          title: 'PDF Document Utilities',
          description:
            'Compress, merge, split PDFs, or turn photos into clean multi-page PDF documents.',
        },
        document: {
          title: 'CV & Resume Builders',
          description:
            'Create tailored, multi-template PDF resumes step by step directly in your browser.',
        },
        utility: {
          title: 'Data & Web Utilities',
          description:
            'Convert structured JSON payloads into clean, formula-safe CSV tables directly in your browser.',
        },
      },
    },
    howItWorks: {
      heading: 'How It Works',
      subheading: 'Four deterministic steps executed completely on your own device',
      steps: [
        {
          number: '01',
          title: 'Choose Your Utility',
          description:
            'Pick the tool matching your workflow, such as Image Compressor or Image Resizer.',
        },
        {
          number: '02',
          title: 'Select Files Locally',
          description:
            'Drag and drop or browse from your device. Files are read directly in browser memory.',
        },
        {
          number: '03',
          title: 'Adjust Settings & Process',
          description:
            'Configure quality, target dimensions, or output format and run processing locally with zero upload delay.',
        },
        {
          number: '04',
          title: 'Download Clean Output',
          description:
            'Inspect before-and-after metrics and save the resulting file straight to your device.',
        },
      ],
    },
    benefits: {
      heading: 'Why Choose AHADEX Tools?',
      subheading: 'Built around verifiable client-side privacy and practical daily performance',
      items: [
        {
          icon: 'lock',
          title: 'Zero Server Uploads',
          description:
            'All processing executes in browser memory using local Web APIs (and Web Workers for heavy tasks). Your files never leave your computer or phone.',
        },
        {
          icon: 'bolt',
          title: 'Instant Local Speed',
          description:
            'Skip upload queues and server round-trips. Processing starts immediately using your device CPU.',
        },
        {
          icon: 'gift',
          title: 'Free Without Watermarks',
          description:
            'Export clean files without forced watermarks, paywalls, or arbitrary daily caps.',
        },
        {
          icon: 'user',
          title: 'No Account Required',
          description:
            'Open any utility and process files immediately without email registration or login walls.',
        },
      ],
    },
    article: {
      heading: 'Free Online File Tools That Respect Your Privacy',
      intro:
        'AHADEX Tools is a collection of browser-based file utilities designed to help you compress and resize images or optimize, merge, and split PDF documents without uploading private files to remote servers. Every published utility runs directly inside your browser using modern Web APIs, Canvas rendering, local PDF object processing, and Web Workers where background processing helps keep the interface responsive.',
      sections: [
        {
          heading: 'What Makes Browser-Based Processing Different?',
          paragraphs: [
            'Traditional online converters require uploading each file to an external backend server, waiting in a processing queue, and downloading the output again. That creates both a privacy exposure—because sensitive receipts, contracts, or personal photos leave your device—and unnecessary latency on slower connections.',
            'Client-side processing eliminates server transfer entirely. You can inspect your browser network tab while compressing or resizing images and verify that zero file bytes are transmitted over the network. Processing starts immediately using your own CPU and memory.',
          ],
        },
        {
          heading: 'Who Benefits Most from Local Browser Tools?',
          paragraphs: [
            'Web developers optimizing asset payloads for Core Web Vitals, students preparing images for online submissions, small business owners handling internal graphics, and anyone working on mobile or constrained bandwidth benefit from instant local execution with no account creation or subscription locks.',
          ],
        },
        {
          heading: 'Transparent Limitations',
          paragraphs: [
            'Because all computation happens inside your browser tab, maximum file capacity depends on your device RAM and browser support. For typical web images and everyday documents, client-side processing is fast and reliable without risking external data exposure.',
          ],
        },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      subheading: 'Common questions about privacy, browser processing, and file limits',
      items: [
        {
          question: 'Are my files uploaded to a server?',
          answer:
            'No. All tools on AHADEX run entirely in your browser using client-side JavaScript and Web APIs (with Web Workers for heavier image and AI tasks). Your files never leave your device and are never uploaded to any server.',
        },
        {
          question: 'Is AHADEX Tools free to use?',
          answer:
            'Yes, all published tools are completely free with no signup required, no watermarks, and no account gates.',
        },
        {
          question: 'Do you store or log my processed files?',
          answer:
            'No. Because files are processed locally in browser memory, our servers never receive or store your files.',
        },
        {
          question: 'What file formats are supported?',
          answer:
            'Our image utilities support JPEG, PNG, WebP, GIF, and AVIF files depending on browser codec support, and our PDF suite handles standard PDF documents for compression, merging, and splitting. Each tool page lists its exact limits and outputs.',
        },
        {
          question: 'Can I use these tools on mobile devices?',
          answer:
            'Yes. AHADEX Tools works on modern desktop, tablet, and mobile browsers including Chrome, Safari, Firefox, and Edge.',
        },
        {
          question: 'Is there a file size limit?',
          answer:
            'Each tool enforces safe memory thresholds tailored to browser execution so tabs stay responsive, and overall capacity depends on your device RAM.',
        },
      ],
    },
    relatedTools: {
      ariaLabel: 'Related Tools',
      heading: 'Related Tools',
      subheading: 'Explore more free, zero-upload utilities on AHADEX Tools',
      viewAllTools: 'View all tools →',
    },
  },
  bn: {
    seoJsonLd: {
      siteName: 'AHADEX Tools',
      websiteDescription:
        'কোনো সার্ভার আপলোড ছাড়াই প্রাইভেসি-প্রথম ব্রাউজার-ভিত্তিক ছবি ও ডকুমেন্ট ইউটিলিটি।',
      itemListName: 'AHADEX ফ্রি ব্রাউজার টুলস',
      contactType: 'গ্রাহক সহায়তা',
      availableLanguages: ['English', 'Bengali', 'Arabic'],
      shareSummary: 'কোনো সার্ভার আপলোড ছাড়াই ফ্রি ব্রাউজার-ভিত্তিক ছবি ও পিডিএফ টুলস।',
    },
    hero: {
      h1: 'দ্রুত ও প্রাইভেসি-প্রথম অনলাইন ফাইল টুলস',
      subtitle:
        'ছবি কম্প্রেস, রিসাইজ, ফেস ব্লার, EXIF রিমুভ, ব্যাকগ্রাউন্ড রিমুভ, সিভি তৈরি এবং পিডিএফ মার্জ বা স্প্লিট করার প্রয়োজনীয় সব টুল—১০০% ফ্রি এবং সরাসরি আপনার ব্রাউজারে প্রসেস হয়।',
      badgeClientSide: '১০০% ক্লায়েন্ট-সাইড',
      badgeZeroUpload: '০ বাইট আপলোড',
      badgeNoSignup: 'সাইন-আপ ছাড়াই ব্যবহারযোগ্য',
    },
    allTools: {
      heading: 'সব টুলস',
      countTemplate: '({total}টির মধ্যে {filtered}টি)',
      noMatchTemplate: '"{query}"-এর সাথে কোনো টুল মেলেনি।',
    },
    popularTools: {
      heading: 'জনপ্রিয় টুলস',
      subheading: 'দৈনন্দিন ছবি অপ্টিমাইজেশন ও পিডিএফ প্রস্তুতির দ্রুত সমাধান',
      browseDirectory: 'সব টুলস তালিকা ↑',
      highlights: {
        'image-compressor':
          'আগে-পরে মানের তুলনা দেখে একসাথে একাধিক ছবির সাইজ কমিয়ে দ্রুত ZIP-এ ডাউনলোড করুন।',
        'image-resizer':
          'অ্যাস্পেক্ট রেশিও ঠিক রেখে সোশ্যাল মিডিয়া বা আইডি কার্ডের নিখুঁত পিক্সেল মাপে রিসাইজ করুন।',
        'pdf-compressor':
          'ইমেইল অ্যাটাচমেন্ট বা সরকারি পোর্টালের জন্য বড় পিডিএফ ফাইল সহজেই হালকা করে নিন।',
        'merge-pdf': 'একাধিক পিডিএফ ফাইলের পাতা সাজিয়ে মুহূর্তেই একত্রে একটি পরিপাটি ডকুমেন্টে যুক্ত করুন।',
        'online-timer':
          'প্রিসেট, কাস্টম সময় ও অ্যালার্ম সাউন্ডসহ ব্রাউজারে ড্রিফট-মুক্ত কাউন্টডাউন টাইমার চালান।',
        'word-counter':
          'বাংলা, ইংরেজি ও আরবি লেখার শব্দ, অক্ষর, বাক্য, পড়ার সময় ও কিওয়ার্ড ডেনসিটি দেখুন।',
        'scientific-calculator':
          'DEG/RAD ত্রিকোণমিতি, লগ, ঘাত, বর্গমূল ও ফ্যাক্টোরিয়াল মেমোরি ও হিস্টোরিসহ সমাধান করুন।',
        'pdf-to-jpg':
          'থাম্বনেইল বাছাই, ৩০০ DPI মান ও ZIP ডাউনলোডসহ সরাসরি ব্রাউজারে PDF পেজ JPG/PNG করুন।',
        'online-stopwatch':
          'মিলিসেকেন্ড নির্ভুলতায় সময়, ল্যাপ স্প্লিট, দ্রুততম/ধীরতম ল্যাপ ও CSV রিপোর্ট তৈরি করুন।',
      },
    },
    categories: {
      heading: 'ক্যাটাগরি অনুযায়ী দেখুন',
      subheading: 'আপনার প্রয়োজনীয় ইউটিলিটিতে সরাসরি যেতে একটি ক্যাটাগরি নির্বাচন করুন',
      toolSingular: 'টি টুল',
      toolPlural: 'টি টুলস',
      items: {
        image: {
          title: 'ছবি অপ্টিমাইজেশন, প্রাইভেসি ও AI',
          description:
            'ব্রাউজারের ভেতরেই ছবি কম্প্রেস, রিসাইজ, EXIF/GPS অপসারণ, মুখ ব্লার এবং ব্যাকগ্রাউন্ড রিমুভ করুন।',
        },
        pdf: {
          title: 'পিডিএফ ডকুমেন্ট ইউটিলিটি',
          description:
            'সার্ভারে আপলোড না করেই পিডিএফ কম্প্রেস, মার্জ, স্প্লিট ও ছবি থেকে পিডিএফ তৈরি করুন।',
        },
        document: {
          title: 'সিভি ও রেজুমে বিল্ডার',
          description:
            'ধাপে ধাপে ব্রাউজার থেকেই প্রফেশনাল মাল্টি-টেমপ্লেট পিডিএফ সিভি তৈরি ও ডাউনলোড করুন।',
        },
        utility: {
          title: 'ডেটা ও ওয়েব ইউটিলিটি',
          description:
            'সরাসরি ব্রাউজারে JSON ডেটা থেকে ফর্মুলা-নিরাপদ ও পরিচ্ছন্ন CSV টেবিল তৈরি করে ডাউনলোড করুন।',
        },
      },
    },
    howItWorks: {
      heading: 'যেভাবে কাজ করে',
      subheading: 'চারটি সহজ ধাপ—পুরোটাই সম্পন্ন হয় আপনার নিজের ডিভাইসে',
      steps: [
        {
          number: '০১',
          title: 'প্রয়োজনীয় টুল বেছে নিন',
          description:
            'আপনার কাজের ধরন অনুযায়ী Image Compressor বা Image Resizer-এর মতো উপযুক্ত টুল নির্বাচন করুন।',
        },
        {
          number: '০২',
          title: 'লোকালি ফাইল বাছাই করুন',
          description:
            'ডিভাইস থেকে ফাইল ড্র্যাগ-অ্যান্ড-ড্রপ বা ব্রাউজ করুন। ফাইলগুলো সরাসরি ব্রাউজারের মেমোরিতে পড়া হয়।',
        },
        {
          number: '০৩',
          title: 'সেটিংস ঠিক করে প্রসেস করুন',
          description:
            'কোয়ালিটি, নির্ধারিত পিক্সেল মাপ বা আউটপুট ফরম্যাট ঠিক করুন এবং কোনো আপলোড অপেক্ষা ছাড়াই সাথে সাথে প্রসেস করুন।',
        },
        {
          number: '০৪',
          title: 'পরিচ্ছন্ন ফাইল ডাউনলোড করুন',
          description:
            'আগের ও পরের ফাইলের তুলনা দেখে নিন এবং ওয়াটারমার্ক ছাড়াই ফাইলটি সরাসরি ডিভাইসে সেভ করুন।',
        },
      ],
    },
    benefits: {
      heading: 'কেন AHADEX Tools বেছে নেবেন?',
      subheading: 'যাচাইযোগ্য ক্লায়েন্ট-সাইড গোপনীয়তা এবং বাস্তবিক দ্রুত পারফরম্যান্সের সমন্বয়',
      items: [
        {
          icon: 'lock',
          title: 'সার্ভারে কোনো আপলোড নেই',
          description:
            'সব প্রসেসিং আপনার ব্রাউজারের মেমোরিতে লোকাল Web API (এবং ভারী কাজের ক্ষেত্রে Web Workers) ব্যবহার করে চলে। আপনার ফাইল কখনোই কম্পিউটার বা ফোন ছেড়ে বাইরে যায় না।',
        },
        {
          icon: 'bolt',
          title: 'তাৎক্ষণিক লোকাল গতি',
          description:
            'আপলোড কিউ বা সার্ভার অপেক্ষার ঝামেলা ছাড়াই আপনার ডিভাইসের CPU ব্যবহার করে সঙ্গে সঙ্গে কাজ শুরু হয়।',
        },
        {
          icon: 'gift',
          title: 'ওয়াটারমার্ক ছাড়াই ফ্রি',
          description:
            'কোনো জোরপূর্বক ওয়াটারমার্ক, পেওয়াল বা দৈনিক ব্যবহারের সীমাবদ্ধতা ছাড়াই পরিচ্ছন্ন ফাইল এক্সপোর্ট করুন।',
        },
        {
          icon: 'user',
          title: 'অ্যাকাউন্টের প্রয়োজন নেই',
          description: 'ইমেইল নিবন্ধন বা লগইনের বাধা ছাড়াই যেকোনো টুল খুলে সরাসরি ব্যবহার শুরু করুন।',
        },
      ],
    },
    article: {
      heading: 'আপনার গোপনীয়তাকে সম্মান করা ফ্রি অনলাইন ফাইল টুলস',
      intro:
        'AHADEX Tools হলো ব্রাউজার-ভিত্তিক আধুনিক ফাইল ইউটিলিটির একটি সমৃদ্ধ সংগ্রহ, যা ব্যক্তিগত ফাইল দূরবর্তী সার্ভারে আপলোড না করেই ছবি কম্প্রেস, রিসাইজ, ব্যাকগ্রাউন্ড রিমুভ এবং পিডিএফ অপ্টিমাইজ, মার্জ ও স্প্লিট করতে সাহায্য করে। প্রতিটি টুল আধুনিক Web API, Canvas রেন্ডারিং, লোকাল পিডিএফ প্রসেসিং এবং প্রয়োজনে Web Workers ব্যবহার করে সরাসরি আপনার নিজের হার্ডওয়্যারে কাজ করে।',
      sections: [
        {
          heading: 'ব্রাউজার-ভিত্তিক প্রসেসিং কেন আলাদা?',
          paragraphs: [
            'প্রচলিত অনলাইন কনভার্টারগুলোতে প্রতিটি ফাইল বাইরের ব্যাকএন্ড সার্ভারে আপলোড করতে হয়, প্রসেসিং লাইনে অপেক্ষা করতে হয় এবং পরে আবার ডাউনলোড করতে হয়। এতে একদিকে যেমন সংবেদনশীল রসিদ, চুক্তিপত্র বা ব্যক্তিগত ছবির গোপনীয়তা ঝুঁকির মুখে পড়ে, তেমনি ধীর গতির ইন্টারনেটে অযথা সময় নষ্ট হয়।',
            'ক্লায়েন্ট-সাইড প্রসেসিং সার্ভার ট্রান্সফারের প্রয়োজনই পুরোপুরি দূর করে। ছবি কম্প্রেস বা রিসাইজ করার সময় আপনি ব্রাউজারের Network ট্যাব পরীক্ষা করলেই নিশ্চিত হতে পারবেন যে নেটওয়ার্কে শূন্য বাইট ফাইল পাঠানো হচ্ছে।',
          ],
        },
        {
          heading: 'লোকাল ব্রাউজার টুলস থেকে কারা সবচেয়ে বেশি উপকৃত হন?',
          paragraphs: [
            'ওয়েবসাইটের Core Web Vitals ও স্পিড বাড়াতে ওয়েব ডেভেলপাররা, অনলাইন আবেদন বা পরীক্ষার ফর্মের জন্য শিক্ষার্থীরা, দৈনন্দিন ইনভয়েস ও ডকুমেন্ট সামলানো ক্ষুদ্র উদ্যোক্তারা এবং সীমিত ব্যান্ডউইথ বা মোবাইল ব্যবহারকারীরা কোনো অ্যাকাউন্ট বা সাবস্ক্রিপশন ছাড়াই তাৎক্ষণিক এই সুবিধা পান।',
          ],
        },
        {
          heading: 'স্বচ্ছ সীমাবদ্ধতা',
          paragraphs: [
            'সব হিসাব-নিকাশ যেহেতু আপনার ব্রাউজার ট্যাবের ভেতরেই হয়, তাই সর্বোচ্চ ফাইলের ধারণক্ষমতা আপনার ডিভাইসের র‍্যাম (RAM) ও ব্রাউজার সাপোর্টের ওপর নির্ভর করে। সাধারণ ওয়েব ছবি এবং প্রতিদিনের ডকুমেন্টের ক্ষেত্রে কোনো বাইরের ডেটা ঝুঁকি ছাড়াই এটি অত্যন্ত দ্রুত ও নির্ভরযোগ্য।',
          ],
        },
      ],
    },
    faq: {
      heading: 'সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর (FAQ)',
      subheading: 'গোপনীয়তা, ব্রাউজার প্রসেসিং এবং ফাইলের সীমা নিয়ে সাধারণ প্রশ্ন',
      items: [
        {
          question: 'আমার ফাইল কি কোনো সার্ভারে আপলোড করা হয়?',
          answer:
            'না। AHADEX-এর সব টুল ক্লায়েন্ট-সাইড JavaScript ও Web API (এবং ভারী ইমেজ/AI টাস্কে Web Workers) ব্যবহার করে সম্পূর্ণ আপনার ব্রাউজারে চলে। আপনার ফাইল কখনোই আপনার ডিভাইস ছেড়ে কোনো সার্ভারে যায় না।',
        },
        {
          question: 'AHADEX Tools কি ব্যবহার করতে সম্পূর্ণ ফ্রি?',
          answer:
            'হ্যাঁ, প্রকাশিত সব টুলই সম্পূর্ণ ফ্রি। এতে কোনো সাইন-আপ, ওয়াটারমার্ক বা অ্যাকাউন্টের বাধ্যবাধকতা নেই।',
        },
        {
          question: 'আপনারা কি আমার প্রসেস করা ফাইল সংরক্ষণ বা লগ করেন?',
          answer:
            'না। যেহেতু ফাইলগুলো ব্রাউজারের মেমোরিতে লোকালি প্রসেস হয়, তাই আমাদের সার্ভার কখনোই আপনার ফাইল গ্রহণ বা সংরক্ষণ করে না।',
        },
        {
          question: 'কোন কোন ফাইল ফরম্যাট সাপোর্ট করে?',
          answer:
            'আমাদের ইমেজ টুলগুলো ব্রাউজার কোডেক অনুযায়ী JPEG, PNG, WebP, GIF এবং AVIF ফাইল সাপোর্ট করে এবং পিডিএফ টুলগুলো কম্প্রেশন, মার্জ ও স্প্লিটের জন্য স্ট্যান্ডার্ড PDF ডকুমেন্ট সাপোর্ট করে। প্রতিটি টুলের পেজে নির্ধারিত সীমা উল্লেখ আছে।',
        },
        {
          question: 'আমি কি মোবাইল ফোনে এই টুলগুলো ব্যবহার করতে পারব?',
          answer:
            'অবশ্যই। Chrome, Safari, Firefox এবং Edge সহ আধুনিক ডেস্কটপ, ট্যাবলেট ও মোবাইল ব্রাউজারে AHADEX Tools নিখুঁতভাবে কাজ করে।',
        },
        {
          question: 'ফাইলের সাইজের কোনো সীমা আছে কি?',
          answer:
            'ব্রাউজার ট্যাব যাতে হ্যাং না হয় সেজন্য প্রতিটি টুলে নিরাপদ মেমোরি সীমা নির্ধারণ করা আছে; সামগ্রিক সক্ষমতা আপনার ডিভাইসের র‍্যামের ওপর নির্ভর করে।',
        },
      ],
    },
    relatedTools: {
      ariaLabel: 'সম্পর্কিত টুলস',
      heading: 'অন্যান্য দরকারি টুলস',
      subheading: 'AHADEX Tools-এ আপলোড-বিহীন আরও ফ্রি ইউটিলিটি ব্যবহার করে দেখুন',
      viewAllTools: 'সব টুলস দেখুন →',
    },
  },
  ar: {
    seoJsonLd: {
      siteName: 'أدوات AHADEX',
      websiteDescription:
        'أدوات للصور والمستندات تعمل عبر المتصفح وتضع الخصوصية أولاً دون أي رفع إلى الخوادم.',
      itemListName: 'أدوات AHADEX المجانية عبر المتصفح',
      contactType: 'دعم العملاء',
      availableLanguages: ['English', 'Bengali', 'Arabic'],
      shareSummary: 'أدوات مجانية للصور و PDF تعمل في المتصفح دون رفع ملفات للخادم.',
    },
    hero: {
      h1: 'أدوات ملفات سريعة عبر الإنترنت تحفظ خصوصيتك أولاً',
      subtitle:
        'اضغط الصور وغيّر أبعادها وموّه الوجوه وأزل بيانات EXIF وخلفيات الصور، أو أنشئ سيرتك الذاتية وادمج وقسم ملفات PDF—مجانية 100% وتعمل محلياً في متصفحك دون رفع أي ملفات.',
      badgeClientSide: 'معالجة محلية 100%',
      badgeZeroUpload: '0 بايت مرفوع للخادم',
      badgeNoSignup: 'دون تسجيل حساب',
    },
    allTools: {
      heading: 'جميع الأدوات',
      countTemplate: '({filtered} من {total})',
      noMatchTemplate: 'لم تطابق أي أداة عبارة البحث «{query}».',
    },
    popularTools: {
      heading: 'الأدوات الشائعة',
      subheading: 'مسارات عمل سريعة لتحسين الصور اليومية وتجهيز مستندات PDF',
      browseDirectory: 'استعرض الدليل ↑',
      highlights: {
        'image-compressor':
          'قلّص حجم الصور مع مقارنة الجودة مباشرة قبل الحفظ وتنزيل الدفعات في ملف ZIP.',
        'image-resizer':
          'اضبط الأبعاد بالبكسل مع الحفاظ على التناسب لمنصات التواصل والنماذج الرسمية.',
        'pdf-compressor':
          'خفّض حجم تقارير PDF الكبيرة لتلائم البريد الإلكتروني وبوابات التقديم بسهولة.',
        'merge-pdf': 'رتّب الملفات واسحب الصفحات لدمج عدة مستندات PDF في ملف واحد منظم.',
        'online-timer':
          'اضبط مؤقت عد تنازلي خالٍ من الانحراف مع قوالب جاهزة وتنبيهات صوتية داخل المتصفح.',
        'word-counter':
          'احسب الكلمات والأحرف والجمل وزمن القراءة وكثافة الكلمات بدقة للعربية والإنجليزية والبنغالية.',
        'scientific-calculator':
          'احسب الدوال المثلثية واللوغاريتمات والأسس والمضروب بوضع DEG وRAD مع ذاكرة وسجل تفاعلي.',
        'pdf-to-jpg':
          'حوّل صفحات PDF إلى صور JPG أو PNG حتى 300 DPI مع معاينة المصغّرات وتنزيل ملف ZIP.',
        'online-stopwatch':
          'قس الوقت بدقة أجزاء الثانية مع لفات غير محدودة وتحليل الأسرع والأبطأ وتصدير CSV.',
      },
    },
    categories: {
      heading: 'التصفح حسب التصنيف',
      subheading: 'اختر فئة الملفات للانتقال مباشرة إلى الأداة التي تحتاجها',
      toolSingular: 'أداة',
      toolPlural: 'أدوات',
      items: {
        image: {
          title: 'تحسين الصور والخصوصية والذكاء الاصطناعي',
          description:
            'اضغط الصور وغيّر أبعادها وأزل بيانات EXIF/GPS وموّه الوجوه أو أزل الخلفية محلياً في متصفحك.',
        },
        pdf: {
          title: 'أدوات مستندات PDF',
          description:
            'اضغط مستندات PDF وادمجها وقسمها أو حوّل الصور إلى ملفات PDF متعددة الصفحات محلياً.',
        },
        document: {
          title: 'منشئ السيرة الذاتية والمستندات',
          description:
            'صمم سيرة ذاتية احترافية بصيغة PDF خطوة بخطوة مع قوالب متعددة مباشرة من متصفحك.',
        },
        utility: {
          title: 'أدوات البيانات والويب',
          description: 'حوّل بيانات JSON المهيكلة إلى جداول CSV نظيفة وآمنة مباشرة داخل متصفحك.',
        },
      },
    },
    howItWorks: {
      heading: 'كيف تعمل الأدوات',
      subheading: 'أربع خطوات واضحة تُنفذ بالكامل على جهازك الشخصي',
      steps: [
        {
          number: '01',
          title: 'اختر الأداة المناسبة',
          description:
            'حدد الأداة المطابقة لعملك مثل ضاغط الصور أو أداة تغيير أبعاد الصور أو دمج PDF.',
        },
        {
          number: '02',
          title: 'حدد الملفات محلياً',
          description:
            'اسحب الملفات وأفلتها أو اخترها من جهازك. تُقرأ الملفات مباشرة داخل ذاكرة المتصفح.',
        },
        {
          number: '03',
          title: 'اضبط الإعدادات وعالج فوراً',
          description:
            'اختر الجودة أو الأبعاد أو تنسيق الإخراج وشغّل المعالجة محلياً دون أي انتظار للرفع.',
        },
        {
          number: '04',
          title: 'نزّل النتيجة النظيفة',
          description: 'عاين مؤشرات الحجم قبل وبعد المعالجة واحفظ الملف الناتج مباشرة على جهازك.',
        },
      ],
    },
    benefits: {
      heading: 'لماذا تختار أدوات AHADEX؟',
      subheading: 'مبنية على خصوصية محلية قابلة للتحقق وأداء عملي سريع كل يوم',
      items: [
        {
          icon: 'lock',
          title: 'دون رفع إلى الخادم إطلاقاً',
          description:
            'تُنفذ جميع العمليات داخل ذاكرة المتصفح عبر واجهات الويب المحلية (ومع Web Workers للمهام الثقيلة). لا تغادر ملفاتك حاسوبك أو هاتفك أبداً.',
        },
        {
          icon: 'bolt',
          title: 'سرعة محلية فورية',
          description: 'تجاوز طوابير الرفع وبطء الشبكة. تبدأ المعالجة فوراً باستخدام معالج جهازك.',
        },
        {
          icon: 'gift',
          title: 'مجانية بدون علامات مائية',
          description: 'صدّر ملفات نظيفة تماماً دون علامات مائية إجبارية أو حواجز دفع أو قيود يومية.',
        },
        {
          icon: 'user',
          title: 'دون الحاجة إلى حساب',
          description: 'افتح أي أداة وعالج ملفاتك فوراً دون تسجيل بريد إلكتروني أو كلمات مرور.',
        },
      ],
    },
    article: {
      heading: 'أدوات ملفات مجانية عبر الإنترنت تحترم خصوصيتك بالكامل',
      intro:
        'أدوات AHADEX هي مجموعة من الأدوات العملية داخل المتصفح، صُممت لمساعدتك على ضغط الصور وتغيير أبعادها أو تحسين ملفات PDF ودمجها وتقسيمها دون رفع مستنداتك الخاصة إلى خوادم بعيدة. تعمل كل أداة مباشرة داخل متصفحك عبر واجهات الويب الحديثة و Canvas ومعالجة PDF المحلية مع استخدام Web Workers في المهام الثقيلة لتبقى ملفاتك على جهازك.',
      sections: [
        {
          heading: 'ما الذي يميز المعالجة المحلية داخل المتصفح؟',
          paragraphs: [
            'تتطلب المحولات التقليدية عبر الإنترنت رفع كل ملف إلى خادم خارجي والانتظار في طابور المعالجة ثم تنزيل النتيجة مرة أخرى، مما يعرض الفواتير أو العقود أو الصور الشخصية لمخاطر الخصوصية ويسبب بطئاً غير ضروري على الاتصالات الضعيفة.',
            'المعالجة من جانب العميل تلغي نقل الملفات عبر الخادم تماماً. يمكنك مراقبة علامة الشبكة (Network) في متصفحك أثناء ضغط الصور للتأكد من عدم إرسال أي بايت من ملفاتك عبر الإنترنت.',
          ],
        },
        {
          heading: 'من يستفيد أكثر من أدوات المتصفح المحلية؟',
          paragraphs: [
            'مطورو الويب الذين يحسنون أحجام الصور لمؤشرات الأداء (Core Web Vitals)، والطلاب الذين يجهزون مستندات التقديم، وأصحاب الأعمال الصغيرة، وكل من يعمل عبر الهاتف أو اتصال محدود يستفيد من التنفيذ المحلي الفوري دون حسابات أو اشتراكات.',
          ],
        },
        {
          heading: 'حدود واضحة وشفافة',
          paragraphs: [
            'نظراً لأن جميع العمليات تتم داخل تبويب المتصفح، فإن السعة القصوى للملفات تعتمد على ذاكرة الوصول العشوائي (RAM) لجهازك ودعم المتصفح. بالنسبة لصور الويب المعتادة والمستندات اليومية، توفر المعالجة المحلية سرعة وموثوقية عالية دون أي مخاطر.',
          ],
        },
      ],
    },
    faq: {
      heading: 'الأسئلة الشائعة',
      subheading: 'إجابات واضحة حول الخصوصية، المعالجة في المتصفح، وحدود الملفات',
      items: [
        {
          question: 'هل يتم رفع ملفاتي إلى أي خادم؟',
          answer:
            'لا. تعمل جميع الأدوات في AHADEX بالكامل داخل متصفحك عبر JavaScript وواجهات الويب المحلية (مع Web Workers لمهام الصور والذكاء الاصطناعي الثقيلة). لا تغادر ملفاتك جهازك أبداً ولا يتم رفعها لأي خادم.',
        },
        {
          question: 'هل أدوات AHADEX مجانية الاستخدام؟',
          answer: 'نعم، جميع الأدوات المتاحة مجانية تماماً دون تسجيل دخول ودون علامات مائية.',
        },
        {
          question: 'هل تقومون بتخزين أو تسجيل الملفات التي أعالجها؟',
          answer:
            'لا. لأن المعالجة تتم محلياً في ذاكرة المتصفح، لا تستقبل خوادمنا ملفاتك ولا تخزنها مطلقاً.',
        },
        {
          question: 'ما صيغ الملفات المدعومة؟',
          answer:
            'تدعم أدوات الصور صيغ JPEG و PNG و WebP و GIF و AVIF حسب دعم المتصفح، كما تدعم أدوات PDF المستندات القياسية للضغط والدمج والتقسيم. وتوضح صفحة كل أداة الحدود والمخرجات الدقيقة.',
        },
        {
          question: 'هل يمكنني استخدام هذه الأدوات على الهاتف المحمول؟',
          answer:
            'نعم. تعمل أدوات AHADEX بسلاسة على المتصفحات الحديثة في أجهزة الكمبيوتر والأجهزة اللوحية والهواتف الذكية مثل Chrome و Safari و Firefox و Edge.',
        },
        {
          question: 'هل يوجد حد أقصى لحجم الملفات؟',
          answer:
            'تفرض كل أداة حدود ذاكرة آمنة تضمن استجابة المتصفح بسلاسة، وتعتمد السعة الإجمالية على ذاكرة جهازك.',
        },
      ],
    },
    relatedTools: {
      ariaLabel: 'أدوات ذات صلة',
      heading: 'أدوات ذات صلة',
      subheading: 'استكشف المزيد من الأدوات المجانية دون رفع ملفات على AHADEX',
      viewAllTools: 'عرض جميع الأدوات →',
    },
  },
};
