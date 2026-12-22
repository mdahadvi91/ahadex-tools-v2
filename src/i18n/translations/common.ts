import type { AppLocale } from '../config';

export interface CommonTranslationDictionary {
  readonly brand: {
    readonly primary: string;
    readonly secondary: string;
    readonly logoAlt: string;
  };
  readonly header: {
    readonly primaryNavAria: string;
    readonly home: string;
    readonly allTools: string;
    readonly categories: string;
    readonly about: string;
    readonly contact: string;
    readonly guides: string;
    readonly findToolLabel: string;
    readonly searchPlaceholder: string;
    readonly matchingToolsAria: string;
    readonly noToolsMatchedPrefix: string;
    readonly noToolsMatchedSuffix: string;
    readonly browseToolsCta: string;
    readonly toggleMenuAria: string;
    readonly skipToContent: string;
  };
  readonly mobileNav: {
    readonly ariaLabel: string;
    readonly findInMenuLabel: string;
    readonly searchPlaceholder: string;
    readonly imageToolsHeading: string;
    readonly pdfToolsHeading: string;
    readonly cvDocumentsHeading: string;
    readonly utilityToolsHeading: string;
  };
  readonly footer: {
    readonly tagline: string;
    readonly toolsHeading: string;
    readonly legalHeading: string;
    readonly aboutUs: string;
    readonly contactUs: string;
    readonly privacyPolicy: string;
    readonly termsOfService: string;
    readonly disclaimer: string;
    readonly cookiePolicy: string;
    readonly guides: string;
    readonly openSourceGithub: string;
    readonly privacyCookieSettings: string;
    readonly copyrightSuffix: string;
    readonly processingBadge: string;
  };
  readonly sidebar: {
    readonly ariaLabel: string;
    readonly imageUtilities: string;
    readonly pdfUtilities: string;
    readonly cvDocuments: string;
    readonly utilityTools: string;
    readonly onThisPage: string;
    readonly sectionLinks: {
      readonly tools: string;
      readonly popularTools: string;
      readonly categories: string;
      readonly howItWorks: string;
      readonly benefits: string;
      readonly guide: string;
      readonly faq: string;
    };
    readonly privacySummary: string;
    readonly readPrivacyPolicy: string;
  };
  readonly breadcrumbs: {
    readonly ariaLabel: string;
    readonly home: string;
    readonly staticSegments: {
      readonly about: string;
      readonly contact: string;
      readonly 'privacy-policy': string;
      readonly terms: string;
      readonly disclaimer: string;
      readonly 'cookie-policy': string;
      readonly guides: string;
      readonly 'compress-image-under-100kb': string;
      readonly 'remove-gps-exif-before-sharing': string;
      readonly 'shrink-pdf-for-email': string;
      readonly 'build-ats-friendly-cv-pdf': string;
      readonly 'create-photo-badge-qr-code': string;
      readonly 'pick-hex-colors-wcag-contrast': string;
    };
  };
  readonly consent: {
    readonly regionAria: string;
    readonly heading: string;
    readonly bodyPrefix: string;
    readonly cookiePolicyLink: string;
    readonly rejectAll: string;
    readonly customize: string;
    readonly acceptAll: string;
    readonly essentialTitle: string;
    readonly essentialDesc: string;
    readonly analyticsTitle: string;
    readonly analyticsDesc: string;
    readonly adsTitle: string;
    readonly adsDesc: string;
    readonly adsRequiresCmpDesc: string;
    readonly cancel: string;
    readonly savePreferences: string;
  };
  readonly toolsUi: {
    readonly categoryTabsAria: string;
    readonly categoryTabAll: string;
    readonly categoryTabImage: string;
    readonly categoryTabPdf: string;
    readonly categoryTabDocument: string;
    readonly categoryTabUtility: string;
    readonly searchPlaceholder: string;
    readonly searchAria: string;
    readonly clearSearchAria: string;
    readonly defaultEmptyMessage: string;
    readonly resetSearchFilters: string;
    readonly addFavoriteTemplate: string;
    readonly removeFavoriteTemplate: string;
    readonly categoryLabels: {
      readonly image: string;
      readonly pdf: string;
      readonly document: string;
      readonly utility: string;
    };
  };
  readonly shareCard: {
    readonly ariaPrefix: string;
    readonly headingPrefix: string;
    readonly description: string;
    readonly shareNative: string;
    readonly copyLink: string;
    readonly linkCopied: string;
    readonly whatsappLabel: string;
    readonly twitterLabel: string;
    readonly linkedinLabel: string;
    readonly redditLabel: string;
    readonly shareOnChannelTemplate: string;
    readonly redditTitleSuffix: string;
  };
  readonly fileUi: {
    readonly dropMultiple: string;
    readonly dropSingle: string;
    readonly chooseMultipleAria: string;
    readonly chooseSingleAria: string;
    readonly remove: string;
    readonly progressFallbackAria: string;
    readonly downloadZipTemplate: string;
    readonly nextStepsHeading: string;
    readonly statuses: {
      readonly pending: string;
      readonly processing: string;
      readonly done: string;
      readonly error: string;
    };
    readonly policyErrors: {
      readonly empty: string;
      readonly tooLarge: string;
      readonly invalidType: string;
      readonly batchTooLarge: string;
      readonly batchEmpty: string;
      readonly unknown: string;
    };
  };
}

