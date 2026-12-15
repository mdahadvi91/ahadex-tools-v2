/**
 * Complete English, Bengali, and Arabic localization dictionary for
 * AHADEX Online Stopwatch.
 */

import type { AppLocale } from '../../i18n/config';
import {
  FAQ,
  HERO,
  HOW_IT_WORKS,
  INTERNAL_LINKS,
  LIMITATIONS,
  PRIVACY,
  REFERENCES,
  SECTIONS,
  SUPPORTED_FORMATS,
  USE_CASES,
} from './content';

export interface OnlineStopwatchTranslation {
  readonly hero: {
    readonly eyebrow: readonly [string, string, string];
    readonly h1: string;
    readonly tagline: string;
    readonly directAnswer: string;
    readonly trustSignals: readonly [string, string, string];
  };
  readonly wizard: {
    readonly workspaceAria: string;
    readonly steps: readonly [
      { readonly number: string; readonly title: string; readonly detail: string },
      { readonly number: string; readonly title: string; readonly detail: string },
      { readonly number: string; readonly title: string; readonly detail: string },
    ];
  };
  readonly tool: {
    readonly elapsedLabel: string;
    readonly currentSplitLabel: string;
    readonly statusIdle: string;
    readonly statusRunning: string;
    readonly statusPaused: string;
    readonly startButton: string;
    readonly pauseButton: string;
    readonly resumeButton: string;
    readonly lapButton: string;
    readonly resetButton: string;
    readonly fullscreenEnter: string;
    readonly fullscreenExit: string;
    readonly showInTitleLabel: string;
    readonly titleSuffix: string;
    readonly shortcutHint: string;
    readonly analyticsHeading: string;
    readonly totalLapsLabel: string;
    readonly averageSplitLabel: string;
    readonly fastestLapLabel: string;
    readonly slowestLapLabel: string;
    readonly fastestBadge: string;
    readonly slowestBadge: string;
    readonly lapsHeading: string;
    readonly lapsEmptyHint: string;
    readonly lapNumberCol: string;
    readonly splitTimeCol: string;
    readonly totalTimeCol: string;
    readonly exportCsvButton: string;
    readonly exportTxtButton: string;
    readonly copyLapsButton: string;
    readonly clearLapsButton: string;
    readonly copiedNotice: string;
    readonly nextWorkflowLinks: readonly {
      readonly label: string;
      readonly path: string;
      readonly hint: string;
    }[];
  };
  readonly content: {
    readonly sections: readonly {
      readonly heading: string;
      readonly paragraphs: readonly string[];
      readonly list?: readonly string[];
    }[];
    readonly howItWorksHeading: string;
    readonly howItWorks: readonly {
      readonly step: number;
      readonly title: string;
      readonly body: string;
    }[];
    readonly useCasesHeading: string;
    readonly useCases: readonly {
      readonly title: string;
      readonly body: string;
    }[];
    readonly supportedFormatsHeading: string;
    readonly tableHeaders: {
      readonly format: string;
      readonly mime: string;
      readonly handling: string;
      readonly note: string;
    };
    readonly supportedFormatsTable: readonly {
      readonly name: string;
      readonly mime: string;
      readonly handling: string;
      readonly note: string;
    }[];
    readonly privacy: {
      readonly heading: string;
      readonly paragraphs: readonly string[];
    };
    readonly limitations: {
      readonly heading: string;
      readonly list: readonly string[];
    };
    readonly faqHeading: string;
    readonly faq: readonly {
      readonly question: string;
      readonly answer: string;
    }[];
    readonly relatedWorkflowsHeading: string;
    readonly internalLinks: readonly {
      readonly label: string;
      readonly path: string;
    }[];
    readonly referencesHeading: string;
    readonly references: readonly {
      readonly label: string;
      readonly url: string;
      readonly note: string;
    }[];
  };
  readonly schema: {
    readonly name: string;
    readonly description: string;
    readonly browserRequirements: string;
    readonly featureList: readonly string[];
    readonly breadcrumbHome: string;
    readonly breadcrumbTool: string;
  };
}

