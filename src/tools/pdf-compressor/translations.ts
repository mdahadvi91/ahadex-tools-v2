/**
 * Localized dictionary for PDF Compressor across English, Bengali, and Arabic.
 * Kept strictly inside src/tools/pdf-compressor/ to preserve tool independence.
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

export interface PdfCompressorTranslations {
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
    readonly optimizeFailedError: string;
    readonly pageLimitExceededError: string;
    readonly selectedHeading: string;
    readonly compressStreamsTitle: string;
    readonly compressStreamsDesc: string;
    readonly stripMetadataTitle: string;
    readonly stripMetadataDesc: string;
    readonly progressLabel: string;
    readonly optimizingButton: string;
    readonly compressButtonSingle: string;
    readonly compressButtonPlural: string;
    readonly clearButton: string;
    readonly downloadAllTemplate: string;
    readonly optimizedHeading: string;
    readonly pageSingle: string;
    readonly pagePlural: string;
    readonly statusSmallerTemplate: string;
    readonly statusSame: string;
    readonly statusLargerTemplate: string;
    readonly downloadButton: string;
    readonly toastSuccessSingle: string;
    readonly toastSuccessPlural: string;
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
      readonly textQuality: string;
      readonly scope: string;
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

export const PDF_COMPRESSOR_TRANSLATIONS: Record<AppLocale, PdfCompressorTranslations> = {
  en: {
    hero: {
      eyebrow: ['Browser-Based Utility', 'Object Stream Optimization', 'Local Processing'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'PDF Compressor workspace',
      steps: [
        { number: '01', title: 'Add PDFs', detail: 'Drop up to 20 unencrypted PDF files' },
        {
          number: '02',
          title: 'Configure Cleanup',
          detail: 'Choose object streams & metadata strip',
        },
        { number: '03', title: 'Save Optimized PDF', detail: 'Compare byte sizes and download' },
      ],
    },
    tool: {
      dropzoneHint: 'PDF files up to 50 MB and 200 pages each (max 20 files)',
      errorTitle: 'Could not optimize PDF',
      optimizeFailedError: 'Could not optimize {fileName}.',
      pageLimitExceededError:
        '{fileName} has {pages} pages, exceeding the {maxPages}-page browser memory limit. Split it into smaller parts first.',
      selectedHeading: 'Selected PDFs ({count})',
      compressStreamsTitle: 'Compress object streams',
      compressStreamsDesc:
        'Packs PDF objects and cross-reference tables using compressed PDF 1.5 streams.',
      stripMetadataTitle: 'Strip document metadata',
      stripMetadataDesc:
        'Clears Author, Title, Creator, Producer, and Keyword fields for privacy and size.',
      progressLabel: 'Optimizing PDF structure',
      optimizingButton: 'Optimizing...',
      compressButtonSingle: 'Compress {count} PDF',
      compressButtonPlural: 'Compress {count} PDFs',
      clearButton: 'Clear',
      downloadAllTemplate: 'Download all ({count})',
      optimizedHeading: 'Optimized PDFs',
      pageSingle: '{count} page',
      pagePlural: '{count} pages',
      statusSmallerTemplate: '{percent}% smaller',
      statusSame: 'Already compact (0% change)',
      statusLargerTemplate: '{percent}% larger (already tightly packed)',
      downloadButton: 'Download',
      toastSuccessSingle: 'Optimized {count} PDF file.',
      toastSuccessPlural: 'Optimized {count} PDF files.',
      nextWorkflowLinks: [
        { label: 'Merge PDF', path: '/merge-pdf/', hint: 'Combine optimized files' },
        { label: 'Split PDF', path: '/split-pdf/', hint: 'Extract specific pages' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to optimize a PDF',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common use cases',
      useCases: USE_CASES,
      supportedFormatHeading: 'Supported document format',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME',
        textQuality: 'Text Quality',
        scope: 'Scope',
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
      name: 'PDF Compressor',
      description:
        'Free browser-based PDF compressor that optimizes object streams and strips optional metadata locally without file uploads.',
      browserRequirements: 'Requires a modern browser with Web File API support.',
      featureList: [
        'Compress PDF object streams locally',
        'Optional document metadata removal',
        'Batch optimization for multiple PDFs',
        'Preserves text and vector clarity',
        'Zero server uploads and no signup',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'PDF Compressor',
    },
  },
  bn: {
    hero: {
      eyebrow: ['ব্রাউজার-ভিত্তিক ইউটিলিটি', 'অবজেক্ট স্ট্রিম অপ্টিমাইজেশন', 'লোকাল প্রসেসিং'],
      h1: 'PDF কমপ্রেসর',
      tagline:
        'সরাসরি আপনার ব্রাউজারেই PDF-এর কাঠামো অপ্টিমাইজ করুন, অবজেক্ট স্ট্রিম কম্প্রেস করুন এবং ঐচ্ছিক মেটাডেটা মুছে ফেলুন।',
      directAnswer:
        'PDF কমপ্রেসর একটি ফ্রি ব্রাউজার-ভিত্তিক টুল যা PDF অবজেক্টগুলোকে কম্প্রেসড অবজেক্ট স্ট্রিমে পুনর্গঠন করে এবং আপনার ডিভাইসেই ঐচ্ছিক মেটাডেটা সরিয়ে ফাইল অপ্টিমাইজ করে। কোনো ফাইল সার্ভারে পাঠানো হয় না এবং লেখা ও ভেক্টরের মান সম্পূর্ণ স্পষ্ট থাকে।',
      trustSignals: ['আপনার ব্রাউজারে চলে', 'অ্যাকাউন্টের প্রয়োজন নেই', 'কোনো ফাইল আপলোড নেই'],
    },
    wizard: {
      workspaceAria: 'PDF কমপ্রেসর ওয়ার্কস্পেস',
      steps: [
        { number: '01', title: 'PDF যোগ করুন', detail: 'সর্বোচ্চ ২০টি পাসওয়ার্ডবিহীন PDF দিন' },
        {
          number: '02',
          title: 'ক্লিনআপ অপশন বাছাই করুন',
          detail: 'অবজেক্ট স্ট্রিম ও মেটাডেটা রিমুভাল বেছে নিন',
        },
        {
          number: '03',
          title: 'অপ্টিমাইজড PDF সেভ করুন',
          detail: 'ফাইলের সাইজ তুলনা করে ডাউনলোড করুন',
        },
      ],
    },
    tool: {
      dropzoneHint: 'প্রতিটি সর্বোচ্চ ৫০ MB ও ২০০ পৃষ্ঠা পর্যন্ত PDF ফাইল (সর্বোচ্চ ২০টি ফাইল)',
      errorTitle: 'PDF অপ্টিমাইজ করা যায়নি',
      optimizeFailedError: '{fileName} অপ্টিমাইজ করা যায়নি বা ফাইলটি পাসওয়ার্ড-সুরক্ষিত।',
      pageLimitExceededError:
        '{fileName}-এ {pages}টি পৃষ্ঠা আছে, যা ব্রাউজার মেমোরির {maxPages} পৃষ্ঠার সীমা অতিক্রম করেছে। আগে Split PDF দিয়ে ভাগ করুন।',
      selectedHeading: 'নির্বাচিত PDF সমূহ ({count})',
      compressStreamsTitle: 'অবজেক্ট স্ট্রিম কম্প্রেস করুন',
      compressStreamsDesc: 'কম্প্রেসড PDF 1.5 স্ট্রিম ব্যবহার করে অবজেক্ট ও ক্রস-রেফারেন্স টেবিল সাজায়।',
      stripMetadataTitle: 'ডকুমেন্ট মেটাডেটা মুছুন',
      stripMetadataDesc:
        'গোপনীয়তা ও সাইজ কমাতে Author, Title, Creator, Producer ও Keyword তথ্য পরিষ্কার করে।',
      progressLabel: 'PDF কাঠামো অপ্টিমাইজ করা হচ্ছে',
      optimizingButton: 'অপ্টিমাইজ করা হচ্ছে...',
      compressButtonSingle: '{count}টি PDF কমপ্রেস করুন',
      compressButtonPlural: '{count}টি PDF কমপ্রেস করুন',
      clearButton: 'সব মুছুন',
      downloadAllTemplate: 'সব ডাউনলোড করুন ({count})',
      optimizedHeading: 'অপ্টিমাইজড PDF ফাইলসমূহ',
      pageSingle: '{count} পৃষ্ঠা',
      pagePlural: '{count} পৃষ্ঠা',
      statusSmallerTemplate: '{percent}% ছোট হয়েছে',
      statusSame: 'ইতিমধ্যেই কমপ্যাক্ট (০% পরিবর্তন)',
      statusLargerTemplate: '{percent}% বড় (ইতিমধ্যেই সর্বোচ্চ সংকুচিত)',
      downloadButton: 'ডাউনলোড',
      toastSuccessSingle: '{count}টি PDF ফাইল অপ্টিমাইজ হয়েছে।',
      toastSuccessPlural: '{count}টি PDF ফাইল অপ্টিমাইজ হয়েছে।',
      nextWorkflowLinks: [
        { label: 'PDF মার্জ করুন', path: '/merge-pdf/', hint: 'ফাইলগুলো একত্রিত করুন' },
        { label: 'PDF স্প্লিট করুন', path: '/split-pdf/', hint: 'নির্দিষ্ট পাতা আলাদা করুন' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'এই টুলটি কী কাজ করে',
          paragraphs: [
            'PDF কমপ্রেসর আপনার PDF ফাইলটি ব্রাউজারের লোকাল মেমোরিতে পড়ে, অভ্যন্তরীণ অবজেক্ট ট্রি বিশ্লেষণ করে, পুরোনো ইনক্রিমেন্টাল এডিটের বাড়তি অংশ বাদ দেয় এবং অবজেক্ট স্ট্রিম কম্প্রেশন ও মেটাডেটা ক্লিনআপসহ নতুন পরিচ্ছন্ন PDF তৈরি করে। কোনো সার্ভারে ফাইল আপলোড হয় না।',
            'গোপন চুক্তিপত্র, ট্যাক্স রিটার্ন বা স্ক্যান করা ফর্ম ক্লাউডে পাঠানোর বদলে সব কাজ আপনার ডিভাইসের ভেতরেই হয়। ট্যাব বন্ধ বা রিলোড করলেই মেমোরি থেকে ফাইলের সব রেফারেন্স মুছে যায়।',
          ],
          list: [
            'ইনপুট ও আউটপুট ফরম্যাট: স্ট্যান্ডার্ড PDF (application/pdf)',
            'PDF ক্রস-রেফারেন্স টেবিল ও অবজেক্ট স্ট্রিম কম্প্রেস করে',
            'ডেস্কটপ এডিটরে জমে থাকা অপ্রয়োজনীয় ইনক্রিমেন্টাল সেভ অপসারণ করে',
            'ঐচ্ছিক মেটাডেটা পরিষ্কার (Title, Author, Subject, Keywords, Creator, Producer)',
            'এক সেশনে সর্বোচ্চ ২০টি PDF ফাইল (প্রতিটি সর্বোচ্চ ৫০ MB)',
            'টেক্সটের স্পষ্টতা, ফন্ট, হাইপারলিংক ও ভেক্টর গ্রাফিক্স সম্পূর্ণ অক্ষুণ্ণ রাখে',
          ],
        },
        {
          heading: 'ব্রাউজার-ভিত্তিক PDF অপ্টিমাইজেশন যেভাবে কাজ করে',
          paragraphs: [
            'অনেক PDF ফাইলে বারবার এডিট ও স্বাক্ষরের কারণে অপ্রয়োজনীয় সেভ হিস্ট্রি, আনকম্প্রেসড অবজেক্ট টেবিল ও দীর্ঘ সফটওয়্যার ট্যাগ জমে থাকে। সক্রিয় অবজেক্টগুলোকে একটি পরিচ্ছন্ন PDF 1.5+ অবজেক্ট স্ট্রিমে পুনর্গঠন করলে পাতার দৃশ্যমান কোনো পরিবর্তন ছাড়াই বাড়তি ওজন কমে যায়।',
            'প্রক্রিয়াকরণের সময় ইঞ্জিন pdf-lib দিয়ে বাইনারি বাফার পড়ে, প্রতিটি পাতা ও রিসোর্স ট্রি যাচাই করে, নির্বাচিত হলে Info ডিকশনারির মেটাডেটা মুছে ফেলে এবং একটি কমপ্যাক্ট ক্রস-রেফারেন্স স্ট্রিম লেখে। লেখা-সমৃদ্ধ ডকুমেন্ট ও রিপোর্টগুলো টেক্সট সিলেকশন ঠিক রেখেই পরিচ্ছন্নভাবে ছোট হয়।',
            'প্রসেসিংয়ের গতি ফাইলের সাইজ ও ডিভাইসের মেমোরির উপর নির্ভর করে; সাধারণত ৫ MB-এর নিচের টেক্সট ডকুমেন্ট এক সেকেন্ডেরও কম সময়ে সম্পন্ন হয়।',
          ],
        },
        {
          heading: 'কোন ধরনের PDF-এ সবচেয়ে বেশি সাইজ কমে',
          paragraphs: [
            'প্রতিটি PDF-এর ভেতরের গঠন একরকম নয়। আপনার ফাইলে কী রয়েছে তা জানা থাকলে অপ্টিমাইজেশনের ফলাফল বোঝা সহজ হয়।',
          ],
          list: [
            'বারবার ইনক্রিমেন্টাল আপডেট সহ সেভ করা PDF: পুনর্গঠনের ফলে অপ্রয়োজনীয় পুরোনো রিভিশন বাদ পড়ে।',
            'অফিস বা ডিজাইন সফটওয়্যার থেকে অতিরিক্ত XMP/Info মেটাডেটাসহ এক্সপোর্ট করা নথি: Author ও সফটওয়্যার ট্যাগ মুছলে গোপনীয়তা বাড়ে এবং ওজন কমে।',
            'আনকম্প্রেসড PDF 1.3 বা 1.4 ফাইল: কম্প্রেসড অবজেক্ট স্ট্রিম চালু করলে কাঠামোগত বাড়তি বাইট কমে।',
            'স্ক্যান করা PDF বা বড় ছবিসমৃদ্ধ ব্রোশিউর: এই টুল এমবেডেড ছবিকে কম DPI-তে নামিয়ে নষ্ট না করে মান অক্ষুণ্ণ রাখে বলে আগে থেকেই সংকুচিত স্ক্যানে পরিবর্তন কম হতে পারে।',
          ],
        },
        {
          heading: 'কখন PDF কমপ্রেসর আর কখন ইমেজ কমপ্রেসর ব্যবহার করবেন',
          paragraphs: [
            'আপনার PDF-এ মূলত লেখা, টেবিল, ডিজিটাল স্বাক্ষর বা ভেক্টর ডায়াগ্রাম থাকলে এবং বারবার সেভ করার কারণে ফাইল বড় হয়ে থাকলে স্ট্রাকচারাল PDF অপ্টিমাইজেশন সবচেয়ে ভালো, কারণ এতে লেখার মান বিন্দুমাত্র কমে না।',
            'আর যদি হাই-রেজল্যুশন ক্যামেরা ছবি সরাসরি বসিয়ে PDF বানানোর কারণে ফাইল অনেক বড় হয়ে থাকে, তবে PDF বানানোর আগে আমাদের ইমেজ কমপ্রেসর দিয়ে ছবিগুলো ছোট করে নিন অথবা PDF স্প্লিট দিয়ে বাড়তি পাতা বাদ দিন।',
          ],
        },
        {
          heading: 'গোপনীয়তা ও লোকাল ডেটা সুরক্ষা',
          paragraphs: [
            'PDF ফাইলে প্রায়ই নিয়োগপত্র, ইনভয়েস, ব্যাংক স্টেটমেন্ট, মেডিকেল ফর্ম ও পরিচয়পত্রের মতো সংবেদনশীল তথ্য থাকে। অজানা থার্ড-পার্টি সার্ভারে এসব আপলোড করা অপ্রয়োজনীয় ঝুঁকি তৈরি করে।',
            'এখানে ব্রাউজার Web File API-এর মাধ্যমে সরাসরি আপনার ডিভাইস থেকে লোকাল ArrayBuffer মেমোরিতে ফাইল পড়ে এবং ক্লায়েন্ট-সাইডেই প্রসেস করে। কোনো ফাইলের বাইট বা নাম বাইরে পাঠানো হয় না।',
          ],
        },
        {
          heading: 'যে সীমাবদ্ধতাগুলো মনে রাখা জরুরি',
          paragraphs: [
            'ব্রাউজার-ভিত্তিক PDF অপ্টিমাইজেশন ট্যাবের মেমোরি ও PDF মানদণ্ডের মধ্যে কাজ করে। সীমাগুলো জানা থাকলে অপ্রত্যাশিত ফলাফল এড়ানো যায়।',
            'পাসওয়ার্ড-সুরক্ষিত বা এনক্রিপ্টেড PDF আগে আনলক না করলে পুনর্গঠন করা যায় না। ব্রাউজার স্থিতিশীল রাখতে ৫০ MB-এর বড় একক ফাইল বা মোট ২০০ MB-এর বেশি ব্যাচ অনুমোদিত নয়।',
            'এছাড়া কোনো ফাইলের ৯৮% জায়গা জুড়ে যদি আগে থেকেই সংকুচিত স্ক্যান করা ছবি থাকে, তবে কাঠামোগত পুনর্গঠনে সাইজ খুব সামান্য কমতে বা কয়েক শত বাইট বাড়তে পারে; ডাউনলোডের আগেই ফলাফল কার্ডে প্রকৃত সাইজ তুলনা করে দেখতে পারবেন।',
          ],
        },
        {
          heading: 'সাধারণ কম্প্রেশন সমস্যার সমাধান',
          paragraphs: [
            'আউটপুট প্রত্যাশার চেয়ে কম ছোট হলে বা যাচাইয়ে আটকে গেলে সাধারণত পূর্ণ-পৃষ্ঠার স্ক্যান ছবি, এনক্রিপশন বা ৫০ MB ফাইল সীমা এর মূল কারণ হয়।',
            'ফলাফল কার্ডের শতাংশ দেখেই বুঝতে পারবেন কাঠামোগত অপ্টিমাইজেশন কার্যকর হয়েছে নাকি মূল ছবিগুলো আগেই কমপ্রেস করা প্রয়োজন।',
          ],
          list: [
            'স্ক্যান করা PDF খুব কম ছোট হলে: স্ট্রাকচারাল কম্প্রেশন এমবেডেড ছবির মান কমায় না; PDF তৈরির আগে ইমেজ কমপ্রেসর দিয়ে স্ক্যান ছবি ছোট করুন।',
            'ফলাফল ০% বা সামান্য বড় দেখালে: ছোট এক-পৃষ্ঠার PDF আগেই সংকুচিত থাকে; সঞ্চয় না হলে মূল ফাইলই রাখুন।',
            'পাসওয়ার্ড-সুরক্ষিত PDF বাতিল হলে: অবজেক্ট স্ট্রিম পুনর্লিখনের আগে ওপেন পাসওয়ার্ড সরিয়ে নিন।',
            '২০০ MB ব্যাচ সীমা অতিক্রম করলে: বড় সংগ্রহ ২০টির কম ফাইল করে একাধিক ধাপে প্রসেস করুন।',
          ],
        },
      ],
      howItWorksHeading: 'যেভাবে PDF অপ্টিমাইজ করবেন',
      howItWorks: [
        {
          step: 1,
          title: 'PDF ফাইল বাছাই করুন',
          body: 'আপলোড এরিয়ায় এক বা একাধিক PDF ড্রপ করুন বা ডিভাইস থেকে নির্বাচন করুন। ফরম্যাট ও সাইজ লোকালি যাচাই করা হবে।',
        },
        {
          step: 2,
          title: 'অপ্টিমাইজেশন অপশন বেছে নিন',
          body: 'কমপ্যাক্ট কাঠামোর জন্য অবজেক্ট স্ট্রিম কম্প্রেশন চালু রাখুন এবং Author ও Creator মেটাডেটা মুছবেন কি না তা ঠিক করুন।',
        },
        {
          step: 3,
          title: 'অপ্টিমাইজ ও ডাউনলোড করুন',
          body: 'কমপ্রেস বোতামে ক্লিক করে ব্রাউজার মেমোরিতে প্রসেস করুন, পূর্বের ও পরের সাইজ দেখে ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'সাধারণ ব্যবহারের ক্ষেত্র',
      useCases: [
        {
          title: 'ইমেইল ও অনলাইন পোর্টালে জমা',
          body: 'নির্দিষ্ট সাইজ-সীমার পোর্টালে আপলোডের আগে চুক্তিপত্র, আবেদন ও অ্যাকাডেমিক ফর্মের বাড়তি সেভ ও মেটাডেটা পরিষ্কার করুন।',
        },
        {
          title: 'গোপনীয় ব্যবসায়িক নথি',
          body: 'কোনো বাহ্যিক সার্ভারে না পাঠিয়েই আপনার নিজের কম্পিউটারে NDA, আর্থিক সারসংক্ষেপ ও আইনি ফাইল অপ্টিমাইজ করুন।',
        },
        {
          title: 'মেটাডেটা গোপনীয়তা সুরক্ষা',
          body: 'পাবলিক রিপোর্ট বা ক্লায়েন্ট ডেলিভারেবল শেয়ার করার আগে গোপন লেখকের নাম, সফটওয়্যার ক্রিয়েটর তথ্য ও কিওয়ার্ড মুছে ফেলুন।',
        },
        {
          title: 'মার্জ বা এক্সপোর্টের পর ক্লিনআপ',
          body: 'বিভিন্ন সফটওয়্যার থেকে তৈরি PDF-গুলোকে পরিষ্কার ক্রস-রেফারেন্স কাঠামোয় নিয়ে আসুন যাতে লেখা একদম স্পষ্ট থাকে।',
        },
      ],
      supportedFormatHeading: 'সমর্থিত ডকুমেন্ট ফরম্যাট',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        textQuality: 'টেক্সটের মান',
        scope: 'পরিসর',
      },
      losslessLabel: 'মান অক্ষুণ্ণ (Lossless)',
      supportedInputFormats: [
        {
          name: 'PDF',
          mime: 'application/pdf',
          note: 'সর্বোচ্চ ৫০ MB পর্যন্ত পাসওয়ার্ডবিহীন স্ট্যান্ডার্ড PDF 1.0–1.7+ ডকুমেন্ট।',
        },
      ],
      privacy: {
        heading: 'গোপনীয়তার সারসংক্ষেপ',
        paragraphs: [
          'PDF কমপ্রেসর কঠোরভাবে ব্রাউজারের লোকাল মেমোরিতে কাজ করে। কোনো PDF বাইট বা মেটাডেটা কোনো বাহ্যিক ব্যাকএন্ডে পাঠানো হয় না।',
          'ব্রাউজার ট্যাব বন্ধ করলে বা তালিকা পরিষ্কার করলে নথির সব মেমোরি রেফারেন্স তাৎক্ষণিকভাবে মুক্ত হয়ে যায়।',
        ],
      },
      limitations: {
        heading: 'প্রযুক্তিগত সীমাবদ্ধতা',
        list: [
          'সর্বোচ্চ ফাইলের সাইজ: প্রতি PDF-এ ৫০ MB (এক ব্যাচে সর্বোচ্চ ২০টি ফাইল বা ২০০ MB)।',
          'এনক্রিপ্টেড বা পাসওয়ার্ড-সুরক্ষিত PDF অনুমোদিত নয়।',
          'মান অক্ষুণ্ণ রেখে কাঠামোগত ও অবজেক্ট-স্ট্রিম অপ্টিমাইজেশন করে; এমবেডেড ছবির রেজল্যুশন কমায় না।',
          'ইতিমধ্যেই অপ্টিমাইজড একক-রিভিশন PDF-এ সাইজ সামান্যই কমতে পারে।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
      faq: [
        {
          question: 'আমার PDF ফাইলগুলো কি কোনো সার্ভারে আপলোড হয়?',
          answer:
            'না। আপনার PDF ফাইল ব্রাউজারের লোকাল মেমোরিতে পড়া হয় এবং ডিভাইসেই অপ্টিমাইজ করা হয়। কোনো ডকুমেন্ট বা ফাইলের নাম সার্ভারে পাঠানো হয় না।',
        },
        {
          question: 'PDF কমপ্রেসর কি লেখা বা ছবির মান কমিয়ে দেয়?',
          answer:
            'না। স্ট্রাকচারাল অপ্টিমাইজেশন ও অবজেক্ট-স্ট্রিম কম্প্রেশন লেখার স্পষ্টতা, ফন্ট, ভেক্টর লাইন ও এমবেডেড ছবি মূল মানে অটুট রাখে।',
        },
        {
          question: 'স্ক্যান করা PDF-এর সাইজ কেন খুব বেশি কমেনি?',
          answer:
            'স্ক্যান করা PDF মূলত বড় রাস্টার ছবি দিয়ে তৈরি হয়। এই টুল ছবিগুলো নষ্ট না করে কেবল কাঠামো ও মেটাডেটা পরিষ্কার করে, তাই বহু-রিভিশন টেক্সট PDF-এ তুলনামূলক বেশি সাইজ কমে।',
        },
        {
          question: 'মেটাডেটা স্ট্রিপ অপশন কী কী তথ্য মুছে দেয়?',
          answer:
            'চালু থাকলে এটি পাতার মূল কনটেন্টে কোনো হাত না দিয়েই Title, Author, Subject, Keywords, Creator ও Producer-এর মতো ঐচ্ছিক Info ফিল্ডগুলো পরিষ্কার করে।',
        },
        {
          question: 'পাসওয়ার্ড-সুরক্ষিত PDF কি কমপ্রেস করা যাবে?',
          answer:
            'না। এনক্রিপ্টেড PDF-এর অবজেক্ট স্ট্রিম পুনর্লিখনের আগে ডিক্রিপ্ট করা প্রয়োজন। অনুমতি থাকলে আগে ফাইলটি আনলক করে নিন।',
        },
        {
          question: 'একবারে সর্বোচ্চ কত বড় PDF ফাইল ব্যবহার করা যাবে?',
          answer:
            'মেমোরি স্থিতিশীল রাখতে প্রতিটি PDF সর্বোচ্চ ৫০ MB হতে পারবে এবং এক সেশনে সর্বোচ্চ ২০টি PDF (মোট ২০০ MB) প্রক্রিয়াজাত করা যাবে।',
        },
        {
          question: 'অপ্টিমাইজ করার পর ফাইলটি যদি মূল ফাইলের চেয়ে সামান্য বড় দেখায়?',
          answer:
            'খুব ছোট বা আগে থেকেই অত্যন্ত সংকুচিত এক-পৃষ্ঠার PDF-এ অবজেক্ট স্ট্রিম হেডার লিখতে কয়েক শত বাইট বাড়তে পারে। ডাউনলোডের আগেই ফলাফল কার্ডে নির্ভুল সাইজ দেখে নিতে পারবেন।',
        },
        {
          question: 'এই টুলটি কি ইন্টারনেট ছাড়া অফলাইনে কাজ করে?',
          answer:
            'সাইটটি সার্ভিস ওয়ার্কার নিবন্ধন না করায় পেজ লোড করতে ইন্টারনেট প্রয়োজন হয়। পেজ লোড হয়ে গেলে লোকাল PDF অপ্টিমাইজেশনের জন্য নেটওয়ার্কের প্রয়োজন হয় না, তবে অফলাইন রিলোড নিশ্চিত নয়।',
        },
        {
          question: 'লেখার মান নষ্ট না করে ইমেইলের জন্য PDF-এর সাইজ কীভাবে কমাবো?',
          answer:
            'PDF ফাইল যোগ করে অবজেক্ট-স্ট্রিম কম্প্রেশন ও মেটাডেটা ক্লিনআপ চালু রেখেই ডাউনলোড করুন—লেখা, ফন্ট ও ভেক্টর লাইন সম্পূর্ণ স্পষ্ট থাকবে। বড় স্ক্যান করা ছবির কারণে সাইজ বেশি থাকলে আগে Image Compressor দিয়ে ছবি ছোট করুন বা Split PDF দিয়ে অপ্রয়োজনীয় পাতা বাদ দিন।',
        },
      ],
      referencesHeading: 'তথ্যসূত্র',
      references: [
        {
          label: 'ISO 32000-1 PDF স্পেসিফিকেশন রেফারেন্স',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'PDF অবজেক্ট স্ট্রিম এবং ক্রস-রেফারেন্স স্ট্রিম কম্প্রেশনের মানদণ্ড নির্ধারণ করে।',
        },
        {
          label: 'MDN: File API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/File_API',
          note: 'লোকাল মেমোরিতে নিরাপদভাবে PDF পড়ার জন্য ব্যবহৃত ব্রাউজার API।',
        },
      ],
      relatedWorkflowsHeading: 'পরবর্তী ধাপ ও সম্পর্কিত টুলস',
      internalLinks: [
        { label: 'PDF মার্জ করুন', path: '/merge-pdf/' },
        { label: 'PDF স্প্লিট করুন', path: '/split-pdf/' },
        { label: 'ইমেজ থেকে PDF', path: '/image-to-pdf/' },
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'PDF কমপ্রেসর',
      description:
        'আপলোড ছাড়াই সরাসরি ব্রাউজারে অবজেক্ট স্ট্রিম অপ্টিমাইজ ও ঐচ্ছিক মেটাডেটা মুছে PDF ফাইলের মান ঠিক রেখে সাইজ কমানোর ফ্রি টুল।',
      browserRequirements: 'Web File API সমর্থন করে এমন একটি আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'লোকালি PDF অবজেক্ট স্ট্রিম কম্প্রেস করুন',
        'ঐচ্ছিক ডকুমেন্ট মেটাডেটা অপসারণ',
        'একসাথে একাধিক PDF ব্যাচ অপ্টিমাইজেশন',
        'টেক্সট ও ভেক্টরের পূর্ণ স্পষ্টতা বজায় রাখে',
        'জিরো সার্ভার আপলোড এবং সাইনআপ ছাড়া ব্যবহার',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'PDF কমপ্রেসর',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أداة تعمل بالمتصفح', 'تحسين تدفقات الكائنات', 'معالجة محلية'],
      h1: 'ضغط ملفات PDF',
      tagline:
        'حسّن بنية PDF وفعّل تدفقات الكائنات المضغوطة وأزل بيانات التعريف الاختيارية مباشرة داخل متصفحك.',
      directAnswer:
        'أداة ضغط PDF هي أداة متصفح مجانية تحسّن مستندات PDF عبر إعادة تسلسل الكائنات إلى تدفقات كائنات مضغوطة مع خيار إزالة بيانات التعريف المدمجة محلياً على جهازك. لا تُرسل الملفات أبداً إلى أي خادم وتبقى النصوص والرسوم المتجهة حادة تماماً.',
      trustSignals: ['تعمل داخل متصفحك', 'لا تتطلب حساباً', 'بدون رفع ملفات'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل ضغط PDF',
      steps: [
        { number: '01', title: 'أضف ملفات PDF', detail: 'أفلت حتى 20 ملف PDF غير مشفر' },
        {
          number: '02',
          title: 'اضبط خيارات التنظيف',
          detail: 'اختر تدفقات الكائنات وإزالة بيانات التعريف',
        },
        {
          number: '03',
          title: 'احفظ ملف PDF المحسّن',
          detail: 'قارن الأحجام بالبايت ثم قم بالتنزيل',
        },
      ],
    },
    tool: {
      dropzoneHint: 'ملفات PDF حتى 50 ميجابايت و200 صفحة لكل ملف (بحد أقصى 20 ملفاً)',
      errorTitle: 'تعذّر تحسين ملف PDF',
      optimizeFailedError: 'تعذّر تحسين {fileName} أو قد يكون محمياً بكلمة مرور.',
      pageLimitExceededError:
        'يحتوي {fileName} على {pages} صفحة، ما يتجاوز حد {maxPages} صفحة لحماية ذاكرة المتصفح. قسّم الملف أولاً.',
      selectedHeading: 'ملفات PDF المحددة ({count})',
      compressStreamsTitle: 'ضغط تدفقات الكائنات',
      compressStreamsDesc:
        'يحزم كائنات PDF وجداول المرجع التبادلي باستخدام تدفقات PDF 1.5 المضغوطة.',
      stripMetadataTitle: 'إزالة بيانات تعريف المستند',
      stripMetadataDesc:
        'يمسح حقول المؤلف والعنوان والمنشئ والمنتج والكلمات المفتاحية للخصوصية وتقليل الحجم.',
      progressLabel: 'جارٍ تحسين بنية PDF',
      optimizingButton: 'جارٍ التحسين...',
      compressButtonSingle: 'ضغط ملف PDF ({count})',
      compressButtonPlural: 'ضغط {count} ملفات PDF',
      clearButton: 'مسح الكل',
      downloadAllTemplate: 'تنزيل الكل ({count})',
      optimizedHeading: 'ملفات PDF المحسّنة',
      pageSingle: 'صفحة واحدة ({count})',
      pagePlural: '{count} صفحات',
      statusSmallerTemplate: 'أصغر بنسبة {percent}%',
      statusSame: 'مضغوط بالفعل (تغيير 0%)',
      statusLargerTemplate: 'أكبر بنسبة {percent}% (محزوم بإحكام مسبقاً)',
      downloadButton: 'تنزيل',
      toastSuccessSingle: 'تم تحسين ملف PDF ({count}).',
      toastSuccessPlural: 'تم تحسين {count} ملفات PDF.',
      nextWorkflowLinks: [
        { label: 'دمج ملفات PDF', path: '/merge-pdf/', hint: 'تجميع الملفات المحسنة' },
        { label: 'تقسيم ملف PDF', path: '/split-pdf/', hint: 'استخراج صفحات محددة' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'ماذا تفعل هذه الأداة',
          paragraphs: [
            'تقرأ أداة ضغط PDF ملفك داخل ذاكرة المتصفح، وتحلل شجرة الكائنات الداخلية، وتزيل مراجعات الحفظ التراكمية غير المستخدمة، وتكتب تدفق PDF جديداً مع ضغط تدفقات الكائنات وتنظيف بيانات التعريف اختيارياً. يتم كل ذلك محلياً داخل علامة التبويب دون أي رفع للخادم.',
            'وعلى عكس الأدوات التي ترفع العقود السرية أو الإقرارات الضريبية إلى خوادم سحابية، لا يغادر مستندك حاسوبك أو هاتفك أبداً. وعند إغلاق التبويب تتحرر الذاكرة فوراً.',
          ],
          list: [
            'تنسيق الإدخال والإخراج: PDF القياسي (application/pdf)',
            'يضغط جداول المرجع التبادلي وتدفقات الكائنات في PDF',
            'يزيل التعديلات التراكمية القديمة التي تتركها برامج التحرير المكتبية',
            'تنظيف اختياري لبيانات التعريف (Title, Author, Subject, Keywords, Creator, Producer)',
            'دعم الدفعات حتى 20 ملف PDF في جلسة واحدة (50 ميجابايت للملف)',
            'يحافظ على حدة النصوص والخطوط والروابط التشعبية والرسوم المتجهة دون فقدان',
          ],
        },
        {
          heading: 'كيف يعمل تحسين PDF داخل المتصفح',
          paragraphs: [
            'تحمل العديد من ملفات PDF سجل حفظ تراكمي لسنوات وجداول كائنات غير مضغوطة ووسوم منشئ مطوّلة تُضاف عند كل توقيع أو تعليق. تؤدي إعادة تسلسل الكائنات النشطة إلى تدفق كائنات PDF 1.5+ نظيف إلى إزالة هذا العبء الهيكلي دون المساس بالصفحات المرئية.',
            'أثناء المعالجة، يحمّل المحرك المخزن الثنائي عبر pdf-lib، ويقرأ كل صفحة ومورد نشط، ويمسح بيانات تعريف Info الاختيارية عند الطلب، ويكتب تدفق مرجع تبادلي واحداً مدمجاً.',
            'تعتمد سرعة المعالجة على حجم الملف وذاكرة الجهاز؛ وعادةً تنتهي المستندات النصية تحت 5 ميجابايت في أقل من ثانية.',
          ],
        },
        {
          heading: 'ما أنواع ملفات PDF التي تنكمش أكثر',
          paragraphs: [
            'لا تتشابه جميع ملفات PDF في بنيتها الداخلية. معرفة مكونات ملفك تساعد في تكوين توقعات دقيقة قبل التحسين وبعده.',
          ],
          list: [
            'ملفات PDF المحفوظة مراراً بتحديثات تراكمية: تتخلص إعادة الكتابة من المراجعات القديمة المتراكمة.',
            'المستندات المصدّرة من برامج التصميم والمكتب ببيانات XMP أو Info غنية: مسح وسوم المؤلف والبرنامج يقلل الحجم ويعزز الخصوصية.',
            'مستندات PDF 1.3 أو 1.4 غير المضغوطة: تفعيل تدفقات الكائنات المضغوطة يخفض التكرار الهيكلي في الجداول الكبيرة.',
            'الملفات الممسوحة ضوئياً أو الكتيبات المليئة بالصور: لأن الأداة تحفظ كل بكسل دون إعادة ترميز صور JPEG بدقة أقل، فقد تظهر الملفات المعتمدة كلياً على الصور المضغوطة تقليصاً محدوداً.',
          ],
        },
        {
          heading: 'متى تستخدم ضغط PDF مقابل ضغط الصور',
          paragraphs: [
            'إذا كان ملف PDF يحتوي أساساً على نصوص أو جداول أو تواقيع رقمية أو رسوم متجهة ويبدو ضخماً بسبب الحفظ المتكرر، فالتحسين الهيكلي مثالي لأنه يحافظ على 100% من وضوح النصوص.',
            'أما إذا أُنشئ الملف بوضع صور كاميرا غير محسّنة وبقي كبيراً بعد التنظيف الهيكلي، فاضغط الصور أولاً عبر أداة ضغط الصور قبل التصدير، أو أزل الصفحات غير الضرورية عبر أداة تقسيم PDF.',
          ],
        },
        {
          heading: 'الخصوصية ومعالجة البيانات محلياً',
          paragraphs: [
            'تتضمن ملفات PDF غالباً مواد حساسة مثل عقود العمل والفواتير وكشوف الحسابات والنماذج الطبية ووثائق الهوية، ورفعها إلى خوادم خارجية ينشئ مخاطر غير ضرورية.',
            'هنا يقرأ المتصفح الملف مباشرة عبر Web File API إلى ذاكرة ArrayBuffer المحلية ويعالجه على جهازك. ولا تغادر أي بايتات أو أسماء ملفات جهازك أثناء الضغط.',
          ],
        },
        {
          heading: 'قيود مهمة يجب مراعاتها',
          paragraphs: [
            'يعمل تحسين PDF داخل المتصفح ضمن حدود ذاكرة التبويب ومواصفات تنسيق PDF، وفهم هذه الحدود يمنع أي مفاجآت في المستندات غير المعتادة.',
            'لا يمكن فك تشفير الملفات المحمية بكلمة مرور أو إعادة حفظها قبل إزالة الحماية. وتُمنع الملفات الأكبر من 50 ميجابايت أو الدفعات التي تتجاوز 200 ميجابايت حفاظاً على استقرار المتصفح.',
            'كذلك إذا احتوى ملف محسّن مسبقاً على مسح ضوئي عالي الدقة يشكل 98% من وزنه، فقد يحقق إعادة التسلسل الهيكلي وفراً طفيفاً أو اختلافاً ببضع مئات من البايتات؛ ويمكنك مقارنة الحجم قبل وبعد التنزيل في بطاقة النتائج.',
          ],
        },
        {
          heading: 'حل مشكلات ضغط PDF الشائعة',
          paragraphs: [
            'عندما ينكمش ملف PDF بنسبة أقل من المتوقع أو يتوقف عند التحقق، يكون السبب غالباً وجود صور ممسوحة ضوئياً كاملة الصفحة أو تشفير كلمة مرور أو تجاوز حد 50 ميجابايت.',
            'توضح نسبة التوفير في بطاقة النتيجة فوراً ما إذا كان التحسين الهيكلي كافياً أم أن ضغط الصور المصدرية أولاً أنسب.',
          ],
          list: [
            'ملف PDF الممسوح ضوئياً قلّ قليلاً فقط: التحسين الهيكلي يحفظ الصور دون تغيير؛ اضغط الصور أولاً بأداة ضغط الصور قبل تحويلها لـ PDF.',
            'النتيجة 0% أو أكبر قليلاً: الملفات الصغيرة مضغوطة مسبقاً؛ احتفظ بالملف الأصلي إذا لم ينخفض الحجم.',
            'رفض الملف المحمي بكلمة مرور: أزل قفل الحماية قبل التحميل لإعادة بناء تدفقات الكائنات.',
            'تجاوز حد الدفعة 200 ميجابايت: قسّم الأرشيفات الكبيرة إلى دفعات أصغر تحت 20 ملفاً.',
          ],
        },
      ],
      howItWorksHeading: 'كيفية تحسين ملف PDF',
      howItWorks: [
        {
          step: 1,
          title: 'اختر ملفات PDF',
          body: 'أسقط ملف PDF أو أكثر في منطقة الرفع أو اخترها من جهازك، وسيتم التحقق محلياً من التنسيق والحدود.',
        },
        {
          step: 2,
          title: 'اضبط خيارات التحسين',
          body: 'أبقِ ضغط تدفقات الكائنات مفعّلاً لبنية مضغوطة، واختر ما إذا كنت تريد إزالة بيانات المؤلف والمنشئ.',
        },
        {
          step: 3,
          title: 'حسّن وحمّل الملف',
          body: 'انقر على ضغط لإعادة تسلسل كل ملف في ذاكرة المتصفح، ثم قارن الأحجام ونزّل ملفك المحسّن.',
        },
      ],
      useCasesHeading: 'حالات استخدام شائعة',
      useCases: [
        {
          title: 'إرساليات البريد والبوابات الإلكترونية',
          body: 'أزل الحفظ التراكمي وتضخم بيانات التعريف من العقود والطلبات قبل رفعها إلى بوابات ذات حد حجم صارم.',
        },
        {
          title: 'مستندات الأعمال السرية',
          body: 'حسّن اتفاقيات عدم الإفصاح والملخصات المالية والملفات القانونية على جهازك دون نقلها لأي خادم.',
        },
        {
          title: 'تنظيف خصوصية بيانات التعريف',
          body: 'امسح سلاسل البرامج المنشئة وأسماء المؤلفين والكلمات المفتاحية الخفية قبل مشاركة التقارير العامة.',
        },
        {
          title: 'تنظيف ما بعد الدمج أو التصدير',
          body: 'بسّط ملفات PDF المجمّعة من أدوات سطح المكتب في بنية مرجعية واحدة نظيفة مع بقاء النصوص حادة.',
        },
      ],
      supportedFormatHeading: 'تنسيق المستندات المدعوم',
      tableHeaders: {
        format: 'التنسيق',
        mime: 'نوع MIME',
        textQuality: 'جودة النص',
        scope: 'النطاق',
      },
      losslessLabel: 'بدون فقدان للجودة',
      supportedInputFormats: [
        {
          name: 'PDF',
          mime: 'application/pdf',
          note: 'مستندات PDF 1.0–1.7+ القياسية غير المشفرة حتى 50 ميجابايت.',
        },
      ],
      privacy: {
        heading: 'ملخص الخصوصية',
        paragraphs: [
          'تعالج أداة ضغط PDF المستندات حصرياً في الذاكرة المحلية للمتصفح، ولا تُرسل أي بيانات إلى خادم خارجي.',
          'عند إغلاق تبويب المتصفح أو مسح القائمة تتحرر مراجع الذاكرة على الفور.',
        ],
      },
      limitations: {
        heading: 'القيود التقنية',
        list: [
          'الحد الأقصى لحجم الملف: 50 ميجابايت لكل مستند PDF (حتى 20 ملفاً أو 200 ميجابايت للدفعة).',
          'تُرفض ملفات PDF المشفرة أو المحمية بكلمة مرور بدلاً من تعديلها بشكل غير سليم.',
          'تنفذ تحسيناً هيكلياً ولتدفقات الكائنات دون فقدان، ولا تقلّص دقة الصور النقطية المدمجة.',
          'قد تُظهر ملفات PDF ذات المراجعة الواحدة المحسّنة مسبقاً تقليصاً محدوداً.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل يتم رفع ملفات PDF الخاصة بي إلى خادم؟',
          answer:
            'لا. تُقرأ ملفات PDF في ذاكرة المتصفح المحلية وتُحسّن على جهازك دون إرسال محتوى المستند أو اسمه إلى أي خادم.',
        },
        {
          question: 'هل تقلل أداة ضغط PDF جودة النص أو الصور؟',
          answer:
            'لا. يحافظ التحسين الهيكلي وضغط تدفقات الكائنات على حدة النص والخطوط والرسوم المتجهة والصور المدمجة دون فقدان.',
        },
        {
          question: 'لماذا لم يتقلص حجم ملف PDF الممسوح ضوئياً كثيراً؟',
          answer:
            'تتكون الملفات الممسوحة ضوئياً غالباً من صور نقطية كبيرة. ولأن الأداة تحفظ الصور دون فقدان وتركز على تنظيف البنية وبيانات التعريف، يكون التقليص أكبر في ملفات النصوص متعددة المراجعات.',
        },
        {
          question: 'ماذا تزيل ميزة مسح بيانات التعريف؟',
          answer:
            'عند تفعيلها تمسح حقول قاموس Info الاختيارية مثل Title وAuthor وSubject وKeywords وCreator وProducer دون المساس بمحتوى الصفحات المرئي.',
        },
        {
          question: 'هل يمكنني ضغط ملفات PDF المحمية بكلمة مرور؟',
          answer:
            'لا. تتطلب الملفات المشفرة فك التشفير قبل إعادة كتابة تدفقات الكائنات الخاصة بها. افتح قفل الملف أولاً إن كان لديك إذن التعديل.',
        },
        {
          question: 'ما هو الحد الأقصى المسموح به لحجم ملف PDF؟',
          answer:
            'يصل كل ملف PDF إلى 50 ميجابايت، ويمكنك وضع ما يصل إلى 20 ملفاً (200 ميجابايت إجمالاً) في جلسة متصفح واحدة للحفاظ على استقرار الذاكرة.',
        },
        {
          question: 'ماذا لو كان الملف المحسّن أكبر قليلاً من الأصل؟',
          answer:
            'في الملفات الصغيرة جداً أو المحزومة بإحكام مسبقاً قد تضيف إعادة كتابة ترويسات تدفق الكائنات بضع مئات من البايتات. ويمكنك مقارنة الحجم الدقيق في بطاقة النتيجة قبل التنزيل.',
        },
        {
          question: 'هل يعمل ضغط ملفات PDF دون اتصال بعد تحميل الصفحة؟',
          answer:
            'بما أن الموقع لا يسجل Service Worker حالياً، فإن تحميل الصفحة أول مرة يتطلب اتصالاً بالإنترنت. وبمجرد تحميلها يعمل التحسين محلياً دون طلبات شبكة، لكن إعادة التحميل دون إنترنت غير مضمونة.',
        },
        {
          question: 'كيف أقلّل حجم ملف PDF للبريد الإلكتروني دون فقدان وضوح النص؟',
          answer:
            'أضف ملف PDF وأبقِ ضغط تدفقات الكائنات وتنظيف البيانات الوصفية مفعّلين ثم نزّل النسخة المحسّنة، حيث يبقى النص والخطوط والرسوم المتجهة حادة تماماً. وإذا بقيت الصور الممسوحة كبيرة، اضغطها أولاً بأداة ضغط الصور أو احذف الصفحات غير الضرورية عبر تقسيم PDF.',
        },
      ],
      referencesHeading: 'المراجع',
      references: [
        {
          label: 'مرجع مواصفة PDF القياسية ISO 32000-1',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'تعرّف تدفقات كائنات PDF وضغط تدفقات المرجع التبادلي.',
        },
        {
          label: 'MDN: File API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/File_API',
          note: 'واجهة برمجة المتصفح المستخدمة لقراءة ملفات PDF المحلية داخل الذاكرة حصرياً.',
        },
      ],
      relatedWorkflowsHeading: 'الخطوات التالية والأدوات المرتبطة',
      internalLinks: [
        { label: 'دمج ملفات PDF', path: '/merge-pdf/' },
        { label: 'تقسيم ملف PDF', path: '/split-pdf/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
        { label: 'ضغط الصور', path: '/image-compressor/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'ضغط ملفات PDF',
      description:
        'أداة مجانية بالمتصفح لضغط تدفقات كائنات PDF وإزالة بيانات التعريف الاختيارية محلياً دون رفع الملفات.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم Web File API.',
      featureList: [
        'ضغط تدفقات كائنات PDF محلياً',
        'إزالة اختيارية لبيانات تعريف المستند',
        'تحسين دفعات لعدة ملفات PDF',
        'الحفاظ على وضوح النصوص والرسوم المتجهة',
        'بدون رفع للخادم ودون تسجيل حساب',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'ضغط ملفات PDF',
    },
  },
};
