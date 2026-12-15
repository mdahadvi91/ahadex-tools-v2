/**
 * Complete English, Bengali, and Arabic localization dictionary for
 * AHADEX Word Counter.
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

export interface WordCounterTranslation {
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
    readonly dropzoneHint: string;
    readonly inputLabel: string;
    readonly inputPlaceholder: string;
    readonly loadSampleButton: string;
    readonly cleanSpacesButton: string;
    readonly copySummaryButton: string;
    readonly downloadReportButton: string;
    readonly clearButton: string;
    readonly statsLabels: {
      readonly words: string;
      readonly charsWithSpaces: string;
      readonly charsWithoutSpaces: string;
      readonly sentences: string;
      readonly paragraphs: string;
      readonly lines: string;
      readonly readingTime: string;
      readonly speakingTime: string;
      readonly uniqueWords: string;
      readonly avgWordLength: string;
      readonly longestWord: string;
      readonly utf8Bytes: string;
    };
    readonly readingWpmLabel: string;
    readonly speakingWpmLabel: string;
    readonly excludeStopWordsLabel: string;
    readonly keywordsHeading: string;
    readonly keywordsEmptyHint: string;
    readonly keywordColWord: string;
    readonly keywordColCount: string;
    readonly keywordColShare: string;
    readonly unitMin: string;
    readonly unitSec: string;
    readonly unitChars: string;
    readonly errorTitle: string;
    readonly invalidFileExtension: string;
    readonly emptyFileError: string;
    readonly toastCopiedSummary: string;
    readonly toastCleaned: string;
    readonly toastLoadedFileTemplate: string;
    readonly reportFilename: string;
    readonly sampleText: string;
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

export const WORD_COUNTER_TRANSLATIONS: Record<AppLocale, WordCounterTranslation> = {
  en: {
    hero: {
      eyebrow: ['Writing & Text Utility', '100% Client-Side', 'Unicode Accurate'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: HERO.directAnswer,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Word Counter workspace',
      steps: [
        {
          number: '01',
          title: 'Paste or Drop Text',
          detail: 'Write, paste prose, or drop a local .txt or .md draft up to 5 MB.',
        },
        {
          number: '02',
          title: 'Inspect Live Metrics',
          detail: 'See words, characters, sentences, paragraphs, reading time, and UTF-8 bytes.',
        },
        {
          number: '03',
          title: 'Check Keywords & Export',
          detail: 'Review top repeated terms, clean whitespace, or download a .txt summary.',
        },
      ],
    },
    tool: {
      dropzoneHint: 'Optional: drop a local .txt or .md file (max 5 MB) or type directly below',
      inputLabel: 'Text to analyze',
      inputPlaceholder:
        'Start typing or paste your article, essay, caption, or multilingual text here...',
      loadSampleButton: 'Load Sample Text',
      cleanSpacesButton: 'Clean Extra Spaces',
      copySummaryButton: 'Copy Summary',
      downloadReportButton: 'Download Report (.txt)',
      clearButton: 'Clear Text',
      statsLabels: {
        words: 'Words',
        charsWithSpaces: 'Characters (with spaces)',
        charsWithoutSpaces: 'Characters (no spaces)',
        sentences: 'Sentences',
        paragraphs: 'Paragraphs',
        lines: 'Lines',
        readingTime: 'Reading Time',
        speakingTime: 'Speaking Time',
        uniqueWords: 'Unique Words',
        avgWordLength: 'Avg. Word Length',
        longestWord: 'Longest Word',
        utf8Bytes: 'UTF-8 Bytes',
      },
      readingWpmLabel: 'Reading speed (WPM)',
      speakingWpmLabel: 'Speaking speed (WPM)',
      excludeStopWordsLabel: 'Exclude common English stop words',
      keywordsHeading: 'Top Keyword Frequency',
      keywordsEmptyHint:
        'Enter text above to see the most frequent keywords and percentage density.',
      keywordColWord: 'Keyword',
      keywordColCount: 'Count',
      keywordColShare: 'Density',
      unitMin: 'm',
      unitSec: 's',
      unitChars: 'chars',
      errorTitle: 'Could not load text file',
      invalidFileExtension: 'Please select a plain text (.txt) or Markdown (.md) file.',
      emptyFileError: 'The selected text file is empty.',
      toastCopiedSummary: 'Word count summary copied to clipboard.',
      toastCleaned: 'Collapsed redundant spaces and line breaks.',
      toastLoadedFileTemplate: 'Loaded {fileName} ({size}) locally.',
      reportFilename: 'ahadex-word-count-report.txt',
      sampleText:
        'Privacy-first browser utilities let writers, students, and analysts edit text without uploading confidential drafts to remote servers.\n\nWhether you write in English, বাংলা (Bengali), or العربية (Arabic), clear structure and balanced pacing help readers understand key ideas effortlessly.',
      nextWorkflowLinks: [
        {
          label: 'Open Online Timer',
          path: '/online-timer/',
          hint: 'Run 25-minute writing sprints right alongside your draft word target.',
        },
        {
          label: 'Open JSON to CSV Converter',
          path: '/json-to-csv/',
          hint: 'Export structured text tables and datasets cleanly to spreadsheet CSV.',
        },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to Use AHADEX Word Counter',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Where Writers & Editors Rely on Word Counting',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Engine Standards & File Handling',
      tableHeaders: {
        format: 'Feature',
        mime: 'Standard / Scope',
        handling: 'Processing',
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
      name: 'AHADEX Word Counter',
      description:
        'Free browser-based word and character counter with reading/speaking speed estimates, keyword density breakdown, and EN/BN/AR Unicode accuracy.',
      browserRequirements: 'Requires a modern browser with JavaScript and Intl.Segmenter support.',
      featureList: [
        'Instant word, character (with and without spaces), sentence, paragraph, and line counts',
        'Unicode-accurate Intl.Segmenter support for English, Bengali, Arabic, and emoji',
        'Customizable reading speed and speaking speed time estimators',
        'Top keyword frequency density breakdown with stop-word filtering',
        'Local .txt/.md file loading and summary export without server uploads',
      ],
      breadcrumbHome: 'AHADEX Tools',
      breadcrumbTool: 'Word Counter',
    },
  },
  bn: {
    hero: {
      eyebrow: ['লেখালেখি ও টেক্সট ইউটিলিটি', '১০০% ব্রাউজার-ভিত্তিক', 'Unicode নির্ভুলতা'],
      h1: 'ফ্রি ওয়ার্ড কাউন্টার',
      tagline:
        'আপলোড ছাড়াই ব্রাউজারে তাৎক্ষণিকভাবে শব্দ, স্পেসসহ ও স্পেসছাড়া অক্ষর, বাক্য, অনুচ্ছেদ, পড়ার সময় এবং কিওয়ার্ড ডেনসিটি মাপুন।',
      directAnswer:
        'কোনো সার্ভারে লেখা না পাঠিয়েই সরাসরি ব্রাউজারে শব্দ, অক্ষর, বাক্য, অনুচ্ছেদ, লাইন, পড়ার সময় ও শীর্ষ কিওয়ার্ড ঘনত্ব হিসাব করুন। ইংরেজি, বাংলা, আরবি এবং ইউনিকোড ইমোজির ক্ষেত্রে সম্পূর্ণ নির্ভুল।',
      trustSignals: [
        'বাংলা, আরবি ও ইংরেজি নির্ভুল',
        'সার্ভারে লেখা আপলোড হয় না',
        'লাইভ কিওয়ার্ড ডেনসিটি',
      ],
    },
    wizard: {
      workspaceAria: 'ওয়ার্ড কাউন্টার ওয়ার্কস্পেস',
      steps: [
        {
          number: '০১',
          title: 'টেক্সট লিখুন বা ফাইল দিন',
          detail: 'টেক্সট পেস্ট করুন অথবা সর্বোচ্চ ৫ MB-এর .txt বা .md ফাইল ড্রপ করুন।',
        },
        {
          number: '০২',
          title: 'তাৎক্ষণিক পরিসংখ্যান দেখুন',
          detail: 'শব্দ, অক্ষর, বাক্য, অনুচ্ছেদ, পড়ার সময় ও UTF-8 বাইট সঙ্গে সঙ্গে দেখুন।',
        },
        {
          number: '০৩',
          title: 'কিওয়ার্ড ও রিপোর্ট এক্সপোর্ট',
          detail: 'বেশি ব্যবহৃত শব্দ যাচাই করে অতিরিক্ত স্পেস মুছুন বা রিপোর্ট ডাউনলোড করুন।',
        },
      ],
    },
    tool: {
      dropzoneHint: 'ঐচ্ছিক: লোকাল .txt বা .md ফাইল ড্রপ করুন (সর্বোচ্চ ৫ MB) অথবা নিচে লিখুন',
      inputLabel: 'বিশ্লেষণের জন্য টেক্সট',
      inputPlaceholder: 'এখানে আপনার প্রবন্ধ, ক্যাপশন, ব্লগ পোস্ট বা বাংলা-ইংরেজি লেখা পেস্ট করুন...',
      loadSampleButton: 'স্যাম্পল টেক্সট লোড করুন',
      cleanSpacesButton: 'অতিরিক্ত স্পেস পরিষ্কার করুন',
      copySummaryButton: 'সামারি কপি করুন',
      downloadReportButton: 'রিপোর্ট ডাউনলোড (.txt)',
      clearButton: 'সব মুছুন',
      statsLabels: {
        words: 'মোট শব্দ',
        charsWithSpaces: 'অক্ষর (স্পেসসহ)',
        charsWithoutSpaces: 'অক্ষর (স্পেসছাড়া)',
        sentences: 'বাক্য',
        paragraphs: 'অনুচ্ছেদ',
        lines: 'লাইন',
        readingTime: 'পড়ার সময়',
        speakingTime: 'বলার সময়',
        uniqueWords: 'ভিন্ন শব্দ',
        avgWordLength: 'গড় শব্দের দৈর্ঘ্য',
        longestWord: 'দীর্ঘতম শব্দ',
        utf8Bytes: 'UTF-8 বাইট',
      },
      readingWpmLabel: 'পড়ার গতি (WPM)',
      speakingWpmLabel: 'বলার গতি (WPM)',
      excludeStopWordsLabel: 'সাধারণ ইংরেজি stop words বাদ দিন',
      keywordsHeading: 'সর্বাধিক ব্যবহৃত কিওয়ার্ড তালিকা',
      keywordsEmptyHint: 'উপরে টেক্সট লিখলে সবচেয়ে বেশি ব্যবহৃত শব্দের তালিকা ও শতাংশ দেখাবে।',
      keywordColWord: 'শব্দ',
      keywordColCount: 'সংখ্যা',
      keywordColShare: 'শতাংশ',
      unitMin: 'মি.',
      unitSec: 'সে.',
      unitChars: 'অক্ষর',
      errorTitle: 'ফাইল পড়া যায়নি',
      invalidFileExtension: 'দয়া করে একটি বৈধ .txt বা .md টেক্সট ফাইল নির্বাচন করুন।',
      emptyFileError: 'নির্বাচিত টেক্সট ফাইলটি খালি।',
      toastCopiedSummary: 'শব্দ গণনার সারাংশ ক্লিপবোর্ডে কপি হয়েছে।',
      toastCleaned: 'অতিরিক্ত ফাঁকা স্পেস ও লাইন পরিষ্কার করা হয়েছে।',
      toastLoadedFileTemplate: '{fileName} ({size}) লোকালি লোড হয়েছে।',
      reportFilename: 'ahadex-word-count-report.txt',
      sampleText:
        'প্রাইভেসি-প্রথম ব্রাউজার টুলের মাধ্যমে লেখক ও শিক্ষার্থীরা কোনো সার্ভারে খসড়া না পাঠিয়েই নিজেদের লেখা সম্পাদনা করতে পারেন।\n\nইংরেজি, বাংলা কিংবা আরবি যেকোনো ভাষায় পরিষ্কার কাঠামো ও সঠিক শব্দ নির্বাচন পাঠকের কাছে বক্তব্য স্পষ্টভাবে পৌঁছে দেয়।',
      nextWorkflowLinks: [
        {
          label: 'অনলাইন টাইমার ব্যবহার করুন',
          path: '/online-timer/',
          hint: 'নির্দিষ্ট সময়ে লেখালেখির লক্ষ্য পূরণ করতে ২৫ মিনিটের ফোকাস টাইমার চালান।',
        },
        {
          label: 'JSON থেকে CSV কনভার্টার খুলুন',
          path: '/json-to-csv/',
          hint: 'স্ট্রাকচার্ড ডেটাকে সহজে এক্সেল উপযোগী CSV টেবিলে রূপান্তর করুন।',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'বাংলা, আরবি ও ইউনিকোড অক্ষর সঠিকভাবে গণনা কেন জরুরি?',
          paragraphs: [
            'সাধারণ অনেক ওয়ার্ড কাউন্টার শুধু স্পেস দিয়ে শব্দ আলাদা করে এবং টেক্সটের raw length গুনে অক্ষর দেখায়—যার ফলে বাংলার স্বরচিহ্ন (কার), ফলা, আরবি হরকত এবং ইমোজি একেকটি একাধিক অক্ষর হিসেবে ভুল গণনা হয়।',
            'AHADEX ওয়ার্ড কাউন্টার আধুনিক ব্রাউজারের স্ট্যান্ডার্ড Intl.Segmenter ইউনিকোড ইঞ্জিন ব্যবহার করে, ফলে গ্রাফিম ক্লাস্টার, বাক্যের দাঁড়ি (।) এবং বহু-ভাষিক শব্দ সম্পূর্ণ নিখুঁতভাবে গণনা করা যায়।',
          ],
          list: [
            'মোট শব্দ, স্পেসসহ ও স্পেসছাড়া অক্ষর, বাক্য, অনুচ্ছেদ ও লাইনের লাইভ হিসাব।',
            'UTF-8 বাইট সাইজ ও ভিন্ন শব্দের (Unique Words) সংখ্যা প্রদর্শন।',
            'পছন্দমতো Reading WPM (ডিফল্ট ২০০) ও Speaking WPM (ডিফল্ট ১৩০) অনুযায়ী সময় হিসাব।',
            'টপ ১০টি কিওয়ার্ডের পুনরাবৃত্তি ও শতাংশ দেখার সুবিধা।',
          ],
        },
        {
          heading: 'পড়ার সময়, বক্তৃতার সময় ও আর্টিকেল পরিকল্পনা',
          paragraphs: [
            'একটি ব্লগ আর্টিকেল পড়তে পাঠকের কত মিনিট লাগবে অথবা একটি ৩ মিনিটের ভিডিও স্ক্রিপ্টে কয়টি শব্দ থাকা উচিত—তা নির্ধারণে পড়ার ও বলার গতির হিসাব অত্যন্ত কার্যকর। সাধারণত নীরবে পড়ার গতি প্রতি মিনিটে ২০০–২৫০ শব্দ এবং স্পষ্ট উপস্থাপনার গতি ১২০–১৪০ শব্দ হয়।',
            'আমাদের ওয়ার্কস্পেস থেকে WPM মান পরিবর্তন করে আপনি একাডেমিক রচনা, পডকাস্ট স্ক্রিপ্ট বা প্রেজেন্টেশনের জন্য নিখুঁত সময় মেপে নিতে পারবেন।',
          ],
        },
        {
          heading: 'SEO ও লেখার মান উন্নত করতে কিওয়ার্ড ডেনসিটি ব্যবহার',
          paragraphs: [
            'শীর্ষ পুনরাবৃত্ত শব্দের তালিকা দেখলে লেখক সহজেই বুঝতে পারেন একই শব্দ অপ্রয়োজনীয়ভাবে বারবার ব্যবহৃত হয়েছে কি না এবং মূল বিষয়বস্তু সঠিকভাবে প্রাধান্য পেয়েছে কি না।',
            'Stop words বাদ দেওয়ার অপশন চালু রাখলে "the", "and"-এর মতো সাধারণ শব্দের বদলে মূল বিষয়ভিত্তিক শব্দগুলো উপরে উঠে আসে।',
          ],
        },
        {
          heading: 'লোকাল .txt / .md ফাইল ড্রপ ও স্পেস ক্লিনআপ',
          paragraphs: [
            'সরাসরি টাইপ বা পেস্ট করার পাশাপাশি ৫ MB পর্যন্ত লোকাল .txt বা .md ফাইল ড্র্যাগ-এন্ড-ড্রপ করলে সম্পূর্ণ লেখা ব্রাউজারের ভেতরেই লোড হয়ে যাবে।',
            '"অতিরিক্ত স্পেস পরিষ্কার করুন" বোতামটি ডাবল স্পেস ও বাড়তি খালি লাইন সাজিয়ে দেয় এবং "রিপোর্ট ডাউনলোড" দিয়ে সম্পূর্ণ পরিসংখ্যান সংরক্ষণ করা যায়।',
          ],
        },
        {
          heading: 'গোপন নথি ও পাণ্ডুলিপির সম্পূর্ণ ব্রাউজার প্রাইভেসি',
          paragraphs: [
            'গবেষণাপত্র, অপ্রকাশিত পাণ্ডুলিপি, ব্যক্তিগত চিঠি বা অফিসের গোপন খসড়া কখনোই বাইরের সার্ভারে যাওয়া উচিত নয়। AHADEX-এ প্রতিটি শব্দ ও অক্ষর গণনা সরাসরি আপনার ডিভাইসের মেমোরিতেই হয়।',
            'সব মুছুন বোতামে ক্লিক করলে বা ট্যাব বন্ধ করলে আপনার লেখা তাৎক্ষণিকভাবে মেমোরি থেকে মুছে যায়।',
          ],
        },
        {
          heading: 'বিভিন্ন প্ল্যাটফর্মের শব্দ ও অক্ষর সীমা নির্দেশিকা',
          paragraphs: [
            'গুগল সার্চ স্নিপেট, সোশ্যাল মিডিয়া পোস্ট ও ডেটাবেস ফিল্ডে বিভিন্নভাবে টেক্সটের দৈর্ঘ্য মাপা হয়।',
          ],
          list: [
            'SEO মেটা ডেসক্রিপশন: স্নিপেট ঠিক রাখতে স্পেসসহ ১২৫–১৬০ অক্ষরের মধ্যে রাখুন।',
            'পেজ টাইটেল ট্যাগ: ডেস্কটপ ও মোবাইলে সুন্দর দেখাতে ৫০–৬৫ অক্ষর আদর্শ।',
            'বিশ্ববিদ্যালয়ের রচনা ও অ্যাবস্ট্রাক্ট: নির্ধারিত শব্দ ও অনুচ্ছেদ সীমা জমা দেওয়ার আগে মিলিয়ে নিন।',
            'SMS ও API পেলোড: বাংলা বা আরবি অক্ষরের ক্ষেত্রে UTF-8 বাইট সাইজ খেয়াল রাখুন।',
          ],
        },
      ],
      howItWorksHeading: 'ওয়ার্ড কাউন্টার ব্যবহারের সহজ ধাপ',
      howItWorks: [
        {
          step: 1,
          title: 'টেক্সট পেস্ট করুন বা ফাইল আপলোড দিন',
          body: 'এডিটরে সরাসরি লিখুন, স্যাম্পল লোড করুন অথবা সর্বোচ্চ ৫ MB .txt/.md ফাইল ড্রপ করুন।',
        },
        {
          step: 2,
          title: 'লাইভ পরিসংখ্যান ও পড়ার সময় দেখুন',
          body: 'টাইপ করার সাথে সাথেই শব্দ, অক্ষর, বাক্য, অনুচ্ছেদ ও পড়ার/বলার সময় দেখে নিন।',
        },
        {
          step: 3,
          title: 'কিওয়ার্ড যাচাই ও রিপোর্ট সংরক্ষণ করুন',
          body: 'টপ কিওয়ার্ড বিশ্লেষণ করুন, অতিরিক্ত স্পেস ঠিক করুন এবং সামারি কপি বা ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'যেসব ক্ষেত্রে ওয়ার্ড কাউন্টার সবচেয়ে বেশি কাজে আসে',
      useCases: [
        {
          title: 'একাডেমিক অ্যাসাইনমেন্ট ও রিসার্চ',
          body: 'জমা দেওয়ার আগে নির্ধারিত শব্দ সংখ্যা ও অনুচ্ছেদের ভারসাম্য যাচাই করুন।',
        },
        {
          title: 'ব্লগ ও SEO কন্টেন্ট অডিট',
          body: 'গভীরতামূলক লেখার দৈর্ঘ্য, পড়ার সময় ও কিওয়ার্ড ভারসাম্য পরীক্ষা করুন।',
        },
        {
          title: 'বক্তৃতা ও ভিডিও স্ক্রিপ্ট সময় মাপা',
          body: 'Speaking WPM সেট করে ৩ বা ১০ মিনিটের উপস্থাপনার সঠিক দৈর্ঘ্য ঠিক করুন।',
        },
        {
          title: 'বাংলা, ইংরেজি ও আরবি অনুবাদ মান যাচাই',
          body: 'অনুবাদের পর অক্ষর ও UTF-8 বাইট পরিবর্তন সহজে তুলনা করুন।',
        },
      ],
      supportedFormatsHeading: 'টেকনিক্যাল স্ট্যান্ডার্ড ও ফাইল সাপোর্ট',
      tableHeaders: {
        format: 'বৈশিষ্ট্য',
        mime: 'স্ট্যান্ডার্ড / সীমা',
        handling: 'প্রসেসিং পদ্ধতি',
        note: 'সুবিধা',
      },
      supportedFormatsTable: [
        {
          name: 'শব্দ ও গ্রাফিম গণনা',
          mime: 'Intl.Segmenter',
          handling: 'ইউনিকোড শব্দ ও অক্ষর বিশ্লেষণ',
          note: 'বাংলা কার-ফলা ও ইমোজি একদম সঠিকভাবে গোনে।',
        },
        {
          name: 'লোকাল ফাইল লোড',
          mime: '.txt / .md (সর্বোচ্চ ৫ MB)',
          handling: 'ব্রাউজার FileReader ডিকোডিং',
          note: 'সার্ভারে আপলোড ছাড়াই সরাসরি ফাইল পড়ে।',
        },
        {
          name: 'পড়ার ও বলার গতি',
          mime: '৫০–৬০০ WPM',
          handling: 'কাস্টম শব্দ-প্রতি-মিনিট হিসাব',
          note: 'নিজের গতি অনুযায়ী সময় নির্ধারণের স্বাধীনতা।',
        },
        {
          name: 'রিপোর্ট এক্সপোর্ট',
          mime: 'text/plain;charset=utf-8',
          handling: 'ক্লিপবোর্ড কপি ও .txt ডাউনলোড',
          note: 'ক্লায়েন্ট বা সম্পাদকের সাথে শেয়ার করা সহজ।',
        },
      ],
      privacy: {
        heading: 'গোপনীয়তা ও শতভাগ ব্রাউজার-ভিত্তিক প্রক্রিয়াকরণ',
        paragraphs: [
          'আপনার টাইপ করা কোনো বাক্য বা আপলোড করা .txt ফাইল আমাদের সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না। সব গণনা আপনার ডিভাইসের ব্রাউজার মেমোরিতেই সম্পন্ন হয়।',
          'ফাইল ইনপুট সর্বদা আমাদের shared security নীতিমালার মাধ্যমে যাচাই করা হয়।',
        ],
      },
      limitations: {
        heading: 'সীমাবদ্ধতা ও ফরম্যাট সংক্রান্ত তথ্য',
        list: [
          'শুধুমাত্র প্লেইন টেক্সট (.txt) এবং Markdown (.md) ফাইল সর্বোচ্চ ৫ MB পর্যন্ত ড্রপ করা যাবে; .docx বা .pdf থেকে লেখা কপি করে পেস্ট করতে হবে।',
          'যতিচিহ্নবিহীন তালিকা বা কবিতার লাইনে বাক্যের সংখ্যা অনুমানের চেয়ে কম-বেশি হতে পারে।',
          'কিওয়ার্ড ঘনত্ব মূলত হুবহু শব্দের ওপর ভিত্তি করে গণনা করা হয়।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
      faq: [
        {
          question: 'আমার পেস্ট করা লেখা কি কোনো সার্ভারে সংরক্ষিত হয়?',
          answer:
            'না। সব শব্দ, অক্ষর ও কিওয়ার্ড বিশ্লেষণ সম্পূর্ণ আপনার ব্রাউজারে চলে এবং কোনো টেক্সট সার্ভারে পাঠানো হয় না।',
        },
        {
          question: 'বাংলা যুক্তাক্ষর, কার এবং ইমোজি কীভাবে গণনা করা হয়?',
          answer:
            'আধুনিক Intl.Segmenter API ব্যবহার করায় বাংলা কার, হরকত বা যুক্ত ইমোজি সঠিকভাবে একক দৃশ্যমান অক্ষর হিসেবে গণনা হয়।',
        },
        {
          question: 'স্পেসসহ ও স্পেসছাড়া অক্ষরের মধ্যে পার্থক্য কী?',
          answer:
            'স্পেসসহ অক্ষরে প্রতিটি ফাঁকা জায়গা ও নতুন লাইনও ধরা হয়, আর স্পেসছাড়া অক্ষরে শুধু দৃশ্যমান বর্ণ, সংখ্যা ও বিরামচিহ্ন গণনা করা হয়।',
        },
        {
          question: 'পড়ার সময় এবং বলার সময় কীভাবে হিসাব করা হয়?',
          answer:
            'মোট শব্দকে আপনার নির্ধারিত Reading WPM (ডিফল্ট ২০০) ও Speaking WPM (ডিফল্ট ১৩০) দিয়ে ভাগ করে মিনিট ও সেকেন্ড বের করা হয়।',
        },
        {
          question: 'পেস্ট না করে সরাসরি ফাইল থেকে গণনা করা যাবে কি?',
          answer:
            'হ্যাঁ, ৫ MB পর্যন্ত যেকোনো .txt বা .md ফাইল ড্রপজোনে দিলেই লেখা সরাসরি এডিটরে চলে আসবে।',
        },
        {
          question: 'Stop words বাদ দেওয়ার অপশন কী কাজ করে?',
          answer:
            'এটি চালু থাকলে "the", "and", "in"-এর মতো সাধারণ ইংরেজি সহায়ক শব্দ বাদ দিয়ে মূল বিষয়ভিত্তিক শীর্ষ ১০টি শব্দ দেখায়।',
        },
        {
          question: 'বাংলা বা আরবি লেখায় UTF-8 বাইট অক্ষরের চেয়ে বেশি দেখায় কেন?',
          answer:
            'ইংরেজি অক্ষরে ১ বাইট লাগে, কিন্তু বাংলা ও আরবি ইউনিকোড অক্ষর প্রতি ২–৩ বাইট জায়গা নেয়।',
        },
        {
          question: 'গণনার ফলাফল কি ডাউনলোড করা যায়?',
          answer:
            'হ্যাঁ, "সামারি কপি করুন" অথবা "রিপোর্ট ডাউনলোড (.txt)" বোতাম দিয়ে পুরো ফলাফল সংরক্ষণ করতে পারবেন।',
        },
      ],
      relatedWorkflowsHeading: 'সম্পর্কিত অন্যান্য ব্রাউজার টুল',
      internalLinks: [
        { label: 'JSON থেকে CSV কনভার্টার', path: '/json-to-csv/' },
        { label: 'অনলাইন টাইমার', path: '/online-timer/' },
        { label: 'সায়েন্টিফিক ক্যালকুলেটর', path: '/scientific-calculator/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'টেকনিক্যাল রেফারেন্স',
      references: [
        {
          label: 'MDN Web Docs – Intl.Segmenter ইউনিকোড সেগমেন্টেশন',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter',
          note: 'বহুভাষিক শব্দ ও গ্রাফিম বিভাজনের আধুনিক ওয়েব স্ট্যান্ডার্ড।',
        },
        {
          label: 'Unicode UAX #29 – টেক্সট সেগমেন্টেশন স্পেসিফিকেশন',
          url: 'https://unicode.org/reports/tr29/',
          note: 'বিভিন্ন লিপির শব্দ ও অক্ষর সীমানা নির্ধারণের আন্তর্জাতিক মানদণ্ড।',
        },
      ],
    },
    schema: {
      name: 'AHADEX ওয়ার্ড কাউন্টার',
      description:
        'ব্রাউজারে শব্দ, স্পেসসহ ও স্পেসছাড়া অক্ষর, বাক্য, পড়ার সময় ও কিওয়ার্ড ডেনসিটি পরিমাপের ফ্রি ও প্রাইভেসি-প্রথম টুল।',
      browserRequirements: 'JavaScript এবং Intl.Segmenter সমর্থিত আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'তাৎক্ষণিক শব্দ, অক্ষর, বাক্য, অনুচ্ছেদ ও লাইন গণনা',
        'বাংলা, ইংরেজি, আরবি ও ইমোজির জন্য নিখুঁত ইউনিকোড গণনা',
        'কাস্টমাইজযোগ্য পড়ার ও বলার গতি অনুমান',
        'শীর্ষ কিওয়ার্ড ডেনসিটি তালিকা ও stop-word ফিল্টার',
        '.txt ও .md ফাইল থেকে লোকাল বিশ্লেষণ ও রিপোর্ট ডাউনলোড',
      ],
      breadcrumbHome: 'AHADEX টুলস',
      breadcrumbTool: 'ওয়ার্ড কাউন্টার',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أداة كتابة ونصوص', '100% داخل المتصفح', 'دقة Unicode'],
      h1: 'عداد الكلمات والأحرف المجاني',
      tagline:
        'احسب عدد الكلمات والأحرف مع وبدون مسافات والجمل والفقرات وزمن القراءة وتكرار الكلمات المفتاحية محلياً في متصفحك.',
      directAnswer:
        'احسب الكلمات والأحرف والجمل والفقرات والأسطر ووقت القراءة وكثافة الكلمات المفتاحية فوراً دون إرسال نصوصك إلى أي خادم، مع دقة كاملة للعربية والإنجليزية والبنغالية.',
      trustSignals: [
        'دقيق للعربية والبنغالية والإنجليزية',
        'بدون رفع النصوص للخادم',
        'تحليل تكرار الكلمات مباشرة',
      ],
    },
    wizard: {
      workspaceAria: 'مساحة عمل عداد الكلمات',
      steps: [
        {
          number: '01',
          title: 'الصق النص أو اسحب ملفاً',
          detail: 'اكتب مباشرة أو الصق مقالك أو أدرج ملف .txt أو .md حتى 5 ميجابايت.',
        },
        {
          number: '02',
          title: 'راقب الإحصاءات الفورية',
          detail: 'تعرّف على الكلمات والأحرف والجمل والفقرات ووقت القراءة وحجم UTF-8.',
        },
        {
          number: '03',
          title: 'افحص الكلمات وصدّر التقرير',
          detail: 'راجع الكلمات الأكثر تكراراً ونظف المسافات الزائدة أو احفظ التقرير.',
        },
      ],
    },
    tool: {
      dropzoneHint: 'اختياري: اسحب ملف .txt أو .md محلياً (الحد الأقصى 5 MB) أو اكتب أدناه',
      inputLabel: 'النص المراد تحليله',
      inputPlaceholder: 'ابدأ الكتابة أو الصق مقالك أو بحثك أو منشورك باللغة العربية أو غيرها...',
      loadSampleButton: 'تحميل نص تجريبي',
      cleanSpacesButton: 'تنظيف المسافات الزائدة',
      copySummaryButton: 'نسخ الملخص',
      downloadReportButton: 'تنزيل التقرير (.txt)',
      clearButton: 'مسح النص',
      statsLabels: {
        words: 'الكلمات',
        charsWithSpaces: 'الأحرف (مع المسافات)',
        charsWithoutSpaces: 'الأحرف (بدون مسافات)',
        sentences: 'الجمل',
        paragraphs: 'الفقرات',
        lines: 'الأسطر',
        readingTime: 'وقت القراءة',
        speakingTime: 'وقت التحدث',
        uniqueWords: 'كلمات فريدة',
        avgWordLength: 'متوسط طول الكلمة',
        longestWord: 'أطول كلمة',
        utf8Bytes: 'بايت UTF-8',
      },
      readingWpmLabel: 'سرعة القراءة (كلمة/دقيقة)',
      speakingWpmLabel: 'سرعة التحدث (كلمة/دقيقة)',
      excludeStopWordsLabel: 'استبعاد كلمات التوقف الإنجليزية الشائعة',
      keywordsHeading: 'الكلمات المفتاحية الأكثر تكراراً',
      keywordsEmptyHint: 'أدخل نصاً أعلاه لعرض أعلى الكلمات تكراراً ونسبتها المئوية.',
      keywordColWord: 'الكلمة',
      keywordColCount: 'التكرار',
      keywordColShare: 'النسبة',
      unitMin: 'د',
      unitSec: 'ث',
      unitChars: 'حرف',
      errorTitle: 'تعذّر قراءة الملف النصي',
      invalidFileExtension: 'يرجى اختيار ملف نصي عادي (.txt) أو ماركداون (.md) صالح.',
      emptyFileError: 'الملف النصي المحدد فارغ.',
      toastCopiedSummary: 'تم نسخ ملخص إحصاء الكلمات إلى الحافظة.',
      toastCleaned: 'تم إزالة المسافات والأسطر الفارغة الزائدة.',
      toastLoadedFileTemplate: 'تم تحميل {fileName} ({size}) محلياً.',
      reportFilename: 'ahadex-word-count-report.txt',
      sampleText:
        'تتيح أدوات المتصفح التي تضع الخصوصية أولاً للكتّاب والطلاب تحرير نصوصهم دون إرسال المسودات السرية إلى أي خادم خارجي.\n\nوسواء كنت تكتب بالعربية أو الإنجليزية أو البنغالية، يساعدك وضوح الجمل وتوازن الفقرات على إيصال فكرتك بدقة وسلاسة.',
      nextWorkflowLinks: [
        {
          label: 'فتح المؤقت التنازلي',
          path: '/online-timer/',
          hint: 'اضبط جلسات كتابة مركزة لمدة 25 دقيقة لتحقيق هدفك اليومي.',
        },
        {
          label: 'فتح محول JSON إلى CSV',
          path: '/json-to-csv/',
          hint: 'حوّل البيانات المنظمة إلى جداول CSV متوافقة مع Excel.',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'أهمية الدقة في حساب الكلمات والأحرف العربية وUnicode',
          paragraphs: [
            'تعتمد الأدوات التقليدية على تقسيم المسافات وحساب طول السلسلة النصية مباشرة، مما يؤدي إلى حساب علامات التشكيل العربية والحركات المركبة والرموز التعبيرية كأحرف متعددة بشكل غير دقيق.',
            'يستخدم عداد الكلمات في AHADEX واجهة Intl.Segmenter القياسية داخل المتصفح لفصل الكلمات وعناقيد الأحرف والجمل بعلامات الترقيم العربية مثل الفاصلة وعلامة الاستفهام (؟) بدقة تامة.',
          ],
          list: [
            'عدّ فوري للكلمات والأحرف مع وبدون مسافات والجمل والفقرات والأسطر.',
            'قياس حجم النص ببايت UTF-8 وعدد الكلمات الفريدة.',
            'تقدير قابل للتخصيص لزمن القراءة (افتراضياً 200 كلمة/دقيقة) وزمن الإلقاء (130 كلمة/دقيقة).',
            'جدول أعلى 10 كلمات مفتاحية تكراراً مع النسبة المئوية.',
          ],
        },
        {
          heading: 'تقدير وقت القراءة وإيقاع الإلقاء وتخطيط المقالات',
          paragraphs: [
            'لا يقتصر فحص طول النص على استيفاء شروط المقالات والأبحاث فحسب، بل يساعد المتحدثين وصنّاع المحتوى على تقدير مدة القراءة الصامتة أو الإلقاء الصوتي بواقعية.',
            'بضبط سرعة القراءة والتحدث بالمتصفح، تستطيع معايرة نصوص المحاضرات والبودكاست والتقارير التقنية بدقة دون تخمين.',
          ],
        },
        {
          heading: 'مراقبة كثافة الكلمات المفتاحية لتحسين جودة المحتوى',
          paragraphs: [
            'يساعد عرض الكلمات الأكثر تكراراً المحررين على اكتشاف التكرار غير المقصود والتحقق من توازن الموضوعات داخل المقال دون حشو مصطنع للكلمات.',
            'وعند تفعيل خيار استبعاد كلمات الربط الإنجليزية الشائعة، تظهر الكلمات الموضوعية الأساسية في أعلى الجدول بوضوح.',
          ],
        },
        {
          heading: 'تنظيف المسافات واستيراد الملفات النصية المحلية',
          paragraphs: [
            'إلى جانب اللصق المباشر، يمكنك سحب وإفلات ملفات .txt أو .md حتى 5 ميجابايت ليتم قراءتها محلياً عبر واجهة FileReader دون أي اتصال بالخادم.',
            'كما يزيل زر تنظيف المسافات الفراغات المكررة والأسطر الزائدة، ويتيح التصدير نسخ الملخص أو حفظه كملف تقرير نصي.',
          ],
        },
        {
          heading: 'سرية تامة للمسودات الأكاديمية والقانونية',
          paragraphs: [
            'لا ينبغي أبداً إرسال الأبحاث الجامعية أو العقود أو الخطط التسويقية غير المنشورة إلى خوادم طرف ثالث. في AHADEX تجري كل حسابات النص في ذاكرة المتصفح المؤقتة وحدها.',
            'بمجرد مسح النص أو إغلاق التبويب لا يبقى أي أثر لبياناتك.',
          ],
        },
        {
          heading: 'إرشادات حدود الأحرف عبر المنصات المختلفة',
          paragraphs: [
            'تختلف المنصات في طريقة احتساب الطول المسموح، فبعضها يحسب الأحرف الظاهرة بالمسافات وبعضها يقيس حجم بايت UTF-8.',
          ],
          list: [
            'أوصاف الميتا لمحركات البحث: يُنصح بأن تتراوح بين 125 و160 حرفاً مع المسافات.',
            'عناوين الصفحات: يفضّل إبقاؤها بين 50 و65 حرفاً لتظهر كاملة في نتائج البحث.',
            'الملخصات والأبحاث: راجع حدود الكلمات وتوازن الفقرات قبل التسليم النهائي.',
            'الرسائل القصيرة وواجهات API: راقب عداد بايت UTF-8 عند استخدام النصوص العربية.',
          ],
        },
      ],
      howItWorksHeading: 'خطوات استخدام عداد الكلمات',
      howItWorks: [
        {
          step: 1,
          title: 'أدخل النص أو أدرج ملفاً محلياً',
          body: 'اكتب أو الصق مسودتك، أو اسحب ملف .txt أو .md حتى حجم 5 ميجابايت.',
        },
        {
          step: 2,
          title: 'عاين الإحصاءات الفورية',
          body: 'تحديث مباشر للكلمات والأحرف والجمل والفقرات ووقت القراءة والتحدث.',
        },
        {
          step: 3,
          title: 'افحص الكلمات واحفظ التقرير',
          body: 'اطلع على تكرار الكلمات ونظّف المسافات ثم انسخ الملخص أو حمّل ملف التقرير.',
        },
      ],
      useCasesHeading: 'أبرز استخدامات عداد الكلمات الاحترافي',
      useCases: [
        {
          title: 'المقالات الجامعية والأبحاث العلمية',
          body: 'تحقق من الالتزام الدقيق بعدد الكلمات المطلوب وتوازن الفقرات قبل التسليم.',
        },
        {
          title: 'تدقيق مقالات السيو والمحتوى الرقمي',
          body: 'اضبط عمق المقال ووقت القراءة وتكرار المصطلحات الرئيسية بسهولة.',
        },
        {
          title: 'نصوص الخطب والفيديو والبودكاست',
          body: 'قدّر مدة الإلقاء بدقة عبر تعديل سرعة التحدث بالكلمة في الدقيقة.',
        },
        {
          title: 'ضبط جودة الترجمة متعددة اللغات',
          body: 'قارن تمدد الأحرف وبايت UTF-8 بين العربية والإنجليزية والبنغالية.',
        },
      ],
      supportedFormatsHeading: 'المعايير التقنية والتعامل مع الملفات',
      tableHeaders: {
        format: 'الميزة',
        mime: 'المعيار / الحد',
        handling: 'آلية المعالجة',
        note: 'الفائدة',
      },
      supportedFormatsTable: [
        {
          name: 'تحليل الكلمات وعناقيد الأحرف',
          mime: 'Intl.Segmenter',
          handling: 'تجزئة Unicode متوافقة مع جميع اللغات',
          note: 'يتعامل بدقة مع التشكيل العربي والبنغالية والرموز التعبيرية.',
        },
        {
          name: 'قراءة الملفات المحلية',
          mime: '.txt / .md (حتى 5 MB)',
          handling: 'فك الترميز عبر FileReader بالمتصفح',
          note: 'يعمل محلياً بالكامل دون إرسال الملف إلى أي خادم.',
        },
        {
          name: 'معدل القراءة والإلقاء',
          mime: '50–600 كلمة/دقيقة',
          handling: 'حساب مباشر قابل للتخصيص',
          note: 'مرونة كاملة لتقدير وقت القراءة الصامتة أو الخطابة.',
        },
        {
          name: 'تصدير النتائج',
          mime: 'text/plain;charset=utf-8',
          handling: 'نسخ للحافظة أو تنزيل ملف .txt',
          note: 'يحفظ الملخص الإحصائي بوضوح لمشاركته في العمل.',
        },
      ],
      privacy: {
        heading: 'الخصوصية والأمان الكامل للنصوص',
        paragraphs: [
          'سواء كنت تراجع عقداً سرياً أو أطروحة جامعية أو مسودة مقال، يبقى كل حرف داخل ذاكرة متصفحك ولا يُسجل على أي خادم.',
          'تُفحص ملفات .txt و.md المرفقة محلياً وفق سياسة الأمان المشتركة قبل عرضها في المحرر.',
        ],
      },
      limitations: {
        heading: 'القيود ونطاق الصيغ المدعومة',
        list: [
          'يدعم الرفع المباشر ملفات النصوص العادية (.txt) وMarkdown (.md) حتى 5 ميجابايت؛ ولنصوص PDF أو Word يُرجى نسخ النص ولصقه.',
          'يعتمد عدّ الجمل على علامات الترقيم القياسية مثل النقطة وعلامة الاستفهام العربية (؟)، وقد تُجمع القوائم الخالية من الترقيم.',
          'يحسب جدول التكرار الكلمات المتطابقة حرفياً دون تجذير لغوي.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة (FAQ)',
      faq: [
        {
          question: 'هل يُرسل النص المكتوب أو الملف إلى أي خادم؟',
          answer:
            'لا، تتم كل عمليات عدّ الكلمات والأحرف وتحليل الكلمات المفتاحية داخل متصفحك بالكامل دون أي رفع للخادم.',
        },
        {
          question: 'كيف تتعامل الأداة مع التشكيل العربي والبنغالية والإيموجي؟',
          answer:
            'تستخدم واجهة Intl.Segmenter القياسية لكي لا يتسبب التشكيل أو الرموز التعبيرية المركبة في تضخيم عدد الأحرف خطأً.',
        },
        {
          question: 'ما الفرق بين الأحرف مع المسافات والأحرف بدون مسافات؟',
          answer:
            'الأحرف مع المسافات تشمل الفراغات وفواصل الأسطر، بينما يقتصر العد بدون مسافات على الحروف والأرقام وعلامات الترقيم.',
        },
        {
          question: 'كيف يُحسب وقت القراءة ووقت التحدث؟',
          answer:
            'يُقسم عدد الكلمات على سرعة القراءة المحددة (200 افتراضياً) وسرعة التحدث (130 افتراضياً) مع عرض النتيجة بالدقائق والثواني.',
        },
        {
          question: 'هل يمكنني رفع ملف نصي بدلاً من النسخ واللصق؟',
          answer:
            'نعم، اسحب أي ملف .txt أو .md حتى 5 ميجابايت إلى منطقة الإسقاط ليظهر محتواه فوراً.',
        },
        {
          question: 'ماذا يفعل خيار استبعاد كلمات التوقف الإنجليزية؟',
          answer:
            'يُخفي الكلمات الإنجليزية المساعدة الشائعة مثل the وand لتتصدر الكلمات الموضوعية المهمة جدول الكثافة.',
        },
        {
          question: 'لماذا يختلف عدد بايت UTF-8 عن عدد الأحرف العربية؟',
          answer:
            'الحروف الإنجليزية تحتاج إلى بايت واحد لكل حرف في UTF-8، بينما يتطلب الحرف العربي عادةً 2 إلى 3 بايت.',
        },
        {
          question: 'هل يمكن حفظ ملخص الإحصاءات أو مشاركته؟',
          answer: 'نعم، عبر زر نسخ الملخص أو زر تنزيل التقرير كملف نصي منسق.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات متصفح أخرى ذات صلة',
      internalLinks: [
        { label: 'محول JSON إلى CSV', path: '/json-to-csv/' },
        { label: 'المؤقت التنازلي', path: '/online-timer/' },
        { label: 'الآلة الحاسبة العلمية', path: '/scientific-calculator/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المراجع التقنية',
      references: [
        {
          label: 'MDN Web Docs – واجهة Intl.Segmenter لتجزئة النصوص',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter',
          note: 'المعيار الرسمي لتقسيم الكلمات وعناقيد الأحرف عبر اللغات.',
        },
        {
          label: 'Unicode UAX #29 – معيار تجزئة النصوص الدولي',
          url: 'https://unicode.org/reports/tr29/',
          note: 'المواصفة المعتمدة لتحديد حدود الكلمات والأحرف في مختلف الأبجديات.',
        },
      ],
    },
    schema: {
      name: 'عداد الكلمات والأحرف من AHADEX',
      description:
        'أداة مجانية في المتصفح لعدّ الكلمات والأحرف والجمل والفقرات وحساب وقت القراءة وكثافة الكلمات بدقة للعربية والإنجليزية والبنغالية.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم JavaScript وIntl.Segmenter.',
      featureList: [
        'عدّ فوري للكلمات والأحرف مع وبدون مسافات والجمل والفقرات والأسطر',
        'دقة Unicode كاملة للغة العربية والإنجليزية والبنغالية عبر Intl.Segmenter',
        'حاسبة مخصصة لوقت القراءة ووقت التحدث',
        'جدول كثافة الكلمات المفتاحية مع خيار تصفية كلمات التوقف',
        'تحميل ملفات .txt/.md محلياً وتصدير التقرير النصي',
      ],
      breadcrumbHome: 'أدوات AHADEX',
      breadcrumbTool: 'عداد الكلمات',
    },
  },
};
