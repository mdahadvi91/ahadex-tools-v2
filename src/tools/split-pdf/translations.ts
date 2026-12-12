/**
 * Localized dictionary for Split PDF across English, Bengali, and Arabic.
 * Kept strictly inside src/tools/split-pdf/ to preserve tool independence.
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

export interface SplitPdfTranslations {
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
    readonly inspectFailedError: string;
    readonly splitFailedError: string;
    readonly encryptedPdfError: string;
    readonly sourcePageLimitError: string;
    readonly everyPageLimitError: string;
    readonly extractLimitError: string;
    readonly pageLimitSummary: string;
    readonly everyPageOverLimitNotice: string;
    readonly pageSingle: string;
    readonly pagePlural: string;
    readonly remove: string;
    readonly splitModeLabel: string;
    readonly extractRangeTitle: string;
    readonly extractRangeDesc: string;
    readonly everyPageTitle: string;
    readonly everyPageDescTemplate: string;
    readonly pagesToExtractLabel: string;
    readonly rangeHelperText: string;
    readonly progressLabel: string;
    readonly splittingButton: string;
    readonly extractButton: string;
    readonly splitIntoSingle: string;
    readonly splitIntoPlural: string;
    readonly downloadAllTemplate: string;
    readonly outputFilesHeading: string;
    readonly extractedLabelTemplate: string;
    readonly pageOfTotalTemplate: string;
    readonly downloadButton: string;
    readonly toastCreatedSingle: string;
    readonly toastCreatedPlural: string;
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
      readonly limit: string;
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

export const SPLIT_PDF_TRANSLATIONS: Record<AppLocale, SplitPdfTranslations> = {
  en: {
    hero: {
      eyebrow: ['Browser-Based Utility', 'Page Range Extractor', 'Local Processing'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Split PDF workspace',
      steps: [
        { number: '01', title: 'Select a PDF', detail: 'Load an unencrypted PDF to count pages' },
        {
          number: '02',
          title: 'Pick Split Mode',
          detail: 'Extract page ranges or burst every page',
        },
        { number: '03', title: 'Download Output', detail: 'Save extracted PDFs locally' },
      ],
    },
    tool: {
      dropzoneHint: 'Select one PDF file up to 50 MB (up to 200 pages)',
      errorTitle: 'Could not process PDF',
      inspectFailedError: 'Could not inspect {fileName}.',
      splitFailedError: 'Could not split this PDF.',
      encryptedPdfError:
        '{fileName} is encrypted or password-protected. Unlock it before splitting.',
      sourcePageLimitError:
        '{fileName} has {pageCount} pages, which exceeds the {maxPages}-page limit for Split PDF.',
      everyPageLimitError:
        'Split every page supports up to {maxPages} pages at once, but {fileName} has {pageCount} pages. Use Custom Page Range (up to {extractLimit} pages) instead.',
      extractLimitError:
        'Selected {selectedCount} pages for extraction, which exceeds the {maxPages}-page limit per output PDF.',
      pageLimitSummary:
        'Limits: up to {sourceMax} source pages · extract up to {extractMax} pages · split every page up to {everyMax} pages',
      everyPageOverLimitNotice:
        'This {pageCount}-page PDF exceeds the {maxPages}-page limit for Split Every Page. Use Custom Page Range to extract up to {extractMax} pages at a time.',
      pageSingle: '{count} page',
      pagePlural: '{count} pages',
      remove: 'Remove',
      splitModeLabel: 'Split mode',
      extractRangeTitle: 'Extract custom page range',
      extractRangeDesc: 'Save up to 100 selected pages (e.g. 1-3, 5) into one clean PDF.',
      everyPageTitle: 'Split every page',
      everyPageDescTemplate: 'Generate {count} standalone 1-page PDF files (up to 50 pages).',
      pagesToExtractLabel: 'Pages to extract (1 to {count})',
      rangeHelperText:
        'Separate pages or ranges with commas (e.g. 1-3, 5). Max 100 selected pages per export.',
      progressLabel: 'Splitting PDF',
      splittingButton: 'Splitting PDF...',
      extractButton: 'Extract Selected Pages',
      splitIntoSingle: 'Split Into {count} PDF',
      splitIntoPlural: 'Split Into {count} PDFs',
      downloadAllTemplate: 'Download all ({count})',
      outputFilesHeading: 'Output files ({count})',
      extractedLabelTemplate: 'Extracted pages ({pages})',
      pageOfTotalTemplate: 'Page {page} of {total}',
      downloadButton: 'Download',
      toastCreatedSingle: 'Created {count} PDF file.',
      toastCreatedPlural: 'Created {count} PDF files.',
      nextWorkflowLinks: [
        { label: 'Merge PDF', path: '/merge-pdf/', hint: 'Recombine extracted pages' },
        { label: 'Compress PDF', path: '/pdf-compressor/', hint: 'Shrink output size' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to split a PDF',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common use cases',
      useCases: USE_CASES,
      supportedFormatHeading: 'Supported document format',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME',
        quality: 'Quality',
        limit: 'Limit',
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
      name: 'Split PDF',
      description:
        'Free browser-based utility to extract custom page ranges or split every PDF page into separate documents locally without uploads.',
      browserRequirements: 'Requires a modern browser with Web File API support.',
      featureList: [
        'Extract custom page ranges (e.g. 1-3, 5)',
        'Split every page into individual PDFs',
        'Instant page count detection',
        'Lossless text and vector preservation',
        'Zero uploads, zero watermarks, no signup',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Split PDF',
    },
  },
  bn: {
    hero: {
      eyebrow: ['ব্রাউজার-ভিত্তিক ইউটিলিটি', 'পৃষ্ঠা এক্সট্র্যাক্টর', 'লোকাল প্রসেসিং'],
      h1: 'PDF স্প্লিট করুন',
      tagline:
        'সরাসরি আপনার ব্রাউজারেই PDF থেকে নির্দিষ্ট পৃষ্ঠার রেঞ্জ বের করুন বা প্রতিটি পৃষ্ঠাকে আলাদা PDF ফাইলে ভাগ করুন।',
      directAnswer:
        'PDF স্প্লিট একটি ফ্রি ব্রাউজার-ভিত্তিক টুল যা কোনো সার্ভারে আপলোড না করেই আপনার ডিভাইসে PDF-এর নির্দিষ্ট পৃষ্ঠা আলাদা করে বা প্রতিটি পৃষ্ঠাকে পৃথক এক-পৃষ্ঠার PDF ডকুমেন্টে রূপান্তর করে।',
      trustSignals: ['আপনার ব্রাউজারে চলে', 'অ্যাকাউন্টের প্রয়োজন নেই', 'কোনো ফাইল আপলোড নেই'],
    },
    wizard: {
      workspaceAria: 'PDF স্প্লিট ওয়ার্কস্পেস',
      steps: [
        { number: '01', title: 'একটি PDF বাছাই করুন', detail: 'পৃষ্ঠা গণনার জন্য একটি PDF লোড করুন' },
        {
          number: '02',
          title: 'স্প্লিট মোড বেছে নিন',
          detail: 'নির্দিষ্ট পৃষ্ঠা নিন বা সব পাতা ভাগ করুন',
        },
        { number: '03', title: 'ফাইল ডাউনলোড করুন', detail: 'আলাদা করা PDF লোকালি সেভ করুন' },
      ],
    },
    tool: {
      dropzoneHint: 'সর্বোচ্চ ৫০ MB ও ২০০ পৃষ্ঠা পর্যন্ত একটি PDF ফাইল বাছাই করুন',
      errorTitle: 'PDF প্রসেস করা যায়নি',
      inspectFailedError: '{fileName} ফাইলটি পড়া যায়নি বা পাসওয়ার্ড-সুরক্ষিত।',
      splitFailedError: 'এই PDF স্প্লিট করা যায়নি। পৃষ্ঠার রেঞ্জ যাচাই করে আবার চেষ্টা করুন।',
      encryptedPdfError: '{fileName} ফাইলটি পাসওয়ার্ড-সুরক্ষিত বা এনক্রিপ্টেড। স্প্লিট করার আগে আনলক করুন।',
      sourcePageLimitError:
        '{fileName}-এ {pageCount}টি পৃষ্ঠা রয়েছে, যা PDF স্প্লিটের সর্বোচ্চ {maxPages} পৃষ্ঠার সীমা অতিক্রম করেছে।',
      everyPageLimitError:
        'প্রতিটি পৃষ্ঠা আলাদা করার মোডে একবারে সর্বোচ্চ {maxPages}টি পৃষ্ঠা সমর্থিত, কিন্তু {fileName}-এ {pageCount}টি পৃষ্ঠা রয়েছে। কাস্টম রেঞ্জ দিয়ে একবারে সর্বোচ্চ {extractLimit}টি পৃষ্ঠা বের করুন।',
      extractLimitError:
        'আলাদা করার জন্য {selectedCount}টি পৃষ্ঠা বাছাই করা হয়েছে, যা প্রতি ফাইলে সর্বোচ্চ {maxPages} পৃষ্ঠার সীমা অতিক্রম করেছে।',
      pageLimitSummary:
        'সীমা: সর্বোচ্চ {sourceMax}টি সোর্স পৃষ্ঠা · কাস্টম এক্সট্র্যাক্ট সর্বোচ্চ {extractMax} পৃষ্ঠা · প্রতিটি পৃষ্ঠা আলাদা সর্বোচ্চ {everyMax} পৃষ্ঠা',
      everyPageOverLimitNotice:
        'এই {pageCount}-পৃষ্ঠার PDF-টি প্রতিটি পৃষ্ঠা আলাদা করার {maxPages}-পৃষ্ঠার সীমা অতিক্রম করেছে। একবারে সর্বোচ্চ {extractMax}টি পৃষ্ঠা নিতে কাস্টম রেঞ্জ ব্যবহার করুন।',
      pageSingle: '{count} পৃষ্ঠা',
      pagePlural: '{count} পৃষ্ঠা',
      remove: 'সরান',
      splitModeLabel: 'স্প্লিট মোড',
      extractRangeTitle: 'নির্দিষ্ট পৃষ্ঠার রেঞ্জ বের করুন',
      extractRangeDesc: 'বাছাই করা সর্বোচ্চ ১০০টি পৃষ্ঠা (যেমন 1-3, 5) একটি পরিচ্ছন্ন PDF-এ সেভ করুন।',
      everyPageTitle: 'প্রতিটি পৃষ্ঠা আলাদা করুন',
      everyPageDescTemplate: '{count}টি স্বতন্ত্র ১-পৃষ্ঠার PDF ফাইল তৈরি করুন (সর্বোচ্চ ৫০ পৃষ্ঠা)।',
      pagesToExtractLabel: 'আলাদা করার পৃষ্ঠা (১ থেকে {count})',
      rangeHelperText:
        'কমা ও হাইফেন দিয়ে পৃষ্ঠা বা রেঞ্জ লিখুন (উদাহরণ: 1-3, 5)। প্রতি ফাইলে সর্বোচ্চ ১০০ পৃষ্ঠা।',
      progressLabel: 'PDF স্প্লিট করা হচ্ছে',
      splittingButton: 'স্প্লিট করা হচ্ছে...',
      extractButton: 'বাছাই করা পৃষ্ঠা আলাদা করুন',
      splitIntoSingle: '{count}টি PDF-এ ভাগ করুন',
      splitIntoPlural: '{count}টি PDF-এ ভাগ করুন',
      downloadAllTemplate: 'সব ডাউনলোড করুন ({count})',
      outputFilesHeading: 'আউটপুট ফাইলসমূহ ({count})',
      extractedLabelTemplate: 'আলাদা করা পৃষ্ঠা ({pages})',
      pageOfTotalTemplate: 'পৃষ্ঠা {page} / {total}',
      downloadButton: 'ডাউনলোড',
      toastCreatedSingle: '{count}টি PDF ফাইল তৈরি হয়েছে।',
      toastCreatedPlural: '{count}টি PDF ফাইল তৈরি হয়েছে।',
      nextWorkflowLinks: [
        { label: 'PDF মার্জ করুন', path: '/merge-pdf/', hint: 'আলাদা পাতাগুলো জোড়া দিন' },
        { label: 'PDF কমপ্রেস করুন', path: '/pdf-compressor/', hint: 'ফাইলের ওজন কমান' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'এই টুলটি কী কাজ করে',
          paragraphs: [
            'PDF স্প্লিট আপনার নির্বাচিত PDF ফাইলটি ব্রাউজারের লোকাল মেমোরিতে লোড করে, সাথে সাথে মোট পৃষ্ঠা সংখ্যা শনাক্ত করে এবং ডকুমেন্ট ভাগ করার দুটি সুনির্দিষ্ট সুবিধা দেয়: নির্দিষ্ট পৃষ্ঠা বা রেঞ্জ বের করে একটি নতুন PDF তৈরি করা, অথবা প্রতিটি পৃষ্ঠাকে আলাদা এক-পৃষ্ঠার PDF ফাইলে রূপান্তর করা।',
            'সব পৃষ্ঠা আলাদা করার কাজ pdf-lib দিয়ে আপনার ব্রাউজার ট্যাবের ভেতরেই সম্পন্ন হয়। আপনার ডকুমেন্ট কখনোই কোনো সার্ভারে পাঠানো হয় না, ফলে ব্যক্তিগত রিপোর্ট, ইনভয়েস, চুক্তি ও পরিচয়পত্রের নথির জন্য এটি সম্পূর্ণ নিরাপদ।',
          ],
          list: [
            'মোড ১ — কাস্টম পৃষ্ঠা বের করা: "1-3, 5, 8-10" লিখে একটি পরিচ্ছন্ন PDF তৈরি করুন',
            'মোড ২ — প্রতিটি পৃষ্ঠা আলাদা করা: মূল ফাইলের প্রতিটি পৃষ্ঠার জন্য পৃথক PDF তৈরি করুন',
            'PDF নির্বাচন করার সাথে সাথেই মোট পৃষ্ঠা সংখ্যা দেখায়',
            'মূল টেক্সট সিলেকশন, ভেক্টর আকার, ফন্ট ও পৃষ্ঠার মাপ অক্ষুণ্ণ রাখে',
            'একটি একটি করে বা সব তৈরি ফাইল একসাথে ডাউনলোড করার সুবিধা',
            'ওয়াটারমার্ক বা সাইনআপ ছাড়াই সর্বোচ্চ ৫০ MB পর্যন্ত PDF সমর্থন করে',
          ],
        },
        {
          heading: 'পৃষ্ঠার রেঞ্জ দিয়ে আলাদা করার প্রক্রিয়া',
          paragraphs: [
            'কাস্টম রেঞ্জ বের করতে ১-ভিত্তিক পৃষ্ঠা নম্বর কমা ও হাইফেন দিয়ে লিখুন। যেমন, "1-4" লিখলে ১ থেকে ৪ নম্বর পৃষ্ঠা ধারাবাহিকভাবে আলাদা হবে। "2, 5-7, 10" লিখলে ২, ৫, ৬, ৭ এবং ১০ নম্বর পৃষ্ঠা নিয়ে ৫-পৃষ্ঠার একটি নতুন PDF তৈরি হবে।',
            'pdf-lib চালানোর আগে পার্সার আপনার ফাইলের মোট পৃষ্ঠা সংখ্যার সাথে প্রতিটি নম্বর ও রেঞ্জ যাচাই করে নেয়। সীমার বাইরের নম্বর, উল্টো রেঞ্জ যেমন "8-3" বা ভুল অক্ষর থাকলে নষ্ট ফাইলের বদলে পরিষ্কার সতর্কবার্তা দেখানো হয়।',
            'স্প্লিট করার সময় কেবল নির্বাচিত পৃষ্ঠার অবজেক্ট ও সংশ্লিষ্ট ফন্ট বা ছবি গন্তব্য PDF-এ কপি হয়, তাই ফাইলটি হালকা ও নির্ভুল থাকে।',
          ],
        },
        {
          heading: 'কখন রেঞ্জ বের করবেন আর কখন সব পাতা ভাগ করবেন',
          paragraphs: [
            'যখন ৪০ পৃষ্ঠার কোনো চুক্তিপত্র, বার্ষিক প্রতিবেদন বা স্ক্যান করা স্টেটমেন্ট থেকে কেবল প্রয়োজনীয় কয়েকটি পাতা সহকর্মীকে পাঠানো বা কোনো ফর্ম পোর্টালে আপলোড করতে হয়, তখন কাস্টম রেঞ্জ এক্সট্র্যাক্ট বেছে নিন।',
            'আর যখন স্ক্যানার ১০টি আলাদা রসিদ, শিপিং লেবেল বা ওয়ার্কশিট এক ফাইলে স্ক্যান করে ফেলেছে এবং প্রতিটি পাতা আলাদা ফাইল হিসেবে সংরক্ষণ করতে চান, তখন প্রতিটি পৃষ্ঠা আলাদা করার মোড ব্যবহার করুন।',
          ],
        },
        {
          heading: 'মার্জ PDF ও PDF কমপ্রেসরের সাথে সমন্বিত ব্যবহার',
          paragraphs: [
            'অনেক সময় দুটি আলাদা PDF থেকে অপ্রয়োজনীয় পাতা বাদ দিয়ে বাকি অংশগুলো একসাথে জোড়া দিতে হয়। প্রতিটি ফাইল থেকে দরকারি পাতাগুলো এখানে আলাদা করে নিন, তারপর মার্জ PDF টুলে গিয়ে পছন্দের ক্রমে একটি ফাইল বানিয়ে নিন।',
            'আলাদা করা ফাইলে অতিরিক্ত মেটাডেটা থাকলে পরবর্তীতে PDF কমপ্রেসর টুলের মাধ্যমে ফাইল সাইজ আরও কমিয়ে নিতে পারবেন।',
          ],
        },
        {
          heading: 'গোপনীয়তা ও লোকাল ব্রাউজার প্রসেসিং',
          paragraphs: [
            'ব্যাংক স্টেটমেন্ট, ট্যাক্স ফর্ম, স্বাক্ষরিত HR নথি ও শিক্ষার্থীর ট্রান্সক্রিপ্টে সংবেদনশীল তথ্য থাকে। মাত্র দুটি পাতা আলাদা করার জন্য পুরো ফাইল রিমোট সার্ভারে আপলোড করলে অকারণে গোপন তথ্য ঝুঁকির মুখে পড়ে।',
            'AHADEX টুলস সরাসরি আপনার ডিভাইস থেকে ব্রাউজার মেমোরিতে ফাইল পড়ে এবং লোকালি পৃষ্ঠাগুলো আলাদা করে। কোনো বাইট আপনার ফোন বা কম্পিউটার ছাড়ে না এবং ট্যাব বন্ধ করলেই মেমোরি পরিষ্কার হয়ে যায়।',
          ],
        },
        {
          heading: 'প্রযুক্তিগত সীমাবদ্ধতা ও এনক্রিপ্টেড PDF',
          paragraphs: [
            'PDF স্প্লিট সর্বোচ্চ ৫০ MB পর্যন্ত পাসওয়ার্ডবিহীন স্ট্যান্ডার্ড PDF সমর্থন করে। পাসওয়ার্ড-সুরক্ষিত বা এনক্রিপ্টেড PDF আনলক না করা পর্যন্ত পাতা কপি করা যায় না।',
            'খুব বড় ডকুমেন্টে (যেমন ১০০+ পৃষ্ঠা) সব পাতা একসাথে ডাউনলোড করলে ব্রাউজার একাধিক ডাউনলোডের অনুমতি চাইতে পারে; যেকোনো পৃষ্ঠার পাশের ডাউনলোড বোতাম সবসময় নির্ভরযোগ্যভাবে কাজ করে।',
          ],
        },
        {
          heading: 'সাধারণ স্প্লিটিং সমস্যার সমাধান',
          paragraphs: [
            'পৃষ্ঠার রেঞ্জ মোট পাতার চেয়ে বেশি হলে, উল্টো রেঞ্জ দিলে বা ফাইল পাসওয়ার্ড-সুরক্ষিত থাকলে স্প্লিট ত্রুটি দেখা দেয়।',
            'ফাইলের কার্ডে প্রদর্শিত মোট পৃষ্ঠা সংখ্যা দেখে রেঞ্জ ঠিক করা এবং একাধিক ফাইলের জন্য ZIP ডাউনলোড ব্যবহার করলে কাজ দ্রুত শেষ হয়।',
          ],
          list: [
            'অকার্যকর পৃষ্ঠা রেঞ্জ ত্রুটি: "8-3" বা শূন্যের বদলে ১-ভিত্তিক ঊর্ধ্বক্রম রেঞ্জ যেমন "1-3, 5" লিখুন।',
            'পাসওয়ার্ড-সুরক্ষিত PDF প্রত্যাখ্যাত হলে: স্প্লিট করার আগে এনক্রিপ্টেড ফাইল আনলক করে নিন।',
            'ব্রাউজার একাধিক ডাউনলোড আটকে দিলে: সব পাতা এক ফাইলে পেতে "ZIP ডাউনলোড" বোতাম ব্যবহার করুন।',
            '৫০ MB সীমা অতিক্রম করলে: বড় ডকুমেন্ট লোকালি ছোট অংশে ভাগ করে প্রসেস করুন।',
          ],
        },
      ],
      howItWorksHeading: 'যেভাবে PDF স্প্লিট করবেন',
      howItWorks: [
        {
          step: 1,
          title: 'একটি PDF ডকুমেন্ট বাছাই করুন',
          body: 'ড্রপজোনে PDF ফাইল ড্রপ করুন বা ডিভাইস থেকে বাছাই করুন। ওয়ার্কস্পেস স্বয়ংক্রিয়ভাবে মোট পৃষ্ঠা সংখ্যা শনাক্ত করবে।',
        },
        {
          step: 2,
          title: 'স্প্লিট মোড নির্বাচন করুন',
          body: 'কাস্টম পৃষ্ঠার রেঞ্জ (যেমন 1-3, 5) অথবা প্রতিটি পৃষ্ঠাকে আলাদা এক-পৃষ্ঠার PDF করার অপশন বেছে নিন।',
        },
        {
          step: 3,
          title: 'আলাদা ও ডাউনলোড করুন',
          body: 'বাছাই করা পৃষ্ঠা আলাদা করতে বাটনে ক্লিক করুন এবং লোকাল মেমোরিতে তৈরি ফাইলগুলো সাথে সাথে ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'সাধারণ ব্যবহারের ক্ষেত্র',
      useCases: [
        {
          title: 'স্বাক্ষরের পাতা আলাদা করা',
          body: 'সম্পূর্ণ চুক্তি না পাঠিয়ে বহু-পৃষ্ঠার নথি থেকে শুধু চূড়ান্ত স্বাক্ষর বা নোটারি অংশের পাতাটি বের করে নিন।',
        },
        {
          title: 'একসাথে স্ক্যান করা রসিদ ভাগ করা',
          body: 'খরচের হিসাবের জন্য এক ফাইলে স্ক্যান করা একাধিক রসিদ বা ইনভয়েসকে প্রতিটি আলাদা PDF ফাইলে রূপান্তর করুন।',
        },
        {
          title: 'পোর্টালের জন্য বড় রিপোর্ট ছাঁটাই করা',
          body: 'অনলাইন পোর্টালের সাইজ সীমার মধ্যে থাকতে কেবল প্রয়োজনীয় আর্থিক সারণি বা সারসংক্ষেপের পাতাগুলো রাখুন।',
        },
        {
          title: 'প্রিন্টযোগ্য ওয়ার্কশিট বের করা',
          body: 'বড় পাঠ্যবইয়ের PDF থেকে শুধু নির্বাচিত অধ্যায় বা অনুশীলনীর পাতা আলাদা করুন।',
        },
      ],
      supportedFormatHeading: 'সমর্থিত ডকুমেন্ট ফরম্যাট',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        quality: 'মান',
        limit: 'সীমা',
      },
      losslessLabel: 'মান অক্ষুণ্ণ (Lossless)',
      supportedInputFormats: [
        {
          name: 'PDF',
          mime: 'application/pdf',
          note: 'সর্বোচ্চ ৫০ MB পর্যন্ত পাসওয়ার্ডবিহীন স্ট্যান্ডার্ড PDF ডকুমেন্ট।',
        },
      ],
      privacy: {
        heading: 'গোপনীয়তার সারসংক্ষেপ',
        paragraphs: [
          'PDF স্প্লিট কঠোরভাবে আপনার ব্রাউজারের লোকাল মেমোরিতে কাজ করে। কোনো পৃষ্ঠা, ফাইলের নাম বা নথি আপনার ডিভাইসের বাইরে যায় না।',
          'ফাইল সরিয়ে ফেললে বা ব্রাউজার ট্যাব বন্ধ করলে মেমোরির সব ডেটা তৎক্ষণাৎ মুক্ত হয়ে যায়।',
        ],
      },
      limitations: {
        heading: 'প্রযুক্তিগত সীমাবদ্ধতা',
        list: [
          'সর্বোচ্চ ফাইলের সাইজ: প্রতি PDF ডকুমেন্টে ৫০ MB (সর্বোচ্চ ২০০ পৃষ্ঠা)।',
          'পাসওয়ার্ড-সুরক্ষিত বা এনক্রিপ্টেড PDF স্প্লিট করার আগে আনলক করতে হবে।',
          'প্রতিটি পৃষ্ঠা আলাদা করার মোডে সর্বোচ্চ ৫০ পৃষ্ঠা এবং কাস্টম রেঞ্জে প্রতি ফাইলে সর্বোচ্চ ১০০ পৃষ্ঠা অনুমোদিত।',
          'মূল পূর্ণ ফাইলের ক্রিপ্টোগ্রাফিক সিগনেচার আলাদা করা অংশে সংরক্ষিত থাকে না।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
      faq: [
        {
          question: 'স্প্লিট করার সময় কি আমার PDF ফাইল সার্ভারে পাঠানো হয়?',
          answer:
            'না। PDF পড়া, পেজ ট্রি পার্স করা এবং আলাদা আউটপুট ফাইল তৈরি সম্পূর্ণভাবে আপনার ব্রাউজার ট্যাবের ভেতরেই হয়।',
        },
        {
          question: 'কাস্টম পৃষ্ঠার রেঞ্জ কীভাবে লিখব?',
          answer:
            '১-ভিত্তিক পৃষ্ঠা নম্বর কমা ও হাইফেন দিয়ে লিখুন, যেমন "1-3, 5, 8-10"। পুনরাবৃত্ত পৃষ্ঠা স্বয়ংক্রিয়ভাবে বাদ যায় এবং মোট পৃষ্ঠার সাথে যাচাই করা হয়।',
        },
        {
          question: 'আমি কি একটি PDF-এর প্রতিটি পৃষ্ঠাকে আলাদা এক-পৃষ্ঠার ফাইলে ভাগ করতে পারব?',
          answer:
            'হ্যাঁ। "প্রতিটি পৃষ্ঠা আলাদা করুন" অপশন বেছে নিলে প্রতিটি পাতা স্বতন্ত্র PDF ডাউনলোড হিসেবে তৈরি হবে।',
        },
        {
          question: 'স্প্লিট করলে কি টেক্সটের স্পষ্টতা বা ছবির মান কমে যায়?',
          answer:
            'না। পৃষ্ঠা এবং রিসোর্সগুলো মূল মানে কাঠামোগতভাবে কপি হয়, তাই সিলেক্টযোগ্য টেক্সট, ফন্ট ও ভেক্টর অটুট থাকে।',
        },
        {
          question: 'সর্বোচ্চ কত বড় PDF ফাইল স্প্লিট করা যাবে?',
          answer:
            'আমাদের ব্রাউজার মেমোরি সুরক্ষা নীতি অনুযায়ী প্রতিটি PDF ডকুমেন্ট সর্বোচ্চ ৫০ MB পর্যন্ত স্প্লিট করা যায়।',
        },
        {
          question: 'পাসওয়ার্ড-সুরক্ষিত PDF থেকে কি পাতা বের করা যায়?',
          answer:
            'না। ডিক্রিপ্ট না করে এনক্রিপ্টেড PDF-এর পেজ অবজেক্ট কপি করা যায় না, তাই আগে পাসওয়ার্ড সরিয়ে নিতে হবে।',
        },
        {
          question: 'কোনো ওয়াটারমার্ক বা পৃষ্ঠা বের করার সংখ্যায় সীমা আছে কি?',
          answer:
            'কোনো ওয়াটারমার্ক বা দৈনিক কোটা নেই। ব্রাউজার মেমোরি সুরক্ষিত রাখতে প্রতি সোর্স PDF-এ সর্বোচ্চ ২০০ পৃষ্ঠা, কাস্টম রেঞ্জে সর্বোচ্চ ১০০ পৃষ্ঠা এবং প্রতিটি পৃষ্ঠা আলাদা মোডে সর্বোচ্চ ৫০ পৃষ্ঠা সমর্থিত।',
        },
        {
          question: 'PDF স্প্লিট কি ইন্টারনেট ছাড়া অফলাইনে কাজ করে?',
          answer:
            'এই সাইটটি সার্ভিস ওয়ার্কার ক্যাশে ব্যবহার না করায় পেজটি প্রথমবার লোড করতে ইন্টারনেট লাগে। একবার লোড হলে কোনো নেটওয়ার্ক রিকোয়েস্ট ছাড়াই লোকালি স্প্লিট চলে, তবে অফলাইন রিলোড নিশ্চিত নয়।',
        },
      ],
      referencesHeading: 'তথ্যসূত্র',
      references: [
        {
          label: 'ISO 32000-1 PDF পেজ ট্রি স্পেসিফিকেশন',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'PDF পেজ ডিকশনারি ও পেজ অ্যাট্রিবিউট কীভাবে কাজ করে তার মানদণ্ড।',
        },
        {
          label: 'MDN: Blob ও Object URL',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static',
          note: 'আলাদা করা PDF ফাইলগুলো তাৎক্ষণিক ব্রাউজার ডাউনলোডের জন্য ব্যবহৃত হয়।',
        },
      ],
      relatedWorkflowsHeading: 'পরবর্তী ধাপ ও সম্পর্কিত টুলস',
      internalLinks: [
        { label: 'PDF মার্জ করুন', path: '/merge-pdf/' },
        { label: 'PDF কমপ্রেসর', path: '/pdf-compressor/' },
        { label: 'ইমেজ থেকে PDF', path: '/image-to-pdf/' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'PDF স্প্লিট',
      description:
        'আপলোড ছাড়াই সরাসরি ব্রাউজারে নির্দিষ্ট পৃষ্ঠার রেঞ্জ আলাদা করা বা প্রতিটি পৃষ্ঠাকে পৃথক PDF ফাইলে ভাগ করার ফ্রি টুল।',
      browserRequirements: 'Web File API সমর্থন করে এমন একটি আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'কাস্টম পৃষ্ঠার রেঞ্জ আলাদা করুন (যেমন 1-3, 5)',
        'প্রতিটি পৃষ্ঠাকে স্বতন্ত্র PDF ফাইলে ভাগ করুন',
        'তাৎক্ষণিক পৃষ্ঠা সংখ্যা শনাক্তকরণ',
        'মান অক্ষুণ্ণ রেখে টেক্সট ও ভেক্টর সংরক্ষণ',
        'জিরো আপলোড, জিরো ওয়াটারমার্ক ও সাইনআপ ছাড়া ব্যবহার',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'PDF স্প্লিট করুন',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أداة تعمل بالمتصفح', 'استخراج نطاق الصفحات', 'معالجة محلية'],
      h1: 'تقسيم ملف PDF',
      tagline:
        'استخرج نطاقات صفحات مخصصة أو قسّم كل صفحة من ملف PDF إلى ملفات مستقلة مباشرة داخل متصفحك.',
      directAnswer:
        'أداة تقسيم PDF هي أداة متصفح مجانية تستخرج نطاقات صفحات محددة إلى ملف PDF مستقل أو تفصل كل صفحة إلى مستند PDF أحادي الصفحة محلياً على جهازك دون رفع أي ملفات.',
      trustSignals: ['تعمل داخل متصفحك', 'لا تتطلب حساباً', 'بدون رفع ملفات'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل تقسيم PDF',
      steps: [
        { number: '01', title: 'اختر ملف PDF', detail: 'حمّل ملفاً غير مشفر لحساب صفحاته' },
        {
          number: '02',
          title: 'حدد وضع التقسيم',
          detail: 'استخرج نطاقاً معيناً أو افصل كل صفحة',
        },
        { number: '03', title: 'نزّل المخرجات', detail: 'احفظ ملفات PDF المستخرجة محلياً' },
      ],
    },
    tool: {
      dropzoneHint: 'اختر ملف PDF واحداً بحجم يصل إلى 50 ميجابايت (حتى 200 صفحة)',
      errorTitle: 'تعذّرت معالجة ملف PDF',
      inspectFailedError: 'تعذّر فحص {fileName} أو قد يكون محمياً بكلمة مرور.',
      splitFailedError: 'تعذّر تقسيم ملف PDF هذا. يرجى التحقق من نطاق الصفحات.',
      encryptedPdfError: 'الملف {fileName} مشفّر أو محمي بكلمة مرور. يرجى فك قفله قبل التقسيم.',
      sourcePageLimitError:
        'يحتوي {fileName} على {pageCount} صفحة، مما يتجاوز الحد الأقصى البالغ {maxPages} صفحة لتقسيم PDF.',
      everyPageLimitError:
        'يدعم تقسيم كل صفحة حتى {maxPages} صفحة دفعة واحدة، بينما يحتوي {fileName} على {pageCount} صفحة. استخدم نطاق الصفحات المخصص (حتى {extractLimit} صفحة) بدلاً من ذلك.',
      extractLimitError:
        'تم تحديد {selectedCount} صفحة للاستخراج، مما يتجاوز الحد الأقصى البالغ {maxPages} صفحة لكل ملف ناتج.',
      pageLimitSummary:
        'الحدود: حتى {sourceMax} صفحة مصدر · استخراج حتى {extractMax} صفحة · تقسيم كل صفحة حتى {everyMax} صفحة',
      everyPageOverLimitNotice:
        'يتجاوز هذا المستند المكوّن من {pageCount} صفحة حد {maxPages} صفحة لوضع تقسيم كل صفحة. استخدم استخراج النطاق المخصص لتحديد حتى {extractMax} صفحة.',
      pageSingle: 'صفحة واحدة ({count})',
      pagePlural: '{count} صفحات',
      remove: 'إزالة',
      splitModeLabel: 'وضع التقسيم',
      extractRangeTitle: 'استخراج نطاق صفحات مخصص',
      extractRangeDesc: 'احفظ حتى 100 صفحة محددة (مثل 1-3, 5) في ملف PDF واحد منسق.',
      everyPageTitle: 'تقسيم كل صفحة على حدة',
      everyPageDescTemplate: 'أنشئ {count} ملف PDF مستقلاً من صفحة واحدة (حتى 50 صفحة).',
      pagesToExtractLabel: 'الصفحات المراد استخراجها (من 1 إلى {count})',
      rangeHelperText:
        'افصل بين أرقام الصفحات أو النطاقات بفاصلة (مثال: 1-3, 5). بحد أقصى 100 صفحة مستخرجة.',
      progressLabel: 'جارٍ تقسيم ملف PDF',
      splittingButton: 'جارٍ التقسيم...',
      extractButton: 'استخراج الصفحات المحددة',
      splitIntoSingle: 'تقسيم إلى ملف PDF ({count})',
      splitIntoPlural: 'تقسيم إلى {count} ملفات PDF',
      downloadAllTemplate: 'تنزيل الكل ({count})',
      outputFilesHeading: 'الملفات الناتجة ({count})',
      extractedLabelTemplate: 'الصفحات المستخرجة ({pages})',
      pageOfTotalTemplate: 'الصفحة {page} من {total}',
      downloadButton: 'تنزيل',
      toastCreatedSingle: 'تم إنشاء ملف PDF ({count}).',
      toastCreatedPlural: 'تم إنشاء {count} ملفات PDF.',
      nextWorkflowLinks: [
        { label: 'دمج ملفات PDF', path: '/merge-pdf/', hint: 'تجميع الصفحات المستخرجة' },
        { label: 'ضغط ملف PDF', path: '/pdf-compressor/', hint: 'تصغير حجم الملف الناتج' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'ماذا تفعل هذه الأداة',
          paragraphs: [
            'تقوم أداة تقسيم PDF بتحميل ملف PDF المحدد داخل ذاكرة المتصفح، وتقرأ عدد الصفحات الدقيق فوراً، وتمنحك طريقتين مركزتين لتقسيم المستند: استخراج مجموعة مخصصة من الصفحات إلى ملف PDF جديد، أو فصل كل صفحة إلى ملف PDF مستقل.',
            'تتم جميع عمليات استخراج الصفحات على جانب العميل باستخدام مكتبة pdf-lib داخل علامة تبويب المتصفح. ولا يُنقل مستندك أبداً إلى أي خادم، مما يجعله آمناً للتقارير الخاصة والفواتير والعقود والوثائق الرسمية.',
          ],
          list: [
            'الوضع الأول — استخراج صفحات مخصصة: أدخل نطاقات مثل "1-3, 5, 8-10" لإنشاء ملف PDF واحد نظيف',
            'الوضع الثاني — تقسيم كل صفحة: إنشاء ملف PDF فردي لكل صفحة في المستند الأصلي',
            'فحص فوري لعدد الصفحات بمجرد اختيار ملف PDF',
            'يحافظ على تحديد النصوص والأشكال المتجهة والخطوط وأبعاد الصفحات دون فقدان',
            'تنزيل الصفحات بشكل فردي أو تنزيل جميع الملفات الناتجة دفعة واحدة',
            'يدعم ملفات PDF حتى 50 ميجابايت دون علامات مائية أو تسجيل حساب',
          ],
        },
        {
          heading: 'كيف يعمل استخراج نطاق الصفحات',
          paragraphs: [
            'عند استخراج نطاق مخصص، أدخل أرقام الصفحات بدءاً من الرقم 1 مفصولة بفواصل أو شرطات. على سبيل المثال، إدخال "1-4" يستخرج الصفحات من 1 إلى 4 بالترتيب. وإدخال "2, 5-7, 10" ينشئ ملف PDF من 5 صفحات يحتوي على الصفحات 2 و5 و6 و7 و10.',
            'قبل تشغيل مكتبة pdf-lib، يتحقق المحلل من كل رقم ونطاق مقابل إجمالي عدد صفحات ملفك. وتُعرض رسالة تحقق واضحة عند إدخال أرقام خارج النطاق أو نطاقات معكوسة مثل "8-3" بدلاً من إنتاج ملف معطوب.',
            'أثناء التقسيم، تُنسخ فقط شجرة الصفحات المحددة والخطوط والصور المرتبطة بها إلى ملف الوجهة، مما يحافظ على خفة ودقة الملف الناتج.',
          ],
        },
        {
          heading: 'متى تستخرج نطاقاً ومتى تقسّم كل صفحة',
          paragraphs: [
            'اختر استخراج النطاق المخصص عندما يحتوي عقد من 40 صفحة أو تقرير سنوي على صفحات قليلة فقط تحتاج إلى إرسالها لزميل أو رفعها لبوابة إلكترونية.',
            'واختر تقسيم كل صفحة عندما يجمع الماسح الضوئي عدة إيصالات أو ملصقات شحن في ملف واحد وتريد حفظ كل ورقة في ملف مستقل.',
          ],
        },
        {
          heading: 'استخدام تقسيم PDF مع دمج PDF وضغط PDF',
          paragraphs: [
            'تتطلب كثير من الأعمال حذف صفحات زائدة من ملفين ثم جمع الأجزاء المتبقية. استخدم أداة تقسيم PDF لاستخراج الصفحات المطلوبة فقط من كل ملف، ثم انتقل إلى أداة دمج PDF لتجميع الملف النهائي بالترتيب الذي تريده.',
            'وإذا احتوى الملف المستخرج على بيانات تعريف متبقية، يمكنك تمريره لاحقاً عبر أداة ضغط PDF.',
          ],
        },
        {
          heading: 'الخصوصية والمعالجة المحلية داخل المتصفح',
          paragraphs: [
            'غالباً ما تحتوي كشوف الحسابات البنكية والإقرارات الضريبية ووثائق الموارد البشرية والشهادات على بيانات سرية بجانب صفحات لا ترغب في مشاركتها. ويعرّض رفع الملف الكامل إلى خادم بعيد بقية المستند للخطر دون داعٍ.',
            'تقرأ أدوات AHADEX الملف مباشرة من جهازك إلى ذاكرة المتصفح وتعزل الصفحات المطلوبة محلياً. ولا تغادر أي بايتات حاسوبك أو هاتفك، ويتم تفريغ الذاكرة فور إغلاق التبويب.',
          ],
        },
        {
          heading: 'الحدود التقنية وملفات PDF المشفرة',
          paragraphs: [
            'تدعم أداة تقسيم PDF الملفات القياسية غير المشفرة حتى حجم 50 ميجابايت. ولا يمكن نسخ أشجار صفحات الملفات المحمية بكلمة مرور قبل إزالة الحماية.',
            'عند تقسيم كل صفحة من مستند كبير جداً (مثل 100 صفحة فأكثر)، قد يطلب المتصفح إذناً لتنزيل ملفات متعددة تلقائياً؛ بينما تعمل أزرار التنزيل الفردية بجانب كل صفحة بموثوقية دائمة.',
          ],
        },
        {
          heading: 'حل مشكلات تقسيم PDF الشائعة',
          paragraphs: [
            'تحدث معظم أخطاء التقسيم عندما يتجاوز نطاق الصفحات إجمالي المستند، أو يحتوي على حدود معكوسة، أو يكون الملف محمياً بكلمة مرور.',
            'مراجعة عدد الصفحات الظاهر في بطاقة الملف واستخدام خيار تنزيل ZIP للمخرجات المتعددة يحل أغلب العقبات فوراً.',
          ],
          list: [
            'خطأ نطاق الصفحات غير صالح: استخدم أرقاماً تصاعدية تبدأ من 1 مثل "1-3, 5" وتجنّب الصيغ المعكوسة مثل "8-3".',
            'رفض الملف المحمي بكلمة مرور: افتح قفل التشفير أولاً ليتمكن المتصفح من قراءة شجرة الصفحات.',
            'حظر التنزيلات المتعددة بالمتصفح: اضغط على زر تنزيل ZIP لحفظ جميع الصفحات المقسمة في أرشيف واحد.',
            'الملف يتجاوز 50 ميجابايت: قسّم المستند الضخم إلى أجزاء أصغر قبل معالجته هنا.',
          ],
        },
      ],
      howItWorksHeading: 'كيفية تقسيم ملف PDF',
      howItWorks: [
        {
          step: 1,
          title: 'اختر مستند PDF',
          body: 'اسحب ملف PDF إلى منطقة الإفلات أو اختره من جهازك، وسيتعرف محرر العمل على عدد الصفحات تلقائياً.',
        },
        {
          step: 2,
          title: 'اختر وضع التقسيم',
          body: 'حدد استخراج نطاق صفحات مخصص (مثل 1-3, 5) أو تقسيم كل صفحة إلى ملفات PDF مستقلة.',
        },
        {
          step: 3,
          title: 'استخرج وحمّل الملفات',
          body: 'اضغط على زر التقسيم لإنشاء المستندات المستخرجة في الذاكرة المحلية وتنزيلها فوراً.',
        },
      ],
      useCasesHeading: 'حالات استخدام شائعة',
      useCases: [
        {
          title: 'استخراج صفحات التوقيع',
          body: 'اسحب صفحة التوقيع الأخيرة أو التصديق من اتفاقية متعددة الصفحات دون إرسال العقد الكامل.',
        },
        {
          title: 'فصل الإيصالات الممسوحة ضوئياً',
          body: 'قسّم حزمة المسح الضوئي متعددة الصفحات إلى ملف PDF مستقل لكل إيصال أو فاتورة.',
        },
        {
          title: 'تقليص التقارير الكبيرة للبوابات',
          body: 'احتفظ بالجداول المالية أو الملخص التنفيذي فقط للبقاء ضمن حدود حجم الملف المطلوبة.',
        },
        {
          title: 'عزل أوراق العمل القابلة للطباعة',
          body: 'استخرج فصول الواجبات أو أوراق الحلول المحددة من كتب PDF الطويلة.',
        },
      ],
      supportedFormatHeading: 'تنسيق المستندات المدعوم',
      tableHeaders: {
        format: 'التنسيق',
        mime: 'نوع MIME',
        quality: 'الجودة',
        limit: 'الحد الأقصى',
      },
      losslessLabel: 'بدون فقدان للجودة',
      supportedInputFormats: [
        {
          name: 'PDF',
          mime: 'application/pdf',
          note: 'مستندات PDF القياسية غير المشفرة حتى 50 ميجابايت.',
        },
      ],
      privacy: {
        heading: 'ملخص الخصوصية',
        paragraphs: [
          'تعالج أداة تقسيم PDF ملفك حصرياً داخل الذاكرة المحلية للمتصفح. ولا تغادر أي صفحات أو أسماء ملفات جهازك.',
          'عند إزالة الملف أو إغلاق علامة التبويب، تتحرر الذاكرة المستخدمة فوراً.',
        ],
      },
      limitations: {
        heading: 'القيود التقنية',
        list: [
          'الحد الأقصى لحجم الملف: 50 ميجابايت لكل مستند PDF (وحتى 200 صفحة للملف الواحد).',
          'يجب فك قفل ملفات PDF المشفرة أو المحمية بكلمة مرور قبل تقسيمها.',
          'يدعم وضع تقسيم كل صفحة حتى 50 صفحة دفعة واحدة، كما يدعم الاستخراج المخصص حتى 100 صفحة لكل ملف ناتج.',
          'التوقيعات التشفيرية للملف الأصلي الكامل لا تستمر في الأجزاء المستخرجة.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل يتم إرسال ملفات PDF الخاصة بي إلى خادم عند التقسيم؟',
          answer:
            'لا. تتم قراءة الملف وتحليل شجرة الصفحات وإنشاء الملفات المقسّمة بالكامل داخل علامة تبويب المتصفح على جهازك.',
        },
        {
          question: 'كيف أكتب نطاقات الصفحات المخصصة؟',
          answer:
            'استخدم الفواصل والشرطات مع أرقام الصفحات بدءاً من 1، مثل "1-3, 5, 8-10". وتُزال التكرارات تلقائياً مع التحقق من إجمالي الصفحات.',
        },
        {
          question: 'هل يمكنني تقسيم ملف PDF إلى ملفات من صفحة واحدة؟',
          answer:
            'نعم. اختر خيار "تقسيم كل صفحة على حدة" لتحويل كل صفحة إلى ملف PDF مستقل جاهز للتنزيل.',
        },
        {
          question: 'هل يؤثر التقسيم على وضوح النص أو جودة الصور؟',
          answer:
            'لا. تُنسخ الصفحات ومواردها بنيوياً بجودتها الأصلية الكاملة، مع الحفاظ على النصوص والخطوط والرسوم المتجهة.',
        },
        {
          question: 'ما هو الحد الأقصى لحجم الملف الذي يمكنني تقسيمه؟',
          answer: 'يصل إلى 50 ميجابايت لكل مستند PDF وفق سياسة أمان ذاكرة المتصفح القياسية لدينا.',
        },
        {
          question: 'هل يمكنني استخراج صفحات من ملف PDF محمي بكلمة مرور؟',
          answer:
            'لا. تتطلب الملفات المشفرة فك القفل أولاً لأنه لا يمكن نسخ كائنات الصفحات دون فك التشفير.',
        },
        {
          question: 'هل توجد علامات مائية أو قيود على عدد الصفحات المستخرجة؟',
          answer:
            'لا توجد أي علامات مائية أو حصص يومية. لحماية ذاكرة المتصفح، تدعم الأداة حتى 200 صفحة لكل ملف مصدر، وحتى 100 صفحة للاستخراج المخصص، وحتى 50 صفحة عند تقسيم كل صفحة.',
        },
        {
          question: 'هل تعمل أداة تقسيم PDF دون اتصال بالإنترنت؟',
          answer:
            'نظراً لأن الموقع لا يسجل Service Worker للتخزين المؤقت، ستحتاج إلى اتصال لتحميل الصفحة أول مرة. وبعد التحميل يعمل التقسيم محلياً دون طلبات شبكة، لكن إعادة التحميل دون إنترنت غير مضمونة.',
        },
      ],
      referencesHeading: 'المراجع',
      references: [
        {
          label: 'مواصفة شجرة صفحات PDF القياسية ISO 32000-1',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'تشرح كيفية عمل قواميس صفحات PDF وسماتها الموروثة.',
        },
        {
          label: 'MDN: Blob وObject URLs',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/URL/createObjectURL_static',
          note: 'تُستخدم لتوفير ملفات PDF المستخرجة للتنزيل الفوري عبر المتصفح.',
        },
      ],
      relatedWorkflowsHeading: 'الخطوات التالية والأدوات المرتبطة',
      internalLinks: [
        { label: 'دمج ملفات PDF', path: '/merge-pdf/' },
        { label: 'ضغط ملفات PDF', path: '/pdf-compressor/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'تقسيم PDF',
      description:
        'أداة متصفح مجانية لاستخراج نطاقات صفحات مخصصة أو تقسيم كل صفحة PDF إلى مستندات منفصلة محلياً دون رفع الملفات.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم Web File API.',
      featureList: [
        'استخراج نطاقات صفحات مخصصة (مثل 1-3, 5)',
        'تقسيم كل صفحة إلى ملفات PDF مستقلة',
        'كشف فوري لعدد الصفحات',
        'حفظ النصوص والرسوم المتجهة دون فقدان للجودة',
        'بدون رفع ملفات، بدون علامات مائية، ودون تسجيل',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'تقسيم ملف PDF',
    },
  },
};
