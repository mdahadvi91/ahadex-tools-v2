/**
 * Complete English, Bengali, and Arabic localization dictionary for
 * AHADEX Scientific Calculator.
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

export interface ScientificCalculatorTranslation {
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
    readonly expressionLabel: string;
    readonly expressionPlaceholder: string;
    readonly resultLabel: string;
    readonly angleModeLabel: string;
    readonly degLabel: string;
    readonly radLabel: string;
    readonly memoryIndicatorLabel: string;
    readonly solveButton: string;
    readonly copyResultButton: string;
    readonly clearAllButton: string;
    readonly backspaceButton: string;
    readonly historyHeading: string;
    readonly clearHistoryButton: string;
    readonly historyEmptyHint: string;
    readonly useExprLabel: string;
    readonly useResultLabel: string;
    readonly shortcutHint: string;
    readonly errorTitle: string;
    readonly toastCopiedResult: string;
    readonly errorByCode: {
      readonly EMPTY_EXPRESSION: string;
      readonly SYNTAX_ERROR: string;
      readonly UNBALANCED_PARENS: string;
      readonly UNKNOWN_TOKEN: string;
      readonly DIVIDE_BY_ZERO: string;
      readonly DOMAIN_ERROR: string;
      readonly FACTORIAL_DOMAIN: string;
      readonly OVERFLOW: string;
    };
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

export const SCIENTIFIC_CALCULATOR_TRANSLATIONS: Record<
  AppLocale,
  ScientificCalculatorTranslation
> = {
  en: {
    hero: {
      eyebrow: ['Math & Engineering Utility', '100% Client-Side', 'DEG / RAD Precision'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: HERO.directAnswer,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Scientific Calculator workspace',
      steps: [
        {
          number: '01',
          title: 'Build Formula',
          detail: 'Use keypad buttons or keyboard typing for trig, logs, powers, and brackets.',
        },
        {
          number: '02',
          title: 'Set DEG or RAD',
          detail: 'Switch between degrees and radians before solving trigonometric expressions.',
        },
        {
          number: '03',
          title: 'Solve & Reuse History',
          detail: 'Evaluate safely, store values in M+/MR memory, or click past history lines.',
        },
      ],
    },
    tool: {
      expressionLabel: 'Mathematical expression',
      expressionPlaceholder: 'e.g. sin(30) + 2^3 * sqrt(9)',
      resultLabel: 'Result',
      angleModeLabel: 'Angle mode',
      degLabel: 'DEG',
      radLabel: 'RAD',
      memoryIndicatorLabel: 'M',
      solveButton: 'Evaluate (=)',
      copyResultButton: 'Copy Result',
      clearAllButton: 'AC',
      backspaceButton: 'DEL',
      historyHeading: 'Calculation History',
      clearHistoryButton: 'Clear History',
      historyEmptyHint: 'Solved formulas appear here. Click any item to reuse it.',
      useExprLabel: 'Expression',
      useResultLabel: 'Result',
      shortcutHint: 'Keyboard: type numbers & operators, Enter (=), Backspace (DEL), Escape (AC).',
      errorTitle: 'Calculation Error',
      toastCopiedResult: 'Calculated result copied to clipboard.',
      errorByCode: {
        EMPTY_EXPRESSION: 'Enter an expression or press buttons before pressing =.',
        SYNTAX_ERROR: 'Check operator order or missing operands in your expression.',
        UNBALANCED_PARENS: 'Parentheses "(" and ")" do not match cleanly.',
        UNKNOWN_TOKEN: 'Unsupported symbol or function name in your expression.',
        DIVIDE_BY_ZERO: 'Division by zero is not mathematically defined.',
        DOMAIN_ERROR:
          'Input falls outside the valid mathematical domain (for example tan(90 deg) or log(-1)).',
        FACTORIAL_DOMAIN: 'Factorial (n!) requires a whole integer between 0 and 170.',
        OVERFLOW: 'Calculated value exceeds finite double-precision limits.',
      },
      nextWorkflowLinks: [
        {
          label: 'Open Online Timer',
          path: '/online-timer/',
          hint: 'Time problem sets and exam practice blocks with drift-free alerts.',
        },
        {
          label: 'Open Word Counter',
          path: '/word-counter/',
          hint: 'Count words and check essay limits after finishing lab reports.',
        },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to Use AHADEX Scientific Calculator',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common Academic & Engineering Applications',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported Operators, Functions & Precision Rules',
      tableHeaders: {
        format: 'Category',
        mime: 'Operators / Functions',
        handling: 'Parser Behavior',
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
      name: 'AHADEX Scientific Calculator',
      description:
        'Free browser-based scientific calculator supporting DEG/RAD trigonometry, log, ln, powers, roots, factorials, memory registers, and clickable history.',
      browserRequirements: 'Requires a modern browser with JavaScript enabled.',
      featureList: [
        'Safe recursive-descent AST expression parsing without dynamic script injection',
        'Trigonometric, inverse, and hyperbolic functions with DEG and RAD switching',
        'Logarithms (log10, ln, log2), roots (sqrt, cbrt), exponents, and n! factorials',
        'Memory keys (MC, MR, M+, M-) and ANS last-result recall',
        'Clickable calculation history tape and physical keyboard shortcuts',
      ],
      breadcrumbHome: 'AHADEX Tools',
      breadcrumbTool: 'Scientific Calculator',
    },
  },
  bn: {
    hero: {
      eyebrow: ['গণিত ও ইঞ্জিনিয়ারিং টুল', '১০০% ব্রাউজার-ভিত্তিক', 'DEG / RAD নির্ভুলতা'],
      h1: 'ফ্রি সায়েন্টিফিক ক্যালকুলেটর',
      tagline:
        'DEG/RAD সুইচ, মেমোরি বাটন এবং ক্লিকযোগ্য হিস্টোরিসহ ব্রাউজারে ত্রিকোণমিতি, লগারিদম, সূচক, বর্গমূল ও ফ্যাক্টোরিয়াল সমাধান করুন।',
      directAnswer:
        'সরাসরি ব্রাউজারে জটিল গাণিতিক, ত্রিকোণমিতিক, লগারিদমিক ও ফ্যাক্টোরিয়াল সমীকরণ সমাধান করুন। নিরাপদ AST পার্সার, DEG ও RAD মোড, মেমোরি (M+/MR/MC), ANS রিকল এবং কিবোর্ড ইনপুট সমর্থিত।',
      trustSignals: ['নিরাপদ গাণিতিক পার্সার', 'DEG ও RAD ত্রিকোণমিতি', 'ক্লিকযোগ্য হিস্টোরি ও মেমোরি'],
    },
    wizard: {
      workspaceAria: 'সায়েন্টিফিক ক্যালকুলেটর ওয়ার্কস্পেস',
      steps: [
        {
          number: '০১',
          title: 'সমীকরণ লিখুন বা বাটন চাপুন',
          detail: 'কিপ্যাড বা কিবোর্ড দিয়ে sin, cos, log, পাওয়ার ও ব্র্যাকেটসহ ফর্মুলা দিন।',
        },
        {
          number: '০২',
          title: 'DEG বা RAD মোড বাছুন',
          detail: 'ডিগ্রি নাকি রেডিয়ানে কোণ হিসাব করবেন তা ওপরে টগল থেকে ঠিক করুন।',
        },
        {
          number: '০৩',
          title: 'সমাধান ও হিস্টোরি ব্যবহার',
          detail: 'ফলাফল দেখুন, মেমোরিতে রাখুন বা আগের হিস্টোরিতে ক্লিক করে পুনরায় ব্যবহার করুন।',
        },
      ],
    },
    tool: {
      expressionLabel: 'গাণিতিক রাশি (Expression)',
      expressionPlaceholder: 'যেমন: sin(30) + 2^3 * sqrt(9)',
      resultLabel: 'ফলাফল',
      angleModeLabel: 'কোণের মোড',
      degLabel: 'DEG',
      radLabel: 'RAD',
      memoryIndicatorLabel: 'M',
      solveButton: 'হিসাব করুন (=)',
      copyResultButton: 'ফলাফল কপি',
      clearAllButton: 'AC',
      backspaceButton: 'DEL',
      historyHeading: 'হিসাবের হিস্টোরি',
      clearHistoryButton: 'হিস্টোরি মুছুন',
      historyEmptyHint: 'সমাধান করা হিসাবগুলো এখানে জমা হবে। পুনরায় ব্যবহার করতে ক্লিক করুন।',
      useExprLabel: 'রাশি',
      useResultLabel: 'ফলাফল',
      shortcutHint: 'কিবোর্ড: সংখ্যা ও চিহ্ন টাইপ করুন, Enter (=), Backspace (DEL), Escape (AC)।',
      errorTitle: 'হিসাবে ত্রুটি',
      toastCopiedResult: 'ফলাফল ক্লিপবোর্ডে কপি হয়েছে।',
      errorByCode: {
        EMPTY_EXPRESSION: 'সমাধানের আগে একটি গাণিতিক রাশি লিখুন বা বাটন চাপুন।',
        SYNTAX_ERROR: 'রাশির চিহ্ন বা অপারেটরের বিন্যাস সঠিকভাবে মিলিয়ে নিন।',
        UNBALANCED_PARENS: 'প্রথম বন্ধনী "(" এবং ")" সমানভাবে বন্ধ হয়নি।',
        UNKNOWN_TOKEN: 'রাশিতে অপরিচিত ফাংশন বা প্রতীক রয়েছে।',
        DIVIDE_BY_ZERO: 'শূন্য দিয়ে ভাগ করা গাণিতিকভাবে অসংজ্ঞায়িত।',
        DOMAIN_ERROR: 'ইনপুট বৈধ গাণিতিক সীমার বাইরে (যেমন tan(90 deg) বা ঋণাত্মক log)।',
        FACTORIAL_DOMAIN: 'ফ্যাক্টোরিয়াল (n!)-এর জন্য ০ থেকে ১৭০ পর্যন্ত পূর্ণসংখ্যা প্রয়োজন।',
        OVERFLOW: 'হিসাবকৃত মান ব্রাউজারের সসীম সংখ্যা সীমা অতিক্রম করেছে।',
      },
      nextWorkflowLinks: [
        {
          label: 'অনলাইন টাইমার ব্যবহার করুন',
          path: '/online-timer/',
          hint: 'গণিত অনুশীলন ও পরীক্ষার সময়ের জন্য কাউন্টডাউন টাইমার সেট করুন।',
        },
        {
          label: 'ওয়ার্ড কাউন্টার খুলুন',
          path: '/word-counter/',
          hint: 'ল্যাব রিপোর্ট বা অ্যাসাইনমেন্ট লেখার শব্দ সীমা যাচাই করুন।',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'নিরাপদ রিকার্সিভ-ডিসেন্ট ক্যালকুলেটর কেন বেশি কার্যকর?',
          paragraphs: [
            'সাধারণ ক্যালকুলেটরে বড় সমীকরণ ধাপে ধাপে কষতে গেলে ব্র্যাকেট বা অগ্রাধিকার ভুল হওয়ার আশঙ্কা থাকে। এক লাইনে পুরো ফর্মুলা দেখতে পারলে ভুল ধরা ও পরিবর্তন করা অনেক সহজ হয়।',
            'AHADEX সায়েন্টিফিক ক্যালকুলেটর কোনো অনিরাপদ ডাইনামিক স্ক্রিপ্ট ছাড়াই নিজস্ব টোকেনাইজার ও AST পার্সারের মাধ্যমে PEMDAS নিয়ম, অদৃশ্য গুণ (যেমন 2pi বা 3(4+5)), ঘাত ও দশমিক সূক্ষ্মতা বজায় রেখে হিসাব করে।',
          ],
          list: [
            'ত্রিকোণমিতি ও বিপরীত ত্রিকোণমিতি: sin, cos, tan, asin, acos, atan ও হাইপারবোলিক ফাংশন।',
            'লগারিদম ও ঘাত: log (বেজ ১০), ln (প্রাকৃতিক), log2, e^x, x^2, x^y, sqrt ও cbrt।',
            'ডোমেইন-সুরক্ষিত ফ্যাক্টোরিয়াল (০ থেকে ১৭০!), শতাংশ (%), pi, e এবং ANS বাটন।',
            'মেমোরি রেজিস্টার (MC, MR, M+, M-) ও ক্লিকযোগ্য হিস্টোরি তালিকা।',
          ],
        },
        {
          heading: 'DEG এবং RAD কোণ মোডের পার্থক্য',
          paragraphs: [
            'পরীক্ষা বা অনুশীলনে ডিগ্রি ও রেডিয়ান গুলিয়ে ফেলা খুব সাধারণ ভুল। DEG মোড চালু থাকলে sin(30) = 0.5 এবং cos(90) = 0 পাওয়া যায়, আর asin(0.5) = 30 ডিগ্রি দেখায়।',
            'অন্যদিকে RAD মোডে কোণের মান রেডিয়ানে ধরা হয়, ফলে sin(pi/6) = 0.5 হয়। প্রতিটি হিস্টোরি লাইনে মোড উল্লেখ থাকে যাতে পুরনো হিসাব সহজে বোঝা যায়।',
          ],
        },
        {
          heading: 'ফ্লোটিং-পয়েন্ট প্রিসিশন ক্লিনআপ ও ডোমেইন চেক',
          paragraphs: [
            'সাধারণ কম্পিউটারের বাইনারি গণনায় অনেক সময় 0.1 + 0.2 = 0.30000000000000004 বা sin(180°) = 1.22e-16 দেখায়। আমাদের ফরম্যাটার সেই সূক্ষ্ম ত্রুটি পরিষ্কার করে নির্ভুল ফলাফল দেখায়।',
            'পাশাপাশি tan(90°), শূন্য দিয়ে ভাগ, ঋণাত্মক বর্গমূল বা ১৭০-এর বেশি ফ্যাক্টোরিয়ালের ক্ষেত্রে ভুল সংখ্যা না দেখিয়ে স্পষ্ট সতর্কবার্তা প্রদর্শন করে।',
          ],
        },
        {
          heading: 'কিবোর্ড শর্টকাট, হিস্টোরি টেপ এবং মেমোরি বাটন',
          paragraphs: [
            'ডেস্কটপে সরাসরি কিবোর্ড থেকে সংখ্যা, +, -, *, /, ^ ও ব্র্যাকেট টাইপ করে Enter চাপলেই সমাধান পাওয়া যায়। Backspace শেষ অক্ষর মোছে এবং Escape সবকিছু রিসেট করে।',
            'ডান বা নিচের হিস্টোরি তালিকা থেকে আগের যেকোনো রাশি বা ফলাফলে ক্লিক করে আবার নতুন হিসাবে ব্যবহার করা যায়।',
          ],
        },
        {
          heading: 'শতভাগ লোকাল প্রাইভেসি ও শূন্য সার্ভার লগিং',
          paragraphs: [
            'আপনার অ্যাসাইনমেন্টের হিসাব, বাজেট বা ইঞ্জিনিয়ারিং ডেটা কখনোই কোনো রিমোট সার্ভারে পাঠানো হয় না। সব গণনা আপনার ব্রাউজার মেমোরিতেই সম্পন্ন হয়।',
            'ট্যাব রিফ্রেশ বা AC চাপলেই বর্তমান সেশনের হিস্টোরি ও মেমোরি মুছে যায়।',
          ],
        },
        {
          heading: 'সমর্থিত কিছু ফর্মুলার উদাহরণ',
          paragraphs: ['একই লাইনে একাধিক ফাংশন, ধ্রুবক ও বন্ধনী মিলিয়ে লিখতে পারেন।'],
          list: [
            'সমকোণী ত্রিভুজের অতিভুজ: sqrt(3^2 + 4^2) = 5',
            'ডিগ্রি মোডে ত্রিকোণমিতি: sin(30) + cos(60) = 1',
            'চক্রবৃদ্ধি হার: 1000 * (1 + 0.08)^5 = 1469.3280768',
            'কম্বিনেশন অনুপাত: 8! / (3! * 5!) = 56',
          ],
        },
      ],
      howItWorksHeading: 'সায়েন্টিফিক ক্যালকুলেটর ব্যবহারের ৩টি ধাপ',
      howItWorks: [
        {
          step: 1,
          title: 'রাশি বা ফর্মুলা লিখুন',
          body: 'কিপ্যাড বা কিবোর্ড দিয়ে sin, cos, log, sqrt, পাওয়ার ও বন্ধনী ব্যবহার করে সমীকরণ তুলুন।',
        },
        {
          step: 2,
          title: 'DEG বা RAD নির্বাচন করুন',
          body: 'ত্রিকোণমিতিক হিসাবের আগে ওপরের টগল থেকে ডিগ্রি বা রেডিয়ান নিশ্চিত করুন।',
        },
        {
          step: 3,
          title: 'সমাধান ও মেমোরি ব্যবহার করুন',
          body: '= বা Enter চেপে উত্তর পান এবং M+/MR বা হিস্টোরি তালিকা দিয়ে পরের ধাপে এগোন।',
        },
      ],
      useCasesHeading: 'শিক্ষার্থী ও প্রকৌশলীদের দৈনন্দিন ব্যবহার',
      useCases: [
        {
          title: 'স্কুল, কলেজ ও বিশ্ববিদ্যালয়ের গণিত',
          body: 'বীজগণিত, ত্রিকোণমিতি ও লগারিদমের জটিল ধাপগুলো স্পষ্টভাবে সমাধান করুন।',
        },
        {
          title: 'পদার্থবিজ্ঞান ও ইঞ্জিনিয়ারিং',
          body: 'তরঙ্গ, ভেক্টর উপাংশ ও ডেসিবেল গণনায় DEG ও RAD মোড সহজে অদলবদল করুন।',
        },
        {
          title: 'সম্ভাব্যতা ও পরিসংখ্যান',
          body: '০ থেকে ১৭০! পর্যন্ত ফ্যাক্টোরিয়াল ও সূচকীয় সূত্র নির্ভুলভাবে কষুন।',
        },
        {
          title: 'বহুধাপ আর্থিক হিসাব',
          body: 'M+ ও M- দিয়ে উপ-মোট জমিয়ে রেখে হিস্টোরি টেপে প্রতিটি ধাপ মিলিয়ে দেখুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত অপারেটর ও প্রিসিশন নিয়মাবলি',
      tableHeaders: {
        format: 'বিভাগ',
        mime: 'অপারেটর / ফাংশন',
        handling: 'পার্সারের আচরণ',
        note: 'উপকারিতা',
      },
      supportedFormatsTable: [
        {
          name: 'পাটিগণিত ও ঘাত',
          mime: '+ − × ÷ ^ % ()',
          handling: 'PEMDAS অগ্রাধিকার ও অদৃশ্য গুণ',
          note: 'বন্ধনী ও সূচকের সঠিক ক্রম মেনে চলে।',
        },
        {
          name: 'ত্রিকোণমিতি',
          mime: 'sin / cos / tan / asin / acos / atan',
          handling: 'DEG/RAD রূপান্তর ও অসংজ্ঞায়িত সীমা চেক',
          note: 'sin(180°)=0 পরিষ্কার দেখায় ও tan(90°)-তে সতর্কবার্তা দেয়।',
        },
        {
          name: 'লগ ও মূল',
          mime: 'log / ln / log2 / sqrt / cbrt / exp',
          handling: 'কঠোর ধনাত্মক ডোমেইন যাচাই',
          note: 'ভুল ইনপুটে বিভ্রান্তিকর NaN এর বদলে স্পষ্ট বার্তা দেয়।',
        },
        {
          name: 'মেমোরি ও হিস্টোরি',
          mime: 'MC / MR / M+ / M- / ANS',
          handling: 'লোকাল মেমোরি ও ২৫টি হিস্টোরি এন্ট্রি',
          note: 'আগের হিসাব এক ক্লিকে এডিট বা কপি করা যায়।',
        },
      ],
      privacy: {
        heading: 'শতভাগ ব্রাউজার নিরাপত্তা ও প্রাইভেসি',
        paragraphs: [
          'সব গাণিতিক হিসাব আমাদের নিজস্ব TypeScript পার্সারের মাধ্যমে সরাসরি আপনার ব্রাউজারেই চলে—কোনো রিমোট সার্ভারে ডেটা পাঠানো হয় না।',
          'হিস্টোরি এবং মেমোরি রেজিস্টার কেবল চলমান ট্যাবেই অবস্থান করে।',
        ],
      },
      limitations: {
        heading: 'গাণিতিক সীমাবদ্ধতা',
        list: [
          'IEEE 754 ডাবল-প্রিসিশন সীমার কারণে ১৭০!-এর বেশি ফ্যাক্টোরিয়াল ওভারফ্লো দেখায়।',
          'ক্যালকুলেটরটি শুধু বাস্তব সংখ্যা সমর্থন করে; ঋণাত্মক সংখ্যার বর্গমূল (sqrt(-1)) ডোমেইন ত্রুটি হিসেবে দেখানো হয়।',
          'সিম্বলিক ক্যালকুলাস ইন্টিগ্রেশন বা গ্রাফ প্লটিং এই দ্রুত নিউমেরিক ক্যালকুলেটরের অন্তর্ভুক্ত নয়।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
      faq: [
        {
          question: 'এই ক্যালকুলেটর কি সঠিক PEMDAS বা BODMAS নিয়ম মেনে চলে?',
          answer:
            'হ্যাঁ। প্রথমে বন্ধনী, তারপর ফ্যাক্টোরিয়াল/শতাংশ, ঘাত (^), গুণ-ভাগ এবং শেষে যোগ-বিয়োগ সঠিকভাবে সমাধান হয়।',
        },
        {
          question: 'DEG এবং RAD মোড কীভাবে পরিবর্তন করব?',
          answer: 'ক্যালকুলেটরের ওপরের বারে থাকা DEG / RAD বাটনে ক্লিক করলেই কোণের একক বদলে যাবে।',
        },
        {
          question: 'sin(180) দিলে খুব ছোট দশমিকে না দেখিয়ে সরাসরি 0 দেখায় কেন?',
          answer:
            'বাইনারি ফ্লোটিং-পয়েন্টের সূক্ষ্ম ত্রুটি (যেমন 1e-16) আমাদের ফরম্যাটার স্বয়ংক্রিয়ভাবে পরিষ্কার করে নির্ভুল 0 প্রদর্শন করে।',
        },
        {
          question: 'ডিগ্রি মোডে tan(90) বা শূন্য দিয়ে ভাগ দিলে কী হয়?',
          answer: 'ভুল অসীম মান দেখানোর পরিবর্তে এটি স্পষ্ট ডোমেইন বা শূন্য দিয়ে ভাগের ত্রুটি বার্তা দেখায়।',
        },
        {
          question: 'ANS এবং মেমোরি বাটন (MC, MR, M+, M-) কীভাবে কাজ করে?',
          answer:
            'ANS সর্বশেষ উত্তর বসিয়ে দেয়। M+ বর্তমান উত্তর মেমোরিতে যোগ করে, M- বিয়োগ করে, MR মান ফেরত আনে এবং MC মেমোরি শূন্য করে।',
        },
        {
          question: 'হিস্টোরিতে থাকা আগের হিসাব কি আবার ব্যবহার করা যায়?',
          answer:
            'হ্যাঁ। হিস্টোরি তালিকার যেকোনো আইটেমে ক্লিক করে তার রাশি বা ফলাফল সরাসরি ইনপুটে আনতে পারবেন।',
        },
        {
          question: 'সর্বোচ্চ কত সংখ্যার ফ্যাক্টোরিয়াল বের করা যায়?',
          answer: '০ থেকে ১৭০ পর্যন্ত যেকোনো অঋণাত্মক পূর্ণসংখ্যার ফ্যাক্টোরিয়াল হিসাব করা যায়।',
        },
        {
          question: 'আমার করা হিসাব কি সার্ভারে সংরক্ষণ করা হয়?',
          answer: 'না। সম্পূর্ণ গণনা এবং হিস্টোরি আপনার ডিভাইসের ব্রাউজারেই থাকে।',
        },
      ],
      relatedWorkflowsHeading: 'সম্পর্কিত অন্যান্য ব্রাউজার টুল',
      internalLinks: [
        { label: 'অনলাইন টাইমার', path: '/online-timer/' },
        { label: 'অনলাইন স্টপওয়াচ', path: '/online-stopwatch/' },
        { label: 'ওয়ার্ড কাউন্টার', path: '/word-counter/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'টেকনিক্যাল রেফারেন্স',
      references: [
        {
          label: 'MDN Web Docs – IEEE 754 Number স্ট্যান্ডার্ড',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number',
          note: 'ডাবল-প্রিসিশন ফ্লোটিং-পয়েন্ট গণনা ও সীমারেখা স্পেসিফিকেশন।',
        },
        {
          label: 'MDN Web Docs – স্ট্যান্ডার্ড Math ফাংশন রেফারেন্স',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math',
          note: 'ত্রিকোণমিতিক ও লগারিদমিক গাণিতিক ফাংশনের প্রামাণ্য নথি।',
        },
      ],
    },
    schema: {
      name: 'AHADEX সায়েন্টিফিক ক্যালকুলেটর',
      description:
        'DEG/RAD ত্রিকোণমিতি, লগ, ঘাত, বর্গমূল, ফ্যাক্টোরিয়াল, মেমোরি ও ক্লিকযোগ্য হিস্টোরিসহ ব্রাউজার-ভিত্তিক ফ্রি সায়েন্টিফিক ক্যালকুলেটর।',
      browserRequirements: 'JavaScript সমর্থিত আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'ডাইনামিক স্ক্রিপ্ট ছাড়াই নিরাপদ রিকার্সিভ-ডিসেন্ট গাণিতিক পার্সার',
        'DEG ও RAD সুইচসহ ত্রিকোণমিতিক ও হাইপারবোলিক ফাংশন',
        'লগারিদম (log, ln, log2), বর্গমূল, ঘাত ও n! ফ্যাক্টোরিয়াল',
        'মেমোরি রেজিস্টার (MC, MR, M+, M-) ও ANS রিকল',
        'ক্লিকযোগ্য হিস্টোরি তালিকা ও কিবোর্ড শর্টকাট',
      ],
      breadcrumbHome: 'AHADEX টুলস',
      breadcrumbTool: 'সায়েন্টিফিক ক্যালকুলেটর',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أداة رياضيات وهندسة', '100% داخل المتصفح', 'دقة DEG / RAD'],
      h1: 'آلة حاسبة علمية مجانية',
      tagline:
        'احسب الدوال المثلثية واللوغاريتمات والأسس والجذور والمضروب مع التبديل بين DEG وRAD وأزرار الذاكرة وسجل الحسابات القابل للنقر.',
      directAnswer:
        'حلّ المعادلات العلمية والمثلثية واللوغاريتمية والأسية والمضروب مباشرة في متصفحك. تدعم الآلة الحاسبة في AHADEX وضعي الدرجات والراديان وذاكرة M+/MR/MC واستدعاء ANS واختصارات لوحة المفاتيح.',
      trustSignals: ['محلل صيغ آمن محلياً', 'حساب المثلثات DEG وRAD', 'سجل وذاكرة تفاعلية'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل الآلة الحاسبة العلمية',
      steps: [
        {
          number: '01',
          title: 'أدخل الصيغة الرياضية',
          detail: 'استخدم لوحة المفاتيح أو أزرار الشاشة لكتابة الدوال والأقواس والأسس.',
        },
        {
          number: '02',
          title: 'اختر وضع DEG أو RAD',
          detail: 'حدّد وحدة الزوايا قبل حل دوال الجيب وجيب التمام والظل.',
        },
        {
          number: '03',
          title: 'احسب وأعد الاستخدام',
          detail: 'احصل على الناتج بدقة وخزّنه في الذاكرة أو انقر أي سطر في السجل.',
        },
      ],
    },
    tool: {
      expressionLabel: 'التعبير الرياضي',
      expressionPlaceholder: 'مثال: sin(30) + 2^3 * sqrt(9)',
      resultLabel: 'النتيجة',
      angleModeLabel: 'وضع الزاوية',
      degLabel: 'DEG',
      radLabel: 'RAD',
      memoryIndicatorLabel: 'M',
      solveButton: 'احسب (=)',
      copyResultButton: 'نسخ النتيجة',
      clearAllButton: 'AC',
      backspaceButton: 'DEL',
      historyHeading: 'سجل الحسابات',
      clearHistoryButton: 'مسح السجل',
      historyEmptyHint: 'تظهر المعادلات المحلولة هنا. انقر على أي عنصر لإعادة استخدامه.',
      useExprLabel: 'الصيغة',
      useResultLabel: 'الناتج',
      shortcutHint:
        'لوحة المفاتيح: اكتب الأرقام والعمليات، ثم Enter (=) وBackspace (DEL) وEscape (AC).',
      errorTitle: 'خطأ في العملية الحسابية',
      toastCopiedResult: 'تم نسخ النتيجة المحسوبة إلى الحافظة.',
      errorByCode: {
        EMPTY_EXPRESSION: 'أدخل تعبيراً رياضياً أو اضغط الأزرار قبل الضغط على =.',
        SYNTAX_ERROR: 'تحقق من ترتيب العمليات أو المعاملات الناقصة في الصيغة.',
        UNBALANCED_PARENS: 'الأقواس "(" و")" غير متوازنة.',
        UNKNOWN_TOKEN: 'يوجد رمز أو دالة غير مدعومة في التعبير الرياضي.',
        DIVIDE_BY_ZERO: 'القسمة على صفر غير معرّفة رياضياً.',
        DOMAIN_ERROR: 'القيمة خارج النطاق الرياضي الصحيح (مثل tan(90 deg) أو log لعدد سالب).',
        FACTORIAL_DOMAIN: 'يتطلب المضروب (n!) عدداً صحيحاً غير سالب بين 0 و170.',
        OVERFLOW: 'تجاوزت القيمة المحسوبة الحدود العددية المحدودة.',
      },
      nextWorkflowLinks: [
        {
          label: 'فتح المؤقت التنازلي',
          path: '/online-timer/',
          hint: 'اضبط وقت حل التمارين والاختبارات التجريبية بدقة دون انحراف.',
        },
        {
          label: 'فتح عداد الكلمات',
          path: '/word-counter/',
          hint: 'تحقق من عدد كلمات التقارير العلمية والأبحاث الدراسية.',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا يُعد المحلل الرياضي المخصص أفضل للمعادلات العلمية؟',
          paragraphs: [
            'عند حل معادلات طويلة خطوة بخطوة في آلة تقليدية يسهل الوقوع في أخطاء الأقواس والأولويات. رؤية الصيغة كاملة في سطر واحد تتيح مراجعة الأرقام وتعديلها بسهولة.',
            'تستخدم الآلة الحاسبة العلمية في AHADEX محلل تعبيرات رياضية متدرجاً آمناً يطبّق أولوية العمليات (PEMDAS) والضرب الضمني مثل 2pi والأسس المترابطة يمينياً مع تنظيف دقة الفاصلة العائمة.',
          ],
          list: [
            'الدوال المثلثية والعكسية والزائدية: sin وcos وtan وasin وacos وatan وsinh وcosh وtanh.',
            'اللوغاريتمات والجذور والقوى: log وln وlog2 وe^x وx^2 وx^y وsqrt وcbrt.',
            'المضروب الآمن (n! من 0 إلى 170) والنسبة المئوية (%) والثوابت pi وe وANS.',
            'مسجلات الذاكرة (MC وMR وM+ وM-) مع شريط سجل تفاعلي قابل للنقر.',
          ],
        },
        {
          heading: 'الفرق بين وضعي الدرجات (DEG) والراديان (RAD)',
          paragraphs: [
            'يعد اختيار وحدة الزاوية الخاطئة من أكثر أسباب أخطاء الطلاب والمهندسين. في وضع DEG تحسب sin(30) لتساوي 0.5 بدقة وcos(90) لتساوي 0، وتعود الدوال العكسية بالدرجات.',
            'أما في وضع RAD فتُفسَّر الزوايا بالراديان بحيث تعطي sin(pi/6) القيمة 0.5، مع حفظ الوضع المستخدم بجوار كل عملية في السجل.',
          ],
        },
        {
          heading: 'تنقية أخطاء الفاصلة العائمة وفحص القيم غير المعرّفة',
          paragraphs: [
            'غالباً ما تُظهر الحسابات الثنائية المجردة نتائج مثل 0.1 + 0.2 = 0.30000000000000004 أو بقايا عشرية ضئيلة عند الزوايا القائمة. يقوم منسّق الأرقام بإزالة هذه البقايا ليظهر الصفر والكسور بوضوح.',
            'كما يلتقط المحلل الحالات غير المعرّفة مثل tan(90°) أو القسمة على صفر أو جذور الأعداد السالبة ويعرض رسالة خطأ واضحة.',
          ],
        },
        {
          heading: 'اختصارات لوحة المفاتيح وشريط السجل والذاكرة',
          paragraphs: [
            'يمكنك الكتابة مباشرة عبر لوحة المفاتيح باستخدام الأرقام والعمليات (+ - * / ^) والأقواس ثم الضغط على Enter للحساب وBackspace للحذف وEscape لمسح الشاشة.',
            'انقر على أي صف في سجل الحسابات لاستعادة الصيغة أو إدراج ناتجها مباشرة، واستخدم ANS لتضمين آخر نتيجة محسوبة.',
          ],
        },
        {
          heading: 'خصوصية محلية دون إرسال المعادلات',
          paragraphs: [
            'تتم جميع التحليلات الحسابية وتخزين الذاكرة وسجل الجلسة داخل متصفحك فقط دون إرسال أي معادلة إلى خادم خارجي.',
            'وبمجرد مسح السجل أو إغلاق التبويب تزول كافة البيانات المؤقتة فوراً.',
          ],
        },
        {
          heading: 'أمثلة سريعة لصيغ رياضية مدعومة',
          paragraphs: ['اجمع الدوال والثوابت والأقواس في تعبير واحد بكل سلاسة.'],
          list: [
            'وتر المثلث القائم: sqrt(3^2 + 4^2) = 5',
            'حساب مثلثات بالدرجات: sin(30) + cos(60) = 1',
            'النمو المركب: 1000 * (1 + 0.08)^5 = 1469.3280768',
            'التوافيق بالمضروب: 8! / (3! * 5!) = 56',
          ],
        },
      ],
      howItWorksHeading: 'خطوات استخدام الآلة الحاسبة العلمية',
      howItWorks: [
        {
          step: 1,
          title: 'اكتب المعادلة أو استخدم الأزرار',
          body: 'أدخل الأرقام والدوال مثل sin وlog وsqrt والأسس والأقواس بحرية.',
        },
        {
          step: 2,
          title: 'اضبط وضع DEG أو RAD',
          body: 'تأكد من وحدة الزاوية المناسبة لمسألتك الهندسية أو الفيزيائية.',
        },
        {
          step: 3,
          title: 'احسب واستفد من الذاكرة والسجل',
          body: 'اضغط = أو Enter للحل ثم احفظ في M+/MR أو أعد تحميل معادلات السجل.',
        },
      ],
      useCasesHeading: 'مجالات الاستخدام الأكاديمية والهندسية',
      useCases: [
        {
          title: 'الرياضيات المدرسية والجامعية',
          body: 'حل مسائل الجبر والمثلثات واللوغاريتمات مع وضوح تام للأقواس.',
        },
        {
          title: 'الفيزياء والهندسة الكهربائية',
          body: 'تنقّل بسلاسة بين الدرجات والراديان لحساب الموجات والزوايا والديسيبل.',
        },
        {
          title: 'الإحصاء والاحتمالات',
          body: 'احسب المضروب حتى 170! والنمو الأسي بدقة موثوقة.',
        },
        {
          title: 'الحسابات المالية متعددة الخطوات',
          body: 'اجمع القيم الفرعية في الذاكرة (M+ / M-) وراجع كل خطوة في السجل.',
        },
      ],
      supportedFormatsHeading: 'الدوال والعمليات المدعومة وقواعد الدقة',
      tableHeaders: {
        format: 'الفئة',
        mime: 'العمليات / الدوال',
        handling: 'سلوك المحلل',
        note: 'الفائدة',
      },
      supportedFormatsTable: [
        {
          name: 'الحساب والأسس',
          mime: '+ − × ÷ ^ % ()',
          handling: 'أولوية PEMDAS القياسية والضرب الضمني',
          note: 'دعم كامل للأقواس المتداخلة والأسس المتسلسلة.',
        },
        {
          name: 'المثلثات والدوال العكسية',
          mime: 'sin / cos / tan / asin / acos / atan',
          handling: 'تحويل DEG/RAD وفحص خطوط التقارب',
          note: 'نتائج صفرية نظيفة عند 180° و90° مع تنبيه عند tan(90°).',
        },
        {
          name: 'اللوغاريتمات والجذور',
          mime: 'log / ln / log2 / sqrt / cbrt / exp',
          handling: 'التحقق الصارم من النطاق الرياضي الصحيح',
          note: 'منع ظهور نتائج NaN غير مفهومة عند إدخال قيم خاطئة.',
        },
        {
          name: 'الذاكرة والسجل',
          mime: 'MC / MR / M+ / M- / ANS',
          handling: 'سجل محلي حتى 25 معادلة وذاكرة فورية',
          note: 'إعادة استخدام الصيغ والنتائج بنقرة واحدة.',
        },
      ],
      privacy: {
        heading: 'خصوصية وتشغيل آمن داخل المتصفح',
        paragraphs: [
          'تعمل جميع الحسابات عبر محلل رياضي مكتوب بلغة TypeScript محلياً في متصفحك دون حقن نصوص برمجية ديناميكية أو إرسال بيانات للخادم.',
          'تبقى الذاكرة وسجل الجلسة محصورة في تبويبك الحالي وتختفي عند المسح أو الإغلاق.',
        ],
      },
      limitations: {
        heading: 'الحدود الرياضية والرقمية',
        list: [
          'تصل دقة IEEE 754 المزدوجة حتى مضروب 170! فقط، وتصدر القيم الأكبر تنبيهاً بتجاوز الحد.',
          'تتعامل الحاسبة مع الأعداد الحقيقية فقط ولا تُرجع أعداداً مركبة (تُظهر sqrt(-1) خطأ نطاق).',
          'التكامل الرمزي ورسم الدوال والمصفوفات خارج نطاق هذه الحاسبة السريعة.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة (FAQ)',
      faq: [
        {
          question: 'هل تطبق الآلة الحاسبة ترتيب العمليات الحسابية (PEMDAS) بدقة؟',
          answer:
            'نعم، تُحل الأقواس أولاً ثم المضروب والنسبة المئوية ثم الأسس ثم الضرب والقسمة ثم الجمع والطرح.',
        },
        {
          question: 'كيف أبدل بين الدرجات (DEG) والراديان (RAD)؟',
          answer:
            'استخدم زر التبديل DEG / RAD في أعلى لوحة الحاسبة لتغيير وضع الدوال المثلثية فوراً.',
        },
        {
          question: 'لماذا تعرض sin(180) القيمة 0 بدلاً من كسر عشري قريب جداً من الصفر؟',
          answer:
            'يقوم منسّق الأرقام بتقريب البقايا الثنائية الأقل من 1e-12 الناتجة عن تمثيل الفاصلة العائمة إلى صفر نظيف.',
        },
        {
          question: 'ماذا يحدث عند حساب tan(90) في وضع الدرجات أو القسمة على صفر؟',
          answer:
            'ترصد الحاسبة هذه الحالات غير المعرّفة وتعرض رسالة واضحة بدلاً من إظهار قيم لا نهائية مضللة.',
        },
        {
          question: 'كيف تعمل أزرار ANS والذاكرة (MC وMR وM+ وM-)؟',
          answer:
            'يدرج زر ANS آخر نتيجة، ويضيف M+ للذاكرة ويطرح M- منها، ويسترجع MR القيمة المخزنة، ويمسحها MC.',
        },
        {
          question: 'هل يمكنني إعادة استخدام معادلة من سجل الحسابات؟',
          answer: 'نعم، انقر على أي بند في سجل الحسابات لإدراج صيغته أو ناتجه في شاشة الإدخال.',
        },
        {
          question: 'ما أكبر مضروب (n!) تدعمه الحاسبة؟',
          answer: 'تدعم الحاسبة الأعداد الصحيحة غير السالبة من 0! حتى 170!.',
        },
        {
          question: 'هل يتم حفظ معادلاتي على خادم خارجي؟',
          answer: 'لا، تتم كافة الحسابات وحفظ السجل محلياً داخل ذاكرة المتصفح فقط.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات متصفح أخرى ذات صلة',
      internalLinks: [
        { label: 'المؤقت التنازلي', path: '/online-timer/' },
        { label: 'ساعة الإيقاف عبر الإنترنت', path: '/online-stopwatch/' },
        { label: 'عداد الكلمات', path: '/word-counter/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المراجع التقنية',
      references: [
        {
          label: 'MDN Web Docs – معيار الأعداد IEEE 754 في JavaScript',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number',
          note: 'المواصفة القياسية لدقة الأعداد العشرية وحدود التمثيل الرقمي.',
        },
        {
          label: 'MDN Web Docs – مرجع دوال Math القياسية',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math',
          note: 'الوثائق الرسمية لدوال المثلثات واللوغاريتمات والأسس.',
        },
      ],
    },
    schema: {
      name: 'الآلة الحاسبة العلمية من AHADEX',
      description:
        'آلة حاسبة علمية مجانية في المتصفح تدعم المثلثات DEG/RAD واللوغاريتمات والأسس والجذور والمضروب والذاكرة وسجل الحسابات.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم JavaScript.',
      featureList: [
        'محلل صيغ رياضية آمن دون حقن سكربت ديناميكي',
        'دوال مثلثية وعكسية وزائدية مع التبديل بين DEG وRAD',
        'اللوغاريتمات log وln وlog2 والجذور والأسس والمضروب n!',
        'أزرار الذاكرة MC وMR وM+ وM- وزر ANS',
        'سجل حسابات قابل للنقر واختصارات لوحة المفاتيح',
      ],
      breadcrumbHome: 'أدوات AHADEX',
      breadcrumbTool: 'الآلة الحاسبة العلمية',
    },
  },
};
