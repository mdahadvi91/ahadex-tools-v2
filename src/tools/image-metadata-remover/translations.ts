/**
 * Complete English, Bengali, and Arabic localization dictionary for
 * AHADEX Image Metadata & EXIF Remover.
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

export interface ImageMetadataRemoverTranslation {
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
    readonly scanningLabel: string;
    readonly statsLabels: {
      readonly files: string;
      readonly gpsFlagged: string;
      readonly totalTags: string;
      readonly status: string;
      readonly statusReady: string;
      readonly statusCleaned: string;
    };
    readonly filesHeadingTemplate: string;
    readonly tagsCountTemplate: string;
    readonly removeFileAriaTemplate: string;
    readonly optionsHeading: string;
    readonly preserveIccLabel: string;
    readonly preserveIccHint: string;
    readonly bakeOrientationLabel: string;
    readonly bakeOrientationHint: string;
    readonly stripButtonSingle: string;
    readonly stripButtonPlural: string;
    readonly strippingButton: string;
    readonly clearButton: string;
    readonly downloadAllTemplate: string;
    readonly downloadOneButton: string;
    readonly inspectorHeading: string;
    readonly inspectorEmptySelected: string;
    readonly inspectorSearchLabel: string;
    readonly inspectorSearchPlaceholder: string;
    readonly inspectorEmptyFilter: string;
    readonly inspectorCleanMessage: string;
    readonly categoryTabs: {
      readonly all: string;
      readonly gps: string;
      readonly camera: string;
      readonly software: string;
      readonly color: string;
    };
    readonly tableHeaders: {
      readonly source: string;
      readonly field: string;
      readonly value: string;
      readonly exposure: string;
    };
    readonly riskLabels: {
      readonly 'high-gps': string;
      readonly 'medium-exif': string;
      readonly 'low-color-only': string;
      readonly clean: string;
    };
    readonly sensitiveYes: string;
    readonly sensitiveNo: string;
    readonly resultsHeading: string;
    readonly cleanedProofTemplate: string;
    readonly losslessLabel: string;
    readonly orientationBakedLabel: string;
    readonly iccKeptLabel: string;
    readonly zipFileName: string;
    readonly toastCleanSingle: string;
    readonly toastCleanPlural: string;
    readonly invalidFileFallback: string;
    readonly batchLimitError: string;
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

export const IMAGE_METADATA_REMOVER_TRANSLATIONS: Record<
  AppLocale,
  ImageMetadataRemoverTranslation
> = {
  en: {
    hero: {
      eyebrow: ['Privacy Inspector', 'JPG · PNG · WebP', 'Lossless Stripping'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: HERO.directAnswer,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Three-step image metadata inspection and removal workspace',
      steps: [
        {
          number: '1',
          title: 'Upload & Auto-Scan',
          detail: 'Inspect GPS, EXIF, XMP, and text chunks instantly in browser memory.',
        },
        {
          number: '2',
          title: 'Review & Configure',
          detail: 'Filter flagged fields and choose ICC color or orientation preferences.',
        },
        {
          number: '3',
          title: 'Strip & Re-Scan',
          detail: 'Remove headers losslessly, verify remaining scanned tags, and download.',
        },
      ],
    },
    tool: {
      dropzoneHint: 'Drop JPG, PNG, or WebP photos here (up to 30 images, 25 MB each)',
      errorTitle: 'Could not read image metadata',
      scanningLabel: 'Scanning binary image headers...',
      statsLabels: {
        files: 'Loaded Files',
        gpsFlagged: 'GPS Flagged',
        totalTags: 'Metadata Tags',
        status: 'Status',
        statusReady: 'Ready to clean',
        statusCleaned: 'Verified clean',
      },
      filesHeadingTemplate: 'Queued Images ({count})',
      tagsCountTemplate: '{count} tags',
      removeFileAriaTemplate: 'Remove {fileName}',
      optionsHeading: 'Cleaning Options',
      preserveIccLabel: 'Preserve ICC color profile',
      preserveIccHint:
        'Keep Display P3 / sRGB monitor color calibration while removing EXIF & GPS.',
      bakeOrientationLabel: 'Auto-fix rotated orientation',
      bakeOrientationHint:
        'Rotate portrait JPGs upright in pixels before deleting their EXIF Orientation tag.',
      stripButtonSingle: 'Remove Metadata (1 Image)',
      stripButtonPlural: 'Remove Metadata ({count} Images)',
      strippingButton: 'Cleaning metadata...',
      clearButton: 'Clear All',
      downloadAllTemplate: 'Download All ({count})',
      downloadOneButton: 'Download Clean',
      inspectorHeading: 'Metadata Inspector',
      inspectorEmptySelected: 'Select any queued image to inspect its embedded metadata tags.',
      inspectorSearchLabel: 'Filter metadata fields',
      inspectorSearchPlaceholder: 'Search GPS, Canon, lens, software, date...',
      inspectorEmptyFilter: 'No metadata fields match the active category or search filter.',
      inspectorCleanMessage: 'No EXIF, GPS, XMP, IPTC, or comment headers detected in this file.',
      categoryTabs: {
        all: 'All Tags',
        gps: 'GPS & Location',
        camera: 'Camera & Dates',
        software: 'Software & XMP',
        color: 'Color & Other',
      },
      tableHeaders: {
        source: 'Container',
        field: 'Tag / Field',
        value: 'Detected Value',
        exposure: 'Privacy',
      },
      riskLabels: {
        'high-gps': 'GPS Coordinates Found',
        'medium-exif': 'EXIF / Text Found',
        'low-color-only': 'ICC Color Only',
        clean: 'No EXIF / GPS Detected',
      },
      sensitiveYes: 'Personal / Device',
      sensitiveNo: 'Technical',
      resultsHeading: 'Verified Cleaned Files',
      cleanedProofTemplate: '{removed} tags stripped · {remaining} sensitive tags remaining',
      losslessLabel: 'Lossless header strip',
      orientationBakedLabel: 'Orientation baked upright',
      iccKeptLabel: 'ICC kept',
      zipFileName: 'ahadex-cleaned-images.zip',
      toastCleanSingle: 'Cleaned metadata from 1 image locally.',
      toastCleanPlural: 'Cleaned metadata from {count} images locally.',
      invalidFileFallback:
        'Could not process {fileName}. Please verify it is a valid JPG, PNG, or WebP.',
      batchLimitError: 'Batch limit exceeded (maximum 30 files or 150 MB total).',
      nextWorkflowLinks: [
        { label: 'Compress Image', path: '/image-compressor/', hint: 'Shrink file weight next' },
        { label: 'Resize Image', path: '/image-resizer/', hint: 'Set exact pixel dimensions' },
        { label: 'Convert to PDF', path: '/image-to-pdf/', hint: 'Bundle cleaned photos' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to Remove EXIF Metadata in Three Steps',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common Privacy & Publishing Workflows',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported Image Containers & Stripped Metadata',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME Type',
        handling: 'Cleaning Method',
        note: 'Headers Inspected & Removed',
      },
      supportedFormatsTable: SUPPORTED_FORMATS,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently Asked Questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Related AHADEX Image Tools',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Technical References & Standards',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX Image Metadata & EXIF Remover',
      description:
        'Browser-based privacy inspector and EXIF remover for stripping GPS coordinates, camera info, XMP, IPTC, and text chunks from JPG, PNG, and WebP photos.',
      browserRequirements: 'Modern browser with FileReader and Canvas API support',
      featureList: [
        'EXIF and TIFF IFD inspection in Little-Endian and Big-Endian formats',
        'GPS DMS coordinate detection and decimal degree display',
        'Lossless JPEG segment, PNG chunk, and WebP RIFF metadata removal',
        'Optional ICC color profile retention and orientation normalization',
        'Single and batch ZIP clean downloads with zero server uploads',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Image Metadata & EXIF Remover',
    },
  },
  bn: {
    hero: {
      eyebrow: ['প্রাইভেসি ইন্সপেক্টর', 'JPG · PNG · WebP', 'লসলেস মেটাডাটা রিমুভার'],
      h1: 'ফ্রি ইমেজ মেটাডাটা ও EXIF রিমুভার',
      tagline:
        'ছবি অনলাইনে শেয়ার করার আগে লুকানো GPS লোকেশন, ক্যামেরার মডেল, তারিখ ও XMP তথ্য পরীক্ষা করুন এবং কোয়ালিটি নষ্ট না করেই ব্রাউজার থেকে মুছে ফেলুন।',
      directAnswer:
        'AHADEX ইমেজ মেটাডাটা ও EXIF রিমুভার আপনার ব্রাউজারের ভেতরেই JPG, PNG এবং WebP ছবিতে লুকানো GPS কো-অর্ডিনেট, ক্যামেরা ও লেন্সের তথ্য, টাইমস্ট্যাম্প, XMP এবং টেক্সট চাঙ্ক স্ক্যান করে ও কোনো সার্ভারে আপলোড না করেই নিরাপদে মুছে দেয়।',
      trustSignals: [
        'সম্পূর্ণ ব্রাউজারের ভেতরে কাজ করে',
        'সার্ভারে কোনো ছবি আপলোড হয় না',
        'ছবির পিক্সেল কোয়ালিটি অটুট থাকে',
      ],
    },
    wizard: {
      workspaceAria: 'তিন ধাপের ইমেজ মেটাডাটা পরীক্ষা ও মোছার ওয়ার্কস্পেস',
      steps: [
        {
          number: '১',
          title: 'আপলোড ও অটো-স্ক্যান',
          detail: 'ছবি যুক্ত করামাত্রই ব্রাউজারে GPS, EXIF, XMP ও টেক্সট চাঙ্ক স্ক্যান হবে।',
        },
        {
          number: '২',
          title: 'তথ্য যাচাই ও সেটিংস',
          detail: 'ট্যাব ও সার্চ দিয়ে ট্যাগ দেখুন এবং ICC রঙ বা রোটেট অপশন বেছে নিন।',
        },
        {
          number: '৩',
          title: 'মেটাডাটা মুছে পুনরায় যাচাই করুন',
          detail: 'স্ক্যান করা EXIF ও GPS ট্যাগ মোছা হয়েছে কিনা যাচাই করে ছবি বা ZIP সেভ করুন।',
        },
      ],
    },
    tool: {
      dropzoneHint: 'এখানে JPG, PNG বা WebP ছবি ছাড়ুন (একসাথে সর্বোচ্চ ৩০টি, প্রতিটি ২৫ MB পর্যন্ত)',
      errorTitle: 'ছবির মেটাডাটা পড়া যায়নি',
      scanningLabel: 'ছবির বাইনারি হেডার স্ক্যান করা হচ্ছে...',
      statsLabels: {
        files: 'যুক্ত ছবি',
        gpsFlagged: 'GPS পাওয়া গেছে',
        totalTags: 'মোট ট্যাগ',
        status: 'অবস্থা',
        statusReady: 'পরিষ্কারের জন্য প্রস্তুত',
        statusCleaned: 'যাচাইকৃত পরিষ্কার',
      },
      filesHeadingTemplate: 'নির্বাচিত ছবিসমূহ ({count})',
      tagsCountTemplate: '{count}টি ট্যাগ',
      removeFileAriaTemplate: '{fileName} তালিকা থেকে সরান',
      optionsHeading: 'মেটাডাটা মোছার সেটিংস',
      preserveIccLabel: 'ICC কালার প্রোফাইল সংরক্ষণ করুন',
      preserveIccHint:
        'EXIF ও GPS মুছে ফেলেও মনিটরের Display P3 বা sRGB রঙের সঠিক ভারসাম্য বজায় রাখুন।',
      bakeOrientationLabel: 'ঘোরানো ছবি সোজা করে সেভ করুন',
      bakeOrientationHint:
        'ফোনের পোর্ট্রেট JPG-র Orientation ট্যাগ মোছার আগে ছবিটি সঠিকভাবে সোজা করে নিন।',
      stripButtonSingle: 'মেটাডাটা মুছুন (১টি ছবি)',
      stripButtonPlural: 'মেটাডাটা মুছুন ({count}টি ছবি)',
      strippingButton: 'মেটাডাটা মোছা হচ্ছে...',
      clearButton: 'সব মুছুন',
      downloadAllTemplate: 'সব ডাউনলোড ({count})',
      downloadOneButton: 'পরিষ্কার ছবি নামান',
      inspectorHeading: 'লাইভ মেটাডাটা ইন্সপেক্টর',
      inspectorEmptySelected: 'তালিকার যেকোনো ছবিতে ক্লিক করে লুকানো মেটাডাটা দেখুন।',
      inspectorSearchLabel: 'মেটাডাটা ফিল্ড খুঁজুন',
      inspectorSearchPlaceholder: 'GPS, ক্যামেরা, তারিখ বা সফটওয়্যার লিখুন...',
      inspectorEmptyFilter: 'বর্তমান ক্যাটাগরি বা সার্চের সাথে কোনো মেটাডাটা মেলেনি।',
      inspectorCleanMessage: 'এই ছবিতে কোনো EXIF, GPS, XMP, IPTC বা কমেন্ট হেডার পাওয়া যায়নি।',
      categoryTabs: {
        all: 'সব ট্যাগ',
        gps: 'GPS ও লোকেশন',
        camera: 'ক্যামেরা ও তারিখ',
        software: 'সফটওয়্যার ও XMP',
        color: 'রঙ ও অন্যান্য',
      },
      tableHeaders: {
        source: 'উৎস',
        field: 'মেটাডাটা ফিল্ড',
        value: 'প্রাপ্ত মান',
        exposure: 'গোপনীয়তা',
      },
      riskLabels: {
        'high-gps': 'GPS লোকেশন রয়েছে',
        'medium-exif': 'EXIF / টেক্সট রয়েছে',
        'low-color-only': 'শুধু ICC রঙের তথ্য',
        clean: 'EXIF / GPS পাওয়া যায়নি',
      },
      sensitiveYes: 'ব্যক্তিগত / ডিভাইস',
      sensitiveNo: 'টেকনিক্যাল',
      resultsHeading: 'যাচাইকৃত পরিষ্কার ছবিসমূহ',
      cleanedProofTemplate: '{removed}টি ট্যাগ মোছা হয়েছে · {remaining}টি সংবেদনশীল ট্যাগ অবশিষ্ট',
      losslessLabel: 'লসলেস হেডার রিমুভ',
      orientationBakedLabel: 'অরিয়েন্টেশন স্থায়ীভাবে সোজা হয়েছে',
      iccKeptLabel: 'ICC রাখা হয়েছে',
      zipFileName: 'ahadex-cleaned-images.zip',
      toastCleanSingle: '১টি ছবির মেটাডাটা সফলভাবে মুছে ফেলা হয়েছে।',
      toastCleanPlural: '{count}টি ছবির মেটাডাটা সফলভাবে মুছে ফেলা হয়েছে।',
      invalidFileFallback: '{fileName} ফাইলটি পড়া যায়নি। সঠিক JPG, PNG বা WebP দিন।',
      batchLimitError: 'ব্যাচ সীমা অতিক্রম করেছে (সর্বোচ্চ ৩০টি ছবি বা মোট ১৫০ MB)।',
      nextWorkflowLinks: [
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/', hint: 'ফাইল সাইজ কমান' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/', hint: 'পিক্সেল মাপ ঠিক করুন' },
        { label: 'ইমেজ থেকে PDF', path: '/image-to-pdf/', hint: 'পরিষ্কার ছবি PDF বানান' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'ছবি শেয়ার করার আগে EXIF ও মেটাডাটা কেন পরীক্ষা ও মুছে ফেলবেন?',
          paragraphs: [
            'স্মার্টফোন বা DSLR ক্যামেরা দিয়ে প্রতিটি ছবি তোলার সময় ফাইলের ভেতরে ছবির পিক্সেলের পাশাপাশি অনেক লুকানো তথ্য বা মেটাডাটা সংরক্ষিত হয়। JPEG APP1, PNG eXIf বা WebP EXIF অংশে ছবির ঠিক কোন জায়গায় তোলা হয়েছে তার সঠিক GPS অক্ষাংশ-দ্রাঘিমাংশ, ক্যামেরা ও লেন্সের মডেল, সিরিয়াল নম্বর, ছবি তোলার সঠিক সময় এবং এডিটিং সফটওয়্যারের নাম জমা থাকে।',
            'আপনি যখন কেনাবেচার মার্কেটপ্লেসে, ফোরামে, ইমেইলে বা ডকুমেন্ট যাচাইয়ের জন্য মূল ছবিটি সরাসরি পাঠান, তখন অপর পক্ষ খুব সহজেই মেটাডাটা ভিউয়ার ব্যবহার করে আপনার বাসা বা অফিসের লোকেশন এবং ডিভাইসের পরিচয় জেনে ফেলতে পারে। ব্যক্তিগত গোপনীয়তা রক্ষার জন্য শেয়ার করার আগে অপ্রয়োজনীয় সব মেটাডাটা মুছে ফেলা অত্যন্ত জরুরি।',
          ],
          list: [
            'অনলাইনে পুরোনো পণ্য বিক্রির বিজ্ঞাপনে বাড়ির ঠিকানা বা GPS লোকেশন ফাঁস হওয়া রোধ করুন।',
            'ফোন বা ক্যামেরার মডেল, লেন্স সিরিয়াল ও সঠিক টাইমজোন তথ্য আড়াল রাখুন।',
            'Adobe XMP হিস্ট্রি, Photoshop ট্যাগ এবং PNG-র তরে লুকানো tEXt/iTXt কমেন্ট বা প্রম্পট মুছুন।',
            'অপ্রয়োজনীয় হেডার সরিয়ে ছবির কোয়ালিটি নষ্ট না করেই নিরাপদ কপি তৈরি করুন।',
          ],
        },
        {
          heading: 'এই EXIF রিমুভার কীভাবে JPG, PNG ও WebP মেটাডাটা পরিষ্কার করে',
          paragraphs: [
            'অনেক সাধারণ অনলাইন টুল ছবি পরিষ্কার করার নাম করে Canvas-এ নতুন করে JPEG সেভ করে, যার ফলে ছবি কিছুটা ঝাপসা হয়ে যায়। AHADEX ইমেজ মেটাডাটা ও EXIF রিমুভার বাইনারি সেগমেন্টের ওপর কাজ করে যাতে মূল ছবির পিক্সেল সম্পূর্ণ অটুট থাকে।',
            'JPEG ছবির ক্ষেত্রে টুলটি FF D8 থেকে Start of Scan (FF DA) পর্যন্ত প্রতিটি মার্কার স্ক্যান করে EXIF, GPS, XMP, IPTC ও কমেন্ট সেগমেন্ট শনাক্ত করে এবং পরিষ্কার করার সময় সেগুলো বাদ দিয়ে মূল স্ক্যান ডেটা অপরিবর্তিত রাখে। PNG ও WebP ছবির ক্ষেত্রেও eXIf, tEXt, zTXt, iTXt, tIME ও RIFF EXIF/XMP চাঙ্ক বাদ দিয়ে বৈধ ফাইল গঠন বজায় রাখে।',
          ],
          list: [
            'JPEG (.jpg, .jpeg): লসলেসভাবে APP1 EXIF/GPS/XMP, APP12/APP13 IPTC, IFD1 থাম্বনেইল এবং COM কমেন্ট মুছে দেয়।',
            'PNG (.png): মূল IHDR ও IDAT পিক্সেল চাঙ্ক অক্ষুণ্ণ রেখে eXIf (TIFF/GPS), tEXt, zTXt, iTXt ও tIME টাইমস্ট্যাম্প সরিয়ে ফেলে।',
            'WebP (.webp): RIFF চাঙ্ক গঠন বিশ্লেষণ করে EXIF ও XMP চাঙ্ক মোছে, VP8X ফ্ল্যাগ আপডেট করে এবং RIFF দৈর্ঘ্য হেডার ঠিক রাখে।',
            'ঐচ্ছিক ICC কালার প্রোফাইল সংরক্ষণ: প্রিন্ট ও Display P3 রঙের নিখুঁত ভারসাম্যের জন্য APP2 / iCCP / ICCP প্রোফাইল রাখতে বা চাইলে তাও মুছতে পারেন।',
          ],
        },
        {
          heading: 'বাস্তব ব্যবহার: কখন মেটাডাটা রিমুভার কাজে আসে',
          paragraphs: [
            'ধরুন আপনি ঘরের সামনে বা ছাদে দাঁড়িয়ে কোনো আসবাব বা বাইকের ছবি তুলে অনলাইন বিজ্ঞাপনে দিতে চান। ছবিতে কোনো বাড়ির নম্বর দেখা না গেলেও ফোনের তোলা JPEG ফাইলের GPS IFD সেকশনে কয়েক মিটারের মধ্যে আপনার সঠিক অবস্থান লেখা থাকতে পারে। আপলোড করে স্ক্যান করলেই লাল সতর্কতাসহ লোকেশন ধরা পড়ে এবং এক ক্লিকে তা মোছা যায়।',
            'একইভাবে ডিজাইনাররা অনেক সময় PNG গ্রাফিক্স এক্সপোর্ট করার সময় tIME ও tEXt চাঙ্কে কম্পিউটারের নাম বা সফটওয়্যারের তথ্য রেখে দেন। একসাথে ৩০টি ছবি পর্যন্ত স্ক্যান ও পরিষ্কার করে একটি ZIP ফাইলে ডাউনলোড করা যায়।',
          ],
        },
        {
          heading: 'পোর্ট্রেট ছবি উল্টে যাওয়া ঠেকাতে অরিয়েন্টেশন ঠিক রাখা',
          paragraphs: [
            'অধিকাংশ স্মার্টফোন খাড়া বা পোর্ট্রেট ছবি তোলার সময় পিক্সেলগুলো পাশ ফিরিয়ে সেভ করে এবং EXIF Orientation ট্যাগে (যেমন 6 বা 8) ঘোরানোর নির্দেশ লিখে রাখে। পিক্সেল না ঘুরিয়ে সরাসরি Orientation ট্যাগ মুছে দিলে পুরোনো অনেক সফটওয়্যারে ছবিটি কাত হয়ে দেখা যেতে পারে।',
            'তাই কোনো JPEG ছবিতে 1-এর বেশি Orientation পাওয়া গেলে আমাদের "ঘোরানো ছবি সোজা করে সেভ করুন" অপশনটি পিক্সেলকে সঠিকভাবে সোজা করে তারপর সমস্ত EXIF হেডার মুছে দেয়।',
          ],
        },
        {
          heading: 'সমস্যা ও সমাধান (Troubleshooting)',
          paragraphs: [
            'যদি আপনার আপলোড করা ছবিতে কোনো GPS বা EXIF ট্যাগ না দেখায়, তবে বুঝতে হবে ছবিটি আগে থেকেই কোনো মেসেজিং অ্যাপ বা সোশ্যাল মিডিয়ার মাধ্যমে কম্প্রেস হয়ে মেটাডাটা হারিয়েছে। আর যদি পরিষ্কার করার পর শুধু ICC কালার প্রোফাইল দেখা যায়, তবে বুঝবেন আপনি "ICC কালার প্রোফাইল সংরক্ষণ করুন" অপশনটি চালু রেখেছেন।',
          ],
          list: [
            'পরিষ্কার করার পর পোর্ট্রেট ছবি কাত দেখায়: "ঘোরানো ছবি সোজা করে সেভ করুন" টিক চিহ্ন দিয়ে আবার পরিষ্কার করুন।',
            'HEIC, RAW বা SVG সাপোর্ট না করা: ফোনের HEIC বা ক্যামেরার RAW ছবি আগে JPG/PNG-এ রূপান্তর করে আপলোড করুন।',
            'বড় ব্যাচে ধীরগতি হলে: একবারে ১০ থেকে ২০টি ছবি দিয়ে কাজ করলে ব্রাউজারের মেমরি হালকা থাকে।',
            'স্ক্যানে কোনো ট্যাগ না দেখালে: আপনার ছবিতে কোনো EXIF, GPS, XMP, IPTC বা কমেন্ট হেডার নেই।',
          ],
        },
        {
          heading: 'দ্বিতীয় ধাপের স্বয়ংক্রিয় পুনঃযাচাই ব্যবস্থা',
          paragraphs: [
            'মেটাডাটা মোছার বাটনে ক্লিক করার পর টুলটি পরিষ্কার হওয়া প্রতিটি ফাইল আবার বাইনারি স্ক্যান করে। ফলে ডাউনলোডের আগেই আপনি দেখতে পান কতটি স্ক্যানকৃত ট্যাগ মোছা হয়েছে এবং কোনো সংবেদনশীল ট্যাগ অবশিষ্ট আছে কিনা।',
          ],
        },
      ],
      howItWorksHeading: 'তিন ধাপে ছবি থেকে EXIF ও GPS মুছুন',
      howItWorks: [
        {
          step: 1,
          title: 'ছবি যুক্ত করুন ও অটো-স্ক্যান দেখুন',
          body: 'সর্বোচ্চ ৩০টি JPG, PNG বা WebP ছবি নির্বাচন করুন। ব্রাউজার সাথে সাথেই GPS, ক্যামেরা ও XMP তথ্য দেখাবে।',
        },
        {
          step: 2,
          title: 'ট্যাগ ফিল্টার ও অপশন ঠিক করুন',
          body: 'ক্যাটাগরি ট্যাবে গিয়ে সংবেদনশীল ফিল্ড দেখুন এবং ICC রঙ বা অরিয়েন্টেশন অপশন নির্বাচন করুন।',
        },
        {
          step: 3,
          title: 'পরিষ্কার করে যাচাইকৃত ফাইল ডাউনলোড করুন',
          body: 'মেটাডাটা মুছুন ক্লিক করে ০ ট্যাগ নিশ্চিত হন এবং আলাদা ছবি বা একসাথে ZIP ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'জনপ্রিয় ব্যবহারের ক্ষেত্রসমূহ',
      useCases: [
        {
          title: 'মার্কেটপ্লেস ও অনলাইন বিজ্ঞাপন',
          body: 'বাড়ির সামনে তোলা ছবির GPS অক্ষাংশ-দ্রাঘিমাংশ মুছে নিরাপদে অনলাইনে পণ্য বিক্রি করুন।',
        },
        {
          title: 'সাংবাদিকতা ও ফিল্ড ফটোগ্রাফি',
          body: 'প্রকাশনার আগে ক্যামেরার সিরিয়াল নম্বর, সময় ও ডিভাইস স্বাক্ষর নিরাপদে সরিয়ে ফেলুন।',
        },
        {
          title: 'ওয়েবসাইট ও ব্লগ অপ্টিমাইজেশন',
          body: 'অতিরিক্ত XMP, থাম্বনেইল ও সফটওয়্যার হেডার বাদ দিয়ে ওয়েব ছবি হালকা ও পরিচ্ছন্ন রাখুন।',
        },
        {
          title: 'ডকুমেন্ট জমা ও ভেরিফিকেশন',
          body: 'কোনো ছবি বা স্ক্যান আপলোড করার আগে তাতে কী মেটাডাটা লুকানো আছে তা আগেভাগেই যাচাই করুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত ফরম্যাট ও মোছা মেটাডাটার তালিকা',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        handling: 'পরিষ্কার পদ্ধতি',
        note: 'পরীক্ষিত ও মোছা মেটাডাটা',
      },
      supportedFormatsTable: [
        {
          name: 'JPEG (.jpg, .jpeg)',
          mime: 'image/jpeg',
          handling: 'লসলেস মার্কার স্ট্রিপিং (প্রয়োজনে অরিয়েন্টেশন ফিক্সসহ)',
          note: 'EXIF, GPS, XMP, IPTC, IFD1 থাম্বনেইল ও COM কমেন্ট সরানো হয়।',
        },
        {
          name: 'PNG (.png)',
          mime: 'image/png',
          handling: 'লসলেস চাঙ্ক ফিল্টারিং (মূল IDAT পিক্সেল অক্ষুণ্ণ থাকে)',
          note: 'eXIf, tEXt, zTXt, iTXt ও tIME টাইমস্ট্যাম্প মুছে ফেলা হয়।',
        },
        {
          name: 'WebP (.webp)',
          mime: 'image/webp',
          handling: 'লসলেস RIFF চাঙ্ক ফিল্টারিং ও VP8X ফ্ল্যাগ আপডেট',
          note: 'অ্যানিমেটেড WebP অক্ষুণ্ণ রেখে EXIF ও XMP চাঙ্ক সরানো হয়।',
        },
      ],
      privacy: {
        heading: 'আপনার ডিভাইসেই প্রাইভেসি — কোনো সার্ভার আপলোড নেই',
        paragraphs: [
          'গোপন লোকেশন মুছে ফেলার জন্য ছবি অন্য কোনো সার্ভারে পাঠানো যুক্তিযুক্ত নয়। তাই AHADEX ইমেজ মেটাডাটা রিমুভার সম্পূর্ণভাবে আপনার ব্রাউজারের লোকাল মেমরিতে কাজ করে।',
          'আপনার ছবি, GPS কো-অর্ডিনেট বা কোনো ট্যাগের তথ্য কখনোই ইন্টারনেটে পাঠানো হয় না এবং ব্রাউজার ট্যাব বন্ধ করলেই সব ডেটা সাথে সাথে মুছে যায়।',
        ],
      },
      limitations: {
        heading: 'সীমাবদ্ধতা ও অসমর্থিত মেটাডাটার পরিসীমা',
        list: [
          'প্রতি ফাইল সর্বোচ্চ ২৫ MB এবং এক ব্যাচে সর্বোচ্চ ৩০টি (১৫০ MB) JPG, PNG বা WebP সমর্থিত।',
          'HEIC/HEIF, ক্যামেরা RAW (CR2, NEF, DNG), GIF, AVIF, PDF বা SVG ফাইল সরাসরি সাপোর্ট করে না।',
          'অজানা প্রোপ্রাইটারি MakerNote বা স্ট্যান্ডার্ডের বাইরের গোপন চাঙ্ক আলাদাভাবে ডিকোড করা হয় না (JPEG-এ অপ্রয়োজনীয় APPn সেগমেন্ট পুরোটা সরানো হয়)।',
          'ছবির দৃশ্যমান পিক্সেলের ওপর লেখা ওয়াটারমার্ক বা ছাপা তারিখ মেটাডাটা রিমুভার দিয়ে মোছা যায় না।',
          'ঘোরানো পোর্ট্রেট JPEG (Orientation > 1) সোজা করতে অপশন চালু রাখলে শুধু সেই ছবিটি উচ্চ কোয়ালিটিতে পুনরায় এনকোড হয়।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
      faq: [
        {
          question: 'EXIF মেটাডাটা মুছে ফেললে কি ছবির কোয়ালিটি নষ্ট হয়?',
          answer:
            'না। সাধারণ অবস্থায় JPG, PNG ও WebP ফাইলের পিক্সেল পুনরায় কম্প্রেস না করেই কেবল মেটাডাটা অংশ সরানো হয়, ফলে কোয়ালিটি শতভাগ অটুট থাকে। শুধু কাত হয়ে থাকা ফোনের পোর্ট্রেট ছবি সোজা করার সময় উচ্চ কোয়ালিটিতে পিক্সেল রোটেশন সেভ করা হয়।',
        },
        {
          question: 'এই টুল কি ছবি থেকে GPS লোকেশন খুঁজে বের করে মুছতে পারে?',
          answer:
            'হ্যাঁ। এটি JPEG APP1, PNG eXIf এবং WebP EXIF-এর ভেতর থেকে GPS অক্ষাংশ ও দ্রাঘিমাংশ পড়ে দেখায় এবং পুরো GPS ডিরেক্টরি মুছে ফেলে।',
        },
        {
          question: 'আমার ছবি কি AHADEX সার্ভারে আপলোড হয়?',
          answer: 'কখনোই না। সব স্ক্যানিং ও মেটাডাটা পরিষ্কারের কাজ আপনার নিজের ব্রাউজারেই সম্পন্ন হয়।',
        },
        {
          question: 'ICC কালার প্রোফাইল রাখা উচিত নাকি মুছে ফেলা ভালো?',
          answer:
            'ICC প্রোফাইলে কোনো GPS বা ব্যক্তিগত পরিচয় থাকে না; এটি কেবল Display P3 বা প্রিন্টের রঙ ঠিক রাখে। তবে আপনি চাইলে এটিও বন্ধ করে মুছে ফেলতে পারবেন।',
        },
        {
          question: 'পোর্ট্রেট ছবি মেটাডাটা মোছার পর অনেক সময় কাত হয়ে যায় কেন?',
          answer:
            'স্মার্টফোন অনেক সময় ছবি পাশ ফিরিয়ে সেভ করে EXIF Orientation ট্যাগ দেয়। শুধু ট্যাগ মুছলে ছবি কাত হয়ে যেতে পারে। আমাদের Auto-fix অপশনটি আগে ছবি সোজা করে তারপর ট্যাগ মোছে।',
        },
        {
          question: 'PNG ও WebP ছবিতে কী ধরনের মেটাডাটা থাকতে পারে?',
          answer:
            'PNG ছবিতে eXIf, tEXt, zTXt, iTXt (যেমন XMP বা সফটওয়্যারের নাম) এবং tIME তারিখ থাকে। WebP-তে EXIF ও XMP চাঙ্ক থাকে। এই টুল সবগুলোই পরিষ্কার করে।',
        },
        {
          question: 'একসাথে একাধিক ছবির মেটাডাটা মুছে ZIP ডাউনলোড করা যাবে?',
          answer:
            'হ্যাঁ, একসাথে সর্বোচ্চ ৩০টি ছবি যুক্ত করে পরিষ্কার করতে এবং সবগুলো এক ক্লিকে ZIP হিসেবে ডাউনলোড করতে পারবেন।',
        },
        {
          question: 'হোয়াটসঅ্যাপ বা ফেসবুক থেকে নামানো ছবিতে ট্যাগ শূন্য দেখায় কেন?',
          answer:
            'সোশ্যাল মিডিয়া ও মেসেজিং প্ল্যাটফর্মগুলো ছবি আপলোডের সময় স্বয়ংক্রিয়ভাবে EXIF ও GPS মুছে দেয়, তাই আপনার সেই কপিটি আগে থেকেই পরিষ্কার।',
        },
        {
          question: 'মেটাডাটা মুছলে কি ছবির ওপর লেখা তারিখ বা ওয়াটারমার্ক মুছে যায়?',
          answer:
            'না। মেটাডাটা রিমুভার কেবল ফাইলের ভেতরে লুকানো টেকনিক্যাল হেডার মোছে, ছবির ওপর দৃশ্যমান কোনো লেখা সরায় না।',
        },
      ],
      relatedWorkflowsHeading: 'অন্যান্য প্রয়োজনীয় AHADEX ইমেজ টুল',
      internalLinks: [
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'ইমেজ থেকে PDF', path: '/image-to-pdf/' },
        { label: 'ব্যাকগ্রাউন্ড রিমুভার', path: '/remove-background/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'কারিগরি রেফারেন্স ও স্ট্যান্ডার্ড',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX ইমেজ মেটাডাটা ও EXIF রিমুভার',
      description:
        'ব্রাউজারে কোনো আপলোড ছাড়াই JPG, PNG ও WebP ছবি থেকে GPS লোকেশন, ক্যামেরা EXIF, XMP ও গোপন তথ্য পরীক্ষা এবং লসলেসভাবে মোছার ফ্রি টুল।',
      browserRequirements: 'FileReader ও Canvas সমর্থিত আধুনিক ব্রাউজার',
      featureList: [
        'Little-Endian ও Big-Endian EXIF এবং TIFF IFD ডিকোডিং',
        'GPS লোকেশন শনাক্তকরণ ও অক্ষাংশ-দ্রাঘিমাংশ প্রদর্শন',
        'লসলেস JPEG, PNG এবং WebP মেটাডাটা ও চাঙ্ক রিমুভাল',
        'ICC কালার প্রোফাইল সংরক্ষণ ও পোর্ট্রেট অরিয়েন্টেশন ফিক্স',
        'একসাথে একাধিক ছবি পরিষ্কার ও ZIP ডাউনলোড',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'ইমেজ মেটাডাটা ও EXIF রিমুভার',
    },
  },
  ar: {
    hero: {
      eyebrow: ['فحص الخصوصية', 'JPG · PNG · WebP', 'إزالة دون فقدان الجودة'],
      h1: 'أداة إزالة بيانات الصور و EXIF مجاناً',
      tagline:
        'افحص إحداثيات GPS المخفية ونوع الكاميرا وملفات XMP والتواريخ داخل صور JPG وPNG وWebP ثم احذفها محلياً دون التأثير على جودة الصورة.',
      directAnswer:
        'تقوم أداة إزالة بيانات الصور و EXIF من AHADEX بفحص إحداثيات الموقع الجغرافي GPS ومعلومات الكاميرا والعدسة والتواريخ وبيانات XMP ونصوص PNG مباشرة داخل متصفحك، ثم تزيلها بأمان من ملفات JPG وPNG وWebP دون رفع صورك إلى أي خادم.',
      trustSignals: [
        'تعمل بالكامل داخل متصفحك',
        'لا يتم رفع أي صورة إلى الخادم',
        'تحافظ على دقة وجودة البكسل',
      ],
    },
    wizard: {
      workspaceAria: 'مساحة عمل من ثلاث خطوات لفحص وإزالة بيانات الصور',
      steps: [
        {
          number: '١',
          title: 'رفع الصور والفحص التلقائي',
          detail: 'افحص GPS و EXIF و XMP والتعليقات المخفية فوراً داخل ذاكرة المتصفح.',
        },
        {
          number: '٢',
          title: 'مراجعة البيانات والخيارات',
          detail: 'فلتر الحقول الحساسة وحدد خيار ألوان ICC أو تصحيح تدوير الصور الرأسية.',
        },
        {
          number: '٣',
          title: 'إزالة التحقق وإعادة الفحص',
          detail: 'احذف الرؤوس المكتشفة وأعد الفحص للتحقق من البيانات المتبقية قبل التحميل.',
        },
      ],
    },
    tool: {
      dropzoneHint: 'اسحب صور JPG أو PNG أو WebP هنا (حتى 30 صورة، بحد أقصى 25 ميجابايت للصورة)',
      errorTitle: 'تعذر قراءة بيانات الصورة',
      scanningLabel: 'جاري فحص ترويسات الصورة الثنائية...',
      statsLabels: {
        files: 'الصور المحددة',
        gpsFlagged: 'صور بموقع GPS',
        totalTags: 'الوسوم المكتشفة',
        status: 'الحالة',
        statusReady: 'جاهزة للتنظيف',
        statusCleaned: 'تم التحقق النظيف',
      },
      filesHeadingTemplate: 'الصور في القائمة ({count})',
      tagsCountTemplate: '{count} وسم',
      removeFileAriaTemplate: 'إزالة {fileName}',
      optionsHeading: 'خيارات تنظيف البيانات',
      preserveIccLabel: 'الاحتفاظ بملف ألوان ICC',
      preserveIccHint: 'حافظ على دقة ألوان Display P3 و sRGB مع حذف بيانات EXIF و GPS.',
      bakeOrientationLabel: 'تصحيح تدوير الصور المائلة تلقائياً',
      bakeOrientationHint: 'تثبيت اتجاه صور JPG الرأسية داخل البكسل قبل حذف وسم EXIF Orientation.',
      stripButtonSingle: 'إزالة البيانات (صورة واحدة)',
      stripButtonPlural: 'إزالة البيانات ({count} صور)',
      strippingButton: 'جاري تنظيف البيانات...',
      clearButton: 'مسح الكل',
      downloadAllTemplate: 'تحميل الكل ({count})',
      downloadOneButton: 'تحميل الصورة النظيفة',
      inspectorHeading: 'فاحص البيانات الوصفية المباشر',
      inspectorEmptySelected: 'اختر أي صورة من القائمة لعرض كافة البيانات المخفية بداخلها.',
      inspectorSearchLabel: 'تصفية حقول البيانات',
      inspectorSearchPlaceholder: 'ابحث عن GPS أو الكاميرا أو التاريخ أو البرنامج...',
      inspectorEmptyFilter: 'لا توجد حقول تطابق الفئة أو نص البحث الحالي.',
      inspectorCleanMessage:
        'لم يتم العثور على أي بيانات EXIF أو GPS أو XMP أو IPTC في هذه الصورة.',
      categoryTabs: {
        all: 'كل الوسوم',
        gps: 'الموقع GPS',
        camera: 'الكاميرا والتاريخ',
        software: 'البرامج و XMP',
        color: 'الألوان وأخرى',
      },
      tableHeaders: {
        source: 'المصدر',
        field: 'الحقل / الوسم',
        value: 'القيمة المكتشفة',
        exposure: 'الخصوصية',
      },
      riskLabels: {
        'high-gps': 'يحتوي على موقع GPS',
        'medium-exif': 'يحتوي على EXIF / نصوص',
        'low-color-only': 'ملف ألوان ICC فقط',
        clean: 'لم يُرصد EXIF أو GPS',
      },
      sensitiveYes: 'شخصي / جهاز',
      sensitiveNo: 'تقني',
      resultsHeading: 'الصور النظيفة التي تم التحقق منها',
      cleanedProofTemplate: 'تمت إزالة {removed} وسم · متبقي {remaining} وسم حساس',
      losslessLabel: 'حذف دون إعادة ضغط',
      orientationBakedLabel: 'تم تثبيت الاتجاه الرأسي',
      iccKeptLabel: 'تم حفظ ألوان ICC',
      zipFileName: 'ahadex-cleaned-images.zip',
      toastCleanSingle: 'تمت إزالة البيانات الوصفية من صورة واحدة محلياً.',
      toastCleanPlural: 'تمت إزالة البيانات الوصفية من {count} صور محلياً.',
      invalidFileFallback: 'تعذرت معالجة {fileName}. تأكد من أن الملف JPG أو PNG أو WebP صالح.',
      batchLimitError: 'تم تجاوز حد الدفعة (بحد أقصى 30 صورة أو 150 ميجابايت إجمالاً).',
      nextWorkflowLinks: [
        { label: 'ضغط الصور', path: '/image-compressor/', hint: 'تقليل حجم الملف' },
        { label: 'تغيير حجم الصور', path: '/image-resizer/', hint: 'تعديل الأبعاد بالبكسل' },
        { label: 'تحويل إلى PDF', path: '/image-to-pdf/', hint: 'جمع الصور النظيفة' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا يجب فحص وإزالة بيانات الصور و EXIF قبل النشر؟',
          paragraphs: [
            'عندما تلتقط صورة بهاتفك الذكي أو كاميرا رقمية، يقوم الجهاز بتخزين بيانات تقنية وشخصية مخفية داخل الملف إلى جانب وحدات البكسل. داخل مقاطع JPEG APP1 أو PNG eXIf أو WebP EXIF قد تجد إحداثيات GPS الدقيقة لخطوط الطول والعرض، والارتفاع، وطراز الكاميرا والعدسة، والرقم التسلسلي، وتوقيت الالتقاط الدقيق مع المنطقة الزمنية.',
            'عند إرسال الصورة الأصلية عبر البريد الإلكتروني أو نشرها في مواقع البيع والشراء والمنتديات، يستطيع أي شخص قراءة إحداثيات منزلك أو مكان عملك باستخدام أدوات عرض البيانات البسيطة. لذلك فإن حذف بيانات الصورة قبل مشاركتها يحمي خصوصيتك تماماً دون المساس بوضوح الصورة.',
          ],
          list: [
            'حماية خصوصية المنزل ومقر العمل عند نشر صور المنتجات في الإعلانات المبوبة.',
            'منع تسريب الموقع الجغرافي GPS وتاريخ التقاط الصور في المنتديات والروابط العامة.',
            'حذف سجل برامج التحرير مثل Adobe XMP و IPTC ونصوص tEXt/iTXt المدمجة في صور PNG.',
            'تقليص حجم الترويسات غير الضرورية بأمان دون فقدان جودة أو تفاصيل الصورة الأصلية.',
          ],
        },
        {
          heading: 'كيف تفحص الأداة ملفات JPG و PNG و WebP وتزيل بياناتها',
          paragraphs: [
            'تقوم العديد من الأدوات البسيطة بإعادة رسم الصورة على لوحة Canvas وحفظها من جديد مما يؤدي إلى ضغط إضافي وفقدان حدة التفاصيل. بينما تعمل أداة AHADEX مباشرة على المقاطع الثنائية للملف للحفاظ على جودة البكسل كما هي.',
            'في صور JPG، يقرأ المحرك جميع المقاطع قبل Start of Scan لعرض بيانات EXIF و GPS و XMP و IPTC والتعليقات، ثم يزيل هذه المقاطع مع نسخ بيانات الصورة المضغوطة حرفياً دون إعادة ترميز. وفي صور PNG و WebP يتم حذف مقاطع eXIf و tEXt و zTXt و iTXt و tIME أو أجزاء RIFF EXIF و XMP مع تحديث الأعلام بدقة.',
          ],
          list: [
            'JPEG (.jpg, .jpeg): يحذف APP1 EXIF/GPS/XMP وAPP12/APP13 IPTC والصور المصغرة IFD1 وتعليقات COM دون إعادة ضغط.',
            'PNG (.png): يزيل مقاطع eXIf (TIFF/GPS) وtEXt وzTXt وiTXt والطوابع الزمنية tIME مع الحفاظ على مقاطع IHDR وIDAT.',
            'WebP (.webp): يحلل بنية مقاطع RIFF ويزيل EXIF وXMP ويحدث أعلام VP8X ويعيد احتساب طول RIFF بأمان.',
            'خيار حفظ ملف ألوان ICC: احتفظ بملفات APP2 / iCCP / ICCP لدقة ألوان Display P3 والطباعة أو احذفها لمزيد من الخصوصية.',
          ],
        },
        {
          heading: 'أمثلة عملية توضح أهمية تنظيف البيانات الوصفية',
          paragraphs: [
            'تخيل تصوير دراجة أو قطعة أثاث أمام باب منزلك لعرضها للبيع عبر الإنترنت. حتى وإن لم يظهر اسم الشارع في الصورة، قد تكشف إحداثيات GPS المخزنة داخل الصورة عن موقعك الدقيق. فحص الملف أولاً يظهر تحذيراً فورياً بالإحداثيات ويتيح إزالتها بضغطة زر.',
            'كما يغفل المصممون أحياناً عن وجود طوابع زمنية tIME أو أسماء مستخدمين داخل ملفات PNG المصدرة. مع إمكانية تنظيف حتى 30 صورة دفعة واحدة وتحميلها في أرشيف ZIP واحد يصبح التحضير للنشر سريعاً وآمناً.',
          ],
        },
        {
          heading: 'تثبيت اتجاه الصور الرأسية قبل حذف وسم Orientation',
          paragraphs: [
            'كثيراً ما تحفظ الهواتف الذكية الصور الرأسية مائلة أفقياً وتعتمد على رقم EXIF Orientation لتوجيه البرامج إلى تدويرها عند العرض. وإذا تم حذف هذا الوسم وحده فقد تظهر الصورة مقلوبة أو مائلة في بعض المستعرضات القديمة.',
            'لذلك يوفر فاحص AHADEX خيار تصحيح الاتجاه تلقائياً لصور JPG التي تحمل قيماً أعلى من 1 بحيث تبقى الصور معتدلة تماماً بعد إزالة كل بيانات EXIF.',
          ],
        },
        {
          heading: 'استكشاف الأخطاء الشائعة وإصلاحها',
          paragraphs: [
            'إذا لم تظهر بيانات موقع أو كاميرا في صورة قمت بتحميلها، فغالباً ما تكون تطبيقات المراسلة أو مواقع التواصل قد حذفتها مسبقاً عند الضغط. وإذا بقي ملف ألوان ICC فقط بعد التنظيف فتأكد من حالة خيار الاحتفاظ بألوان ICC.',
          ],
          list: [
            'ظهور الصورة الرأسية مائلة: فعّل خيار تصحيح الاتجاه التلقائي قبل النقر على إزالة البيانات.',
            'رفض ملفات HEIC أو RAW أو SVG: قم بتحويل صور HEIC أو RAW إلى JPG أو PNG أولاً؛ أما ملفات SVG النصية فمرفوضة لأسباب أمنية.',
            'بطء المتصفح مع الدفعات الضخمة: عالج من 10 إلى 20 صورة في المرة الواحدة للحفاظ على سلاسة الذاكرة.',
            'عدم ظهور أي وسوم عند الفحص: صورتك خالية تماماً من ترويسات EXIF وGPS وXMP وIPTC والتعليقات.',
          ],
        },
        {
          heading: 'التحقق المزدوج التلقائي بعد كل عملية تنظيف',
          paragraphs: [
            'بعد انتهاء عملية التنظيف، تعيد الأداة فحص كل ملف ناتج تلقائياً للتأكد من إزالة كافة وسوم GPS والكاميرا والتاريخ والنصوص الحساسة وعرض تقرير مقارن قبل التحميل.',
          ],
        },
      ],
      howItWorksHeading: 'إزالة بيانات EXIF والموقع في ثلاث خطوات',
      howItWorks: [
        {
          step: 1,
          title: 'أضف الصور وافحصها فوراً',
          body: 'اختر حتى 30 صورة JPG أو PNG أو WebP وسيعرض المتصفح جميع بيانات GPS والكاميرا تلقائياً.',
        },
        {
          step: 2,
          title: 'راجع الوسوم واضبط الخيارات',
          body: 'تنقل بين فئات الموقع والكاميرا والبرامج واختر حفظ أو حذف ألوان ICC وتصحيح الاتجاه.',
        },
        {
          step: 3,
          title: 'نظف البيانات وحمّل الملفات المفحوصة',
          body: 'اضغط إزالة البيانات وراجع تقرير ما بعد الفحص للتأكد من عدم بقاء وسوم EXIF و GPS المكتشفة.',
        },
      ],
      useCasesHeading: 'حالات استخدام شائعة لحماية الخصوصية',
      useCases: [
        {
          title: 'إعلانات البيع والمزادات الإلكترونية',
          body: 'احذف إحداثيات GPS المنزلية من صور السلع الملتقطة أمام البيت قبل نشر الإعلان.',
        },
        {
          title: 'الصحافة والتقارير الميدانية',
          body: 'أزل الرقم التسلسلي للكاميرا واسم المؤلف والتاريخ الدقيق من الصور قبل تداولها.',
        },
        {
          title: 'تجهيز صور الويب والمدونات',
          body: 'تخلص من حزم Adobe XMP والصور المصغرة الزائدة لتخفيف حجم الملفات.',
        },
        {
          title: 'المستندات وملفات التحقق',
          body: 'تأكد من خلو صور المستندات والبطاقات من أي بيانات جغرافية أو برمجية مخفية قبل إرسالها.',
        },
      ],
      supportedFormatsHeading: 'الصيغ المدعومة والبيانات التي تتم إزالتها',
      tableHeaders: {
        format: 'الصيغة',
        mime: 'نوع MIME',
        handling: 'طريقة المعالجة',
        note: 'البيانات المفحوصة والمزالة',
      },
      supportedFormatsTable: [
        {
          name: 'JPEG (.jpg, .jpeg)',
          mime: 'image/jpeg',
          handling: 'حذف المقاطع دون إعادة ضغط (مع تثبيت الاتجاه اختيارياً)',
          note: 'فحص وحذف EXIF و GPS و XMP و IPTC والصور المصغرة وتعليقات COM.',
        },
        {
          name: 'PNG (.png)',
          mime: 'image/png',
          handling: 'تصفية مقاطع PNG دون المساس ببيانات البكسل IDAT',
          note: 'إزالة مقاطع eXIf و tEXt و zTXt و iTXt وطوابع الوقت tIME.',
        },
        {
          name: 'WebP (.webp)',
          mime: 'image/webp',
          handling: 'تصفية مقاطع RIFF وتحديث أعلام VP8X بدقة',
          note: 'حذف مقاطع EXIF و XMP بأمان بما في ذلك صور WebP المتحركة.',
        },
      ],
      privacy: {
        heading: 'خصوصية محلية بالكامل دون رفع للملفات',
        paragraphs: [
          'لا ينبغي أن تضطر إلى رفع صور تحتوي على إحداثيات منزلك إلى خادم خارجي لمجرد حذف موقعها الجغرافي. تعمل أداة إزالة بيانات الصور و EXIF من AHADEX بالكامل داخل متصفحك.',
          'لا تغادر صورك أو إحداثيات GPS أو أي بيانات وصفية جهازك أبداً، وبإغلاق علامة التبويب يتم مسح جميع الصور من الذاكرة فوراً.',
        ],
      },
      limitations: {
        heading: 'القيود الصريحة والبيانات غير المدعومة',
        list: [
          'يدعم صيغ JPG و PNG و WebP بحد أقصى 25 ميجابايت للملف أو 30 صورة (150 ميجابايت) للدفعة.',
          'لا يدعم معالجة صيغ HEIC وملفات RAW الاحترافية و GIF و AVIF و PDF و SVG بشكل مباشر هنا.',
          'لا يتم تحليل وسوم MakerNote الخاصة بكل شركة مصنعة على حدة، كما لا تُعدّل الأجزاء الثنائية غير القياسية خارج مقاطع eXIf و tEXt و EXIF و XMP.',
          'العلامات المائية أو التواريخ المطبوعة ظاهرياً فوق وحدات البكسل لا تتم إزالتها بحذف الترويسات.',
          'عند تفعيل تصحيح الاتجاه لصورة JPG مائلة (Orientation > 1)، تتم إعادة حفظ تلك الصورة بجودة 0.94 حتى لا تنقلب بعد حذف الوسم.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل تؤدي إزالة بيانات EXIF إلى تقليل جودة الصورة؟',
          answer:
            'لا. في الوضع الافتراضي تحذف الأداة الترويسات والمقاطع الوصفية فقط دون إعادة ضغط وحدات البكسل، إلا عند الحاجة لتدوير صورة هاتف مائلة رأسياً.',
        },
        {
          question: 'هل تستطيع الأداة اكتشاف وحذف إحداثيات GPS من الصور؟',
          answer:
            'نعم، يقرأ المحرك وسوم GPS داخل JPEG EXIF و PNG eXIf و WebP EXIF ويعرض الإحداثيات ثم يزيل دليل GPS بالكامل.',
        },
        {
          question: 'هل يتم إرسال صوري إلى خوادم AHADEX أثناء الفحص؟',
          answer:
            'أبداً. تجري جميع عمليات التحليل والحذف محلياً داخل ذاكرة المتصفح دون أي اتصال خارجي لرفع الملفات.',
        },
        {
          question: 'هل يفضل الاحتفاظ بملف ألوان ICC أم حذفه؟',
          answer:
            'ملفات ICC تضبط دقة الألوان فقط ولا تحتوي على GPS أو اسمك أو معلومات الكاميرا، ويمكنك الاحتفاظ بها أو إزالتها حسب حاجتك.',
        },
        {
          question: 'لماذا تظهر بعض الصور الرأسية مائلة بعد حذف EXIF في أدوات أخرى؟',
          answer:
            'لأن الهواتف تعتمد على وسم EXIF Orientation لتوجيه العرض. إبقاء خيار تصحيح الاتجاه مفعلاً يحل هذه المشكلة تلقائياً.',
        },
        {
          question: 'ما البيانات المخفية التي قد تحتويها صور PNG و WebP؟',
          answer:
            'تدعم PNG مقاطع eXIf و tEXt و zTXt و iTXt و tIME لأسماء البرامج والوقت، وتدعم WebP مقاطع EXIF و XMP؛ وتقوم أداتنا بحذفها جميعاً.',
        },
        {
          question: 'هل يمكن تنظيف عدة صور معاً وتحميلها في ملف واحد؟',
          answer: 'نعم، أضف حتى 30 صورة ونظفها دفعة واحدة ثم حمّلها فردياً أو في أرشيف ZIP واحد.',
        },
        {
          question: 'لماذا تظهر صورة محفوظة من تطبيقات المحادثة بدون وسوم؟',
          answer:
            'تقوم معظم منصات المراسلة والتواصل بحذف بيانات EXIF و GPS تلقائياً عند الإرسال، مما يعني أن النسخة المحفوظة نظيفة بالفعل.',
        },
        {
          question: 'هل يحذف المنظف التاريخ الظاهر المكتوب على زاوية الصورة؟',
          answer:
            'لا، إزالة البيانات الوصفية تمسح الحقول البرمجية المخفية داخل الملف فقط ولا تمس التواريخ المرسومة على البكسل نفسه.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات صور أخرى ذات صلة في AHADEX',
      internalLinks: [
        { label: 'ضغط الصور', path: '/image-compressor/' },
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
        { label: 'إزالة خلفية الصور', path: '/remove-background/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المراجع والمعايير التقنية',
      references: REFERENCES,
    },
    schema: {
      name: 'أداة إزالة بيانات الصور و EXIF من AHADEX',
      description:
        'أداة مجانية تعمل داخل المتصفح لفحص وإزالة بيانات EXIF وإحداثيات GPS ومعلومات الكاميرا وملفات XMP من صور JPG وPNG وWebP دون رفع الملفات.',
      browserRequirements: 'متصفح حديث يدعم واجهات FileReader و Canvas',
      featureList: [
        'فحص وسوم EXIF و TIFF بترتيب Little-Endian و Big-Endian',
        'اكتشاف إحداثيات GPS وعرضها بدرجات عشرية دقيقة',
        'حذف مقاطع JPEG و PNG و WebP الوصفية دون فقدان الجودة',
        'خيار حفظ ملف ألوان ICC وتصحيح الاتجاه الرأسي للصور',
        'تحميل فردي أو مجمّع بصيغة ZIP دون رفع أي ملف',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'إزالة بيانات الصور و EXIF',
    },
  },
};