export const COMMON_TRANSLATIONS: Record<AppLocale, CommonTranslationDictionary> = {
  en: {
    brand: {
      primary: 'AHADEX',
      secondary: 'Tools',
      logoAlt: 'AHADEX Tools logo',
    },
    header: {
      primaryNavAria: 'Primary navigation',
      home: 'Home',
      allTools: 'All Tools',
      categories: 'Categories',
      about: 'About',
      contact: 'Contact',
      guides: 'Guides',
      findToolLabel: 'Find a tool',
      searchPlaceholder: 'Search tools...',
      matchingToolsAria: 'Matching tools',
      noToolsMatchedPrefix: 'No tools matched “',
      noToolsMatchedSuffix: '”.',
      browseToolsCta: 'Browse Tools',
      toggleMenuAria: 'Toggle navigation menu',
      skipToContent: 'Skip to main content',
    },
    mobileNav: {
      ariaLabel: 'Mobile navigation',
      findInMenuLabel: 'Find a tool in menu',
      searchPlaceholder: 'Search any tool (e.g., CV, Merge PDF, Resize)...',
      imageToolsHeading: 'Image Tools',
      pdfToolsHeading: 'PDF Tools',
      cvDocumentsHeading: 'CV & Documents',
      utilityToolsHeading: 'Data & Web Tools',
    },
    footer: {
      tagline:
        'Privacy-first browser utilities. Every image and PDF operation runs locally on your device with zero server uploads.',
      toolsHeading: 'Tools',
      legalHeading: 'Company & Legal',
      aboutUs: 'About Us',
      contactUs: 'Contact Us',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      disclaimer: 'Disclaimer',
      cookiePolicy: 'Cookie Policy',
      guides: 'Guides',
      openSourceGithub: 'Open Source on GitHub',
      privacyCookieSettings: 'Privacy & Cookie Settings',
      copyrightSuffix: 'AHADEX Tools. All rights reserved.',
      processingBadge: 'Client-side processing · Zero server file storage',
    },
    sidebar: {
      ariaLabel: 'Tools and page sections sidebar',
      imageUtilities: 'Image Utilities',
      pdfUtilities: 'PDF Utilities',
      cvDocuments: 'CV & Documents',
      utilityTools: 'Data & Web Tools',
      onThisPage: 'On This Page',
      sectionLinks: {
        tools: 'All Tools',
        popularTools: 'Popular Tools',
        categories: 'Categories',
        howItWorks: 'How It Works',
        benefits: 'Privacy & Benefits',
        guide: 'Processing Guide',
        faq: 'FAQ',
      },
      privacySummary:
        'All processing runs locally in browser memory. Zero files leave your device.',
      readPrivacyPolicy: 'Read Privacy Policy',
    },
    breadcrumbs: {
      ariaLabel: 'Breadcrumb',
      home: 'Home',
      staticSegments: {
        about: 'About Us',
        contact: 'Contact Us',
        'privacy-policy': 'Privacy Policy',
        terms: 'Terms of Service',
        disclaimer: 'Disclaimer',
        'cookie-policy': 'Cookie Policy',
        guides: 'Guides',
        'compress-image-under-100kb': 'Compress Image Under 100 KB',
        'remove-gps-exif-before-sharing': 'Remove GPS & EXIF Metadata',
        'shrink-pdf-for-email': 'Shrink PDF for Email',
        'build-ats-friendly-cv-pdf': 'Build ATS-Friendly CV',
        'create-photo-badge-qr-code': 'Photo Badge QR Guide',
        'pick-hex-colors-wcag-contrast': 'HEX Colors & WCAG Guide',
      },
    },
    consent: {
      regionAria: 'Privacy and cookie preferences',
      heading: 'Your Privacy Preferences',
      bodyPrefix:
        'All files are processed locally in your browser with zero uploads. We store your consent choice locally and keep optional analytics and advertising off unless enabled by you and configured on this site.',
      cookiePolicyLink: 'Cookie Policy',
      rejectAll: 'Reject All',
      customize: 'Customize',
      acceptAll: 'Accept All',
      essentialTitle: 'Essential Storage (Always Active)',
      essentialDesc:
        'Saves your privacy choice in browser localStorage. Files remain local on your device.',
      analyticsTitle: 'Optional Analytics',
      analyticsDesc:
        'Aggregate usage and UX metrics via Microsoft Clarity or Google Analytics only when configured and permitted—never filenames or file contents.',
      adsTitle: 'Optional Advertising',
      adsDesc:
        'Enables Google AdSense slots only once configured, eligible under a Google-certified CMP, and consented to (this banner is not itself a certified TCF CMP).',
      adsRequiresCmpDesc:
        'Disabled (fail closed): personalized ads require an active Google-certified TCF CMP signal.',
      cancel: 'Cancel',
      savePreferences: 'Save Preferences',
    },
    toolsUi: {
      categoryTabsAria: 'Tool categories',
      categoryTabAll: 'All Tools',
      categoryTabImage: 'Image Tools',
      categoryTabPdf: 'PDF Tools',
      categoryTabDocument: 'CV & Document',
      categoryTabUtility: 'Data & Web Tools',
      searchPlaceholder: 'Search tools (e.g., compress, PDF, CV)...',
      searchAria: 'Search tools',
      clearSearchAria: 'Clear search',
      defaultEmptyMessage: 'No matching tools found.',
      resetSearchFilters: 'Reset Search & Filters',
      addFavoriteTemplate: 'Add {tool} to favourites',
      removeFavoriteTemplate: 'Remove {tool} from favourites',
      categoryLabels: {
        image: 'Image Tool',
        pdf: 'PDF Tool',
        document: 'CV & Document',
        utility: 'Browser Utility',
      },
    },
    shareCard: {
      ariaPrefix: 'Share',
      headingPrefix: 'Find this useful? Share',
      description:
        'Free, watermark-free, and 100% browser-based — share a direct link with teammates or friends.',
      shareNative: 'Share',
      copyLink: 'Copy Link',
      linkCopied: 'Link Copied',
      whatsappLabel: 'WhatsApp',
      twitterLabel: 'X / Twitter',
      linkedinLabel: 'LinkedIn',
      redditLabel: 'Reddit',
      shareOnChannelTemplate: 'Share {title} on {channel}',
      redditTitleSuffix: 'Free Zero-Upload Browser Tool',
    },
    fileUi: {
      dropMultiple: 'Drop files here, or click to browse',
      dropSingle: 'Drop a file here, or click to browse',
      chooseMultipleAria: 'Choose files to upload',
      chooseSingleAria: 'Choose a file to upload',
      remove: 'Remove',
      progressFallbackAria: 'Progress',
      downloadZipTemplate: 'Download ZIP ({count})',
      nextStepsHeading: 'Continue with another tool',
      statuses: {
        pending: 'pending',
        processing: 'processing',
        done: 'done',
        error: 'error',
      },
      policyErrors: {
        empty: 'Selected file is empty.',
        tooLarge: 'File exceeds the maximum allowed size limit.',
        invalidType: 'Unsupported file format.',
        batchTooLarge: 'Selection exceeds the maximum allowed batch file count or total size.',
        batchEmpty: 'No files selected.',
        unknown: 'File did not pass local validation.',
      },
    },
  },
  bn: {
    brand: {
      primary: 'AHADEX',
      secondary: 'টুলস',
      logoAlt: 'AHADEX টুলস লোগো',
    },
    header: {
      primaryNavAria: 'প্রধান নেভিগেশন',
      home: 'হোম',
      allTools: 'সব টুলস',
      categories: 'ক্যাটাগরি',
      about: 'আমাদের সম্পর্কে',
      contact: 'যোগাযোগ',
      guides: 'গাইড',
      findToolLabel: 'টুল খুঁজুন',
      searchPlaceholder: 'টুল খুঁজুন...',
      matchingToolsAria: 'মিলে যাওয়া টুলস',
      noToolsMatchedPrefix: '“',
      noToolsMatchedSuffix: '” এর সাথে কোনো টুল পাওয়া যায়নি।',
      browseToolsCta: 'সব টুল দেখুন',
      toggleMenuAria: 'নেভিগেশন মেনু খুলুন বা বন্ধ করুন',
      skipToContent: 'মূল বিষয়বস্তুতে যান',
    },
    mobileNav: {
      ariaLabel: 'মোবাইল নেভিগেশন',
      findInMenuLabel: 'মেনু থেকে টুল খুঁজুন',
      searchPlaceholder: 'যেকোনো টুল খুঁজুন (যেমন: CV, Merge PDF, Resize)...',
      imageToolsHeading: 'ইমেজ টুলস',
      pdfToolsHeading: 'পিডিএফ টুলস',
      cvDocumentsHeading: 'সিভি ও ডকুমেন্ট',
      utilityToolsHeading: 'ডেটা ও ওয়েব টুলস',
    },
    footer: {
      tagline:
        'প্রাইভেসি-প্রথম ব্রাউজার ইউটিলিটি। প্রতিটি ছবি ও পিডিএফ প্রসেসিং কোনো সার্ভার আপলোড ছাড়াই সরাসরি আপনার ডিভাইসে সম্পন্ন হয়।',
      toolsHeading: 'টুলস',
      legalHeading: 'প্রতিষ্ঠান ও আইনি তথ্য',
      aboutUs: 'আমাদের সম্পর্কে',
      contactUs: 'যোগাযোগ করুন',
      privacyPolicy: 'প্রাইভেসি পলিসি',
      termsOfService: 'ব্যবহারের শর্তাবলি',
      disclaimer: 'দায়মুক্তি (ডিসক্লেইমার)',
      cookiePolicy: 'কুকি নীতিমালা',
      guides: 'ব্যবহারিক গাইড',
      openSourceGithub: 'GitHub সোর্স কোড',
      privacyCookieSettings: 'প্রাইভেসি ও কুকি সেটিংস',
      copyrightSuffix: 'AHADEX Tools। সর্বস্বত্ব সংরক্ষিত।',
      processingBadge: 'ক্লায়েন্ট-সাইড প্রসেসিং · সার্ভারে কোনো ফাইল সংরক্ষণ নেই',
    },
    sidebar: {
      ariaLabel: 'টুলস এবং পেজ সেকশন সাইডবার',
      imageUtilities: 'ইমেজ ইউটিলিটি',
      pdfUtilities: 'পিডিএফ ইউটিলিটি',
      cvDocuments: 'সিভি ও ডকুমেন্ট',
      utilityTools: 'ডেটা ও ওয়েব টুলস',
      onThisPage: 'এই পেজের সেকশন',
      sectionLinks: {
        tools: 'সব টুলস',
        popularTools: 'জনপ্রিয় টুলস',
        categories: 'ক্যাটাগরি',
        howItWorks: 'যেভাবে কাজ করে',
        benefits: 'গোপনীয়তা ও সুবিধা',
        guide: 'ব্যবহার নির্দেশিকা',
        faq: 'সাধারণ প্রশ্নোত্তর',
      },
      privacySummary:
        'সব কাজ সরাসরি ব্রাউজারের মেমোরিতে সম্পন্ন হয়। কোনো ফাইল আপনার ডিভাইস ছেড়ে বাইরে যায় না।',
      readPrivacyPolicy: 'প্রাইভেসি পলিসি পড়ুন',
    },
    breadcrumbs: {
      ariaLabel: 'ব্রেডক্রাম্ব নেভিগেশন',
      home: 'হোম',
      staticSegments: {
        about: 'আমাদের সম্পর্কে',
        contact: 'যোগাযোগ করুন',
        'privacy-policy': 'প্রাইভেসি পলিসি',
        terms: 'ব্যবহারের শর্তাবলি',
        disclaimer: 'দায়মুক্তি',
        'cookie-policy': 'কুকি নীতিমালা',
        guides: 'ব্যবহারিক গাইড',
        'compress-image-under-100kb': 'ছবি ১০০ KB-এর নিচে কমান',
        'remove-gps-exif-before-sharing': 'ছবি থেকে GPS ও EXIF মুছুন',
        'shrink-pdf-for-email': 'ইমেইলের জন্য PDF ছোট করুন',
        'build-ats-friendly-cv-pdf': 'ATS-ফ্রেন্ডলি CV গাইড',
        'create-photo-badge-qr-code': 'ফটো-ব্যাজ QR গাইড',
        'pick-hex-colors-wcag-contrast': 'HEX রঙ ও WCAG গাইড',
      },
    },
    consent: {
      regionAria: 'প্রাইভেসি ও কুকি পছন্দসমূহ',
      heading: 'আপনার প্রাইভেসি পছন্দ',
      bodyPrefix:
        'সব ফাইল কোনো আপলোড ছাড়াই আপনার ব্রাউজারে লোকালি প্রসেস হয়। আমরা আপনার সম্মতির পছন্দ লোকালি সংরক্ষণ করি এবং আপনি অনুমতি না দিলে ও সাইটে কনফিগার না থাকলে ঐচ্ছিক অ্যানালিটিক্স ও বিজ্ঞাপন বন্ধ রাখি।',
      cookiePolicyLink: 'কুকি নীতিমালা',
      rejectAll: 'সব প্রত্যাখ্যান করুন',
      customize: 'কাস্টমাইজ করুন',
      acceptAll: 'সব গ্রহণ করুন',
      essentialTitle: 'প্রয়োজনীয় স্টোরেজ (সর্বদা সক্রিয়)',
      essentialDesc:
        'ব্রাউজারের localStorage-এ আপনার প্রাইভেসি পছন্দ সংরক্ষণ করে। আপনার ফাইল আপনার ডিভাইসেই থাকে।',
      analyticsTitle: 'ঐচ্ছিক অ্যানালিটিক্স',
      analyticsDesc:
        'কনফিগার করা থাকলে ও আপনার অনুমতি পেলে Microsoft Clarity বা Google Analytics দিয়ে শুধু সামগ্রিক ব্যবহারের পরিসংখ্যান সংগ্রহ করে—কখনোই ফাইলের নাম বা কনটেন্ট নয়।',
      adsTitle: 'ঐচ্ছিক বিজ্ঞাপন',
      adsDesc:
        'কনফিগার করা থাকলে ও Google-certified CMP যোগ্যতা ও সম্মতি নিশ্চিত করলে তবেই Google AdSense চালু করে (এটি নিজে certified TCF CMP নয়)।',
      adsRequiresCmpDesc:
        'বন্ধ রয়েছে (fail closed): পার্সোনালাইজড বিজ্ঞাপনের জন্য সক্রিয় Google-certified TCF CMP সিগন্যাল প্রয়োজন।',
      cancel: 'বাতিল',
      savePreferences: 'পছন্দ সংরক্ষণ করুন',
    },
    toolsUi: {
      categoryTabsAria: 'টুলের ক্যাটাগরি',
      categoryTabAll: 'সব টুলস',
      categoryTabImage: 'ইমেজ টুলস',
      categoryTabPdf: 'পিডিএফ টুলস',
      categoryTabDocument: 'সিভি ও ডকুমেন্ট',
      categoryTabUtility: 'ডেটা ও ওয়েব টুলস',
      searchPlaceholder: 'টুল খুঁজুন (যেমন: compress, PDF, CV)...',
      searchAria: 'টুল খুঁজুন',
      clearSearchAria: 'অনুসন্ধান মুছুন',
      defaultEmptyMessage: 'অনুরূপ কোনো টুল খুঁজে পাওয়া যায়নি।',
      resetSearchFilters: 'সার্চ ও ফিল্টার রিসেট করুন',
      addFavoriteTemplate: '{tool} পছন্দ তালিকায় যোগ করুন',
      removeFavoriteTemplate: '{tool} পছন্দ তালিকা থেকে সরান',
      categoryLabels: {
        image: 'ইমেজ টুল',
        pdf: 'পিডিএফ টুল',
        document: 'সিভি ও ডকুমেন্ট',
        utility: 'ব্রাউজার ইউটিলিটি',
      },
    },
    shareCard: {
      ariaPrefix: 'শেয়ার করুন',
      headingPrefix: 'টুলটি উপকারী মনে হলে শেয়ার করুন:',
      description:
        'সম্পূর্ণ ফ্রি, ওয়াটারমার্ক-মুক্ত ও ১০০% ব্রাউজার-ভিত্তিক — সহকর্মী বা বন্ধুদের সাথে সরাসরি লিংক শেয়ার করুন।',
      shareNative: 'শেয়ার করুন',
      copyLink: 'লিংক কপি করুন',
      linkCopied: 'লিংক কপি হয়েছে',
      whatsappLabel: 'WhatsApp',
      twitterLabel: 'X / Twitter',
      linkedinLabel: 'LinkedIn',
      redditLabel: 'Reddit',
      shareOnChannelTemplate: '{channel}-এ {title} শেয়ার করুন',
      redditTitleSuffix: 'ফ্রি ও আপলোড-বিহীন ব্রাউজার টুল',
    },
    fileUi: {
      dropMultiple: 'এখানে ফাইল ড্রপ করুন, অথবা ব্রাউজ করতে ক্লিক করুন',
      dropSingle: 'এখানে একটি ফাইল ড্রপ করুন, অথবা ব্রাউজ করতে ক্লিক করুন',
      chooseMultipleAria: 'প্রসেস করার জন্য ফাইল বাছাই করুন',
      chooseSingleAria: 'প্রসেস করার জন্য একটি ফাইল বাছাই করুন',
      remove: 'সরান',
      progressFallbackAria: 'অগ্রগতি',
      downloadZipTemplate: 'ZIP ডাউনলোড ({count})',
      nextStepsHeading: 'পরবর্তী কাজের জন্য অন্য টুল ব্যবহার করুন',
      statuses: {
        pending: 'অপেক্ষমাণ',
        processing: 'প্রসেসিং চলছে',
        done: 'সম্পন্ন',
        error: 'ত্রুটি',
      },
      policyErrors: {
        empty: 'বাছাই করা ফাইলটি খালি (০ বাইট)।',
        tooLarge: 'ফাইলটি অনুমোদিত সর্বোচ্চ সাইজ সীমা অতিক্রম করেছে।',
        invalidType: 'অসমর্থিত ফাইল ফরম্যাট।',
        batchTooLarge: 'একবারে অনুমোদিত সর্বোচ্চ ফাইল সংখ্যা বা মোট সাইজ সীমা অতিক্রম করেছে।',
        batchEmpty: 'কোনো ফাইল বাছাই করা হয়নি।',
        unknown: 'ফাইলটি লোকাল যাচাইকরণে উত্তীর্ণ হয়নি।',
      },
    },
  },
  ar: {
    brand: {
      primary: 'AHADEX',
      secondary: 'أدوات',
      logoAlt: 'شعار أدوات AHADEX',
    },
    header: {
      primaryNavAria: 'التنقل الرئيسي',
      home: 'الرئيسية',
      allTools: 'جميع الأدوات',
      categories: 'التصنيفات',
      about: 'من نحن',
      contact: 'اتصل بنا',
      guides: 'الأدلة',
      findToolLabel: 'ابحث عن أداة',
      searchPlaceholder: 'ابحث عن أداة...',
      matchingToolsAria: 'الأدوات المطابقة',
      noToolsMatchedPrefix: 'لم يتم العثور على أدوات تطابق «',
      noToolsMatchedSuffix: '».',
      browseToolsCta: 'تصفح الأدوات',
      toggleMenuAria: 'فتح أو إغلاق قائمة التنقل',
      skipToContent: 'تخطي إلى المحتوى الرئيسي',
    },
    mobileNav: {
      ariaLabel: 'قائمة التنقل للهاتف',
      findInMenuLabel: 'ابحث عن أداة في القائمة',
      searchPlaceholder: 'ابحث عن أي أداة (مثل CV أو Merge PDF أو Resize)...',
      imageToolsHeading: 'أدوات الصور',
      pdfToolsHeading: 'أدوات PDF',
      cvDocumentsHeading: 'السيرة الذاتية والمستندات',
      utilityToolsHeading: 'أدوات البيانات والويب',
    },
    footer: {
      tagline:
        'أدوات متصفح تضع الخصوصية أولاً. تتم جميع عمليات الصور ومستندات PDF محلياً على جهازك دون رفع أي ملفات إلى الخوادم.',
      toolsHeading: 'الأدوات',
      legalHeading: 'الشركة والشؤون القانونية',
      aboutUs: 'من نحن',
      contactUs: 'اتصل بنا',
      privacyPolicy: 'سياسة الخصوصية',
      termsOfService: 'شروط الخدمة',
      disclaimer: 'إخلاء المسؤولية',
      cookiePolicy: 'سياسة ملفات الارتباط',
      guides: 'الأدلة العملية',
      openSourceGithub: 'المصدر على GitHub',
      privacyCookieSettings: 'إعدادات الخصوصية وملفات الارتباط',
      copyrightSuffix: 'أدوات AHADEX. جميع الحقوق محفوظة.',
      processingBadge: 'معالجة محلية في المتصفح · دون تخزين على الخوادم',
    },
    sidebar: {
      ariaLabel: 'الشريط الجانبي للأدوات وأقسام الصفحة',
      imageUtilities: 'أدوات الصور',
      pdfUtilities: 'أدوات PDF',
      cvDocuments: 'السيرة الذاتية والمستندات',
      utilityTools: 'أدوات البيانات والويب',
      onThisPage: 'في هذه الصفحة',
      sectionLinks: {
        tools: 'جميع الأدوات',
        popularTools: 'الأدوات الشائعة',
        categories: 'التصنيفات',
        howItWorks: 'كيف تعمل الأدوات',
        benefits: 'الخصوصية والمزايا',
        guide: 'دليل المعالجة المحلية',
        faq: 'الأسئلة الشائعة',
      },
      privacySummary: 'تعمل جميع العمليات محلياً داخل ذاكرة المتصفح. لا يغادر أي ملف جهازك مطلقاً.',
      readPrivacyPolicy: 'اقرأ سياسة الخصوصية',
    },
    breadcrumbs: {
      ariaLabel: 'مسار التنقل',
      home: 'الرئيسية',
      staticSegments: {
        about: 'من نحن',
        contact: 'اتصل بنا',
        'privacy-policy': 'سياسة الخصوصية',
        terms: 'شروط الخدمة',
        disclaimer: 'إخلاء المسؤولية',
        'cookie-policy': 'سياسة ملفات الارتباط',
        guides: 'الأدلة العملية',
        'compress-image-under-100kb': 'ضغط الصورة لأقل من 100 KB',
        'remove-gps-exif-before-sharing': 'إزالة GPS وEXIF من الصور',
        'shrink-pdf-for-email': 'تقليل حجم PDF للبريد',
        'build-ats-friendly-cv-pdf': 'إنشاء سيرة ذاتية متوافقة مع ATS',
        'create-photo-badge-qr-code': 'دليل شارة QR على الصور',
        'pick-hex-colors-wcag-contrast': 'دليل ألوان HEX وWCAG',
      },
    },
    consent: {
      regionAria: 'تفضيلات الخصوصية وملفات الارتباط',
      heading: 'تفضيلات الخصوصية الخاصة بك',
      bodyPrefix:
        'تتم معالجة جميع الملفات محلياً في متصفحك دون رفعها. نحفظ اختيار موافقتك محلياً ونُبقي التحليلات والإعلانات الاختيارية معطلة ما لم تقم بتفعيلها وتكن مهيأة على هذا الموقع.',
      cookiePolicyLink: 'سياسة ملفات الارتباط',
      rejectAll: 'رفض الكل',
      customize: 'تخصيص',
      acceptAll: 'قبول الكل',
      essentialTitle: 'التخزين الأساسي (نشط دائماً)',
      essentialDesc: 'يحفظ تفضيلات الخصوصية في localStorage بالمتصفح. تبقى ملفاتك محلياً على جهازك.',
      analyticsTitle: 'التحليلات الاختيارية',
      analyticsDesc:
        'إحصاءات استخدام إجمالية عبر Microsoft Clarity أو Google Analytics فقط عند التهيئة وموافقتك—ولا تشمل أسماء الملفات أو محتواها إطلاقاً.',
      adsTitle: 'الإعلانات الاختيارية',
      adsDesc:
        'تُفعّل مساحات Google AdSense فقط عند التهيئة وتأكيد الأهلية والموافقة عبر منصة CMP معتمدة من Google (هذا الشريط ليس منصة TCF CMP معتمدة بحد ذاته).',
      adsRequiresCmpDesc:
        'معطل تلقائياً (fail closed): تتطلب الإعلانات المخصصة إشارة صالحة من منصة TCF CMP معتمدة من Google.',
      cancel: 'إلغاء',
      savePreferences: 'حفظ التفضيلات',
    },
    toolsUi: {
      categoryTabsAria: 'تصنيفات الأدوات',
      categoryTabAll: 'جميع الأدوات',
      categoryTabImage: 'أدوات الصور',
      categoryTabPdf: 'أدوات PDF',
      categoryTabDocument: 'السيرة الذاتية والمستندات',
      categoryTabUtility: 'أدوات البيانات والويب',
      searchPlaceholder: 'ابحث عن أداة (مثل compress أو PDF أو CV)...',
      searchAria: 'ابحث عن الأدوات',
      clearSearchAria: 'مسح البحث',
      defaultEmptyMessage: 'لم يتم العثور على أدوات مطابقة.',
      resetSearchFilters: 'إعادة ضبط البحث والتصفية',
      addFavoriteTemplate: 'إضافة {tool} إلى المفضلة',
      removeFavoriteTemplate: 'إزالة {tool} من المفضلة',
      categoryLabels: {
        image: 'أداة صور',
        pdf: 'أداة PDF',
        document: 'السيرة الذاتية والمستندات',
        utility: 'أداة متصفح',
      },
    },
    shareCard: {
      ariaPrefix: 'شارك',
      headingPrefix: 'هل أعجبتك هذه الأداة؟ شارك',
      description:
        'مجانية، بدون علامات مائية، وتعمل بنسبة 100% في المتصفح — شارك الرابط المباشر مع زملائك أو أصدقائك.',
      shareNative: 'مشاركة',
      copyLink: 'نسخ الرابط',
      linkCopied: 'تم نسخ الرابط',
      whatsappLabel: 'WhatsApp',
      twitterLabel: 'X / Twitter',
      linkedinLabel: 'LinkedIn',
      redditLabel: 'Reddit',
      shareOnChannelTemplate: 'مشاركة {title} عبر {channel}',
      redditTitleSuffix: 'أداة متصفح مجانية دون رفع ملفات',
    },
    fileUi: {
      dropMultiple: 'أفلت الملفات هنا، أو انقر للاختيار',
      dropSingle: 'أفلت ملفاً هنا، أو انقر للاختيار',
      chooseMultipleAria: 'اختر ملفات للمعالجة',
      chooseSingleAria: 'اختر ملفاً للمعالجة',
      remove: 'إزالة',
      progressFallbackAria: 'التقدم',
      downloadZipTemplate: 'تنزيل ملف ZIP ({count})',
      nextStepsHeading: 'أكمل العمل بأداة أخرى',
      statuses: {
        pending: 'قيد الانتظار',
        processing: 'جارٍ المعالجة',
        done: 'مكتمل',
        error: 'خطأ',
      },
      policyErrors: {
        empty: 'الملف المحدد فارغ.',
        tooLarge: 'يتجاوز الملف الحد الأقصى المسموح به للحجم.',
        invalidType: 'تنسيق الملف غير مدعوم.',
        batchTooLarge: 'تتجاوز الدفعة الحد الأقصى لعدد الملفات أو الحجم الإجمالي.',
        batchEmpty: 'لم يتم تحديد أي ملفات.',
        unknown: 'لم يجتز الملف التحقق المحلي.',
      },
    },
  },
};

export function interpolateTemplate(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(/\{(\w+)\}/g, (_match, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : '',
  );
}

export function formatLocalizedPolicyViolations(
  violations: ReadonlyArray<{ readonly code: string; readonly message: string }>,
  locale: AppLocale,
): string {
  if (locale === 'en') {
    return violations.map((v) => v.message).join(' ');
  }
  const map = COMMON_TRANSLATIONS[locale].fileUi.policyErrors;
  return violations
    .map((v) => {
      switch (v.code) {
        case 'empty':
          return map.empty;
        case 'too-large':
          return map.tooLarge;
        case 'invalid-type':
          return map.invalidType;
        case 'batch-too-large':
          return map.batchTooLarge;
        case 'batch-empty':
          return map.batchEmpty;
        default:
          return map.unknown;
      }
    })
    .join(' ');
}