export const ONLINE_STOPWATCH_TRANSLATIONS: Record<AppLocale, OnlineStopwatchTranslation> = {
  en: {
    hero: {
      eyebrow: HERO.eyebrow,
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: HERO.directAnswer,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Online Stopwatch workspace',
      steps: [
        {
          number: '01',
          title: 'Start Timing',
          detail: 'Press Start or Space to measure elapsed time to centisecond precision.',
        },
        {
          number: '02',
          title: 'Record Lap Splits',
          detail: 'Hit Lap (or L) at each checkpoint to log individual splits and totals.',
        },
        {
          number: '03',
          title: 'Review & Export',
          detail: 'Inspect fastest/slowest lap badges and download clean CSV or TXT logs.',
        },
      ],
    },
    tool: {
      elapsedLabel: 'Elapsed Time',
      currentSplitLabel: 'Current Split',
      statusIdle: 'Ready',
      statusRunning: 'Running',
      statusPaused: 'Paused',
      startButton: 'Start',
      pauseButton: 'Pause',
      resumeButton: 'Resume',
      lapButton: 'Lap',
      resetButton: 'Reset',
      fullscreenEnter: 'Fullscreen',
      fullscreenExit: 'Exit Fullscreen',
      showInTitleLabel: 'Show live time in browser tab',
      titleSuffix: 'Online Stopwatch · AHADEX',
      shortcutHint: 'Shortcuts: Space (Start/Pause), L (Lap), R (Reset while paused).',
      analyticsHeading: 'Lap Summary',
      totalLapsLabel: 'Laps',
      averageSplitLabel: 'Average Split',
      fastestLapLabel: 'Fastest Lap',
      slowestLapLabel: 'Slowest Lap',
      fastestBadge: 'Fastest',
      slowestBadge: 'Slowest',
      lapsHeading: 'Recorded Laps',
      lapsEmptyHint: 'Press Lap while the stopwatch is running to log split and cumulative times.',
      lapNumberCol: 'Lap',
      splitTimeCol: 'Split Time',
      totalTimeCol: 'Total Time',
      exportCsvButton: 'Export CSV',
      exportTxtButton: 'Export TXT',
      copyLapsButton: 'Copy Laps',
      clearLapsButton: 'Clear Laps',
      copiedNotice: 'Lap report copied to clipboard.',
      nextWorkflowLinks: [
        {
          label: 'Open Online Timer',
          path: '/online-timer/',
          hint: 'Need a countdown with alarm sound instead of counting up?',
        },
        {
          label: 'Open Scientific Calculator',
          path: '/scientific-calculator/',
          hint: 'Compute pace ratios or speed averages from your lap times.',
        },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to Use AHADEX Online Stopwatch',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Sports, Study & Engineering Use Cases',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Clock Precision & Supported Export Formats',
      tableHeaders: {
        format: 'Feature',
        mime: 'Standard / Format',
        handling: 'Implementation',
        note: 'Benefit',
      },
      supportedFormatsTable: SUPPORTED_FORMATS,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently Asked Questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Related Browser Tools',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Technical References',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX Online Stopwatch',
      description:
        'Free browser stopwatch with monotonic centisecond timing, unlimited lap splits, fastest/slowest lap analysis, keyboard shortcuts, and CSV/TXT export.',
      browserRequirements: 'Requires a modern browser with JavaScript enabled.',
      featureList: [
        'Drift-free monotonic elapsed time calculation via performance.now()',
        'Live current-split counter alongside cumulative elapsed centiseconds',
        'Unlimited lap splits with automatic fastest, slowest, and average calculation',
        'Keyboard shortcuts (Space, L, R), fullscreen display, and live tab title readout',
        'One-click UTF-8 BOM CSV spreadsheet and formatted TXT report downloads',
      ],
      breadcrumbHome: 'AHADEX Tools',
      breadcrumbTool: 'Online Stopwatch',
    },
  },
  bn: {
    hero: {
      eyebrow: ['নির্ভুল টাইমিং টুল', '১০০% ব্রাউজার-ভিত্তিক', 'ল্যাপ ও CSV এক্সপোর্ট'],
      h1: 'ফ্রি অনলাইন স্টপওয়াচ',
      tagline:
        'মিলিসেকেন্ড/সেন্টিসেকেন্ড নির্ভুলতায় সময় মাপুন—সীমাহীন ল্যাপ স্প্লিট, দ্রুততম/ধীরতম ল্যাপ বিশ্লেষণ, কিবোর্ড শর্টকাট ও CSV/TXT এক্সপোর্টসহ।',
      directAnswer:
        'মনোটোনিক ব্রাউজার টাইমস্ট্যাম্প ব্যবহার করে সরাসরি ব্রাউজারে সেন্টিসেকেন্ড নির্ভুলতায় সময় মাপুন। সীমাহীন ল্যাপ রেকর্ড করুন, দ্রুততম ও ধীরতম স্প্লিট দেখুন এবং CSV বা TXT আকারে ডাউনলোড করুন।',
      trustSignals: [
        'ড্রিফট-মুক্ত নির্ভুল সময়',
        'দ্রুততম ও ধীরতম ল্যাপ বিশ্লেষণ',
        'এক ক্লিকে CSV ও TXT এক্সপোর্ট',
      ],
    },
    wizard: {
      workspaceAria: 'অনলাইন স্টপওয়াচ ওয়ার্কস্পেস',
      steps: [
        {
          number: '০১',
          title: 'স্টার্ট বা Space চাপুন',
          detail: 'সেন্টিসেকেন্ড ও চলমান স্প্লিট কাউন্টারসহ তৎক্ষণাৎ গণনা শুরু করুন।',
        },
        {
          number: '০২',
          title: 'ল্যাপ স্প্লিট রেকর্ড করুন',
          detail: 'প্রতিটি ধাপে Lap (বা L) চেপে আলাদা স্প্লিট এবং মোট সময় সংরক্ষণ করুন।',
        },
        {
          number: '০৩',
          title: 'বিশ্লেষণ ও এক্সপোর্ট করুন',
          detail: 'গড়, দ্রুততম ও ধীরতম ল্যাপ দেখে CSV বা TXT রিপোর্ট ডাউনলোড করুন।',
        },
      ],
    },
    tool: {
      elapsedLabel: 'অতিবাহিত মোট সময়',
      currentSplitLabel: 'চলতি ল্যাপ স্প্লিট',
      statusIdle: 'প্রস্তুত',
      statusRunning: 'চলছে',
      statusPaused: 'বিরতি',
      startButton: 'শুরু করুন',
      pauseButton: 'থামান',
      resumeButton: 'আবার চালান',
      lapButton: 'ল্যাপ',
      resetButton: 'রিসেট',
      fullscreenEnter: 'ফুলস্ক্রিন',
      fullscreenExit: 'ফুলস্ক্রিন ছাড়ুন',
      showInTitleLabel: 'ব্রাউজার ট্যাবে চলমান সময় দেখান',
      titleSuffix: 'অনলাইন স্টপওয়াচ · AHADEX',
      shortcutHint: 'শর্টকাট: Space (শুরু/বিরতি), L (ল্যাপ), R (বিরতিতে রিসেট)।',
      analyticsHeading: 'ল্যাপ সারসংক্ষেপ',
      totalLapsLabel: 'মোট ল্যাপ',
      averageSplitLabel: 'গড় স্প্লিট',
      fastestLapLabel: 'দ্রুততম ল্যাপ',
      slowestLapLabel: 'ধীরতম ল্যাপ',
      fastestBadge: 'দ্রুততম',
      slowestBadge: 'ধীরতম',
      lapsHeading: 'রেকর্ড করা ল্যাপ তালিকা',
      lapsEmptyHint: 'স্টপওয়াচ চলাকালীন প্রতিটি ধাপের স্প্লিট ও মোট সময় তুলতে ল্যাপ বোতামে চাপুন।',
      lapNumberCol: 'ল্যাপ',
      splitTimeCol: 'স্প্লিট সময়',
      totalTimeCol: 'মোট সময়',
      exportCsvButton: 'CSV এক্সপোর্ট',
      exportTxtButton: 'TXT এক্সপোর্ট',
      copyLapsButton: 'ল্যাপ কপি করুন',
      clearLapsButton: 'ল্যাপ মুছুন',
      copiedNotice: 'ল্যাপ রিপোর্ট ক্লিপবোর্ডে কপি হয়েছে।',
      nextWorkflowLinks: [
        {
          label: 'অনলাইন টাইমার ব্যবহার করুন',
          path: '/online-timer/',
          hint: 'অ্যালার্ম সাউন্ডসহ কাউন্টডাউন টাইমার চালাতে চান?',
        },
        {
          label: 'সায়েন্টিফিক ক্যালকুলেটর খুলুন',
          path: '/scientific-calculator/',
          hint: 'রেকর্ড করা ল্যাপ সময় থেকে গড় গতি বা অনুপাত বের করুন।',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'সাধারণ ইন্টারভাল কাউন্টারের বদলে মনোটোনিক স্টপওয়াচ কেন বেশি নির্ভরযোগ্য?',
          paragraphs: [
            'অনেক সাধারণ ওয়েব স্টপওয়াচ শুধু প্রতি ১০ মিলিসেকেন্ডে একটি কাউন্টার বাড়াতে থাকে। ব্রাউজার ব্যাকগ্রাউন্ড ট্যাবের সিপিইউ কমিয়ে দিলে বা ল্যাপটপের স্ক্রিন ডিম হলে সেগুলোর সময় কয়েক সেকেন্ড পিছিয়ে যায়।',
            'AHADEX অনলাইন স্টপওয়াচ performance.now() মনোটোনিক টাইমস্ট্যাম্প ও বিরতির সময় হিসাব করে elapsed সময় বের করে। আপনি অন্য ট্যাবে কাজ করলেও ফিরে আসার সাথে সাথেই সঠিক মিলিসেকেন্ড প্রদর্শিত হয়।',
          ],
          list: [
            'নড়াচড়াহীন tabular-nums ডিজিটে MM:SS.cc ও HH:MM:SS.cc ডিসপ্লে।',
            'মোট সময়ের পাশাপাশি আলাদা চলতি ল্যাপ স্প্লিট কাউন্টার।',
            '২টির বেশি ল্যাপ হলে স্বয়ংক্রিয়ভাবে দ্রুততম (সবুজ) ও ধীরতম (কমলা) ব্যাজ।',
            'ট্যাব টাইটেলে লাইভ সময়, ফুলস্ক্রিন মোড এবং তাৎক্ষণিক CSV ও TXT এক্সপোর্ট।',
          ],
        },
        {
          heading: 'ল্যাপ স্প্লিট, মোট সময় এবং গড় গতির হিসাব',
          paragraphs: [
            'প্রতিবার Lap (বা কিবোর্ডে L) চাপলে দুটি মান নথিভুক্ত হয়—আগের ল্যাপের পর থেকে ব্যয় হওয়া স্প্লিট সময় এবং শুরু থেকে মোট অতিবাহিত সময়।',
            'অন্তত দুটি ল্যাপ সংরক্ষণ হলে ওপরের পরিসংখ্যান বার থেকে দ্রুততম ল্যাপ, ধীরতম ল্যাপ এবং গড় স্প্লিট এক নজরে দেখা যায়।',
          ],
        },
        {
          heading: 'হাত না সরিয়ে দ্রুত কিবোর্ড শর্টকাট নিয়ন্ত্রণ',
          paragraphs: [
            'দৌড়, রুবিকস কিউব সমাধান, প্রেজেন্টেশন অনুশীলন বা ল্যাব পরীক্ষার সময় মাউসে ক্লিক করতে গেলে কয়েক দশমাংশ সেকেন্ড নষ্ট হতে পারে।',
            'আমাদের স্টপওয়াচে সরাসরি Space চেপে শুরু বা বিরতি দিন, চলন্ত অবস্থায় L চেপে ল্যাপ নিন এবং বিরতি অবস্থায় R চেপে শূন্যে ফিরিয়ে নিন।',
          ],
        },
        {
          heading: 'এক্সেল ও গুগল শিট উপযোগী CSV এবং TXT রিপোর্ট',
          paragraphs: [
            'প্রশিক্ষক, গবেষক ও শিক্ষার্থীরা সহজেই ল্যাপ ডেটা সংরক্ষণ করতে Export CSV ব্যবহার করে UTF-8 BOM স্প্রেডশিট নামাতে পারেন—যা মাইক্রোসফট এক্সেল ও গুগল শিটে নির্ভুলভাবে খোলে।',
            'সেলগুলোতে ফর্মুলা-ইনজেকশন সুরক্ষা থাকে এবং Export TXT বা Copy Laps দিয়ে দ্রুত গড়সহ সারাংশ নেওয়া যায়।',
          ],
        },
        {
          heading: 'ক্লাসরুম ও জিমের জন্য ফুলস্ক্রিন ও ট্যাব টাইটেল মোড',
          paragraphs: [
            'দূর থেকে স্পষ্টভাবে দেখতে Fullscreen বোতামে ক্লিক করে পুরো স্ক্রিনে সময় দেখুন।',
            'অন্যান্য নোট বা ডকুমেন্ট পড়ার সময় ব্রাউজার ট্যাবের শিরোনামেও চলমান সময় দেখা চালু রাখা যায়।',
          ],
        },
        {
          heading: 'দৈনন্দিন জীবনে স্প্লিট টাইমিংয়ের কিছু প্রয়োগ',
          paragraphs: ['প্রতিটি ধাপের আলাদা সময় মাপলে কোথায় বেশি সময় লাগছে তা সহজে চিহ্নিত করা যায়।'],
          list: [
            'দৌড়, সাঁতার বা HIIT ব্যায়ামের প্রতি সেটের ধারাবাহিকতা যাচাই।',
            'বক্তৃতা বা প্রেজেন্টেশনের প্রতিটি অংশ কত মিনিট নিচ্ছে তা মাপা।',
            'পরীক্ষার মডেল টেস্টে প্রতি প্রশ্নের উত্তর দেওয়ার গতি পরিমাপ।',
            'সফটওয়্যার বিল্ড বা কাজের প্রক্রিয়ার সময় বেঞ্চমার্কিং করা।',
          ],
        },
      ],
      howItWorksHeading: 'অনলাইন স্টপওয়াচ ব্যবহারের ৩টি সহজ ধাপ',
      howItWorks: [
        {
          step: 1,
          title: 'শুরু করুন বা Space চাপুন',
          body: 'শূন্য থেকে গণনা শুরু করুন—মোট সময় ও চলতি স্প্লিট কাউন্টার চালু হবে।',
        },
        {
          step: 2,
          title: 'প্রতিটি ধাপে ল্যাপ নিন',
          body: 'Lap বা L চেপে প্রতিটি চেকপয়েন্টের স্প্লিট এবং মোট সময় তালিকায় তুলুন।',
        },
        {
          step: 3,
          title: 'বিশ্লেষণ ও ডাউনলোড করুন',
          body: 'বিরতি দিয়ে দ্রুততম/ধীরতম ল্যাপ দেখুন এবং CSV বা TXT ফাইল নামিয়ে নিন।',
        },
      ],
      useCasesHeading: 'খেলাধুলা, পড়াশোনা ও ল্যাব ব্যবহারক্ষেত্র',
      useCases: [
        {
          title: 'দৌড় ও ফিটনেস অনুশীলন',
          body: 'দ্রুততম ও ধীরতম ল্যাপ চিহ্নিত করে প্রতিটি সেটের গতির উন্নতি বুঝুন।',
        },
        {
          title: 'প্রেজেন্টেশন ও বক্তৃতা মহড়া',
          body: 'প্রতিটি স্লাইড অধ্যায়ে ল্যাপ নিয়ে নির্ধারিত সময়ের মধ্যে বক্তব্য শেষ করুন।',
        },
        {
          title: 'মক টেস্ট ও পড়ার গতি',
          body: 'প্রতিটি অংশের সময় CSV আকারে রেখে সপ্তাহজুড়ে নিজের উন্নতি দেখুন।',
        },
        {
          title: 'ল্যাব পরীক্ষা ও QA বেঞ্চমার্ক',
          body: 'কোনো সার্ভার বিলম্ব ছাড়াই নির্ভরযোগ্যভাবে ধাপভিত্তিক সময় মাপুন।',
        },
      ],
      supportedFormatsHeading: 'ঘড়ির নির্ভুলতা ও সমর্থিত এক্সপোর্ট ফরম্যাট',
      tableHeaders: {
        format: 'বৈশিষ্ট্য',
        mime: 'মান / ফরম্যাট',
        handling: 'প্রযুক্তিগত ভিত্তি',
        note: 'সুবিধা',
      },
      supportedFormatsTable: [
        {
          name: 'মনোটোনিক ক্লক',
          mime: 'performance.now()',
          handling: 'উচ্চ-রেজোলিউশন টাইমস্ট্যাম্প পার্থক্য',
          note: 'ব্যাকগ্রাউন্ড ট্যাব থ্রটলিংয়েও সময় হারায় না।',
        },
        {
          name: 'ট্যাবুলার ডিসপ্লে',
          mime: 'MM:SS.cc / HH:MM:SS.cc',
          handling: 'স্থির-প্রস্থের সংখ্যা যাতে স্ক্রিন না কাঁপে',
          note: 'দূর থেকে ও ফুলস্ক্রিনে পড়তে আরামদায়ক।',
        },
        {
          name: 'CSV স্প্রেডশিট',
          mime: 'text/csv (.csv)',
          handling: 'UTF-8 BOM ও RFC 4180 এস্কেপিং',
          note: 'Excel ও Google Sheets-এ সরাসরি খোলে।',
        },
        {
          name: 'TXT রিপোর্ট',
          mime: 'text/plain (.txt)',
          handling: 'গড়, দ্রুততম ও ধীরতমসহ সারাংশ টেক্সট',
          note: 'চ্যাট, নোট বা ইমেইলে শেয়ার করা সহজ।',
        },
      ],
      privacy: {
        heading: 'শতভাগ প্রাইভেট লোকাল টাইমিং',
        paragraphs: [
          'আপনার স্টপওয়াচের সব টাইমস্ট্যাম্প, ল্যাপ তালিকা এবং রপ্তানি করা CSV বা TXT ফাইল কেবল আপনার ব্রাউজারের লোকাল মেমোরিতেই তৈরি হয়।',
          'কোনো বাহ্যিক ডেটাবেসে সময় বা ল্যাপ রেকর্ড পাঠানো হয় না।',
        ],
      },
      limitations: {
        heading: 'ব্রাউজার টাইমিংয়ের সীমাবদ্ধতা',
        list: [
          'স্ক্রিনে ডিসপ্লে প্রতি ~৩৩ মিলিসেকেন্ডে আপডেট হলেও মূল হিসাব মনোটোনিক ঘড়ির সাথেই মিলিয়ে চলে।',
          'অন্য ট্যাবে গেলে ব্রাউজার নিয়মানুযায়ী ট্যাব শিরোনাম প্রতি সেকেন্ডে একবার আপডেট হতে পারে।',
          'এক্সপোর্ট না করে ব্রাউজার রিফ্রেশ বা ট্যাব বন্ধ করলে চলমান ল্যাপ তালিকা মুছে যায়।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
      faq: [
        {
          question: 'অন্য ব্রাউজার ট্যাবে চলে গেলে কি স্টপওয়াচের সময় ভুল হয়?',
          answer:
            'না। এটি performance.now() মনোটোনিক টাইমস্ট্যাম্প থেকে সময় হিসাব করে, তাই ট্যাব পরিবর্তন করলেও সময়ের হেরফের হয় না।',
        },
        {
          question: 'কিবোর্ড শর্টকাট কী কী রয়েছে?',
          answer:
            'Space চাপলে শুরু বা বিরতি হবে, চলন্ত অবস্থায় L চাপলে ল্যাপ রেকর্ড হবে এবং বিরতিতে R চাপলে রিসেট হবে।',
        },
        {
          question: 'স্প্লিট সময় ও মোট সময়ের মধ্যে পার্থক্য কী?',
          answer:
            'স্প্লিট হলো আগের ল্যাপের পর শুধু ওই ল্যাপটির সময়, আর মোট সময় হলো শুরু থেকে ওই মুহূর্ত পর্যন্ত সর্বমোট সময়।',
        },
        {
          question: 'দ্রুততম ও ধীরতম ল্যাপ কীভাবে নির্ধারিত হয়?',
          answer:
            'অন্তত ২টি ল্যাপ রেকর্ড হলে সবচেয়ে কম সময়ের স্প্লিটকে দ্রুততম এবং সবচেয়ে বেশি সময়ের স্প্লিটকে ধীরতম হিসেবে দেখানো হয়।',
        },
        {
          question: 'ল্যাপের তালিকা কি Excel বা Google Sheets-এ নেওয়া যাবে?',
          answer:
            'হ্যাঁ। CSV এক্সপোর্ট বোতামে ক্লিক করলেই Excel ও Google Sheets উপযোগী ফাইল ডাউনলোড হবে।',
        },
        {
          question: 'এতে কি কাউন্টডাউন অ্যালার্ম সেট করা যায়?',
          answer:
            'স্টপওয়াচ শূন্য থেকে ওপরের দিকে সময় গোনে। অ্যালার্মসহ উল্টো গণনার জন্য আমাদের অনলাইন টাইমার ব্যবহার করুন।',
        },
        {
          question: 'স্টপওয়াচ কি ফুলস্ক্রিনে চালানো যাবে?',
          answer: 'হ্যাঁ। ফুলস্ক্রিন বোতামে ক্লিক করলে বড় অক্ষরে সময় দেখা যাবে।',
        },
        {
          question: 'আমার ল্যাপ রেকর্ড কি সার্ভারে জমা থাকে?',
          answer: 'না। সব সময় ও ল্যাপ কেবল আপনার ডিভাইসের ব্রাউজার মেমোরিতেই থাকে।',
        },
      ],
      relatedWorkflowsHeading: 'সম্পর্কিত অন্যান্য ব্রাউজার টুল',
      internalLinks: [
        { label: 'অনলাইন টাইমার', path: '/online-timer/' },
        { label: 'সায়েন্টিফিক ক্যালকুলেটর', path: '/scientific-calculator/' },
        { label: 'ওয়ার্ড কাউন্টার', path: '/word-counter/' },
        { label: 'JSON থেকে CSV', path: '/json-to-csv/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'টেকনিক্যাল রেফারেন্স',
      references: [
        {
          label: 'MDN Web Docs – Performance.now() হাই রেজোলিউশন টাইম',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
          note: 'সময় বিচ্যুতি ঠেকাতে ব্যবহৃত ব্রাউজারের মনোটোনিক ঘড়ি রেফারেন্স।',
        },
        {
          label: 'MDN Web Docs – Page Visibility API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API',
          note: 'ট্যাবে ফিরে আসার সাথে সাথেই ডিসপ্লে রি-সিঙ্ক করার স্ট্যান্ডার্ড API।',
        },
      ],
    },
    schema: {
      name: 'AHADEX অনলাইন স্টপওয়াচ',
      description:
        'মনোটোনিক সেন্টিসেকেন্ড নির্ভুলতা, সীমাহীন ল্যাপ স্প্লিট, দ্রুততম/ধীরতম ল্যাপ বিশ্লেষণ, কিবোর্ড শর্টকাট ও CSV/TXT এক্সপোর্টসহ ফ্রি ব্রাউজার স্টপওয়াচ।',
      browserRequirements: 'JavaScript সমর্থিত আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'performance.now() ব্যবহার করে ড্রিফট-মুক্ত সময় পরিমাপ',
        'চলতি স্প্লিট কাউন্টার ও সেন্টিসেকেন্ড ডিসপ্লে',
        'স্বয়ংক্রিয় দ্রুততম, ধীরতম ও গড় স্প্লিট বিশ্লেষণসহ সীমাহীন ল্যাপ',
        'কিবোর্ড শর্টকাট (Space, L, R), ফুলস্ক্রিন ও ট্যাব টাইটেল প্রদর্শন',
        'UTF-8 BOM CSV স্প্রেডশিট ও TXT রিপোর্ট ডাউনলোড',
      ],
      breadcrumbHome: 'AHADEX টুলস',
      breadcrumbTool: 'অনলাইন স্টপওয়াচ',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أداة قياس زمني دقيقة', '100% داخل المتصفح', 'لفات وتصدير CSV'],
      h1: 'ساعة إيقاف مجانية عبر الإنترنت',
      tagline:
        'قس الوقت المنقضي بدقة أجزاء الثانية مع تسجيل عدد غير محدود من اللفات وتمييز أسرع وأبطأ لفة واختصارات لوحة المفاتيح وتصدير CSV وTXT.',
      directAnswer:
        'احسب الزمن المنقضي بدقة 1/100 من الثانية داخل متصفحك بالاعتماد على الطوابع الزمنية الرتيبة. سجّل لفات غير محدودة وحدد أسرع وأبطأ فواصل زمنية وصدّر تقارير CSV أو TXT دون أي خادم.',
      trustSignals: ['دقة زمنية دون انحراف', 'تحليل أسرع وأبطأ لفة', 'تصدير CSV وTXT بنقرة'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل ساعة الإيقاف عبر الإنترنت',
      steps: [
        {
          number: '01',
          title: 'ابدأ التوقيت',
          detail: 'اضغط ابدأ أو مفتاح Space لبدء حساب الأجزاء المئوية والزمن الكلي فوراً.',
        },
        {
          number: '02',
          title: 'سجّل فواصل اللفات',
          detail: 'انقر على لفة (أو L) عند كل محطة لحفظ وقت الفاصل والمجموع التراكمي.',
        },
        {
          number: '03',
          title: 'حلّل وصدّر النتائج',
          detail: 'اعرض المتوسط وأسرع وأبطأ لفة ثم حمّل ملف CSV أو TXT مباشرة.',
        },
      ],
    },
    tool: {
      elapsedLabel: 'الزمن المنقضي',
      currentSplitLabel: 'الفاصل الحالي',
      statusIdle: 'جاهز',
      statusRunning: 'قيد التشغيل',
      statusPaused: 'متوقف مؤقتاً',
      startButton: 'ابدأ',
      pauseButton: 'إيقاف مؤقت',
      resumeButton: 'استئناف',
      lapButton: 'لفة',
      resetButton: 'إعادة ضبط',
      fullscreenEnter: 'ملء الشاشة',
      fullscreenExit: 'إنهاء ملء الشاشة',
      showInTitleLabel: 'عرض الوقت المباشر في عنوان التبويب',
      titleSuffix: 'ساعة إيقاف · AHADEX',
      shortcutHint: 'الاختصارات: Space (تشغيل/إيقاف)، L (لفة)، R (إعادة ضبط عند التوقف).',
      analyticsHeading: 'ملخص اللفات',
      totalLapsLabel: 'اللفات',
      averageSplitLabel: 'متوسط الفاصل',
      fastestLapLabel: 'أسرع لفة',
      slowestLapLabel: 'أبطأ لفة',
      fastestBadge: 'الأسرع',
      slowestBadge: 'الأبطأ',
      lapsHeading: 'اللفات المسجلة',
      lapsEmptyHint: 'اضغط على زر "لفة" أثناء تشغيل الساعة لتسجيل الفواصل والوقت الإجمالي.',
      lapNumberCol: 'لفة',
      splitTimeCol: 'وقت الفاصل',
      totalTimeCol: 'الوقت الإجمالي',
      exportCsvButton: 'تصدير CSV',
      exportTxtButton: 'تصدير TXT',
      copyLapsButton: 'نسخ اللفات',
      clearLapsButton: 'مسح اللفات',
      copiedNotice: 'تم نسخ تقرير اللفات إلى الحافظة.',
      nextWorkflowLinks: [
        {
          label: 'فتح المؤقت التنازلي',
          path: '/online-timer/',
          hint: 'هل تريد مؤقتاً تنازلياً بصوت تنبيه بدلاً من العد التصاعدي؟',
        },
        {
          label: 'فتح الآلة الحاسبة العلمية',
          path: '/scientific-calculator/',
          hint: 'احسب معدلات السرعة والنسب انطلاقاً من أزمنة لفاتك.',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا تتفوق ساعة الإيقاف الرتيبة على عدادات الفواصل البسيطة؟',
          paragraphs: [
            'تعتمد ساعات الإيقاف البسيطة في الويب على زيادة عداد كل 10 أجزاء من الألف من الثانية داخل مؤقت متصفح تقليدي، ما يجعلها تفقد ثواني كاملة عندما تنتقل إلى تبويب آخر أو تخفت إضاءة الشاشة.',
            'تحسب ساعة الإيقاف في AHADEX الوقت المنقضي بمقارنة performance.now() مع لحظة البدء ومجموع فترات التوقف المؤقت. وهكذا يبقى التوقيت دقيقاً حتى لو أُخفي التبويب ثم عدت إليه لاحقاً.',
          ],
          list: [
            'شاشة أرقام ثابتة العرض (MM:SS.cc وHH:MM:SS.cc) تمنع اهتزاز الواجهة أثناء التشغيل.',
            'عداد مستقل للفاصل الحالي يوضح مدة اللفة الجارية لحظة بلحظة.',
            'تمييز تلقائي لأسرع لفة باللون الأخضر وأبطأ لفة بالكهرماني مع حساب المتوسط.',
            'عرض الوقت في تبويب المتصفح ووضع ملء الشاشة وتنزيل تقارير CSV وTXT.',
          ],
        },
        {
          heading: 'فهم زمن الفاصل والوقت التراكمي ومتوسط الأداء',
          paragraphs: [
            'عند النقر على "لفة" أو الضغط على L، تحفظ الساعة قياسين: زمن الفاصل الذي يعبر عن مدة هذه المرحلة فقط، والوقت الإجمالي التراكمي منذ لحظة البدء.',
            'وبمجرد تسجيل لفتين أو أكثر، يظهر شريط التحليل أسرع لفة وأبطأ لفة ومتوسط الفواصل لتقييم ثبات السرعة.',
          ],
        },
        {
          heading: 'اختصارات لوحة المفاتيح للتحكم الفوري دون تأخير',
          paragraphs: [
            'في التمارين السريعة والتجارب المخبرية قد يضيع جزء من الثانية أثناء تحريك المؤشر. تدعم ساعة الإيقاف التحكم السريع عبر لوحة المفاتيح متى كان التركيز خارج مربعات النص.',
            'استخدم Space للتشغيل أو الإيقاف المؤقت، وحرف L لتسجيل لفة أثناء العد، وحرف R لإعادة التصفير أثناء التوقف.',
          ],
        },
        {
          heading: 'تصدير الجداول (CSV) والسجلات النصية (TXT)',
          paragraphs: [
            'يحتاج المدربون والطلاب ومهندسو الجودة غالباً لحفظ سجل اللفات دون كتابتها يدوياً. ينزّل زر تصدير CSV ملفاً متوافقاً مع Excel وGoogle Sheets بترميز UTF-8 BOM.',
            'كما يوفّر زر تصدير TXT ونسخ اللفات ملخصاً جاهزاً يتضمن المتوسط وأسرع وأبطأ فاصل.',
          ],
        },
        {
          heading: 'وضع ملء الشاشة وعنوان التبويب المباشر',
          paragraphs: [
            'تتيح ميزة ملء الشاشة قراءة الوقت بوضوح من بعيد في الصالات الرياضية أو الفصول الدراسية.',
            'كما يعرض خيار عنوان التبويب الدقائق والثواني الحية في شريط المتصفح أثناء عملك في نوافذ أخرى.',
          ],
        },
        {
          heading: 'تطبيقات يومية مفيدة لقياس الفواصل',
          paragraphs: [
            'تقسيم الأداء إلى مراحل يكشف مواطن الهدر أو التفوق التي يخفيها الزمن الكلي وحده.',
          ],
          list: [
            'تتبع جولات الجري أو السباحة أو تمارين الفترات مع حساب متوسط الراحة.',
            'ضبط توقيت كل فصل من العرض التقديمي أثناء البروفات.',
            'قياس سرعة حل كل مسألة في الاختبارات التدريبية.',
            'تقييم مدة خطوات البناء البرمجي أو التجارب المعملية.',
          ],
        },
      ],
      howItWorksHeading: 'طريقة استخدام ساعة الإيقاف في 3 خطوات',
      howItWorks: [
        {
          step: 1,
          title: 'اضغط ابدأ أو Space',
          body: 'يبدأ العد من الصفر فوراً مع عرض الأجزاء المئوية للثانية والفاصل الجاري.',
        },
        {
          step: 2,
          title: 'سجّل اللفات في أي لحظة',
          body: 'اضغط على لفة أو L عند كل مرحلة لإضافة الفاصل والمجموع إلى الجدول.',
        },
        {
          step: 3,
          title: 'أوقف وصدّر النتائج',
          body: 'أوقف الساعة مؤقتاً وراجع أسرع وأبطأ لفة ثم نزّل ملف CSV أو TXT.',
        },
      ],
      useCasesHeading: 'استخدامات الرياضة والدراسة والعمل',
      useCases: [
        {
          title: 'ألعاب القوى واللياقة البدنية',
          body: 'راقب توازن الوتيرة بين الجولات عبر تمييز أسرع وأبطأ فاصل ومقارنة المتوسط.',
        },
        {
          title: 'التدريب على الإلقاء والعروض',
          body: 'احفظ وقت كل شريحة أو محور لضمان الالتزام بالمدة المحددة للعرض.',
        },
        {
          title: 'تمارين الدراسة والاختبارات',
          body: 'قارن سرعة إنجاز الأقسام الدراسية وحمل التقارير بصيغة CSV لمتابعة التطور.',
        },
        {
          title: 'القياسات المخبرية والهندسية',
          body: 'قس مراحل التجارب والأداء التقني محلياً دون أي تأخير شبكي.',
        },
      ],
      supportedFormatsHeading: 'دقة الساعة وصيغ التصدير المدعومة',
      tableHeaders: {
        format: 'الميزة',
        mime: 'المعيار / الصيغة',
        handling: 'آلية التنفيذ',
        note: 'الفائدة',
      },
      supportedFormatsTable: [
        {
          name: 'الساعة الرتيبة',
          mime: 'performance.now()',
          handling: 'فرق طوابع زمنية عالية الدقة',
          note: 'لا يتأثر بتقليل نشاط التبويبات الخلفية.',
        },
        {
          name: 'أرقام ثابتة العرض',
          mime: 'MM:SS.cc / HH:MM:SS.cc',
          handling: 'أرقام جدولية تمنع ارتجاج العرض',
          note: 'قراءة مريحة على الهواتف وشاشات العرض الكبيرة.',
        },
        {
          name: 'تصدير CSV',
          mime: 'text/csv (.csv)',
          handling: 'UTF-8 BOM مع حماية صيغ الجداول',
          note: 'يفتح مباشرة في Excel وGoogle Sheets.',
        },
        {
          name: 'تقرير TXT',
          mime: 'text/plain (.txt)',
          handling: 'قائمة اللفات مع المتوسط والأسرع والأبطأ',
          note: 'جاهز للمشاركة في الملاحظات والبريد.',
        },
      ],
      privacy: {
        heading: 'خصوصية كاملة وتشغيل في ذاكرة المتصفح',
        paragraphs: [
          'تظل جميع الأوقات المسجلة ولفات الجلسة وملفات CSV وTXT المصدرة محصورة في ذاكرة متصفحك المحلية.',
          'لا يتم إرسال أي سجلات توقيت إلى خوادم خارجية، وتُمسح البيانات فور إعادة الضبط أو إغلاق التبويب.',
        ],
      },
      limitations: {
        heading: 'حدود التوقيت في المتصفح',
        list: [
          'يُحدّث العرض المرئي كل ~33 مللي ثانية تقريباً بينما يعتمد الحساب الأساسي على الساعة الرتيبة للمتصفح.',
          'عند ترك التبويب في الخلفية يقيّد المتصفح تحديث نص العنوان إلى مرة في الثانية تقريباً.',
          'إعادة تحميل الصفحة أو إغلاقها يمسح اللفات غير المصدرة من الذاكرة المؤقتة.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل تبقى ساعة الإيقاف دقيقة إذا انتقلت إلى تبويب آخر؟',
          answer:
            'نعم، تعتمد على الطابع الزمني الرتيب performance.now() بدلاً من عد النبضات، لذا لا تفقد أي أجزاء من الثانية عند تبديل التبويبات.',
        },
        {
          question: 'ما اختصارات لوحة المفاتيح المدعومة؟',
          answer:
            'Space للتشغيل أو الإيقاف المؤقت، وL لتسجيل لفة أثناء العد، وR لإعادة الضبط عند التوقف.',
        },
        {
          question: 'ما الفرق بين وقت الفاصل والوقت الإجمالي؟',
          answer:
            'وقت الفاصل يقيس مدة اللفة الحالية وحدها منذ اللفة السابقة، بينما الوقت الإجمالي يقيس المدة التراكمية منذ البداية.',
        },
        {
          question: 'كيف تحدد الساعة أسرع وأبطأ لفة؟',
          answer:
            'عند تسجيل لفتين على الأقل تقارن الساعة أوقات الفواصل وتُبرز أقصرها بالأخضر وأطولها بالكهرماني.',
        },
        {
          question: 'هل يمكنني فتح اللفات المسجلة في Excel أو Google Sheets؟',
          answer: 'نعم، اضغط على تصدير CSV لتنزيل ملف جدول متوافق تماماً بترميز UTF-8 BOM.',
        },
        {
          question: 'هل تتضمن الساعة منبهاً للعد التنازلي؟',
          answer:
            'ساعة الإيقاف تعد تصاعدياً من الصفر. للعد التنازلي مع صوت منبه استخدم أداة المؤقت التنازلي في AHADEX.',
        },
        {
          question: 'هل يتوفر وضع ملء الشاشة؟',
          answer: 'نعم، انقر على زر ملء الشاشة لتكبير العداد بوضوح تام.',
        },
        {
          question: 'هل تُرسل أوقات الجلسة إلى أي خادم؟',
          answer: 'لا، تبقى كافة الحسابات وسجلات اللفات محلية بالكامل على جهازك.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات متصفح ذات صلة',
      internalLinks: [
        { label: 'المؤقت التنازلي', path: '/online-timer/' },
        { label: 'الآلة الحاسبة العلمية', path: '/scientific-calculator/' },
        { label: 'عداد الكلمات', path: '/word-counter/' },
        { label: 'تحويل JSON إلى CSV', path: '/json-to-csv/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المراجع التقنية',
      references: [
        {
          label: 'MDN Web Docs – دالة Performance.now() الزمنية عالية الدقة',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
          note: 'مرجع الساعة الرتيبة دون الملي ثانية المستخدمة لمنع انحراف التوقيت.',
        },
        {
          label: 'MDN Web Docs – واجهة Page Visibility API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API',
          note: 'المعيار المستخدم لإعادة مزامنة القراءة المرئية فور العودة إلى التبويب.',
        },
      ],
    },
    schema: {
      name: 'ساعة إيقاف AHADEX عبر الإنترنت',
      description:
        'ساعة إيقاف مجانية في المتصفح بدقة أجزاء الثانية وتوقيت رتيب دون انحراف وتسجيل لفات غير محدود وتحليل أسرع وأبطأ لفة وتصدير CSV وTXT.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم JavaScript.',
      featureList: [
        'حساب زمني رتيب خالٍ من الانحراف عبر performance.now()',
        'عداد مستقل للفاصل الحالي بجانب الزمن الكلي بأجزاء الثانية',
        'تسجيل عدد غير محدود من اللفات مع تمييز الأسرع والأبطأ والمتوسط',
        'اختصارات لوحة المفاتيح (Space وL وR) وملء الشاشة وعنوان التبويب المباشر',
        'تصدير فوري لملفات CSV وTXT متوافقة مع الجداول',
      ],
      breadcrumbHome: 'أدوات AHADEX',
      breadcrumbTool: 'ساعة إيقاف عبر الإنترنت',
    },
  },
};
