/**
 * Complete English, Bengali, and Arabic localization dictionary for
 * AHADEX JSON to CSV Converter.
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

export interface JsonToCsvTranslation {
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
    readonly loadedFileLabelTemplate: string;
    readonly errorTitle: string;
    readonly invalidFileExtension: string;
    readonly emptyFileError: string;
    readonly optionsHeading: string;
    readonly flattenLabel: string;
    readonly flattenHint: string;
    readonly formulaGuardLabel: string;
    readonly formulaGuardHint: string;
    readonly bomLabel: string;
    readonly bomHint: string;
    readonly headersLabel: string;
    readonly headersHint: string;
    readonly delimiterLabel: string;
    readonly delimiters: {
      readonly comma: string;
      readonly semicolon: string;
      readonly tab: string;
    };
    readonly arrayModeLabel: string;
    readonly arrayModes: {
      readonly json: string;
      readonly join: string;
    };
    readonly convertButton: string;
    readonly convertingButton: string;
    readonly clearButton: string;
    readonly copyCsvButton: string;
    readonly copiedCsvButton: string;
    readonly downloadCsvButton: string;
    readonly progressLabel: string;
    readonly statsLabels: {
      readonly rows: string;
      readonly columns: string;
      readonly csvSize: string;
      readonly formulaCells: string;
    };
    readonly previewTabTable: string;
    readonly previewTabRaw: string;
    readonly previewTableHeading: string;
    readonly previewTruncatedNoticeTemplate: string;
    readonly rawCsvLabel: string;
    readonly outputFileName: string;
    readonly toastConvertedTemplate: string;
    readonly toastCopied: string;
    readonly errorByCode: {
      readonly EMPTY_INPUT: string;
      readonly INPUT_TOO_LARGE: string;
      readonly INVALID_JSON: string;
      readonly UNSUPPORTED_STRUCTURE: string;
      readonly EMPTY_DATA: string;
      readonly TOO_MANY_ROWS: string;
      readonly TOO_MANY_COLUMNS: string;
      readonly MAX_DEPTH_EXCEEDED: string;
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

export const JSON_TO_CSV_TRANSLATIONS: Record<AppLocale, JsonToCsvTranslation> = {
  en: {
    hero: {
      eyebrow: ['Developer & Data Utility', '100% Client-Side', 'RFC 4180 CSV'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: HERO.directAnswer,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'JSON to CSV Converter workspace',
      steps: [
        {
          number: '01',
          title: 'Paste or Upload JSON',
          detail: 'Paste raw JSON or drop a local .json file up to 10 MB.',
        },
        {
          number: '02',
          title: 'Configure Format',
          detail: 'Choose nested flattening, delimiter, BOM, and formula guard.',
        },
        {
          number: '03',
          title: 'Preview & Export CSV',
          detail: 'Inspect table columns, copy CSV output, or download .csv.',
        },
      ],
    },
    tool: {
      dropzoneHint: 'Drop a .json file here (max 10 MB) or paste JSON text below',
      inputLabel: 'JSON Input',
      inputPlaceholder: '[{"id": 1, "user": {"name": "Rafi", "city": "Dhaka"}, "active": true}]',
      loadSampleButton: 'Load Sample JSON',
      loadedFileLabelTemplate: 'Loaded file: {fileName} ({size})',
      errorTitle: 'Could not convert JSON',
      invalidFileExtension: 'Please select a valid .json file or UTF-8 JSON text file.',
      emptyFileError: 'The selected JSON file is empty.',
      optionsHeading: 'CSV Conversion Options',
      flattenLabel: 'Flatten nested JSON objects',
      flattenHint: 'Expands {"user": {"city": "Dhaka"}} into dot-notation column user.city.',
      formulaGuardLabel: 'CSV formula injection protection',
      formulaGuardHint:
        "Neutralizes string cells starting with =, +, -, @, tab, or CR using ' prefix.",
      bomLabel: 'Include UTF-8 BOM for Excel',
      bomHint: 'Helps Microsoft Excel open Bengali, Arabic, and Unicode characters cleanly.',
      headersLabel: 'Include header row',
      headersHint: 'Outputs column names on the first CSV row.',
      delimiterLabel: 'Delimiter',
      delimiters: {
        comma: 'Comma (,)',
        semicolon: 'Semicolon (;)',
        tab: 'Tab (\\t)',
      },
      arrayModeLabel: 'Array values',
      arrayModes: {
        json: 'Keep as JSON array string',
        join: 'Join scalar arrays with semicolon (;)',
      },
      convertButton: 'Convert JSON to CSV',
      convertingButton: 'Converting JSON...',
      clearButton: 'Clear All',
      copyCsvButton: 'Copy CSV Output',
      copiedCsvButton: 'Copied CSV!',
      downloadCsvButton: 'Download CSV File',
      progressLabel: 'Converting JSON records locally',
      statsLabels: {
        rows: 'Data Rows',
        columns: 'Columns',
        csvSize: 'CSV Output Size',
        formulaCells: 'Formula Cells Guarded',
      },
      previewTabTable: 'Table Preview',
      previewTabRaw: 'Raw CSV Text',
      previewTableHeading: 'Converted Table Preview',
      previewTruncatedNoticeTemplate:
        'Showing first {shown} of {total} rows in preview. Download or copy CSV to access all rows.',
      rawCsvLabel: 'Generated CSV Output',
      outputFileName: 'ahadex-converted.csv',
      toastConvertedTemplate: 'Converted {rows} rows into {columns} CSV columns.',
      toastCopied: 'CSV output copied to clipboard.',
      errorByCode: {
        EMPTY_INPUT: 'Input is empty. Paste JSON text or upload a .json file to convert.',
        INPUT_TOO_LARGE: 'JSON input exceeds the 10 MB local browser limit.',
        INVALID_JSON: 'Invalid JSON syntax. Please verify quotes, commas, and brackets.',
        UNSUPPORTED_STRUCTURE:
          'Top-level JSON must be an array of objects, an array of rows, or a JSON object.',
        EMPTY_DATA: 'JSON contains zero rows or properties to convert into CSV columns.',
        TOO_MANY_ROWS: 'JSON exceeds the 50,000-row browser limit.',
        TOO_MANY_COLUMNS: 'Detected columns exceed the 500-column browser limit.',
        MAX_DEPTH_EXCEEDED: 'JSON nesting exceeds the maximum depth of 32 levels.',
      },
      nextWorkflowLinks: [
        {
          label: 'Favicon Generator',
          path: '/favicon-generator/',
          hint: 'Generate ICO & PNG website icons for your web app',
        },
        {
          label: 'Image Metadata Remover',
          path: '/image-metadata-remover/',
          hint: 'Strip hidden EXIF and GPS tags from photos before publishing',
        },
        {
          label: 'CV Maker',
          path: '/cv-maker/',
          hint: 'Create structured multilingual PDF resumes locally',
        },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to Convert JSON to CSV in Your Browser',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Practical Use Cases',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported JSON Structures & CSV Output Formats',
      tableHeaders: {
        format: 'Input / Output Structure',
        mime: 'Media Type',
        handling: 'Processing Rule',
        note: 'Behavior Details',
      },
      supportedFormatsTable: SUPPORTED_FORMATS,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently Asked Questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Related Workflows',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Technical References',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX JSON to CSV Converter',
      description:
        'Convert nested JSON objects and arrays into RFC 4180 CSV files directly in your browser with zero server uploads.',
      browserRequirements: 'Requires a modern browser with ES2022 and File API support.',
      featureList: [
        'Paste JSON text or upload local .json files up to 10 MB',
        'Flatten nested JSON objects using dot notation',
        'Escape commas, quotes, and newlines per RFC 4180',
        'Protect CSV spreadsheets against formula injection',
        'Preserve Bengali, Arabic, and Unicode characters with optional UTF-8 BOM',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'JSON to CSV Converter',
    },
  },
  bn: {
    hero: {
      eyebrow: ['ডেভেলপার ও ডেটা ইউটিলিটি', '১০০% ক্লায়েন্ট-সাইড', 'RFC 4180 CSV'],
      h1: 'ফ্রি JSON থেকে CSV কনভার্টার',
      tagline:
        'কোনো সার্ভার আপলোড ছাড়াই সরাসরি আপনার ব্রাউজারে নেস্টেড JSON অবজেক্ট ও API অ্যারে থেকে পরিচ্ছন্ন CSV স্প্রেডশিট তৈরি করুন।',
      directAnswer:
        'AHADEX JSON থেকে CSV কনভার্টার কোনো সার্ভারে ডেটা না পাঠিয়েই আপনার ব্রাউজারের ভেতরে JSON টেক্সট বা .json ফাইল পার্স করে, নেস্টেড অবজেক্ট ফ্ল্যাট করে, অনুপস্থিত কীগুলো ফাঁকা সেলে সাজায়, কমা ও কোটেশন RFC 4180 অনুযায়ী এসকেপ করে এবং বাংলা ইউনিকোড ও ফর্মুলা নিরাপত্তাসহ CSV ফাইল এক্সপোর্ট করে।',
      trustSignals: [
        'ব্রাউজারের ভেতরেই লোকাল পার্সিং',
        'সার্ভারে কোনো ফাইল আপলোড নেই',
        'ফর্মুলা-নিরাপদ RFC 4180 CSV',
      ],
    },
    wizard: {
      workspaceAria: 'JSON থেকে CSV কনভার্টার ওয়ার্কস্পেস',
      steps: [
        {
          number: '০১',
          title: 'JSON পেস্ট বা আপলোড করুন',
          detail: 'JSON টেক্সট পেস্ট করুন অথবা সর্বোচ্চ ১০ MB-এর .json ফাইল ড্রপ করুন।',
        },
        {
          number: '০২',
          title: 'ফরম্যাট সেটিংস ঠিক করুন',
          detail: 'নেস্টেড ফ্ল্যাটেনিং, ডেলিমিটার, UTF-8 BOM ও ফর্মুলা গার্ড নির্ধারণ করুন।',
        },
        {
          number: '০৩',
          title: 'প্রিভিউ দেখে CSV ডাউনলোড করুন',
          detail: 'টেবিল কলাম যাচাই করে CSV টেক্সট কপি অথবা .csv ফাইল সেভ করুন।',
        },
      ],
    },
    tool: {
      dropzoneHint: 'এখানে .json ফাইল ড্রপ করুন (সর্বোচ্চ ১০ MB) অথবা নিচে JSON টেক্সট পেস্ট করুন',
      inputLabel: 'JSON ইনপুট',
      inputPlaceholder: '[{"id": 1, "user": {"name": "রাফি", "city": "ঢাকা"}, "active": true}]',
      loadSampleButton: 'স্যাম্পল JSON লোড করুন',
      loadedFileLabelTemplate: 'লোড করা ফাইল: {fileName} ({size})',
      errorTitle: 'JSON কনভার্ট করা যায়নি',
      invalidFileExtension: 'অনুগ্রহ করে একটি বৈধ .json ফাইল অথবা টেক্সট JSON ফাইল বাছাই করুন।',
      emptyFileError: 'নির্বাচিত JSON ফাইলটি খালি।',
      optionsHeading: 'CSV রূপান্তর সেটিংস',
      flattenLabel: 'নেস্টেড JSON অবজেক্ট ফ্ল্যাট করুন',
      flattenHint: '{"user": {"city": "ঢাকা"}}-কে user.city নামের কলামে ভেঙে সাজায়।',
      formulaGuardLabel: 'CSV ফর্মুলা ইনজেকশন সুরক্ষা',
      formulaGuardHint: "=, +, -, @, ট্যাব বা CR দিয়ে শুরু হওয়া স্ট্রিং সেলে ' যোগ করে নিরাপদ রাখে।",
      bomLabel: 'Excel-এর জন্য UTF-8 BOM যুক্ত করুন',
      bomHint: 'Microsoft Excel-এ বাংলা, আরবি ও ইউনিকোড লেখা সঠিকভাবে প্রদর্শনে সহায়তা করে।',
      headersLabel: 'হেডার রো (Header Row) যুক্ত করুন',
      headersHint: 'CSV-এর প্রথম সারিতে কলামের নাম যুক্ত করে।',
      delimiterLabel: 'ডেলিমিটার (বিভাজক)',
      delimiters: {
        comma: 'কমা (,)',
        semicolon: 'সেমিকোলন (;)',
        tab: 'ট্যাব (\\t)',
      },
      arrayModeLabel: 'অ্যারে (Array) মান',
      arrayModes: {
        json: 'JSON অ্যারে হিসেবে রাখুন',
        join: 'সেমিকোলন (;) দিয়ে যুক্ত করুন',
      },
      convertButton: 'JSON থেকে CSV-তে রূপান্তর করুন',
      convertingButton: 'কনভার্ট হচ্ছে...',
      clearButton: 'সব মুছুন',
      copyCsvButton: 'CSV আউটপুট কপি করুন',
      copiedCsvButton: 'CSV কপি হয়েছে!',
      downloadCsvButton: 'CSV ফাইল ডাউনলোড করুন',
      progressLabel: 'ব্রাউজারে JSON ডেটা লোকালি রূপান্তর হচ্ছে',
      statsLabels: {
        rows: 'ডেটা সারি',
        columns: 'কলাম সংখ্যা',
        csvSize: 'CSV ফাইলের সাইজ',
        formulaCells: 'সুরক্ষিত ফর্মুলা সেল',
      },
      previewTabTable: 'টেবিল প্রিভিউ',
      previewTabRaw: 'র CSV টেক্সট',
      previewTableHeading: 'রূপান্তরিত টেবিল প্রিভিউ',
      previewTruncatedNoticeTemplate:
        'প্রিভিউতে মোট {total}টি সারির প্রথম {shown}টি দেখানো হচ্ছে। সম্পূর্ণ ডেটা পেতে ডাউনলোড বা কপি করুন।',
      rawCsvLabel: 'তৈরি হওয়া CSV আউটপুট',
      outputFileName: 'ahadex-converted.csv',
      toastConvertedTemplate: '{rows}টি সারি সফলভাবে {columns}টি CSV কলামে রূপান্তরিত হয়েছে।',
      toastCopied: 'CSV আউটপুট ক্লিপবোর্ডে কপি করা হয়েছে।',
      errorByCode: {
        EMPTY_INPUT: 'ইনপুট খালি রয়েছে। কনভার্ট করতে JSON টেক্সট পেস্ট করুন বা .json ফাইল দিন।',
        INPUT_TOO_LARGE: 'JSON ইনপুট ১০ MB লোকাল ব্রাউজার সীমা অতিক্রম করেছে।',
        INVALID_JSON: 'ভুল JSON সিনট্যাক্স। অনুগ্রহ করে কোটেশন, কমা ও ব্র্যাকেট যাচাই করুন।',
        UNSUPPORTED_STRUCTURE:
          'টপ-লেভেল JSON অবশ্যই অবজেক্টের অ্যারে, রো-অ্যারে বা একক JSON অবজেক্ট হতে হবে।',
        EMPTY_DATA: 'CSV কলাম তৈরি করার মতো কোনো সারি বা প্রপার্টি এই JSON-এ পাওয়া যায়নি।',
        TOO_MANY_ROWS: 'JSON ডেটা সর্বোচ্চ ৫০,০০০ সারির সীমা অতিক্রম করেছে।',
        TOO_MANY_COLUMNS: 'সনাক্তকৃত কলাম সংখ্যা সর্বোচ্চ ৫০০টির সীমা অতিক্রম করেছে।',
        MAX_DEPTH_EXCEEDED: 'JSON নেস্টিং সর্বোচ্চ ৩২ স্তরের সীমা অতিক্রম করেছে।',
      },
      nextWorkflowLinks: [
        {
          label: 'ফ্যাভিকন জেনারেটর',
          path: '/favicon-generator/',
          hint: 'আপনার ওয়েবসাইটের জন্য ICO ও সব সাইজের PNG আইকন তৈরি করুন',
        },
        {
          label: 'EXIF মেটাডাটা রিমুভার',
          path: '/image-metadata-remover/',
          hint: 'ছবি প্রকাশের আগে গোপন GPS ও ক্যামেরা তথ্য মুছে ফেলুন',
        },
        {
          label: 'CV মেকার',
          path: '/cv-maker/',
          hint: 'ব্রাউজারেই বাংলা বা ইংরেজি পেশাদার PDF রিজিউম তৈরি করুন',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'কেন অনলাইন আপলোড ছাড়া ব্রাউজারেই JSON থেকে CSV কনভার্ট করবেন?',
          paragraphs: [
            'আধুনিক REST API, NoSQL ডেটাবেজ, ওয়েবহুক লগ এবং ওয়েব অ্যাপ্লিকেশনের এক্সপোর্টে ডেটা সাধারণত JSON আকারে সংরক্ষিত থাকে। প্রোগ্রামিংয়ের জন্য JSON অত্যন্ত কার্যকর হলেও হিসাব-নিকাশ, অডিট, ফিল্টারিং বা সাধারণ ব্যবহারকারীদের বিশ্লেষণের জন্য Microsoft Excel বা Google Sheets-এ CSV (Comma-Separated Values) ফরম্যাট সবচেয়ে বেশি উপযোগী।',
            'অজানা কোনো তৃতীয় পক্ষের ওয়েবসাইটে গ্রাহকের তালিকা, অর্ডার ডেটা বা ব্যক্তিগত API রেসপন্স আপলোড করলে তথ্যের গোপনীয়তা ঝুঁকির মুখে পড়ে। AHADEX JSON থেকে CSV কনভার্টার নেটিভ JavaScript JSON.parse() ব্যবহার করে পুরো কাজটি আপনার নিজের ব্রাউজার ট্যাবে সম্পন্ন করে—সার্ভারে এক বাইটও পাঠানো হয় না।',
          ],
          list: [
            'নেস্টেড অবজেক্ট স্বয়ংক্রিয়ভাবে dot-notation কলামে (যেমন user.address.city) ভেঙে পরিপাটি টেবিলে রূপান্তর করা যায়।',
            'অ্যারের বিভিন্ন অবজেক্টে ভিন্ন ভিন্ন কী থাকলেও সব ইউনিক কলাম সনাক্ত করে অনুপস্থিত মানের ঘরে ফাঁকা সেল বসিয়ে দেয়।',
            'অবিশ্বস্ত স্ট্রিং সেলের শুরুতে =, +, -, @, ট্যাব বা CR থাকলে স্বয়ংক্রিয়ভাবে অ্যাপোস্ট্রফি বসিয়ে Excel ফর্মুলা ইনজেকশন থেকে রক্ষা করে।',
            'বাংলা, আরবি এবং যেকোনো ইউনিকোড অক্ষর সম্পূর্ণ অক্ষত থাকে এবং Excel-এর জন্য UTF-8 BOM যুক্ত করার সুযোগ দেয়।',
          ],
        },
        {
          heading: 'নেস্টেড অবজেক্ট, অ্যারে এবং অনুপস্থিত প্রপার্টি কীভাবে সামলানো হয়?',
          paragraphs: [
            'বাস্তব API ডেটাসেটে সব অবজেক্টের গঠন হুবহু এক রকম হয় না। কোনো রেকর্ডে shipping.city বা coupon থাকলেও পরের রেকর্ডে না-ও থাকতে পারে। আমাদের ইঞ্জিন প্রথমে পুরো ডেটাসেট স্ক্যান করে সব ইউনিক কী-এর সুশৃঙ্খল তালিকা তৈরি করে এবং যে সারিতে কোনো প্রপার্টি নেই সেখানে নির্ভুলভাবে ফাঁকা সেল রেখে কলামের বিন্যাস ঠিক রাখে।',
            'নেস্টেড ফ্ল্যাটেনিং চালু থাকলে {"customer": {"name": "তাসনিম", "district": "সিলেট"}} রূপান্তরিত হয়ে customer.name এবং customer.district কলামে বিভক্ত হয়। আপনি চাইলে ফ্ল্যাটেনিং বন্ধ রেখে নেস্টেড অবজেক্টকে একই সেলে JSON স্ট্রিং হিসেবেও রাখতে পারেন।',
          ],
        },
        {
          heading: 'RFC 4180 এসকেপিং ও Excel-এ বাংলা ইউনিকোড সাপোর্ট',
          paragraphs: [
            'ডেটার ভেতরে কমা (,), উদ্ধৃতি চিহ্ন (") বা নতুন লাইন থাকলে সাধারণ স্প্লিটিং ভেঙে যায়। AHADEX строго RFC 4180 মানদণ্ড অনুসরণ করে: যেকোনো সেলে ডেলিমিটার, ডাবল কোট বা লাইন ব্রেক থাকলে সেলটিকে ডাবল কোটের ভেতরে মুড়িয়ে দেয় এবং ভেতরের কোটেশন চিহ্নকে দ্বিগুণ ("") করে দেয়।',
            'Windows-এর Microsoft Excel অনেক সময় সাধারণ UTF-8 CSV ফাইলে বাংলা বা আরবি অক্ষর ভেঙে দেখায়। ডিফল্টভাবে UTF-8 BOM চালু থাকায় Excel সরাসরি নির্ভুল বাংলা টেক্সট প্রদর্শন করে।',
          ],
        },
        {
          heading: 'বাস্তব উদাহরণ: বাংলা ও ইংরেজি মিশ্রিত অর্ডার JSON থেকে CSV',
          paragraphs: [
            'ধরুন একটি অর্ডার অ্যারেতে কমা এবং বাংলা মন্তব্য রয়েছে: [{"orderId":"101","customer":{"name":"রাফি","city":"ঢাকা"},"note":"বিকালে কল করুন, জরুরি"},{"orderId":"102","customer":{"name":"তাসনিম"},"total":890}]।',
            'রূপান্তরের পর orderId, customer.name, customer.city, note ও total নামে ৫টি কলাম তৈরি হবে। প্রথম সারির "বিকালে কল করুন, জরুরি" কোটেশনের ভেতরে সুরক্ষিত থাকবে, আর দ্বিতীয় সারির অনুপস্থিত note ও customer.city ঘর পরিষ্কারভাবে ফাঁকা থাকবে।',
          ],
        },
        {
          heading: 'স্প্রেডশিট ফর্মুলা ইনজেকশন (CSV Injection) নিরাপত্তা ব্যবস্থা',
          paragraphs: [
            "ইউজার-ইনপুট বা এক্সটার্নাল ওয়েবহুক থেকে আসা স্ট্রিং যদি =, +, -, @ বা ট্যাব দিয়ে শুরু হয়, তবে Excel বা Calc-এ খোলার সময় তা ক্ষতিকর ফর্মুলা বা DDE কমান্ড হিসেবে চালু হতে পারে। আমাদের ফর্মুলা গার্ড চালু থাকলে এমন প্রতিটি স্ট্রিং সেলের শুরুতে একটি নিরাপদ অ্যাপোস্ট্রফি (') যুক্ত হয়, ফলে স্প্রেডশিট সেটি সাধারণ টেক্সট হিসেবে পড়ে।",
            'অন্যদিকে JSON-এর প্রকৃত ঋণাত্মক সংখ্যা (যেমন -42 বা -12.5) সংখ্যার মতোই সংরক্ষিত থাকে এবং সারাংশ কার্ডে কতটি ঝুঁকিপূর্ণ সেল সুরক্ষিত হয়েছে তা সরাসরি দেখা যায়।',
          ],
        },
        {
          heading: 'সাধারণ JSON ত্রুটি ও সমাধান নির্দেশিকা',
          paragraphs: [
            'ভুল সিনট্যাক্সের কারণে রূপান্তর আটকে গেলে এরর বার্তায় লাইন ও কলাম নম্বর দেখানো হয়। সাধারণত অ্যারের শেষ আইটেমের পর অতিরিক্ত কমা, ডাবল কোটের বদলে সিঙ্গেল কোট বা অর্ধেক কপি হওয়া ব্র্যাকেটের কারণে এমন ত্রুটি ঘটে।',
          ],
          list: [
            'Trailing comma ত্রুটি: শেষ প্রপার্টি বা অ্যারে আইটেমের পরের অপ্রয়োজনীয় কমাটি মুছে ফেলুন।',
            'Single quote ত্রুটি: JSON কী ও স্ট্রিংয়ে সবসময় ডাবল কোটেশন (") ব্যবহার করুন।',
            'খালি [] বা {}: কমপক্ষে একটি ডেটা অবজেক্ট বা মান যোগ করে আবার কনভার্ট করুন।',
            'ইউরোপীয় Excel-এ সব এক কলামে এলে: ডেলিমিটার হিসেবে কমা-র বদলে সেমিকোলন (;) বেছে নিন।',
          ],
        },
      ],
      howItWorksHeading: 'যেভাবে ব্রাউজারে JSON থেকে CSV তৈরি করবেন',
      howItWorks: [
        {
          step: 1,
          title: 'JSON টেক্সট পেস্ট বা .json ফাইল দিন',
          body: 'ইনপুট বক্সে JSON ডেটা পেস্ট করুন, স্যাম্পল বাটনে ক্লিক করুন অথবা সর্বোচ্চ ১০ MB-এর .json ফাইল আপলোড করুন।',
        },
        {
          step: 2,
          title: 'ফ্ল্যাটেনিং ও নিরাপত্তা অপশন বাছাই করুন',
          body: 'নেস্টেড অবজেক্ট ফ্ল্যাট করা, ডেলিমিটার (কমা/সেমিকোলন/ট্যাব), UTF-8 BOM ও ফর্মুলা সুরক্ষা সেটিংস ঠিক করুন।',
        },
        {
          step: 3,
          title: 'টেবিল প্রিভিউ দেখে CSV ডাউনলোড করুন',
          body: 'রূপান্তর বাটনে ক্লিক করে টেবিল কলাম যাচাই করুন এবং CSV আউটপুট কপি বা .csv ফাইল হিসেবে ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'ব্যবহারের প্রধান ক্ষেত্রসমূহ',
      useCases: [
        {
          title: 'API রেসপন্স ও ওয়েবহুক বিশ্লেষণ',
          body: 'REST বা GraphQL JSON আউটপুট থেকে দ্রুত কলাম-ভিত্তিক স্প্রেডশিট তৈরি করে ডেটা ফিল্টার ও যাচাই করুন।',
        },
        {
          title: 'ডেটাবেজ ও অ্যানালিটিক্স রিপোর্টিং',
          body: 'MongoDB, Firebase বা PostgreSQL JSON এক্সপোর্টগুলো Excel ও Google Sheets-এর উপযোগী পরিচ্ছন্ন CSV-তে রূপান্তর করুন।',
        },
        {
          title: 'বাংলা ও বহুভাষিক ডেটাসেট এক্সপোর্ট',
          body: 'UTF-8 BOM সাপোর্টের কারণে বাংলা, ইংরেজি ও আরবি ডেটা Excel-এ কোনো অক্ষর ভাঙা ছাড়াই খোলা যায়।',
        },
        {
          title: 'সংবেদনশীল অভ্যন্তরীণ লগ ও হিসাব',
          body: 'গোপন আর্থিক বা গ্রাহকের JSON ফাইল কোনো সার্ভারে না পাঠিয়েই সম্পূর্ণ ডিভাইসের ভেতরে প্রসেস করুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত JSON গঠন ও আউটপুট ফরম্যাট',
      tableHeaders: {
        format: 'ইনপুট / আউটপুট ধরন',
        mime: 'মিডিয়া টাইপ',
        handling: 'প্রসেসিং পদ্ধতি',
        note: 'বিস্তারিত বৈশিষ্ট্য',
      },
      supportedFormatsTable: [
        {
          name: 'JSON অবজেক্ট অ্যারে',
          mime: 'application/json',
          handling: 'ইউনিক কলাম সংগ্রহ ও ডট-নোটেশন ফ্ল্যাটেনিং',
          note: 'API ও ডেটাবেজ এক্সপোর্টের আদর্শ ফরম্যাট; অনুপস্থিত মান ফাঁকা সেল হয়।',
        },
        {
          name: 'একক JSON অবজেক্ট',
          mime: 'application/json',
          handling: 'এক সারির CSV ও প্রপার্টি অনুযায়ী হেডার',
          note: 'কনফিগারেশন বা একক ইউজার প্রোফাইল অবজেক্টের জন্য কার্যকর।',
        },
        {
          name: 'ম্যাট্রিক্স বা প্রিমিটিভ অ্যারে',
          mime: 'application/json',
          handling: 'column_1..N বা value হেডার তৈরি',
          note: 'সাধারণ তালিকা বা নেস্টেড অ্যারে সারিতে রূপান্তর করে।',
        },
        {
          name: 'CSV আউটপুট (RFC 4180)',
          mime: 'text/csv;charset=utf-8',
          handling: 'কমা, সেমিকোলন বা ট্যাব বিভাজক ও CRLF',
          note: 'ঐচ্ছিক UTF-8 BOM ও কোটেশন এসকেপিং অন্তর্ভুক্ত।',
        },
      ],
      privacy: {
        heading: 'লোকাল ব্রাউজার প্রাইভেসি ও শূন্য আপলোড নীতি',
        paragraphs: [
          'JSON ফাইলে প্রায়ই গ্রাহকের ইমেইল, ফোন নম্বর, লেনদেনের পরিমাণ বা অভ্যন্তরীণ ডেটা থাকে। AHADEX JSON থেকে CSV কনভার্টার পুরো পার্সিং ও রূপান্তর প্রক্রিয়া সরাসরি আপনার ব্রাউজারের মেমোরিতে চালায়।',
          'আপনার ইনপুট JSON বা তৈরি হওয়া CSV-এর কোনো অংশ কখনোই কোনো সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না। ট্যাব বন্ধ করলেই মেমোরি থেকে সব তথ্য মুছে যায়।',
        ],
      },
      limitations: {
        heading: 'স্বচ্ছ সীমাবদ্ধতা ও রিসোর্স সুরক্ষা',
        list: [
          'ব্রাউজারের স্থিতিশীলতার জন্য সর্বোচ্চ ১০ MB ইনপুট (সর্বোচ্চ ৫০,০০০ সারি, ৫০০ কলাম এবং ৩২ নেস্টিং স্তর) অনুমোদিত।',
          'শুধুমাত্র বৈধ মানসম্মত JSON সাপোর্ট করে; NDJSON বা JavaScript কমেন্টযুক্ত JSON5 প্রথমে স্ট্যান্ডার্ড JSON করতে হবে।',
          'বড় ডেটাসেটের ক্ষেত্রে প্রিভিউ টেবিল প্রথম ১০০টি সারি দেখায়, তবে ডাউনলোড ও কপি আউটপুটে সম্পূর্ণ ডেটা থাকে।',
          '১০০ MB-এর বেশি সার্ভার ডাম্পের জন্য ব্রাউজারের বদলে লোকাল jq বা Python স্ক্রিপ্ট ব্যবহার করা উপযুক্ত।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
      faq: [
        {
          question: 'JSON কনভার্ট করার সময় কি আমার ডেটা কোনো সার্ভারে আপলোড হয়?',
          answer:
            'না। সব পার্সিং, ফ্ল্যাটেনিং এবং CSV ফাইল তৈরি সম্পূর্ণভাবে আপনার ব্রাউজারে JavaScript ব্যবহার করে সম্পন্ন হয়। সার্ভারে কোনো ডেটা পাঠানো হয় না।',
        },
        {
          question: 'নেস্টেড JSON ফ্ল্যাটেনিং কীভাবে কাজ করে?',
          answer:
            'ফ্ল্যাটেনিং চালু থাকলে নেস্টেড অবজেক্টের কীগুলো ডট (.) দিয়ে যুক্ত হয়ে আলাদা কলাম তৈরি করে, যেমন address.city। বন্ধ রাখলে নেস্টেড অবজেক্ট একই সেলে JSON টেক্সট হিসেবে থাকে।',
        },
        {
          question: 'কোনো অবজেক্টে একটি কী অনুপস্থিত থাকলে কী হয়?',
          answer:
            'ইঞ্জিন সব রেকর্ডের ইউনিক কী একত্রিত করে কলাম সাজায়। যে অবজেক্টে কোনো কী নেই, তার ঘরে পরিচ্ছন্নভাবে ফাঁকা সেল তৈরি হয়।',
        },
        {
          question: 'মানের ভেতর কমা, কোটেশন বা নতুন লাইন থাকলে কি CSV ভেঙে যাবে?',
          answer:
            'না। RFC 4180 নিয়ম অনুযায়ী কমা, ডেলিমিটার, উদ্ধৃতি চিহ্ন বা নিউলাইন থাকা যেকোনো সেল ডাবল কোটে মোড়ানো হয় এবং ভেতরের কোটেশন দ্বিগুণ ("") করা হয়।',
        },
        {
          question: 'বাংলা লেখা Excel-এ সঠিকভাবে দেখাবে তো?',
          answer:
            'হ্যাঁ। বাংলা ও ইউনিকোড অক্ষর সম্পূর্ণ অক্ষত থাকে এবং UTF-8 BOM অপশন চালু থাকলে Microsoft Excel সরাসরি সঠিক বাংলা টেক্সট দেখায়।',
        },
        {
          question: 'CSV ফর্মুলা ইনজেকশন সুরক্ষা কী কাজ করে?',
          answer:
            "অবিশ্বস্ত স্ট্রিং সেলের শুরুতে =, +, -, @, ট্যাব বা CR থাকলে Excel তা ফর্মুলা হিসেবে চালাতে পারে। এই সুরক্ষা চালু থাকলে এগুলোর আগে নিরাপদ অ্যাপোস্ট্রফি (') যুক্ত হয়।",
        },
        {
          question: 'টেক্সট পেস্ট করার বদলে কি সরাসরি .json ফাইল আপলোড করা যাবে?',
          answer:
            'হ্যাঁ। ড্রপজোনে সর্বোচ্চ ১০ MB পর্যন্ত যেকোনো .json ফাইল ড্র্যাগ-অ্যান্ড-ড্রপ বা ব্রাউজ করে লোড করতে পারবেন।',
        },
        {
          question: 'খালি [] বা {} দিলে এরর দেখায় কেন?',
          answer:
            'খালি অ্যারে বা খালি অবজেক্টে কোনো সারি বা কলাম থাকে না বলে অর্থপূর্ণ CSV তৈরি করা সম্ভব নয়। তাই কমপক্ষে একটি রেকর্ড থাকতে হয়।',
        },
        {
          question: 'আমার Excel-এ সব কলাম এক ঘরে দেখলে কী করব?',
          answer:
            'রূপান্তরের আগে ডেলিমিটার অপশন থেকে কমা (,)-এর বদলে সেমিকোলন (;) নির্বাচন করুন। অনেক আঞ্চলিক Excel সেমিকোলন ব্যবহার করে।',
        },
      ],
      relatedWorkflowsHeading: 'অন্যান্য সম্পর্কিত টুলস',
      internalLinks: [
        { label: 'ফ্যাভিকন জেনারেটর', path: '/favicon-generator/' },
        { label: 'EXIF রিমুভার', path: '/image-metadata-remover/' },
        { label: 'CV মেকার', path: '/cv-maker/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'প্রযুক্তিগত মানদণ্ড ও রেফারেন্স',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX JSON থেকে CSV কনভার্টার',
      description:
        'ব্রাউজারেই নেস্টেড JSON অবজেক্ট ও অ্যারে থেকে ফর্মুলা-নিরাপদ RFC 4180 CSV ফাইল তৈরি করার ফ্রি টুল।',
      browserRequirements: 'ES2022 এবং File API সমর্থিত আধুনিক ওয়েব ব্রাউজার প্রয়োজন।',
      featureList: [
        'সর্বোচ্চ ১০ MB .json ফাইল আপলোড ও টেক্সট পেস্ট সমর্থন',
        'নেস্টেড JSON অবজেক্ট ডট-নোটেশনে ফ্ল্যাটেনিং',
        'RFC 4180 অনুযায়ী কমা, কোটেশন ও নিউলাইন এসকেপিং',
        'CSV ফর্মুলা ইনজেকশন থেকে সুরক্ষা',
        'বাংলা ইউনিকোড ও Excel-এর জন্য UTF-8 BOM সমর্থন',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'JSON থেকে CSV',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أدوات البيانات والمطورين', 'معالجة محلية 100%', 'RFC 4180 CSV'],
      h1: 'محول JSON إلى CSV مجاناً',
      tagline:
        'حوّل كائنات ومصفوفات JSON المتداخلة إلى جداول CSV نظيفة ومتوافقة مع Excel مباشرة داخل متصفحك دون رفع أي ملفات.',
      directAnswer:
        'يقوم محول JSON إلى CSV من AHADEX بتحليل نصوص وملفات .json محلياً داخل متصفحك وتسطيح الكائنات المتداخلة ومواءمة الخصائص المفقودة وحماية الخلايا من حقن الصيغ وتصدير ملفات CSV بترميز UTF-8 متوافقة مع RFC 4180 دون إرسال أي بيانات للخادم.',
      trustSignals: [
        'تحليل محلي بالكامل في المتصفح',
        'صفر بايت مرفوع للخادم',
        'ملف CSV آمن ومتوافق مع RFC 4180',
      ],
    },
    wizard: {
      workspaceAria: 'مساحة عمل محول JSON إلى CSV',
      steps: [
        {
          number: '01',
          title: 'ألصق أو ارفع JSON',
          detail: 'ألصق نص JSON أو أسقط ملف .json محلي بحد أقصى 10 ميجابايت.',
        },
        {
          number: '02',
          title: 'اضبط خيارات التنسيق',
          detail: 'اختر تسطيح الكائنات، الفاصل، علامة UTF-8 BOM، وحماية الصيغ.',
        },
        {
          number: '03',
          title: 'عاين وصدّر جدول CSV',
          detail: 'افحص الأعمدة، انسخ نص CSV أو نزّل ملف .csv فوراً.',
        },
      ],
    },
    tool: {
      dropzoneHint: 'أسقط ملف .json هنا (بحد أقصى 10 ميجابايت) أو ألصق النص أدناه',
      inputLabel: 'إدخال JSON',
      inputPlaceholder: '[{"id": 1, "user": {"name": "أحمد", "city": "القاهرة"}, "active": true}]',
      loadSampleButton: 'تحميل مثال JSON',
      loadedFileLabelTemplate: 'الملف المحمّل: {fileName} ({size})',
      errorTitle: 'تعذر تحويل JSON',
      invalidFileExtension: 'يرجى اختيار ملف .json صالح أو ملف نصي بصيغة JSON.',
      emptyFileError: 'ملف JSON المحدد فارغ.',
      optionsHeading: 'خيارات تحويل CSV',
      flattenLabel: 'تسطيح كائنات JSON المتداخلة',
      flattenHint: 'يحوّل {"user": {"city": "Cairo"}} إلى عمود user.city بنظام النقاط.',
      formulaGuardLabel: 'الحماية من حقن صيغ CSV',
      formulaGuardHint: "يُحيّد النصوص التي تبدأ بـ = أو + أو - أو @ أو Tab بإضافة الفاصلة العليا '.",
      bomLabel: 'تضمين UTF-8 BOM لبرنامج Excel',
      bomHint: 'يساعد Microsoft Excel على عرض الأحرف العربية واليونيكود بوضوح تام.',
      headersLabel: 'تضمين صف العناوين',
      headersHint: 'يضع أسماء الأعمدة في الصف الأول من ملف CSV.',
      delimiterLabel: 'الفاصل',
      delimiters: {
        comma: 'فاصلة (,)',
        semicolon: 'فاصلة منقوطة (;)',
        tab: 'مسافة جدولية (\\t)',
      },
      arrayModeLabel: 'قيم المصفوفات',
      arrayModes: {
        json: 'إبقاء المصفوفة كنص JSON',
        join: 'دمج القيم البسيطة بفاصلة منقوطة (;)',
      },
      convertButton: 'تحويل JSON إلى CSV',
      convertingButton: 'جارٍ التحويل...',
      clearButton: 'مسح الكل',
      copyCsvButton: 'نسخ ناتج CSV',
      copiedCsvButton: 'تم نسخ CSV!',
      downloadCsvButton: 'تنزيل ملف CSV',
      progressLabel: 'جارٍ تحويل سجلات JSON محلياً',
      statsLabels: {
        rows: 'صفوف البيانات',
        columns: 'عدد الأعمدة',
        csvSize: 'حجم مخرجات CSV',
        formulaCells: 'خلايا الصيغ المحمية',
      },
      previewTabTable: 'معاينة الجدول',
      previewTabRaw: 'نص CSV الخام',
      previewTableHeading: 'معاينة الجدول المحول',
      previewTruncatedNoticeTemplate:
        'يتم عرض أول {shown} صف من أصل {total} صف في المعاينة. نزّل الملف أو انسخ الناتج للحصول على كل الصفوف.',
      rawCsvLabel: 'مخرجات CSV المولّدة',
      outputFileName: 'ahadex-converted.csv',
      toastConvertedTemplate: 'تم تحويل {rows} صفاً إلى {columns} عمود CSV بنجاح.',
      toastCopied: 'تم نسخ مخرجات CSV إلى الحافظة.',
      errorByCode: {
        EMPTY_INPUT: 'الإدخال فارغ. ألصق نص JSON أو ارفع ملف .json للتحويل.',
        INPUT_TOO_LARGE: 'يتجاوز إدخال JSON الحد المحلي المسموح به (10 ميجابايت).',
        INVALID_JSON: 'صيغة JSON غير صالحة. يرجى التحقق من علامات الاقتباس والفواصل والأقواس.',
        UNSUPPORTED_STRUCTURE:
          'يجب أن يكون جذر JSON مصفوفة كائنات أو مصفوفة صفوف أو كائن JSON واحداً.',
        EMPTY_DATA: 'لا يحتوي JSON على صفوف أو خصائص كافية لإنشاء أعمدة CSV.',
        TOO_MANY_ROWS: 'يتجاوز JSON الحد الأقصى المسموح به وهو 50,000 صف.',
        TOO_MANY_COLUMNS: 'تتجاوز الأعمدة المكتشفة الحد الأقصى وهو 500 عمود.',
        MAX_DEPTH_EXCEEDED: 'يتجاوز تداخل JSON الحد الأقصى البالغ 32 مستوى.',
      },
      nextWorkflowLinks: [
        {
          label: 'مولد أيقونات المواقع',
          path: '/favicon-generator/',
          hint: 'أنشئ ملف favicon.ico وأيقونات PNG كاملة لموقعك',
        },
        {
          label: 'إزالة بيانات EXIF',
          path: '/image-metadata-remover/',
          hint: 'احذف إحداثيات GPS ومعلومات الكاميرا من الصور قبل النشر',
        },
        {
          label: 'صانع السيرة الذاتية',
          path: '/cv-maker/',
          hint: 'أنشئ سيرة ذاتية احترافية بصيغة PDF باللغة العربية أو الإنجليزية',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا تحوّل بيانات JSON إلى CSV محلياً داخل المتصفح؟',
          paragraphs: [
            'تعتمد واجهات برمجة التطبيقات (REST و GraphQL) وقواعد بيانات NoSQL وسجلات الأنظمة على تنسيق JSON لنقل البيانات الهيكلية. ومع ذلك، يفضل محللو البيانات والمحاسبون وفرق العمل جداول CSV لفتحها بسهولة في Microsoft Excel و Google Sheets وإجراء الفرز والتصفية.',
            'رفع ملفات العملاء أو استجابات API الخاصة إلى مواقع تحويل خارجية قد يعرض بيانات حساسة لمخاطر الخصوصية. يعمل محول AHADEX بالكامل عبر محرك JavaScript محلي باستخدام دالة JSON.parse() الأصلية دون إرسال أي بايت إلى أي خادم.',
          ],
          list: [
            'تسطيح الكائنات المتداخلة تلقائياً في أعمدة بنظام النقاط مثل customer.address.city.',
            'جمع كافة المفاتيح الفريدة عبر جميع العناصر ووضع خلايا فارغة منظمة للخصائص المفقودة.',
            'حماية جداول البيانات من هجمات حقن الصيغ عبر إضافة فاصلة عليا وقائية للخلايا النصية التي تبدأ بـ = أو + أو - أو @.',
            'الحفاظ التام على النصوص العربية والبنغالية واليونيكود مع خيار تضمين UTF-8 BOM لبرنامج Excel.',
          ],
        },
        {
          heading: 'كيف يتعامل المحول مع الكائنات المتداخلة والمفاتيح المفقودة؟',
          paragraphs: [
            'في ملفات JSON الواقعية، لا تمتلك جميع العناصر نفس الحقول بالضبط. قد يحتوي السجل الأول على عنوان الشحن بينما يفتقر السجل الثاني إليه. يقوم محرك التحويل بفحص جميع الصفوف أولاً لبناء قائمة أعمدة موحدة ومرتبة، مما يضمن بقاء كل قيمة في عمودها الصحيح.',
            'عند تفعيل خيار تسطيح الكائنات المتداخلة، تتحول الحقول الفرعية تلقائياً إلى أعمدة مستقلة قابلة للفرز في الجداول، كما يمكنك اختيار إبقاء المصفوفات الفرعية كنص JSON أو دمج عناصرها البسيطة بفاصلة منقوطة.',
          ],
        },
        {
          heading: 'معالجة الفواصل والاقتباسات وفق RFC 4180 ودعم UTF-8',
          paragraphs: [
            'يتطلب معيار RFC 4180 إحاطة أي خلية تحتوي على فاصل أو علامة اقتباس أو سطر جديد بعلامتي اقتباس مزدوجتين، مع مضاعفة أي علامة اقتباس داخلية لضمان عدم انقسام الصفوف في Excel. يطبق المحول هذه القواعد بدقة على كل خلية.',
            'وبما أن بعض إصدارات Microsoft Excel تحتاج إلى علامة الترتيب (UTF-8 BOM) لعرض الأحرف العربية بشكل صحيح، تم تفعيل هذا الخيار افتراضياً لتظهر جميع النصوص العربية والرموز سليمة فور الفتح.',
          ],
        },
        {
          heading: 'مثال عملي: تحويل استجابة JSON متعددة اللغات إلى جدول CSV',
          paragraphs: [
            'لنفترض وجود مصفوفة طلبات تحتوي على نص عربي يتضمن فاصلة داخلية وكائن عميل متداخل مثل الاسم والمدينة: {"orderId":"ORD-101","customer":{"name":"سارة","city":"الرياض"},"note":"الاتصال قبل التوصيل، عاجل"}.',
            'مع تفعيل تسطيح الكائنات المتداخلة، يُنشئ المحول أعمدة orderId و customer.name و customer.city و note مع إحاطة الملاحظة التي تحتوي على فاصلة بعلامتي اقتباس وترك الحقول غير الموجودة في السجل الثاني فارغة دون إزاحة أي عمود.',
          ],
        },
        {
          heading: 'الحماية المدمجة ضد حقن صيغ CSV',
          paragraphs: [
            "عند فتح ملفات CSV في برامج الجداول، قد تُنفذ النصوص غير الموثوقة التي تبدأ برموز مثل = أو + أو - أو @ كصيغ أو أوامر DDE. تتحقق حماية الصيغ من كل خلية نصية وتسبق الرموز الخطرة بفاصلة عليا (') بحيث يعرضها الجدول كنص آمن.",
            'تبقى الأرقام السالبة الحقيقية في JSON (مثل -42 أو 3.14) أرقاماً طبيعية، بينما يتم تحييد السلاسل الخطرة مثل "=CMD()" أو "+SUM(A1:A5)" تلقائياً مع عرض عدد الخلايا المحمية في ملخص النتائج.',
          ],
        },
        {
          heading: 'استكشاف أخطاء صيغة JSON الشائعة وإصلاحها',
          paragraphs: [
            'عند ظهور خطأ في بناء الجملة، يعرض المحول رقم السطر والعمود لمساعدتك في تحديد الخلل بسرعة مثل وجود فاصلة زائدة قبل القوس الأخير أو استخدام علامات اقتباس مفردة بدلاً من المزدوجة.',
          ],
          list: [
            'خطأ الفاصلة الزائدة: احذف الفاصلة بعد آخر عنصر في الكائن أو المصفوفة.',
            'علامات الاقتباس المفردة: استبدل علامات الاقتباس المفردة بعالمات مزدوجة قياسية (").',
            'بيانات فارغة [] أو {}: أضف عنصراً واحداً على الأقل يحتوي على حقول.',
            'ظهور الأعمدة في عمود واحد بـ Excel الأوروبي: بدّل الفاصل إلى الفاصلة المنقوطة (;).',
          ],
        },
      ],
      howItWorksHeading: 'كيفية تحويل JSON إلى CSV في ثلاث خطوات',
      howItWorks: [
        {
          step: 1,
          title: 'ألصق JSON أو ارفع ملف .json',
          body: 'ألصق بيانات JSON مباشرة أو حمّل المثال الجاهز أو اختر ملف .json من جهازك حتى 10 ميجابايت.',
        },
        {
          step: 2,
          title: 'خصّص التسطيح والفاصل والحماية',
          body: 'تحكم في تسطيح الكائنات المتداخلة، واختر الفاصل المناسب، وتأكد من تفعيل UTF-8 BOM وحماية الصيغ.',
        },
        {
          step: 3,
          title: 'عاين الجدول ونزّل ملف CSV',
          body: 'اضغط على زر التحويل لمعاينة الأعمدة ثم انسخ النتيجة أو نزّل ملف .csv الجاهز للاستخدام.',
        },
      ],
      useCasesHeading: 'حالات الاستخدام الشائعة',
      useCases: [
        {
          title: 'تحليل مخرجات API والويب هوك',
          body: 'حوّل استجابات REST و GraphQL بسرعة إلى أعمدة واضحة للمراجعة والتصفية بدون كتابة سكريبتات مؤقتة.',
        },
        {
          title: 'تجهيز تقارير قواعد البيانات',
          body: 'صدّر مستندات MongoDB و Firebase إلى جداول CSV نظيفة ومتوافقة مع Excel و Google Sheets.',
        },
        {
          title: 'البيانات متعددة اللغات والترجمة',
          body: 'حافظ على سلامة النصوص العربية والبنغالية والرموز عند فتحها في جداول البيانات عبر علامة UTF-8 BOM.',
        },
        {
          title: 'معالجة السجلات الحساسة بأمان',
          body: 'عالج ملفات السجلات المالية أو الإدارية داخل ذاكرة المتصفح فقط دون إرسالها عبر الشبكة.',
        },
      ],
      supportedFormatsHeading: 'هياكل JSON المدعومة وتنسيق الإخراج',
      tableHeaders: {
        format: 'هيكل الإدخال / الإخراج',
        mime: 'نوع الوسائط',
        handling: 'طريقة المعالجة',
        note: 'ملاحظات التنفيذ',
      },
      supportedFormatsTable: [
        {
          name: 'مصفوفة كائنات JSON',
          mime: 'application/json',
          handling: 'تجميع كافة المفاتيح وتسطيح الحقول المتداخلة',
          note: 'الهيكل القياسي لقوائم API؛ تُترك القيم المفقودة فارغة.',
        },
        {
          name: 'كائن JSON مفرد',
          mime: 'application/json',
          handling: 'صف بيانات واحد مع المفاتيح كعناوين',
          note: 'مناسب لملفات الإعدادات أو ملف تعريف واحد.',
        },
        {
          name: 'مصفوفة صفوف أو قيم بسيطة',
          mime: 'application/json',
          handling: 'توليد أعمدة column_1..N أو value تلقائياً',
          note: 'يحوّل الجداول الرقمية أو قوائم النصوص إلى CSV بسهولة.',
        },
        {
          name: 'ملف CSV (RFC 4180)',
          mime: 'text/csv;charset=utf-8',
          handling: 'فاصلة أو منقوطة أو Tab مع فواصل أسطر CRLF',
          note: 'يتضمن خيار UTF-8 BOM وتغليف الاقتباسات القياسي.',
        },
      ],
      privacy: {
        heading: 'خصوصية المتصفح المحلية دون أي رفع للخادم',
        paragraphs: [
          'غالباً ما تحتوي ملفات JSON على بيانات عملاء أو رسائل أو معاملات خاصة لا ينبغي رفعها إلى خوادم غير معروفة. ينفذ محول AHADEX كافة خطوات التحليل والتسطيح وتنسيق CSV داخل ذاكرة متصفحك فقط.',
          'لا يتم إرسال أي بايت من بياناتك عبر الإنترنت أو تخزينه في أي قاعدة بيانات، ويُمسح كل شيء فور إغلاق الصفحة أو الضغط على مسح.',
        ],
      },
      limitations: {
        heading: 'القيود الواضحة وحدود الحماية',
        list: [
          'الحد الأقصى لحجم إدخال JSON هو 10 ميجابايت وبحد أقصى 50,000 صف و500 عمود و32 مستوى تداخل للحفاظ على استجابة المتصفح.',
          'يُقبل تنسيق JSON القياسي الصارم فقط؛ يجب تحويل صيغ NDJSON أو JSON5 التي تحتوي على تعليقات إلى JSON قياسي أولاً.',
          'تعرض معاينة الجدول التفاعلية أول 100 صف فقط لضمان سلاسة التصفح، بينما يحتوي الملف المنزّل والنص المنسوخ على كافة الصفوف.',
          'الملفات الضخمة التي تتجاوز 100 ميجابايت يُفضل معالجتها عبر أدوات سطر الأوامر المحلية مثل jq أو Python.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة (FAQ)',
      faq: [
        {
          question: 'هل يتم رفع بيانات JSON الخاصة بي إلى الخادم عند التحويل؟',
          answer:
            'لا إطلاقاً. تتم جميع عمليات التحليل وتسطيح الكائنات وتوليد ملف CSV محلياً داخل متصفحك باستخدام JavaScript دون أي اتصال بالخادم.',
        },
        {
          question: 'كيف يعمل تسطيح الكائنات المتداخلة؟',
          answer:
            'عند تفعيله، تُدمج المفاتيح المتداخلة بنقطة مثل address.city في أعمدة مستقلة. وعند تعطيله، تبقى الكائنات الفرعية كنص JSON داخل عمود واحد.',
        },
        {
          question: 'ماذا يحدث إذا افتقرت بعض الكائنات إلى خصائص معينة؟',
          answer:
            'يجمع المحول كافة المفاتيح الفريدة من جميع السجلات، وإذا غاب حقل في أحد الكائنات تُترك خليته فارغة دون إزاحة بقية الأعمدة.',
        },
        {
          question: 'هل يتعامل المحول مع الفواصل والاقتباسات والأسطر الجديدة داخل النصوص؟',
          answer:
            'نعم، وفق معيار RFC 4180 تُغلف أي خلية تحتوي على الفاصل أو علامات الاقتباس أو الأسطر الجديدة باقتباسات مزدوجة مع مضاعفة الاقتباس الداخلي.',
        },
        {
          question: 'هل تظهر اللغة العربية والنصوص العالمية بشكل سليم في Excel؟',
          answer:
            'نعم، تحافظ الأداة على جميع أحرف Unicode، ويضمن خيار UTF-8 BOM فتح الملفات العربية والبنغالية في Microsoft Excel بدون تشوه.',
        },
        {
          question: 'ما فائدة الحماية من حقن صيغ CSV؟',
          answer:
            'تمنع هذه الميزة برامج الجداول من تنفيذ النصوص التي تبدأ برموز = أو + أو - أو @ أو Tab كصيغ خطرة عبر إضافة علامة اقتباس مفردة وقائية في بدايتها.',
        },
        {
          question: 'هل يمكنني رفع ملف .json بدلاً من اللصق اليدوي؟',
          answer:
            'نعم، يمكنك سحب وإفلات أي ملف .json حتى 10 ميجابايت أو اختياره من جهازك ليُقرأ محلياً فوراً.',
        },
        {
          question: 'لماذا يظهر خطأ عند إدخال [] أو {}؟',
          answer:
            'المصفوفة الفارغة أو الكائن الفارغ لا يحتويان على أي أعمدة أو صفوف لتصديرها إلى CSV، لذا يجب توفير سجل واحد على الأقل.',
        },
        {
          question: 'كيف أصلح ظهور جميع الأعمدة في عمود واحد داخل Excel؟',
          answer:
            'اختر الفاصلة المنقوطة (;) بدلاً من الفاصلة العادية من قائمة الفواصل قبل التحويل، لأن بعض الإعدادات الإقليمية لـ Excel تعتمدها كفاصل افتراضي.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات مرتبطة مفيدة',
      internalLinks: [
        { label: 'مولد أيقونات المواقع', path: '/favicon-generator/' },
        { label: 'إزالة بيانات EXIF', path: '/image-metadata-remover/' },
        { label: 'صانع السيرة الذاتية', path: '/cv-maker/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المراجع والمعايير التقنية',
      references: REFERENCES,
    },
    schema: {
      name: 'محول JSON إلى CSV من AHADEX',
      description:
        'حوّل كائنات ومصفوفات JSON المتداخلة إلى جداول CSV آمنة ومتوافقة مع RFC 4180 مباشرة في متصفحك.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم ES2022 وواجهة الملفات.',
      featureList: [
        'دعم لصق نصوص JSON ورفع ملفات .json حتى 10 ميجابايت',
        'تسطيح الكائنات المتداخلة تلقائياً بنظام النقاط',
        'تغليف الفواصل والاقتباسات والأسطر الجديدة وفق RFC 4180',
        'حماية الخلايا النصية من حقن الصيغ في جداول البيانات',
        'دعم كامل للغة العربية و Unicode مع خيار UTF-8 BOM',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'تحويل JSON إلى CSV',
    },
  },
};
