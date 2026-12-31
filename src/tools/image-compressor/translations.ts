/**
 * Localized dictionary for Image Compressor across English, Bengali, and Arabic.
 * Kept strictly inside src/tools/image-compressor/ to preserve tool independence.
 */

import type { AppLocale } from '../../i18n/config';
import {
  DIRECT_ANSWER,
  FAQ,
  HERO,
  HOW_IT_WORKS,
  INTERNAL_LINKS,
  LIMITATIONS,
  OUTPUT_FORMATS,
  PRIVACY,
  REFERENCES,
  SECTIONS,
  SUPPORTED_INPUT_FORMATS,
  USE_CASES,
  type ContentSection,
  type FAQItem,
  type FormatInfo,
  type InternalLink,
  type Reference,
  type UseCase,
} from './content';
import type { CompressionPreset, OutputFormat } from './types';

export interface ImageCompressorTranslations {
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
    readonly processFailedError: string;
    readonly selectedHeading: string;
    readonly presetLabel: string;
    readonly presets: Record<CompressionPreset, string>;
    readonly outputFormatLabel: string;
    readonly outputFormats: ReadonlyArray<{
      readonly value: OutputFormat;
      readonly label: string;
      readonly note: string;
    }>;
    readonly qualityLabelTemplate: string;
    readonly pngLosslessNote: string;
    readonly maxDimensionLabel: string;
    readonly maxDimensionPlaceholder: string;
    readonly progressLabel: string;
    readonly compressingButton: string;
    readonly compressButtonSingle: string;
    readonly compressButtonPlural: string;
    readonly clearButton: string;
    readonly downloadAllTemplate: string;
    readonly resultsHeading: string;
    readonly smallerTemplate: string;
    readonly largerTemplate: string;
    readonly downloadButton: string;
    readonly toastSuccessSingle: string;
    readonly toastSuccessPlural: string;
    readonly nextWorkflowLinks: ReadonlyArray<{
      readonly label: string;
      readonly path: string;
      readonly hint?: string;
    }>;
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
    readonly supportedFormatsHeading: string;
    readonly tableHeaders: {
      readonly format: string;
      readonly mime: string;
      readonly compression: string;
      readonly transparency: string;
      readonly note: string;
    };
    readonly lossyLabel: string;
    readonly losslessLabel: string;
    readonly yesLabel: string;
    readonly noLabel: string;
    readonly supportedInputFormats: readonly FormatInfo[];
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

export const IMAGE_COMPRESSOR_TRANSLATIONS: Record<AppLocale, ImageCompressorTranslations> = {
  en: {
    hero: {
      eyebrow: ['Browser-Based Utility', 'Canvas & Web Worker', 'Local Processing'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Image Compressor workspace',
      steps: [
        { number: '01', title: 'Select Images', detail: 'Add JPG, PNG, WebP, GIF, or AVIF files' },
        {
          number: '02',
          title: 'Adjust Settings',
          detail: 'Pick output format, quality, or max size',
        },
        { number: '03', title: 'Compress & Save', detail: 'Download smaller files locally' },
      ],
    },
    tool: {
      dropzoneHint: 'JPG, PNG, WebP, GIF, AVIF - up to 25 MB each',
      errorTitle: 'Could not process file',
      processFailedError: 'Could not process {fileName}.',
      selectedHeading: 'Selected files ({count})',
      presetLabel: 'Preset',
      presets: {
        balanced: 'Balanced',
        smaller: 'Smaller',
        'higher-quality': 'Higher quality',
      },
      outputFormatLabel: 'Output format',
      outputFormats: OUTPUT_FORMATS,
      qualityLabelTemplate: 'Quality: {percent}%',
      pngLosslessNote: 'PNG is lossless; quality is ignored.',
      maxDimensionLabel: 'Max dimension (px, optional)',
      maxDimensionPlaceholder: 'Keep original size',
      progressLabel: 'Compressing',
      compressingButton: 'Compressing...',
      compressButtonSingle: 'Compress {count} file',
      compressButtonPlural: 'Compress {count} files',
      clearButton: 'Clear',
      downloadAllTemplate: 'Download all ({count})',
      resultsHeading: 'Results',
      smallerTemplate: '{percent}% smaller',
      largerTemplate: '{percent}% larger',
      downloadButton: 'Download',
      toastSuccessSingle: 'Compressed {count} file.',
      toastSuccessPlural: 'Compressed {count} files.',
      nextWorkflowLinks: [
        { label: 'Resize Dimensions', path: '/image-resizer/', hint: 'Exact pixels' },
        { label: 'Convert to PDF', path: '/image-to-pdf/', hint: 'Combine into one PDF' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to use the tool',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common use cases',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported formats',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME',
        compression: 'Compression',
        transparency: 'Transparency',
        note: 'Note',
      },
      lossyLabel: 'Lossy',
      losslessLabel: 'Lossless',
      yesLabel: 'Yes',
      noLabel: 'No',
      supportedInputFormats: SUPPORTED_INPUT_FORMATS,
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
      name: 'Image Compressor',
      description:
        'Free browser-based image compressor for JPG, PNG, WebP, GIF and AVIF. Files never leave your device.',
      browserRequirements: 'Requires a modern browser with Canvas support.',
      featureList: [
        'Compress JPG, PNG, WebP, GIF and AVIF images',
        'Adjustable compression quality',
        'Choose output format (JPEG, WebP, PNG)',
        'No signup required',
        'Files processed locally in the browser',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Image Compressor',
    },
  },
  bn: {
    hero: {
      eyebrow: ['ব্যাচ কমপ্রেস স্টুডিও', 'ZIP ডাউনলোড ও তুলনা', 'লোকাল প্রসেসিং'],
      h1: 'ইমেজ কমপ্রেসর ও ছবির সাইজ কমানোর টুল',
      tagline:
        'আপলোড ছাড়াই একসাথে অনেক ছবির সাইজ ও MB কমান—JPG, PNG, WebP, GIF ও AVIF সরাসরি ব্রাউজারে কমপ্রেস করে ZIP নিন।',
      directAnswer:
        'AHADEX ইমেজ কমপ্রেসর দিয়ে ফাইল আপলোড ছাড়াই একসাথে একাধিক ছবির সাইজ কমান, লাইভ Original বনাম Compressed তুলনা দেখুন এবং প্রয়োজনে নির্দিষ্ট ছবির আলাদা সেটিংস দিয়ে এক ক্লিকে ZIP ডাউনলোড করুন।',
      trustSignals: ['আপনার ব্রাউজারে চলে', 'অ্যাকাউন্টের প্রয়োজন নেই', 'কোনো ফাইল আপলোড নেই'],
    },
    wizard: {
      workspaceAria: 'ইমেজ কমপ্রেসর ওয়ার্কস্পেস',
      steps: [
        { number: '01', title: 'ছবি বাছাই করুন', detail: 'JPG, PNG, WebP, GIF বা AVIF যোগ করুন' },
        { number: '02', title: 'সেটিংস ঠিক করুন', detail: 'ফরম্যাট, মান বা সর্বোচ্চ মাপ দিন' },
        { number: '03', title: 'কমপ্রেস ও সেভ করুন', detail: 'ছোট সাইজের ফাইল লোকালি ডাউনলোড করুন' },
      ],
    },
    tool: {
      dropzoneHint: 'JPG, PNG, WebP, GIF, AVIF - প্রতিটি সর্বোচ্চ ২৫ MB',
      errorTitle: 'ফাইল প্রসেস করা যায়নি',
      processFailedError: '{fileName} প্রসেস করা যায়নি।',
      selectedHeading: 'নির্বাচিত ফাইলসমূহ ({count})',
      presetLabel: 'প্রিসেট',
      presets: {
        balanced: 'ভারসাম্যপূর্ণ',
        smaller: 'আরও ছোট',
        'higher-quality': 'উচ্চ মান',
      },
      outputFormatLabel: 'আউটপুট ফরম্যাট',
      outputFormats: [
        { value: 'jpeg', label: 'JPEG', note: 'সবচেয়ে ছোট, স্বচ্ছতা ছাড়া' },
        { value: 'webp', label: 'WebP', note: 'আধুনিক ব্রাউজারের জন্য কম সাইজ' },
        { value: 'png', label: 'PNG', note: 'মান অক্ষুণ্ণ, বড় ফাইল' },
      ],
      qualityLabelTemplate: 'মান (Quality): {percent}%',
      pngLosslessNote: 'PNG-তে মান অক্ষুণ্ণ থাকে; কোয়ালিটি স্লাইডার প্রযোজ্য নয়।',
      maxDimensionLabel: 'সর্বোচ্চ মাত্রা (px, ঐচ্ছিক)',
      maxDimensionPlaceholder: 'মূল মাপ রাখুন',
      progressLabel: 'কমপ্রেস করা হচ্ছে',
      compressingButton: 'কমপ্রেস করা হচ্ছে...',
      compressButtonSingle: '{count}টি ফাইল কমপ্রেস করুন',
      compressButtonPlural: '{count}টি ফাইল কমপ্রেস করুন',
      clearButton: 'সব মুছুন',
      downloadAllTemplate: 'সব ডাউনলোড করুন ({count})',
      resultsHeading: 'ফলাফল',
      smallerTemplate: '{percent}% ছোট হয়েছে',
      largerTemplate: '{percent}% বড় হয়েছে',
      downloadButton: 'ডাউনলোড',
      toastSuccessSingle: '{count}টি ফাইল কমপ্রেস হয়েছে।',
      toastSuccessPlural: '{count}টি ফাইল কমপ্রেস হয়েছে।',
      nextWorkflowLinks: [
        { label: 'ছবির মাপ পরিবর্তন করুন', path: '/image-resizer/', hint: 'নির্দিষ্ট পিক্সেল' },
        { label: 'ছবি থেকে PDF বানান', path: '/image-to-pdf/', hint: 'এক ফাইলে সাজান' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'এই টুলটি কী কাজ করে',
          paragraphs: [
            'এই টুলটি কম কোয়ালিটি বা ছোট রেজল্যুশনে পুনরায় এনকোড করে ছবির ফাইল সাইজ কমিয়ে দেয়। ব্রাউজারের Canvas API এবং Web Worker ব্যবহার করে সব কাজ আপনার ব্রাউজারের ভেতরেই হয়। মূল ফাইল আপনার ডিভাইস থেকে পড়া হয় এবং কোনো সার্ভারে পাঠানো হয় না।',
            'আপনি আউটপুট ফরম্যাট (JPEG, WebP বা PNG) বেছে নিতে পারেন, কম্প্রেশন মান সামঞ্জস্য করতে পারেন এবং চাইলে সর্বোচ্চ দৈর্ঘ্য বা প্রস্থ নির্ধারণ করতে পারেন। কম্প্রেস করা ফাইল প্রস্তাবিত নামসহ ডাউনলোডের জন্য পাওয়া যায়।',
          ],
          list: [
            'ইনপুট ফরম্যাট: JPG, PNG, WebP, GIF, AVIF',
            'আউটপুট ফরম্যাট: JPEG, WebP, PNG',
            '১০% থেকে ১০০% পর্যন্ত সমন্বয়যোগ্য মান',
            'সর্বোচ্চ প্রস্থ বা উচ্চতা অনুযায়ী ঐচ্ছিক রিসাইজ',
            'এক সেশনে একাধিক ছবি একসাথে কমপ্রেস করার সুবিধা',
            'কোনো ওয়াটারমার্ক নেই, অ্যাকাউন্টের প্রয়োজন নেই',
          ],
        },
        {
          heading: 'কম্প্রেশন যেভাবে কাজ করে',
          paragraphs: [
            'আপনি ফাইল যোগ করলে ব্রাউজার সেটিকে Blob হিসেবে মেমোরিতে নেয় এবং একটি Web Worker-এ পাঠায়। ওয়ার্কারটি ছবিটি পিক্সেলে ডিকোড করে, নির্ধারিত মাপে অফস্ক্রিন ক্যানভাসে আঁকে এবং নির্বাচিত কোয়ালিটিতে পুনরায় এনকোড করে। ফলাফলটি ডাউনলোডযোগ্য Blob হিসেবে পেজে ফিরে আসে।',
            'প্রসেসিংয়ের গতি আপনার ডিভাইস ও ছবির আকারের উপর নির্ভর করে। আধুনিক ল্যাপটপে সাধারণ ৩ MB ছবি এক সেকেন্ডেরও কম সময়ে কমপ্রেস হয়। মোবাইল ডিভাইসে ১০ MB-এর বড় ফাইলে কয়েক সেকেন্ড লাগতে পারে।',
            'কোয়ালিটি স্লাইডার JPEG ও WebP লসি এনকোডিং কোয়ালিটি নির্ধারণ করে। কম মান দিলে ফাইল ছোট হয় কিন্তু কিছুটা আর্টিফ্যাক্ট দেখা যেতে পারে; বেশি মান দিলে সূক্ষ্ম বিবরণ অক্ষুণ্ণ থাকে।',
          ],
        },
        {
          heading: 'কোন ফরম্যাটটি বেছে নেবেন?',
          paragraphs: [
            'সঠিক ফরম্যাট নির্ভর করে ছবির ধরন এবং স্বচ্ছ ব্যাকগ্রাউন্ড (transparency) প্রয়োজন কি না তার উপর।',
          ],
          list: [
            'JPEG: ফটোগ্রাফ ও রঙের গ্রেডিয়েন্টের জন্য ছোট ফাইল। স্বচ্ছ ব্যাকগ্রাউন্ড সমর্থন করে না।',
            'WebP: আধুনিক ব্রাউজারের জন্য মান ও সাইজের চমৎকার সমন্বয়। স্বচ্ছতা সমর্থন করে এবং সমান মানে JPEG-এর চেয়ে ছোট হয়।',
            'PNG: মান অক্ষুণ্ণ (lossless) ও স্বচ্ছ ব্যাকগ্রাউন্ড সমর্থন করে। স্ক্রিনশট, লেখা ও তীক্ষ্ণ রেখার জন্য উপযোগী।',
            'GIF: ইনপুট হিসেবে সমর্থিত। আউটপুট একক-ফ্রেমে হয়। ফটোগ্রাফের জন্য উপযুক্ত নয়।',
            'AVIF: ইনপুট হিসেবে সমর্থিত। ব্রাউজার এনকোডার ভিন্নতার কারণে আউটপুট আপাতত সমর্থিত নয়।',
          ],
        },
        {
          heading: 'কখন এই টুল ব্যবহার করবেন',
          paragraphs: [
            'ওয়েবসাইটে আপলোড, ইমেইলে সংযুক্ত করা বা ফাইল সাইজ সীমা থাকা প্ল্যাটফর্মে শেয়ার করার আগে ছবির সাইজ কমাতে এই টুল ব্যবহার করুন। ডেস্কটপ সফটওয়্যার না খুলেই বড় PNG স্ক্রিনশটকে ছোট JPEG বা WebP-তে রূপান্তর করতেও এটি কাজে আসে।',
            'ফাইল সাইজের বদলে যদি নির্দিষ্ট পিক্সেল মাপ পরিবর্তন করতে চান, তবে আমাদের ইমেজ রিসাইজার টুল ব্যবহার করুন।',
          ],
        },
        {
          heading: 'গোপনীয়তা ও ডেটা সুরক্ষা',
          paragraphs: [
            'আপনার ছবি ডিভাইস থেকে ব্রাউজার মেমোরিতে পড়া হয় এবং ট্যাবের ভেতরেই লোকাল কোড দিয়ে প্রসেস করা হয়। কোনো ফাইল সার্ভারে পাঠানো হয় না। ট্যাব বন্ধ বা পেজ রিলোড করলে মেমোরি থেকে ফাইলের রেফারেন্স মুছে যায়।',
            'যেকোনো ওয়েব পেজের মতো সাইট লোড করতে HTML, JavaScript ও CSS অনুরোধ করা হয়, তবে সেগুলোর সাথে আপনার কোনো ছবি যুক্ত থাকে না।',
            'আপনি সম্মতি দিলেই কেবল সাধারণ ব্যবহার পরিসংখ্যান (যেমন একটি ছবি কমপ্রেস হয়েছে) আনুমানিক সাইজ রেঞ্জসহ সংগৃহীত হয়; ফাইলের নাম, বিষয়বস্তু বা সঠিক সাইজ কখনো পাঠানো হয় না।',
          ],
        },
        {
          heading: 'সীমাবদ্ধতা',
          paragraphs: [
            'কম্প্রেশন আগে থেকে নষ্ট হওয়া ছবির মান ফিরিয়ে আনতে পারে না। ইতিমধ্যেই কমপ্রেস করা JPEG পুনরায় কমপ্রেস করলে মান আরও কমতে বা বিরল ক্ষেত্রে ফাইল বড় হতে পারে।',
            'PNG সম্পূর্ণ মান অক্ষুণ্ণ রাখে। আগে থেকেই ভালোভাবে কমপ্রেস করা PNG পুনরায় এনকোড করলে ফাইল বড় হতে পারে; ছোট সাইজ চাইলে স্বচ্ছতার জন্য WebP বা স্বচ্ছতাবিহীন ছবির জন্য JPEG বেছে নিন।',
            'সর্বোচ্চ ইনপুট সাইজ প্রতি ছবিতে ২৫ MB এবং সর্বোচ্চ ডিকোডেড পিক্সেল ২৫ মেগাপিক্সেল। ব্রাউজার মেমোরি সুরক্ষিত রাখতে এর বেশি সীমার ফাইল প্রসেসিংয়ের আগেই আটকানো হয়।',
          ],
        },
        {
          heading: 'কম্প্রেশন সংক্রান্ত সাধারণ সমস্যার সমাধান',
          paragraphs: [
            'কমপ্রেস করার পর PNG ফাইলের সাইজ বড় দেখালে আউটপুট ফরম্যাট হিসেবে WebP (স্বচ্ছ ব্যাকগ্রাউন্ডের জন্য) অথবা JPEG (স্বচ্ছতা ছাড়া ছবির জন্য) বেছে নিন।',
            'অনলাইন চাকরির আবেদন, পাসপোর্ট বা ভর্তি ফর্মের ১০০ KB বা ২০০ KB সীমা পূরণ করতে JPEG/WebP-এর পাশাপাশি সর্বোচ্চ মাত্রা ১২৮০ বা ১৬০০ পিক্সেল সেট করুন।',
          ],
          list: [
            'ফাইল ২৫ MB-এর বেশি হলে আগে ইমেজ রিসাইজার দিয়ে মাপ কমিয়ে নিন।',
            'স্বচ্ছ ব্যাকগ্রাউন্ড কালো দেখালে JPEG-এর বদলে WebP বা PNG নির্বাচন করুন।',
            'অ্যানিমেটেড GIF কেবল প্রথম ফ্রেম হিসেবে সেভ হয়—অ্যানিমেশন ধরে রাখা যায় না।',
          ],
        },
      ],
      howItWorksHeading: 'টুলটি ব্যবহারের নিয়ম',
      howItWorks: [
        {
          step: 1,
          title: 'ছবি যোগ করুন',
          body: 'ড্রপজোনে এক বা একাধিক ছবি টেনে আনুন বা ডিভাইস থেকে বাছাই করুন। প্রসেসিংয়ের আগে ফরম্যাট ও সাইজ যাচাই করা হবে।',
        },
        {
          step: 2,
          title: 'সেটিংস বেছে নিন',
          body: 'আউটপুট ফরম্যাট ও কোয়ালিটি ঠিক করুন। চাইলে বড় ছবির সর্বোচ্চ মাপ নির্দিষ্ট করে দিতে পারেন বা প্রিসেট ব্যবহার করতে পারেন।',
        },
        {
          step: 3,
          title: 'কমপ্রেস ও ডাউনলোড করুন',
          body: 'ব্রাউজার লোকালি প্রতিটি ছবি ডিকোড, রিসাইজ ও এনকোড করে। কাজ শেষ হলে সাথে সাথে ফলাফল ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'সাধারণ ব্যবহারের ক্ষেত্র',
      useCases: [
        {
          title: 'ওয়েবসাইটের ছবি',
          body: 'CMS-এ আপলোডের আগে হিরো ব্যানার, থাম্বনেইল ও ব্লগের ছবি ছোট করুন। এতে পেজ দ্রুত লোড হয় ও ব্যান্ডউইডথ বাঁচে।',
        },
        {
          title: 'ইমেইল অ্যাটাচমেন্ট',
          body: 'অনেক ইমেইল সেবা ১০ বা ২৫ MB-এর বেশি অ্যাটাচমেন্ট নেয় না। ছবি ১-২ MB-তে নামিয়ে আনলে ক্লাউড লিংক ছাড়াই পাঠানো যায়।',
        },
        {
          title: 'মার্কেটপ্লেস লিস্টিং',
          body: 'অনলাইন মার্কেটপ্লেসে ছবির সাইজ ও ডাইমেনশন সীমা থাকে। এক ধাপেই কমপ্রেস ও রিসাইজ সেরে ফেলুন।',
        },
        {
          title: 'ডকুমেন্টেশন ও রিপোর্ট',
          body: 'নির্দিষ্ট সাইজ সীমার মধ্যে ফিট করতে PNG স্ক্রিনশটকে সহজেই JPEG বা WebP-তে রূপান্তর করুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত ফরম্যাটসমূহ',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        compression: 'কম্প্রেশন',
        transparency: 'স্বচ্ছতা',
        note: 'নোট',
      },
      lossyLabel: 'লসি (Lossy)',
      losslessLabel: 'লসলেস (Lossless)',
      yesLabel: 'হ্যাঁ',
      noLabel: 'না',
      supportedInputFormats: [
        {
          name: 'JPEG',
          mime: 'image/jpeg',
          lossy: true,
          transparency: false,
          note: 'ফটোগ্রাফের জন্য প্রচলিত ফরম্যাট।',
        },
        {
          name: 'PNG',
          mime: 'image/png',
          lossy: false,
          transparency: true,
          note: 'মান অক্ষুণ্ণ, আলফা চ্যানেল সমর্থিত।',
        },
        {
          name: 'WebP',
          mime: 'image/webp',
          lossy: true,
          transparency: true,
          note: 'আধুনিক ফরম্যাট, ছোট ফাইল সাইজ।',
        },
        {
          name: 'GIF',
          mime: 'image/gif',
          lossy: false,
          transparency: true,
          note: 'কেবল একক-ফ্রেম আউটপুট।',
        },
        {
          name: 'AVIF',
          mime: 'image/avif',
          lossy: true,
          transparency: true,
          note: 'শুধু ইনপুট; আউটপুট পরে যুক্ত হবে।',
        },
      ],
      privacy: {
        heading: 'গোপনীয়তার সারসংক্ষেপ',
        paragraphs: [
          'ফাইলগুলো ব্রাউজার মেমোরিতে লোড হয় এবং আপনার ডিভাইসে চলা একটি Web Worker-এ প্রসেস হয়। কোনো ফাইল সার্ভারে পাঠানো হয় না।',
          'আপনি সম্মতি দিলেই কেবল সামগ্রিক পরিসংখ্যান সংগৃহীত হয়, যেখানে ফাইলের নাম বা বিষয়বস্তু থাকে না।',
          'ফুটারে থাকা প্রাইভেসি ও কুকি সেটিংস থেকে যেকোনো সময় আপনার সম্মতির পছন্দ পরিবর্তন করতে পারবেন।',
        ],
      },
      limitations: {
        heading: 'প্রযুক্তিগত সীমাবদ্ধতা',
        list: [
          'সর্বোচ্চ ইনপুট সাইজ: প্রতি ছবিতে ২৫ MB।',
          'সর্বোচ্চ ডিকোডেড পিক্সেল: ২ কোটি ৫০ লক্ষ (২৫ মেগাপিক্সেল)।',
          'GIF অ্যানিমেশন আউটপুট সমর্থিত নয়; কেবল প্রথম ফ্রেম ব্যবহৃত হয়।',
          'AVIF আউটপুট এখনো সমর্থিত নয়; WebP বা JPEG ব্যবহার করুন।',
          'JPEG ও WebP লসি কম্প্রেশন ব্যবহার করে; কম কোয়ালিটিতে ভিজ্যুয়াল মান কিছুটা কমে।',
          'PNG আউটপুট লসলেস, তাই আগে থেকে অপ্টিমাইজ করা PNG-তে সাইজ নাও কমতে পারে।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
      faq: [
        {
          question: 'আমার ছবি কি কোনো সার্ভারে পাঠানো হয়?',
          answer:
            'না। ফাইলটি ব্রাউজারের লোকাল মেমোরিতে পড়া হয় এবং আপনার ব্রাউজারে থাকা কোডের মাধ্যমেই কমপ্রেস হয়। কোনো ফাইল সার্ভারে যায় না।',
        },
        {
          question: 'সর্বোচ্চ কত বড় ফাইল কমপ্রেস করতে পারব?',
          answer:
            'প্রতি ছবিতে সর্বোচ্চ ২৫ MB পর্যন্ত। ব্রাউজার মেমোরি সুরক্ষিত রাখতে প্রসেসিংয়ের আগেই এই সীমা যাচাই করা হয়।',
        },
        {
          question: 'কোন কোন ছবির ফরম্যাট সমর্থিত?',
          answer:
            'ইনপুট: JPG, JPEG, PNG, WebP, GIF এবং AVIF। আউটপুট: JPEG, WebP এবং PNG। অ্যানিমেটেড GIF-এর শুধু প্রথম ফ্রেম আউটপুট হয়।',
        },
        {
          question: 'কম্প্রেশন করলে কি ছবির মান কমে যায়?',
          answer:
            'JPEG ও WebP লসি কম্প্রেশন ব্যবহার করে, তাই কম সেটিংয়ে কিছুটা মান কমে। PNG আউটপুট সম্পূর্ণ মান অক্ষুণ্ণ রাখে। সাইজ ও মানের ভারসাম্য রাখতে কোয়ালিটি স্লাইডার ব্যবহার করুন।',
        },
        {
          question: 'এই টুল কি ইন্টারনেট ছাড়া কাজ করে?',
          answer:
            'প্রথমবার লোড হওয়ার পর ব্রাউজার ক্যাশের কারণে কিছু অংশ কাজ করতে পারে, তবে সাইটটিতে সার্ভিস ওয়ার্কার না থাকায় পুরোপুরি অফলাইন কাজ করার নিশ্চয়তা নেই।',
        },
        {
          question: 'একসাথে একাধিক ছবি কমপ্রেস করা যায় কি?',
          answer:
            'হ্যাঁ। একাধিক ছবি যোগ করতে পারবেন; প্রতিটি ছবি আলাদাভাবে প্রসেস হয়ে এককভাবে বা একসাথে ডাউনলোডের জন্য প্রস্তুত হয়।',
        },
        {
          question: 'কোনো ওয়াটারমার্ক বা সাইনআপের প্রয়োজন আছে কি?',
          answer:
            'কোনো ওয়াটারমার্ক নেই এবং সাইনআপেরও দরকার নেই। টুলটি অ্যাকাউন্ট ছাড়াই বিনামূল্যে ব্যবহার করা যায়।',
        },
        {
          question: 'কমপ্রেস করার পর আমার PNG ফাইল বড় দেখাচ্ছে কেন?',
          answer:
            'PNG-তে মান অক্ষুণ্ণ থাকে, তাই পুনঃ-এনকোড করলে কখনো ফাইল সাইজ বেড়ে যেতে পারে। স্বচ্ছতা প্রয়োজন না হলে ছোট ফাইলের জন্য WebP বা JPEG বেছে নিন।',
        },
        {
          question: 'JPEG এবং WebP-এর মধ্যে পার্থক্য কী?',
          answer:
            'একই রকম দৃশ্যমান মানে WebP সাধারণত ছোট ফাইল তৈরি করে এবং স্বচ্ছ ব্যাকগ্রাউন্ড সমর্থন করে। অন্যদিকে পুরোনো সফটওয়্যারে JPEG বেশি সমর্থিত, তবে স্বচ্ছতা নেই।',
        },
        {
          question: 'একই ছবি দুবার কমপ্রেস করলে কি মান কমে যায়?',
          answer:
            'হ্যাঁ, লসি ফরম্যাটের ক্ষেত্রে। প্রতিবার JPEG বা WebP পুনরায় এনকোড করলে কিছু বিবরণ হারায়, তাই সম্ভব হলে মূল ফাইল থেকেই শুরু করুন।',
        },
        {
          question: 'অনলাইন ফর্মের জন্য ছবি ১০০ KB বা ২০০ KB-এর নিচে কীভাবে নামাবো?',
          answer:
            'আউটপুট ফরম্যাট JPEG বা WebP বেছে নিন, সর্বোচ্চ প্রস্থ/উচ্চতা (যেমন ১২৮০ px বা ৮০০ px) দিন এবং প্রিভিউ সাইজ না মেলা পর্যন্ত কোয়ালিটি স্লাইডার ধাপে ধাপে কমান। পুরো কাজটি আপলোড ছাড়াই আপনার ব্রাউজারে হবে।',
        },
        {
          question: 'পাসপোর্ট বা জাতীয় পরিচয়পত্রের ছবি এখানে কমপ্রেস করা কি নিরাপদ?',
          answer:
            'হ্যাঁ। Canvas API ও Web Worker ব্যবহার করে পুরো কম্প্রেশন শুধু আপনার ব্রাউজার ট্যাবে চলে—পাসপোর্ট, ভিসা বা চাকরির আবেদনের ছবি কখনো কোনো বাইরের সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না।',
        },
      ],
      referencesHeading: 'তথ্যসূত্র',
      references: [
        {
          label: 'MDN: Canvas API ব্যবহারের নির্দেশিকা',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API',
          note: 'ছবি পুনঃ-এনকোড করার জন্য ব্যবহৃত ব্রাউজার API।',
        },
        {
          label: 'MDN: Web Workers',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API',
          note: 'মেইন থ্রেডের বাইরে ব্যাকগ্রাউন্ড প্রসেসিংয়ের প্রযুক্তি।',
        },
        {
          label: 'WebP কম্প্রেশন স্টাডি',
          url: 'https://developers.google.com/speed/webp/docs/webp_study',
          note: 'WebP ও JPEG ফাইলের সাইজ তুলনা নিয়ে গুগলের গবেষণা।',
        },
      ],
      relatedWorkflowsHeading: 'পরবর্তী কাজের জন্য সহায়ক লিংক',
      internalLinks: [
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'ইমেজ থেকে PDF রূপান্তরকারী', path: '/image-to-pdf/' },
        { label: 'AI ব্যাকগ্রাউন্ড রিমুভার', path: '/remove-background/' },
        { label: 'AHADEX টুলস সম্পর্কে', path: '/about/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'ইমেজ কমপ্রেসর',
      description:
        'ফাইল আপলোড ছাড়াই JPG, PNG, WebP, GIF ও AVIF ছবির সাইজ কমানোর ফ্রি ব্রাউজার-ভিত্তিক টুল।',
      browserRequirements: 'Canvas সমর্থন করে এমন একটি আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'JPG, PNG, WebP, GIF ও AVIF ছবি কমপ্রেস করুন',
        'সমন্বয়যোগ্য কম্প্রেশন মান (Quality)',
        'আউটপুট ফরম্যাট নির্বাচন (JPEG, WebP, PNG)',
        'সাইনআপের প্রয়োজন নেই',
        'ফাইলগুলো সম্পূর্ণ ব্রাউজারেই প্রসেস হয়',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'ইমেজ কমপ্রেসর',
    },
  },
  ar: {
    hero: {
      eyebrow: ['ضغط الصور دفعة واحدة', 'مقارنة قبل وبعد', 'تنزيل ZIP محلياً'],
      h1: 'ضغط الصور وتصغير حجمها مجاناً',
      tagline:
        'قلّل حجم عدة صور JPG وPNG وWebP وGIF وAVIF دفعة واحدة داخل متصفحك مع مقارنة حية وتحميل ملف ZIP واحد.',
      directAnswer:
        'أداة AHADEX لضغط الصور وتصغير حجمها تعمل بالكامل داخل متصفحك دون رفع الملفات لأي خادم. اضبط الجودة والصيغة لكل الصور معاً أو خصّص صورة محددة داخل الدفعة ثم نزّل جميع الصور المضغوطة كملف ZIP.',
      trustSignals: ['تعمل داخل متصفحك', 'لا تتطلب حساباً', 'بدون رفع ملفات'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل ضغط الصور',
      steps: [
        {
          number: '01',
          title: 'اختر الصور',
          detail: 'أضف ملفات JPG أو PNG أو WebP أو GIF أو AVIF',
        },
        {
          number: '02',
          title: 'اضبط الإعدادات',
          detail: 'حدّد تنسيق الإخراج والجودة أو البُعد الأقصى',
        },
        { number: '03', title: 'اضغط واحفظ', detail: 'نزّل الملفات الأصغر حجماً محلياً' },
      ],
    },
    tool: {
      dropzoneHint: 'JPG, PNG, WebP, GIF, AVIF - حتى 25 ميجابايت لكل صورة',
      errorTitle: 'تعذّرت معالجة الملف',
      processFailedError: 'تعذّرت معالجة {fileName}.',
      selectedHeading: 'الملفات المحددة ({count})',
      presetLabel: 'إعداد مسبق',
      presets: {
        balanced: 'متوازن',
        smaller: 'حجم أصغر',
        'higher-quality': 'جودة أعلى',
      },
      outputFormatLabel: 'تنسيق الإخراج',
      outputFormats: [
        { value: 'jpeg', label: 'JPEG', note: 'أصغر حجماً، دون شفافية' },
        { value: 'webp', label: 'WebP', note: 'حجم مثالي للمتصفحات الحديثة' },
        { value: 'png', label: 'PNG', note: 'دون فقدان، حجم ملف أكبر' },
      ],
      qualityLabelTemplate: 'الجودة: {percent}%',
      pngLosslessNote: 'تنسيق PNG بدون فقدان؛ لذا يتم تجاهل مستوى الجودة.',
      maxDimensionLabel: 'البُعد الأقصى (بكسل، اختياري)',
      maxDimensionPlaceholder: 'الاحتفاظ بالحجم الأصلي',
      progressLabel: 'جارٍ الضغط',
      compressingButton: 'جارٍ الضغط...',
      compressButtonSingle: 'ضغط ملف واحد ({count})',
      compressButtonPlural: 'ضغط {count} ملفات',
      clearButton: 'مسح الكل',
      downloadAllTemplate: 'تنزيل الكل ({count})',
      resultsHeading: 'النتائج',
      smallerTemplate: 'أصغر بنسبة {percent}%',
      largerTemplate: 'أكبر بنسبة {percent}%',
      downloadButton: 'تنزيل',
      toastSuccessSingle: 'تم ضغط ملف واحد ({count}).',
      toastSuccessPlural: 'تم ضغط {count} ملفات.',
      nextWorkflowLinks: [
        { label: 'تغيير أبعاد الصور', path: '/image-resizer/', hint: 'أبعاد محددة' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/', hint: 'جمع في ملف واحد' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'ماذا تفعل هذه الأداة',
          paragraphs: [
            'تقلل هذه الأداة حجم ملفات الصور عن طريق إعادة ترميزها بجودة أقل أو بدقة أبعاد أصغر. وتتم المعالجة بالكامل داخل متصفحك باستخدام واجهة Canvas API وWeb Worker دون إرسال الملف الأصلي إلى أي خادم.',
            'يمكنك اختيار تنسيق الإخراج (JPEG أو WebP أو PNG)، وضبط جودة الضغط، وتحديد الحد الأقصى للأبعاد اختيارياً، ثم تنزيل الملف المضغوط فوراً.',
          ],
          list: [
            'تنسيقات الإدخال: JPG, PNG, WebP, GIF, AVIF',
            'تنسيقات الإخراج: JPEG, WebP, PNG',
            'جودة قابلة للتعديل من 10% إلى 100%',
            'تغيير حجم اختياري إلى أقصى عرض أو ارتفاع',
            'معالجة دفعة من عدة صور في جلسة واحدة',
            'بدون علامات مائية ودون الحاجة إلى حساب',
          ],
        },
        {
          heading: 'كيف يعمل ضغط الصور',
          paragraphs: [
            'عند إضافة ملف، يقرؤه المتصفح في الذاكرة ككائن Blob ويمرره إلى Web Worker. يفك العامل ترميز الصورة إلى بكسلات، ويرسمها على لوحة غير مرئية بالحجم المطلوب، ثم يعيد ترميزها بالجودة المختارة ويعيد النتيجة جاهزة للتنزيل.',
            'تعتمد السرعة على جهازك وحجم الصورة؛ إذ تُضغط صورة نموذجية بحجم 3 ميجابايت في أقل من ثانية على الحواسيب الحديثة، بينما قد تستغرق الملفات الأكبر من 10 ميجابايت بضع ثوانٍ على الهواتف.',
            'يتحكم شريط الجودة في مدى تقليل التفاصيل الدقيقة: القيم الأقل تعطي ملفات أصغر مع احتمال ظهور تشوهات، والقيم الأعلى تحفظ تفاصيل أكثر.',
          ],
        },
        {
          heading: 'أي تنسيق يجب أن أختار؟',
          paragraphs: ['يعتمد التنسيق الأنسب على نوع الصورة وهل تحتاج إلى خلفية شفافة أم لا.'],
          list: [
            'JPEG: ملفات صغيرة للصور الفوتوغرافية والتدرجات اللونية دون دعم للشفافية.',
            'WebP: توازن ممتاز بين الحجم والجودة للمتصفحات الحديثة، يدعم الشفافية وأصغر من JPEG عند نفس الجودة البصرية.',
            'PNG: ضغط دون فقدان ويدعم الشفافية، مثالي للقطات الشاشة والنصوص والخطوط الحادة.',
            'GIF: مدعوم كإدخال فقط ويُخرج إطاراً واحداً.',
            'AVIF: مدعوم كإدخال فقط لأن دعم الترميز في المتصفحات ما زال متفاوتاً.',
          ],
        },
        {
          heading: 'متى تستخدم هذه الأداة',
          paragraphs: [
            'استخدم الأداة لتقليل حجم الصور قبل رفعها إلى المواقع أو إرفاقها بالبريد الإلكتروني أو مشاركتها في منصات تفرض حداً أقصى لحجم الملف. كما تفيد في تحويل لقطات شاشة PNG إلى JPEG أو WebP أصغر.',
            'أما إذا كنت تريد تغيير أبعاد البكسل بدلاً من تقليل حجم الملف، فاستخدم أداة تغيير حجم الصور.',
          ],
        },
        {
          heading: 'الخصوصية ومعالجة البيانات',
          paragraphs: [
            'تُقرأ صورتك من جهازك إلى ذاكرة المتصفح وتُعالج محلياً داخل علامة التبويب دون إرسالها إلى أي خادم. وبمجرد إغلاق التبويب أو إعادة التحميل تتحرر الذاكرة فوراً.',
            'كما في أي موقع ويب، يطلب المتصفح ملفات الواجهة البرمجية فقط، ولا تحتوي هذه الطلبات على صورك أبداً.',
            'لا يجمع الموقع إحصاءات الاستخدام إلا بموافقتك، وحتى عند الموافقة لا تُرسل أسماء الملفات أو محتواها أو أحجامها الدقيقة.',
          ],
        },
        {
          heading: 'القيود التقنية',
          paragraphs: [
            'لا يمكن للضغط استعادة الجودة المفقودة مسبقاً، وقد يؤدي إعادة ضغط صورة JPEG مضغوطة أصلاً إلى تراجع الوضوح أو زيادة الحجم في حالات نادرة.',
            'تنسيق PNG بدون فقدان؛ لذا قد يزداد حجم الملف إذا كان مضغوطاً بكفاءة عالية مسبقاً. للحصول على حجم أصغر استخدم WebP للشفافية أو JPEG لغيرها.',
            'الحد الأقصى لحجم الصورة المدخلة هو 25 ميجابايت وبحد أقصى 25 ميجابكسل لحماية ذاكرة المتصفح.',
          ],
        },
        {
          heading: 'حل مشكلات ضغط الصور الشائعة',
          paragraphs: [
            'إذا زاد حجم ملف PNG بعد الضغط، فحوّل تنسيق الإخراج إلى WebP (عند الحاجة للشفافية) أو JPEG (للصور الفوتوغرافية) لأن PNG يحفظ كل بكسل دون فقدان.',
            'للوفاء بحدود منصات التوظيف أو التأشيرات مثل 100 أو 200 كيلوبايت، اجمع بين تنسيق JPEG أو WebP وتحديد البُعد الأقصى عند 1280 أو 1600 بكسل.',
          ],
          list: [
            'عند تجاوز 25 ميجابايت: صغّر أبعاد الصورة أولاً عبر أداة تغيير الحجم.',
            'عند تحول الخلفية الشفافة للون أسود: اختر WebP أو PNG بدلاً من JPEG.',
            'ملفات GIF المتحركة تُخرج إطاراً ثابتاً واحداً فقط ولا تحفظ الحركة.',
          ],
        },
      ],
      howItWorksHeading: 'كيفية استخدام الأداة',
      howItWorks: [
        {
          step: 1,
          title: 'أضف الصور',
          body: 'اسحب صورة أو أكثر إلى منطقة الإفلات أو اخترها من جهازك. يتم التحقق من التنسيق والحجم قبل المعالجة.',
        },
        {
          step: 2,
          title: 'اختر الإعدادات',
          body: 'حدّد تنسيق الإخراج والجودة، ويمكنك وضع حد أقصى للأبعاد لتصغير الصور الكبيرة أو اختيار إعداد مسبق.',
        },
        {
          step: 3,
          title: 'اضغط ونزّل',
          body: 'يفك المتصفح ترميز كل ملف ويعيد ترميزه محلياً لتنزّل النتيجة فور اكتمالها.',
        },
      ],
      useCasesHeading: 'حالات استخدام شائعة',
      useCases: [
        {
          title: 'صور المواقع الإلكترونية',
          body: 'قلّل حجم صور الغلاف والمدونة قبل رفعها لتحسين سرعة التحميل وتوفير استهلاك البيانات.',
        },
        {
          title: 'مرفقات البريد الإلكتروني',
          body: 'تفرض معظم خدمات البريد حداً بين 10 و25 ميجابايت؛ ضغط الصور إلى 1-2 ميجابايت يسهّل إرسالها مباشرة.',
        },
        {
          title: 'إعلانات المتاجر الإلكترونية',
          body: 'اضغط الصور واضبط أبعادها القصوى في خطوة واحدة لتوافق شروط المنصات.',
        },
        {
          title: 'التوثيق والتقارير',
          body: 'حوّل لقطات شاشة PNG إلى JPEG أو WebP عندما يتطلب المستند البقاء تحت حد حجم محدد.',
        },
      ],
      supportedFormatsHeading: 'التنسيقات المدعومة',
      tableHeaders: {
        format: 'التنسيق',
        mime: 'نوع MIME',
        compression: 'الضغط',
        transparency: 'الشفافية',
        note: 'ملاحظة',
      },
      lossyLabel: 'مع فقدان (Lossy)',
      losslessLabel: 'بدون فقدان (Lossless)',
      yesLabel: 'نعم',
      noLabel: 'لا',
      supportedInputFormats: [
        {
          name: 'JPEG',
          mime: 'image/jpeg',
          lossy: true,
          transparency: false,
          note: 'قياسي للصور الفوتوغرافية.',
        },
        {
          name: 'PNG',
          mime: 'image/png',
          lossy: false,
          transparency: true,
          note: 'بدون فقدان، يدعم الشفافية.',
        },
        {
          name: 'WebP',
          mime: 'image/webp',
          lossy: true,
          transparency: true,
          note: 'تنسيق حديث بحجم ملفات صغير.',
        },
        {
          name: 'GIF',
          mime: 'image/gif',
          lossy: false,
          transparency: true,
          note: 'إخراج إطار واحد فقط.',
        },
        {
          name: 'AVIF',
          mime: 'image/avif',
          lossy: true,
          transparency: true,
          note: 'إدخال فقط؛ الإخراج قيد الإضافة.',
        },
      ],
      privacy: {
        heading: 'ملخص الخصوصية',
        paragraphs: [
          'تُحمّل الملفات إلى ذاكرة المتصفح وتُعالج عبر Web Worker على جهازك دون إرسال أي ملف إلى خادم.',
          'لا يجمع الموقع إحصاءات إجمالية إلا بموافقتك، ولا تتضمن الإحصاءات أسماء الملفات أو محتواها.',
          'يمكنك تحديث تفضيلات الموافقة في أي وقت عبر إعدادات الخصوصية وملفات الارتباط في التذييل.',
        ],
      },
      limitations: {
        heading: 'القيود الواجب معرفتها',
        list: [
          'الحد الأقصى لحجم الإدخال: 25 ميجابايت لكل صورة.',
          'الحد الأقصى للبكسلات المفكوكة: 25 مليون بكسل.',
          'إخراج صور GIF المتحركة غير مدعوم؛ يُستخدم الإطار الأول فقط.',
          'إخراج AVIF غير مدعوم حالياً؛ استخدم WebP أو JPEG.',
          'ضغط JPEG وWebP يفقد بعض التفاصيل عند الإعدادات المنخفضة.',
          'إخراج PNG بدون فقدان وقد لا يقلّل حجم ملفات PNG المحسّنة مسبقاً.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل يتم إرسال صورتي إلى خادم؟',
          answer:
            'لا. تُقرأ الصورة في ذاكرة المتصفح وتُضغط بواسطة شيفرة تعمل محلياً على جهازك دون إرسال الملف إلى أي خادم.',
        },
        {
          question: 'ما أقصى حجم ملف يمكنني ضغطه؟',
          answer: 'حتى 25 ميجابايت لكل صورة، ويُتحقق من هذا الحد قبل المعالجة لحماية الذاكرة.',
        },
        {
          question: 'ما تنسيقات الصور المدعومة؟',
          answer:
            'الإدخال: JPG وJPEG وPNG وWebP وGIF وAVIF. الإخراج: JPEG وWebP وPNG. لا تُحفظ حركة GIF ويُخرج إطار واحد فقط.',
        },
        {
          question: 'هل يقلل الضغط من جودة الصورة؟',
          answer:
            'يستخدم JPEG وWebP ضغطاً مع فقدان جزئي عند القيم المنخفضة، بينما يحافظ PNG على الجودة كاملة. اضبط شريط الجودة لموازنة الحجم والوضوح.',
        },
        {
          question: 'هل تعمل هذه الأداة دون اتصال بالإنترنت؟',
          answer:
            'بعد التحميل الأول قد تعمل بعض الأجزاء من ذاكرة المتصفح المؤقتة، لكن الموقع لا يتضمن Service Worker حالياً لذا لا يُضمن العمل دون اتصال.',
        },
        {
          question: 'هل يمكنني ضغط عدة صور دفعة واحدة وتنزيلها في ملف ZIP؟',
          answer:
            'نعم. أضف أي عدد من الصور لتظهر في الشريط السفلي ولوحة Queue العائمة، ثم عدّل الإعدادات لكل الصور أو لصورة واحدة فقط، وبعد الانتهاء حمّل كل الملفات في ملف ZIP واحد.',
        },
        {
          question: 'هل توجد علامات مائية أو تسجيل حساب؟',
          answer: 'لا توجد علامات مائية ولا تسجيل. الأداة مجانية بالكامل ولا تتطلب حساباً.',
        },
        {
          question: 'لماذا أصبح ملف PNG أكبر بعد الضغط؟',
          answer:
            'لأن PNG ضغط بدون فقدان وقد تزيد إعادة الترميز حجم الملف أحياناً. اختر WebP أو JPEG للحصول على حجم أصغر عند عدم الحاجة للشفافية.',
        },
        {
          question: 'ما الفرق بين JPEG وWebP؟',
          answer:
            'ينتج WebP عادةً ملفات أصغر بجودة بصرية مماثلة ويدعم الشفافية، بينما يحظى JPEG بدعم أوسع في البرامج القديمة دون دعم الشفافية.',
        },
        {
          question: 'هل يقلل ضغط الصورة نفسها مرتين من جودتها؟',
          answer:
            'نعم في التنسيقات ذات الفقدان؛ كل إعادة ترميز لملف JPEG أو WebP تفقد قدراً من التفاصيل، لذا ابدأ من الملف الأصلي متى أمكن.',
        },
        {
          question: 'كيف أضغط صورة لتصبح أقل من 100 أو 200 كيلوبايت لنماذج التقديم؟',
          answer:
            'اختر صيغة الإخراج JPEG أو WebP، وحدد أقصى عرض أو ارتفاع (مثل 1280 أو 800 بكسل)، ثم خفّض شريط الجودة تدريجياً حتى يصل الحجم إلى الحد المطلوب دون رفع الصورة لأي خادم.',
        },
        {
          question: 'هل من الآمن ضغط صور جواز السفر أو الهوية بهذه الأداة؟',
          answer:
            'نعم. تتم عملية الضغط بالكامل داخل متصفحك عبر Canvas API وWeb Worker، ولا تُرسل صور الجوازات أو التأشيرات أو طلبات الوظائف إلى أي خادم خارجي.',
        },
      ],
      referencesHeading: 'المراجع',
      references: [
        {
          label: 'MDN: استخدام Canvas API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API',
          note: 'واجهة المتصفح المستخدمة لإعادة ترميز الصور.',
        },
        {
          label: 'MDN: Web Workers',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API',
          note: 'الآلية التي تُبقي المعالجة خارج خيط الواجهة الرئيسي.',
        },
        {
          label: 'دراسة ضغط WebP',
          url: 'https://developers.google.com/speed/webp/docs/webp_study',
          note: 'دراسة تقارن أحجام WebP مقابل JPEG.',
        },
      ],
      relatedWorkflowsHeading: 'الخطوة التالية وأدوات ذات صلة',
      internalLinks: [
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
        { label: 'إزالة خلفية الصور', path: '/remove-background/' },
        { label: 'عن أدوات AHADEX', path: '/about/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'ضغط الصور وتصغير حجمها – AHADEX',
      description:
        'أداة مجانية في المتصفح لضغط وتقليل حجم عدة صور JPG وPNG وWebP دفعة واحدة وتنزيلها ZIP دون رفع الملفات لأي خادم.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم Canvas.',
      featureList: [
        'ضغط وتصغير حجم صور JPG وPNG وWebP وGIF وAVIF دفعة واحدة',
        'معاينة حية ومقارنة قبل وبعد بسلايدر منزلق',
        'تخصيص الصيغة والجودة لكل الصور أو لصورة واحدة فقط',
        'تنزيل فردي أو جميع الصور في ملف ZIP واحد',
        'معالجة محلية بالكامل داخل المتصفح دون تسجيل أو علامة مائية',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'ضغط الصور وتصغير حجمها',
    },
  },
};
