/**
 * Complete English, Bengali, and Arabic localization dictionary for
 * AHADEX PDF to JPG Converter.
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

export interface PdfToJpgTranslation {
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
    readonly dropzoneLabel: string;
    readonly dropzoneHint: string;
    readonly selectedFileMeta: string;
    readonly changeFileButton: string;
    readonly loadingThumbnails: string;
    readonly pageSelectionLabel: string;
    readonly pageRangeInputLabel: string;
    readonly pageRangePlaceholder: string;
    readonly applyRangeButton: string;
    readonly selectAllButton: string;
    readonly clearSelectionButton: string;
    readonly selectOddButton: string;
    readonly selectEvenButton: string;
    readonly formatLabel: string;
    readonly formatJpg: string;
    readonly formatPng: string;
    readonly dpiLabel: string;
    readonly qualityLabel: string;
    readonly convertButton: string;
    readonly cancelButton: string;
    readonly convertingProgress: string;
    readonly pageLabel: string;
    readonly selectedSummary: string;
    readonly resultsHeading: string;
    readonly downloadPageButton: string;
    readonly downloadZipButton: string;
    readonly packingZipButton: string;
    readonly errorTitle: string;
    readonly noPagesSelectedError: string;
    readonly errorByCode: {
      readonly INVALID_PDF_HEADER: string;
      readonly ENCRYPTED_PDF: string;
      readonly CORRUPT_PDF: string;
      readonly EMPTY_PDF: string;
      readonly PAGE_LIMIT_EXCEEDED: string;
      readonly INVALID_PAGE_RANGE: string;
      readonly CANCELLED: string;
      readonly RENDER_FAILED: string;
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

export const PDF_TO_JPG_TRANSLATIONS: Record<AppLocale, PdfToJpgTranslation> = {
  en: {
    hero: {
      eyebrow: ['PDF & Image Engine', '100% Client-Side', 'Up to 300 DPI + ZIP'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: HERO.directAnswer,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'PDF to JPG Converter workspace',
      steps: [
        {
          number: '01',
          title: 'Upload PDF Locally',
          detail: 'Select or drop any PDF up to 50 MB to inspect its pages locally.',
        },
        {
          number: '02',
          title: 'Pick Pages, Format & DPI',
          detail: 'Choose thumbnails or ranges, select JPG/PNG, and pick 72–300 DPI.',
        },
        {
          number: '03',
          title: 'Convert & Save ZIP',
          detail: 'Render pages sequentially in browser memory and save one by one or as ZIP.',
        },
      ],
    },
    tool: {
      dropzoneLabel: 'Choose or drop a PDF file',
      dropzoneHint:
        'Supports multi-page PDF up to 50 MB and 100 pages. Decoded 100% inside your browser.',
      selectedFileMeta: '{pages} pages · {size}',
      changeFileButton: 'Remove / Load Another PDF',
      loadingThumbnails: 'Rendering local page thumbnails...',
      pageSelectionLabel: 'Select Pages to Convert',
      pageRangeInputLabel: 'Custom page range',
      pageRangePlaceholder: 'e.g. 1, 3-5',
      applyRangeButton: 'Apply Range',
      selectAllButton: 'All Pages',
      clearSelectionButton: 'Clear',
      selectOddButton: 'Odd',
      selectEvenButton: 'Even',
      formatLabel: 'Output Format',
      formatJpg: 'JPG (.jpg)',
      formatPng: 'PNG (.png)',
      dpiLabel: 'Resolution (DPI)',
      qualityLabel: 'JPG Quality',
      convertButton: 'Convert Selected Pages',
      cancelButton: 'Cancel Conversion',
      convertingProgress: 'Rendering page {current} of {total}...',
      pageLabel: 'Page {page}',
      selectedSummary: '{selected} of {total} pages selected',
      resultsHeading: 'Converted Page Images',
      downloadPageButton: 'Download',
      downloadZipButton: 'Download All as ZIP',
      packingZipButton: 'Building ZIP Archive...',
      errorTitle: 'PDF Conversion Notice',
      noPagesSelectedError: 'Select at least one page before starting conversion.',
      errorByCode: {
        INVALID_PDF_HEADER: 'This file is missing a valid %PDF- header signature.',
        ENCRYPTED_PDF:
          'Password-protected PDFs cannot be converted automatically without unlocking.',
        CORRUPT_PDF: 'Could not read the PDF structure. The file may be damaged or incomplete.',
        EMPTY_PDF: 'This PDF file has zero renderable pages.',
        PAGE_LIMIT_EXCEEDED:
          'This PDF exceeds the 100-page browser memory limit. Split it into smaller parts first.',
        INVALID_PAGE_RANGE:
          'Enter a valid page range such as "1, 3-5" within the document page count.',
        CANCELLED: 'Conversion cancelled. Already rendered pages were cleared.',
        RENDER_FAILED: 'Unable to render one or more pages in browser canvas memory.',
      },
      nextWorkflowLinks: [
        {
          label: 'Compress Exported Images',
          path: '/image-compressor/',
          hint: 'Further reduce 300 DPI JPG file sizes for web forms.',
        },
        {
          label: 'Redact / Blur Sensitive Areas',
          path: '/blur-photo/',
          hint: 'Blur signatures, addresses, or ID numbers on exported pages.',
        },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to Convert PDF to JPG in 3 Simple Steps',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common Document & Design Use Cases',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported Input, Raster Output & Packaging',
      tableHeaders: {
        format: 'Type',
        mime: 'Format / MIME',
        handling: 'Browser Engine',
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
      name: 'AHADEX PDF to JPG Converter',
      description:
        'Free client-side PDF to JPG and PNG converter with live page thumbnail selection, 72 to 300 DPI rendering, quality control, and batch ZIP export.',
      browserRequirements: 'Requires a modern browser with HTML5 Canvas and JavaScript enabled.',
      featureList: [
        'Local PDF.js document parsing with self-hosted worker and %PDF- signature validation',
        'Live per-page thumbnail grid with All, Odd, Even, and custom page range selection',
        'Configurable 72, 150, 200, and 300 DPI output in JPG or lossless PNG',
        'Opaque white paper canvas backdrop preventing black transparent backgrounds in JPG',
        'Batch ZIP download powered by zero-dependency CRC-32 store packaging',
      ],
      breadcrumbHome: 'AHADEX Tools',
      breadcrumbTool: 'PDF to JPG',
    },
  },
  bn: {
    hero: {
      eyebrow: ['PDF ও ইমেজ ইঞ্জিন', '১০০% ব্রাউজার-ভিত্তিক', '৩০০ DPI + ZIP ডাউনলোড'],
      h1: 'ফ্রি PDF থেকে JPG কনভার্টার',
      tagline:
        'সার্ভারে আপলোড না করেই ব্রাউজারে PDF ফাইলকে ঝকঝকে JPG বা PNG ছবিতে রূপান্তর করুন—লাইভ থাম্বনেইল, DPI নিয়ন্ত্রণ ও ZIP ডাউনলোডসহ।',
      directAnswer:
        'সরাসরি ব্রাউজারে স্থানীয় PDF.js রেন্ডারিং ব্যবহার করে PDF পেজগুলো উচ্চমানের JPG বা PNG ছবিতে রূপান্তর করুন। প্রতিটি পেজের থাম্বনেইল দেখে বাছাই করুন, ৭২–৩০০ DPI ঠিক করুন এবং একসাথে ZIP আকারে ডাউনলোড করুন।',
      trustSignals: ['কোনো সার্ভার আপলোড নেই', 'লাইভ থাম্বনেইল পেজ বাছাই', '৭২–৩০০ DPI ও ZIP সুবিধা'],
    },
    wizard: {
      workspaceAria: 'PDF থেকে JPG কনভার্টার ওয়ার্কস্পেস',
      steps: [
        {
          number: '০১',
          title: 'PDF ফাইল দিন',
          detail: 'সর্বোচ্চ ৫০ MB পর্যন্ত PDF নির্বাচন করুন; ফাইল কেবল আপনার ডিভাইসেই খোলে।',
        },
        {
          number: '০২',
          title: 'পেজ, ফরম্যাট ও DPI ঠিক করুন',
          detail: 'সব বা নির্দিষ্ট পেজ বাছাই করে JPG/PNG এবং ৭২–৩০০ DPI নির্বাচন করুন।',
        },
        {
          number: '০৩',
          title: 'কনভার্ট ও ZIP ডাউনলোড',
          detail: 'ধারাবাহিকভাবে পেজ রেন্ডার করে আলাদাভাবে বা একসাথে ZIP ফাইল নামান।',
        },
      ],
    },
    tool: {
      dropzoneLabel: 'PDF ফাইল বেছে নিন বা এখানে ছেড়ে দিন',
      dropzoneHint:
        'সর্বোচ্চ ৫০ MB ও ১০০ পৃষ্ঠা পর্যন্ত বহুপৃষ্ঠার PDF সমর্থিত। সম্পূর্ণ কাজ আপনার ব্রাউজারেই হবে।',
      selectedFileMeta: '{pages}টি পেজ · {size}',
      changeFileButton: 'অন্য PDF দিন / সরান',
      loadingThumbnails: 'পেজের থাম্বনেইল প্রিভিউ তৈরি হচ্ছে...',
      pageSelectionLabel: 'কনভার্ট করার পেজ বাছাই করুন',
      pageRangeInputLabel: 'কাস্টম পেজ রেঞ্জ',
      pageRangePlaceholder: 'যেমন: 1, 3-5',
      applyRangeButton: 'প্রয়োগ করুন',
      selectAllButton: 'সব পেজ',
      clearSelectionButton: 'বাতিল',
      selectOddButton: 'বিজোড়',
      selectEvenButton: 'জোড়',
      formatLabel: 'আউটপুট ফরম্যাট',
      formatJpg: 'JPG (.jpg)',
      formatPng: 'PNG (.png)',
      dpiLabel: 'রেজোলিউশন (DPI)',
      qualityLabel: 'JPG মান (Quality)',
      convertButton: 'নির্বাচিত পেজ কনভার্ট করুন',
      cancelButton: 'কনভার্শন বাতিল করুন',
      convertingProgress: 'মোট {total}টি পেজের মধ্যে {current} নম্বর রেন্ডার হচ্ছে...',
      pageLabel: 'পেজ {page}',
      selectedSummary: 'মোট {total}টির মধ্যে {selected}টি পেজ নির্বাচিত',
      resultsHeading: 'রূপান্তরিত পেজ ছবি',
      downloadPageButton: 'ডাউনলোড',
      downloadZipButton: 'সব ছবি ZIP হিসেবে নামান',
      packingZipButton: 'ZIP আর্কাইভ তৈরি হচ্ছে...',
      errorTitle: 'PDF কনভার্শন বার্তা',
      noPagesSelectedError: 'কনভার্ট শুরু করার আগে অন্তত একটি পেজ নির্বাচন করুন।',
      errorByCode: {
        INVALID_PDF_HEADER: 'ফাইলটিতে বৈধ %PDF- হেডার পাওয়া যায়নি। সঠিক PDF ফাইল দিন।',
        ENCRYPTED_PDF: 'পাসওয়ার্ড সুরক্ষিত PDF আনলক না করে সরাসরি ছবিতে রূপান্তর করা যায় না।',
        CORRUPT_PDF: 'PDF ফাইলের গঠন পড়া যায়নি; ফাইলটি অসম্পূর্ণ বা ক্ষতিগ্রস্ত হতে পারে।',
        EMPTY_PDF: 'এই PDF ফাইলে কোনো রেন্ডারযোগ্য পেজ নেই।',
        PAGE_LIMIT_EXCEEDED:
          'ব্রাউজার মেমোরি নিরাপত্তার জন্য সর্বোচ্চ ১০০ পৃষ্ঠা সমর্থিত। আগে Split PDF দিয়ে ফাইলটি ভাগ করে নিন।',
        INVALID_PAGE_RANGE: 'ডকুমেন্টের মোট পেজের মধ্যে সঠিক রেঞ্জ লিখুন (যেমন "1, 3-5")।',
        CANCELLED: 'কনভার্শন বাতিল করা হয়েছে।',
        RENDER_FAILED: 'ব্রাউজার ক্যানভাসে পেজটি রেন্ডার করা সম্ভব হয়নি।',
      },
      nextWorkflowLinks: [
        {
          label: 'রপ্তানি করা ছবি কমপ্রেস করুন',
          path: '/image-compressor/',
          hint: 'অনলাইন ফর্মের জন্য ৩০০ DPI JPG ফাইলের সাইজ আরও কমান।',
        },
        {
          label: 'গোপন তথ্য ব্লার করুন',
          path: '/blur-photo/',
          hint: 'স্বাক্ষর, ঠিকানা বা পরিচয়পত্রের নম্বর নিরাপদে ঢেকে দিন।',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'কেন ব্রাউজারের ভেতরেই PDF থেকে JPG কনভার্ট করবেন?',
          paragraphs: [
            'সার্টিফিকেট, জাতীয় পরিচয়পত্র, ব্যাংক স্টেটমেন্ট বা অফিসের গোপন নথি থেকে ছবি বের করার জন্য অজানা ক্লাউড সার্ভারে ফাইল আপলোড করা ঝুঁকিপূর্ণ হতে পারে। এতে ব্যক্তিগত তথ্য সংরক্ষণ ও দীর্ঘ অপেক্ষার সমস্যাও থাকে।',
            'AHADEX PDF থেকে JPG কনভার্টার আপনার নিজের ব্রাউজারের ভেতরেই সেলফ-হোস্টেড PDF.js ওয়ার্কারের মাধ্যমে কাজ করে। থাম্বনেইল প্রিভিউ থেকে শুরু করে JPG ডাউনলোড পর্যন্ত এক বাইট ডেটাও বাইরে পাঠানো হয় না।',
          ],
          list: [
            '৭২ DPI (দ্রুত ওয়েব ব্যবহার), ১৫০ DPI (স্ট্যান্ডার্ড), ২০০ DPI ও ৩০০ DPI (প্রিন্ট মান) থেকে পছন্দমতো বেছে নিন।',
            'রূপান্তরের আগেই প্রতিটি পেজের থাম্বনেইল দেখে নিন এবং সব, জোড়, বিজোড় বা 1, 3-5 আকারে কাস্টম পেজ বাছাই করুন।',
            'কোয়ালিটি স্লাইডারসহ (৬০–৯৫%) কম্প্যাক্ট JPG অথবা লেখা ও গ্রাফের নিখুঁত স্পষ্টতার জন্য PNG আউটপুট পান।',
            'এক ক্লিকে প্রতিটি পেজ আলাদা বা সব ছবি একসাথে ZIP আকারে ডাউনলোড করুন।',
          ],
        },
        {
          heading: 'সঠিক DPI এবং JPG বনাম PNG ফরম্যাট নির্বাচন',
          paragraphs: [
            'চ্যাট শেয়ারিং বা হালকা ইমেইল অ্যাটাচমেন্টের জন্য ৭২ থেকে ১৫০ DPI যথেষ্ট এবং ফাইলের আকার ছোট থাকে।',
            'অন্যদিকে চাকরির আবেদনপত্র, প্রজেক্ট স্লাইড, সার্টিফিকেট বা সূক্ষ্ম নকশার জন্য ২০০–৩০০ DPI ব্যবহার করলে ছোট ফন্টও ঝকঝকে থাকে। সূক্ষ্ম কালো লেখার চারপাশে কম্প্রেশন ঝাপসা ভাব এড়াতে PNG বেছে নিতে পারেন।',
          ],
        },
        {
          heading: 'সাদা পেপার ব্যাকড্রপ ও মেমোরি সেফটি',
          paragraphs: [
            'অনেক PDF ফাইলের পৃষ্ঠা স্বচ্ছ ব্যাকগ্রাউন্ডে তৈরি হয়। সাধারণ কনভার্টার তা JPG বানাতে গেলে আলফা চ্যানেল না থাকায় পুরো পৃষ্ঠা কালো করে ফেলে।',
            'আমাদের রেন্ডারার রেন্ডারিংয়ের আগেই সাদা কাগজের স্তর বসিয়ে দেয়, অতিরিক্ত বড় ব্লুপ্রিন্ট পেজ নিরাপদ পিক্সেল সীমায় রাখে এবং প্রতিটি পেজের পর ক্যানভাস মেমোরি মুক্ত করে।',
          ],
        },
        {
          heading: 'নির্দিষ্ট পেজ রেঞ্জ এবং দ্রুত ZIP ডাউনলোড',
          paragraphs: [
            'বড় রিপোর্টের পুরোটা ছবি না করে নির্দিষ্ট পেজ কার্ডে ক্লিক করুন অথবা রেঞ্জ বক্সে 2-4, 7 লিখে প্রয়োজনীয় পৃষ্ঠা আলাদা করে নিন।',
            'কনভার্ট শেষ হলে এক ক্লিকেই CRC-32 স্টোর-মোড ZIP আর্কাইভে সবগুলো ছবি ডাউনলোড করতে পারবেন।',
          ],
        },
        {
          heading: 'এনক্রিপ্টেড ও ত্রুটিপূর্ণ ফাইলের স্পষ্ট শনাক্তকরণ',
          paragraphs: [
            'ফাইল যোগ করার সাথে সাথেই %PDF- বাইনারি সিগনেচার যাচাই করা হয় যাতে ভুল ফরম্যাটের ফাইল শুরুতেই ধরা পড়ে।',
            'পাসওয়ার্ড দেওয়া লক PDF-এর ক্ষেত্রে ফাঁকা ছবি দেখানোর বদলে পরিষ্কার সতর্কবার্তা প্রদর্শিত হয়।',
          ],
        },
        {
          heading: 'ছবি পাওয়ার পর পরবর্তী দরকারি ধাপ',
          paragraphs: [
            'PDF পৃষ্ঠাগুলো ছবিতে পাওয়ার পর আপনি আরও কয়েকটি গুরুত্বপূর্ণ কাজ সহজে সম্পন্ন করতে পারবেন।',
          ],
          list: [
            'শেয়ার করার আগে সংবেদনশীল অংশ ব্লার ফটো টুল দিয়ে ঢেকে দিন।',
            'অনলাইন ফর্মের সীমা মেলাতে ইমেজ কমপ্রেসর দিয়ে ফাইল সাইজ ছোট করুন।',
            'ইমেজ মেটাডেটা রিমুভার দিয়ে অতিরিক্ত ট্যাগ পরিষ্কার করুন।',
          ],
        },
      ],
      howItWorksHeading: '৩টি ধাপে PDF থেকে JPG তৈরি করুন',
      howItWorks: [
        {
          step: 1,
          title: 'PDF ফাইল নির্বাচন করুন',
          body: 'সর্বোচ্চ ৫০ MB পর্যন্ত PDF ড্রপ করুন; আপনার ব্রাউজারেই পেজ প্রিভিউ লোড হবে।',
        },
        {
          step: 2,
          title: 'পেজ, ফরম্যাট ও DPI বাছাই করুন',
          body: 'প্রয়োজনীয় পেজ নির্বাচন করে JPG বা PNG এবং ৭২–৩০০ DPI মান ঠিক করুন।',
        },
        {
          step: 3,
          title: 'কনভার্ট ও ডাউনলোড করুন',
          body: 'কনভার্ট বোতামে চাপুন এবং লাইভ অগ্রগতি শেষে একক ছবি বা ZIP ফাইল সেভ করুন।',
        },
      ],
      useCasesHeading: 'জনপ্রিয় ব্যবহারক্ষেত্রসমূহ',
      useCases: [
        {
          title: 'ভর্তি ও চাকরির আবেদন ফর্ম',
          body: 'একাডেমিক সনদ ও কাগজপত্র দ্রুত পোর্টালের উপযোগী JPG ফরম্যাটে আনুন।',
        },
        {
          title: 'প্রেজেন্টেশন স্লাইড শেয়ারিং',
          body: 'PDF ডেক থেকে উচ্চমানের স্লাইড ইমেজ তৈরি করে ব্লগ বা সোশ্যাল মিডিয়ায় দিন।',
        },
        {
          title: 'ইনভয়েস ও চুক্তির স্ন্যাপশট',
          body: 'ব্যক্তিগত ও আর্থিক নথি বাইরে না পাঠিয়েই প্রয়োজনীয় পাতার ছবি বের করুন।',
        },
        {
          title: 'নির্বাচিত পৃষ্ঠার প্রুফরিডিং',
          body: 'শুধু জোড়, বিজোড় বা কাস্টম রেঞ্জের পাতাগুলো রিভিউয়ের জন্য রপ্তানি করুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত ইনপুট, আউটপুট ও ZIP প্যাকেজিং',
      tableHeaders: {
        format: 'ধরন',
        mime: 'ফরম্যাট / MIME',
        handling: 'ব্রাউজার প্রসেসিং',
        note: 'সুবিধা',
      },
      supportedFormatsTable: [
        {
          name: 'PDF ইনপুট',
          mime: 'application/pdf (.pdf)',
          handling: 'স্থানীয় PDF.js ও %PDF- হেডার যাচাই',
          note: '৫০ MB পর্যন্ত বহুপৃষ্ঠার নথি ব্রাউজারেই খোলে।',
        },
        {
          name: 'JPG আউটপুট',
          mime: 'image/jpeg (.jpg)',
          handling: 'সাদা পেপার ব্যাকড্রপ ও ৬০–৯৫% কোয়ালিটি',
          note: 'ছোট সাইজ ও সর্বত্র গ্রহণযোগ্য ইমেজ ফরম্যাট।',
        },
        {
          name: 'PNG আউটপুট',
          mime: 'image/png (.png)',
          handling: 'লসলেস রাস্টার রেন্ডারিং',
          note: 'সূক্ষ্ম লেখা ও ডায়াগ্রামের সর্বোচ্চ স্পষ্টতা।',
        },
        {
          name: 'ZIP আর্কাইভ',
          mime: 'application/zip (.zip)',
          handling: 'নির্ভরশীলতাহীন CRC-32 ZIP প্যাকেজিং',
          note: 'এক ক্লিকে সব রূপান্তরিত পাতা একসাথে নামান।',
        },
      ],
      privacy: {
        heading: 'সম্পূর্ণ লোকাল প্রাইভেসি – কোনো ফাইল আপলোড হয় না',
        paragraphs: [
          'আপনার PDF ফাইল এবং তৈরি হওয়া প্রতিটি ছবি কেবল চলমান ব্রাউজার ট্যাবেই প্রক্রিয়াজাত হয়। কোনো সার্ভার স্টোরেজ বা ট্র্যাকিং ব্যবহার করা হয় না।',
          'ফাইল সরিয়ে নিলে বা ট্যাব বন্ধ করলে অস্থায়ী সব অবজেক্ট URL ও ক্যানভাস মেমোরি সঙ্গে সঙ্গে মুক্ত হয়ে যায়।',
        ],
      },
      limitations: {
        heading: 'প্রযুক্তিগত সীমাবদ্ধতা',
        list: [
          'ব্রাউজার মেমোরি স্থিতিশীল রাখতে একক PDF ফাইলের সর্বোচ্চ আকার ৫০ MB নির্ধারিত।',
          'অস্বাভাবিক বড় পৃষ্ঠা ৩০০ DPI-তে রেন্ডার করার সময় ক্র্যাশ এড়াতে নিরাপদ ৮১৯২ পিক্সেল সীমায় স্কেল করা হয়।',
          'পাসওয়ার্ড সুরক্ষিত PDF আগে আনলক না করলে কনভার্ট করা যাবে না।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
      faq: [
        {
          question: 'PDF থেকে JPG বানাতে কি ফাইল সার্ভারে আপলোড হয়?',
          answer:
            'না। সেলফ-হোস্টেড PDF.js ওয়ার্কার দিয়ে সম্পূর্ণ রূপান্তর কাজটি কেবল আপনার ব্রাউজারের ভেতরেই চলে।',
        },
        {
          question: 'স্পষ্ট লেখার জন্য কোন DPI নির্বাচন করা ভালো?',
          answer:
            'সাধারণ ওয়েব ফর্মের জন্য ১৫০ DPI এবং প্রিন্ট বা ছোট লেখার নিখুঁত মানের জন্য ২০০ থেকে ৩০০ DPI সবচেয়ে উপযোগী।',
        },
        {
          question: 'পুরো PDF-এর বদলে কি শুধু নির্দিষ্ট কিছু পেজ কনভার্ট করা যাবে?',
          answer:
            'হ্যাঁ। থাম্বনেইল কার্ডে টিক দিয়ে অথবা 1, 3-5 ধরনের কাস্টম রেঞ্জ লিখে পছন্দমতো পেজ বাছাই করতে পারবেন।',
        },
        {
          question: 'JPG-এর পাশাপাশি কি PNG ফরম্যাটে সেভ করা সম্ভব?',
          answer: 'হ্যাঁ। আউটপুট ফরম্যাট থেকে PNG নির্বাচন করলে লসলেস মানের ছবি ডাউনলোড করা যাবে।',
        },
        {
          question: 'কনভার্ট করা ছবিতে ব্যাকগ্রাউন্ড সাদা রাখা হয় কেন?',
          answer:
            'স্বচ্ছ PDF পেজ JPG করলে ব্যাকগ্রাউন্ড কালো হয়ে যাওয়ার ঝুঁকি থাকে; তাই রেন্ডারিংয়ের আগেই সাদা কাগজের স্তর দেওয়া হয়।',
        },
        {
          question: 'সবগুলো পেজ কি একবারে ডাউনলোড করা যায়?',
          answer:
            'হ্যাঁ, রূপান্তর সম্পন্ন হলে "সব ছবি ZIP হিসেবে নামান" বোতামে ক্লিক করলেই সব ছবি একটি ZIP ফাইলে চলে আসবে।',
        },
        {
          question: 'বড় ফাইল কনভার্ট চলাকালীন মাঝপথে থামানো যাবে কি?',
          answer: 'হ্যাঁ। কনভার্শন বাতিল বোতামে ক্লিক করলেই চলমান প্রসেস নিরাপদে বন্ধ হয়ে যাবে।',
        },
        {
          question: 'পাসওয়ার্ড লক করা PDF দিলে কী দেখাবে?',
          answer: 'সিস্টেম তাৎক্ষণিকভাবে এনক্রিপশন শনাক্ত করে স্পষ্ট সতর্কবার্তা প্রদর্শন করবে।',
        },
      ],
      relatedWorkflowsHeading: 'সম্পর্কিত অন্যান্য PDF ও ইমেজ টুল',
      internalLinks: [
        { label: 'PDF স্প্লিট', path: '/split-pdf/' },
        { label: 'PDF মার্জ', path: '/merge-pdf/' },
        { label: 'ইমেজ থেকে PDF', path: '/image-to-pdf/' },
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/' },
        { label: 'ছবি ব্লার', path: '/blur-photo/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'টেকনিক্যাল রেফারেন্স',
      references: [
        {
          label: 'Mozilla PDF.js ডকুমেন্টেশন',
          url: 'https://mozilla.github.io/pdf.js/',
          note: 'HTML5 ক্যানভাস ভিত্তিক ক্লায়েন্ট-সাইড PDF রেন্ডারিং স্ট্যান্ডার্ড।',
        },
        {
          label: 'MDN Web Docs – HTMLCanvasElement.toBlob()',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob',
          note: 'ব্রাউজারে ক্যানভাস থেকে JPG ও PNG ব্লব তৈরির প্রামাণ্য API।',
        },
      ],
    },
    schema: {
      name: 'AHADEX PDF থেকে JPG কনভার্টার',
      description:
        'লাইভ থাম্বনেইল প্রিভিউ, ৭২–৩০০ DPI নির্বাচন, JPG/PNG রূপান্তর এবং ZIP ডাউনলোড সুবিধাসহ ব্রাউজার-ভিত্তিক ফ্রি PDF থেকে ইমেজ কনভার্টার।',
      browserRequirements: 'HTML5 Canvas ও JavaScript সমর্থিত আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'সেলফ-হোস্টেড PDF.js ওয়ার্কার ও %PDF- সিগনেচার যাচাইসহ স্থানীয় পার্সিং',
        'প্রতিটি পেজের থাম্বনেইল প্রিভিউ ও কাস্টম রেঞ্জ নির্বাচন',
        '৭২, ১৫০, ২০০ ও ৩০০ DPI মানের JPG ও PNG রেন্ডারিং',
        'স্বচ্ছ PDF পেজে পরিষ্কার সাদা কাগজের ব্যাকড্রপ যুক্তকরণ',
        'জিরো-ডিপেন্ডেন্সি CRC-32 ZIP আর্কাইভ ডাউনলোড',
      ],
      breadcrumbHome: 'AHADEX টুলস',
      breadcrumbTool: 'PDF থেকে JPG',
    },
  },
  ar: {
    hero: {
      eyebrow: ['محرك PDF والصور', '100% داخل المتصفح', 'حتى 300 DPI + ZIP'],
      h1: 'محول PDF إلى JPG مجاني',
      tagline:
        'حوّل صفحات PDF إلى صور JPG أو PNG واضحة مباشرة في متصفحك مع معاينة مصغّرات الصفحات والتحكم بالدقة وتنزيل ملف ZIP.',
      directAnswer:
        'استخرج صفحات ملفات PDF كصور JPG أو PNG عالية الدقة محلياً عبر محرك PDF.js داخل متصفحك. استعرض الصور المصغّرة واختر الصفحات ودقة 72 إلى 300 DPI وحمّلها منفردة أو ضمن ملف ZIP دون رفع الملفات.',
      trustSignals: ['دون أي رفع للخادم', 'معاينة واختيار الصفحات', 'دقة 72–300 DPI وتصدير ZIP'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل محول PDF إلى JPG',
      steps: [
        {
          number: '01',
          title: 'أضف ملف PDF محلياً',
          detail: 'اختر أو أسقط أي ملف PDF حتى 50 ميجابايت ليُقرأ داخل متصفحك فقط.',
        },
        {
          number: '02',
          title: 'حدّد الصفحات والصيغة والدقة',
          detail: 'اختر الصفحات عبر المصغّرات أو النطاق الرقمي ثم حدّد JPG أو PNG ودقة DPI.',
        },
        {
          number: '03',
          title: 'حوّل وحمّل كصور أو ZIP',
          detail: 'يتم التصيير بالتسلسل مع شريط تقدم وإلغاء فوري وتنزيل فردي أو مجمع.',
        },
      ],
    },
    tool: {
      dropzoneLabel: 'اختر ملف PDF أو أسقطه هنا',
      dropzoneHint: 'يدعم ملفات PDF حتى 50 ميجابايت و100 صفحة وتُعالج كلياً داخل متصفحك.',
      selectedFileMeta: '{pages} صفحة · {size}',
      changeFileButton: 'إزالة / اختيار ملف PDF آخر',
      loadingThumbnails: 'جارٍ إنشاء معاينات الصفحات محلياً...',
      pageSelectionLabel: 'اختر الصفحات للتحويل',
      pageRangeInputLabel: 'نطاق صفحات مخصص',
      pageRangePlaceholder: 'مثال: 1, 3-5',
      applyRangeButton: 'تطبيق النطاق',
      selectAllButton: 'كل الصفحات',
      clearSelectionButton: 'مسح التحديد',
      selectOddButton: 'الفردية',
      selectEvenButton: 'الزوجية',
      formatLabel: 'صيغة الإخراج',
      formatJpg: 'JPG (.jpg)',
      formatPng: 'PNG (.png)',
      dpiLabel: 'الدقة (DPI)',
      qualityLabel: 'جودة JPG',
      convertButton: 'تحويل الصفحات المحددة',
      cancelButton: 'إلغاء التحويل',
      convertingProgress: 'جارٍ تصيير الصفحة {current} من {total}...',
      pageLabel: 'صفحة {page}',
      selectedSummary: 'تم تحديد {selected} من أصل {total} صفحة',
      resultsHeading: 'صور الصفحات المحوّلة',
      downloadPageButton: 'تنزيل',
      downloadZipButton: 'تنزيل الكل كملف ZIP',
      packingZipButton: 'جارٍ إنشاء أرشيف ZIP...',
      errorTitle: 'تنبيه تحويل PDF',
      noPagesSelectedError: 'حدّد صفحة واحدة على الأقل قبل بدء التحويل.',
      errorByCode: {
        INVALID_PDF_HEADER: 'يفتقد هذا الملف إلى ترويسة %PDF- الصالحة.',
        ENCRYPTED_PDF: 'لا يمكن تحويل ملفات PDF المحمية بكلمة مرور دون فتح قفلها أولاً.',
        CORRUPT_PDF: 'تعذّر قراءة بنية ملف PDF؛ قد يكون تالفاً أو غير مكتمل.',
        EMPTY_PDF: 'لا يحتوي ملف PDF هذا على صفحات قابلة للعرض.',
        PAGE_LIMIT_EXCEEDED:
          'يتجاوز هذا الملف حد 100 صفحة لحماية ذاكرة المتصفح. قسّم الملف أولاً عبر أداة تقسيم PDF.',
        INVALID_PAGE_RANGE: 'أدخل نطاقاً صحيحاً مثل "1, 3-5" ضمن عدد صفحات المستند.',
        CANCELLED: 'تم إلغاء التحويل وتنظيف المؤقتات.',
        RENDER_FAILED: 'تعذّر تصيير إحدى الصفحات داخل ذاكرة المتصفح.',
      },
      nextWorkflowLinks: [
        {
          label: 'ضغط الصور المستخرجة',
          path: '/image-compressor/',
          hint: 'قلّل حجم صور 300 DPI لتناسب نماذج الرفع الإلكترونية.',
        },
        {
          label: 'تمويه البيانات الحساسة',
          path: '/blur-photo/',
          hint: 'غطِّ التواقيع أو العناوين أو الأرقام الخاصة قبل المشاركة.',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا تحوّل ملفات PDF إلى صور JPG محلياً في متصفحك؟',
          paragraphs: [
            'تتضمن ملفات PDF غالباً عقوداً وشهادات دراسية وفواتير ووثائق رسمية لا ينبغي رفعها إلى خوادم خارجية لمجرد حفظ صفحة كصورة. المنصات السحابية تفرض قيوداً وتحتفظ أحياناً بنسخ مؤقتة على خوادم بعيدة.',
            'يعمل محول PDF إلى JPG في AHADEX عبر محرك PDF.js المستضاف محلياً داخل ذاكرة جهازك. من لحظة عرض المصغّرات حتى تنزيل الصور أو ملف ZIP لا تغادر أي بيانات جهازك.',
          ],
          list: [
            'خيارات دقة متعددة تشمل 72 و150 و200 و300 DPI للويب والطباعة عالية الوضوح.',
            'شبكة مصغّرات تفاعلية تتيح اختيار جميع الصفحات أو الفردية أو الزوجية أو نطاقاً مثل 1, 3-5.',
            'تصدير JPG مع شريط جودة (60–95%) أو PNG غير مضغوط للنصوص الدقيقة والرسوم.',
            'تنزيل كل صفحة منفردة أو تجميع جميع الصور فوراً في أرشيف ZIP واحد.',
          ],
        },
        {
          heading: 'اختيار الدقة المناسبة والفرق بين JPG وPNG',
          paragraphs: [
            'تمنحك دقة 72 و150 DPI صوراً خفيفة وسريعة المناسبة لمشاركات المحادثة والمعاينات ونماذج الويب.',
            'أما للشهادات والسير الذاتية والمخططات الهندسية فتُعد دقة 200 أو 300 DPI مثالية للحفاظ على وضوح الخطوط الصغيرة، بينما يمنع تنسيق PNG تشوّه الحواف الحادة للنصوص.',
          ],
        },
        {
          heading: 'خلفية ورقية بيضاء وحماية ذاكرة لوحة الرسم',
          paragraphs: [
            'تُنشأ بعض مستندات PDF بخلفية شفافة دون طبقة بيضاء صريحة، ما يؤدي في المحولات التقليدية إلى ظهور خلفية سوداء عند حفظها بصيغة JPG.',
            'يرسم محركنا خلفية ورقية بيضاء صلبة خلف كل صفحة قبل التصيير ويحجم الصفحات العملاقة ضمن حدود ذاكرة آمنة ثم يحرر مخازن الرسم فور انتهاء كل صفحة.',
          ],
        },
        {
          heading: 'التحكم بنطاق الصفحات وحزم أرشيف ZIP',
          paragraphs: [
            'لا داعي لتحويل مئة صفحة إذا كنت تحتاج إلى ثلاث صفحات فقط. انقر على مصغّرات الصفحات مباشرة أو اكتب نطاقاً مثل 2-4, 7.',
            'بعد اكتمال التصيير اضغط على تنزيل الكل كملف ZIP لتغليف الصور الجاهزة باستخدام حزم CRC-32 المباشر دون أي ضغط إضافي بطيء.',
          ],
        },
        {
          heading: 'التعامل الدقيق مع الملفات المشفرة أو غير الصالحة',
          paragraphs: [
            'نفحص توقيع %PDF- الثنائي قبل بدء فك التشفير لاكتشاف الملفات التي غُيّر امتدادها يدوياً.',
            'وفي حال إدخال مستند محمي بكلمة مرور يعرض المحول رسالة واضحة بدلاً من إنتاج صور فارغة.',
          ],
        },
        {
          heading: 'خطوات عملية بعد استخراج صور PDF',
          paragraphs: [
            'بعد الحصول على صور الصفحات يمكنك إتمام مهام التجهيز والمشاركة بأدواتنا المدمجة.',
          ],
          list: [
            'إخفاء التوقيعات أو البيانات الشخصية عبر أداة تمويه الصور.',
            'تقليص حجم ملفات 300 DPI لتتوافق مع بوابات التقديم عبر ضاغط الصور.',
            'إزالة بيانات التعريف قبل النشر على الإنترنت.',
          ],
        },
      ],
      howItWorksHeading: 'كيفية تحويل PDF إلى JPG في 3 خطوات',
      howItWorks: [
        {
          step: 1,
          title: 'أضف ملف PDF',
          body: 'اختر أي مستند PDF حتى 50 ميجابايت ليتم عرض مصغّرات صفحاته داخل المتصفح فوراً.',
        },
        {
          step: 2,
          title: 'حدّد الصفحات والدقة',
          body: 'اختر الصفحات المطلوبة وصيغة JPG أو PNG ودقة 72 إلى 300 DPI.',
        },
        {
          step: 3,
          title: 'حوّل وحمّل الصور أو ZIP',
          body: 'اضغط على تحويل لبدء التصيير التدريجي ثم احفظ الصور أو ملف ZIP دفعة واحدة.',
        },
      ],
      useCasesHeading: 'استخدامات يومية ومهنية شائعة',
      useCases: [
        {
          title: 'الشهادات ونماذج التقديم',
          body: 'حوّل المستندات والوثائق الدراسية إلى صور JPG متوافقة مع بوابات القبول والتوظيف.',
        },
        {
          title: 'مشاركة شرائح العروض',
          body: 'استخرج شرائح PDF كصور حادة بدقة 150–300 DPI للمقالات والشبكات الاجتماعية.',
        },
        {
          title: 'لقطات الفواتير والعقود',
          body: 'استخرج صفحة محددة من عقد سري دون رفع الملفات المالية إلى أي خادم.',
        },
        {
          title: 'مراجعة نطاقات الصفحات',
          body: 'صدّر الصفحات الفردية أو الزوجية أو نطاقاً مخصصاً للمراجعة السريعة.',
        },
      ],
      supportedFormatsHeading: 'الصيغ المدعومة ومعالجة المتصفح',
      tableHeaders: {
        format: 'النوع',
        mime: 'الصيغة / MIME',
        handling: 'المحرك المحلي',
        note: 'الميزة',
      },
      supportedFormatsTable: [
        {
          name: 'ملف PDF المدخل',
          mime: 'application/pdf (.pdf)',
          handling: 'قراءة محلية عبر PDF.js وفحص %PDF-',
          note: 'يدعم المستندات متعددة الصفحات حتى 50 ميجابايت.',
        },
        {
          name: 'مخرجات JPG',
          mime: 'image/jpeg (.jpg)',
          handling: 'خلفية بيضاء وشريط جودة 60–95%',
          note: 'حجم مدمج وتوافق شامل عبر جميع الأجهزة.',
        },
        {
          name: 'مخرجات PNG',
          mime: 'image/png (.png)',
          handling: 'تشفير نقطي غير فاقد للجودة',
          note: 'أفضل وضوح للنصوص الصغيرة والمخططات.',
        },
        {
          name: 'حزمة ZIP',
          mime: 'application/zip (.zip)',
          handling: 'أرشفة PKZIP CRC-32 دون مكتبات خارجية',
          note: 'تنزيل جميع الصفحات المحوّلة بنقرة واحدة.',
        },
      ],
      privacy: {
        heading: 'خصوصية صارمة وتشغيل محلي بالكامل',
        paragraphs: [
          'تظل ملفات PDF والصور الناتجة داخل تبويب متصفحك فقط، حيث يعمل عامل PDF.js محلياً دون أي اتصالات تخزين أو تتبع.',
          'عند مسح الملف أو إغلاق الصفحة يتم تحرير جميع روابط Object URL وذاكرة الرسم مباشرة.',
        ],
      },
      limitations: {
        heading: 'الحدود التقنية والتشغيلية',
        list: [
          'تم تحديد الحد الأقصى للملف الواحد بـ 50 ميجابايت للحفاظ على استقرار الذاكرة في الهواتف والحواسيب.',
          'يتم تقييد اللوحات ذات الأبعاد العملاقة عند 300 DPI ضمن حد 8192 بكسل و24 ميجابكسل لمنع انهيار المتصفح.',
          'لا يتم كسر أو تجاوز ملفات PDF المحمية بكلمة مرور تلقائياً.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل يتم رفع ملف PDF الخاص بي إلى الخادم للتحويل؟',
          answer:
            'لا إطلاقاً. تتم قراءة الملف وتصيير الصفحات وتشفير الصور محلياً داخل متصفحك باستخدام PDF.js.',
        },
        {
          question: 'ما هي دقة DPI الأنسب للحصول على نصوص واضحة؟',
          answer:
            'دقة 150 DPI ممتازة للمشاركة والنماذج، بينما توفّر دقة 200 إلى 300 DPI جودة حادة للطباعة والمستندات ذات الخط الصغير.',
        },
        {
          question: 'هل يمكنني تحويل صفحات معينة فقط؟',
          answer:
            'نعم، حدّد الصفحات عبر مصغّرات المعاينة أو أزرار الكل/الفردية/الزوجية أو اكتب نطاقاً مثل 1, 3-5.',
        },
        {
          question: 'هل يدعم المحول الحفظ بصيغة PNG؟',
          answer: 'نعم، يمكنك التبديل إلى PNG (.png) من إعدادات الصيغة للحصول على صور غير مضغوطة.',
        },
        {
          question: 'لماذا تظهر الخلفية بيضاء نظيفة في جميع الصور؟',
          answer:
            'لأن محرك التصيير يرسم طبقة ورقية بيضاء صلبة قبل رسم محتوى PDF لمنع الخلفيات السوداء في JPG.',
        },
        {
          question: 'كيف أحمّل جميع الصفحات دفعة واحدة؟',
          answer:
            'بعد انتهاء التحويل اضغط على "تنزيل الكل كملف ZIP" لحفظ جميع الصور في أرشيف واحد.',
        },
        {
          question: 'هل يمكن إيقاف التحويل أثناء المعالجة؟',
          answer: 'نعم، يتوفر زر "إلغاء التحويل" لإيقاف قائمة الصفحات المتبقية فوراً وبأمان.',
        },
        {
          question: 'ماذا يحدث عند اختيار ملف PDF محمي بكلمة مرور؟',
          answer: 'يكتشف المحول التشفير مباشرة ويعرض رسالة توضح ضرورة إزالة قفل الملف أولاً.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات PDF والصور ذات الصلة',
      internalLinks: [
        { label: 'تقسيم PDF', path: '/split-pdf/' },
        { label: 'دمج PDF', path: '/merge-pdf/' },
        { label: 'صور إلى PDF', path: '/image-to-pdf/' },
        { label: 'ضاغط الصور', path: '/image-compressor/' },
        { label: 'تمويه الصور', path: '/blur-photo/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المراجع التقنية',
      references: [
        {
          label: 'توثيق Mozilla PDF.js',
          url: 'https://mozilla.github.io/pdf.js/',
          note: 'مكتبة عرض وتصيير مستندات PDF مفتوحة المصدر على لوحة HTML5.',
        },
        {
          label: 'MDN Web Docs – HTMLCanvasElement.toBlob()',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob',
          note: 'واجهة الويب القياسية لتحويل لوحة الرسم إلى ملفات JPG وPNG.',
        },
      ],
    },
    schema: {
      name: 'محول PDF إلى JPG من AHADEX',
      description:
        'أداة مجانية في المتصفح لتحويل صفحات PDF إلى صور JPG أو PNG مع معاينة المصغّرات واختيار الدقة حتى 300 DPI وتنزيل ملف ZIP.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم HTML5 Canvas وJavaScript.',
      featureList: [
        'تحليل محلي لملفات PDF عبر عامل PDF.js مستضاف ذاتياً وفحص %PDF-',
        'معاينة مصغّرات كل صفحة مع تحديد الكل والفردية والزوجية ونطاقات مخصصة',
        'دعم دقة 72 و150 و200 و300 DPI بصيغتي JPG وPNG',
        'خلفية ورقية بيضاء صلبة تمنع السواد في المستندات الشفافة',
        'تجميع وتنزيل ملف ZIP محلياً بحساب CRC-32',
      ],
      breadcrumbHome: 'أدوات AHADEX',
      breadcrumbTool: 'PDF إلى JPG',
    },
  },
};
