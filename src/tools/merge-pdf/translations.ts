/**
 * Localized dictionary for Merge PDF across English, Bengali, and Arabic.
 * Kept strictly inside src/tools/merge-pdf/ to preserve tool independence.
 */

import type { WorkflowNextLink } from '../../components/tools/ToolNextWorkflow';
import type { AppLocale } from '../../i18n/config';
import {
  DIRECT_ANSWER,
  FAQ,
  HERO,
  HOW_IT_WORKS,
  INTERNAL_LINKS,
  LIMITATIONS,
  PRIVACY,
  REFERENCES,
  SECTIONS,
  SUPPORTED_INPUT_FORMATS,
  USE_CASES,
  type ContentSection,
  type FAQItem,
  type InternalLink,
  type Reference,
  type UseCase,
} from './content';

export interface MergePdfTranslations {
  readonly hero: {
    readonly eyebrow: readonly [string, string, string];
    readonly h1: string;
    readonly tagline: string;
    readonly directAnswer: string;
    readonly trustSignals: readonly string[];
  };
  readonly wizard: {
    readonly workspaceAria: string;
    readonly steps: readonly {
      readonly number: string;
      readonly title: string;
      readonly detail: string;
    }[];
  };
  readonly tool: {
    readonly dropzoneHint: string;
    readonly errorTitle: string;
    readonly minFilesError: string;
    readonly mergeFailedError: string;
    readonly encryptedPdfError: string;
    readonly invalidPdfError: string;
    readonly pageLimitError: string;
    readonly pageLimitSummary: string;
    readonly totalPagesCounter: string;
    readonly pageSingle: string;
    readonly pagePlural: string;
    readonly mergeOrderSingle: string;
    readonly mergeOrderPlural: string;
    readonly moveUp: string;
    readonly moveDown: string;
    readonly remove: string;
    readonly outputFilenameLabel: string;
    readonly progressLabel: string;
    readonly mergingButton: string;
    readonly mergeButtonSingle: string;
    readonly mergeButtonPlural: string;
    readonly clearButton: string;
    readonly toastSuccessTemplate: string;
    readonly resultSummaryTemplate: string;
    readonly downloadButton: string;
    readonly nextWorkflowLinks: readonly WorkflowNextLink[];
  };
  readonly content: {
    readonly sections: readonly ContentSection[];
    readonly howItWorksHeading: string;
    readonly howItWorks: readonly {
      readonly step: number;
      readonly title: string;
      readonly body: string;
    }[];
    readonly useCasesHeading: string;
    readonly useCases: readonly UseCase[];
    readonly supportedFormatHeading: string;
    readonly tableHeaders: {
      readonly format: string;
      readonly mime: string;
      readonly quality: string;
      readonly capacity: string;
    };
    readonly losslessLabel: string;
    readonly supportedInputFormats: readonly {
      readonly name: string;
      readonly mime: string;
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
    readonly faq: readonly FAQItem[];
    readonly referencesHeading: string;
    readonly references: readonly Reference[];
    readonly relatedWorkflowsHeading: string;
    readonly internalLinks: readonly InternalLink[];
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

export const MERGE_PDF_TRANSLATIONS: Record<AppLocale, MergePdfTranslations> = {
  en: {
    hero: {
      eyebrow: ['Browser-Based Utility', 'Sequential PDF Combiner', 'Local Processing'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Merge PDF workspace',
      steps: [
        { number: '01', title: 'Add PDF Files', detail: 'Select 2 or more PDF files locally' },
        {
          number: '02',
          title: 'Set Document Order',
          detail: 'Arrange files top-to-bottom as needed',
        },
        {
          number: '03',
          title: 'Combine & Download',
          detail: 'Save one unified PDF on your device',
        },
      ],
    },
    tool: {
      dropzoneHint: 'Select 2 to 20 PDF files (up to 50 MB each, 200 MB & 200 pages max)',
      errorTitle: 'Could not merge PDFs',
      minFilesError: 'Please add at least 2 PDF files to combine.',
      mergeFailedError: 'Could not merge the selected PDF files.',
      encryptedPdfError: '{fileName} is encrypted or password-protected. Unlock it before merging.',
      invalidPdfError: '{fileName} is not a readable PDF document.',
      pageLimitError:
        'Combined total of {totalPages} pages exceeds the {maxPages}-page limit for Merge PDF.',
      pageLimitSummary:
        'Limits: 2 to {maxFiles} files · up to 50 MB per file · 200 MB total · up to {maxPages} combined pages',
      totalPagesCounter: 'Total pages: {totalPages} / {maxPages}',
      pageSingle: '{count} page',
      pagePlural: '{count} pages',
      mergeOrderSingle: 'Merge order ({count} file)',
      mergeOrderPlural: 'Merge order ({count} files)',
      moveUp: 'Up',
      moveDown: 'Down',
      remove: 'Remove',
      outputFilenameLabel: 'Output filename',
      progressLabel: 'Combining PDFs',
      mergingButton: 'Merging PDFs...',
      mergeButtonSingle: 'Merge {count} PDF',
      mergeButtonPlural: 'Merge {count} PDFs',
      clearButton: 'Clear',
      toastSuccessTemplate: 'Combined {sources} PDFs ({pages} pages total).',
      resultSummaryTemplate:
        '{pages} pages from {sources} documents · Combined size: {outputSize} (sources: {inputSize})',
      downloadButton: 'Download Merged PDF',
      nextWorkflowLinks: [
        { label: 'Compress PDF', path: '/pdf-compressor/', hint: 'Clean object metadata' },
        { label: 'Split PDF', path: '/split-pdf/', hint: 'Extract specific pages' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to merge PDF files',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common use cases',
      useCases: USE_CASES,
      supportedFormatHeading: 'Supported document format',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME',
        quality: 'Quality',
        capacity: 'Capacity',
      },
      losslessLabel: 'Lossless',
      supportedInputFormats: SUPPORTED_INPUT_FORMATS.map(({ name, mime, note }) => ({
        name,
        mime,
        note,
      })),
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently asked questions',
      faq: FAQ,
      referencesHeading: 'References',
      references: REFERENCES,
      relatedWorkflowsHeading: 'Next steps & related tools',
      internalLinks: INTERNAL_LINKS,
    },
    schema: {
      name: 'Merge PDF',
      description:
        'Free browser-based tool to combine and reorder multiple PDF files locally on your device without server uploads.',
      browserRequirements: 'Requires a modern browser with Web File API support.',
      featureList: [
        'Combine 2 to 20 PDF documents locally',
        'Reorder documents prior to merging',
        'Custom output filename support',
        'Preserves text and vector fidelity',
        'Zero uploads, zero watermarks, no signup',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Merge PDF',
    },
  },
  bn: {
    hero: {
      eyebrow: ['ব্রাউজার-ভিত্তিক ইউটিলিটি', 'ধারাবাহিক PDF সংযোজক', 'লোকাল প্রসেসিং'],
      h1: 'PDF মার্জ করুন',
      tagline: 'সরাসরি আপনার ব্রাউজারেই পছন্দের ক্রম অনুযায়ী দুই বা ততোধিক PDF ফাইল একসাথে জোড়া দিন।',
      directAnswer:
        'PDF মার্জ একটি ফ্রি ব্রাউজার-ভিত্তিক টুল যা আপনার ডিভাইসেই একাধিক PDF ডকুমেন্টকে একটি একক PDF ফাইলে যুক্ত করে। কোনো সার্ভারে ফাইল আপলোড না করেই ডকুমেন্টের ক্রম সাজিয়ে নিন, মূল ফন্ট ও ভেক্টর টেক্সট অক্ষুণ্ণ রাখুন এবং তাৎক্ষণিক ডাউনলোড করুন।',
      trustSignals: ['আপনার ব্রাউজারে চলে', 'অ্যাকাউন্টের প্রয়োজন নেই', 'কোনো ফাইল আপলোড নেই'],
    },
    wizard: {
      workspaceAria: 'PDF মার্জ ওয়ার্কস্পেস',
      steps: [
        {
          number: '01',
          title: 'PDF ফাইল যোগ করুন',
          detail: 'লোকালি ২ বা ততোধিক PDF ফাইল বাছাই করুন',
        },
        {
          number: '02',
          title: 'ফাইলের ক্রম সাজান',
          detail: 'প্রয়োজন অনুযায়ী ফাইলগুলো উপর-নিচে সাজিয়ে নিন',
        },
        {
          number: '03',
          title: 'মার্জ ও ডাউনলোড করুন',
          detail: 'আপনার ডিভাইসে একটি একক PDF সেভ করুন',
        },
      ],
    },
    tool: {
      dropzoneHint: '২ থেকে ২০টি PDF ফাইল বাছাই করুন (প্রতিটি সর্বোচ্চ ৫০ MB, মোট ২০০ MB ও ২০০ পৃষ্ঠা)',
      errorTitle: 'PDF মার্জ করা যায়নি',
      minFilesError: 'একসাথে যুক্ত করতে অন্তত ২টি PDF ফাইল যোগ করুন।',
      mergeFailedError: 'বাছাই করা PDF ফাইলগুলো মার্জ করা যায়নি।',
      encryptedPdfError: '{fileName} ফাইলটি পাসওয়ার্ড-সুরক্ষিত বা এনক্রিপ্টেড। মার্জ করার আগে আনলক করুন।',
      invalidPdfError: '{fileName} একটি বৈধ ও পাঠযোগ্য PDF ডকুমেন্ট নয়।',
      pageLimitError:
        'ফাইলগুলোর মোট {totalPages} পৃষ্ঠা PDF মার্জের সর্বোচ্চ {maxPages} পৃষ্ঠার সীমা অতিক্রম করেছে।',
      pageLimitSummary:
        'সীমা: ২ থেকে {maxFiles}টি ফাইল · প্রতি ফাইল সর্বোচ্চ ৫০ MB · মোট ২০০ MB · মোট সর্বোচ্চ {maxPages} পৃষ্ঠা',
      totalPagesCounter: 'মোট পৃষ্ঠা: {totalPages} / {maxPages}',
      pageSingle: '{count} পৃষ্ঠা',
      pagePlural: '{count} পৃষ্ঠা',
      mergeOrderSingle: 'মার্জ করার ক্রম ({count}টি ফাইল)',
      mergeOrderPlural: 'মার্জ করার ক্রম ({count}টি ফাইল)',
      moveUp: 'উপরে নিন',
      moveDown: 'নিচে নিন',
      remove: 'সরান',
      outputFilenameLabel: 'আউটপুট ফাইলের নাম',
      progressLabel: 'PDF একত্রিত করা হচ্ছে',
      mergingButton: 'মার্জ করা হচ্ছে...',
      mergeButtonSingle: '{count}টি PDF মার্জ করুন',
      mergeButtonPlural: '{count}টি PDF মার্জ করুন',
      clearButton: 'সব মুছুন',
      toastSuccessTemplate: '{sources}টি PDF একত্রিত হয়েছে (মোট {pages} পৃষ্ঠা)।',
      resultSummaryTemplate:
        '{sources}টি ডকুমেন্ট থেকে {pages} পৃষ্ঠা · মোট সাইজ: {outputSize} (উৎস ফাইলসমূহ: {inputSize})',
      downloadButton: 'মার্জ করা PDF ডাউনলোড করুন',
      nextWorkflowLinks: [
        { label: 'PDF কমপ্রেস করুন', path: '/pdf-compressor/', hint: 'বাড়তি মেটাডেটা মুছুন' },
        { label: 'PDF স্প্লিট করুন', path: '/split-pdf/', hint: 'নির্দিষ্ট পাতা আলাদা করুন' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'এই টুলটি কী কাজ করে',
          paragraphs: [
            'PDF মার্জ আপনাকে আপনার ডিভাইস থেকে ২ থেকে ২০টি PDF ফাইল নির্বাচন করতে, প্রতিটি ফাইলের সাইজ ও ক্রম যাচাই করতে, প্রয়োজন অনুযায়ী সাজাতে এবং সবগুলো পৃষ্ঠাকে একটি সমন্বিত PDF ডকুমেন্টে যুক্ত করতে সাহায্য করে।',
            'সব বাইনারি পার্সিং ও পৃষ্ঠা কপি করার কাজ pdf-lib ব্যবহার করে সম্পূর্ণ আপনার ব্রাউজার ট্যাবের ভেতরেই হয়। আপনার PDF ফাইলগুলো কখনোই ইন্টারনেটের মাধ্যমে কোনো বাহ্যিক সার্ভারে যায় না।',
          ],
          list: [
            'এক ক্লিকে ২ থেকে ২০টি PDF ডকুমেন্ট একত্রিত করুন',
            'মার্জ করার আগে ফাইলের ক্রম উপরে বা নিচে সরিয়ে সাজান',
            'পছন্দমতো আউটপুট ফাইলের নাম দিন (ডিফল্ট: merged-document.pdf)',
            'মূল ফন্ট, এমবেডেড ছবি, পৃষ্ঠার মাপ ও ক্লিকেবল লিংক অক্ষুণ্ণ রাখে',
            'প্রতিটি ফাইলে সর্বোচ্চ ৫০ MB, ব্যাচে ২০০ MB এবং মোট সর্বোচ্চ ২০০ পৃষ্ঠা সমর্থিত',
            'কোনো ওয়াটারমার্ক নেই, কোনো আপলোড নেই, লগইনের ঝামেলা নেই',
          ],
        },
        {
          heading: 'ব্রাউজারে PDF মার্জিং যেভাবে কাজ করে',
          paragraphs: [
            'আপনি PDF যোগ করলে প্রতিটি ফাইল ব্রাউজারের লোকাল মেমোরিতে অপেক্ষমাণ তালিকায় থাকে। যখন আপনি মার্জ বোতামে ক্লিক করেন, ইঞ্জিন pdf-lib দিয়ে একটি পরিচ্ছন্ন গন্তব্য ডকুমেন্ট তৈরি করে, প্রতিটি উৎস ফাইল ধারাবাহিকভাবে পড়ে, প্রতিটি পৃষ্ঠা ও রিসোর্স স্ট্রিম নতুন কন্টেইনারে কপি করে এবং কম্প্রেসড অবজেক্ট স্ট্রিমসহ চূড়ান্ত PDF তৈরি করে।',
            'পৃষ্ঠাগুলো বিটম্যাপ ইমেজে রূপান্তর না করে সরাসরি PDF অবজেক্ট স্তরে কপি করা হয় বলে আপনার ডকুমেন্টের টেক্সট সিলেক্টযোগ্য থাকে, ফন্ট যেকোনো জুম লেভেলে স্পষ্ট থাকে এবং পোর্ট্রেট বা ল্যান্ডস্কেপ মাপ অবিকৃত থাকে।',
            'আধুনিক ডেস্কটপ বা মোবাইল ব্রাউজারে সাধারণত কয়েকটি মাল্টি-পেজ ডকুমেন্ট মার্জ করতে এক সেকেন্ডেরও কম সময় লাগে।',
          ],
        },
        {
          heading: 'পৃষ্ঠার সঠিক ক্রম ও ফাইলের সাইজ বজায় রাখা',
          paragraphs: [
            'মার্জ শুরু করার আগে তালিকাটি ভালোভাবে দেখে নিন। প্রতিটি ফাইলের পাশে থাকা উপরে নিন ও নিচে নিন বোতাম ব্যবহার করে কভার পেজ, সংযুক্তি, ইনভয়েস বা স্বাক্ষরিত পাতাগুলো সঠিক চূড়ান্ত ক্রমে সাজান।',
            'উৎস ফাইলগুলোতে অতিরিক্ত ইনক্রিমেন্টাল মেটাডেটা থাকার কারণে চূড়ান্ত ফাইল কিছুটা বড় মনে হলে, মার্জ করার পর আমাদের PDF কমপ্রেসর টুলের মাধ্যমে অপ্রয়োজনীয় মেটাডেটা সরিয়ে নিতে পারেন।',
          ],
        },
        {
          heading: 'কখন PDF মার্জ ও কখন স্প্লিট করবেন',
          paragraphs: [
            'যখন আলাদা ফর্ম, ট্যাক্স নথি, অ্যাকাডেমিক অ্যাসাইনমেন্ট বা স্ক্যান করা অধ্যায়গুলোকে ইমেইল, HR অনবোর্ডিং বা সরকারি পোর্টালে জমা দেওয়ার জন্য একটি একক ফাইলে পরিণত করতে হয়, তখন PDF মার্জ সবচেয়ে উপযোগী।',
            'আর যদি জোড়া দেওয়ার আগে কোনো ফাইলের অপ্রয়োজনীয় পাতা বাদ দিতে বা নির্দিষ্ট পৃষ্ঠা আলাদা করতে চান, তাহলে প্রথমে স্প্লিট PDF টুলে ফাইলটি কেটে নিয়ে তারপর এখানে চূড়ান্ত ফাইল তৈরি করুন।',
          ],
        },
        {
          heading: 'গোপনীয়তা ও লোকাল ফাইল সুরক্ষা',
          paragraphs: [
            'চুক্তিপত্র, বেতন স্লিপ, পাসপোর্ট স্ক্যান বা ক্লায়েন্টের নথি ক্লাউড ওয়েবসাইটে আপলোড করলে ব্যক্তিগত তথ্য রিমোট সার্ভারে সংরক্ষিত হওয়ার ঝুঁকি থাকে। AHADEX টুলসে সম্পূর্ণ মার্জ প্রক্রিয়া চলে আপনার ব্রাউজারের লোকাল মেমোরিতে।',
            'আপনার ফাইলের নাম বা বাইনারি ডেটা কোনো API সার্ভারে পাঠানো বা লগ করা হয় না। পেজ রিলোড বা ট্যাব বন্ধ করার সাথে সাথেই মেমোরি থেকে ফাইলের সব রেফারেন্স মুছে যায়।',
          ],
        },
        {
          heading: 'সীমাবদ্ধতা ও সামঞ্জস্যতা নোট',
          paragraphs: [
            'ব্রাউজার ট্যাবের স্থিতিশীলতা বজায় রাখতে প্রতিটি উৎস PDF সর্বোচ্চ ৫০ MB এবং একটি ব্যাচে সর্বোচ্চ ২০টি ফাইল (মোট ২০০ MB ও সর্বোচ্চ ২০০ পৃষ্ঠা) অনুমোদিত। ওপেন পাসওয়ার্ড বা কঠোর কপি-প্রতিরোধে এনক্রিপ্ট করা ডকুমেন্ট আনলক না করা পর্যন্ত মার্জ করা যায় না।',
            'একটি একক PDF ফাইলে যুক্ত ডিজিটাল ক্রিপ্টোগ্রাফিক স্বাক্ষর নতুন কন্টেইনারে যুক্ত করলে অকার্যকর হয়ে যায়, কারণ বাইট স্ট্রিম বদলালে ফাইলের হ্যাশ পরিবর্তিত হয়। সাধারণ স্বাক্ষর বা স্ক্যান করা পাতার ক্ষেত্রে মার্জ নির্বিঘ্নে কাজ করে।',
          ],
        },
        {
          heading: 'সাধারণ মার্জিং সমস্যার সমাধান',
          paragraphs: [
            'তালিকার কোনো একটি ফাইল পাসওয়ার্ড-সুরক্ষিত থাকলে, একক ফাইলের ৫০ MB সীমা ছাড়ালে বা নষ্ট ক্রস-রেফারেন্স টেবিল থাকলে মার্জ আটকে যেতে পারে।',
            'আগে থেকেই ফাইলের পাসওয়ার্ড ও ব্যাচের মোট সাইজ যাচাই করে নিলে চাকরি, ভিসা বা ট্যাক্সের নথিপত্র নির্বিঘ্নে জোড়া দেওয়া যায়।',
          ],
          list: [
            'এনক্রিপশন ত্রুটি দেখালে: কিউয়ে যোগ করার আগে পাসওয়ার্ড-সুরক্ষিত PDF আনলক করে নিন।',
            'পাতার প্রস্থ ভিন্ন দেখালে: A4, লেটার ও ল্যান্ডস্কেপ পাতা মূল মাপেই থাকে; অভিন্ন মাপ চাইলে এক্সপোর্টের আগেই সমান করুন।',
            'ব্যাচ সাইজ সতর্কতা দেখালে: প্রতি ধাপে সর্বোচ্চ ২০টি ফাইল (মোট ২০০ MB) রেখে বড় সংগ্রহ দুই ধাপে মার্জ করুন।',
            'চূড়ান্ত ফাইল বড় মনে হলে: মার্জ করা ফাইলটি PDF কমপ্রেসরে চালিয়ে অপ্রয়োজনীয় অবজেক্ট মেটাডেটা পরিষ্কার করুন।',
          ],
        },
      ],
      howItWorksHeading: 'যেভাবে PDF ফাইল মার্জ করবেন',
      howItWorks: [
        {
          step: 1,
          title: 'আপনার PDF ডকুমেন্ট যোগ করুন',
          body: 'দুই বা ততোধিক PDF ফাইল ওয়ার্কস্পেসে ড্রপ করুন অথবা ডিভাইস থেকে বাছাই করুন। একাধিক ধাপেও আরও ফাইল যোগ করতে পারবেন।',
        },
        {
          step: 2,
          title: 'ফাইলের ক্রম সাজিয়ে নিন',
          body: 'উপরে নিন, নিচে নিন ও সরান বোতাম ব্যবহার করে চূড়ান্ত PDF-এ পাতাগুলো যেভাবে থাকবে সে ক্রম নির্ধারণ করুন।',
        },
        {
          step: 3,
          title: 'মার্জ ও ডাউনলোড করুন',
          body: 'পছন্দের ফাইলের নাম লিখুন, মার্জ বোতামে ক্লিক করুন এবং সাথে সাথেই সম্মিলিত PDF ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'সাধারণ ব্যবহারের ক্ষেত্র',
      useCases: [
        {
          title: 'মাসিক ইনভয়েস ও রসিদ সংকলন',
          body: 'সরবরাহকারীর আলাদা ইনভয়েস, ব্যাংক রসিদ ও খরচের কভার শিটগুলোকে একটি মাসিক PDF আর্কাইভে একত্রিত করুন।',
        },
        {
          title: 'চাকরি ও ভিসা আবেদনের বান্ডিল',
          body: 'সিভি, পোর্টফোলিও সারসংক্ষেপ, অ্যাকাডেমিক ট্রান্সক্রিপ্ট ও সুপারিশপত্রকে একটি আপলোড-প্রস্তুত ফাইলে যুক্ত করুন।',
        },
        {
          title: 'আইনি ও রিয়েল এস্টেট চুক্তি',
          body: 'আলাদা স্বাক্ষরিত পরিশিষ্ট ও নথিপত্র ক্লায়েন্টের ডেটা ল্যাপটপ থেকে বাইরে না পাঠিয়েই পরিচ্ছন্নভাবে একত্রে সাজান।',
        },
        {
          title: 'কোর্স নোট ও স্টাডি রিডার',
          body: 'সাপ্তাহিক লেকচার শিট ও ল্যাব হ্যান্ডআউটগুলোকে পড়াশোনা বা প্রিন্টের জন্য একটি সার্চযোগ্য ওয়ার্কবুকে পরিণত করুন।',
        },
      ],
      supportedFormatHeading: 'সমর্থিত ডকুমেন্ট ফরম্যাট',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        quality: 'মান',
        capacity: 'ধারণক্ষমতা',
      },
      losslessLabel: 'মান অক্ষুণ্ণ (Lossless)',
      supportedInputFormats: [
        {
          name: 'PDF',
          mime: 'application/pdf',
          note: 'পাসওয়ার্ডবিহীন ২ থেকে ২০টি PDF ডকুমেন্ট, প্রতিটি সর্বোচ্চ ৫০ MB।',
        },
      ],
      privacy: {
        heading: 'গোপনীয়তার সারসংক্ষেপ',
        paragraphs: [
          'PDF মার্জ সম্পূর্ণভাবে আপনার ব্রাউজারের লোকাল মেমোরিতে চলে। উৎস PDF ফাইলগুলো কখনোই কোনো রিমোট সার্ভারে পাঠানো হয় না।',
          'আপনি তালিকা পরিষ্কার করলে বা ব্রাউজার ট্যাব বন্ধ করলে মেমোরিতে থাকা ফাইলগুলো তাৎক্ষণিকভাবে মুক্ত হয়ে যায়।',
        ],
      },
      limitations: {
        heading: 'প্রযুক্তিগত সীমাবদ্ধতা',
        list: [
          'প্রতি ব্যাচে সর্বনিম্ন ২টি এবং সর্বোচ্চ ২০টি PDF ফাইল মার্জ করা যায় (মোট সর্বোচ্চ ২০০ পৃষ্ঠা)।',
          'প্রতিটি ফাইলের সর্বোচ্চ সাইজ ৫০ MB এবং ব্যাচের মোট সাইজ ২০০ MB।',
          'পাসওয়ার্ড-সুরক্ষিত বা এনক্রিপ্ট করা PDF মার্জ করার আগে আনলক করে নিতে হবে।',
          'ক্রিপ্টোগ্রাফিক ডিজিটাল সিগনেচার নতুন সম্মিলিত ফাইলে অক্ষত থাকে না।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
      faq: [
        {
          question: 'মার্জ করার সময় কি আমার PDF ফাইল কোথাও আপলোড হয়?',
          answer:
            'না। সব PDF পড়া, পৃষ্ঠা কপি করা এবং নতুন ফাইল তৈরি সম্পূর্ণভাবে আপনার ডিভাইসের ব্রাউজার ট্যাবেই সম্পন্ন হয়। কোনো ফাইল আপনার কম্পিউটার বা ফোন ছাড়ে না।',
        },
        {
          question: 'একত্রিত করার আগে কি আমি PDF ফাইলের ক্রম পরিবর্তন করতে পারি?',
          answer:
            'হ্যাঁ। তালিকায় থাকা প্রতিটি PDF-এর সাথে উপরে নিন ও নিচে নিন বোতাম রয়েছে, যাতে মার্জ করার আগে ঠিক ক্রম নির্ধারণ করতে পারেন।',
        },
        {
          question: 'PDF মার্জ করলে কি লেখা বা ছবির মান কমে যায়?',
          answer:
            'না। পৃষ্ঠা এবং রিসোর্সগুলো সম্পূর্ণ মূল মানে কাঠামোগতভাবে কপি করা হয়। সিলেক্টযোগ্য টেক্সট, ফন্ট, ভেক্টর লাইন ও এমবেডেড ছবি অপরিবর্তিত থাকে।',
        },
        {
          question: 'ভিন্ন পৃষ্ঠার মাপের PDF কি একসাথে মার্জ করা যায়?',
          answer:
            'হ্যাঁ। A4 পোর্ট্রেট, US লেটার এবং ল্যান্ডস্কেপ স্লাইডের মতো মিশ্র মাপের পাতাগুলো চূড়ান্ত PDF-এ নিজ নিজ মাপ ও দিক অক্ষুণ্ণ রাখে।',
        },
        {
          question: 'একবারে সর্বোচ্চ কয়টি PDF ফাইল যুক্ত করা যায়?',
          answer:
            'একটি ব্যাচে ২ থেকে ২০টি PDF ফাইল মার্জ করতে পারবেন, যেখানে প্রতিটি ফাইল সর্বোচ্চ ৫০ MB এবং সব মিলিয়ে ২০০ MB পর্যন্ত হতে পারে।',
        },
        {
          question: 'পাসওয়ার্ড-সুরক্ষিত PDF যোগ করলে কী হয়?',
          answer:
            'এনক্রিপ্ট করা PDF পাসওয়ার্ড ছাড়া নিরাপদে কপি করা যায় না এবং স্পষ্ট ত্রুটি বার্তা দেখায়। অনুমতি থাকলে প্রথমে ফাইলটি আনলক করে ব্যবহার করুন।',
        },
        {
          question: 'কোনো ওয়াটারমার্ক বা পৃষ্ঠার সংখ্যার সীমা কি আছে?',
          answer:
            'কোনো ওয়াটারমার্ক বা দৈনিক ব্যবহারের সীমা নেই। ব্রাউজার মেমোরি স্থিতিশীল রাখতে প্রতি মার্জ ব্যাচে সর্বোচ্চ ২০০টি সম্মিলিত পৃষ্ঠা (২ থেকে ২০টি ফাইলে) সমর্থিত।',
        },
        {
          question: 'PDF মার্জ কি ইন্টারনেট ছাড়া অফলাইনে কাজ করে?',
          answer:
            'এই সাইটটি সার্ভিস ওয়ার্কার ক্যাশে নিবন্ধন না করায় প্রথমবার পেজ লোড করতে ইন্টারনেট প্রয়োজন হয়। পেজ লোড হওয়ার পর মার্জ ইঞ্জিন নেটওয়ার্ক ছাড়াই লোকালি কাজ করে, তবে অফলাইনে পুনরায় রিলোড নিশ্চিত নয়।',
        },
      ],
      referencesHeading: 'তথ্যসূত্র',
      references: [
        {
          label: 'ISO 32000-1 PDF পেজ ট্রি আর্কিটেকচার',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'PDF পেজ ট্রি, রিসোর্স ও ক্রস-রেফারেন্স কাঠামোর আন্তর্জাতিক মানদণ্ড।',
        },
        {
          label: 'MDN: TypedArray ও ArrayBuffer',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer',
          note: 'ব্রাউজারে লোকাল PDF সংযুক্তির সময় ব্যবহৃত বাইনারি মেমোরি বাফার।',
        },
      ],
      relatedWorkflowsHeading: 'পরবর্তী ধাপ ও সম্পর্কিত টুলস',
      internalLinks: [
        { label: 'PDF স্প্লিট করুন', path: '/split-pdf/' },
        { label: 'PDF কমপ্রেসর', path: '/pdf-compressor/' },
        { label: 'ইমেজ থেকে PDF', path: '/image-to-pdf/' },
        { label: 'AHADEX টুলস সম্পর্কে', path: '/about/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'PDF মার্জ',
      description:
        'সার্ভার আপলোড ছাড়াই সরাসরি আপনার ডিভাইসের ব্রাউজারে একাধিক PDF ফাইল সাজিয়ে একসাথে যুক্ত করার ফ্রি টুল।',
      browserRequirements: 'Web File API সমর্থন করে এমন একটি আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'লোকালি ২ থেকে ২০টি PDF ডকুমেন্ট একসাথে যুক্ত করুন',
        'মার্জ করার আগে ফাইলের ক্রম পরিবর্তন করুন',
        'পছন্দমতো আউটপুট ফাইলের নাম নির্ধারণের সুবিধা',
        'টেক্সট এবং ভেক্টরের পূর্ণ মান অক্ষুণ্ণ রাখে',
        'জিরো আপলোড, জিরো ওয়াটারমার্ক ও সাইনআপ ছাড়া ব্যবহার',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'PDF মার্জ করুন',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أداة تعمل بالمتصفح', 'دمج PDF بالتسلسل', 'معالجة محلية'],
      h1: 'دمج ملفات PDF',
      tagline: 'اجمع ملفَّي PDF أو أكثر بالترتيب الذي تريده مباشرة داخل متصفحك دون رفع الملفات.',
      directAnswer:
        'أداة دمج ملفات PDF هي أداة متصفح مجانية توحّد عدة مستندات PDF في ملف PDF واحد مباشرة على جهازك. يمكنك إعادة ترتيب الملفات قبل الدمج، والحفاظ على النصوص القابلة للتحديد والخطوط الأصلية، والتنزيل فوراً دون إرسال أي بيانات إلى الخوادم.',
      trustSignals: ['تعمل داخل متصفحك', 'لا تتطلب حساباً', 'بدون رفع ملفات'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل دمج ملفات PDF',
      steps: [
        { number: '01', title: 'أضف ملفات PDF', detail: 'اختر ملفي PDF أو أكثر محلياً' },
        {
          number: '02',
          title: 'رتّب تسلسل المستندات',
          detail: 'اضبط ترتيب الملفات من الأعلى للأسفل',
        },
        { number: '03', title: 'ادمج وحمّل الملف', detail: 'احفظ مستند PDF موحداً على جهازك' },
      ],
    },
    tool: {
      dropzoneHint:
        'اختر من 2 إلى 20 ملف PDF (حتى 50 ميجابايت للملف، 200 ميجابايت و200 صفحة إجمالاً)',
      errorTitle: 'تعذّر دمج ملفات PDF',
      minFilesError: 'يرجى إضافة ملفي PDF على الأقل لإجراء الدمج.',
      mergeFailedError: 'تعذّر دمج ملفات PDF المحددة.',
      encryptedPdfError: 'الملف {fileName} مشفّر أو محمي بكلمة مرور. يرجى فك قفله قبل الدمج.',
      invalidPdfError: 'الملف {fileName} ليس مستند PDF صالحاً وقابلاً للقراءة.',
      pageLimitError:
        'يتجاوز الإجمالي البالغ {totalPages} صفحة الحد الأقصى المسموح به وهو {maxPages} صفحة لدمج PDF.',
      pageLimitSummary:
        'الحدود: من 2 إلى {maxFiles} ملفات · حتى 50 ميجابايت للملف · 200 ميجابايت إجمالاً · حتى {maxPages} صفحة مدمجة',
      totalPagesCounter: 'إجمالي الصفحات: {totalPages} / {maxPages}',
      pageSingle: 'صفحة واحدة ({count})',
      pagePlural: '{count} صفحات',
      mergeOrderSingle: 'ترتيب الدمج (ملف {count})',
      mergeOrderPlural: 'ترتيب الدمج ({count} ملفات)',
      moveUp: 'لأعلى',
      moveDown: 'لأسفل',
      remove: 'إزالة',
      outputFilenameLabel: 'اسم ملف الإخراج',
      progressLabel: 'جارٍ دمج ملفات PDF',
      mergingButton: 'جارٍ الدمج...',
      mergeButtonSingle: 'دمج ملف PDF ({count})',
      mergeButtonPlural: 'دمج {count} ملفات PDF',
      clearButton: 'مسح الكل',
      toastSuccessTemplate: 'تم دمج {sources} ملفات PDF بإجمالي {pages} صفحة.',
      resultSummaryTemplate:
        '{pages} صفحة من {sources} مستندات · الحجم المدمج: {outputSize} (المصادر: {inputSize})',
      downloadButton: 'تنزيل ملف PDF المدمج',
      nextWorkflowLinks: [
        { label: 'ضغط ملف PDF', path: '/pdf-compressor/', hint: 'إزالة بيانات التعريف الزائدة' },
        { label: 'تقسيم ملف PDF', path: '/split-pdf/', hint: 'استخراج صفحات محددة' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'ماذا تفعل هذه الأداة',
          paragraphs: [
            'تتيح لك أداة دمج PDF اختيار ما بين ملفَّيْن و20 ملف PDF من جهازك، ومعاينة حجم كل ملف وترتيبه، وإعادة ترتيبها بالتسلسل الدقيق المطلوب، وجمع كافة الصفحات في مستند PDF واحد منسق.',
            'تتم جميع عمليات تحليل البيانات الثنائية ونسخ الصفحات حصرياً داخل علامة تبويب المتصفح باستخدام مكتبة pdf-lib. ولا تغادر ملفاتك جهازك أو تمر عبر الشبكة إلى أي خادم خارجي.',
          ],
          list: [
            'دمج من 2 إلى 20 مستند PDF بنقرة واحدة',
            'إعادة ترتيب الملفات صعوداً أو هبوطاً قبل الدمج',
            'تخصيص اسم الملف الناتج (الافتراضي: merged-document.pdf)',
            'يحافظ على الخطوط والصور المدمجة وأبعاد الصفحات والروابط القابلة للنقر',
            'يدعم حتى 50 ميجابايت للملف الواحد و200 ميجابايت و200 صفحة للدفعة الواحدة',
            'بدون علامات مائية، بدون رفع ملفات، ودون تسجيل حساب',
          ],
        },
        {
          heading: 'كيف يعمل دمج PDF داخل المتصفح',
          paragraphs: [
            'عند إضافة ملفات PDF، يُحفظ كل ملف في قائمة انتظار داخل الذاكرة المحلية للمتصفح. وعند النقر على زر الدمج، ينشئ المحرك مستنداً نظيفاً عبر pdf-lib، ويقرأ كل مخزن مصدري بالتسلسل، وينسخ كل كائن صفحة وموارده المشتركة إلى الحاوية النهائية مع ضغط تدفقات الكائنات.',
            'لأن الصفحات تُنسخ بنيوياً على مستوى كائنات PDF بدلاً من تحويلها إلى صور نقطية، تبقى النصوص قابلة للتحديد، وتحافظ الخطوط على حدّتها عند أي مستوى تكبير، وتظل اتجاهات الصفحات (طولي أو عرضي أو أحجام مختلفة) سليمة تماماً.',
            'على أجهزة الحاسوب والهواتف الحديثة، يستغرق دمج عدة مستندات متعددة الصفحات عادة أقل من ثانية واحدة.',
          ],
        },
        {
          heading: 'الحفاظ على ترتيب الصفحات وحجم الملف',
          paragraphs: [
            'قبل بدء الدمج، راجع ترتيب قائمة الانتظار بعناية. استخدم أزرار التحريك لأعلى ولأسفل بجانب كل مستند لوضع صفحات الغلاف والملاحق والفواتير وأوراق التوقيع في تسلسلها النهائي الدقيق.',
            'إذا بدا الملف الناتج أكبر قليلاً بسبب بيانات التعريف التراكمية المتبقية في الملفات المصدرية، يمكنك تمريره لاحقاً عبر أداة ضغط PDF لتنظيف البيانات الزائدة.',
          ],
        },
        {
          heading: 'متى تدمج ملفات PDF ومتى تقسّمها',
          paragraphs: [
            'تعد أداة دمج PDF مثالية عند الرغبة في توحيد النماذج المنفصلة والمرفقات الضريبية والأبحاث الأكاديمية أو الفصول الممسوحة ضوئياً في ملف واحد جاهز للبريد الإلكتروني أو بوابات التوظيف والتقديم التي تقبل مرفقاً واحداً فقط.',
            'أما إذا كنت بحاجة أولاً إلى إزالة صفحات غير مرغوب فيها أو استخراج نطاقات محددة قبل الدمج، فاستخدم أداة تقسيم PDF أولاً ثم اجمع الحزمة النهائية هنا.',
          ],
        },
        {
          heading: 'الخصوصية ومعالجة الملفات محلياً',
          paragraphs: [
            'قد يعرّض رفع العقود أو كشوف الرواتب أو نسخ جوازات السفر أو اتفاقيات العملاء إلى مواقع سحابية السجلات الخاصة لسياسات التخزين والاحتفاظ البعيدة. مع أدوات AHADEX، يعمل الدمج بالكامل داخل الذاكرة المحلية للمتصفح.',
            'لا يتم رفع أسماء ملفاتك أو بياناتها الثنائية ولا تسجيلها عبر أي خادم. وبمجرد إغلاق الصفحة أو إعادة تحميلها تُمسح المراجع المؤقتة من الذاكرة فوراً.',
          ],
        },
        {
          heading: 'الحدود التقنية وملاحظات التوافق',
          paragraphs: [
            'للحفاظ على استقرار علامة تبويب المتصفح، يُسمح بحد أقصى 50 ميجابايت لكل ملف PDF و20 ملفاً في الدفعة الواحدة بإجمالي 200 ميجابايت و200 صفحة مدمجة. ولا يمكن دمج المستندات المحمية بكلمة مرور فتح أو قيود نسخ مشددة قبل فك تشفيرها.',
            'تفقد التوقيعات الرقمية التشفيرية المرتبطة بملف PDF فردي صلاحيتها عند دمجها في حاوية جديدة لأن تعديل تدفق البايتات يغير بصمة الملف. أما التوقيعات المصوّرة أو الصفحات الممسوحة ضوئياً فتُنسخ بسلاسة تامة.',
          ],
        },
        {
          heading: 'حل مشكلات الدمج الشائعة',
          paragraphs: [
            'تحدث معظم أخطاء الدمج عندما يكون أحد الملفات محمياً بكلمة مرور، أو يتجاوز حد 50 ميجابايت للملف الواحد، أو يضم جدول إسناد تالفاً.',
            'يساعد التحقق من أذونات كل ملف وحدود الدفعة مسبقاً على دمج ملفات الوظائف والتأشيرات والفواتير بسلاسة.',
          ],
          list: [
            'توقف الدمج بسبب التشفير: افتح قفل ملف PDF المحمي بكلمة مرور أو قيود النسخ قبل إضافته للقائمة.',
            'اختلاف عرض الصفحات في الناتج: تحتفظ صفحات A4 وLetter والصفحات العرضية بمقاسها الأصلي في الملف المدمج.',
            'تنبيه حجم الدفعة: التزم بحد 20 ملفاً و200 ميجابايت للدفعة الواحدة، أو ادمج الملفات الكبيرة على مرحلتين.',
            'الملف الناتج يبدو ثقيلاً: مرّر المستند المدمج عبر أداة ضغط PDF لتنظيف بيانات التعريف المكررة.',
          ],
        },
      ],
      howItWorksHeading: 'كيفية دمج ملفات PDF',
      howItWorks: [
        {
          step: 1,
          title: 'أضف مستندات PDF',
          body: 'اسحب ملفي PDF أو أكثر إلى مساحة العمل أو اخترها من جهازك. ويمكنك إضافة ملفات إضافية على عدة دفعات.',
        },
        {
          step: 2,
          title: 'رتّب تسلسل الملفات',
          body: 'استخدم أزرار لأعلى ولأسفل وإزالة لضبط الترتيب الدقيق الذي ستظهر به الصفحات.',
        },
        {
          step: 3,
          title: 'ادمج وحمّل النتيجة',
          body: 'أدخل اسماً اختيارياً للملف الناتج، واضغط على دمج، ثم نزّل المستند الموحد فوراً.',
        },
      ],
      useCasesHeading: 'حالات استخدام شائعة',
      useCases: [
        {
          title: 'حزم الفواتير والإيصالات الشهرية',
          body: 'ادمج فواتير الموردين المنفصلة وإيصالات البنك وأوراق المصروفات في أرشيف PDF شهري واحد.',
        },
        {
          title: 'ملفات التقديم للوظائف والتأشيرات',
          body: 'اجمع السيرة الذاتية وملخص الأعمال والشهادات الدراسية وخطابات التوصية في ملف واحد جاهز للرفع.',
        },
        {
          title: 'المعاملات القانونية والعقارية',
          body: 'نسّق الملاحق الموقعة وإفصاحات العقود بوضوح دون إرسال بيانات العملاء خارج جهازك.',
        },
        {
          title: 'مذكرات الدروس والملخصات الدراسية',
          body: 'وحّد محاضرات الأسبوع وأوراق المختبر في كتيب PDF واحد قابل للبحث والمراجعة أو الطباعة.',
        },
      ],
      supportedFormatHeading: 'تنسيق المستندات المدعوم',
      tableHeaders: {
        format: 'التنسيق',
        mime: 'نوع MIME',
        quality: 'الجودة',
        capacity: 'السعة القصوى',
      },
      losslessLabel: 'بدون فقدان للجودة',
      supportedInputFormats: [
        {
          name: 'PDF',
          mime: 'application/pdf',
          note: 'من 2 إلى 20 مستند PDF غير مشفر، حتى 50 ميجابايت لكل ملف.',
        },
      ],
      privacy: {
        heading: 'ملخص الخصوصية',
        paragraphs: [
          'تُنفّذ أداة دمج PDF بالكامل داخل متصفحك باستخدام الذاكرة المحلية. ولا تُرسل الملفات المصدرية أبداً إلى أي خادم بعيد.',
          'عند مسح قائمة الانتظار أو إغلاق علامة التبويب، تتحرر الذاكرة المستخدمة للملفات على الفور.',
        ],
      },
      limitations: {
        heading: 'القيود التقنية',
        list: [
          'الحد الأدنى ملفان والحد الأقصى 20 ملف PDF في كل عملية دمج (بحد أقصى 200 صفحة مدمجة).',
          'الحد الأقصى لحجم الملف الواحد 50 ميجابايت والإجمالي 200 ميجابايت للدفعة.',
          'يجب فك قفل ملفات PDF المشفرة أو المحمية بكلمة مرور قبل دمجها.',
          'لا تبقى التوقيعات الرقمية التشفيرية صالحة بعد إعادة التغليف عبر عدة مستندات.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل يتم رفع ملفات PDF الخاصة بي إلى أي خادم أثناء الدمج؟',
          answer:
            'لا. تتم قراءة ملفات PDF ونسخ الصفحات وإنشاء الملف المدمج بالكامل داخل علامة تبويب المتصفح على جهازك، ولا يغادر أي ملف حاسوبك.',
        },
        {
          question: 'هل يمكنني تغيير ترتيب ملفات PDF قبل دمجها؟',
          answer:
            'نعم. يتضمن كل ملف مضاف أزرار لأعلى ولأسفل لضبط الترتيب الدقيق قبل النقر على زر الدمج.',
        },
        {
          question: 'هل يقلل دمج PDF من جودة النص أو الصور؟',
          answer:
            'لا. تُنسخ الصفحات والموارد بنيوياً بدقتها الأصلية الكاملة، فتظل النصوص القابلة للتحديد والخطوط والرسوم المتجهة والصور المدمجة كما هي.',
        },
        {
          question: 'هل يمكنني دمج ملفات PDF بأحجام صفحات مختلفة؟',
          answer:
            'نعم. تحافظ الأحجام والاتجاهات المختلطة مثل A4 الطولي وUS Letter والشرائح العرضية على أبعادها الفردية داخل الملف الناتج.',
        },
        {
          question: 'كم عدد ملفات PDF التي يمكنني دمجها دفعة واحدة؟',
          answer:
            'يمكنك دمج ما بين 2 و20 ملف PDF في دفعة واحدة، بحد أقصى 50 ميجابايت لكل ملف و200 ميجابايت إجمالاً.',
        },
        {
          question: 'ماذا يحدث مع ملفات PDF المحمية بكلمة مرور؟',
          answer:
            'لا يمكن نسخ الملفات المشفرة بأمان دون كلمة المرور، وستعرض الأداة رسالة خطأ واضحة. قم بإلغاء قفل الملف أولاً إذا كان مصرحاً لك بذلك.',
        },
        {
          question: 'هل توجد أي علامة مائية أو حد أقصى لعدد الصفحات؟',
          answer:
            'لا توجد علامات مائية أو حصص يومية. وللحفاظ على استقرار ذاكرة المتصفح، يدعم دمج PDF حتى 200 صفحة مدمجة في الدفعة الواحدة (عبر ملفين إلى 20 ملفاً).',
        },
        {
          question: 'هل تعمل أداة دمج PDF دون اتصال بالإنترنت؟',
          answer:
            'يتطلب تحميل الصفحة أول مرة اتصالاً بالإنترنت لأن الموقع لا يسجل Service Worker. وبعد تحميل الصفحة يعمل محرك الدمج محلياً دون طلبات شبكة، غير أن إعادة تحميل الصفحة دون إنترنت غير مضمونة.',
        },
      ],
      referencesHeading: 'المراجع التقنية',
      references: [
        {
          label: 'مواصفة ISO 32000-1 لهيكل صفحات PDF',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'المعيار المحدد لأشجار صفحات PDF والموارد وجداول الإسناد التبادلي.',
        },
        {
          label: 'MDN: TypedArray و ArrayBuffer',
          url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer',
          note: 'مخازن الذاكرة الثنائية المستخدمة أثناء دمج PDF محلياً في المتصفح.',
        },
      ],
      relatedWorkflowsHeading: 'الخطوات التالية والأدوات المرتبطة',
      internalLinks: [
        { label: 'تقسيم PDF', path: '/split-pdf/' },
        { label: 'ضغط PDF', path: '/pdf-compressor/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
        { label: 'عن أدوات AHADEX', path: '/about/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'دمج ملفات PDF',
      description:
        'أداة متصفح مجانية لدمج عدة ملفات PDF وإعادة ترتيبها محلياً على جهازك دون رفعها إلى الخوادم.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم Web File API.',
      featureList: [
        'دمج من 2 إلى 20 مستند PDF محلياً',
        'إعادة ترتيب المستندات قبل الدمج',
        'دعم تخصيص اسم الملف الناتج',
        'الحفاظ الكامل على دقة النصوص والمتجهات',
        'بدون رفع، بدون علامات مائية، ودون تسجيل',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'دمج ملفات PDF',
    },
  },
};
