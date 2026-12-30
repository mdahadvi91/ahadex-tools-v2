/**
 * Localized dictionary for Image Resizer across English, Bengali, and Arabic.
 * Kept strictly inside src/tools/image-resizer/ to preserve tool independence.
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
import type { OutputFormat, ResizeMode } from './types';

export interface ImageResizerTranslations {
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
    readonly resizeModeLabel: string;
    readonly modes: Record<ResizeMode, string>;
    readonly widthLabel: string;
    readonly heightLabel: string;
    readonly heightAutoPlaceholder: string;
    readonly maintainAspectLabel: string;
    readonly scaleLabelTemplate: string;
    readonly presetLabel: string;
    readonly presetLabels: Record<string, string>;
    readonly outputFormatLabel: string;
    readonly outputFormats: ReadonlyArray<{
      readonly value: OutputFormat;
      readonly label: string;
      readonly note: string;
    }>;
    readonly qualityLabelTemplate: string;
    readonly progressLabel: string;
    readonly resizingButton: string;
    readonly resizeButtonSingle: string;
    readonly resizeButtonPlural: string;
    readonly clearButton: string;
    readonly downloadAllTemplate: string;
    readonly resultsHeading: string;
    readonly dimensionsTransitionTemplate: string;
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

export const IMAGE_RESIZER_TRANSLATIONS: Record<AppLocale, ImageResizerTranslations> = {
  en: {
    hero: {
      eyebrow: ['Browser-Based Utility', 'Canvas & Web Worker', 'Local Processing'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Image Resizer workspace',
      steps: [
        { number: '01', title: 'Select Images', detail: 'Add JPG, PNG, WebP, GIF, or AVIF files' },
        { number: '02', title: 'Set Dimensions', detail: 'Choose pixels, percentage, or presets' },
        { number: '03', title: 'Resize & Save', detail: 'Download resized output locally' },
      ],
    },
    tool: {
      dropzoneHint: 'JPG, PNG, WebP, GIF, AVIF - up to 25 MB each',
      errorTitle: 'Could not process file',
      processFailedError: 'Could not process {fileName}.',
      selectedHeading: 'Selected files ({count})',
      resizeModeLabel: 'Resize mode',
      modes: {
        dimensions: 'Dimensions',
        percentage: 'Percentage',
        preset: 'Preset',
      },
      widthLabel: 'Width (px)',
      heightLabel: 'Height (px)',
      heightAutoPlaceholder: 'Auto from width',
      maintainAspectLabel: 'Maintain aspect ratio',
      scaleLabelTemplate: 'Scale: {percent}%',
      presetLabel: 'Preset',
      presetLabels: {
        '150x150': 'Thumbnail',
        '480x480': 'Small',
        '800x800': 'Medium',
        '1920x1920': 'Large',
        '1080x1080': 'Instagram Square',
        '1080x1350': 'Instagram Portrait',
        '1080x1920': 'Instagram Story',
        '820x312': 'Facebook Cover',
        '1200x675': 'Twitter Post',
        '1280x720': 'YouTube Thumbnail',
      },
      outputFormatLabel: 'Output format',
      outputFormats: OUTPUT_FORMATS,
      qualityLabelTemplate: 'Quality: {percent}%',
      progressLabel: 'Resizing',
      resizingButton: 'Resizing...',
      resizeButtonSingle: 'Resize {count} file',
      resizeButtonPlural: 'Resize {count} files',
      clearButton: 'Clear',
      downloadAllTemplate: 'Download all ({count})',
      resultsHeading: 'Results',
      dimensionsTransitionTemplate: '{origW}x{origH} to {outW}x{outH}',
      downloadButton: 'Download',
      toastSuccessSingle: 'Resized {count} file.',
      toastSuccessPlural: 'Resized {count} files.',
      nextWorkflowLinks: [
        { label: 'Compress Image', path: '/image-compressor/', hint: 'Shrink file size further' },
        { label: 'Remove Background', path: '/remove-background/', hint: 'Transparent cutout' },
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
      name: 'Image Resizer',
      description:
        'Free browser-based image resizer for JPG, PNG, WebP, GIF and AVIF. Files never leave your device.',
      browserRequirements: 'Requires a modern browser with Canvas support.',
      featureList: [
        'Resize JPG, PNG, WebP, GIF and AVIF images',
        'Exact pixel dimensions',
        'Percentage scaling',
        'Preset social media sizes',
        'Aspect ratio lock',
        'No signup required',
        'Files processed locally in the browser',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Image Resizer',
    },
  },
  bn: {
    hero: {
      eyebrow: ['ব্রাউজার-ভিত্তিক ইউটিলিটি', 'Canvas ও Web Worker', 'লোকাল প্রসেসিং'],
      h1: 'ইমেজ রিসাইজার',
      tagline: 'আপলোড ছাড়াই ফুলস্ক্রিন ব্যাচ স্টুডিওতে JPG, PNG, WebP, GIF ও AVIF ছবির মাপ পরিবর্তন করুন।',
      directAnswer:
        'ইমেজ রিসাইজার ও ছবির মাপ পরিবর্তনের এই ফ্রি ব্রাউজার টুল দিয়ে পিক্সেল মাপ, শতাংশ (%) বা ইনস্টাগ্রাম, ইউটিউব ও পাসপোর্ট সাইজ ছবির প্রিসেট অনুযায়ী একসাথে অনেক ছবি রিসাইজ করুন। অ্যাসপেক্ট রেশিও লক, লাইভ তুলনা স্লাইডার ও ZIP ডাউনলোডসহ সব কাজ আপনার ডিভাইসেই সম্পন্ন হয়।',
      trustSignals: ['আপনার ব্রাউজারে চলে', 'ব্যাচ ZIP ডাউনলোড', 'কোনো ফাইল আপলোড নেই'],
    },
    wizard: {
      workspaceAria: 'ইমেজ রিসাইজার ওয়ার্কস্পেস',
      steps: [
        { number: '01', title: 'ছবি বাছাই করুন', detail: 'JPG, PNG, WebP, GIF বা AVIF যোগ করুন' },
        { number: '02', title: 'মাপ নির্ধারণ করুন', detail: 'পিক্সেল, শতাংশ বা প্রিসেট বেছে নিন' },
        { number: '03', title: 'রিসাইজ ও সেভ করুন', detail: 'পরিবর্তিত ছবি লোকালি ডাউনলোড করুন' },
      ],
    },
    tool: {
      dropzoneHint: 'JPG, PNG, WebP, GIF, AVIF - প্রতিটি সর্বোচ্চ ২৫ MB',
      errorTitle: 'ফাইল প্রসেস করা যায়নি',
      processFailedError: '{fileName} প্রসেস করা যায়নি।',
      selectedHeading: 'নির্বাচিত ফাইলসমূহ ({count})',
      resizeModeLabel: 'রিসাইজ মোড',
      modes: {
        dimensions: 'পিক্সেল মাপ',
        percentage: 'শতাংশ (%)',
        preset: 'প্রিসেট মাপ',
      },
      widthLabel: 'প্রস্থ (px)',
      heightLabel: 'উচ্চতা (px)',
      heightAutoPlaceholder: 'প্রস্থ অনুযায়ী স্বয়ংক্রিয়',
      maintainAspectLabel: 'আনুপাতিক মাপ (Aspect ratio) বজায় রাখুন',
      scaleLabelTemplate: 'স্কেল: {percent}%',
      presetLabel: 'প্রিসেট',
      presetLabels: {
        '150x150': 'থাম্বনেইল',
        '480x480': 'ছোট',
        '800x800': 'মাঝারি',
        '1920x1920': 'বড়',
        '1080x1080': 'ইনস্টাগ্রাম বর্গাকার',
        '1080x1350': 'ইনস্টাগ্রাম পোর্ট্রেট',
        '1080x1920': 'ইনস্টাগ্রাম স্টোরি',
        '820x312': 'ফেসবুক কভার',
        '1200x675': 'টুইটার পোস্ট',
        '1280x720': 'ইউটিউব থাম্বনেইল',
      },
      outputFormatLabel: 'আউটপুট ফরম্যাট',
      outputFormats: [
        { value: 'jpeg', label: 'JPEG', note: 'ছোট সাইজ, স্বচ্ছতা ছাড়া' },
        { value: 'webp', label: 'WebP', note: 'আধুনিক ও ছোট ফাইল' },
        { value: 'png', label: 'PNG', note: 'মান অক্ষুণ্ণ, বড় ফাইল' },
      ],
      qualityLabelTemplate: 'মান (Quality): {percent}%',
      progressLabel: 'রিসাইজ করা হচ্ছে',
      resizingButton: 'রিসাইজ করা হচ্ছে...',
      resizeButtonSingle: '{count}টি ফাইল রিসাইজ করুন',
      resizeButtonPlural: '{count}টি ফাইল রিসাইজ করুন',
      clearButton: 'সব মুছুন',
      downloadAllTemplate: 'সব ডাউনলোড করুন ({count})',
      resultsHeading: 'ফলাফল',
      dimensionsTransitionTemplate: '{origW}×{origH} → {outW}×{outH}',
      downloadButton: 'ডাউনলোড',
      toastSuccessSingle: '{count}টি ফাইল রিসাইজ হয়েছে।',
      toastSuccessPlural: '{count}টি ফাইল রিসাইজ হয়েছে।',
      nextWorkflowLinks: [
        { label: 'ইমেজ কমপ্রেস করুন', path: '/image-compressor/', hint: 'ফাইল সাইজ আরও কমান' },
        { label: 'ব্যাকগ্রাউন্ড সরান', path: '/remove-background/', hint: 'স্বচ্ছ PNG কাটআউট' },
        { label: 'PDF-এ রূপান্তর', path: '/image-to-pdf/', hint: 'এক ফাইলে সাজান' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'এই টুলটি কী কাজ করে',
          paragraphs: [
            'ফুলস্ক্রিন ব্যাচ ইমেজ রিসাইজার টুলটি আপনার ব্রাউজারের ভেতরেই এক বা একাধিক ছবির প্রস্থ ও উচ্চতা পিক্সেল মাপ পরিবর্তন করে, শতাংশ (%) অনুযায়ী ছোট-বড় করে অথবা ইনস্টাগ্রাম ১০৮০x১০৮০, ইউটিউব থাম্বনেইল ১২৮০x৭২০ এবং পাসপোর্ট সাইজ ছবি ৩০০x৩০০-এর মতো প্রিসেটে সাজিয়ে দেয়।',
            'অনুপাত ঠিক রেখে (Aspect Ratio Lock) একসাথে অনেক ছবি রিসাইজ করা যায় যাতে মুখ বা লোগো চ্যাপ্টা না হয়। চাইলে "সব ছবি" ও "শুধু এই ছবি" অপশন দিয়ে নির্দিষ্ট কোনো ছবির জন্য আলাদা মাপ দিতে পারবেন, লাইভ তুলনা স্লাইডার দিয়ে আগের ও পরের অবস্থা যাচাই করতে পারবেন এবং এক ক্লিকেই ZIP ডাউনলোড করতে পারবেন।',
          ],
          list: [
            'ইনপুট ফরম্যাট: JPG, PNG, WebP, GIF, AVIF (প্রতিটি সর্বোচ্চ ২৫ MB)',
            'আউটপুট ফরম্যাট: JPEG, WebP, PNG ও লাইভ কোয়ালিটি নিয়ন্ত্রণ',
            'ফিল্মস্ট্রিপ ও ছোট করা যায় এমন Queue প্যানেলসহ ফুলস্ক্রিন স্টুডিও',
            'পিক্সেল মাপ পরিবর্তন, শতাংশ স্কেলিং ও সোশ্যাল/পাসপোর্ট প্রিসেট',
            'অ্যাসপেক্ট রেশিও লক এবং "অনুপাত ঠিক" / "সঠিক বক্স" মোড',
            'একসাথে অনেক ছবি রিসাইজ করে আলাদা সেটিংস দেওয়ার সুবিধা',
            'লাইভ আসল বনাম রিসাইজড তুলনা স্লাইডার ও ZIP এক্সপোর্ট',
          ],
        },
        {
          heading: 'রিসাইজিং যেভাবে কাজ করে',
          paragraphs: [
            'ফাইল যোগ করলে ব্রাউজার সেটিকে Blob হিসেবে মেমোরিতে পড়ে এবং Web Worker-এ পাঠায়। ওয়ার্কার ছবিটি ডিকোড করে লক্ষ্যমাত্রার মাপে অফস্ক্রিন ক্যানভাসে আঁকে এবং নির্বাচিত কোয়ালিটিতে পুনরায় এনকোড করে ডাউনলোডের জন্য প্রস্তুত করে।',
            'Canvas API পিক্সেল রিস্যাম্পলিংয়ের জন্য উন্নত ইন্টারপোলেশন ব্যবহার করে। ছবি অনেক বেশি ছোট করলে কিছু সূক্ষ্ম বিবরণ বাদ পড়ে; আর বড় করলে নতুন পিক্সেল তৈরি হয় না বলে ছবি ঝাপসা দেখাতে পারে।',
            'একই ছবি পরপর কয়েকবার রিসাইজ করলে মান ধারাবাহিকভাবে কমে যেতে পারে, তাই সম্ভব হলে মূল ছবি থেকেই কাজ শুরু করুন।',
          ],
        },
        {
          heading: 'কখন কোন মাপ ব্যবহার করবেন',
          paragraphs: ['সঠিক মাপ নির্ভর করে ছবিটি কোথায় প্রদর্শিত হবে তার উপর।'],
          list: [
            'ওয়েবসাইট হিরো ইমেজ: ১৯২০ থেকে ২৫৬০ px প্রস্থ (৫০০ KB-এর নিচে)।',
            'ব্লগের ভেতরের ছবি: ৮০০ থেকে ১২০০ px প্রস্থ (৬০ থেকে ১৫০ KB)।',
            'থাম্বনেইল: ১৫০ থেকে ৩০০ px প্রস্থ (৩০ KB-এর নিচে)।',
            'ইনস্টাগ্রাম বর্গাকার: ১০৮০ x ১০৮০ px।',
            'ইনস্টাগ্রাম পোর্ট্রেট: ১০৮০ x ১৩৫০ px।',
            'ইনস্টাগ্রাম স্টোরি / রিল: ১০৮০ x ১৯২০ px।',
            'টুইটার পোস্ট: ১২০০ x ৬৭৫ px।',
            'ইউটিউব থাম্বনেইল: ১২৮০ x ৭২০ px।',
            'ফেসবুক কভার: ৮২০ x ৩১২ px।',
          ],
        },
        {
          heading: 'ফাইল সাইজ বনাম ছবির পিক্সেল মাপ',
          paragraphs: [
            'ফাইল সাইজ এবং পিক্সেল ডাইমেনশন আলাদা বিষয়। ডাইমেনশন নির্ধারণ করে ছবিতে কতগুলো পিক্সেল আছে, আর ফাইল সাইজ হলো সেই পিক্সেলগুলো কত বাইট জায়গা নেয়। মাপ কমালে সাধারণত ফাইল সাইজও কমে, তবে তা সবসময় সমানুপাতিক নয়।',
            'যেমন, ৪০০০x৩০০০ JPEG-কে অর্ধেক মাপে (২০০০x১৫০০) আনলে পিক্সেল সংখ্যা এক-চতুর্থাংশে নেমে আসে এবং ফাইলের ওজনও অনেক কমে যায়।',
            'শুধু ফাইল সাইজ কমানো মূল লক্ষ্য হলে ইমেজ কমপ্রেসর ব্যবহার করুন, আর নির্দিষ্ট পিক্সেল মাপ চাইলে ইমেজ রিসাইজার ব্যবহার করুন।',
          ],
        },
        {
          heading: 'গোপনীয়তা ও ডেটা সুরক্ষা',
          paragraphs: [
            'কোনো সার্ভারে আপলোড না করেই আপনার নিজের ডিভাইসের ব্রাউজার মেমোরিতে ছবি ডিকোড ও রিস্যাম্পল করা হয়। ট্যাব বন্ধ বা রিলোড করলেই অস্থায়ী বাফারগুলো মুছে যায়।',
            'পেজ খোলার সময় কেবল স্ট্যাটিক HTML, স্ক্রিপ্ট ও স্টাইলশিট HTTPS দিয়ে লোড হয়; আপনার ব্যক্তিগত ছবি বা আউটপুট সর্বদা লোকাল মেমোরিতেই থাকে।',
            'প্রাইভেসি ব্যানারে সম্মতি না দেওয়া পর্যন্ত কোনো অ্যানালিটিক্স সংগ্রহ করা হয় না। সম্মতি দিলেও ফাইলের নাম, মাপ বা ছবির বাইট কখনো পাঠানো হয় না।',
          ],
        },
        {
          heading: 'সীমাবদ্ধতা',
          paragraphs: [
            'ছোট করলে তথ্য স্থায়ীভাবে বাদ যায়, তাই প্রয়োজন হলে মূল ফাইলের একটি কপি সংরক্ষণ করুন।',
            'ছবি বড় করলে মূলে না থাকা সূক্ষ্ম বিবরণ তৈরি হয় না; ঝাপসা ছবি বড় করলে ঝাপসাই থাকে।',
            'সর্বোচ্চ ইনপুট সাইজ প্রতি ছবিতে ২৫ MB এবং সর্বোচ্চ ডিকোডেড পিক্সেল ২৫ মেগাপিক্সেল। মেমোরি সুরক্ষিত রাখতে এর বেশি বড় ফাইল প্রক্রিয়াজাত করা হয় না।',
            'GIF অ্যানিমেশন সংরক্ষিত থাকে না; কেবল প্রথম ফ্রেমটি ব্যবহার করা হয়।',
          ],
        },
        {
          heading: 'সাধারণ রিসাইজ সমস্যার সমাধান',
          paragraphs: [
            'ছোট ছবি বড় করা, প্রস্থ-উচ্চতার আনুপাতিক লক বন্ধ রেখে আলাদা মাপ দেওয়া অথবা স্বচ্ছ PNG-কে JPEG হিসেবে সেভ করলে অপ্রত্যাশিত ফল দেখা দেয়।',
            'মূল ছবির অনুপাতের সঙ্গে লক্ষ্যমাত্রার মাপ ও ফরম্যাট মিলিয়ে নিলে অধিকাংশ সমস্যাই সমাধান হয়।',
          ],
          list: [
            'রিসাইজ করা ছবি ঝাপসা বা পিক্সেলেটেড হলে: মূল প্রস্থের চেয়ে বড় করা এড়িয়ে চলুন, কারণ ক্যানভাস নতুন বিবরণ তৈরি করতে পারে না।',
            'ছবি চ্যাপ্টা বা লম্বাটে দেখালে: "আনুপাতিক মাপ বজায় রাখুন" অপশনটি চালু রাখুন যাতে উচ্চতা স্বয়ংক্রিয়ভাবে হিসাব হয়।',
            'স্বচ্ছ ব্যাকগ্রাউন্ড সাদা হয়ে গেলে: আউটপুট ফরম্যাট JPEG-এর বদলে PNG বা WebP নির্বাচন করুন।',
            'ফাইল গ্রহণ না করলে: ফাইলটি ২৫ MB ও ২৫ মেগাপিক্সেলের কম কিনা নিশ্চিত করুন এবং অতিরিক্ত বড় ছবি আলাদাভাবে রিসাইজ করুন।',
          ],
        },
      ],
      howItWorksHeading: 'টুলটি ব্যবহারের নিয়ম',
      howItWorks: [
        {
          step: 1,
          title: 'ছবি যোগ করুন',
          body: 'ড্রপজোনে এক বা একাধিক ছবি টেনে আনুন বা ডিভাইস থেকে বাছাই করুন।',
        },
        {
          step: 2,
          title: 'মাপ নির্বাচন করুন',
          body: 'নিখুঁত পিক্সেল মাপ লিখুন, প্রিসেট বাছাই করুন বা শতাংশ দিয়ে স্কেল করুন। অনুপাত ঠিক রাখতে অ্যাসপেক্ট রেশিও লক চালু রাখুন।',
        },
        {
          step: 3,
          title: 'ডাউনলোড করুন',
          body: 'ব্রাউজার লোকালি প্রতিটি ছবি রিসাইজ করবে; শেষ হওয়া মাত্র ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'সাধারণ ব্যবহারের ক্ষেত্র',
      useCases: [
        {
          title: 'সোশ্যাল মিডিয়া পোস্ট তৈরি',
          body: 'পিক্সেল মাপ মুখস্থ না রেখেই ইনস্টাগ্রাম, টুইটার ও ইউটিউব থাম্বনেইলের রেডি প্রিসেট ব্যবহার করুন।',
        },
        {
          title: 'ওয়েবসাইটের ছবির অপ্টিমাইজেশন',
          body: 'বড় ক্যামেরা ছবিগুলো পেজে প্রদর্শনের প্রকৃত মাপে নামিয়ে আনুন যাতে ওয়েবসাইট দ্রুত লোড হয়।',
        },
        {
          title: 'ইমেইল অ্যাটাচমেন্টের উপযোগী করা',
          body: 'বড় ছবি ৮০০ px প্রস্থে রিসাইজ করলে সাইজ অনেক ছোট হয় ও সহজে পাঠানো যায়।',
        },
        {
          title: 'গ্যালারির জন্য থাম্বনেইল তৈরি',
          body: 'কার্ড বা প্রিভিউ গ্যালারির জন্য ১৫০ বা ৩০০ px মাপের থাম্বনেইল বানান।',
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
          note: 'ফটোগ্রাফের জন্য প্রচলিত।',
        },
        {
          name: 'PNG',
          mime: 'image/png',
          lossy: false,
          transparency: true,
          note: 'মান অক্ষুণ্ণ, আলফা সমর্থিত।',
        },
        {
          name: 'WebP',
          mime: 'image/webp',
          lossy: true,
          transparency: true,
          note: 'আধুনিক ফরম্যাট, ছোট ফাইল।',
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
          'ফাইলগুলো ব্রাউজার মেমোরিতে লোড হয়ে আপনার ডিভাইসের Web Worker-এ প্রসেস হয়। রিসাইজিংয়ের জন্য কোনো সার্ভারে পাঠানো হয় না।',
          'ঐচ্ছিক ব্যবহার পরিসংখ্যান কেবল আপনার স্পষ্ট সম্মতিতেই সংগৃহীত হয় এবং তাতে ফাইলের নাম বা মাপ থাকে না।',
          'আপনার সম্মতির পছন্দ লোকালি সেভ থাকে এবং যেকোনো সময় পরিবর্তন বা প্রত্যাহার করতে পারেন।',
        ],
      },
      limitations: {
        heading: 'প্রযুক্তিগত সীমাবদ্ধতা',
        list: [
          'সর্বোচ্চ ইনপুট সাইজ: প্রতি ছবিতে ২৫ MB।',
          'সর্বোচ্চ ডিকোডেড পিক্সেল: ২ কোটি ৫০ লক্ষ (২৫ মেগাপিক্সেল)।',
          'GIF অ্যানিমেশন আউটপুট সমর্থিত নয়; কেবল প্রথম ফ্রেম ব্যবহৃত হয়।',
          'AVIF আউটপুট এখনো সমর্থিত নয়; WebP বা JPEG ব্যবহার করুন।',
          'ছবি বড় করলে মূলে না থাকা বিবরণ তৈরি হয় না।',
          'ছবি ছোট করলে পিক্সেল তথ্য স্থায়ীভাবে কমে যায়।',
          'PNG আউটপুট লসলেস হওয়ায় JPEG বা WebP-এর চেয়ে বড় হতে পারে।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
      faq: [
        {
          question: 'রিসাইজ করার সময় কি আমার ছবি সার্ভারে আপলোড হয়?',
          answer:
            'না। ফাইল ব্রাউজারের লোকাল মেমোরিতে পড়া হয় এবং আপনার ব্রাউজারেই রিসাইজ হয়। কোনো ফাইল সার্ভারে পাঠানো হয় না।',
        },
        {
          question: 'সর্বোচ্চ কত বড় ফাইল রিসাইজ করতে পারব?',
          answer:
            'প্রতিটি ছবি সর্বোচ্চ ২৫ MB (এবং ডিকোড অবস্থায় সর্বোচ্চ ২৫ মেগাপিক্সেল) পর্যন্ত হতে পারে, যা ব্রাউজার মেমোরি স্থিতিশীল রাখে।',
        },
        {
          question: 'কোন ফরম্যাটের ছবি রিসাইজ ও এক্সপোর্ট করা যায়?',
          answer:
            'রিসাইজার JPG, JPEG, PNG, WebP, GIF ও AVIF ফাইল পড়ে এবং JPEG, WebP বা PNG হিসেবে এক্সপোর্ট করে (GIF-এ কেবল প্রথম ফ্রেম থাকে)।',
        },
        {
          question: 'রিসাইজ করলে কি ছবির মান কমে যায়?',
          answer:
            'ছোট করলে পিক্সেল সংখ্যা কমে যায় এবং বড় করলে নতুন বিবরণ যোগ হয় না। প্রয়োজনীয় সঠিক মাপ বেছে নিন এবং মূল ফাইলটি রেখে দিন।',
        },
        {
          question: 'ছবির আনুপাতিক মাপ (Aspect ratio) কি ঠিক রাখা যায়?',
          answer:
            'হ্যাঁ। "আনুপাতিক মাপ বজায় রাখুন" চালু থাকলে প্রস্থ অনুযায়ী উচ্চতা স্বয়ংক্রিয়ভাবে হিসাব হয়। আর দুটো মাপই আলাদা দিতে চাইলে অপশনটি বন্ধ করে দিতে পারেন।',
        },
        {
          question: 'একসাথে একাধিক ছবি রিসাইজ করা যায় কি?',
          answer:
            'হ্যাঁ। একাধিক ফাইল যোগ করুন; প্রতিটি ছবি আলাদাভাবে রিসাইজ হয়ে এককভাবে বা একসাথে ডাউনলোডের জন্য প্রস্তুত হবে।',
        },
        {
          question: 'কোনো ওয়াটারমার্ক বা সাইনআপ আছে কি?',
          answer: 'রিসাইজ করা প্রতিটি ডাউনলোড সম্পূর্ণ ওয়াটারমার্ক-মুক্ত এবং সাইনআপের প্রয়োজন নেই।',
        },
        {
          question: 'সোশ্যাল মিডিয়ার প্রচলিত ছবির মাপগুলো কী কী?',
          answer:
            'ইনস্টাগ্রাম বর্গাকার: ১০৮০x১০৮০। পোর্ট্রেট: ১০৮০x১৩৫০। স্টোরি: ১০৮০x১৯২০। টুইটার পোস্ট: ১২০০x৬৭৫। ইউটিউব থাম্বনেইল: ১২৮০x৭২০। ফেসবুক কভার: ৮২০x৩১২।',
        },
        {
          question: 'পেজ লোড হওয়ার পর ইন্টারনেট সংযোগ চলে গেলে রিসাইজ হবে কি?',
          answer:
            'পেজ লোড হওয়ার পর রিসাইজিং কোনো সার্ভার কল ছাড়াই ব্রাউজারে লোকালি চলে; তবে সার্ভিস ওয়ার্কার নিবন্ধিত না থাকায় অফলাইন চালানোর নিশ্চয়তা নেই।',
        },
        {
          question: 'একই ছবি দুবার রিসাইজ করলে কি মান কমে যায়?',
          answer:
            'হ্যাঁ, বিশেষত JPEG বা WebP ফরম্যাটে প্রতিবার পুনঃ-এনকোড করলে মান কিছুটা কমে। সম্ভব হলে মূল ফাইল থেকেই শুরু করুন।',
        },
      ],
      referencesHeading: 'তথ্যসূত্র',
      references: [
        {
          label: 'MDN: Canvas API ব্যবহারের নির্দেশিকা',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API',
          note: 'ছবি রিসাইজ করার জন্য ব্যবহৃত ব্রাউজার API।',
        },
        {
          label: 'MDN: Web Workers',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API',
          note: 'মেইন থ্রেড সচল রেখে ব্যাকগ্রাউন্ডে প্রসেস করার মাধ্যম।',
        },
        {
          label: 'MDN: ImageBitmap',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/ImageBitmap',
          note: 'রিসাইজারে ব্যবহৃত ডিকোডেড ছবির ডেটা ফরম্যাট।',
        },
      ],
      relatedWorkflowsHeading: 'পরবর্তী ধাপ ও সম্পর্কিত টুলস',
      internalLinks: [
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/' },
        { label: 'ইমেজ থেকে PDF', path: '/image-to-pdf/' },
        { label: 'ব্যাকগ্রাউন্ড রিমুভার', path: '/remove-background/' },
        { label: 'AHADEX টুলস সম্পর্কে', path: '/about/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'ইমেজ রিসাইজার',
      description:
        'ফাইল আপলোড ছাড়াই JPG, PNG, WebP, GIF ও AVIF ছবি নির্দিষ্ট পিক্সেল মাপে রিসাইজ করার ফ্রি ব্রাউজার টুল।',
      browserRequirements: 'Canvas সমর্থন করে এমন একটি আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'JPG, PNG, WebP, GIF ও AVIF ছবি রিসাইজ করুন',
        'নিখুঁত পিক্সেল ডাইমেনশন',
        'শতাংশ (%) অনুযায়ী স্কেলিং',
        'সোশ্যাল মিডিয়া প্রিসেট মাপ',
        'অ্যাসপেক্ট রেশিও লক',
        'সাইনআপের প্রয়োজন নেই',
        'ফাইলগুলো ব্রাউজারেই লোকালি প্রসেস হয়',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'ইমেজ রিসাইজার',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أداة تعمل بالمتصفح', 'Canvas و Web Worker', 'معالجة محلية'],
      h1: 'تغيير حجم الصور',
      tagline:
        'عدّل مقاس وأبعاد صور JPG وPNG وWebP وGIF وAVIF بالبكسل أو القوالب الجاهزة في استوديو بملء الشاشة.',
      directAnswer:
        'أداة تغيير حجم الصورة وتعديل مقاس الصورة بالبكسل مجاناً داخل المتصفح. يمكنك تصغير أبعاد الصورة أو تغيير حجم عدة صور دفعة واحدة مع قفل النسبة الأصلية ومقاسات صور انستقرام ويوتيوب ومقارنة فورية وتنزيل ZIP دون رفع أي ملف إلى الخادم.',
      trustSignals: ['تعمل داخل متصفحك', 'تصدير ZIP جماعي', 'بدون رفع ملفات'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل تغيير حجم الصور',
      steps: [
        {
          number: '01',
          title: 'اختر الصور',
          detail: 'أضف ملفات JPG أو PNG أو WebP أو GIF أو AVIF',
        },
        { number: '02', title: 'حدّد الأبعاد', detail: 'اختر البكسل أو النسبة المئوية أو القوالب' },
        { number: '03', title: 'غيّر الحجم واحفظ', detail: 'نزّل الصور المعدّلة محلياً' },
      ],
    },
    tool: {
      dropzoneHint: 'JPG, PNG, WebP, GIF, AVIF - حتى 25 ميجابايت لكل صورة',
      errorTitle: 'تعذّرت معالجة الملف',
      processFailedError: 'تعذّرت معالجة {fileName}.',
      selectedHeading: 'الملفات المحددة ({count})',
      resizeModeLabel: 'وضع تغيير الحجم',
      modes: {
        dimensions: 'الأبعاد (بكسل)',
        percentage: 'النسبة المئوية',
        preset: 'أحجام جاهزة',
      },
      widthLabel: 'العرض (بكسل)',
      heightLabel: 'الارتفاع (بكسل)',
      heightAutoPlaceholder: 'تلقائي من العرض',
      maintainAspectLabel: 'الحفاظ على نسبة العرض إلى الارتفاع',
      scaleLabelTemplate: 'المقياس: {percent}%',
      presetLabel: 'الحجم الجاهز',
      presetLabels: {
        '150x150': 'صورة مصغّرة',
        '480x480': 'صغير',
        '800x800': 'متوسط',
        '1920x1920': 'كبير',
        '1080x1080': 'مربع إنستغرام',
        '1080x1350': 'بورتريه إنستغرام',
        '1080x1920': 'قصة إنستغرام',
        '820x312': 'غلاف فيسبوك',
        '1200x675': 'منشور إكس / تويتر',
        '1280x720': 'مصغّرة يوتيوب',
      },
      outputFormatLabel: 'تنسيق الإخراج',
      outputFormats: [
        { value: 'jpeg', label: 'JPEG', note: 'حجم أصغر، دون شفافية' },
        { value: 'webp', label: 'WebP', note: 'حديث وبملفات أصغر' },
        { value: 'png', label: 'PNG', note: 'بدون فقدان، حجم أكبر' },
      ],
      qualityLabelTemplate: 'الجودة: {percent}%',
      progressLabel: 'جارٍ تغيير الحجم',
      resizingButton: 'جارٍ تغيير الحجم...',
      resizeButtonSingle: 'تغيير حجم ملف ({count})',
      resizeButtonPlural: 'تغيير حجم {count} ملفات',
      clearButton: 'مسح الكل',
      downloadAllTemplate: 'تنزيل الكل ({count})',
      resultsHeading: 'النتائج',
      dimensionsTransitionTemplate: '{origW}×{origH} → {outW}×{outH}',
      downloadButton: 'تنزيل',
      toastSuccessSingle: 'تم تغيير حجم ملف واحد ({count}).',
      toastSuccessPlural: 'تم تغيير حجم {count} ملفات.',
      nextWorkflowLinks: [
        { label: 'ضغط الصور', path: '/image-compressor/', hint: 'تقليص حجم الملف' },
        { label: 'إزالة الخلفية', path: '/remove-background/', hint: 'تفريغ شفافية PNG' },
        { label: 'تحويل إلى PDF', path: '/image-to-pdf/', hint: 'دمج الصور في ملف' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'ماذا تفعل هذه الأداة',
          paragraphs: [
            'تتيح لك أداة تغيير حجم الصور اون لاين تعديل مقاس الصورة بالبكسل أو تصغير أبعاد الصورة بنسبة مئوية أو اختيار مقاسات صور انستقرام ويوتيوب والهوية الجاهزة (مثل 1080×1080 و1280×720 و300×300) داخل استوديو احترافي بملء الشاشة يعمل عبر Canvas API وWeb Worker.',
            'بفضل قفل نسبة العرض إلى الارتفاع يمكنك تغيير حجم عدة صور دفعة واحدة دون تشويه الوجوه أو الشعارات، كما يمكنك تخصيص صورة محددة عبر خيار "هذه الصورة"، ومعاينة الفرق بشريط المقارنة المباشر قبل تنزيلها جميعاً في ملف ZIP واحد.',
          ],
          list: [
            'تنسيقات الإدخال: JPG, PNG, WebP, GIF, AVIF (حتى 25 ميجابايت)',
            'تنسيقات الإخراج: JPEG, WebP, PNG مع ضبط الجودة المباشر',
            'استوديو بملء الشاشة مع شريط مصغّرات ولوحة قائمة قابلة للتصغير',
            'تعديل أبعاد الصورة بالبكسل، النسبة المئوية، وقوالب التواصل الجاهزة',
            'قفل النسبة الأصلية مع خيارَي حفظ النسبة أو مقاس ثابت',
            'إمكانية تخصيص مقاس مختلف لكل صورة مستقلة ضمن الدفعة',
            'شريط مقارنة فوري (الأصلية مقابل بعد التعديل) وتنزيل ZIP',
          ],
        },
        {
          heading: 'كيف يعمل تغيير حجم الصور',
          paragraphs: [
            'عند إضافة ملف، يقرؤه المتصفح في الذاكرة ككائن Blob ويمرره إلى Web Worker. يفك العامل ترميز الصورة، ويرسمها على لوحة غير مرئية بالأبعاد المستهدفة، ثم يعيد ترميزها بالجودة المختارة.',
            'تستخدم Canvas API خوارزمية استيفاء عالية الجودة لإعادة تشكيل البكسلات. وقد يفقد التصغير الكبير بعض التفاصيل الدقيقة، بينما قد يبدو التكبير الكبير ضبابياً لعدم وجود معلومات إضافية في الأصل.',
            'إذا عدّلت حجم الصورة نفسها عدة مرات متتالية، ستبدأ كل خطوة من الناتج السابق، لذا يُفضل البدء دائماً من الملف الأصلي.',
          ],
        },
        {
          heading: 'متى تستخدم كل مقاس',
          paragraphs: ['يعتمد المقاس المناسب على المكان الذي ستُعرض فيه الصورة.'],
          list: [
            'صورة واجهة الموقع: عرض 1920 إلى 2560 بكسل (أقل من 500 كيلوبايت).',
            'صورة داخل المقال: عرض 800 إلى 1200 بكسل (60 إلى 150 كيلوبايت).',
            'صورة مصغّرة: عرض 150 إلى 300 بكسل (أقل من 30 كيلوبايت).',
            'مربع إنستغرام: 1080 × 1080 بكسل.',
            'بورتريه إنستغرام: 1080 × 1350 بكسل.',
            'قصة / ريلز إنستغرام: 1080 × 1920 بكسل.',
            'منشور إكس / تويتر: 1200 × 675 بكسل.',
            'مصغّرة يوتيوب: 1280 × 720 بكسل.',
            'غلاف فيسبوك: 820 × 312 بكسل.',
          ],
        },
        {
          heading: 'حجم الملف مقابل أبعاد الصورة',
          paragraphs: [
            'حجم الملف وأبعاد البكسل أمران مختلفان: الأبعاد تحدد عدد البكسلات في الصورة، بينما يشير حجم الملف إلى مساحة البايتات التي تشغلها. وتصغير الأبعاد يقلّل الحجم عادة لكن ليس دائماً بالتناسب المباشر.',
            'على سبيل المثال، تصغير صورة 4000×3000 إلى 2000×1500 يخفض عدد البكسلات إلى الربع ويقلّص الملف بشكل ملحوظ.',
            'إذا كان هدفك الأساسي تقليل حجم الملف فاستخدم أداة ضغط الصور، وإذا كان هدفك ضبط الأبعاد فهذه الأداة هي الأنسب.',
          ],
        },
        {
          heading: 'الخصوصية ومعالجة البيانات',
          paragraphs: [
            'تُفك وتُعالج صورتك داخل ذاكرة المتصفح على جهازك دون رفعها إلى أي خادم. ويؤدي إغلاق التبويب أو تحديثه إلى مسح المخازن المؤقتة فوراً.',
            'تُجلب فقط ملفات الصفحة الثابتة عبر HTTPS عند فتح الموقع، بينما تبقى صورك الأصلية والمعدّلة داخل الذاكرة المحلية.',
            'تبقى إحصاءات الاستخدام الاختيارية متوقفة ما لم توافق عليها صراحةً، وحتى حينها لا تُسجّل أبداً أسماء الملفات أو أبعادها أو محتواها.',
          ],
        },
        {
          heading: 'القيود التقنية',
          paragraphs: [
            'التصغير يتلف تفاصيل البكسل بشكل دائم، لذا احتفظ بنسخة من الملف الأصلي عند الحاجة.',
            'التكبير لا يخلق تفاصيل غير موجودة أصلاً؛ فالصورة الضبابية تبقى ضبابية بعد التكبير.',
            'الحد الأقصى لحجم الإدخال هو 25 ميجابايت للصورة وبحد أقصى 25 ميجابكسل لحماية ذاكرة المتصفح.',
            'تنسيق GIF لا يحتفظ بالحركة؛ يُستخدم الإطار الأول فقط.',
          ],
        },
        {
          heading: 'حل مشكلات تغيير الحجم الشائعة',
          paragraphs: [
            'تحدث معظم النتائج غير المتوقعة عند تكبير صورة صغيرة عن أصلها، أو فك قفل النسبة مع إدخال أبعاد متضاربة، أو تصدير صورة PNG شفافة بصيغة JPEG.',
            'يساعد التحقق من نسبة الأبعاد الأصلية واختيار تنسيق الإخراج المناسب للمنصة في حل هذه الحالات بسرعة.',
          ],
          list: [
            'الصورة تبدو ضبابية أو مبكسلة: تجنّب التكبير فوق 100% من العرض الأصلي لأن Canvas لا يستطيع ابتكار تفاصيل غير موجودة.',
            'الصورة ممدودة أو مضغوطة: فعّل خيار الحفاظ على نسبة العرض إلى الارتفاع ليُحسب البُعد الثاني تلقائياً.',
            'تحوّل الخلفية الشفافة إلى بيضاء: بدّل تنسيق الإخراج من JPEG إلى WebP أو PNG لحفظ قناة الشفافية.',
            'رفض الملف قبل المعالجة: تأكد من بقاء كل صورة ضمن حد 25 ميجابايت و25 ميجابكسل مفكوكة.',
          ],
        },
      ],
      howItWorksHeading: 'كيفية استخدام الأداة',
      howItWorks: [
        {
          step: 1,
          title: 'أضف الصور',
          body: 'اسحب صورة أو أكثر إلى منطقة الإفلات أو اخترها من جهازك.',
        },
        {
          step: 2,
          title: 'اختر الأبعاد',
          body: 'أدخل أبعاد البكسل الدقيقة أو اختر حجماً جاهزاً أو اضبط النسبة المئوية، مع إمكانية قفل النسبة.',
        },
        {
          step: 3,
          title: 'نزّل النتيجة',
          body: 'يغيّر المتصفح حجم كل ملف محلياً لتنزيله فور الانتهاء.',
        },
      ],
      useCasesHeading: 'حالات استخدام شائعة',
      useCases: [
        {
          title: 'تجهيز منشورات التواصل الاجتماعي',
          body: 'استخدم القوالب الجاهزة لإنستغرام وتويتر ويوتيوب دون الحاجة لتذكّر الأبعاد يدوياً.',
        },
        {
          title: 'تحسين صور المواقع',
          body: 'صغّر الصور الكبيرة لتطابق مقاس العرض الفعلي في الصفحة لتحميل أسرع.',
        },
        {
          title: 'تكييف مرفقات البريد',
          body: 'تصغير الصور إلى عرض 800 بكسل يبقيها خفيفة وصالحة للإرسال عبر البريد الإلكتروني.',
        },
        {
          title: 'إنشاء صور مصغّرة',
          body: 'ولّد صوراً مصغّرة بمقاس 150 أو 300 بكسل للمعارض والبطاقات.',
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
          'تُحمّل الملفات إلى ذاكرة المتصفح وتُعالج بواسطة Web Worker على جهازك دون إرسالها إلى أي خادم.',
          'تُسجّل التحليلات الاختيارية بموافقتك الصريحة فقط وتقتصر على أعداد إجمالية دون أسماء أو أبعاد الصور.',
          'يُحفظ تفضيلك محلياً لتتمكن من تعديله أو سحبه في أي وقت.',
        ],
      },
      limitations: {
        heading: 'القيود الواجب معرفتها',
        list: [
          'الحد الأقصى لحجم الإدخال: 25 ميجابايت لكل صورة.',
          'الحد الأقصى للبكسلات المفكوكة: 25 مليون بكسل.',
          'إخراج GIF المتحرك غير مدعوم؛ يُستخدم الإطار الأول فقط.',
          'إخراج AVIF غير مدعوم حالياً؛ استخدم WebP أو JPEG.',
          'التكبير لا يضيف تفاصيل لم تكن موجودة في الأصل.',
          'التصغير يحذف تفاصيل البكسل بشكل دائم.',
          'إخراج PNG بدون فقدان وقد ينتج ملفات أكبر من JPEG أو WebP.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل تُرفع صوري إلى خادم خارجي أثناء تغيير الأبعاد؟',
          answer: 'لا. تُقرأ الصورة في ذاكرة المتصفح ويُغيّر حجمها محلياً دون إرسال الملف إلى أي خادم.',
        },
        {
          question: 'ما أقصى حجم ملف يمكنني تعديل أبعاده؟',
          answer: 'حتى 25 ميجابايت لكل صورة (وبحد أقصى 25 ميجابكسل مفكوكة) لحماية ذاكرة المتصفح.',
        },
        {
          question: 'ما صيغ الصور المتاحة لتغيير الحجم والتصدير؟',
          answer:
            'تقرأ الأداة ملفات JPG وJPEG وPNG وWebP وGIF وAVIF، وتصدّر النتائج بصيغ JPEG أو WebP أو PNG (يستخدم GIF الإطار الأول فقط).',
        },
        {
          question: 'هل يقلل تغيير الحجم من جودة الصورة؟',
          answer:
            'التصغير يقلل عدد البكسلات، والتكبير لا يضيف تفاصيل جديدة. اختر المقاس الدقيق المطلوب واحتفظ بالأصل.',
        },
        {
          question: 'هل يمكنني الحفاظ على نسبة العرض إلى الارتفاع؟',
          answer:
            'نعم. عند تحديد بُعد واحد فقط يُحسب الآخر من النسبة الأصلية، ويمكنك أيضاً إلغاء القفل وإدخال البُعدين معاً.',
        },
        {
          question: 'هل يمكنني تغيير حجم عدة صور دفعة واحدة؟',
          answer:
            'نعم. أضف عدة ملفات لتتم معالجة كل صورة مستقلة وتصبح جاهزة للتنزيل الفردي أو الجماعي.',
        },
        {
          question: 'هل تحتوي الصور بعد تغيير مقاسها على علامة مائية أو تتطلب تسجيلاً؟',
          answer: 'كل التنزيلات خالية تماماً من العلامات المائية ولا تتطلب إنشاء حساب.',
        },
        {
          question: 'ما هي المقاسات الشائعة لوسائل التواصل الاجتماعي؟',
          answer:
            'مربع إنستغرام: 1080×1080. بورتريه إنستغرام: 1080×1350. قصة إنستغرام: 1080×1920. منشور تويتر: 1200×675. مصغّرة يوتيوب: 1280×720. غلاف فيسبوك: 820×312.',
        },
        {
          question: 'هل يستمر تغيير الحجم إذا انقطع الاتصال بعد فتح الصفحة؟',
          answer:
            'بمجرد تحميل الصفحة يعمل تغيير الحجم محلياً دون اتصالات بالخادم، لكن العمل دون اتصال ليس مضموناً لعدم وجود Service Worker مسجّل.',
        },
        {
          question: 'هل يقلل تغيير حجم الصورة نفسها مرتين من جودتها؟',
          answer:
            'نعم، خاصة في صيغ JPEG وWebP لأن كل إعادة ترميز تفقد بعض التفاصيل. ابدأ من الملف الأصلي متى أمكن.',
        },
      ],
      referencesHeading: 'المراجع',
      references: [
        {
          label: 'MDN: استخدام Canvas API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API',
          note: 'واجهة المتصفح المستخدمة لتغيير حجم الصور.',
        },
        {
          label: 'MDN: Web Workers',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API',
          note: 'الآلية التي تُبقي المعالجة خارج خيط الواجهة الرئيسي.',
        },
        {
          label: 'MDN: ImageBitmap',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/ImageBitmap',
          note: 'تنسيق الصورة المفكوكة المستخدم في أداة تغيير الحجم.',
        },
      ],
      relatedWorkflowsHeading: 'الخطوات التالية والأدوات المرتبطة',
      internalLinks: [
        { label: 'ضغط الصور', path: '/image-compressor/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
        { label: 'إزالة الخلفية', path: '/remove-background/' },
        { label: 'عن أدوات AHADEX', path: '/about/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
    },
    schema: {
      name: 'تغيير حجم الصور',
      description:
        'أداة مجانية في المتصفح لتغيير أبعاد صور JPG وPNG وWebP وGIF وAVIF بالبكسل دون مغادرة الملفات لجهازك.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم Canvas.',
      featureList: [
        'تغيير حجم صور JPG وPNG وWebP وGIF وAVIF',
        'أبعاد دقيقة بالبكسل',
        'التحجيم بنسبة مئوية',
        'مقاسات جاهزة لمنصات التواصل',
        'قفل نسبة العرض إلى الارتفاع',
        'لا يتطلب تسجيل حساب',
        'معالجة الملفات محلياً في المتصفح',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'تغيير حجم الصور',
    },
  },
};
