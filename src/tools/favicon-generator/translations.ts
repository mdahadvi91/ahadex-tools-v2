/**
 * Complete English, Bengali, and Arabic localization dictionary for
 * AHADEX Favicon Generator.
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
import type { FaviconErrorCode } from './types';

export interface FaviconGeneratorTranslation {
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
    readonly errorTitle: string;
    readonly emptyFileError: string;
    readonly loadedFileTemplate: string;
    readonly sourcePreviewHeading: string;
    readonly sourcePreviewAlt: string;
    readonly previewBackdropLabel: string;
    readonly backdrops: {
      readonly checker: string;
      readonly light: string;
      readonly dark: string;
    };
    readonly optionsHeading: string;
    readonly backgroundModeLabel: string;
    readonly backgroundModes: {
      readonly transparent: string;
      readonly solid: string;
    };
    readonly backgroundColorLabel: string;
    readonly paddingLabelTemplate: string;
    readonly generateButton: string;
    readonly generatingButton: string;
    readonly clearButton: string;
    readonly progressLabel: string;
    readonly resultsHeading: string;
    readonly icoSummaryTitle: string;
    readonly icoSummaryDetail: string;
    readonly downloadIcoButton: string;
    readonly downloadZipButton: string;
    readonly downloadPngButton: string;
    readonly roleLabels: {
      readonly browser: string;
      readonly apple: string;
      readonly pwa: string;
    };
    readonly htmlSnippetHeading: string;
    readonly htmlSnippetHelp: string;
    readonly copyHtmlButton: string;
    readonly copiedHtmlButton: string;
    readonly toastGenerated: string;
    readonly toastHtmlCopied: string;
    readonly errorByCode: Record<FaviconErrorCode, string>;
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

export const FAVICON_GENERATOR_TRANSLATIONS: Record<AppLocale, FaviconGeneratorTranslation> = {
  en: {
    hero: {
      eyebrow: ['Privacy-first', 'Zero server upload', 'PNG · JPG · SVG to ICO'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: HERO.directAnswer,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Favicon generator workspace',
      steps: [
        {
          number: '1',
          title: 'Upload image or SVG',
          detail: 'Choose a PNG, JPG, or clean SVG logo (512x512+ recommended).',
        },
        {
          number: '2',
          title: 'Set backdrop & padding',
          detail: 'Keep transparent alpha or add solid color and padding.',
        },
        {
          number: '3',
          title: 'Export ICO, PNG & ZIP',
          detail: 'Download all 6 icon sizes, favicon.ico, manifest & HTML tags.',
        },
      ],
    },
    tool: {
      dropzoneHint: 'Drop a PNG, JPG, or clean SVG logo here (max 10 MB; SVG max 2 MB)',
      errorTitle: 'Favicon generation error',
      emptyFileError: 'The selected image file is empty (0 bytes).',
      loadedFileTemplate: '{fileName} · {width}×{height} · {format} · {size}',
      sourcePreviewHeading: 'Generated Favicon Previews',
      sourcePreviewAlt: 'Uploaded source logo preview',
      previewBackdropLabel: 'Preview surface',
      backdrops: {
        checker: 'Transparent grid',
        light: 'Light tab',
        dark: 'Dark tab',
      },
      optionsHeading: 'Icon rendering options',
      backgroundModeLabel: 'Background fill',
      backgroundModes: {
        transparent: 'Keep transparent background',
        solid: 'Solid background color',
      },
      backgroundColorLabel: 'Hex color',
      paddingLabelTemplate: 'Inner padding: {percent}%',
      generateButton: 'Generate Favicon Pack',
      generatingButton: 'Rendering icons…',
      clearButton: 'Clear',
      progressLabel: 'Rendering icons and packaging ZIP archive',
      resultsHeading: 'Ready Favicon Assets (6 PNG sizes + favicon.ico)',
      icoSummaryTitle: 'favicon.ico (Multi-Size ICO Archive)',
      icoSummaryDetail: 'Embeds 16×16, 32×32, and 48×48 RGBA PNG frames in one .ico binary.',
      downloadIcoButton: 'Download favicon.ico',
      downloadZipButton: 'Download All (.zip)',
      downloadPngButton: 'Download PNG',
      roleLabels: {
        browser: 'Browser Tab',
        apple: 'Apple Touch',
        pwa: 'PWA / Android',
      },
      htmlSnippetHeading: 'HTML <head> & Web Manifest Snippet',
      htmlSnippetHelp:
        'Extract all files from the ZIP into your domain root (/public) and add these tags inside <head>:',
      copyHtmlButton: 'Copy HTML Tags',
      copiedHtmlButton: 'HTML Tags Copied',
      toastGenerated: 'Generated 6 PNG sizes, multi-size favicon.ico, and ZIP pack.',
      toastHtmlCopied: 'Copied HTML <link> tags to clipboard.',
      errorByCode: {
        EMPTY_FILE: 'The selected file is empty (0 bytes).',
        FILE_TOO_LARGE: 'File exceeds the upload limit (10 MB max, 2 MB max for SVG).',
        UNSUPPORTED_FORMAT: 'Unsupported file type. Upload a PNG, JPG/JPEG, or SVG image.',
        INVALID_IMAGE_HEADER:
          'The file content does not match valid PNG, JPEG, or SVG image headers.',
        UNSAFE_SVG:
          'This SVG contains blocked active markup (scripts, event attributes, foreignObject, or external network links).',
        DIMENSIONS_TOO_LARGE: 'Image exceeds the 8192px per-side or 25 MP browser safety cap.',
        DECODE_FAILED: 'Unable to decode this image file. Verify it is uncorrupted and try again.',
      },
      nextWorkflowLinks: [
        { label: 'Image Resizer', path: '/image-resizer/', hint: 'Custom dimensions' },
        { label: 'Image Compressor', path: '/image-compressor/', hint: 'Shrink WebP & PNG' },
        { label: 'JSON to CSV Converter', path: '/json-to-csv/', hint: 'Structured data' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How It Works',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Popular Use Cases',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported Inputs & Generated Formats',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME Type',
        handling: 'Processing',
        note: 'Notes',
      },
      supportedFormatsTable: SUPPORTED_FORMATS,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently Asked Questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Related Tools & Resources',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Standards & References',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX Favicon Generator',
      description:
        'Generate 16x16 to 512x512 PNG icons, Apple Touch Icons, multi-resolution favicon.ico, and site.webmanifest locally in your browser.',
      browserRequirements: 'Modern HTML5 Canvas browser with JavaScript enabled',
      featureList: [
        'PNG, JPEG, and sanitized SVG input support',
        'Generates 16x16, 32x32, 48x48, 180x180, 192x192, and 512x512 PNG icons',
        'Multi-resolution binary favicon.ico encoding (16, 32, 48)',
        'Preserves alpha transparency and source logo aspect ratio',
        'Includes site.webmanifest, HTML link tags, and ZIP archive download',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Favicon Generator',
    },
  },
  bn: {
    hero: {
      eyebrow: ['প্রাইভেসি-ফার্স্ট', 'সার্ভার আপলোড ছাড়াই', 'PNG · JPG · SVG থেকে ICO'],
      h1: 'ফ্রি ফ্যাভিকন জেনারেটর',
      tagline:
        'সার্ভারে আপলোড না করেই ব্রাউজার থেকে ১৬×১৬ থেকে ৫১২×৫১২ সাইজের পরিচ্ছন্ন PNG আইকন, Apple Touch Icon এবং মাল্টি-সাইজ favicon.ico তৈরি করুন।',
      directAnswer:
        'AHADEX ফ্যাভিকন জেনারেটর আপনার PNG, JPG বা নিরাপদ SVG লোগোকে সম্পূর্ণ ব্রাউজারের ভেতর প্রসেস করে ১৬×১৬, ৩২×৩২, ৪৮×৪৮, ১৮০×১৮০, ১৯২×১৯২ এবং ৫১২×৫১২ সাইজের PNG আইকন, মাল্টি-রেজুলেশন favicon.ico, site.webmanifest ও HTML <link> কোডসহ একটি ডাউনলোডযোগ্য ZIP প্যাক তৈরি করে।',
      trustSignals: [
        '১০০% ব্রাউজারে রেন্ডারিং',
        'ট্রান্সপারেন্সি ও অনুপাত সুরক্ষিত',
        'সম্পূর্ণ ICO ও ZIP ডাউনলোড',
      ],
    },
    wizard: {
      workspaceAria: 'ফ্যাভিকন জেনারেটর ওয়ার্কস্পেস',
      steps: [
        {
          number: '১',
          title: 'ইমেজ বা SVG আপলোড করুন',
          detail: 'PNG, JPG বা পরিচ্ছন্ন SVG লোগো দিন (৫১২×৫১২ বা বড় হলে ভালো)।',
        },
        {
          number: '২',
          title: 'ব্যাকগ্রাউন্ড ও প্যাডিং সেট করুন',
          detail: 'ট্রান্সপারেন্ট ব্যাকগ্রাউন্ড রাখুন অথবা সলিড রঙ ও প্যাডিং দিন।',
        },
        {
          number: '৩',
          title: 'ICO, PNG ও ZIP ডাউনলোড করুন',
          detail: 'সব ৬টি সাইজের PNG, favicon.ico, ম্যানিফেস্ট ও HTML ট্যাগ নিন।',
        },
      ],
    },
    tool: {
      dropzoneHint: 'PNG, JPG বা পরিচ্ছন্ন SVG লোগো এখানে ড্রপ করুন (সর্বোচ্চ ১০ MB; SVG ২ MB)',
      errorTitle: 'ফ্যাভিকন তৈরিতে ত্রুটি',
      emptyFileError: 'নির্বাচিত ইমেজ ফাইলটি খালি (0 বাইট)।',
      loadedFileTemplate: '{fileName} · {width}×{height} · {format} · {size}',
      sourcePreviewHeading: 'তৈরিকৃত ফ্যাভিকন প্রিভিউ',
      sourcePreviewAlt: 'আপলোড করা মূল লোগোর প্রিভিউ',
      previewBackdropLabel: 'প্রিভিউ ব্যাকগ্রাউন্ড',
      backdrops: {
        checker: 'ট্রান্সপারেন্ট গ্রিড',
        light: 'লাইট ট্যাব',
        dark: 'ডার্ক ট্যাব',
      },
      optionsHeading: 'আইকন রেন্ডারিং সেটিংস',
      backgroundModeLabel: 'ব্যাকগ্রাউন্ড মোড',
      backgroundModes: {
        transparent: 'ট্রান্সপারেন্ট ব্যাকগ্রাউন্ড রাখুন',
        solid: 'সলিড ব্যাকগ্রাউন্ড রঙ ব্যবহার করুন',
      },
      backgroundColorLabel: 'হেক্স কালার',
      paddingLabelTemplate: 'ভেতরের প্যাডিং: {percent}%',
      generateButton: 'ফ্যাভিকন প্যাক তৈরি করুন',
      generatingButton: 'আইকন তৈরি হচ্ছে…',
      clearButton: 'সব পরিষ্কার করুন',
      progressLabel: 'সব সাইজের আইকন রেন্ডার ও ZIP প্যাক তৈরি হচ্ছে',
      resultsHeading: 'তৈরিকৃত ফ্যাভিকন অ্যাসেট (৬টি PNG সাইজ + favicon.ico)',
      icoSummaryTitle: 'favicon.ico (মাল্টি-সাইজ ICO আর্কাইভ)',
      icoSummaryDetail: 'একই .ico বাইনারি ফাইলের ভেতর ১৬×১৬, ৩২×৩২ ও ৪৮×৪৮ RGBA PNG ফ্রেম যুক্ত আছে।',
      downloadIcoButton: 'favicon.ico ডাউনলোড',
      downloadZipButton: 'সবগুলো ZIP ডাউনলোড',
      downloadPngButton: 'PNG ডাউনলোড',
      roleLabels: {
        browser: 'ব্রাউজার ট্যাব',
        apple: 'Apple টাচ',
        pwa: 'PWA / অ্যান্ড্রয়েড',
      },
      htmlSnippetHeading: 'HTML <head> ও ওয়েব ম্যানিফেস্ট কোড',
      htmlSnippetHelp:
        'ZIP থেকে সব ফাইল আপনার সাইটের রুট ফোল্ডারে (/public) রাখুন এবং নিচের ট্যাগগুলো <head>-এর ভেতর যুক্ত করুন:',
      copyHtmlButton: 'HTML ট্যাগ কপি করুন',
      copiedHtmlButton: 'HTML ট্যাগ কপি হয়েছে',
      toastGenerated: '৬টি PNG সাইজ, মাল্টি-সাইজ favicon.ico ও ZIP প্যাক তৈরি হয়েছে।',
      toastHtmlCopied: 'HTML <link> ট্যাগ ক্লিপবোর্ডে কপি হয়েছে।',
      errorByCode: {
        EMPTY_FILE: 'নির্বাচিত ফাইলটি খালি (0 বাইট)।',
        FILE_TOO_LARGE: 'ফাইলটি আপলোড সীমা ছাড়িয়েছে (সর্বোচ্চ ১০ MB, SVG ২ MB)।',
        UNSUPPORTED_FORMAT: 'ফরম্যাটটি সমর্থিত নয়। PNG, JPG/JPEG বা SVG ফাইল আপলোড করুন।',
        INVALID_IMAGE_HEADER: 'ফাইলের ভেতরে সঠিক PNG, JPEG বা SVG বাইনারি হেডার পাওয়া যায়নি।',
        UNSAFE_SVG:
          'নিরাপত্তা নীতিমালায় এই SVG-তে অনিরাপদ স্ক্রিপ্ট, ইভেন্ট হ্যান্ডলার, foreignObject বা এক্সটার্নাল URL পাওয়া গেছে।',
        DIMENSIONS_TOO_LARGE:
          'ছবির মাপ প্রতি পাশে ৮১৯২px বা মোট ২৫ মেগাপিক্সেলের নিরাপত্তা সীমা ছাড়িয়েছে।',
        DECODE_FAILED: 'ছবিটি ডিকোড করা যায়নি। ফাইলটি অক্ষত আছে কি না যাচাই করে আবার চেষ্টা করুন।',
      },
      nextWorkflowLinks: [
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/', hint: 'কাস্টম মাপ পরিবর্তন' },
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/', hint: 'WebP ও PNG ছোট করুন' },
        { label: 'JSON থেকে CSV কনভার্টার', path: '/json-to-csv/', hint: 'স্ট্রাকচার্ড ডেটা' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'কেন ওয়েবসাইটের জন্য একাধিক সাইজের ফ্যাভিকন ও ICO ফাইল দরকার?',
          paragraphs: [
            'আধুনিক ওয়েব ব্রাউজার, মোবাইল হোম স্ক্রিন, Google সার্চ রেজাল্ট এবং প্রগ্রেসিভ ওয়েব অ্যাপ (PWA) ইনস্টলার আর একটিমাত্র ১৬×১৬ আইকনের ওপর নির্ভর করে না। ডেস্কটপ ব্রাউজার ট্যাব সাধারণত ১৬×১৬ বা ৩২×৩২ আইকন নেয়, হাই-DPI স্ক্রিন ৩২×৩২ বা ৪৮×৪৮ চায়, iPhone Safari ১৮০×১৮০ Apple Touch Icon সংরক্ষণ করে এবং অ্যান্ড্রয়েড ও Google সার্চ site.webmanifest-এ থাকা ১৯২×১৯২ ও ৫১২×৫১২ PNG ব্যবহার করে।',
            'শুধু একটি ছোট ১৬×১৬ ছবি দিলে বুকমার্ক বা মোবাইলে আইকন ঘোলা হয়ে যায়, আবার সব জায়গায় বড় ৫১২×৫১২ ছবি দিলে পেজ লোডের গতি কমে যায়। AHADEX ফ্যাভিকন জেনারেটর একবারেই সব প্রয়োজনীয় মাপ নিখুঁতভাবে তৈরি করে দেয়।',
          ],
          list: [
            'favicon.ico (১৬×১৬, ৩২×৩২ ও ৪৮×৪৮ ফ্রেমসহ) — পুরনো ব্রাউজার, ডেস্কটপ শর্টকাট ও স্ট্যান্ডার্ড রুট রিকোয়েস্টের জন্য।',
            'favicon-16x16.png, favicon-32x32.png এবং favicon-48x48.png — ব্রাউজার ট্যাব, বুকমার্ক বার ও সার্চ ফ্যাভিকন ক্রলারের জন্য।',
            'apple-touch-icon.png (১৮০×১৮০) — iOS ও iPadOS Safari হোম-স্ক্রিন পিন এবং শেয়ার প্রিভিউয়ের জন্য।',
            'android-chrome-192x192.png ও android-chrome-512x512.png — site.webmanifest সহ অ্যান্ড্রয়েড ও PWA ইনস্টলেশনের জন্য।',
          ],
        },
        {
          heading: 'ট্রান্সপারেন্ট ব্যাকগ্রাউন্ড, অ্যাসপেক্ট রেশিও ও প্যাডিং সংরক্ষণ',
          paragraphs: [
            'আয়তাকার বা চওড়া লোগোকে জোর করে বর্গাকার বাক্সে টেনে বসালে ব্র্যান্ড মার্ক বিকৃত হয়ে যায়। আমাদের ক্যানভাস ইঞ্জিন সেন্টারড কনটেইনমেন্ট জ্যামিতি ব্যবহার করে—ফলে মূল লোগোর দৈর্ঘ্য-প্রস্থের অনুপাত (Aspect Ratio) শতভাগ অক্ষত রেখে বর্গাকার ক্যানভাসের মাঝখানে সঠিকভাবে বসানো হয়।',
            'ডিফল্ট অবস্থায় PNG এবং SVG লোগোর ট্রান্সপারেন্ট আলফা চ্যানেল পুরোপুরি অটুট থাকে যাতে লাইট ও ডার্ক দুই ধরনের ব্রাউজার ট্যাবেই আইকন স্বাভাবিকভাবে মিশে যায়। যদি গাঢ় রঙের লোগো বা JPEG ছবির চারপাশে মার্জিন চান, তবে সলিড কালার বেছে নিয়ে ০% থেকে ২৫% পর্যন্ত প্যাডিং যুক্ত করতে পারেন।',
          ],
        },
        {
          heading: 'প্রগ্রেসিভ ডাউনস্কেলিং ও পিওর বাইনারি ICO এনকোডিং',
          paragraphs: [
            'বড় ১০২৪×১০২৪ লোগো বা SVG ভেক্টরকে সরাসরি একবারে ১৬×১৬ পিক্সেলে ছোট করলে অনেক সময় সূক্ষ্ম রেখা ভেঙে যায় বা খাঁজকাটা দেখায়। আমাদের ইঞ্জিন উৎস ছবি দ্বিগুণের বেশি বড় হলে মাঝারি সারফেস ধাপের মাধ্যমে মসৃণ প্রগ্রেসিভ ডাউনস্কেলিং সম্পন্ন করে।',
            'favicon.ico ফাইলের ক্ষেত্রে আমাদের পিওর টাইপস্ক্রিপ্ট বাইনারি এনকোডার ১৬×১৬, ৩২×৩২ এবং ৪৮×৪৮ PNG ফ্রেমগুলোকে সরাসরি আধুনিক ICONDIR কন্টেইনারে প্যাকেজ করে। ফলে পূর্ণ ৩২-বিট RGBA ট্রান্সপারেন্সি বজায় থাকে এবং পুরনো ২৫৬-কালার ICO সীমাবদ্ধতায় রঙ নষ্ট হয় না।',
          ],
        },
        {
          heading: 'কঠোর SVG স্যানিটাইজেশন ও ম্যাজিক-বাইট নিরাপত্তা যাচাই',
          paragraphs: [
            'ভেক্টর SVG লোগো থেকে নিখুঁত ফ্যাভিকন পাওয়া গেলেও অবিশ্বস্ত SVG ফাইলের ভেতর <script>, onload ইভেন্ট, HTML foreignObject বা এক্সটার্নাল নেটওয়ার্ক লিংক থাকতে পারে। কোনো SVG ক্যানভাসে আঁকার আগে আমাদের সিকিউরিটি স্যানিটাইজার সব ক্ষতিকর ট্যাগ ও এক্সটার্নাল রেফারেন্স আটকে দেয় এবং বিচ্ছিন্ন Blob URL-এর মাধ্যমে নিরাপদভাবে রেন্ডার করে।',
            'PNG ও JPEG ফাইলের ক্ষেত্রে শুধু ফাইলের নামের এক্সটেনশন না দেখে বাইনারি ম্যাজিক বাইট যাচাই করা হয়—ফলে ভুয়া বা ক্ষতিগ্রস্ত ফাইল আগেই বাতিল হয়।',
          ],
        },
        {
          heading: 'ওয়েবসাইটে তৈরিকৃত ফ্যাভিকন প্যাক যুক্ত করার নিয়ম',
          paragraphs: [
            'ZIP প্যাক ডাউনলোড ও এক্সট্র্যাক্ট করার পর সব ফাইল (favicon.ico, ছয়টি PNG ফাইল এবং site.webmanifest) আপনার ওয়েবসাইটের মূল রুট ডিরেক্টরি বা /public ফোল্ডারে রাখুন।',
            'এরপর ওয়ার্কস্পেস থেকে HTML <link> ট্যাগ কপি করে আপনার মূল HTML পেজের <head> সেকশনের ভেতর পেস্ট করুন। এতে ডেস্কটপ ব্রাউজার, Apple ডিভাইস, অ্যান্ড্রয়েড ও সার্চ ইঞ্জিন স্বয়ংক্রিয়ভাবে সঠিক আইকন খুঁজে পাবে।',
          ],
        },
        {
          heading: 'ঘোলা আইকন বা ব্রাউজার ক্যাশ জনিত সমস্যার সমাধান',
          paragraphs: [
            'ওয়েব ব্রাউজারগুলো ফ্যাভিকন দীর্ঘ সময় ক্যাশ করে রাখে, তাই সার্ভারে নতুন ফাইল আপলোড করার পরও পুরনো আইকন কিছুক্ষণ দেখা যেতে পারে। দ্রুত যাচাই ও সমাধানের জন্য নিচের ধাপগুলো অনুসরণ করুন:',
          ],
          list: [
            'নতুন ফ্যাভিকন ডিপ্লয় করার পর হার্ড রিফ্রেশ দিন অথবা প্রাইভেট/ইনকগনিটো উইন্ডোতে সাইট খুলে পরীক্ষা করুন।',
            '১৬×১৬ ট্যাবে বড় শব্দ বা পুরো বাক্যের বদলে ব্র্যান্ডের সংক্ষিপ্ত প্রতীক বা একক অক্ষরের লোগো ব্যবহার করলে আইকন অনেক স্পষ্ট দেখায়।',
            'ওয়ার্কস্পেসের ডার্ক ট্যাব প্রিভিউ সুইচ দিয়ে দেখে নিন ডার্ক মোডে কালো আইকন হারিয়ে যাচ্ছে কি না; প্রয়োজনে হালকা সলিড ব্যাকগ্রাউন্ড ও প্যাডিং দিন।',
            'আপনার সাইটের /site.webmanifest পাথটি ব্রাউজারে সঠিকভাবে লোড হচ্ছে কি না নিশ্চিত করুন।',
          ],
        },
      ],
      howItWorksHeading: 'যেভাবে কাজ করে',
      howItWorks: [
        {
          step: 1,
          title: 'আপনার লোগো বা ছবি আপলোড করুন',
          body: 'আপনার ডিভাইস থেকে সর্বোচ্চ ১০ MB আকারের একটি PNG, JPG/JPEG অথবা পরিচ্ছন্ন SVG লোগো ড্রপ করুন।',
        },
        {
          step: 2,
          title: 'ট্রান্সপারেন্সি, রঙ ও প্যাডিং বেছে নিন',
          body: 'স্বচ্ছ ব্যাকগ্রাউন্ড চালু রাখুন অথবা প্রয়োজন অনুযায়ী সলিড হেক্স কালার ও ০–২৫% প্যাডিং যোগ করুন।',
        },
        {
          step: 3,
          title: 'প্রিভিউ দেখে পূর্ণ ZIP ডাউনলোড করুন',
          body: 'লাইট, ডার্ক ও গ্রিড ব্যাকগ্রাউন্ডে ৬টি PNG মাপ পরীক্ষা করুন, HTML ট্যাগ কপি করুন এবং ZIP বা ICO ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'গুরুত্বপূর্ণ ব্যবহারক্ষেত্র',
      useCases: [
        {
          title: 'নতুন ওয়েবসাইট, SaaS ড্যাশবোর্ড ও পোর্টফোলিও',
          body: 'React, Vite, Next.js বা স্ট্যাটিক HTML ওয়েবসাইটের জন্য মুহূর্তেই ডেস্কটপ ট্যাব ও বুকমার্ক আইকন সেট তৈরি করুন।',
        },
        {
          title: 'প্রগ্রেসিভ ওয়েব অ্যাপ (PWA) ও ম্যানিফেস্ট',
          body: 'অ্যান্ড্রয়েড ও Chrome ইনস্টলেশন প্রম্পটের জন্য নির্ভুল ১৯২×১৯২ এবং ৫১২×৫১২ PNG আইকন ও site.webmanifest পান।',
        },
        {
          title: 'Google সার্চ ও সাফারি ব্র্যান্ডিং',
          body: 'সার্চ রেজাল্টের ৪৮×৪৮ এবং iOS হোম স্ক্রিনের ১৮০×১৮০ রিকোয়ারমেন্ট অনুযায়ী বিকৃতিহীন বর্গাকার আইকন তৈরি করুন।',
        },
        {
          title: 'প্রি-লঞ্চ প্রজেক্ট ও লোগো গোপনীয়তা',
          body: 'অপ্রকাশিত স্টার্টআপ বা ক্লায়েন্টের লোগো কোনো বাইরের সার্ভারে না পাঠিয়ে সম্পূর্ণ নিরাপদভাবে লোকাল ব্রাউজারে কনভার্ট করুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত ইনপুট ও তৈরিকৃত ফরম্যাট',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        handling: 'প্রসেসিং পদ্ধতি',
        note: 'বিবরণ',
      },
      supportedFormatsTable: [
        {
          name: 'PNG লোগো (RGBA)',
          mime: 'image/png',
          handling: 'পূর্ণ আলফা ট্রান্সপারেন্সি ও অনুপাত বজায় রেখে রেন্ডারিং',
          note: 'স্বচ্ছ ব্রাউজার ট্যাব আইকনের জন্য সবচেয়ে উপযুক্ত ইনপুট।',
        },
        {
          name: 'SVG ভেক্টর লোগো',
          mime: 'image/svg+xml',
          handling: 'নিরাপত্তা স্যানিটাইজেশন + স্পষ্ট ভেক্টর ক্যানভাস রেন্ডারিং',
          note: 'সর্বোচ্চ ২ MB; সক্রিয় স্ক্রিপ্ট ও এক্সটার্নাল লিংক ব্লক করা হয়।',
        },
        {
          name: 'JPEG / JPG ছবি',
          mime: 'image/jpeg',
          handling: 'সেন্টারড কনটেইনমেন্ট ও ঐচ্ছিক প্যাডিংসহ PNG ও ICO রূপান্তর',
          note: 'বর্গাকার ছবি বা ব্র্যান্ড ব্যাজ তৈরির জন্য কার্যকর।',
        },
        {
          name: 'মাল্টি-ফ্রেম ICO আউটপুট',
          mime: 'image/x-icon',
          handling: 'একই ফাইলে ১৬×১৬, ৩২×৩২ ও ৪৮×৪৮ PNG পেলোড সংযুক্ত করে',
          note: 'ZIP প্যাকে ও আলাদা ডাউনলোড বাটনে পাওয়া যায়।',
        },
      ],
      privacy: {
        heading: 'শূন্য-আপলোড ব্রাউজার প্রাইভেসি ও ব্র্যান্ড নিরাপত্তা',
        paragraphs: [
          'ক্লায়েন্টের ব্র্যান্ড লোগো ও অপ্রকাশিত প্রজেক্টের আইকন গোপনীয় সম্পদ। AHADEX ফ্যাভিকন জেনারেটর ফাইল যাচাই, SVG স্যানিটাইজেশন, ক্যানভাস রিসাইজিং, ICO বাইনারি প্যাকেজিং এবং ZIP তৈরি—সবকিছুই আপনার ব্রাউজারের লোকাল মেমোরিতে সম্পন্ন করে।',
          'আপনার কোনো ছবি কখনোই ইন্টারনেটের মাধ্যমে সার্ভারে আপলোড বা সংরক্ষণ করা হয় না। ক্লিয়ার বাটনে চাপ দিলে কিংবা ট্যাব বন্ধ করলে সব প্রিভিউ URL সাথে সাথেই পরিষ্কার হয়ে যায়।',
        ],
      },
      limitations: {
        heading: 'স্বচ্ছ কারিগরি সীমাবদ্ধতা',
        list: [
          'রাস্টার PNG/JPG ফাইলের সর্বোচ্চ আকার ১০ MB এবং SVG ফাইলের জন্য ২ MB; ব্রাউজারের স্থিতিশীলতার জন্য ছবির মাপ সর্বোচ্চ ৮১৯২×৮১৯২ পিক্সেল (২৫ মেগাপিক্সেল) নির্ধারিত।',
          'নিরাপত্তার স্বার্থে SVG স্যানিটাইজার এক্সটার্নাল ওয়েব ফন্ট ও রিমোট লিংক ব্লক করে, তাই SVG টেক্সট থাকলে তা আগে আউটলাইন/পাথে রূপান্তর করে আপলোড করুন।',
          'ছোট ১৬×১৬ ট্যাবের জন্য ভিন্ন গ্রাফিক এবং বড় ৫১২×৫১২ স্প্ল্যাশের জন্য আলাদা বিস্তারিত লোগো ব্যবহার করতে চাইলে প্রতিটি গ্রাফিকের জন্য আলাদাভাবে জেনারেট করুন।',
          'Safari পিন্ড-ট্যাবের জন্য মনোটোন মাস্ক-আইকন SVG স্বয়ংক্রিয়ভাবে তৈরি করা হয় না; প্রয়োজন হলে সেটি আলাদা ভেক্টর হিসেবে যুক্ত করতে হবে।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
      faq: [
        {
          question: 'এই জেনারেটরটি কোন কোন সাইজের ফ্যাভিকন তৈরি করে?',
          answer:
            'প্রতিটি রানে ৬টি PNG মাপ (১৬×১৬, ৩২×৩২, ৪৮×৪৮, ১৮০×১৮০ Apple Touch Icon, ১৯২×১৯২ অ্যান্ড্রয়েড ক্রোম এবং ৫১২×৫১২ PWA আইকন) এবং ১৬×১৬, ৩২×৩২ ও ৪৮×৪৮ ফ্রেমযুক্ত মাল্টি-সাইজ favicon.ico তৈরি হয়।',
        },
        {
          question: 'ফ্যাভিকন তৈরি করতে কি আমার লোগো সার্ভারে আপলোড হয়?',
          answer:
            'না। ইমেজ ডিকোডিং, ক্যানভাস স্কেলিং, বাইনারি ICO এনকোডিং ও ZIP তৈরি—সব কাজ সম্পূর্ণভাবে আপনার ব্রাউজারের ভেতরেই ঘটে; একটি বাইটও সার্ভারে যায় না।',
        },
        {
          question: 'ট্রান্সপারেন্ট ব্যাকগ্রাউন্ড কি ঠিকঠাক বজায় থাকে?',
          answer:
            'হ্যাঁ। ডিফল্টভাবে ট্রান্সপারেন্ট মোড চালু থাকে, ফলে PNG বা SVG লোগোর স্বচ্ছ অংশ সবগুলো PNG আইকনে এবং favicon.ico ফাইলে অটুট থাকে। চাইলে সলিড ব্যাকগ্রাউন্ড রঙও বেছে নেওয়া যায়।',
        },
        {
          question: 'আয়তাকার লোগো কি চ্যাপ্টা বা বিকৃত হয়ে যাবে?',
          answer:
            'না। আমাদের ইঞ্জিন অ্যাসপেক্ট রেশিও বজায় রেখে বর্গাকার ক্যানভাসের ভেতর সমানুপাতিকভাবে মাঝখানে লোগো বসিয়ে দেয়, তাই কোনো অংশ টেনে লম্বা বা চ্যাপ্টা হয় না।',
        },
        {
          question: 'SVG ফাইলের <script> বা এক্সটার্নাল লিংক কেন ব্লক করা হয়?',
          answer:
            'অবিশ্বস্ত SVG ফাইলে থাকা <script>, onload ইভেন্ট, foreignObject বা এক্সটার্নাল URL ব্রাউজারের জন্য XSS ও ট্র্যাকিং ঝুঁকি তৈরি করে। নিরাপত্তা নিশ্চিত করতে এগুলো আগেই প্রত্যাখ্যান করা হয়।',
        },
        {
          question: 'তৈরিকৃত ফাইলগুলো কীভাবে ওয়েবসাইটে যুক্ত করবো?',
          answer:
            'ZIP ফাইলটি ডাউনলোড ও আনজিপ করে favicon.ico, PNG ফাইলসমূহ এবং site.webmanifest আপনার সাইটের রুট (/public) ফোল্ডারে রাখুন এবং দেওয়া HTML <link> ট্যাগগুলো <head>-এ পেস্ট করুন।',
        },
        {
          question: 'আমি কি শুধু favicon.ico বা নির্দিষ্ট একটি PNG সাইজ ডাউনলোড করতে পারবো?',
          answer:
            'হ্যাঁ। সম্পূর্ণ ZIP ছাড়াও সরাসরি favicon.ico ডাউনলোড বাটন এবং ১৬×১৬ থেকে ৫১২×৫১২ পর্যন্ত প্রতিটি PNG ছবির পাশে আলাদা ডাউনলোড বাটন রয়েছে।',
        },
        {
          question: 'সবচেয়ে পরিষ্কার ফলাফলের জন্য কত বড় সোর্স ছবি আপলোড করা ভালো?',
          answer:
            'ন্যূনতম ৫১২×৫১২ পিক্সেলের স্পষ্ট বর্গাকার PNG বা ভেক্টর SVG আপলোড করলে ১৬×১৬ ট্যাব এবং ৫১২×৫১২ PWA আইকন—উভয় ক্ষেত্রেই সেরা মান পাওয়া যায়।',
        },
      ],
      relatedWorkflowsHeading: 'সম্পর্কিত টুলস ও রিসোর্স',
      internalLinks: [
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/' },
        { label: 'JSON থেকে CSV কনভার্টার', path: '/json-to-csv/' },
        { label: 'গোপনীয়তা নীতি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'মানদণ্ড ও তথ্যসূত্র',
      references: [
        {
          label: 'MDN Web Docs – Defining Web App Icons and Favicons',
          url: 'https://developer.mozilla.org/en-US/docs/Web/Manifest/icons',
          note: '১৯২×১৯২, ৫১২×৫১২ ম্যানিফেস্ট আইকন ও HTML লিংক ইন্টিগ্রেশন গাইড।',
        },
        {
          label: 'Google Search Central – Define a Favicon to Show in Search Results',
          url: 'https://developers.google.com/search/docs/appearance/favicon-in-search',
          note: 'সার্চ রেজাল্টের ফ্যাভিকনের জন্য ৪৮px গুণিতকের বর্গাকার আইকন নির্দেশিকা।',
        },
        {
          label: 'W3C Scalable Vector Graphics (SVG) 2 Specification',
          url: 'https://www.w3.org/TR/SVG2/',
          note: 'ভেক্টর viewBox ও কোঅর্ডিনেট স্কেলিংয়ের আন্তর্জাতিক মানদণ্ড।',
        },
      ],
    },
    schema: {
      name: 'AHADEX ফ্যাভিকন জেনারেটর',
      description:
        'ব্রাউজারে ১৬×১৬ থেকে ৫১২×৫১২ PNG আইকন, Apple Touch Icon, মাল্টি-সাইজ favicon.ico এবং site.webmanifest তৈরি করুন।',
      browserRequirements: 'HTML5 Canvas ও JavaScript সমর্থিত আধুনিক ওয়েব ব্রাউজার',
      featureList: [
        'PNG, JPEG ও নিরাপদ স্যানিটাইজড SVG ফাইল সাপোর্ট',
        '১৬×১৬, ৩২×৩২, ৪৮×৪৮, ১৮০×১৮০, ১৯২×১৯২ ও ৫১২×৫১২ PNG তৈরি',
        'মাল্টি-রেজুলেশন বাইনারি favicon.ico এনকোডিং (১৬, ৩২, ৪৮)',
        'ট্রান্সপারেন্সি ও মূল লোগোর অনুপাত সংরক্ষণ',
        'site.webmanifest, HTML link কোড ও সম্পূর্ণ ZIP আর্কাইভ ডাউনলোড',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'ফ্যাভিকন জেনারেটর',
    },
  },
  ar: {
    hero: {
      eyebrow: ['خصوصية كاملة', 'دون رفع للخادم', 'تحويل PNG و JPG و SVG إلى ICO'],
      h1: 'مولد أيقونات Favicon مجاني',
      tagline:
        'أنشئ أيقونات PNG بأحجام 16×16 إلى 512×512 و Apple Touch Icon وملف favicon.ico متعدد الأحجام محلياً في متصفحك.',
      directAnswer:
        'يحوّل مولد Favicon من AHADEX صور PNG أو JPG أو ملفات SVG الآمنة مباشرة داخل متصفحك إلى ستة أحجام PNG قياسية (16 و32 و48 و180 و192 و512 بكسل) مع ملف favicon.ico ثنائي متعدد الإطارات وملف site.webmanifest وأوسمة HTML جاهزة للنسخ داخل حزمة ZIP واحدة دون رفع أي ملفات.',
      trustSignals: [
        'معالجة محلية 100% في المتصفح',
        'حفظ الشفافية ونسبة الأبعاد',
        'تصدير كامل بصيغة ICO و ZIP',
      ],
    },
    wizard: {
      workspaceAria: 'مساحة عمل مولد أيقونات المواقع',
      steps: [
        {
          number: '1',
          title: 'ارفع الصورة أو SVG',
          detail: 'اختر شعار PNG أو JPG أو SVG آمن (يفضل 512×512 فأكثر).',
        },
        {
          number: '2',
          title: 'اضبط الخلفية والهوامش',
          detail: 'احتفظ بالشفافية أو أضف لون خلفية ثابتاً وهامشاً داخلياً.',
        },
        {
          number: '3',
          title: 'صدّر ICO و PNG و ZIP',
          detail: 'نزّل الأحجام الستة وملف favicon.ico وأوسمة HTML الجاهزة.',
        },
      ],
    },
    tool: {
      dropzoneHint:
        'أسقط شعار PNG أو JPG أو SVG نظيفاً هنا (الحد الأقصى 10 ميجابايت؛ SVG حد 2 ميجابايت)',
      errorTitle: 'خطأ في إنشاء الأيقونات',
      emptyFileError: 'ملف الصورة المحدد فارغ (0 بايت).',
      loadedFileTemplate: '{fileName} · {width}×{height} · {format} · {size}',
      sourcePreviewHeading: 'معاينة الأيقونات المُنشأة',
      sourcePreviewAlt: 'معاينة الشعار المرفوع',
      previewBackdropLabel: 'خلفية المعاينة',
      backdrops: {
        checker: 'شبكة شفافة',
        light: 'تبويب فاتح',
        dark: 'تبويب داكن',
      },
      optionsHeading: 'خيارات عرض الأيقونة',
      backgroundModeLabel: 'تعبئة الخلفية',
      backgroundModes: {
        transparent: 'الإبقاء على خلفية شفافة',
        solid: 'لون خلفية ثابت',
      },
      backgroundColorLabel: 'رمز اللون (Hex)',
      paddingLabelTemplate: 'الهامش الداخلي: {percent}%',
      generateButton: 'إنشاء حزمة Favicon',
      generatingButton: 'جارٍ إنشاء الأيقونات…',
      clearButton: 'مسح الكل',
      progressLabel: 'جارٍ رسم الأيقونات وتجهيز ملف ZIP',
      resultsHeading: 'ملفات Favicon الجاهزة (6 أحجام PNG + favicon.ico)',
      icoSummaryTitle: 'favicon.ico (أرشيف ICO متعدد الأحجام)',
      icoSummaryDetail: 'يحتوي على إطارات PNG بدقة 16×16 و32×32 و48×48 مع شفافية RGBA كاملة.',
      downloadIcoButton: 'تنزيل favicon.ico',
      downloadZipButton: 'تنزيل الحزمة كاملة (.zip)',
      downloadPngButton: 'تنزيل PNG',
      roleLabels: {
        browser: 'تبويب المتصفح',
        apple: 'أيقونة Apple',
        pwa: 'PWA / أندرويد',
      },
      htmlSnippetHeading: 'أوسمة HTML <head> وملف Manifest',
      htmlSnippetHelp:
        'استخرج جميع الملفات من حزمة ZIP إلى مجلد الجذر لموقعك (/public) وأضف هذه الأوسمة داخل <head>:',
      copyHtmlButton: 'نسخ أوسمة HTML',
      copiedHtmlButton: 'تم نسخ أوسمة HTML',
      toastGenerated: 'تم إنشاء 6 أحجام PNG وملف favicon.ico وحزمة ZIP بنجاح.',
      toastHtmlCopied: 'تم نسخ أوسمة <link> إلى الحافظة.',
      errorByCode: {
        EMPTY_FILE: 'الملف المحدد فارغ (0 بايت).',
        FILE_TOO_LARGE: 'يتجاوز الملف حد الرفع المسموح (10 ميجابايت كحد أقصى و2 ميجابايت لـ SVG).',
        UNSUPPORTED_FORMAT: 'صيغة غير مدعومة. يرجى رفع صورة PNG أو JPG/JPEG أو SVG.',
        INVALID_IMAGE_HEADER: 'محتوى الملف لا يطابق ترويسات PNG أو JPEG أو SVG الصالحة.',
        UNSAFE_SVG:
          'يحتوي ملف SVG على عناصر محظورة أمنياً مثل البرامج النصية أو معالجات الأحداث أو foreignObject أو روابط خارجية.',
        DIMENSIONS_TOO_LARGE:
          'تتجاوز أبعاد الصورة حد الأمان البالغ 8192 بكسل لكل جانب أو 25 ميجابكسل.',
        DECODE_FAILED: 'تعذر فك تشفير ملف الصورة. تأكد من سلامة الملف وأعد المحاولة.',
      },
      nextWorkflowLinks: [
        { label: 'تغيير حجم الصور', path: '/image-resizer/', hint: 'أبعاد مخصصة' },
        { label: 'ضغط الصور', path: '/image-compressor/', hint: 'تصغير WebP و PNG' },
        { label: 'محول JSON إلى CSV', path: '/json-to-csv/', hint: 'بيانات مهيكلة' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا تحتاج المواقع إلى أحجام متعددة لأيقونات Favicon وملف ICO؟',
          paragraphs: [
            'لم تعد متصفحات سطح المكتب وشاشات الهواتف ونتائج بحث Google وتطبيقات الويب التقدمية (PWA) تكتفي بأيقونة واحدة مقاس 16×16 بكسل. تطلب تبويبات المتصفح مقاسات 16×16 أو 32×32، وتستخدم شاشات Retina مقاسات 32×32 و48×48، بينما يعتمد iOS Safari على Apple Touch Icon بمقاس 180×180، وتقرأ شاشات أندرويد وملف site.webmanifest مقاسات 192×192 و512×512.',
            'توفير صورة 16×16 فقط يسبب تشوشاً عند التكبير في المفضلة والهواتف، بينما تقديم صورة 512×512 لكل سياق يزيد استهلاك البيانات. ينتج مولد AHADEX كافة الأبعاد الموصى بها في خطوة واحدة محلياً.',
          ],
          list: [
            'favicon.ico (يتضمن 16×16 و32×32 و48×48) للمتصفحات التقليدية واختصارات سطح المكتب وطلبات المسار الجذري.',
            'favicon-16x16.png و favicon-32x32.png و favicon-48x48.png لتبويبات التصفح وشريط الإشارات المرجعية وزواحف البحث.',
            'apple-touch-icon.png (180×180) لتثبيت المواقع على الشاشة الرئيسية في iPhone وiPad.',
            'android-chrome-192x192.png و android-chrome-512x512.png مع ملف site.webmanifest لتطبيقات PWA وأندرويد.',
          ],
        },
        {
          heading: 'حفظ الخلفية الشفافة ونسبة العرض إلى الارتفاع والهوامش',
          paragraphs: [
            'من أكثر الأخطاء شيوعاً مطّ الشعارات العريضة أو الطولية قسراً داخل مربع مما يشوّه هوية العلامة التجارية. يعتمد محركنا على احتواء متمركز يحافظ على نسبة الأبعاد الأصلية للشعار بدقة داخل كل مربع.',
            'تظل الخلفية الشفافة في صور PNG وSVG محفوظة افتراضياً لتندمج الأيقونة بسلاسة مع التبويبات الفاتحة والداكنة. ويمكنك عند الحاجة اختيار لون خلفية ثابت وإضافة هامش داخلي من 0% إلى 25%.',
          ],
        },
        {
          heading: 'التصغير التدريجي عالي الجودة والترميز الثنائي لملف ICO',
          paragraphs: [
            'تصغير شعار بدقة 1024×1024 مباشرة إلى 16×16 في خطوة واحدة قد يسبب تكسّر الحواف الدقيقة. عند تجاوز ضعف الحجم الهدف، يمرر محرك AHADEX الرسم عبر سطح وسيط للحصول على أيقونات صغيرة واضحة ونقية.',
            'كما يدمج مُرمّز ICO الثنائي المكتوب بالكامل بلغة TypeScript إطارات PNG بأحجام 16×16 و32×32 و48×48 داخل حاوية ICONDIR قياسية مع الحفاظ على قناة الشفافية الكاملة 32-بت.',
          ],
        },
        {
          heading: 'تعقيم SVG الصارم والتحقق من الترويسات الثنائية للصور',
          paragraphs: [
            'توفر ملفات SVG وضوحاً متجهياً ممتازاً، لكنها قد تحمل أوسمة <script> أو معالجات أحداث أو عناصر foreignObject أو روابط خارجية خطرة. يفحص المولد كل ملف SVG ويرفض أي محتوى نشط قبل رسمه عبر Blob URL معزول على لوحة Canvas.',
            'وبالنسبة لصور PNG وJPEG، يتحقق المحرك من البايتات السحرية الفعلية وليس الامتداد فقط، مع فرض حدود أمان لأبعاد الصورة تصل إلى 8192 بكسل و25 ميجابكسل.',
          ],
        },
        {
          heading: 'كيفية تثبيت حزمة الأيقونات على موقعك الإلكتروني',
          paragraphs: [
            'بعد تنزيل حزمة ZIP وفك ضغطها، انقل جميع الملفات (favicon.ico وأيقونات PNG الستة وملف site.webmanifest) إلى مجلد الجذر العام لموقعك مثل /public أو public_html.',
            'بعد ذلك انسخ أوسمة HTML <link> من مساحة العمل وألصقها داخل وسم <head> في القالب الأساسي لموقعك لتتعرف المتصفحات ومحركات البحث على أيقوناتك فوراً.',
          ],
        },
        {
          heading: 'حل مشكلات عدم ظهور الأيقونة الجديدة أو ضبابيتها',
          paragraphs: [
            'تحتفظ المتصفحات بذاكرة تخزين مؤقت طويلة لأيقونات Favicon، لذا قد يستغرق تحديث التبويب المفتوح بعض الوقت بعد النشر. جرب الخطوات التالية للتحقق الفوري:',
          ],
          list: [
            'أجرِ تحديثاً قسرياً للصفحة أو افتح نافذة تصفح متخفٍ بعد رفع الملفات لتجاوز ذاكرة المتصفح المؤقتة.',
            'استخدم رمزاً بسيطاً أو حرفاً مميزاً بدلاً من النصوص الطويلة كي يظهر الشعار بوضوح في تبويبات 16×16 الصغيرة.',
            'تحقق من تباين الأيقونة باستخدام زر التبويب الداكن؛ وأضف خلفية فاتحة ثابتة مع هامش بسيط إذا اختفت الخطوط الداكنة.',
            'تأكد من أن المسار /site.webmanifest يعيد استجابة صالحة بصيغة JSON دون أخطاء.',
          ],
        },
      ],
      howItWorksHeading: 'طريقة الاستخدام',
      howItWorks: [
        {
          step: 1,
          title: 'ارفع شعارك أو صورتك',
          body: 'اسحب صورة PNG أو JPG/JPEG أو ملف SVG نظيفاً حتى 10 ميجابايت مباشرة من جهازك.',
        },
        {
          step: 2,
          title: 'خصص الخلفية والهوامش',
          body: 'اترك الخلفية شفافة للتكامل السلس أو اختر لون خلفية ثابتاً وهامشاً من 0% إلى 25%.',
        },
        {
          step: 3,
          title: 'عاين ونزّل الحزمة الكاملة',
          body: 'افحص الأحجام الستة على خلفيات مختلفة وانسخ أوسمة HTML ونزّل ملف ICO أو حزمة ZIP.',
        },
      ],
      useCasesHeading: 'حالات الاستخدام الشائعة',
      useCases: [
        {
          title: 'المواقع الجديدة وتطبيقات الويب والمحافظ الشخصية',
          body: 'جهّز كافة أيقونات التبويبات والإشارات المرجعية لمشاريع React وVite وNext.js والمواقع الثابتة خلال ثوانٍ.',
        },
        {
          title: 'تطبيقات الويب التقدمية (PWA) وملفات Manifest',
          body: 'احصل على أيقونات 192×192 و512×512 المطلوبة مع ملف site.webmanifest جاهز للتثبيت على أندرويد وChrome.',
        },
        {
          title: 'ظهور العلامة التجارية في نتائج بحث Google و Safari',
          body: 'وفر أيقونات 48×48 و180×180 دقيقة وفق توصيات محركات البحث وأجهزة Apple دون قص مشوه.',
        },
        {
          title: 'حماية الشعارات السرية قبل الإطلاق',
          body: 'حوّل شعارات العملاء والمشاريع غير المعلنة داخل متصفحك فقط دون إرسالها إلى أي خادم خارجي.',
        },
      ],
      supportedFormatsHeading: 'الصيغ المدعومة والمخرجات المُنشأة',
      tableHeaders: {
        format: 'الصيغة',
        mime: 'نوع MIME',
        handling: 'طريقة المعالجة',
        note: 'ملاحظات',
      },
      supportedFormatsTable: [
        {
          name: 'شعار PNG (RGBA)',
          mime: 'image/png',
          handling: 'يحافظ على قناة الشفافية ونسبة الأبعاد بالاحتواء المتمركز',
          note: 'الخيار المفضل عند الحاجة لأيقونات تبويب شفافة.',
        },
        {
          name: 'شعار متجهي SVG',
          mime: 'image/svg+xml',
          handling: 'فحص أمني صارم + تحويل دقيق إلى Canvas',
          note: 'الحد 2 ميجابايت؛ تُمنع السكربتات والروابط الخارجية.',
        },
        {
          name: 'صورة JPEG / JPG',
          mime: 'image/jpeg',
          handling: 'احتواء متناسب مع خيار الهامش ولون الخلفية',
          note: 'مناسب للصور المربعة وتحويلها إلى PNG وICO.',
        },
        {
          name: 'ملف ICO متعدد الإطارات',
          mime: 'image/x-icon',
          handling: 'يدمج إطارات 16×16 و32×32 و48×48 PNG في ملف واحد',
          note: 'متاح داخل حزمة ZIP أو عبر زر تنزيل منفصل.',
        },
      ],
      privacy: {
        heading: 'خصوصية تامة دون رفع أي ملفات للشعار',
        paragraphs: [
          'شعارات العلامات التجارية والعملاء أصول مهمة لا ينبغي رفعها إلى مواقع مجهولة. يقوم مولد AHADEX بفحص الترويسات وتعقيم SVG وتصغير الصور وتركيـب ملف ICO وضغط ZIP بالكامل داخل ذاكرة متصفحك.',
          'لا يتم إرسال أي بايت من صورك عبر الشبكة أو تخزينه في أي خادم، ويتم تحرير عناوين المعاينة المؤقتة فور المسح.',
        ],
      },
      limitations: {
        heading: 'القيود التقنية وحدود الموارد بشفافية',
        list: [
          'الحد الأقصى لحجم الملف 10 ميجابايت لصور PNG/JPEG و2 ميجابايت لملفات SVG، بحد أقصى للأبعاد 8192×8192 بكسل (25 ميجابكسل) للحفاظ على استجابة المتصفح.',
          'بسبب حظر الخطوط والروابط الخارجية داخل SVG لدواعي الأمان، حول نصوص الشعار داخل SVG إلى مسارات (Outlines) قبل الرفع.',
          'لإنشاء رسم مبسط لمقاس 16×16 مختلف تماماً عن شعار 512×512، يمكنك تشغيل الأداة مرتين واختيار الحجم المناسب.',
          'لا يتم إنشاء أيقونات SVG أحادية اللون المخصصة لتبويبات Safari المثبتة تلقائياً وتُعدل يدوياً عند الحاجة.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'ما هي أحجام Favicon التي ينشئها هذا المولد؟',
          answer:
            'ينتج المولد ستة أحجام PNG (16×16، 32×32، 48×48، 180×180 لأيقونة Apple Touch، 192×192 لأندرويد، و512×512 لتطبيقات PWA) بالإضافة إلى ملف favicon.ico متعدد الدقة يضم 16 و32 و48.',
        },
        {
          question: 'هل يتم رفع شعاري إلى خادم خارجي أثناء التحويل؟',
          answer:
            'لا، جميع عمليات فك التشفير والتصغير وبناء ICO وضغط ZIP تتم محلياً داخل متصفحك فقط دون إرسال أي بيانات.',
        },
        {
          question: 'كيف تتعامل الأداة مع الخلفيات الشفافة؟',
          answer:
            'يكون الوضع الشفاف مفعلاً تلقائياً ليحفظ شفافية شعارات PNG وSVG في جميع الأيقونات وداخل favicon.ico، مع إمكانية التبديل إلى لون خلفية ثابت في أي وقت.',
        },
        {
          question: 'هل يتشوه الشعار المستطيل داخل الأيقونة المربعة؟',
          answer:
            'لا، يحسب المحرك أبعاد الاحتواء المتناسبة مع توسيط الشعار عمودياً وأفقياً للحفاظ على نسبته الأصلية تماماً.',
        },
        {
          question: 'لماذا يتم حظر السكربتات أو روابط href الخارجية داخل SVG؟',
          answer:
            'تُعد السكربتات ومعالجات onload وforeignObject والروابط الشبكية داخل ملفات SVG ثغرات أمنية محتملة، لذا يتم حظرها لحماية المستخدم.',
        },
        {
          question: 'كيف أضيف الملفات المُنشأة إلى موقعي؟',
          answer:
            'فك ضغط حزمة ZIP وضع ملف favicon.ico وأيقونات PNG وsite.webmanifest في مجلد الجذر لموقعك، ثم الصق أوسمة HTML <link> داخل <head>.',
        },
        {
          question: 'هل يمكنني تنزيل ملف favicon.ico فقط أو حجم PNG واحد؟',
          answer:
            'نعم، إلى جانب زر تنزيل ZIP الكامل تتوفر أزرار تنزيل مباشرة لملف favicon.ico ولكل حجم PNG على حدة.',
        },
        {
          question: 'ما هي أفضل دقة للصورة الأصلية للحصول على أيقونة نقية؟',
          answer:
            'يُنصح برفع صورة PNG مربعة بدقة لا تقل عن 512×512 بكسل أو ملف SVG متجهي نظيف لضمان أوضح تفاصيل في كل الأحجام.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات وموارد ذات صلة',
      internalLinks: [
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'ضغط الصور', path: '/image-compressor/' },
        { label: 'محول JSON إلى CSV', path: '/json-to-csv/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المعايير والمراجع',
      references: [
        {
          label: 'MDN Web Docs – Defining Web App Icons and Favicons',
          url: 'https://developer.mozilla.org/en-US/docs/Web/Manifest/icons',
          note: 'المرجع القياسي لأيقونات 192×192 و512×512 وربط أوسمة HTML.',
        },
        {
          label: 'Google Search Central – Define a Favicon to Show in Search Results',
          url: 'https://developers.google.com/search/docs/appearance/favicon-in-search',
          note: 'إرشادات Google الرسمية لأيقونات البحث المربعة بمضاعفات 48 بكسل.',
        },
        {
          label: 'W3C Scalable Vector Graphics (SVG) 2 Specification',
          url: 'https://www.w3.org/TR/SVG2/',
          note: 'المعيار الرسمي لإحداثيات ورسوميات SVG المتجهية.',
        },
      ],
    },
    schema: {
      name: 'مولد أيقونات Favicon من AHADEX',
      description:
        'أنشئ أيقونات PNG بأحجام 16×16 إلى 512×512 و Apple Touch Icon وملف favicon.ico متعدد الأحجام و site.webmanifest محلياً في متصفحك.',
      browserRequirements: 'متصفح حديث يدعم HTML5 Canvas و JavaScript',
      featureList: [
        'دعم صور PNG و JPEG وملفات SVG المعقمة أمنياً',
        'إنشاء أيقونات 16×16 و32×32 و48×48 و180×180 و192×192 و512×512 PNG',
        'ترميز ملف favicon.ico ثنائي متعدد الإطارات (16 و32 و48)',
        'الحفاظ على الخلفية الشفافة ونسبة الأبعاد الأصلية',
        'تضمين site.webmanifest وأوسمة HTML وتنزيل حزمة ZIP كاملة',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'مولد أيقونات المواقع',
    },
  },
};
