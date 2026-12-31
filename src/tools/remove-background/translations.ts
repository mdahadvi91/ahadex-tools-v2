/**
 * Localized dictionary for AI Image Background Remover across English, Bengali, and Arabic.
 * Kept strictly inside src/tools/remove-background/ to preserve tool independence.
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
  SUPPORTED_FORMATS_TABLE,
  USE_CASES,
} from './content';
import type { BgRemoverErrorCode, PreviewBackgroundMode, RemovalStage } from './types';

export interface RemoveBackgroundTranslations {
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
    readonly retryButton: string;
    readonly chooseAnotherButton: string;
    readonly cancelButton: string;
    readonly stageHeadings: Record<RemovalStage, string>;
    readonly stageSubtitles: Record<RemovalStage, string>;
    readonly downloadingProgressTemplate: string;
    readonly validatingStatus: string;
    readonly readyStatusTemplate: string;
    readonly removedToast: string;
    readonly downloadingToast: string;
    readonly resetStatus: string;
    readonly fallbackErrorMessage: string;
    readonly fallbackUnsupportedMessage: string;
    readonly fallbackRefeatherError: string;
    readonly errorMessages: Record<BgRemoverErrorCode, string>;
    readonly resultHeading: string;
    readonly resultMetaTemplate: string;
    readonly downloadPngButton: string;
    readonly processAnotherButton: string;
    readonly beforeBadge: string;
    readonly afterBadge: string;
    readonly resultImageAlt: string;
    readonly originalImageAlt: string;
    readonly compareLabelTemplate: string;
    readonly previewBgHeading: string;
    readonly bgModes: Record<PreviewBackgroundMode, string>;
    readonly customBgAria: string;
    readonly previewBgHint: string;
    readonly zoomHeading: string;
    readonly fitZoomLabel: string;
    readonly featherLabelTemplate: string;
    readonly updatingFeather: string;
    readonly originalCardHeading: string;
    readonly originalThumbAlt: string;
    readonly cutoutCardHeading: string;
    readonly cutoutThumbAlt: string;
    readonly resetButton: string;
    readonly nextWorkflowLinks: readonly WorkflowNextLink[];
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
      readonly transparency: string;
      readonly note: string;
    };
    readonly supportedFormatsTable: readonly {
      readonly name: string;
      readonly mime: string;
      readonly transparency: string;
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
    readonly nextStepsHeading: string;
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

export const REMOVE_BACKGROUND_TRANSLATIONS: Record<AppLocale, RemoveBackgroundTranslations> = {
  en: {
    hero: {
      eyebrow: ['Browser-Based AI', 'U²-Netp WebAssembly', 'Zero Image Uploads'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'AI Image Background Remover workspace',
      steps: [
        {
          number: '01',
          title: 'Upload Image',
          detail: 'Drop JPG, JPEG, PNG, or WebP (max 25 MB)',
        },
        {
          number: '02',
          title: 'Local AI Cutout',
          detail: 'U²-Netp segments subject in WebAssembly',
        },
        {
          number: '03',
          title: 'Preview & Export',
          detail: 'Compare edges and save transparent PNG',
        },
      ],
    },
    tool: {
      dropzoneHint:
        'JPG, JPEG, PNG, or WebP · Max 25 MB & 4096×4096 px · Processed 100% locally in your browser',
      errorTitle: 'Background removal could not complete',
      retryButton: 'Retry',
      chooseAnotherButton: 'Choose Another Image',
      cancelButton: 'Cancel',
      stageHeadings: {
        'checking-cache': 'Loading AI Model (First-Time Setup)',
        'downloading-model': 'Loading AI Model (First-Time Setup)',
        'verifying-model': 'Verifying Model Checksum',
        'initializing-runtime': 'Starting WebAssembly AI Engine',
        preprocessing: 'Removing Image Background',
        inference: 'Removing Image Background',
        postprocessing: 'Removing Image Background',
        encoding: 'Removing Image Background',
      },
      stageSubtitles: {
        'checking-cache': 'Checking local model cache...',
        'downloading-model': 'Downloading AI model...',
        'verifying-model': 'Verifying SHA-256 model integrity...',
        'initializing-runtime': 'Initializing WebAssembly AI runtime...',
        preprocessing: 'Preparing 320×320 image tensor...',
        inference: 'Running local AI background segmentation...',
        postprocessing: 'Refining subject mask & edge feathering...',
        encoding: 'Encoding genuine transparent RGBA PNG...',
      },
      downloadingProgressTemplate: 'Downloading AI model ({loaded} / {total})...',
      validatingStatus: 'Validating image and preparing AI background remover.',
      readyStatusTemplate:
        'Background removed successfully. Output is {width} by {height} transparent PNG.',
      removedToast: 'Background removed! Transparent PNG ready.',
      downloadingToast: 'Downloading genuine transparent PNG.',
      resetStatus: 'Workspace reset.',
      fallbackErrorMessage: 'Could not remove background from the selected image.',
      fallbackUnsupportedMessage: 'Unsupported image file.',
      fallbackRefeatherError: 'Could not update edge feathering.',
      errorMessages: {
        'unsupported-file': 'Please select a valid JPG, JPEG, PNG, or WebP image.',
        'invalid-image': 'This file could not be decoded as a valid image.',
        'file-too-large': 'Image exceeds the 25 MB maximum file size limit.',
        'dimensions-too-large':
          'Image dimensions exceed the 4096×4096 px (16 MP) browser memory limit.',
        'model-download-failed':
          'Could not download the local AI model. Check your connection and retry.',
        'model-init-failed': 'Failed to initialize the AI model.',
        'insufficient-memory':
          'Your browser ran low on memory for this image resolution. Try a smaller photo.',
        'webgpu-unavailable': 'Graphics acceleration unavailable; switching to CPU mode failed.',
        'wasm-init-failed': 'Failed to start the WebAssembly runtime in this browser.',
        'inference-failed': 'AI background segmentation could not complete for this image.',
        'png-export-failed': 'Could not encode the transparent PNG output.',
        'processing-cancelled': 'Background removal was cancelled.',
      },
      resultHeading: 'Transparent Cutout Ready',
      resultMetaTemplate: '{width}×{height} px · PNG ({size}) · Processed locally via {provider}',
      downloadPngButton: 'Download Transparent PNG',
      processAnotherButton: 'Process Another Image',
      beforeBadge: 'Before',
      afterBadge: 'After (Cutout)',
      resultImageAlt: 'Background removed transparent PNG preview',
      originalImageAlt: 'Original uploaded photo preview',
      compareLabelTemplate: 'Compare Before / After: {percent}%',
      previewBgHeading: 'Preview Background (Display Only)',
      bgModes: {
        transparent: 'Transparent',
        white: 'White',
        black: 'Black',
        custom: 'Custom',
      },
      customBgAria: 'Choose custom preview background color',
      previewBgHint:
        'Switching preview colors helps inspect edges and never alters your transparent PNG export.',
      zoomHeading: 'Zoom Level',
      fitZoomLabel: 'Fit',
      featherLabelTemplate: 'Edge Feathering: {radius} px',
      updatingFeather: 'Updating...',
      originalCardHeading: 'Original Image',
      originalThumbAlt: 'Original uploaded image thumbnail',
      cutoutCardHeading: 'Background Removed (Transparent PNG)',
      cutoutThumbAlt: 'Processed transparent PNG thumbnail',
      resetButton: 'Reset',
      nextWorkflowLinks: [
        {
          label: 'Compress Image',
          path: '/image-compressor/',
          hint: 'Shrink transparent PNG size',
        },
        {
          label: 'Resize Image',
          path: '/image-resizer/',
          hint: 'Match store or avatar dimensions',
        },
        { label: 'Image to PDF', path: '/image-to-pdf/', hint: 'Place cutouts onto PDF pages' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to remove an image background',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common use cases',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported formats',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME',
        transparency: 'Alpha handling',
        note: 'Note',
      },
      supportedFormatsTable: SUPPORTED_FORMATS_TABLE,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently asked questions',
      faq: FAQ,
      nextStepsHeading: 'Next steps & workflows',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Technical references',
      references: REFERENCES,
    },
    schema: {
      name: 'AI Image Background Remover',
      description:
        'Free browser-based AI image background remover using U^2-Netp and ONNX Runtime WebAssembly. Exports genuine transparent RGBA PNG images with zero server uploads.',
      browserRequirements:
        'Requires a modern browser with WebAssembly, Web Worker, and Canvas support.',
      featureList: [
        'Client-side AI background removal via U^2-Netp (Apache-2.0)',
        'Fullscreen Cutout Studio with manual Erase and Restore touch-up brushes',
        'Undo/Redo history panel, Edge Feathering, and pixel-aligned Compare slider',
        'Genuine 32-bit RGBA transparent PNG export or optional solid backdrop PNG/JPG',
        'Supports JPG, JPEG, PNG, and WebP up to 25 MB locally with zero server uploads',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Remove Image Background',
    },
  },
  bn: {
    hero: {
      eyebrow: ['ব্রাউজার-ভিত্তিক AI', 'U²-Netp WebAssembly', 'কোনো ছবি আপলোড নয়'],
      h1: 'ফ্রি AI ইমেজ ব্যাকগ্রাউন্ড রিমুভার',
      tagline: 'আপনার ব্রাউজারেই মূল বিষয় আলাদা করে আসল স্বচ্ছ (Transparent) PNG ছবি তৈরি করুন।',
      directAnswer:
        'AI ব্যবহার করে সরাসরি আপনার ব্রাউজারে ছবির ব্যাকগ্রাউন্ড সরান। কোনো অ্যাকাউন্ট, পেইড API বা সার্ভারে ছবি আপলোডের প্রয়োজন নেই।',
      trustSignals: [
        'ব্রাউজারে U²-Netp AI মডেল',
        'সার্ভারে কোনো ছবি আপলোড নয়',
        'আসল RGBA স্বচ্ছ PNG আউটপুট',
        'অ্যাকাউন্ট বা ওয়াটারমার্ক ছাড়াই',
      ],
    },
    wizard: {
      workspaceAria: 'AI ইমেজ ব্যাকগ্রাউন্ড রিমুভার ওয়ার্কস্পেস',
      steps: [
        {
          number: '01',
          title: 'ছবি নির্বাচন করুন',
          detail: 'JPG, JPEG, PNG বা WebP দিন (সর্বোচ্চ ২৫ MB)',
        },
        {
          number: '02',
          title: 'লোকাল AI কাটআউট',
          detail: 'WebAssembly-তে U²-Netp বিষয় আলাদা করে',
        },
        {
          number: '03',
          title: 'প্রিভিউ ও এক্সপোর্ট',
          detail: 'কিনারা মিলিয়ে স্বচ্ছ PNG সেভ করুন',
        },
      ],
    },
    tool: {
      dropzoneHint:
        'JPG, JPEG, PNG বা WebP · সর্বোচ্চ ২৫ MB ও 4096×4096 px · ১০০% আপনার ব্রাউজারেই প্রসেস হয়',
      errorTitle: 'ব্যাকগ্রাউন্ড সরানো সম্পন্ন করা যায়নি',
      retryButton: 'আবার চেষ্টা করুন',
      chooseAnotherButton: 'অন্য ছবি বেছে নিন',
      cancelButton: 'বাতিল করুন',
      stageHeadings: {
        'checking-cache': 'AI মডেল লোড হচ্ছে (প্রথমবার সেটআপ)',
        'downloading-model': 'AI মডেল লোড হচ্ছে (প্রথমবার সেটআপ)',
        'verifying-model': 'মডেলের চেকসাম যাচাই হচ্ছে',
        'initializing-runtime': 'WebAssembly AI ইঞ্জিন চালু হচ্ছে',
        preprocessing: 'ছবির ব্যাকগ্রাউন্ড সরানো হচ্ছে',
        inference: 'ছবির ব্যাকগ্রাউন্ড সরানো হচ্ছে',
        postprocessing: 'ছবির ব্যাকগ্রাউন্ড সরানো হচ্ছে',
        encoding: 'ছবির ব্যাকগ্রাউন্ড সরানো হচ্ছে',
      },
      stageSubtitles: {
        'checking-cache': 'ছবি যাচাই করে লোকাল মডেল ক্যাশ পরীক্ষা করা হচ্ছে...',
        'downloading-model': 'লোকাল AI মডেল ডাউনলোড হচ্ছে...',
        'verifying-model': 'SHA-256 হ্যাশ দিয়ে মডেলের নিরাপত্তা যাচাই হচ্ছে...',
        'initializing-runtime': 'WebAssembly AI রানটাইম প্রস্তুত করা হচ্ছে...',
        preprocessing: '320×320 টেনসরের জন্য ছবি প্রস্তুত হচ্ছে...',
        inference: 'ব্রাউজারেই AI দিয়ে মূল বিষয় আলাদা করা হচ্ছে...',
        postprocessing: 'মাস্ক ও কিনারার মসৃণতা নিখুঁত করা হচ্ছে...',
        encoding: 'আসল স্বচ্ছ RGBA PNG তৈরি হচ্ছে...',
      },
      downloadingProgressTemplate: 'AI মডেল ডাউনলোড হচ্ছে ({loaded} / {total})...',
      validatingStatus: 'ছবি যাচাই ও AI ব্যাকগ্রাউন্ড রিমুভার প্রস্তুত করা হচ্ছে।',
      readyStatusTemplate: 'ব্যাকগ্রাউন্ড সফলভাবে সরানো হয়েছে। আউটপুট {width}×{height} স্বচ্ছ PNG।',
      removedToast: 'ব্যাকগ্রাউন্ড সরানো সম্পন্ন! স্বচ্ছ PNG তৈরি।',
      downloadingToast: 'আসল স্বচ্ছ PNG ডাউনলোড হচ্ছে।',
      resetStatus: 'ওয়ার্কস্পেস রিসেট করা হয়েছে।',
      fallbackErrorMessage: 'নির্বাচিত ছবি থেকে ব্যাকগ্রাউন্ড সরানো যায়নি।',
      fallbackUnsupportedMessage: 'অসমর্থিত ছবির ফরম্যাট।',
      fallbackRefeatherError: 'কিনারার ফেদারিং আপডেট করা যায়নি।',
      errorMessages: {
        'unsupported-file': 'অনুগ্রহ করে একটি বৈধ JPG, JPEG, PNG বা WebP ছবি নির্বাচন করুন।',
        'invalid-image': 'ফাইলটি বৈধ ছবি হিসেবে ডিকোড করা যায়নি।',
        'file-too-large': 'ছবির সাইজ সর্বোচ্চ ২৫ MB সীমা ছাড়িয়ে গেছে।',
        'dimensions-too-large':
          'ছবির মাপ ব্রাউজার মেমোরির 4096×4096 px (১৬ মেগাপিক্সেল) সীমা ছাড়িয়ে গেছে।',
        'model-download-failed':
          'লোকাল AI মডেল ডাউনলোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।',
        'model-init-failed': 'AI মডেল চালু করা যায়নি।',
        'insufficient-memory':
          'এই বড় ছবির জন্য ব্রাউজারে পর্যাপ্ত মেমোরি নেই। তুলনামূলক ছোট ছবি দিয়ে চেষ্টা করুন।',
        'webgpu-unavailable': 'হার্ডওয়্যার অ্যাক্সিলারেশন পাওয়া যায়নি এবং CPU মোড চালু হয়নি।',
        'wasm-init-failed': 'এই ব্রাউজারে WebAssembly রানটাইম চালু করা যায়নি।',
        'inference-failed': 'এই ছবিতে AI ব্যাকগ্রাউন্ড সেগমেন্টেশন সম্পন্ন করা যায়নি।',
        'png-export-failed': 'স্বচ্ছ PNG ফাইল এনকোড করা যায়নি।',
        'processing-cancelled': 'ব্যাকগ্রাউন্ড সরানোর কাজ বাতিল করা হয়েছে।',
      },
      resultHeading: 'স্বচ্ছ কাটআউট প্রস্তুত',
      resultMetaTemplate: '{width}×{height} px · PNG ({size}) · {provider} দিয়ে লোকালি প্রসেসকৃত',
      downloadPngButton: 'স্বচ্ছ PNG ডাউনলোড করুন',
      processAnotherButton: 'আরেকটি ছবি প্রসেস করুন',
      beforeBadge: 'আগে',
      afterBadge: 'পরে (কাটআউট)',
      resultImageAlt: 'ব্যাকগ্রাউন্ড সরানো স্বচ্ছ PNG প্রিভিউ',
      originalImageAlt: 'আপলোড করা মূল ছবির প্রিভিউ',
      compareLabelTemplate: 'আগে ও পরের তুলনা: {percent}%',
      previewBgHeading: 'প্রিভিউ ব্যাকগ্রাউন্ড (শুধু দেখার জন্য)',
      bgModes: {
        transparent: 'স্বচ্ছ',
        white: 'সাদা',
        black: 'কালো',
        custom: 'কাস্টম',
      },
      customBgAria: 'প্রিভিউয়ের জন্য কাস্টম ব্যাকগ্রাউন্ড রং বেছে নিন',
      previewBgHint:
        'প্রিভিউ রং বদলালে শুধু কিনারা যাচাই করতে সুবিধা হয়—ডাউনলোড করা PNG সবসময় স্বচ্ছ থাকে।',
      zoomHeading: 'জুম স্তর',
      fitZoomLabel: 'ফিট',
      featherLabelTemplate: 'কিনারার ফেদারিং: {radius} px',
      updatingFeather: 'আপডেট হচ্ছে...',
      originalCardHeading: 'মূল ছবি',
      originalThumbAlt: 'মূল ছবির থাম্বনেইল',
      cutoutCardHeading: 'ব্যাকগ্রাউন্ড সরানো (স্বচ্ছ PNG)',
      cutoutThumbAlt: 'স্বচ্ছ PNG থাম্বনেইল',
      resetButton: 'রিসেট করুন',
      nextWorkflowLinks: [
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/', hint: 'স্বচ্ছ PNG ফাইল সাইজ কমান' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/', hint: 'দোকান বা প্রোফাইল মাপ ঠিক করুন' },
        { label: 'ইমেজ থেকে PDF', path: '/image-to-pdf/', hint: 'কাটআউট ছবি দিয়ে PDF বানান' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'কেন নিজের ব্রাউজারেই ছবির ব্যাকগ্রাউন্ড সরাবেন?',
          paragraphs: [
            'অধিকাংশ অনলাইন ব্যাকগ্রাউন্ড রিমুভার ব্যক্তিগত পোর্ট্রেট, আইডি ছবি, ক্লায়েন্টের পণ্যের ছবি বা গোপন ডিজাইন ড্রাফট দূরবর্তী ক্লাউড সার্ভারে আপলোড করে তারপর কাটআউট দেয়। AHADEX AI ইমেজ ব্যাকগ্রাউন্ড রিমুভার সম্পূর্ণ গোপনীয়তা-কেন্দ্রিক: ইন্টারনেটে ছবি পাঠানোর বদলে আপনার ব্রাউজার একবার ওপেন-সোর্স AI মডেল লোড করে সরাসরি আপনার ডিভাইসেই প্রতিটি পিক্সেল হিসাব করে।',
            'ছবির কোনো বাইট কম্পিউটার বা ফোনের বাইরে না যাওয়ায় আপলোডের অপেক্ষা, তৃতীয় পক্ষের ডেটা সংরক্ষণ নীতি, ওয়াটারমার্ক বা দৈনিক ক্রেডিট সীমার ঝামেলা থাকে না। একবার মডেল যাচাই হয়ে ব্রাউজার ক্যাশে জমা হলে পরবর্তী ছবিগুলো আরও দ্রুত লোকাল WebAssembly ইঞ্জিনে প্রসেস হয়।',
          ],
        },
        {
          heading: 'ব্রাউজারে AI ব্যাকগ্রাউন্ড সেগমেন্টেশন যেভাবে কাজ করে',
          paragraphs: [
            'আপনি ছবি নির্বাচন করলে কোনো AI কোড চালানোর আগেই ব্রাউজার ছবির হেডার বাইট ও ডিকোডিং মাপ যাচাই করে নেয়। মোবাইল ক্যামেরার EXIF রোটেশন স্বয়ংক্রিয়ভাবে ঠিক রেখে ছবি ডিকোড করা হয় যেন কাত হয়ে থাকা পোর্ট্রেটও সোজা থাকে।',
            'এরপর একটি পৃথক Web Worker 320×320 RGB টেনসর তৈরি করে ONNX Runtime Web এবং WebAssembly SIMD-এর মাধ্যমে Apache-2.0 লাইসেন্সপ্রাপ্ত U²-Netp মডেলের ভেতর দিয়ে চালায়। নিউরাল নেটওয়ার্ক প্রতিটি পিক্সেলের জন্য ফোরগ্রাউন্ড সম্ভাবনা নির্ণয় করে মূল বিষয় ও পেছনের দৃশ্য আলাদা করে।',
            'সবশেষে পোস্ট-প্রসেসিং ধাপে সেই মাস্ক মূল ছবির প্রস্থ ও উচ্চতায় স্কেল করা হয়, কিনারায় প্রান্ত-সংরক্ষক ফেদারিং প্রয়োগ করা হয়, স্বচ্ছ অংশের RGB মান পরিষ্কার করা হয় এবং আসল ৩২-বিট RGBA PNG তৈরি হয়।',
          ],
        },
        {
          heading: 'আসল স্বচ্ছ PNG বনাম ঐচ্ছিক ব্যাকগ্রাউন্ড রঙসহ এক্সপোর্ট',
          paragraphs: [
            'অনেক ওয়েব টুলে প্রিভিউয়ে স্বচ্ছ দেখালেও ডাউনলোড করার পর Photoshop, Figma, Canva বা ডকুমেন্ট এডিটরে খুললে সাদা বা চেকারবোর্ড বাক্স পাওয়া যায়। এই টুলটি HTML5 Canvas/OffscreenCanvas-এ আপনার মূল ছবির সঙ্গে গণনাকৃত আলফা চ্যানেল যুক্ত করে প্রকৃত ৩২-বিট RGBA PNG এনকোড করে।',
            'ফুলস্ক্রিন কাটআউট স্টুডিওতে আপনি চেকারবোর্ড, সাদা, কালো, পাসপোর্ট নীল, লাল, সবুজ, অ্যাম্বার বা যেকোনো কাস্টম হেক্স রঙের ওপর কাটআউট রেখে সূক্ষ্ম কিনারা পরীক্ষা করতে পারবেন। ডিফল্টভাবে রঙগুলো শুধু প্রিভিউ দেখায় এবং ডাউনলোড করা PNG স্বচ্ছ থাকে। তবে পাসপোর্ট বা ই-কমার্স ছবির জন্য রঙসহ সেভ করতে চাইলে হিস্ট্রি প্যানেলের ব্যাকগ্রাউন্ড ট্যাবে "নির্বাচিত ব্যাকগ্রাউন্ড রঙসহ সেভ করুন" চালু করে PNG বা JPG এক্সপোর্ট করতে পারবেন।',
          ],
        },
        {
          heading: 'সমর্থিত ছবির ফরম্যাট, রেজোলিউশন ও নিরাপত্তা সীমা',
          paragraphs: [
            'এই সংস্করণে সর্বোচ্চ ২৫ MB পর্যন্ত JPG, JPEG, PNG এবং WebP ছবি ব্যবহার করা যায়। উচ্চ রেজোলিউশনের RGBA ক্যানভাস প্রসেসিংয়ের সময় মোবাইল ও ব্রাউজার ট্যাব হ্যাং হওয়া রোধ করতে ছবির সর্বোচ্চ মাপ 4096×4096 পিক্সেল ও মোট ১৬ মেগাপিক্সেল নির্ধারিত রয়েছে।',
            'ভেক্টর গ্রাফিক্স ও অ্যানিমেশনের জন্য আলাদা কাজের ধারা প্রয়োজন হওয়ায় অ্যানিমেটেড GIF ও SVG ফাইল বাদ রাখা হয়েছে। বড় PNG বা বিশাল ক্যামেরার ছবির মাপ কমাতে চাইলে আগে আমাদের লোকাল ইমেজ রিসাইজার বা ইমেজ কমপ্রেসর ব্যবহার করতে পারেন।',
          ],
          list: [
            'সর্বোচ্চ ফাইল সাইজ: প্রতি ছবিতে ২৫ MB।',
            'সর্বোচ্চ মাপ: প্রস্থ বা উচ্চতায় 4096 px (১৬ MP মেমোরি সুরক্ষা)।',
            'সমর্থিত ফরম্যাট: ম্যাজিক-বাইট যাচাইকৃত JPG, JPEG, PNG ও WebP।',
            'আউটপুট ফরম্যাট: আসল আলফা স্বচ্ছতাসহ লসলেস ৩২-বিট RGBA PNG।',
          ],
        },
        {
          heading: 'ইরেজ ও রিস্টোর ব্রাশ দিয়ে আরও নিখুঁত কাটআউটের টিপস',
          paragraphs: [
            'মূল বিষয় ও পেছনের দৃশ্যের আলো, ফোকাস বা রঙের পার্থক্য স্পষ্ট থাকলে সেগমেন্টেশন সবচেয়ে নিখুঁত হয়। পরিষ্কার টেবিলে তোলা পণ্যের ছবি, স্টুডিও হেডশট, পোষা প্রাণী এবং স্পষ্টভাবে ফ্রেম করা বস্তুর কাটআউট স্বয়ংক্রিয়ভাবেই ঝকঝকে আসে।',
            'জটিল দৃশ্যে কোথাও ব্যাকগ্রাউন্ডের সামান্য অংশ থেকে গেলে বা চুল ও পোশাকের ধার বেশি কাটা পড়লে ফুলস্ক্রিন স্টুডিওর নিচের Erase (মুছুন) অথবা Restore (ফেরান) ব্রাশ ব্যবহার করুন। নরম বা শক্ত টিপ, ব্রাশের সাইজ (8–120 px), দুই আঙুলে জুম, Undo/Redo এবং মিনিমাইজ করা যায় এমন হিস্ট্রি প্যানেলের সাহায্যে প্রতিটি স্ট্রোক সহজেই নিখুঁত ও আগের অবস্থায় ফেরানো যায়।',
          ],
        },
        {
          heading: 'সাধারণ সমস্যার সমাধান',
          paragraphs: [
            'একই ফ্রেমে একাধিক প্রতিযোগী বস্তু থাকলে বা ছায়ার কন্ট্রাস্ট কম হলে 320×320 পাসে আশপাশের অংশ ঢুকে যেতে পারে বা অতি সূক্ষ্ম চুলের আঁশ বাদ পড়তে পারে। আপলোডের আগে মূল বিষয় ঘিরে ক্রপ করে নিলে আলাদা করার মান অনেক বাড়ে।',
            'প্রথমবার ব্যবহারের সময় ইন্টারনেটের গতিভেদে প্রায় ৪.৪ MB AI মডেল ও WebAssembly রানটাইম নামতে কয়েক সেকেন্ড লাগতে পারে। দুর্বল নেটওয়ার্কে ডাউনলোড আটকে গেলে Retry বোতামে ক্লিক করে SHA-256 যাচাইসহ আবার চেষ্টা করুন।',
          ],
        },
      ],
      howItWorksHeading: 'ছবির ব্যাকগ্রাউন্ড সরানোর ধাপসমূহ',
      howItWorks: [
        {
          step: 1,
          title: 'ছবি নির্বাচন বা ড্রপ করুন',
          body: 'সর্বোচ্চ ২৫ MB আকারের JPG, JPEG, PNG বা WebP ছবি বেছে নিন। ফাইলের সিগনেচার ও মাপ ব্রাউজারেই যাচাই হয়।',
        },
        {
          step: 2,
          title: 'লোকাল AI সেগমেন্টেশন চালান',
          body: 'প্রথমবার যাচাইকৃত U²-Netp মডেল লোড ও ক্যাশ করে ব্রাউজার একটি ব্যাকগ্রাউন্ড Web Worker-এ মূল বিষয় আলাদা করে।',
        },
        {
          step: 3,
          title: 'কিনারা ও ব্যাকগ্রাউন্ড যাচাই করুন',
          body: 'আগে/পরে স্লাইডার টেনে, জুম করে, সাদা/কালো/কাস্টম রঙে প্রিভিউ দেখে এবং Edge Feathering সমন্বয় করে পরীক্ষা করুন।',
        },
        {
          step: 4,
          title: 'স্বচ্ছ PNG ডাউনলোড করুন',
          body: 'ই-কমার্স পণ্য, থাম্বনেইল, সিভি বা ডিজাইন সফটওয়্যারে ব্যবহারের জন্য আসল ৩২-বিট RGBA PNG সেভ করুন।',
        },
      ],
      useCasesHeading: 'সাধারণ ব্যবহারক্ষেত্র',
      useCases: [
        {
          title: 'ই-কমার্স পণ্যের ছবি',
          body: 'সরবরাহকারীর ছবি ক্লাউডে আপলোড না করেই জুতা, গ্যাজেট, বোতল বা হস্তশিল্পের পেছনের অংশ সরিয়ে পরিষ্কার পণ্যের ছবি তৈরি করুন।',
        },
        {
          title: 'প্রোফাইল ও সিভির হেডশট',
          body: 'রিজিউমি, সিভি বা LinkedIn ব্যানারে বসানোর আগে পোর্ট্রেটের পেছনের অপ্রয়োজনীয় দৃশ্য পরিষ্কারভাবে কাটআউট করুন।',
        },
        {
          title: 'প্রেজেন্টেশন ও থাম্বনেইল',
          body: 'স্লাইড, ইউটিউব থাম্বনেইল, পোস্টার বা সোশ্যাল গ্রাফিক্সের ওপর লেয়ার করার জন্য ব্যক্তি বা বস্তু আলাদা করুন।',
        },
        {
          title: 'ব্যক্তিগত ও সংবেদনশীল ছবি',
          body: 'ক্লাউড স্টোরেজের কোনো ঝুঁকি ছাড়াই ব্যক্তিগত পোর্ট্রেট, অভ্যন্তরীণ প্রোটোটাইপ বা ক্লায়েন্টের ফাইল সরাসরি ব্রাউজারে প্রসেস করুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত ছবির ফরম্যাট',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        transparency: 'আলফা প্রক্রিয়াকরণ',
        note: 'নোট',
      },
      supportedFormatsTable: [
        {
          name: 'JPEG (.jpg, .jpeg)',
          mime: 'image/jpeg',
          transparency: 'অস্বচ্ছ ইনপুট -> স্বচ্ছ PNG আউটপুট',
          note: 'EXIF ক্যামেরা রোটেশন স্বয়ংক্রিয়ভাবে ঠিক রাখে',
        },
        {
          name: 'PNG (.png)',
          mime: 'image/png',
          transparency: 'আগের স্বচ্ছতা + AI দিয়ে ব্যাকগ্রাউন্ড কাটা',
          note: 'লসলেস ছবি ও গ্রাফিক্স সমর্থন করে',
        },
        {
          name: 'WebP (.webp)',
          mime: 'image/webp',
          transparency: 'ইনপুট আলফা + AI সাবজেক্ট মাস্ক',
          note: 'আধুনিক ওয়েব ছবি স্বচ্ছ PNG-তে রূপান্তর হয়',
        },
      ],
      privacy: {
        heading: 'কঠোর ব্রাউজার-ভিত্তিক গোপনীয়তা ও মডেল নিরাপত্তা',
        paragraphs: [
          'আপনার নির্বাচিত ছবির কোনো অংশ নেটওয়ার্কে পাঠানো হয় না। ফাইল যাচাই, EXIF ডিকোডিং, টেনসর প্রস্তুতি, ONNX WebAssembly ইনফারেন্স, মাস্ক স্কেলিং ও PNG এনকোডিং সম্পূর্ণ আপনার ব্রাউজার ট্যাব মেমোরি ও Web Worker-এ সম্পন্ন হয়।',
          'প্রথম ব্যবহারে আপনার ব্রাউজার AHADEX স্ট্যাটিক হোস্টিং থেকে ওপেন-সোর্স U²-Netp মডেল (~৪.৪ MB) এবং WebAssembly রানটাইম নামিয়ে নির্ধারিত SHA-256 হ্যাশের সঙ্গে মিলিয়ে যাচাই করে। এই মডেল ক্যাশে ব্যবহারকারীর কোনো ছবির তথ্য থাকে না।',
        ],
      },
      limitations: {
        heading: 'মনে রাখার মতো সীমাবদ্ধতা',
        list: [
          'অতি সূক্ষ্ম অংশে নির্ভুলতা: U²-Netp হালকা 320×320 গ্রিডে ছবি বিশ্লেষণ করে বলে খুব পাতলা উড়ন্ত চুল, পশম, অর্ধস্বচ্ছ কাঁচ বা ব্যাকগ্রাউন্ডের সঙ্গে মিশে যাওয়া রং সবসময় নিখুঁত নাও হতে পারে।',
          'একক মূল বিষয়কেন্দ্রিক: ভিড়ের দৃশ্য বা একাধিক প্রধান বস্তু থাকলে ব্যাকগ্রাউন্ডের কিছু অংশ থেকে যেতে পারে বা কিনারায় সামান্য কাটা পড়তে পারে।',
          'প্রথমবার অ্যাসেট ডাউনলোড: প্রথমবার চালানোর সময় ~৪.৪ MB মডেল এবং ~১৪ MB WebAssembly বাইনারি ডাউনলোড হয়ে ক্যাশে জমা হতে ইন্টারনেট সংযোগ লাগে।',
          'মেমোরি ও ফরম্যাট সীমা: ব্রাউজারের স্থিতিশীলতা রক্ষায় ২৫ MB-এর বেশি ফাইল, 4096×4096 px (১৬ MP)-এর বড় মাপ, অ্যানিমেটেড GIF ও SVG ফাইল গ্রহণ করা হয় না।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
      faq: [
        {
          question: 'ব্যাকগ্রাউন্ড সরানোর সময় আমার ছবি কি কোনো সার্ভারে আপলোড হয়?',
          answer:
            'না। আপনার ছবি কখনোই ডিভাইসের বাইরে যায় না। ছবি ডিকোডিং, AI সেগমেন্টেশন এবং স্বচ্ছ PNG তৈরি সবই WebAssembly ও Web Worker-এর মাধ্যমে ব্রাউজারে হয়।',
        },
        {
          question: 'এই AI ব্যাকগ্রাউন্ড রিমুভার কি সত্যিই ফ্রি ও API-কী ছাড়া চলে?',
          answer:
            'হ্যাঁ। কোনো পেইড API, সাবস্ক্রিপশন, দৈনিক সীমা বা ওয়াটারমার্ক নেই। ওপেন-সোর্স U²-Netp মডেল ONNX Runtime Web-এর মাধ্যমে সরাসরি আপনার ডিভাইসের CPU-তে চলে।',
        },
        {
          question: 'ডাউনলোড করা ফাইলের ব্যাকগ্রাউন্ড কি আসলেই স্বচ্ছ (Transparent)?',
          answer:
            'হ্যাঁ। সাদা ব্যাকগ্রাউন্ড দিয়ে নকল স্বচ্ছতা দেখানোর বদলে এটি প্রতিটি পিক্সেলের আলফা মাস্ক হিসাব করে আসল ৩২-বিট RGBA PNG তৈরি করে। Photoshop, Figma বা Canva-তে খুললে প্রকৃত স্বচ্ছতা পাবেন।',
        },
        {
          question: 'প্রিভিউয়ের জন্য সাদা, কালো বা কাস্টম রং নির্বাচন করলে কি ডাউনলোডে রং যোগ হবে?',
          answer:
            'ডিফল্টভাবে না। রংয়ের বোতামগুলো কেবল কিনারার ত্রুটি পরীক্ষা করার জন্য প্রিভিউ বদলায় এবং ডাউনলোড করা PNG স্বচ্ছ থাকে। তবে পাসপোর্ট বা ই-কমার্স ছবির জন্য রঙসহ সেভ করতে চাইলে হিস্ট্রি প্যানেলের ব্যাকগ্রাউন্ড ট্যাবে "নির্বাচিত ব্যাকগ্রাউন্ড রঙসহ সেভ করুন" অপশনটি চালু করুন।',
        },
        {
          question: 'প্রথমবার শুরু হতে কয়েক সেকেন্ড বেশি সময় লাগে কেন?',
          answer:
            'প্রথমবার ব্যবহারের সময় ব্রাউজার ~৪.৪ MB U²-Netp AI মডেল ও WebAssembly রানটাইম নামিয়ে SHA-256 চেকসাম যাচাই করে ক্যাশে জমা রাখে। পরবর্তী ব্যবহারে ডাউনলোড ছাড়াই দ্রুত শুরু হয়।',
        },
        {
          question: 'কোন কোন ছবির ফরম্যাট ও মাপ সমর্থিত?',
          answer:
            'সর্বোচ্চ ২৫ MB ও 4096×4096 পিক্সেল (১৬ মেগাপিক্সেল) পর্যন্ত JPG, JPEG, PNG এবং WebP ছবি ব্যবহার করতে পারবেন। অ্যানিমেটেড GIF ও SVG এই সংস্করণে সমর্থিত নয়।',
        },
        {
          question: 'কিছু চুলের সূক্ষ্ম আঁশ বা কাঁচের কিনারা নিখুঁত না হলে কী করব?',
          answer:
            'ব্রাউজারে GPU ছাড়াই দ্রুত কাজ করার জন্য U²-Netp মডেল 320×320 গ্রিডে বিশ্লেষণ করে। স্পষ্ট কন্ট্রাস্টের পোর্ট্রেট ও পণ্যের ছবি খুব সুন্দর হয়; আর জটিল কিনারায় প্রিভিউয়ের নিচের Edge Feathering স্লাইডার ব্যবহার করলে বা বিষয় ঘিরে ক্রপ করে আপলোড করলে ভালো ফল পাওয়া যায়।',
        },
        {
          question: 'এক্সপোর্ট করা স্বচ্ছ PNG কি বাণিজ্যিক কাজে ব্যবহার করা যাবে?',
          answer:
            'AHADEX কোনো ওয়াটারমার্ক বা টুল ব্যবহারের ফি যোগ করে না; U²-Netp মডেল (Apache-2.0) ও ONNX Runtime Web ইঞ্জিন (MIT) কেবল ওপেন-সোর্স সফটওয়্যারের লাইসেন্স নির্ধারণ করে। বাণিজ্যিক ব্যবহারের অধিকার আপনার মূল ছবির কপিরাইট, লাইসেন্স ও প্রযোজ্য আইনের ওপর নির্ভর করে।',
        },
      ],
      nextStepsHeading: 'পরবর্তী ধাপ ও সহায়ক টুলস',
      internalLinks: [
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'সিভি মেকার', path: '/cv-maker/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'কারিগরি রেফারেন্স',
      references: [
        {
          label: 'U²-Net: Going Deeper with Nested U-Structure (Apache-2.0)',
          url: 'https://github.com/xuebinqin/U-2-Net',
          note: 'u2netp.onnx মডেলের ভিত্তি ওপেন-সোর্স অবজেক্ট সেগমেন্টেশন আর্কিটেকচার।',
        },
        {
          label: 'ONNX Runtime Web Documentation (MIT)',
          url: 'https://onnxruntime.ai/docs/tutorials/web/',
          note: 'ব্রাউজারে WebAssembly নিউরাল নেটওয়ার্ক চালানোর ইঞ্জিন।',
        },
        {
          label: 'MDN: CanvasRenderingContext2D & ImageData Alpha Compositing',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/ImageData',
          note: 'আসল ৩২-বিট RGBA স্বচ্ছ PNG বাফার তৈরির ব্রাউজার API।',
        },
      ],
    },
    schema: {
      name: 'AI ইমেজ ব্যাকগ্রাউন্ড রিমুভার',
      description:
        'U²-Netp এবং ONNX Runtime WebAssembly ব্যবহার করে ব্রাউজারে বিনামূল্যে ছবির ব্যাকগ্রাউন্ড সরানোর টুল। কোনো সার্ভার আপলোড ছাড়াই আসল স্বচ্ছ RGBA PNG তৈরি করে।',
      browserRequirements: 'WebAssembly, Web Worker এবং Canvas সমর্থিত আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'U²-Netp (Apache-2.0) দিয়ে সম্পূর্ণ ব্রাউজারে AI ব্যাকগ্রাউন্ড রিমুভাল',
        'ফুলস্ক্রিন কাটআউট স্টুডিওতে ম্যানুয়াল ইরেজ ও রিস্টোর ব্রাশ',
        'আনডু/রিডু হিস্ট্রি প্যানেল, এজ ফেদারিং ও আগে/পরে তুলনা স্লাইডার',
        'আসল ৩২-বিট RGBA স্বচ্ছ PNG অথবা ঐচ্ছিক সলিড ব্যাকগ্রাউন্ড PNG/JPG এক্সপোর্ট',
        'সার্ভারে আপলোড ছাড়াই ২৫ MB পর্যন্ত JPG, JPEG, PNG ও WebP সমর্থন',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'ব্যাকগ্রাউন্ড রিমুভার',
    },
  },
  ar: {
    hero: {
      eyebrow: ['ذكاء اصطناعي بالمتصفح', 'U²-Netp WebAssembly', 'دون رفع الصور'],
      h1: 'إزالة خلفية الصور بالذكاء الاصطناعي مجاناً',
      tagline: 'اعزل العناصر وأنشئ صوراً بصيغة PNG شفافة حقيقية محلياً داخل متصفحك.',
      directAnswer:
        'أزل خلفية الصور مباشرة في متصفحك باستخدام الذكاء الاصطناعي، دون إنشاء حساب أو مفتاح API مدفوع أو رفع صورك إلى خوادمنا.',
      trustSignals: [
        'نموذج U²-Netp محلياً بالمتصفح',
        'دون رفع أي صور للخادم',
        'تصدير PNG شفاف حقيقي RGBA',
        'دون حساب أو علامة مائية',
      ],
    },
    wizard: {
      workspaceAria: 'مساحة عمل إزالة خلفية الصور بالذكاء الاصطناعي',
      steps: [
        {
          number: '01',
          title: 'اختر صورة',
          detail: 'أفلت JPG أو JPEG أو PNG أو WebP (حتى 25 MB)',
        },
        {
          number: '02',
          title: 'عزل محلي بالذكاء الاصطناعي',
          detail: 'يعزل نموذج U²-Netp العنصر عبر WebAssembly',
        },
        {
          number: '03',
          title: 'معاينة وتصدير',
          detail: 'قارن الحواف واحفظ ملف PNG شفافاً',
        },
      ],
    },
    tool: {
      dropzoneHint:
        'JPG أو JPEG أو PNG أو WebP · الحد الأقصى 25 MB و4096×4096 بكسل · تتم المعالجة 100% محلياً في متصفحك',
      errorTitle: 'تعذّر إكمال إزالة الخلفية',
      retryButton: 'إعادة المحاولة',
      chooseAnotherButton: 'اختر صورة أخرى',
      cancelButton: 'إلغاء',
      stageHeadings: {
        'checking-cache': 'جارٍ تحميل نموذج الذكاء الاصطناعي (إعداد أول مرة)',
        'downloading-model': 'جارٍ تحميل نموذج الذكاء الاصطناعي (إعداد أول مرة)',
        'verifying-model': 'جارٍ التحقق من سلامة النموذج',
        'initializing-runtime': 'جارٍ تشغيل محرك WebAssembly',
        preprocessing: 'جارٍ إزالة خلفية الصورة',
        inference: 'جارٍ إزالة خلفية الصورة',
        postprocessing: 'جارٍ إزالة خلفية الصورة',
        encoding: 'جارٍ إزالة خلفية الصورة',
      },
      stageSubtitles: {
        'checking-cache': 'جارٍ التحقق من الصورة وذاكرة التخزين المؤقت للنموذج...',
        'downloading-model': 'جارٍ تنزيل نموذج الذكاء الاصطناعي المحلي...',
        'verifying-model': 'جارٍ التحقق من بصمة SHA-256 للنموذج...',
        'initializing-runtime': 'جارٍ تهيئة بيئة تشغيل WebAssembly...',
        preprocessing: 'جارٍ تجهيز مصفوفة الصورة 320×320...',
        inference: 'جارٍ عزل العنصر الرئيسي محلياً بالذكاء الاصطناعي...',
        postprocessing: 'جارٍ تحسين القناع وتنعيم الحواف...',
        encoding: 'جارٍ ترميز ملف PNG شفاف حقيقي RGBA...',
      },
      downloadingProgressTemplate: 'جارٍ تنزيل نموذج الذكاء الاصطناعي ({loaded} / {total})...',
      validatingStatus: 'جارٍ التحقق من الصورة وتجهيز أداة إزالة الخلفية.',
      readyStatusTemplate: 'تمت إزالة الخلفية بنجاح. النتيجة PNG شفاف بمقاس {width}×{height} بكسل.',
      removedToast: 'تمت إزالة الخلفية! ملف PNG الشفاف جاهز.',
      downloadingToast: 'جارٍ تنزيل ملف PNG الشفاف الحقيقي.',
      resetStatus: 'تمت إعادة ضبط مساحة العمل.',
      fallbackErrorMessage: 'تعذرت إزالة الخلفية من الصورة المحددة.',
      fallbackUnsupportedMessage: 'تنسيق الصورة غير مدعوم.',
      fallbackRefeatherError: 'تعذّر تحديث تنعيم الحواف.',
      errorMessages: {
        'unsupported-file': 'يرجى اختيار صورة صالحة بصيغة JPG أو JPEG أو PNG أو WebP.',
        'invalid-image': 'تعذّر فك ترميز هذا الملف كصورة صالحة.',
        'file-too-large': 'يتجاوز حجم الصورة الحد الأقصى المسموح به وهو 25 MB.',
        'dimensions-too-large':
          'تتجاوز أبعاد الصورة حد ذاكرة المتصفح البالغ 4096×4096 بكسل (16 ميجابكسل).',
        'model-download-failed':
          'تعذّر تنزيل نموذج الذكاء الاصطناعي المحلي. تحقق من اتصالك وأعد المحاولة.',
        'model-init-failed': 'فشلت تهيئة نموذج الذكاء الاصطناعي.',
        'insufficient-memory': 'نفدت الذاكرة المتاحة في المتصفح لهذه الدقة. جرّب صورة بأبعاد أصغر.',
        'webgpu-unavailable': 'تسريع الرسوميات غير متاح وتعذّر التشغيل عبر المعالج.',
        'wasm-init-failed': 'تعذّر تشغيل بيئة WebAssembly في هذا المتصفح.',
        'inference-failed': 'تعذّر إتمام عزل الخلفية لهذه الصورة.',
        'png-export-failed': 'تعذّر ترميز ملف PNG الشفاف الناتج.',
        'processing-cancelled': 'تم إلغاء عملية إزالة الخلفية.',
      },
      resultHeading: 'الصورة الشفافة جاهزة',
      resultMetaTemplate: '{width}×{height} بكسل · PNG ({size}) · معالجة محلية عبر {provider}',
      downloadPngButton: 'تنزيل PNG شفاف',
      processAnotherButton: 'معالجة صورة أخرى',
      beforeBadge: 'قبل',
      afterBadge: 'بعد (معزول)',
      resultImageAlt: 'معاينة صورة PNG الشفافة بعد إزالة الخلفية',
      originalImageAlt: 'معاينة الصورة الأصلية المحددة',
      compareLabelTemplate: 'مقارنة قبل / بعد: {percent}%',
      previewBgHeading: 'خلفية المعاينة (للعرض فقط)',
      bgModes: {
        transparent: 'شفاف',
        white: 'أبيض',
        black: 'أسود',
        custom: 'مخصص',
      },
      customBgAria: 'اختر لون خلفية مخصصاً للمعاينة',
      previewBgHint:
        'تغيير لون المعاينة يساعد على فحص الحواف ولا يغيّر خلفية ملف PNG الشفاف عند التنزيل.',
      zoomHeading: 'مستوى التكبير',
      fitZoomLabel: 'ملاءمة',
      featherLabelTemplate: 'تنعيم الحواف: {radius} بكسل',
      updatingFeather: 'جارٍ التحديث...',
      originalCardHeading: 'الصورة الأصلية',
      originalThumbAlt: 'مصغّرة الصورة الأصلية',
      cutoutCardHeading: 'بعد إزالة الخلفية (PNG شفاف)',
      cutoutThumbAlt: 'مصغّرة صورة PNG الشفافة',
      resetButton: 'إعادة ضبط',
      nextWorkflowLinks: [
        { label: 'ضغط الصور', path: '/image-compressor/', hint: 'تقليل حجم PNG الشفاف' },
        {
          label: 'تغيير حجم الصور',
          path: '/image-resizer/',
          hint: 'ضبط مقاس المتجر أو الملف الشخصي',
        },
        {
          label: 'تحويل الصور إلى PDF',
          path: '/image-to-pdf/',
          hint: 'تحويل الصور المعزولة إلى PDF',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا تزيل خلفية الصور محلياً داخل متصفحك؟',
          paragraphs: [
            'تتطلب معظم أدوات إزالة الخلفية عبر الإنترنت رفع صورك الشخصية أو صور الهوية أو منتجات العملاء أو مسودات التصميم السرية إلى خوادم سحابية بعيدة قبل إرسال النتيجة. تتبع أداة AHADEX لإزالة الخلفية نهجاً يضع الخصوصية أولاً: بدلاً من إرسال صورتك عبر الشبكة، ينزّل متصفحك نموذج ذكاء اصطناعي مفتوح المصدر لمرة واحدة ويجري جميع الحسابات محلياً على جهازك.',
            'ولأن أياً من بيانات الصورة لا يغادر جهازك أو هاتفك، تتجنب طوابير الانتظار وسياسات الاحتفاظ بالصور والعلامات المائية وحدود الرصيد اليومي. وبمجرد التحقق من النموذج وتخزينه في ذاكرة المتصفح المؤقتة، تتم معالجة الصور التالية بسرعة أكبر عبر محرك WebAssembly المحلي.',
          ],
        },
        {
          heading: 'كيف يعمل عزل الخلفية بالذكاء الاصطناعي داخل المتصفح؟',
          paragraphs: [
            'عند اختيار صورة أو إفلاتها، يتحقق المتصفح من بايتات الترويسة الفعلية وأبعاد الصورة قبل تشغيل أي كود للذكاء الاصطناعي، كما يقرأ اتجاه EXIF للكاميرا تلقائياً حتى تظهر الصور الرأسية الملتقطة بالهاتف بوضعها الصحيح.',
            'بعد ذلك، يجهّز Web Worker مخصص مصفوفة RGB بمقاس 320×320 ويمررها إلى شبكة U²-Netp (بترخيص Apache-2.0) العاملة عبر ONNX Runtime Web وتقنية WebAssembly SIMD لحساب خريطة احتمال لكل بكسل تفرّق بين العنصر الرئيسي والخلفية المحيطة.',
            'أخيراً، تُعاد معادلة القناع إلى العرض والارتفاع الأصليين للصورة مع تنعيم متدرج للحواف ومسح قيم الألوان في المناطق الشفافة، ثم ترميز ملف PNG حقيقي بعمق 32 بت RGBA.',
          ],
        },
        {
          heading: 'ملف PNG شفاف حقيقي مقابل التصدير الاختياري مع خلفية ملونة',
          paragraphs: [
            'من الإحباطات الشائعة في أدوات الويب تنزيل صورة تبدو شفافة في المعاينة ثم اكتشاف مربع أبيض أو شبكة مربعات مدمجة عند فتحها في Photoshop أو Figma أو Canva. تدمج هذه الأداة صورتك الأصلية مع قناة ألفا المحسوبة عبر HTML5 Canvas/OffscreenCanvas لإنتاج PNG شفاف حقيقي بعمق 32 بت.',
            'داخل استوديو القص بملء الشاشة، يمكنك التبديل بين شبكة الشفافية أو الأبيض أو الأسود أو الأزرق المناسب للصور الشخصية أو الأحمر أو الأخضر أو أي لون مخصص لفحص الحواف. افتراضياً تبقى الألوان للمعاينة فقط بينما يظل ملف PNG شفافاً تماماً، وإذا أردت حفظ اللون في الصورة (مثل خلفية بيضاء لمتجر إلكتروني أو زرقاء لصورة شخصية)، افتح تبويب الخلفية داخل لوحة السجل وفعّل خيار تضمين لون الخلفية المختار للتصدير بصيغة PNG أو JPG.',
          ],
        },
        {
          heading: 'صيغ الصور المدعومة والدقة وحدود الأمان',
          paragraphs: [
            'يدعم الإصدار الحالي الصور النقطية بصيغ JPG وJPEG وPNG وWebP بحد أقصى 25 MB للصورة الواحدة. ولحماية الهواتف وعلامات التبويب من نفاد الذاكرة أثناء تركيب RGBA عالي الدقة، يُقيد الحجم الأقصى بـ 4096×4096 بكسل لكل جانب و16 ميجابكسل إجمالاً.',
            'تم استبعاد ملفات GIF المتحركة وSVG عمداً لأن الرسوم المتجهة والإطارات المتحركة تتطلب سير عمل مختلفاً. إذا أردت تصغير صورة كبيرة قبل إزالة خلفيتها، يمكنك استخدام أداة تغيير حجم الصور أو ضغط الصور المحلية أولاً.',
          ],
          list: [
            'الحد الأقصى لحجم الملف: 25 MB لكل صورة.',
            'الحد الأقصى للأبعاد: 4096 بكسل للعرض أو الارتفاع (حماية ذاكرة 16 MP).',
            'الصيغ المدعومة: JPG وJPEG وPNG وWebP مع فحص الترويسة الثنائية.',
            'صيغة التصدير: ملف 32-بت RGBA PNG غير فاقد للبيانات بشفافية ألفا حقيقية.',
          ],
        },
        {
          heading: 'نصائح عملية لتعديل الحواف بفرش المسح والاستعادة',
          paragraphs: [
            'يمنح نموذج عزل العناصر البارزة أدق النتائج عند وجود تباين واضح في الإضاءة أو التركيز أو اللون بين العنصر الرئيسي والخلفية، مثل صور المنتجات على طاولة مرتبة أو صور البورتريه أمام خلفية متجانسة.',
            'إذا بقي جزء صغير من الخلفية أو اقتُطعت تفصيلة دقيقة حول الشعر أو الحقيبة، انتقل مباشرة إلى فرشاة المسح (Erase) أو الاستعادة (Restore) في الشريط السفلي لاستوديو القص. اختر حافة ناعمة أو حادة، عدّل حجم الفرشاة من 8 إلى 120 بكسل، قرّب بإصبعين لفحص التفاصيل، واستخدم التراجع والإعادة أو لوحة السجل القابلة للتصغير للعودة إلى أي خطوة بسهولة.',
          ],
        },
        {
          heading: 'حل المشكلات الشائعة أثناء إزالة الخلفية',
          paragraphs: [
            'في المشاهد المزدحمة التي تضم أكثر من عنصر بارز أو ظلالاً منخفضة التباين، قد تشمل المعالجة بدقة 320×320 جزءاً من عنصر مجاور أو تقتطع بعض خصلات الشعر الدقيقة جداً. قصّ الصورة بإحكام حول العنصر المطلوب قبل المعالجة يحسّن جودة العزل بشكل ملحوظ.',
            'في المرة الأولى على الهواتف الأقدم أو الشبكات البطيئة، قد يستغرق تنزيل نموذج الذكاء الاصطناعي (~4.4 MB) وبيئة WebAssembly بضع ثوانٍ. إذا تعثر التنزيل، انقر على إعادة المحاولة لتحميل الملف والتحقق من بصمة SHA-256 مجدداً.',
          ],
        },
      ],
      howItWorksHeading: 'خطوات إزالة خلفية الصورة',
      howItWorks: [
        {
          step: 1,
          title: 'اختر صورة أو أفلتها',
          body: 'حدد ملف JPG أو JPEG أو PNG أو WebP حتى 25 MB، ليتم فحص صيغة الملف وأبعاده محلياً في متصفحك.',
        },
        {
          step: 2,
          title: 'تشغيل العزل المحلي بالذكاء الاصطناعي',
          body: 'يحمّل المتصفح نموذج U²-Netp الموثّق (ويخزنه مؤقتاً بعد أول مرة) لعزل العنصر الرئيسي داخل Web Worker.',
        },
        {
          step: 3,
          title: 'فحص الحواف وتجربة الخلفيات',
          body: 'اسحب شريط المقارنة بين قبل وبعد، كبّر التفاصيل، جرّب خلفيات بيضاء أو سوداء أو مخصصة، واضبط تنعيم الحواف.',
        },
        {
          step: 4,
          title: 'تنزيل صورة PNG شفافة',
          body: 'صدّر ملف 32-بت RGBA PNG بشفافية حقيقية جاهزاً للمتاجر الإلكترونية والصور المصغرة والسير الذاتية وبرامج التصميم.',
        },
      ],
      useCasesHeading: 'استخدامات شائعة',
      useCases: [
        {
          title: 'صور منتجات المتاجر الإلكترونية',
          body: 'اعزل الأحذية والأجهزة والعبوات أو المنتجات اليدوية على خلفية شفافة أو بيضاء دون رفع صور الموردين إلى خوادم خارجية.',
        },
        {
          title: 'صور الملف الشخصي والسيرة الذاتية',
          body: 'أزل الفوضى خلف صورتك الشخصية قبل وضعها في السيرة الذاتية أو صورة ملفك المهني على LinkedIn.',
        },
        {
          title: 'العروض التقديمية والصور المصغرة',
          body: 'استخرج الأشخاص أو العناصر بدقة لدمجها فوق الشرائح أو صور YouTube المصغرة والملصقات الإعلانية.',
        },
        {
          title: 'الصور الشخصية والحساسة',
          body: 'عالج صورك العائلية أو النماذج الأولية الداخلية أو ملفات العملاء داخل المتصفح دون أي تخزين سحابي.',
        },
      ],
      supportedFormatsHeading: 'الصيغ المدعومة',
      tableHeaders: {
        format: 'الصيغة',
        mime: 'نوع MIME',
        transparency: 'معالجة الشفافية',
        note: 'ملاحظة',
      },
      supportedFormatsTable: [
        {
          name: 'JPEG (.jpg, .jpeg)',
          mime: 'image/jpeg',
          transparency: 'إدخال معتم -> إخراج PNG شفاف',
          note: 'يحترم دوران كاميرا EXIF تلقائياً',
        },
        {
          name: 'PNG (.png)',
          mime: 'image/png',
          transparency: 'يحفظ الشفافية القائمة + يعزل الخلفية',
          note: 'يدعم الصور والرسوميات دون فقدان جودة',
        },
        {
          name: 'WebP (.webp)',
          mime: 'image/webp',
          transparency: 'ألفا الإدخال + قناع العنصر بالذكاء الاصطناعي',
          note: 'يحوّل صور الويب الحديثة إلى PNG شفاف',
        },
      ],
      privacy: {
        heading: 'خصوصية صارمة على جهازك وسلامة النموذج',
        paragraphs: [
          'لا تغادر بايتات صورتك جهازك عبر الشبكة مطلقاً. جميع خطوات التحقق وفك EXIF وتجهيز المصفوفة والاستدلال عبر ONNX WebAssembly وتكبير القناع وترميز PNG تتم حصرياً داخل ذاكرة تبويب المتصفح وWeb Worker.',
          'في أول استخدام، يجلب متصفحك نموذج U²-Netp مفتوح المصدر (~4.4 MB) ومحرك WebAssembly من استضافة AHADEX الساكنة ويتحقق من بصمة SHA-256 المثبتة قبل التشغيل، دون أي إرسال لبيانات صورك.',
        ],
      },
      limitations: {
        heading: 'قيود معروفة يجدر الانتباه إليها',
        list: [
          'الدقة مع التفاصيل بالغة الصغر: يعمل U²-Netp على شبكة استدلال خفيفة 320×320، لذا قد لا تُعزل خصلات الشعر الدقيقة جداً أو الفرو أو الزجاج شبه الشفاف أو الألوان المطابقة للخلفية بدقة كاملة في كل صورة.',
          'التركيز على عنصر بارز واحد: الصور الجماعية المزدحمة أو الخلفيات التي تضم عدة عناصر بارزة متقاربة قد تترك أجزاء من الخلفية.',
          'تنزيل الملفات في المرة الأولى: يلزم اتصال بالإنترنت في الاستخدام الأول لتنزيل ملف النموذج (~4.4 MB) ومحرك WebAssembly (~14 MB) وتخزينهما محلياً.',
          'حدود الذاكرة والصيغ: تُحظر الملفات التي تتجاوز 25 MB أو 4096×4096 بكسل (16 MP) وملفات GIF المتحركة وSVG حفاظاً على استقرار المتصفح.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل تُرفع صوري إلى خادم عند إزالة الخلفية؟',
          answer:
            'لا. لا تغادر صورتك جهازك مطلقاً. تتم عمليات فك ترميز الصورة وعزل الخلفية بالذكاء الاصطناعي وتصدير PNG الشفاف بالكامل داخل متصفحك عبر WebAssembly وWeb Workers.',
        },
        {
          question: 'هل أداة إزالة الخلفية مجانية فعلاً ودون مفتاح API؟',
          answer:
            'نعم. لا توجد أي اشتراكات أو حدود يومية أو علامات مائية. يعمل نموذج U²-Netp مفتوح المصدر محلياً على معالج جهازك عبر ONNX Runtime Web.',
        },
        {
          question: 'هل يحتوي الملف المُنزّل على خلفية شفافة حقيقية بالفعل؟',
          answer:
            'نعم. على عكس الأدوات التي تحاكي الشفافية بمربع أبيض، تحسب هذه الأداة قناة ألفا لكل بكسل وتصدّر ملف 32-بت RGBA PNG حقيقياً يظهر شفافاً في Photoshop وFigma وCanva.',
        },
        {
          question:
            'إذا اخترت لون خلفية أبيض أو أسود أو مخصصاً في المعاينة، هل سيتغير الملف المُنزّل؟',
          answer:
            'افتراضياً لا؛ تغيّر أزرار الألوان خلفية شاشة المعاينة فقط لفحص الحواف ويبقى ملف PNG شفافاً. أما إذا رغبت بحفظ الصورة مع لون خلفية (مثل الأبيض أو الأزرق)، فافتح تبويب الخلفية في لوحة السجل وفعّل خيار تضمين لون الخلفية المختار في الحفظ.',
        },
        {
          question: 'لماذا تستغرق المرة الأولى بضع ثوانٍ إضافية عند البدء؟',
          answer:
            'في التشغيل الأول فقط، ينزّل المتصفح نموذج U²-Netp (~4.4 MB) ومحرك WebAssembly ويتحقق من بصمة SHA-256 ثم يخزنهما محلياً لتعمل المرات التالية بسرعة أكبر.',
        },
        {
          question: 'ما صيغ الصور والأبعاد المدعومة؟',
          answer:
            'يمكنك استخدام صور JPG وJPEG وPNG وWebP حتى حجم 25 MB وأبعاد تصل إلى 4096×4096 بكسل (16 ميجابكسل). صور GIF المتحركة وSVG غير مدعومة في هذا الإصدار.',
        },
        {
          question: 'ماذا أفعل إذا لم تكن حواف الشعر الرفيع أو الزجاج مثالية؟',
          answer:
            'يعمل نموذج U²-Netp المحلي بدقة 320×320 ليعمل بسلاسة على الحواسيب والهواتف دون خوادم GPU. تعطي الصور ذات التباين الجيد نتائج نظيفة، ويمكنك استخدام شريط تنعيم الحواف أو قصّ الصورة أقرب إلى العنصر لتحسين الدقة.',
        },
        {
          question: 'هل يمكنني استخدام صور PNG الشفافة الناتجة في الأعمال التجارية؟',
          answer:
            'لا تضيف AHADEX أي علامة مائية أو رسوم استخدام، وتغطي رخصتا Apache-2.0 لنموذج U²-Netp وMIT لمحرك ONNX Runtime Web البرمجيات مفتوحة المصدر فقط. أما حقوق الملكية والاستخدام التجاري للصورة المصدّرة فتعتمد على ترخيص صورتك الأصلية والقانون المعمول به.',
        },
      ],
      nextStepsHeading: 'الخطوات والأدوات التالية',
      internalLinks: [
        { label: 'ضغط الصور', path: '/image-compressor/' },
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'صانع السيرة الذاتية', path: '/cv-maker/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المراجع التقنية',
      references: [
        {
          label: 'U²-Net: Going Deeper with Nested U-Structure (Apache-2.0)',
          url: 'https://github.com/xuebinqin/U-2-Net',
          note: 'البنية مفتوحة المصدر لاكتشاف العناصر البارزة التي تشغل u2netp.onnx.',
        },
        {
          label: 'وثائق ONNX Runtime Web (MIT)',
          url: 'https://onnxruntime.ai/docs/tutorials/web/',
          note: 'محرك تنفيذ الشبكات العصبية محلياً عبر WebAssembly في المتصفح.',
        },
        {
          label: 'MDN: CanvasRenderingContext2D & ImageData Alpha Compositing',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/ImageData',
          note: 'واجهة المتصفح المستخدمة لتركيب ملفات PNG الشفافة بعمق 32 بت RGBA.',
        },
      ],
    },
    schema: {
      name: 'مزيل خلفية الصور بالذكاء الاصطناعي',
      description:
        'أداة مجانية في المتصفح لإزالة خلفية الصور بالذكاء الاصطناعي عبر U²-Netp وONNX Runtime WebAssembly، مع تصدير صور PNG شفافة حقيقية دون رفع للخادم.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم WebAssembly وWeb Worker وCanvas.',
      featureList: [
        'إزالة الخلفية محلياً عبر نموذج U²-Netp (Apache-2.0)',
        'استوديو قص بملء الشاشة مع فرش المسح والاستعادة اليدوية',
        'لوحة سجل وتراجع/إعادة وتنعيم حواف وشريط مقارنة قبل/بعد',
        'تصدير صور 32-بت RGBA PNG شفافة أو مع خلفية ملونة PNG/JPG',
        'دعم JPG وJPEG وPNG وWebP حتى 25 MB محلياً دون رفع ملفات',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'إزالة خلفية الصور',
    },
  },
};
