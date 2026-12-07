/**
 * Localized dictionary for Image to PDF Converter across English, Bengali, and Arabic.
 * Kept strictly inside src/tools/image-to-pdf/ to preserve tool independence.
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
import type {
  ImageFitMode,
  ImageToPdfErrorCode,
  PageMarginOption,
  PageOrientationOption,
  PageSizeOption,
  PdfBackgroundMode,
  PdfProgressStage,
} from './types';

export interface ImageToPdfTranslations {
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
    readonly queueHeadingTemplate: string;
    readonly queueSublineTemplate: string;
    readonly addMoreImages: string;
    readonly addMoreAria: string;
    readonly clearAll: string;
    readonly queueListAria: string;
    readonly pageBadgeTemplate: string;
    readonly duplicateBadge: string;
    readonly dragTitle: string;
    readonly dragLabel: string;
    readonly thumbnailAltTemplate: string;
    readonly moveUpAriaTemplate: string;
    readonly moveDownAriaTemplate: string;
    readonly removeAriaTemplate: string;
    readonly upButton: string;
    readonly downButton: string;
    readonly removeButton: string;
    readonly settingsHeading: string;
    readonly pageSizeLabel: string;
    readonly pageSizes: Record<PageSizeOption, string>;
    readonly orientationLabel: string;
    readonly orientations: Record<PageOrientationOption, string>;
    readonly orientationHint: string;
    readonly marginLabel: string;
    readonly margins: Record<PageMarginOption, string>;
    readonly fitModeLabel: string;
    readonly fitModes: Record<ImageFitMode, string>;
    readonly fitHintFit: string;
    readonly fitHintFill: string;
    readonly backgroundLabel: string;
    readonly bgModes: Record<PdfBackgroundMode, string>;
    readonly customBgAria: string;
    readonly backgroundHintTemplate: string;
    readonly outputFilenameLabel: string;
    readonly buildingButton: string;
    readonly convertButtonSingle: string;
    readonly convertButtonPlural: string;
    readonly resetButton: string;
    readonly validatingMessage: string;
    readonly errorTitle: string;
    readonly noImagesError: string;
    readonly acceptFailedTemplate: string;
    readonly extraRejectedTemplate: string;
    readonly addedSingleTemplate: string;
    readonly addedPluralTemplate: string;
    readonly addedDuplicateTemplate: string;
    readonly rejectedStatusTemplate: string;
    readonly movedStatusTemplate: string;
    readonly removedStatusTemplate: string;
    readonly resetStatus: string;
    readonly cancellingStatus: string;
    readonly progressCancellable: string;
    readonly progressAtomic: string;
    readonly progressInProgress: string;
    readonly cancelButton: string;
    readonly stageMessages: Record<PdfProgressStage, string>;
    readonly errorMessages: Record<ImageToPdfErrorCode, string>;
    readonly cancelledMessage: string;
    readonly readyStatusTemplate: string;
    readonly createdToastTemplate: string;
    readonly downloadingToastTemplate: string;
    readonly pageSingle: string;
    readonly pagePlural: string;
    readonly resultStatsTemplate: string;
    readonly downloadPdfButton: string;
    readonly showPreviewButton: string;
    readonly hidePreviewButton: string;
    readonly convertNewBatchButton: string;
    readonly pageSummaryHeading: string;
    readonly orientationNames: Record<'portrait' | 'landscape', string>;
    readonly visualPreviewHeadingTemplate: string;
    readonly visualPageLabelTemplate: string;
    readonly pagePreviewAltTemplate: string;
    readonly iframeTitleTemplate: string;
    readonly iframeFallbackNote: string;
    readonly nextWorkflowLinks: readonly WorkflowNextLink[];
  };
  readonly content: {
    readonly sections: ReadonlyArray<{
      readonly heading: string;
      readonly paragraphs: readonly string[];
      readonly list?: readonly string[];
    }>;
    readonly howItWorksHeading: string;
    readonly howItWorks: ReadonlyArray<{
      readonly step: number;
      readonly title: string;
      readonly body: string;
    }>;
    readonly useCasesHeading: string;
    readonly useCases: ReadonlyArray<{
      readonly title: string;
      readonly body: string;
    }>;
    readonly supportedFormatsHeading: string;
    readonly tableHeaders: {
      readonly format: string;
      readonly mime: string;
      readonly handling: string;
      readonly note: string;
    };
    readonly supportedFormatsTable: ReadonlyArray<{
      readonly name: string;
      readonly mime: string;
      readonly handling: string;
      readonly note: string;
    }>;
    readonly privacy: {
      readonly heading: string;
      readonly paragraphs: readonly string[];
    };
    readonly limitations: {
      readonly heading: string;
      readonly list: readonly string[];
    };
    readonly faqHeading: string;
    readonly faq: ReadonlyArray<{
      readonly question: string;
      readonly answer: string;
    }>;
    readonly relatedWorkflowsHeading: string;
    readonly internalLinks: ReadonlyArray<{
      readonly label: string;
      readonly path: string;
    }>;
    readonly referencesHeading: string;
    readonly references: ReadonlyArray<{
      readonly label: string;
      readonly url: string;
      readonly note: string;
    }>;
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

export const IMAGE_TO_PDF_TRANSLATIONS: Record<AppLocale, ImageToPdfTranslations> = {
  en: {
    hero: {
      eyebrow: ['Browser-Based PDF Builder', 'JPG, PNG & WebP', 'Zero Server Uploads'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Image to PDF Converter workspace',
      steps: [
        {
          number: '01',
          title: 'Upload Images',
          detail: 'Drop JPG, JPEG, PNG, or WebP (up to 50 files)',
        },
        {
          number: '02',
          title: 'Arrange & Configure',
          detail: 'Reorder pages, pick A4/Letter, margins & fit',
        },
        {
          number: '03',
          title: 'Generate & Save',
          detail: 'Build valid PDF locally and download instantly',
        },
      ],
    },
    tool: {
      dropzoneHint:
        'JPG, JPEG, PNG, or WebP · Up to 50 images (20 MB each, 200 MB batch max) · 100% browser-side',
      queueHeadingTemplate: 'Page Order ({count} of {max} images)',
      queueSublineTemplate:
        'Total input size: {size} · Drag cards or use Up/Down buttons to arrange PDF pages',
      addMoreImages: 'Add More Images',
      addMoreAria: 'Add more images to PDF',
      clearAll: 'Clear All',
      queueListAria: 'Uploaded images for PDF conversion',
      pageBadgeTemplate: 'Page {page}',
      duplicateBadge: 'Duplicate',
      dragTitle: 'Drag card to reorder',
      dragLabel: ':: Drag',
      thumbnailAltTemplate: 'Thumbnail preview for {name}',
      moveUpAriaTemplate: 'Move {name} earlier',
      moveDownAriaTemplate: 'Move {name} later',
      removeAriaTemplate: 'Remove {name}',
      upButton: 'Up',
      downButton: 'Down',
      removeButton: 'Remove',
      settingsHeading: 'PDF Page & Layout Settings',
      pageSizeLabel: 'Page Size',
      pageSizes: {
        a4: 'A4',
        letter: 'Letter',
        legal: 'Legal',
        'fit-to-image': 'Fit to Image',
      },
      orientationLabel: 'Page Orientation',
      orientations: {
        auto: 'Auto',
        portrait: 'Portrait',
        landscape: 'Landscape',
      },
      orientationHint: 'Auto matches portrait/landscape to each photo’s own aspect ratio.',
      marginLabel: 'Page Margins',
      margins: {
        none: 'No Margin',
        small: 'Small',
        medium: 'Medium',
        large: 'Large',
      },
      fitModeLabel: 'Image Fit Mode',
      fitModes: {
        fit: 'Fit to Page',
        fill: 'Fill Page',
      },
      fitHintFit: 'Fit to Page keeps 100% of the image intact with zero cropping.',
      fitHintFill:
        'Fill Page expands the image to cover the printable box and may center-crop overhanging edges.',
      backgroundLabel: 'Page & Transparency Background',
      bgModes: {
        white: 'White',
        'light-gray': 'Light Gray',
        black: 'Black',
        custom: 'Custom',
      },
      customBgAria: 'Choose custom PDF background color',
      backgroundHintTemplate:
        'Transparent PNG and WebP areas are composited onto {hex} in the PDF.',
      outputFilenameLabel: 'Output PDF Filename',
      buildingButton: 'Building PDF...',
      convertButtonSingle: 'Convert {count} Image to PDF',
      convertButtonPlural: 'Convert {count} Images to PDF',
      resetButton: 'Reset',
      validatingMessage: 'Validating image signatures and decoding dimensions locally...',
      errorTitle: 'Image to PDF notice',
      noImagesError: 'Please upload at least one JPG, PNG, or WebP image first.',
      acceptFailedTemplate: 'Could not accept "{name}".',
      extraRejectedTemplate: ' ({count} more file(s) rejected.)',
      addedSingleTemplate: 'Added {count} image to PDF queue.',
      addedPluralTemplate: 'Added {count} images to PDF queue.',
      addedDuplicateTemplate: 'Added {count} image(s) ({duplicates} duplicate marked).',
      rejectedStatusTemplate: 'Rejected {count} file(s).',
      movedStatusTemplate: 'Moved {name} to page {page}.',
      removedStatusTemplate: 'Removed {name} from queue.',
      resetStatus: 'Workspace reset to initial state.',
      cancellingStatus: 'Cancelling PDF generation...',
      progressCancellable: 'Processing locally in your browser memory.',
      progressAtomic: 'Writing final PDF structure (cannot be interrupted mid-write).',
      progressInProgress: 'In progress',
      cancelButton: 'Cancel',
      stageMessages: {
        preparing: 'Preparing images for PDF...',
        validating: 'Validating image {current} of {total}...',
        'processing-image': 'Processing image {current} of {total}...',
        embedding: 'Embedding image {current} of {total} into PDF...',
        generating: 'Assembling PDF document...',
        finalizing: 'Finalizing PDF file...',
        ready: 'PDF ready.',
      },
      errorMessages: {
        'no-images': 'Please upload at least one image before converting to PDF.',
        'unsupported-file': 'Only JPG, JPEG, PNG, and WebP images are supported.',
        'invalid-image': 'The selected file is not a valid image.',
        'corrupted-image': 'One of the selected images appears damaged or unreadable.',
        'decode-failed': 'Could not decode the selected image in your browser.',
        'file-too-large': 'Image exceeds the 20 MB per-file limit.',
        'dimensions-too-large': 'Image dimensions exceed the 8192×8192 px / 25 MP safety limit.',
        'batch-too-large': 'Batch exceeds the 50 image or 200 MB combined limit.',
        'memory-limit': 'Not enough browser memory to process this image.',
        'canvas-failed': 'Browser Canvas preparation failed for this image.',
        'embedding-failed': 'Could not embed image into the PDF page.',
        'pdf-generation-failed': 'Could not generate PDF from the selected images.',
        cancelled:
          'PDF generation was cancelled. Your uploaded images are still ready if you want to convert again.',
        'unexpected-error': 'An unexpected error occurred while creating the PDF.',
      },
      cancelledMessage:
        'PDF generation was cancelled. Your uploaded images are still ready if you want to convert again.',
      readyStatusTemplate: 'PDF ready: {name}, {pages} pages, {size}.',
      createdToastTemplate: 'Created {name} ({pages} pages).',
      downloadingToastTemplate: 'Downloading {name}',
      pageSingle: '{count} page',
      pagePlural: '{count} pages',
      resultStatsTemplate:
        '{pageLabel} · PDF size: {outputSize} (from {inputSize}) · Built in {ms} ms',
      downloadPdfButton: 'Download PDF',
      showPreviewButton: 'Preview PDF',
      hidePreviewButton: 'Hide PDF Preview',
      convertNewBatchButton: 'Convert New Batch',
      pageSummaryHeading: 'Generated Page Summary',
      orientationNames: {
        portrait: 'portrait',
        landscape: 'landscape',
      },
      visualPreviewHeadingTemplate: 'Visual PDF Page Sheet Preview ({pageLabel})',
      visualPageLabelTemplate: 'Page {page} · {dims} pt',
      pagePreviewAltTemplate: 'Page {page} preview: {name}',
      iframeTitleTemplate: 'PDF preview for {name}',
      iframeFallbackNote:
        'If your browser blocks inline PDF embeds, use the Download PDF button above to open the file directly.',
      nextWorkflowLinks: [
        { label: 'Compress PDF', path: '/pdf-compressor/', hint: 'Shrink PDF file size' },
        { label: 'Merge PDF', path: '/merge-pdf/', hint: 'Combine with other PDFs' },
        { label: 'Compress Images', path: '/image-compressor/', hint: 'Pre-shrink photos first' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to convert images to PDF',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common use cases',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported image formats',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME',
        handling: 'PDF Embedding',
        note: 'Note',
      },
      supportedFormatsTable: SUPPORTED_FORMATS_TABLE,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently asked questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Related AHADEX workflows',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Technical references',
      references: REFERENCES,
    },
    schema: {
      name: 'Image to PDF Converter',
      description:
        'Free browser-based Image to PDF converter powered by pdf-lib and native Canvas decoding. Combine up to 50 JPG, PNG, and WebP images into a custom-sized PDF locally.',
      browserRequirements:
        'Requires a modern browser with HTML5 Canvas, Blob, and JavaScript support.',
      featureList: [
        'Convert multiple JPG, JPEG, PNG, and WebP images into one PDF locally',
        'Drag-and-drop and keyboard-accessible page reordering',
        'Page size options: A4, US Letter, Legal, and Fit to Image',
        'Portrait, Landscape, and per-image Auto orientation',
        'Configurable margins, Fit/Fill scaling, background color, and custom output filename',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Image to PDF Converter',
    },
  },
  bn: {
    hero: {
      eyebrow: ['ব্রাউজার-ভিত্তিক PDF নির্মাতা', 'JPG, PNG ও WebP', 'কোনো সার্ভার আপলোড নেই'],
      h1: 'ফ্রি ইমেজ থেকে PDF রূপান্তরকারী',
      tagline:
        'সরাসরি আপনার ব্রাউজারেই JPG, PNG ও WebP ছবিগুলোকে সুবিন্যস্ত মাল্টি-পেজ PDF ফাইলে রূপান্তর করুন।',
      directAnswer:
        'আপনার ছবিগুলো কোনো রিমোট সার্ভারে আপলোড না করেই ব্রাউজারে একটি বা একাধিক JPG, JPEG, PNG বা WebP ছবিকে একক PDF ফাইলে রূপান্তর করুন। পৃষ্ঠার ক্রম সাজান এবং পেজ সাইজ, দিক, মার্জিন ও ব্যাকগ্রাউন্ড রঙ বেছে নিন।',
      trustSignals: [
        'সম্পূর্ণ ক্লায়েন্ট-সাইড PDF তৈরি',
        'প্রতি ব্যাচে সর্বোচ্চ ৫০টি ছবি',
        'A4, Letter, Legal ও Fit to Image',
        'কোনো আপলোড বা ওয়াটারমার্ক নেই',
      ],
    },
    wizard: {
      workspaceAria: 'ইমেজ থেকে PDF রূপান্তরকারী ওয়ার্কস্পেস',
      steps: [
        {
          number: '01',
          title: 'ছবি যোগ করুন',
          detail: 'JPG, JPEG, PNG বা WebP দিন (সর্বোচ্চ ৫০টি)',
        },
        {
          number: '02',
          title: 'ক্রম ও লেআউট সাজান',
          detail: 'পাতা সাজান, A4/Letter, মার্জিন ও ফিট ঠিক করুন',
        },
        {
          number: '03',
          title: 'PDF তৈরি ও সেভ করুন',
          detail: 'লোকালি PDF বানিয়ে সাথে সাথে ডাউনলোড করুন',
        },
      ],
    },
    tool: {
      dropzoneHint:
        'JPG, JPEG, PNG বা WebP · সর্বোচ্চ ৫০টি ছবি (প্রতিটি ২০ MB, মোট ২০০ MB) · সম্পূর্ণ ব্রাউজারেই প্রসেস',
      queueHeadingTemplate: 'পৃষ্ঠার ক্রম ({count} / {max}টি ছবি)',
      queueSublineTemplate:
        'মোট ইনপুট সাইজ: {size} · কার্ড টেনে বা উপরে/নিচে বোতামে পৃষ্ঠার ক্রম ঠিক করুন',
      addMoreImages: 'আরও ছবি যোগ করুন',
      addMoreAria: 'PDF-এ আরও ছবি যোগ করুন',
      clearAll: 'সব মুছুন',
      queueListAria: 'PDF রূপান্তরের জন্য যোগ করা ছবিগুলো',
      pageBadgeTemplate: 'পৃষ্ঠা {page}',
      duplicateBadge: 'অনুলিপি',
      dragTitle: 'ক্রম বদলাতে টেনে আনুন',
      dragLabel: ':: টানুন',
      thumbnailAltTemplate: '{name}-এর থাম্বনেইল প্রিভিউ',
      moveUpAriaTemplate: '{name}-কে আগে নিন',
      moveDownAriaTemplate: '{name}-কে পরে নিন',
      removeAriaTemplate: '{name} সরান',
      upButton: 'উপরে',
      downButton: 'নিচে',
      removeButton: 'সরান',
      settingsHeading: 'PDF পৃষ্ঠা ও লেআউট সেটিংস',
      pageSizeLabel: 'পৃষ্ঠার মাপ',
      pageSizes: {
        a4: 'A4',
        letter: 'Letter',
        legal: 'Legal',
        'fit-to-image': 'ছবির মাপ অনুযায়ী',
      },
      orientationLabel: 'পৃষ্ঠার দিক (Orientation)',
      orientations: {
        auto: 'স্বয়ংক্রিয়',
        portrait: 'লম্বালম্বি (Portrait)',
        landscape: 'আড়াআড়ি (Landscape)',
      },
      orientationHint: 'স্বয়ংক্রিয় মোডে প্রতিটি ছবির অনুপাত অনুযায়ী লম্বা বা আড়াআড়ি পৃষ্ঠা তৈরি হয়।',
      marginLabel: 'পৃষ্ঠার মার্জিন',
      margins: {
        none: 'মার্জিন ছাড়া',
        small: 'ছোট',
        medium: 'মাঝারি',
        large: 'বড়',
      },
      fitModeLabel: 'ছবি বসানোর ধরন',
      fitModes: {
        fit: 'পৃষ্ঠায় ফিট (Fit)',
        fill: 'পৃষ্ঠা পূরণ (Fill)',
      },
      fitHintFit: 'Fit মোডে কোনো অংশ না কেটে পুরো ছবিটি মার্জিনের ভেতর সুন্দরভাবে বসে।',
      fitHintFill:
        'Fill মোডে প্রিন্ট অংশ পুরোপুরি ঢাকতে ছবি বড় হয় এবং বাড়তি কিনারা মাঝখান থেকে ক্রপ হতে পারে।',
      backgroundLabel: 'পৃষ্ঠা ও স্বচ্ছ অংশের ব্যাকগ্রাউন্ড',
      bgModes: {
        white: 'সাদা',
        'light-gray': 'হালকা ধূসর',
        black: 'কালো',
        custom: 'পছন্দমতো',
      },
      customBgAria: 'PDF-এর জন্য পছন্দমতো ব্যাকগ্রাউন্ড রঙ বাছাই করুন',
      backgroundHintTemplate: 'স্বচ্ছ PNG ও WebP অংশগুলো PDF-এ {hex} রঙের ব্যাকগ্রাউন্ডে বসানো হবে।',
      outputFilenameLabel: 'আউটপুট PDF ফাইলের নাম',
      buildingButton: 'PDF তৈরি হচ্ছে...',
      convertButtonSingle: '{count}টি ছবি PDF করুন',
      convertButtonPlural: '{count}টি ছবি PDF করুন',
      resetButton: 'রিসেট',
      validatingMessage: 'ছবির ফরম্যাট ও মাপ লোকালি যাচাই করা হচ্ছে...',
      errorTitle: 'ইমেজ থেকে PDF বার্তা',
      noImagesError: 'অনুগ্রহ করে প্রথমে অন্তত একটি JPG, PNG বা WebP ছবি যোগ করুন।',
      acceptFailedTemplate: '"{name}" ফাইলটি গ্রহণ করা যায়নি।',
      extraRejectedTemplate: ' (আরও {count}টি ফাইল বাতিল হয়েছে।)',
      addedSingleTemplate: 'PDF তালিকায় {count}টি ছবি যোগ করা হয়েছে।',
      addedPluralTemplate: 'PDF তালিকায় {count}টি ছবি যোগ করা হয়েছে।',
      addedDuplicateTemplate: '{count}টি ছবি যোগ হয়েছে ({duplicates}টি অনুপস্থিত অনুলিপি চিহ্নিত)।',
      rejectedStatusTemplate: '{count}টি ফাইল গ্রহণ করা যায়নি।',
      movedStatusTemplate: '{name}-কে পৃষ্ঠা {page}-এ সরানো হয়েছে।',
      removedStatusTemplate: 'তালিকা থেকে {name} সরানো হয়েছে।',
      resetStatus: 'ওয়ার্কস্পেস প্রাথমিক অবস্থায় রিসেট করা হয়েছে।',
      cancellingStatus: 'PDF তৈরি বাতিল করা হচ্ছে...',
      progressCancellable: 'আপনার ব্রাউজার মেমোরিতে লোকালি প্রসেস হচ্ছে।',
      progressAtomic: 'চূড়ান্ত PDF কাঠামো লেখা হচ্ছে (এই ধাপে থামানো যাবে না)।',
      progressInProgress: 'চলমান',
      cancelButton: 'বাতিল করুন',
      stageMessages: {
        preparing: 'PDF-এর জন্য ছবি প্রস্তুত করা হচ্ছে...',
        validating: '{total}টির মধ্যে {current} নম্বর ছবি যাচাই হচ্ছে...',
        'processing-image': '{total}টির মধ্যে {current} নম্বর ছবি প্রসেস হচ্ছে...',
        embedding: '{total}টির মধ্যে {current} নম্বর ছবি PDF-এ যুক্ত হচ্ছে...',
        generating: 'PDF ডকুমেন্ট একত্রিত করা হচ্ছে...',
        finalizing: 'PDF ফাইল চূড়ান্ত করা হচ্ছে...',
        ready: 'PDF প্রস্তুত।',
      },
      errorMessages: {
        'no-images': 'PDF বানানোর আগে অন্তত একটি ছবি যোগ করুন।',
        'unsupported-file': 'শুধুমাত্র JPG, JPEG, PNG এবং WebP ছবি সমর্থিত।',
        'invalid-image': 'নির্বাচিত ফাইলটি বৈধ ছবি নয়।',
        'corrupted-image': 'নির্বাচিত ছবিগুলোর একটি ক্ষতিগ্রস্ত বা পড়া যাচ্ছে না।',
        'decode-failed': 'ব্রাউজারে এই ছবিটি ডিকোড করা যায়নি।',
        'file-too-large': 'ছবিটি প্রতি ফাইলের ২০ MB সীমা অতিক্রম করেছে।',
        'dimensions-too-large': 'ছবির মাপ ৮১৯২×৮১৯২ পিক্সেল / ২৫ মেগাপিক্সেল সীমার চেয়ে বড়।',
        'batch-too-large': 'এক ব্যাচে সর্বোচ্চ ৫০টি ছবি বা ২০০ MB-এর মোট সীমা অতিক্রান্ত হয়েছে।',
        'memory-limit': 'এই ছবি প্রসেস করার জন্য ব্রাউজারে পর্যাপ্ত মেমোরি নেই।',
        'canvas-failed': 'এই ছবির জন্য ব্রাউজার Canvas প্রস্তুতি ব্যর্থ হয়েছে।',
        'embedding-failed': 'PDF পৃষ্ঠায় ছবিটি যুক্ত করা যায়নি।',
        'pdf-generation-failed': 'বাছাই করা ছবিগুলো থেকে PDF তৈরি করা যায়নি।',
        cancelled: 'PDF তৈরি বাতিল করা হয়েছে। আপনার যোগ করা ছবিগুলো এখনো তালিকায় প্রস্তুত আছে।',
        'unexpected-error': 'PDF তৈরির সময় একটি অপ্রত্যাশিত ত্রুটি ঘটেছে।',
      },
      cancelledMessage: 'PDF তৈরি বাতিল করা হয়েছে। আপনার যোগ করা ছবিগুলো এখনো তালিকায় প্রস্তুত আছে।',
      readyStatusTemplate: 'PDF প্রস্তুত: {name}, {pages} পৃষ্ঠা, {size}।',
      createdToastTemplate: '{name} তৈরি হয়েছে ({pages} পৃষ্ঠা)।',
      downloadingToastTemplate: '{name} ডাউনলোড হচ্ছে',
      pageSingle: '{count} পৃষ্ঠা',
      pagePlural: '{count} পৃষ্ঠা',
      resultStatsTemplate:
        '{pageLabel} · PDF সাইজ: {outputSize} (মূল: {inputSize}) · সময়: {ms} মি.সে.',
      downloadPdfButton: 'PDF ডাউনলোড করুন',
      showPreviewButton: 'PDF প্রিভিউ দেখুন',
      hidePreviewButton: 'প্রিভিউ লুকান',
      convertNewBatchButton: 'নতুন ব্যাচ তৈরি করুন',
      pageSummaryHeading: 'তৈরি হওয়া পৃষ্ঠার সারসংক্ষেপ',
      orientationNames: {
        portrait: 'লম্বালম্বি',
        landscape: 'আড়াআড়ি',
      },
      visualPreviewHeadingTemplate: 'পৃষ্ঠার ভিজ্যুয়াল প্রিভিউ ({pageLabel})',
      visualPageLabelTemplate: 'পৃষ্ঠা {page} · {dims} pt',
      pagePreviewAltTemplate: 'পৃষ্ঠা {page} প্রিভিউ: {name}',
      iframeTitleTemplate: '{name}-এর PDF প্রিভিউ',
      iframeFallbackNote:
        'আপনার ব্রাউজারে ইনলাইন PDF প্রিভিউ না দেখালে উপরের PDF ডাউনলোড করুন বোতামে ক্লিক করে ফাইলটি খুলুন।',
      nextWorkflowLinks: [
        { label: 'PDF কমপ্রেসর', path: '/pdf-compressor/', hint: 'PDF সাইজ কমান' },
        { label: 'PDF মার্জ করুন', path: '/merge-pdf/', hint: 'অন্য PDF-এর সাথে যুক্ত করুন' },
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/', hint: 'ছবির সাইজ আগেই কমান' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'ইমেজ থেকে PDF রূপান্তর কী?',
          paragraphs: [
            'ইমেজ থেকে PDF রূপান্তর স্ক্যান করা রসিদ, ক্যামেরা ছবি, পণ্যের ছবি বা স্ক্রিনশটের মতো রাস্টার ছবিগুলোকে একটি স্ট্যান্ডার্ড PDF ফাইলে সাজিয়ে দেয়, যেখানে প্রতিটি ছবি একটি করে পৃষ্ঠায় বসে। আলাদা ছবির ফোল্ডারের তুলনায় PDF Windows, macOS, Linux, iOS ও Android জুড়ে পৃষ্ঠার সঠিক ক্রম ও প্রিন্টের মাপ অক্ষুণ্ণ রাখে।',
            'AHADEX ইমেজ থেকে PDF টুলটি নেটিভ ইমেজ API ও pdf-lib ব্যবহার করে ডিকোডিং, পৃষ্ঠার মাপ গণনা এবং PDF তৈরির পুরো প্রক্রিয়া আপনার ব্রাউজারের ভেতরেই করে। আপনার ব্যক্তিগত নথি, আইডি স্ক্যান ও ইনভয়েস সম্পূর্ণ আপনার ডিভাইসেই থাকে।',
          ],
        },
        {
          heading: 'একাধিক ছবি সঠিক ক্রমে সাজিয়ে একটি PDF বানানোর পদ্ধতি',
          paragraphs: [
            'আবেদনপত্র, খরচের রসিদ বা অ্যাসাইনমেন্টের ছবি জমা দেওয়ার সময় নির্দিষ্ট ক্রম বজায় রাখা জরুরি। আপনি এক ব্যাচে সর্বোচ্চ ৫০টি ছবি দিতে পারবেন এবং এক্সপোর্টের আগে যেকোনো সময় আরও ছবি যোগ করতে পারবেন।',
            'ছবি যোগ করার পর প্রতিটি ছবি থাম্বনেইল প্রিভিউ, মূল পিক্সেল মাপ, ফাইল সাইজ ও পৃষ্ঠা নম্বরসহ তালিকায় দেখা যায়। কার্ড ড্র্যাগ করে অথবা উপরে/নিচে বোতামের মাধ্যমে ক্রম বদলাতে পারবেন, এবং চূড়ান্ত PDF ঠিক সেই ক্রমেই তৈরি হবে।',
          ],
        },
        {
          heading: 'পৃষ্ঠার মাপ, দিক এবং মার্জিন নির্বাচন',
          paragraphs: [
            'সঠিক পৃষ্ঠার মাপ বেছে নিলে ডকুমেন্ট প্রিন্ট ও স্ক্রিনে সুন্দরভাবে প্রদর্শিত হয়। আপনি প্রচলিত কাগজের মাপ—A4, US Letter বা Legal—অথবা প্রতিটি ছবির মাপ অনুযায়ী পৃষ্ঠা বানাতে Fit to Image নির্বাচন করতে পারেন।',
            'দিক (Orientation) লম্বালম্বি বা আড়াআড়ি নির্ধারণ করতে পারেন অথবা স্বয়ংক্রিয় মোড রাখতে পারেন, যেখানে প্রশস্ত ছবি আড়াআড়ি পাতায় ও লম্বা মোবাইল ছবি লম্বালম্বি পাতায় বসবে। চারটি মার্জিন বিকল্প দিয়ে পাতার চারপাশের সাদা জায়গাও নিয়ন্ত্রণ করা যায়।',
          ],
          list: [
            'A4 (210 × 297 মিমি): ফর্ম, রিপোর্ট ও সিভির জন্য আন্তর্জাতিক মানদণ্ড।',
            'Letter (8.5 × 11 ইঞ্চি): উত্তর আমেরিকায় দাপ্তরিক ও অ্যাকাডেমিক কাজে বহুল ব্যবহৃত।',
            'Legal (8.5 × 14 ইঞ্চি): চুক্তি ও দীর্ঘ স্ক্যানের জন্য তুলনামূলক লম্বা মাপ।',
            'ছবির মাপ অনুযায়ী (Fit to Image): অযথা সাদা অংশ ছাড়া প্রতিটি ছবির নিজস্ব মাপে পৃষ্ঠা তৈরি করে।',
          ],
        },
        {
          heading: 'পৃষ্ঠায় ফিট (Fit) বনাম পৃষ্ঠা পূরণ (Fill) স্কেলিং',
          paragraphs: [
            'যখন ছবির অনুপাত কাগজের মাপের থেকে ভিন্ন হয়—যেমন A4 কাগজে ১৬:৯ স্ক্রিনশট বসানো—তখন দুটি মোড ছবিটির অবস্থান নির্ধারণ করে। Fit মোডে ছবির কোনো অংশ না কেটেই মার্জিনের ভেতর মাঝখানে বসানো হয়।',
            'Fill মোডে প্রিন্টযোগ্য এলাকা সম্পূর্ণ ঢাকতে ছবিটি সমানুপাতিকভাবে বড় হয় এবং বেরিয়ে থাকা কিনারা মাঝখান থেকে ছেঁটে নেওয়া হয়। পূর্ণ-পৃষ্ঠার অ্যালবাম বা কভার পেজের জন্য Fill মোড উপযোগী।',
          ],
        },
        {
          heading: 'PNG স্বচ্ছতা ও পৃষ্ঠার ব্যাকগ্রাউন্ড রঙ',
          paragraphs: [
            'স্বচ্ছ ব্যাকগ্রাউন্ডের PNG বা WebP ছবি PDF-এ স্পষ্ট দেখাতে একটি কঠিন ব্যাকগ্রাউন্ড রঙের উপর স্থাপন করা ভালো। ডিফল্টভাবে AHADEX স্বচ্ছ অংশগুলো সাদা (#FFFFFF) ব্যাকগ্রাউন্ডে কম্পোজিট করে, যাতে লোগো ও ডায়াগ্রাম প্রতিটি রিডারে পরিষ্কার দেখায়।',
            'চাইলে আপনি ব্যাকগ্রাউন্ড রঙ হিসেবে হালকা ধূসর, কালো বা যেকোনো কাস্টম হেক্স রঙ বেছে নিতে পারবেন।',
          ],
        },
        {
          heading: 'EXIF দিক, ছবির মান ও ব্রাউজার মেমোরি সীমা',
          paragraphs: [
            'স্মার্টফোন অনেক সময় খাড়া ছবিকেও ফাইলের ভেতর আড়াআড়ি সংরক্ষণ করে EXIF ওরিয়েন্টেশন ট্যাগ দিয়ে ঘুরিয়ে দেখায়। আমাদের কনভার্টার EXIF তথ্য পড়ে সোজা দিক অনুযায়ী ছবিটি PDF-এ বসায়।',
            'সঠিক দিকে থাকা সাধারণ JPEG ছবি Fit মোডে পুনরায় এনকোড না করেই সরাসরি এমবেড হয় বলে মূল মান অক্ষুণ্ণ থাকে। মোবাইল ডিভাইসে মেমোরি সুরক্ষিত রাখতে প্রতি ছবি সর্বোচ্চ ২০ MB, মাপ ৮১৯২×৮১৯২ পিক্সেল (২৫ MP) এবং এক ব্যাচে সর্বোচ্চ ৫০টি ছবি (মোট ২০০ MB) সীমা নির্ধারিত রয়েছে।',
          ],
        },
        {
          heading: 'সাধারণ রূপান্তর সমস্যার সমাধান',
          paragraphs: [
            'PDF বানানোর সময় বেশিরভাগ অপ্রত্যাশিত ফল আসে মোবাইলের EXIF রোটেশন, স্বচ্ছ PNG ব্যাকগ্রাউন্ড অথবা মেমোরি সীমার চেয়ে বড় ছবি বাছাই করার কারণে।',
            'নিচের বিষয়গুলো পরীক্ষা করলে পুনরায় PDF বানানোর আগেই সাধারণ সমস্যা দূর করা যায়।',
          ],
          list: [
            'ছবি প্রিভিউ বা PDF-এ কাত হয়ে থাকলে: ওরিয়েন্টেশন স্বয়ংক্রিয় (Auto) রাখুন বা সঠিক EXIF রোটেশনসহ ছবি আপলোড করুন।',
            'স্বচ্ছ লোগো সাদা বা কালো দেখালে: পেজ ও স্বচ্ছ অংশের ব্যাকগ্রাউন্ড সেটিংস থেকে সাদা বদলে হালকা ধূসর, কালো বা কাস্টম হেক্স রঙ বেছে নিন।',
            'তালিকায় ছবি গ্রহণ না করলে: ছবিটি আসল JPG, PNG বা WebP এবং ২০ MB ও ৮১৯২×৮১৯২ পিক্সেলের (২৫ MP) ভেতর আছে কি না দেখুন এবং একসাথে ৫০টির কম ছবি দিন।',
            'ব্রাউজারে ইনলাইন PDF প্রিভিউ না খুললে: সরাসরি PDF ডাউনলোড করুন বোতামে ক্লিক করে ডিভাইসের PDF ভিউয়ারে ফাইলটি দেখুন।',
          ],
        },
      ],
      howItWorksHeading: 'যেভাবে ছবি থেকে PDF বানাবেন',
      howItWorks: [
        {
          step: 1,
          title: 'JPG, PNG বা WebP ছবি আপলোড করুন',
          body: 'ফাইল ড্র্যাগ করে ছেড়ে দিন অথবা ডিভাইস থেকে নির্বাচন করুন। প্রতিটি ছবির হেডার ও পিক্সেল মাপ ব্রাউজারেই যাচাই হবে।',
        },
        {
          step: 2,
          title: 'পৃষ্ঠার ক্রম সাজান',
          body: 'থাম্বনেইল টেনে এনে অথবা উপরে/নিচে বোতামে চাপ দিয়ে পাতার সঠিক ক্রম ঠিক করুন বা অপ্রয়োজনীয় ছবি বাদ দিন।',
        },
        {
          step: 3,
          title: 'PDF লেআউট সেটিংস ঠিক করুন',
          body: 'A4, Letter, Legal বা ছবির মাপ বেছে নিন, দিক, মার্জিন, Fit/Fill মোড, ব্যাকগ্রাউন্ড রঙ ও ফাইলের নাম দিন।',
        },
        {
          step: 4,
          title: 'PDF তৈরি, প্রিভিউ ও ডাউনলোড করুন',
          body: 'কনভার্ট বোতামে ক্লিক করে কয়েক সেকেন্ডেই লোকালি PDF তৈরি করুন, প্রিভিউ দেখুন এবং ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'সাধারণ ব্যবহারের ক্ষেত্র',
      useCases: [
        {
          title: 'রসিদ ও খরচের হিসাব',
          body: 'কাগজের রসিদের একাধিক ছবি একসাথে করে অফিস বা হিসাব বিভাগে জমা দেওয়ার উপযোগী A4 বা Letter PDF বানান।',
        },
        {
          title: 'হাতের লেখা নোট ও হোমওয়ার্ক',
          body: 'ক্লাসের বোর্ড বা খাতার ছবিগুলোকে মোবাইল স্ক্যানার অ্যাপ ছাড়াই পরিচ্ছন্ন মাল্টি-পেজ PDF-এ পরিণত করুন।',
        },
        {
          title: 'ডিজাইন মকআপ ও পোর্টফোলিও',
          body: 'স্বচ্ছ PNG বা WebP ইউআই স্ক্রিনগুলোকে কাস্টম ব্যাকগ্রাউন্ড ও মার্জিনসহ প্রেজেন্টেশন ডেকের মতো সাজান।',
        },
        {
          title: 'গোপন আইডি ও ফর্ম সংকলন',
          body: 'পাসপোর্ট, লাইসেন্স বা স্বাক্ষরিত ফর্মের ছবি সার্ভার স্টোরেজ ছাড়াই সম্পূর্ণ ব্রাউজার সেশনের ভেতরেই একটি PDF-এ সংকলন করুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত ছবির ফরম্যাটসমূহ',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        handling: 'PDF এমবেডিং',
        note: 'নোট',
      },
      supportedFormatsTable: [
        {
          name: 'JPEG (.jpg, .jpeg)',
          mime: 'image/jpeg',
          handling: 'সোজা ও অক্ষত থাকলে সরাসরি এমবেড; ঘোরানো থাকলে EXIF অনুযায়ী Canvas-এ সংশোধিত',
          note: 'অপ্রয়োজনীয় পুনঃ-এনকোডিং ছাড়াই মূল ছবির মান বজায় রাখে',
        },
        {
          name: 'PNG (.png)',
          mime: 'image/png',
          handling: 'মান অক্ষুণ্ণ এমবেড; স্বচ্ছ পিক্সেল নির্বাচিত ব্যাকগ্রাউন্ড রঙে কম্পোজিট হয়',
          note: 'স্ক্রিনশট, লেখা স্ক্যান, ডায়াগ্রাম ও স্পষ্ট গ্রাফিক্সের জন্য আদর্শ',
        },
        {
          name: 'WebP (.webp)',
          mime: 'image/webp',
          handling: 'Canvas দিয়ে নেটিভলি ডিকোড করে নির্বাচিত ব্যাকগ্রাউন্ড রঙে বসানো হয়',
          note: 'আধুনিক WebP ছবিকে সর্বজনীনভাবে গ্রহণযোগ্য PDF পৃষ্ঠায় রূপান্তর করে',
        },
      ],
      privacy: {
        heading: 'কঠোর ক্লায়েন্ট-সাইড গোপনীয়তা ও লোকাল প্রসেসিং',
        paragraphs: [
          'ম্যাজিক-বাইট ফাইল যাচাই ও থাম্বনেইল প্রিভিউ থেকে শুরু করে Canvas রেন্ডারিং ও pdf-lib দিয়ে PDF তৈরি পর্যন্ত প্রতিটি ধাপ আপনার ব্রাউজার ট্যাবের মেমোরিতেই চলে। কোনো সার্ভার বা থার্ড-পার্টি API-তে ছবির বাইট আপলোড হয় না।',
          'যেহেতু কোনো ফাইল আপনার ডিভাইস ছাড়ে না, তাই আপনি সাইনআপ বা ওয়াটারমার্ক ছাড়াই গোপনীয় নথি ও পারিবারিক ছবি রূপান্তর করতে পারেন। তালিকা মুছলে বা রিসেট করলে সব অস্থায়ী Object URL মুক্ত হয়ে যায়।',
        ],
      },
      limitations: {
        heading: 'গুরুত্বপূর্ণ সীমাবদ্ধতা ও ব্যবহারিক নোট',
        list: [
          'ব্যাচ ও সাইজ সীমা: ব্রাউজারের স্থিতিশীলতার জন্য প্রতি PDF-এ সর্বোচ্চ ৫০টি ছবি, প্রতিটি ২০ MB এবং মোট ২০০ MB অনুমোদিত।',
          'পিক্সেল সীমা: মোবাইলে ট্যাব ক্র্যাশ রোধে কোনো দিকে ৮১৯২ px বা ২৫ মেগাপিক্সেলের বড় ছবি প্রসেস করা হয় না।',
          'শুধু সমর্থিত ফরম্যাট: কেবল আসল JPG/JPEG, PNG ও WebP ছবি গৃহীত হয়; অ্যানিমেটেড GIF বা SVG গ্রহণ করা হয় না।',
          'স্বচ্ছতা ও বাতিলকরণ: স্বচ্ছ PNG/WebP অংশ নির্বাচিত ব্যাকগ্রাউন্ড রঙে সমতল হয়। প্রতিটি ছবি প্রসেসের মাঝে বাতিল করা যায়, তবে শেষ PDF লেখার ধাপ অবিচ্ছিন্নভাবে সম্পন্ন হয়।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
      faq: [
        {
          question: 'PDF করার সময় আমার ছবিগুলো কি কোনো সার্ভারে আপলোড হয়?',
          answer:
            'না। সব ছবির যাচাই, ডিকোডিং, লেআউট হিসাব এবং PDF তৈরি JavaScript, Canvas ও pdf-lib দিয়ে সম্পূর্ণভাবে আপনার ব্রাউজারেই চলে। কোনো ছবি আপনার ডিভাইস ছাড়ে না।',
        },
        {
          question: 'কোন কোন ছবির ফরম্যাট PDF-এ রূপান্তর করা যায়?',
          answer:
            'আপনি JPG, JPEG, PNG এবং WebP ছবি রূপান্তর করতে পারবেন। কন্টেইনার সিগনেচার ও ব্রাউজার ডিকোডিং দিয়ে প্রতিটি ফাইল যাচাই করা হয় যাতে নষ্ট ফাইল বাদ পড়ে।',
        },
        {
          question: 'চূড়ান্ত PDF-এ পৃষ্ঠার ক্রম কীভাবে পরিবর্তন করব?',
          answer:
            'ছবি আপলোডের পর যেকোনো কার্ড ড্র্যাগ করে নতুন স্থানে নিন অথবা প্রতিটি থাম্বনেইলের নিচে থাকা উপরে ও নিচে বোতাম ব্যবহার করুন। PDF ঠিক সেই ক্রমেই তৈরি হবে।',
        },
        {
          question: 'Fit to Page ও Fill Page-এর মধ্যে পার্থক্য কী?',
          answer:
            'Fit to Page ছবির অনুপাত বজায় রেখে পুরো ছবিটি মার্জিনের ভেতর দেখায়। আর Fill Page ছবিটিকে বড় করে এবং বাড়তি অংশ মাঝখান থেকে ছেঁটে পুরো প্রিন্ট অংশ ভরে দেয়।',
        },
        {
          question: 'স্বয়ংক্রিয় (Auto) ওরিয়েন্টেশন কীভাবে কাজ করে?',
          answer:
            'Auto নির্বাচন করলে কনভার্টার প্রতিটি ছবির প্রস্থ ও উচ্চতা আলাদাভাবে দেখে—প্রশস্ত ছবির জন্য আড়াআড়ি (Landscape) এবং লম্বা ছবির জন্য লম্বালম্বি (Portrait) পৃষ্ঠা তৈরি করে।',
        },
        {
          question: 'PDF-এ স্বচ্ছ PNG বা WebP ব্যাকগ্রাউন্ড কীভাবে দেখানো হয়?',
          answer:
            'স্বচ্ছ অংশগুলো সেটিংস প্যানেলে আপনার বাছাই করা ব্যাকগ্রাউন্ড রঙের (ডিফল্ট সাদা, অথবা হালকা ধূসর, কালো বা কাস্টম) উপর বসানো হয় যাতে সব PDF রিডারে সঠিকভাবে দেখায়।',
        },
        {
          question: 'একবারে কি অনেকগুলো ছবি একসাথে রূপান্তর করা যায়?',
          answer:
            'হ্যাঁ। একসাথে সর্বোচ্চ ৫০টি ছবি (প্রতিটি ২০ MB, মোট ২০০ MB) একটি PDF-এ যুক্ত করতে পারবেন। মেমোরি স্থিতিশীল রাখতে ছবিগুলো ধারাবাহিকভাবে একে একে প্রসেস হয়।',
        },
        {
          question: 'এই টুলটিতে কি কোনো ওয়াটারমার্ক বা দৈনিক সীমা আছে?',
          answer:
            'না। AHADEX ইমেজ থেকে PDF রূপান্তরকারী কোনো অ্যাকাউন্ট, ওয়াটারমার্ক বা দৈনিক সীমা ছাড়াই সম্পূর্ণ বিনামূল্যে ব্যবহারযোগ্য।',
        },
      ],
      relatedWorkflowsHeading: 'সম্পর্কিত AHADEX টুলসমূহ',
      internalLinks: [
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'ব্যাকগ্রাউন্ড রিমুভার', path: '/remove-background/' },
        { label: 'PDF মার্জ করুন', path: '/merge-pdf/' },
        { label: 'PDF স্প্লিট করুন', path: '/split-pdf/' },
        { label: 'PDF কমপ্রেসর', path: '/pdf-compressor/' },
      ],
      referencesHeading: 'প্রযুক্তিগত তথ্যসূত্র',
      references: [
        {
          label: 'pdf-lib — জাভাস্ক্রিপ্টে PDF তৈরি ও সম্পাদনা',
          url: 'https://pdf-lib.js.org/',
          note: 'ক্লায়েন্ট-সাইড PDF নির্মাণ ও ছবি এমবেডিংয়ের ওপেন-সোর্স MIT লাইব্রেরি।',
        },
        {
          label: 'MDN: createImageBitmap() ও EXIF ওরিয়েন্টেশন',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/createImageBitmap',
          note: 'ক্যামেরা ওরিয়েন্টেশন মেনে JPG, PNG ও WebP ডিকোড করার ব্রাউজার API।',
        },
        {
          label: 'ISO 32000-1 / PDF 1.7 স্ট্যান্ডার্ড রেফারেন্স',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'স্ট্যান্ডার্ড PDF পয়েন্ট জ্যামিতি (৭২ pt/ইঞ্চি) ও পৃষ্ঠার মাপের মানদণ্ড।',
        },
      ],
    },
    schema: {
      name: 'ইমেজ থেকে PDF রূপান্তরকারী',
      description:
        'pdf-lib ও Canvas ডিকোডিং চালিত ফ্রি ব্রাউজার-ভিত্তিক টুল। সর্বোচ্চ ৫০টি JPG, PNG ও WebP ছবি লোকালি একটি কাস্টম-সাইজ PDF-এ রূপান্তর করুন।',
      browserRequirements:
        'HTML5 Canvas, Blob এবং JavaScript সমর্থন করে এমন একটি আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'লোকালি একাধিক JPG, JPEG, PNG ও WebP ছবিকে একটি PDF-এ রূপান্তর',
        'ড্র্যাগ-অ্যান্ড-ড্রপ ও কীবোর্ড-সুলভ পৃষ্ঠা পুনর্বিন্যাস',
        'পৃষ্ঠার মাপ: A4, US Letter, Legal ও ছবির মাপ অনুযায়ী',
        'লম্বালম্বি, আড়াআড়ি এবং প্রতি ছবির জন্য স্বয়ংক্রিয় দিক',
        'সমন্বয়যোগ্য মার্জিন, Fit/Fill স্কেলিং, ব্যাকগ্রাউন্ড রঙ ও কাস্টম ফাইলের নাম',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'ইমেজ থেকে PDF রূপান্তরকারী',
    },
  },
  ar: {
    hero: {
      eyebrow: ['منشئ PDF بالمتصفح', 'JPG وPNG وWebP', 'بدون رفع للخادم'],
      h1: 'تحويل الصور إلى PDF مجاناً',
      tagline: 'حوّل صور JPG وPNG وWebP إلى ملف PDF متعدد الصفحات ومنظّم محلياً داخل متصفحك.',
      directAnswer:
        'اجمع صورة أو أكثر بصيغ JPG أو JPEG أو PNG أو WebP في ملف PDF واحد جاهز للتنزيل مباشرة داخل متصفحك. رتّب الصفحات وحدد المقاس والاتجاه والهوامش ووضع الملاءمة ولون الخلفية دون رفع صورك إلى أي خادم.',
      trustSignals: [
        'إنشاء PDF محلياً بالكامل',
        'حتى 50 صورة في الدفعة',
        'A4 وLetter وLegal ومطابقة الصورة',
        'بدون رفع ملفات أو علامات مائية',
      ],
    },
    wizard: {
      workspaceAria: 'مساحة عمل تحويل الصور إلى PDF',
      steps: [
        {
          number: '01',
          title: 'ارفع الصور',
          detail: 'أفلت صور JPG أو JPEG أو PNG أو WebP (حتى 50 ملفاً)',
        },
        {
          number: '02',
          title: 'رتّب واضبط الإعدادات',
          detail: 'رتّب الصفحات واختر A4/Letter والهوامش والملاءمة',
        },
        {
          number: '03',
          title: 'أنشئ واحفظ الملف',
          detail: 'أنشئ ملف PDF صالحاً محلياً وحمّله فوراً',
        },
      ],
    },
    tool: {
      dropzoneHint:
        'JPG أو JPEG أو PNG أو WebP · حتى 50 صورة (20 ميجابايت لكل صورة، 200 ميجابايت إجمالاً) · معالجة محلية بالمتصفح',
      queueHeadingTemplate: 'ترتيب الصفحات ({count} من {max} صورة)',
      queueSublineTemplate:
        'الحجم الإجمالي للمدخلات: {size} · اسحب البطاقات أو استخدم أزرار لأعلى/لأسفل لترتيب صفحات PDF',
      addMoreImages: 'إضافة المزيد من الصور',
      addMoreAria: 'إضافة مزيد من الصور إلى PDF',
      clearAll: 'مسح الكل',
      queueListAria: 'الصور المرفوعة للتحويل إلى PDF',
      pageBadgeTemplate: 'صفحة {page}',
      duplicateBadge: 'مكررة',
      dragTitle: 'اسحب البطاقة لإعادة الترتيب',
      dragLabel: ':: سحب',
      thumbnailAltTemplate: 'معاينة مصغرة لـ {name}',
      moveUpAriaTemplate: 'تقديم {name} للأعلى',
      moveDownAriaTemplate: 'تأخير {name} للأسفل',
      removeAriaTemplate: 'إزالة {name}',
      upButton: 'لأعلى',
      downButton: 'لأسفل',
      removeButton: 'إزالة',
      settingsHeading: 'إعدادات صفحة PDF والتخطيط',
      pageSizeLabel: 'حجم الصفحة',
      pageSizes: {
        a4: 'A4',
        letter: 'Letter',
        legal: 'Legal',
        'fit-to-image': 'بحجم الصورة',
      },
      orientationLabel: 'اتجاه الصفحة',
      orientations: {
        auto: 'تلقائي',
        portrait: 'طولي (Portrait)',
        landscape: 'عرضي (Landscape)',
      },
      orientationHint: 'يضبط الوضع التلقائي الاتجاه الطولي أو العرضي وفق أبعاد كل صورة.',
      marginLabel: 'هوامش الصفحة',
      margins: {
        none: 'بدون هوامش',
        small: 'صغيرة',
        medium: 'متوسطة',
        large: 'كبيرة',
      },
      fitModeLabel: 'وضع احتواء الصورة',
      fitModes: {
        fit: 'ملاءمة الصفحة (Fit)',
        fill: 'ملء الصفحة (Fill)',
      },
      fitHintFit: 'يحافظ وضع الملاءمة على كامل الصورة بنسبة 100% دون أي قص.',
      fitHintFill:
        'يوسّع وضع الملء الصورة لتغطية منطقة الطباعة كاملة وقد يقص الحواف الزائدة من المنتصف.',
      backgroundLabel: 'خلفية الصفحة والمناطق الشفافة',
      bgModes: {
        white: 'أبيض',
        'light-gray': 'رمادي فاتح',
        black: 'أسود',
        custom: 'مخصص',
      },
      customBgAria: 'اختر لون خلفية مخصصاً لملف PDF',
      backgroundHintTemplate: 'تُدمج المناطق الشفافة في PNG وWebP فوق اللون {hex} داخل ملف PDF.',
      outputFilenameLabel: 'اسم ملف PDF الناتج',
      buildingButton: 'جارٍ إنشاء PDF...',
      convertButtonSingle: 'تحويل صورة ({count}) إلى PDF',
      convertButtonPlural: 'تحويل {count} صور إلى PDF',
      resetButton: 'إعادة ضبط',
      validatingMessage: 'جارٍ التحقق من تواقيع الصور وفك الأبعاد محلياً...',
      errorTitle: 'تنبيه تحويل الصور إلى PDF',
      noImagesError: 'يرجى إضافة صورة JPG أو PNG أو WebP واحدة على الأقل أولاً.',
      acceptFailedTemplate: 'تعذّر قبول "{name}".',
      extraRejectedTemplate: ' (تم رفض {count} ملفات إضافية.)',
      addedSingleTemplate: 'تمت إضافة صورة واحدة ({count}) إلى قائمة PDF.',
      addedPluralTemplate: 'تمت إضافة {count} صور إلى قائمة PDF.',
      addedDuplicateTemplate: 'تمت إضافة {count} صورة (مع تمييز {duplicates} مكررة).',
      rejectedStatusTemplate: 'تم رفض {count} ملفات.',
      movedStatusTemplate: 'تم نقل {name} إلى الصفحة {page}.',
      removedStatusTemplate: 'تمت إزالة {name} من القائمة.',
      resetStatus: 'تمت إعادة ضبط مساحة العمل إلى حالتها الأولية.',
      cancellingStatus: 'جارٍ إلغاء إنشاء PDF...',
      progressCancellable: 'تتم المعالجة محلياً في ذاكرة المتصفح.',
      progressAtomic: 'جارٍ كتابة بنية PDF النهائية (لا يمكن الإلغاء أثناء الكتابة).',
      progressInProgress: 'قيد التنفيذ',
      cancelButton: 'إلغاء',
      stageMessages: {
        preparing: 'جارٍ تجهيز الصور لملف PDF...',
        validating: 'جارٍ التحقق من الصورة {current} من {total}...',
        'processing-image': 'جارٍ معالجة الصورة {current} من {total}...',
        embedding: 'جارٍ تضمين الصورة {current} من {total} داخل PDF...',
        generating: 'جارٍ تجميع مستند PDF...',
        finalizing: 'جارٍ إنهاء ملف PDF...',
        ready: 'ملف PDF جاهز.',
      },
      errorMessages: {
        'no-images': 'يرجى إضافة صورة واحدة على الأقل قبل التحويل إلى PDF.',
        'unsupported-file': 'يتم دعم صور JPG وJPEG وPNG وWebP فقط.',
        'invalid-image': 'الملف المحدد ليس صورة صالحة.',
        'corrupted-image': 'تبدو إحدى الصور المحددة تالفة أو غير قابلة للقراءة.',
        'decode-failed': 'تعذّر فك ترميز الصورة المحددة داخل المتصفح.',
        'file-too-large': 'تتجاوز الصورة حد 20 ميجابايت للملف الواحد.',
        'dimensions-too-large':
          'تتجاوز أبعاد الصورة حد الأمان البالغ 8192×8192 بكسل / 25 ميجابكسل.',
        'batch-too-large': 'تتجاوز الدفعة حد 50 صورة أو 200 ميجابايت إجمالاً.',
        'memory-limit': 'لا توجد ذاكرة متصفح كافية لمعالجة هذه الصورة.',
        'canvas-failed': 'فشل تحضير لوحة Canvas لهذه الصورة.',
        'embedding-failed': 'تعذّر تضمين الصورة داخل صفحة PDF.',
        'pdf-generation-failed': 'تعذّر إنشاء ملف PDF من الصور المحددة.',
        cancelled: 'تم إلغاء إنشاء PDF. ما زالت صورك المرفوعة جاهزة لإعادة المحاولة.',
        'unexpected-error': 'حدث خطأ غير متوقع أثناء إنشاء ملف PDF.',
      },
      cancelledMessage: 'تم إلغاء إنشاء PDF. ما زالت صورك المرفوعة جاهزة لإعادة المحاولة.',
      readyStatusTemplate: 'PDF جاهز: {name}، {pages} صفحات، {size}.',
      createdToastTemplate: 'تم إنشاء {name} ({pages} صفحات).',
      downloadingToastTemplate: 'جارٍ تنزيل {name}',
      pageSingle: 'صفحة واحدة ({count})',
      pagePlural: '{count} صفحات',
      resultStatsTemplate:
        '{pageLabel} · حجم PDF: {outputSize} (من {inputSize}) · خلال {ms} مللي ثانية',
      downloadPdfButton: 'تنزيل PDF',
      showPreviewButton: 'معاينة PDF',
      hidePreviewButton: 'إخفاء المعاينة',
      convertNewBatchButton: 'تحويل دفعة جديدة',
      pageSummaryHeading: 'ملخص الصفحات المُنشأة',
      orientationNames: {
        portrait: 'طولي',
        landscape: 'عرضي',
      },
      visualPreviewHeadingTemplate: 'معاينة مرئية لصفحات PDF ({pageLabel})',
      visualPageLabelTemplate: 'صفحة {page} · {dims} نقطة',
      pagePreviewAltTemplate: 'معاينة الصفحة {page}: {name}',
      iframeTitleTemplate: 'معاينة PDF للملف {name}',
      iframeFallbackNote:
        'إذا حظر متصفحك عرض ملفات PDF المضمنة، استخدم زر تنزيل PDF أعلاه لفتح الملف مباشرة.',
      nextWorkflowLinks: [
        { label: 'ضغط ملفات PDF', path: '/pdf-compressor/', hint: 'تقليل حجم ملف PDF' },
        { label: 'دمج ملفات PDF', path: '/merge-pdf/', hint: 'دمجه مع ملفات أخرى' },
        { label: 'ضغط الصور', path: '/image-compressor/', hint: 'تصغير الصور مسبقاً' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'ما هو تحويل الصور إلى PDF؟',
          paragraphs: [
            'يجمع تحويل الصور إلى PDF ملفاً أو أكثر من الرسوميات النقطية—مثل الإيصالات الممسوحة أو صور الكاميرا أو لقطات الشاشة—في ملف PDF قياسي موحد تشغل فيه كل صورة صفحتها الخاصة. وبخلاف مجلدات الصور المتفرقة، يحافظ ملف PDF على تسلسل الصفحات وتناسق الأوراق وسهولة الطباعة عبر Windows وmacOS وLinux وiOS وAndroid.',
            'ينجز محول AHADEX للصور إلى PDF كامل عمليات فك الترميز وحساب هندسة الصفحة وبناء مستند PDF محلياً داخل متصفحك باستخدام واجهات الصور الأصلية ومكتبة pdf-lib، فتبقى مستنداتك الشخصية وهوياتك وفواتيرك على جهازك طوال الوقت.',
          ],
        },
        {
          heading: 'كيفية ترتيب عدة صور ودمجها في ملف PDF واحد',
          paragraphs: [
            'تتطلب مهام كثيرة—مثل تقديم نماذج الطلبات الممسوحة أو تجميع فواتير المصروفات أو الواجبات الدراسية—وضع الصور بتسلسل محدد. يمكنك إضافة حتى 50 صورة في دفعة واحدة مع إمكانية إضافة المزيد قبل التصدير.',
            'بمجرد الرفع، تظهر كل صورة في قائمة تفاعلية تعرض معاينة مصغرة والأبعاد الطبيعية بالبكسل وحجم الملف ورقم الصفحة. اسحب البطاقات لإعادة الترتيب أو استخدم أزرار لأعلى ولأسفل، ليصدر ملف PDF النهائي بالترتيب نفسه.',
          ],
        },
        {
          heading: 'اختيار حجم الصفحة والاتجاه والهوامش',
          paragraphs: [
            'يضمن اختيار مقاس الصفحة المناسب طباعة واضحة وعرضاً مريحاً على الشاشة. يمكنك اختيار أحجام الطباعة القياسية—A4 أو US Letter أو Legal—أو اختيار "بحجم الصورة" لمطابقة كل صفحة لأبعاد صورتها مباشرة.',
            'يمكنك قفل الاتجاه على طولي أو عرضي لكامل الملف، أو تركه على "تلقائي" كي تحصل الصور الأفقية على صفحات عرضية والصور العمودية على صفحات طولية، مع أربعة خيارات للهوامش.',
          ],
          list: [
            'A4 (210 × 297 مم): المقاس العالمي القياسي للنماذج والتقارير والسير الذاتية.',
            'Letter (8.5 × 11 بوصة): المقاس المكتبي والأكاديمي الشائع في أمريكا الشمالية.',
            'Legal (8.5 × 14 بوصة): مقاس أطول مناسب للعقود والمستندات متعددة الأقسام.',
            'بحجم الصورة (Fit to Image): يضبط كل صفحة حول أبعاد الصورة مباشرة دون حواف إضافية.',
          ],
        },
        {
          heading: 'ملاءمة الصفحة (Fit) مقابل ملء الصفحة (Fill)',
          paragraphs: [
            'عند اختلاف نسبة عرض الصورة إلى ارتفاعها عن الورق المختار—مثل وضع لقطة 16:9 على ورقة A4—يتحكم وضع الملاءمة في كيفية التحجيم. يحفظ وضع "ملاءمة الصفحة" 100% من الصورة داخل الهوامش دون قص أي جزء.',
            'أما وضع "ملء الصفحة" فيوسّع الصورة لتغطية منطقة الطباعة بالكامل مع قص الحواف البارزة بالتساوي من الأطراف، وهو مناسب لألبومات الصور والأغلفة.',
          ],
        },
        {
          heading: 'معالجة شفافية PNG وألوان خلفية الصفحة',
          paragraphs: [
            'تظهر الصور الشفافة من نوع PNG وWebP بأفضل شكل في ملفات PDF عند دمجها فوق خلفية صلبة واضحة. افتراضياً يملأ AHADEX المناطق الشفافة باللون الأبيض (#FFFFFF) أثناء التحضير لضمان وضوح الشعارات والرسوم في مختلف العارضات.',
            'وإذا رغبت في شرائح داكنة أو إطارات ملونة، يمكنك تغيير لون الخلفية إلى رمادي فاتح أو أسود أو أي كود لوني مخصص.',
          ],
        },
        {
          heading: 'اتجاه EXIF وجودة الصور وحدود ذاكرة المتصفح',
          paragraphs: [
            'تخزّن الهواتف الذكية أحياناً الصور العمودية أفقياً في بيانات JPEG الخام وتعتمد على وسم EXIF لتدويرها عند العرض. يفحص المحول ترويسات EXIF ويحترم اتجاه الكاميرا فتظهر صورك معتدلة داخل PDF.',
            'تُضمّن صور JPEG المعتدلة في وضع الملاءمة مباشرة دون إعادة ترميز للحفاظ على الجودة الأصلية. ولضمان استقرار المتصفح، يُحدد الحد الأقصى عند 20 ميجابايت لكل صورة و8192×8192 بكسل (25 ميجابكسل) و50 صورة (200 ميجابايت إجمالاً).',
          ],
        },
        {
          heading: 'حل مشكلات التحويل الشائعة',
          paragraphs: [
            'تنشأ معظم مفاجآت تخطيط PDF من وسوم اتجاه الكاميرا EXIF في الهواتف، أو خلفية صور PNG الشفافة، أو الدفعات التي تتجاوز حد الذاكرة المتاحة.',
            'يساعد التحقق من النقاط التالية على حل المشكلات الشائعة بسهولة قبل إعادة إنشاء ملف PDF.',
          ],
          list: [
            'ظهور الصورة مائلة في المعاينة أو النتيجة: أبقِ الاتجاه على الوضع التلقائي (Auto) وتأكد من سلامة بيانات EXIF قبل الرفع.',
            'تحوّل خلفية الشعار الشفاف إلى أبيض أو أسود: غيّر خيار لون خلفية الصفحة والشفافية إلى رمادي فاتح أو أسود أو لون مخصص.',
            'رفض الصورة قبل بدء القائمة: تأكد أن الملف بصيغة JPG أو PNG أو WebP حقيقية وأقل من 20 ميجابايت وضمن 8192×8192 بكسل وبحد أقصى 50 صورة.',
            'عدم ظهور معاينة PDF المضمنة داخل المتصفح: اضغط على زر تنزيل PDF مباشرة لفتح الملف عبر عارض PDF في جهازك.',
          ],
        },
      ],
      howItWorksHeading: 'كيفية تحويل الصور إلى PDF',
      howItWorks: [
        {
          step: 1,
          title: 'أضف صور JPG أو PNG أو WebP',
          body: 'اسحب الملفات وأفلتها أو اخترها من جهازك، وسيتم التحقق من كل صورة وأبعادها محلياً داخل المتصفح.',
        },
        {
          step: 2,
          title: 'رتّب تسلسل الصفحات',
          body: 'اسحب البطاقات أو استخدم أزرار لأعلى ولأسفل لضبط ترتيب الصفحات الدقيق وإضافة أو حذف الصور.',
        },
        {
          step: 3,
          title: 'اضبط إعدادات التخطيط',
          body: 'اختر A4 أو Letter أو Legal أو بحجم الصورة، وحدد الاتجاه والهوامش ووضع Fit أو Fill ولون الخلفية واسم الملف.',
        },
        {
          step: 4,
          title: 'أنشئ وعاين ونزّل PDF',
          body: 'اضغط على زر التحويل لتجميع ملف PDF محلياً في ثوانٍ، ثم عاين الصفحات ونزّل الملف فوراً.',
        },
      ],
      useCasesHeading: 'حالات استخدام شائعة',
      useCases: [
        {
          title: 'الإيصالات وتقارير المصروفات',
          body: 'اجمع صور الهاتف لإيصالات الورق المتعددة في ملف PDF واحد مرتب بمقاس A4 أو Letter لتقديمه للمحاسبة.',
        },
        {
          title: 'الملاحظات الممسوحة والواجبات',
          body: 'حوّل صور السبورة أو دفاتر الملاحظات إلى ملف PDF نظيف متعدد الصفحات دون تثبيت تطبيقات خارجية.',
        },
        {
          title: 'نماذج التصميم ومعارض الأعمال',
          body: 'اجمع شاشات الواجهة بصيغ PNG أو WebP في عرض عرضي متناسق بألوان خلفية مخصصة وهوامش متوازنة.',
        },
        {
          title: 'حزم الهويات والنماذج الخاصة',
          body: 'نسّق صور الجواز أو الرخص أو النماذج الموقعة في ملف PDF واحد بالكامل داخل جلسة المتصفح دون تخزين على الخادم.',
        },
      ],
      supportedFormatsHeading: 'تنسيقات الصور المدعومة',
      tableHeaders: {
        format: 'التنسيق',
        mime: 'نوع MIME',
        handling: 'التضمين في PDF',
        note: 'ملاحظة',
      },
      supportedFormatsTable: [
        {
          name: 'JPEG (.jpg, .jpeg)',
          mime: 'image/jpeg',
          handling: 'تضمين مباشر عند الاعتدال وعدم القص؛ وتصحيح EXIF عبر Canvas عند التدوير',
          note: 'يحافظ على جودة الصورة الأصلية دون إعادة ترميز غير لازمة',
        },
        {
          name: 'PNG (.png)',
          mime: 'image/png',
          handling: 'تضمين دون فقدان؛ وتُدمج المناطق الشفافة مع لون الخلفية المختار',
          note: 'مثالي للقطات الشاشة والنصوص الممسوحة والمخططات الحادة',
        },
        {
          name: 'WebP (.webp)',
          mime: 'image/webp',
          handling: 'يُفك ترميزه محلياً عبر Canvas ويُدمج مع لون الخلفية المختار',
          note: 'يحوّل رسوميات WebP الحديثة إلى صفحات PDF متوافقة عالمياً',
        },
      ],
      privacy: {
        heading: 'خصوصية صارمة على جهازك ومعالجة محلية',
        paragraphs: [
          'تعمل كل خطوة—من التحقق من بايتات الترويسة ومعاينة المصغرات إلى معالجة Canvas وتجميع PDF عبر pdf-lib—داخل ذاكرة تبويب المتصفح حصرياً دون رفع أي بايتات إلى خوادم خارجية.',
          'نظراً لعدم مغادرة ملفاتك لجهازك، يمكنك تحويل المستندات السرية والصور الخاصة دون تسجيل حساب أو علامات مائية أو قيود يومية، وتتحرر الذاكرة فور إزالة الملفات أو إعادة الضبط.',
        ],
      },
      limitations: {
        heading: 'القيود المهمة والملاحظات العملية',
        list: [
          'حدود الدفعة والحجم: حتى 50 صورة في ملف PDF واحد، بحد 20 ميجابايت للصورة و200 ميجابايت إجمالاً لضمان استقرار المتصفح.',
          'سقف البكسل: تُمنع الصور التي يتجاوز أحد أبعادها 8192 بكسل أو 25 ميجابكسل قبل حجز ذاكرة Canvas.',
          'التنسيقات المدعومة فقط: تُقبل ملفات JPG/JPEG وPNG وWebP الأصلية فقط ولا تُقبل صور GIF المتحركة أو SVG.',
          'الشفافية والإلغاء: تُدمج مناطق PNG/WebP الشفافة فوق لون الخلفية المختار. ويمكن إلغاء التحويل بين صورة وأخرى بينما تكتمل كتابة ملف PDF النهائي كخطوة واحدة.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل تُرفع صوري إلى خادم عند تحويلها إلى PDF؟',
          answer:
            'لا. يتم التحقق من الصور وفك ترميزها وحساب تخطيطها وبناء ملف PDF بالكامل داخل متصفحك باستخدام JavaScript وCanvas وpdf-lib دون مغادرة جهازك.',
        },
        {
          question: 'ما صيغ الصور التي يمكنني تحويلها إلى PDF؟',
          answer:
            'يمكنك تحويل صور JPG وJPEG وPNG وWebP. وتُفحص الملفات عبر الترويسة الثنائية وفك الترميز الفعلي لرفض الملفات التالفة بأمان.',
        },
        {
          question: 'كيف أغيّر ترتيب الصفحات في ملف PDF النهائي؟',
          answer:
            'بعد إضافة الصور، اسحب أي بطاقة إلى موضعها الجديد أو استخدم أزرار لأعلى ولأسفل بجانب كل مصغرة، وسيتبع الملف الناتج هذا التسلسل بدقة.',
        },
        {
          question: 'ما الفرق بين Fit to Page وFill Page؟',
          answer:
            'يحفظ Fit to Page كامل الصورة مرئية داخل الهوامش مع الحفاظ على نسبتها، بينما يكبّر Fill Page الصورة ويقص الحواف الزائدة من المنتصف لملء مساحة الطباعة بالكامل.',
        },
        {
          question: 'كيف يعمل الاتجاه التلقائي (Auto)؟',
          answer:
            'عند اختيار الاتجاه التلقائي، يفحص المحول عرض وارتفاع كل صورة على حدة ليطبق صفحات عرضية على الصور الأفقية وطولية على الصور العمودية داخل نفس الملف.',
        },
        {
          question: 'كيف تُعالج الخلفيات الشفافة لصور PNG أو WebP في PDF؟',
          answer:
            'تُدمج المناطق الشفافة فوق لون الخلفية الذي تختاره من الإعدادات (أبيض افتراضياً، أو رمادي فاتح، أو أسود، أو مخصص) لتجنب المربعات الداكنة في عارضات PDF.',
        },
        {
          question: 'هل يمكنني تحويل دفعة كبيرة من الصور دفعة واحدة؟',
          answer:
            'نعم. يمكنك دمج حتى 50 صورة (20 ميجابايت للصورة، و200 ميجابايت إجمالاً) في ملف PDF واحد، وتُعالج الصور بالتسلسل للحفاظ على ثبات الذاكرة.',
        },
        {
          question: 'هل تضيف الأداة علامات مائية أو تفرض حداً يومياً؟',
          answer:
            'لا. محول AHADEX للصور إلى PDF مجاني للاستخدام دون حسابات أو علامات مائية أو حدود يومية.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات AHADEX ذات الصلة',
      internalLinks: [
        { label: 'ضغط الصور', path: '/image-compressor/' },
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'إزالة الخلفية', path: '/remove-background/' },
        { label: 'دمج ملفات PDF', path: '/merge-pdf/' },
        { label: 'تقسيم ملف PDF', path: '/split-pdf/' },
        { label: 'ضغط ملفات PDF', path: '/pdf-compressor/' },
      ],
      referencesHeading: 'المراجع التقنية',
      references: [
        {
          label: 'pdf-lib — إنشاء وتعديل مستندات PDF بـ JavaScript',
          url: 'https://pdf-lib.js.org/',
          note: 'المكتبة مفتوحة المصدر (MIT) المسؤولة عن إنشاء ملفات PDF وتضمين الصور على جهازك.',
        },
        {
          label: 'MDN: createImageBitmap() واتجاه EXIF',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/createImageBitmap',
          note: 'واجهة المتصفح المستخدمة لفك ترميز صور JPG وPNG وWebP مع احترام اتجاه الكاميرا.',
        },
        {
          label: 'مرجع المعيار ISO 32000-1 / PDF 1.7',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'المواصفة القياسية التي تحدد هندسة نقاط PDF (72 نقطة/بوصة) وأبعاد الصفحات.',
        },
      ],
    },
    schema: {
      name: 'تحويل الصور إلى PDF',
      description:
        'محول مجاني بالمتصفح يعتمد على pdf-lib وCanvas لتحويل حتى 50 صورة JPG وPNG وWebP إلى ملف PDF بمقاس مخصص محلياً.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم HTML5 Canvas وBlob وJavaScript.',
      featureList: [
        'تحويل عدة صور JPG وJPEG وPNG وWebP إلى PDF واحد محلياً',
        'إعادة ترتيب الصفحات بالسحب والإفلات أو بلوحة المفاتيح',
        'خيارات حجم الصفحة: A4 وUS Letter وLegal ومطابقة الصورة',
        'اتجاه طولي وعرضي وتلقائي لكل صورة',
        'هوامش مخصصة ووضع Fit/Fill ولون خلفية وتسمية مخصصة للملف',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'تحويل الصور إلى PDF',
    },
  },
};
