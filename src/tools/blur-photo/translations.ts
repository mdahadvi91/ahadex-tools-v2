/**
 * Complete English, Bengali (বাংলা), and Arabic (العربية) translations
 * for Privacy Photo Blur & Redact.
 */

import type { AppLocale } from '../../i18n/config';
import type { WorkflowNextLink } from '../../components/tools/ToolNextWorkflow';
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
  SUPPORTED_FORMATS,
  USE_CASES,
} from './content';

export interface BlurPhotoLocaleBundle {
  readonly schema: {
    readonly name: string;
    readonly description: string;
    readonly browserRequirements: string;
    readonly featureList: readonly string[];
    readonly breadcrumbHome: string;
    readonly breadcrumbTool: string;
  };
  readonly hero: {
    readonly eyebrow: readonly [string, string, string];
    readonly h1: string;
    readonly tagline: string;
    readonly directAnswer: string;
    readonly trustSignals: readonly [string, string, string];
  };
  readonly wizard: {
    readonly workspaceAria: string;
    readonly steps: readonly { number: string; title: string; detail: string }[];
  };
  readonly tool: {
    readonly dropzoneHint: string;
    readonly errorTitle: string;
    readonly changePhotoButton: string;
    readonly modeLabel: string;
    readonly modes: { readonly smartClick: string; readonly manual: string };
    readonly smartStatusAnalyzing: string;
    readonly smartStatusFacesTemplate: string;
    readonly smartStatusNoFaces: string;
    readonly smartStatusFallback: string;
    readonly blurAllFacesButton: string;
    readonly faceTagLabel: string;
    readonly zoomLabel: string;
    readonly zoomFit: string;
    readonly loupeLabel: string;
    readonly selectedMaskEditLabel: string;
    readonly shrinkMaskAria: string;
    readonly expandMaskAria: string;
    readonly shapeLabel: string;
    readonly shapes: {
      readonly rect: string;
      readonly ellipse: string;
      readonly brush: string;
      readonly polygon: string;
      readonly bitmap: string;
    };
    readonly effectLabel: string;
    readonly effects: { readonly blur: string; readonly pixelate: string; readonly solid: string };
    readonly strengthLabel: string;
    readonly brushSizeLabel: string;
    readonly solidColorLabel: string;
    readonly formatLabel: string;
    readonly formatOptions: { readonly png: string; readonly jpeg: string; readonly webp: string };
    readonly autoDetectButton: string;
    readonly autoDetectFoundTemplate: string;
    readonly autoDetectNone: string;
    readonly autoDetectUnsupported: string;
    readonly addCenterMaskButton: string;
    readonly undoButton: string;
    readonly clearMasksButton: string;
    readonly compareHoldLabel: string;
    readonly regionsHeadingTemplate: string;
    readonly regionsEmpty: string;
    readonly regionItemTemplate: string;
    readonly nudgeUpAria: string;
    readonly nudgeDownAria: string;
    readonly nudgeLeftAria: string;
    readonly nudgeRightAria: string;
    readonly removeRegionAria: string;
    readonly exportButton: string;
    readonly exportingButton: string;
    readonly exportedHeading: string;
    readonly exportedSummaryTemplate: string;
    readonly downloadAgainButton: string;
    readonly canvasAria: string;
    readonly toastExported: string;
    readonly nextWorkflowLinks: readonly WorkflowNextLink[];
  };
  readonly content: {
    readonly sections: readonly {
      readonly heading: string;
      readonly paragraphs: readonly string[];
      readonly list?: readonly string[];
    }[];
    readonly howItWorksHeading: string;
    readonly howItWorks: readonly { step: number; title: string; body: string }[];
    readonly useCasesHeading: string;
    readonly useCases: readonly { title: string; body: string }[];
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
    readonly privacy: { readonly heading: string; readonly paragraphs: readonly string[] };
    readonly limitations: { readonly heading: string; readonly list: readonly string[] };
    readonly faqHeading: string;
    readonly faq: readonly { question: string; answer: string }[];
    readonly relatedWorkflowsHeading: string;
    readonly internalLinks: readonly { label: string; path: string }[];
    readonly referencesHeading: string;
    readonly references: readonly { label: string; url: string; note: string }[];
  };
}

export const BLUR_PHOTO_TRANSLATIONS: Record<AppLocale, BlurPhotoLocaleBundle> = {
  en: {
    schema: {
      name: 'AHADEX Privacy Photo Blur & Redact Tool',
      description:
        'Smart AI face contour blur (excluding hair), tap-to-isolate object redaction, and manual Photoshop-style zoom & precision loupe for JPG, PNG, and WebP photos locally in your browser.',
      browserRequirements:
        'Modern browser with HTML5 Canvas 2D, WebAssembly, and Pointer Events support',
      featureList: [
        'Local 2.8 MB BlazeFace + 468-point Face Mesh hair-excluding contours',
        'Edge-aware Click-to-Segment isolation for license plates, badges, and cards',
        'Manual Draw studio with 100%/150%/200% zoom and 2.4x touch magnifier loupe',
        'Multi-pass Blur, Pixelate Mosaic, and Opaque Solid Redact boxes',
        'Selected Mask quick inspector, nudge controls, and full-res PNG/JPG/WebP export',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Blur & Redact Photo',
    },
    hero: {
      eyebrow: HERO.eyebrow,
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Privacy Photo Blur & Redact workspace',
      steps: [
        {
          number: '1',
          title: 'AI Analyze Photo',
          detail: 'Load JPG/PNG/WebP and scan faces locally.',
        },
        {
          number: '2',
          title: 'Tap or Manual Draw',
          detail: 'Tap face/object contours or use Zoom + Loupe.',
        },
        { number: '3', title: 'Export Clean', detail: 'Flatten pixels and download safely.' },
      ],
    },
    tool: {
      dropzoneHint: 'JPG, PNG, or WebP up to 25 MB — edited locally in browser memory',
      errorTitle: 'Could not load image',
      changePhotoButton: 'Open Another Photo',
      modeLabel: 'Studio Mode',
      modes: { smartClick: 'Smart AI Click', manual: 'Manual Draw' },
      smartStatusAnalyzing: 'Analyzing photo locally (Face & Subject Detection)…',
      smartStatusFacesTemplate:
        'AI found {count} face(s) — Tap any highlighted face (hair stays untouched) or tap any object/plate to blur it.',
      smartStatusNoFaces:
        'Photo analyzed — Tap the exact object, license plate, or area you want hidden, or switch to Manual Draw.',
      smartStatusFallback:
        'Tap any object or plate to isolate & blur it automatically, or switch to Manual Draw for Box/Brush.',
      blurAllFacesButton: 'Blur All Faces',
      faceTagLabel: 'Face',
      zoomLabel: 'Zoom',
      zoomFit: 'Fit',
      loupeLabel: '2.4× Precision Loupe pops up automatically while dragging',
      selectedMaskEditLabel: 'Adjust Selected Mask',
      shrinkMaskAria: 'Tighten mask size',
      expandMaskAria: 'Expand mask size',
      shapeLabel: 'Draw Tool',
      shapes: {
        rect: 'Box',
        ellipse: 'Oval / Face',
        brush: 'Brush',
        polygon: 'Face Contour',
        bitmap: 'Smart Object',
      },
      effectLabel: 'Redaction Style',
      effects: { blur: 'Blur', pixelate: 'Pixelate', solid: 'Solid Redact' },
      strengthLabel: 'Blur / Mosaic Strength',
      brushSizeLabel: 'Brush Size',
      solidColorLabel: 'Mask Color',
      formatLabel: 'Export Format',
      formatOptions: {
        png: 'PNG (Lossless / Screenshots)',
        jpeg: 'JPEG (Compact Photo)',
        webp: 'WebP (Modern Web)',
      },
      autoDetectButton: 'Re-Analyze Photo',
      autoDetectFoundTemplate:
        'Found {count} face contour(s). Tap any face or click "Blur All Faces".',
      autoDetectNone:
        'No faces detected. Tap any object on the photo to isolate & blur it, or use Manual Draw.',
      autoDetectUnsupported: 'Tap any object on the photo or use Manual Draw tools.',
      addCenterMaskButton: 'Add Center Mask',
      undoButton: 'Undo Last',
      clearMasksButton: 'Clear All Masks',
      compareHoldLabel: 'Hold to Preview Original',
      regionsHeadingTemplate: 'Active Masks ({count})',
      regionsEmpty:
        'Tap any highlighted face or sensitive object on the photo—or switch to Manual Draw for Box & Brush.',
      regionItemTemplate: '#{index} {effect} ({shape})',
      nudgeUpAria: 'Move mask up',
      nudgeDownAria: 'Move mask down',
      nudgeLeftAria: 'Move mask left',
      nudgeRightAria: 'Move mask right',
      removeRegionAria: 'Remove mask',
      exportButton: 'Apply & Download Image',
      exportingButton: 'Flattening Pixels…',
      exportedHeading: 'Flattened Redacted Photo Ready',
      exportedSummaryTemplate:
        '{fileName} · {width}×{height} px · {regions} mask(s) baked · {size}',
      downloadAgainButton: 'Download Again',
      canvasAria: 'Interactive photo redaction canvas; drag to mask faces or sensitive text',
      toastExported: 'Redacted image downloaded cleanly.',
      nextWorkflowLinks: [
        { label: 'Verify or Strip EXIF Metadata', path: '/image-metadata-remover/' },
        { label: 'Compress Output Image', path: '/image-compressor/' },
        { label: 'Convert Photo to PDF', path: '/image-to-pdf/' },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to Blur Faces or Redact Sensitive Info in 3 Steps',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Where People Use Browser Photo Redaction Daily',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported Input & Export Formats',
      tableHeaders: {
        format: 'Format',
        mime: 'MIME Type',
        handling: 'Redaction Method',
        note: 'Best Usage',
      },
      supportedFormatsTable: SUPPORTED_FORMATS,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently Asked Questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Next Privacy & Image Tools',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Technical Standards & References',
      references: REFERENCES,
    },
  },
  bn: {
    schema: {
      name: 'AHADEX ফ্রি স্মার্ট AI ছবি ব্লার ও সেন্সর টুল',
      description:
        'সার্ভারে আপলোড না করেই ব্রাউজারে ২.৮ MB লোকাল AI দিয়ে চুল বাদে শুধু মুখের কন্ট্যুর ও ক্লিক করা বস্তু আলাদা করে ব্লার করুন, অথবা ফটোশপের মতো জুম ও লুপ ব্যবহার করুন।',
      browserRequirements: 'HTML5 Canvas 2D, WebAssembly ও Pointer Events সমর্থিত আধুনিক ব্রাউজার',
      featureList: [
        'চুল ও ব্যাকগ্রাউন্ড বাদে ৩৬-পয়েন্ট Face Mesh মুখের কন্ট্যুর ডিটেকশন',
        'যেকোনো নম্বর প্লেট, কার্ড বা বস্তুতে ক্লিক করলেই এজ-অ্যাওয়ার আলাদা মাস্ক',
        'মোবাইলের জন্য ১০০%-২০০% জুম ও ফ্লোটিং ২.৪x জুম লুপ',
        'Blur, Pixelate মোজাইক ও Solid কালো বক্স এবং মাস্ক ইনস্পেক্টর',
        'Undo, কিবোর্ড মুভ ও PNG/JPG/WebP ডাউনলোড',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'ছবি ব্লার ও রিড্যাক্ট',
    },
    hero: {
      eyebrow: ['স্মার্ট AI মুখ ও অবজেক্ট ক্লিক', 'মোবাইল জুম লুপ', 'সার্ভার আপলোড ছাড়াই'],
      h1: 'ফ্রি ছবি ব্লার ও মুখ ঝাপসা করার টুল',
      tagline:
        'ছবিতে মুখ ঝাপসা করা, গাড়ির নম্বর প্লেট বা NID-এর গোপন তথ্য ঢাকুন—সফট ব্লার, ব্রাশ ও ২-আঙুলে জুমসহ।',
      directAnswer:
        'AHADEX ছবি ব্লার ও রিড্যাক্ট টুল দিয়ে আপলোড ছাড়াই সরাসরি ব্রাউজারে মুখ ঝাপসা করা, নম্বর প্লেট মোজাইক ও স্ক্রিনশটের গোপন তথ্য সলিড বক্স দিয়ে ঢাকুন। ফুলস্ক্রিন এডিটর, ফ্রিহ্যান্ড ব্রাশ, Undo/Redo এবং Before/After তুলনাসহ সম্পূর্ণ ফ্রি।',
      trustSignals: [
        'লোকাল AI মুখ ও অবজেক্ট আইসোলেশন',
        'মোবাইল ফটোশপ জুম, লুপ ও মাস্ক এডিটর',
        'কোনো সার্ভার ফাইল আপলোড নেই',
      ],
    },
    wizard: {
      workspaceAria: 'ছবি ব্লার ও সেন্সর ওয়ার্কস্পেস',
      steps: [
        {
          number: '১',
          title: 'লোকাল AI বিশ্লেষণ',
          detail: 'JPG, PNG বা WebP নিয়ে ব্রাউজারে স্ক্যান করুন।',
        },
        {
          number: '২',
          title: 'ক্লিক বা ম্যানুয়াল ড্র',
          detail: 'মুখ/বস্তুতে ক্লিক করুন অথবা জুম+লুপ ব্যবহার করুন।',
        },
        { number: '৩', title: 'সেভ করুন', detail: 'ফ্ল্যাট করা নিরাপদ ছবি ডাউনলোড করুন।' },
      ],
    },
    tool: {
      dropzoneHint: 'JPG, PNG বা WebP (সর্বোচ্চ ২৫ MB) — সম্পূর্ণ ব্রাউজার মেমোরিতে প্রসেস হয়',
      errorTitle: 'ছবি লোড করা যায়নি',
      changePhotoButton: 'অন্য ছবি খুলুন',
      modeLabel: 'এডিট মোড',
      modes: { smartClick: 'স্মার্ট AI ক্লিক', manual: 'ম্যানুয়াল ড্র' },
      smartStatusAnalyzing: 'ছবি বিশ্লেষণ করা হচ্ছে (মুখ ও অবজেক্ট ডিটেকশন)…',
      smartStatusFacesTemplate:
        'AI {count}টি মুখ শনাক্ত করেছে — চিহ্নিত মুখে ক্লিক করলে চুল ও ব্যাকগ্রাউন্ড বাদে শুধু মুখটুকুই ব্লার হবে, অথবা যেকোনো অবজেক্টে ক্লিক করুন।',
      smartStatusNoFaces:
        'ছবি বিশ্লেষণ শেষ — যে বস্তু, নম্বর প্লেট বা অংশ গোপন রাখতে চান শুধু সেখানে ক্লিক করুন, অথবা ম্যানুয়াল ড্র ব্যবহার করুন।',
      smartStatusFallback:
        'যেকোনো বস্তু বা অংশে ক্লিক করে আলাদা করুন, অথবা ফটোশপের মতো ম্যানুয়াল ড্র (বক্স/ব্রাশ) ব্যবহার করুন।',
      blurAllFacesButton: 'সব মুখ ব্লার করুন',
      faceTagLabel: 'মুখ',
      zoomLabel: 'জুম',
      zoomFit: 'ফিট',
      loupeLabel: 'ড্র্যাগ করার সময় ২.৪x জুম লুপ স্বয়ংক্রিয়ভাবে চালু হয়',
      selectedMaskEditLabel: 'সিলেক্ট করা মাস্ক ঠিক করুন',
      shrinkMaskAria: 'মাস্ক ছোট করুন',
      expandMaskAria: 'মাস্ক বড় করুন',
      shapeLabel: 'আঁকার টুল',
      shapes: {
        rect: 'বক্স',
        ellipse: 'মুখ / ওভাল',
        brush: 'ব্রাশ',
        polygon: 'মুখের কন্ট্যুর',
        bitmap: 'স্মার্ট অবজেক্ট',
      },
      effectLabel: 'ঢাকার ধরন',
      effects: { blur: 'ব্লার (Blur)', pixelate: 'মোজাইক (Pixelate)', solid: 'সলিড বক্স' },
      strengthLabel: 'ব্লার / মোজাইকের মাত্রা',
      brushSizeLabel: 'ব্রাশের আকার',
      solidColorLabel: 'বক্সের রঙ',
      formatLabel: 'ডাউনলোড ফরম্যাট',
      formatOptions: {
        png: 'PNG (নিখুঁত স্ক্রিনশট)',
        jpeg: 'JPEG (কম সাইজ ছবি)',
        webp: 'WebP (আধুনিক ওয়েব)',
      },
      autoDetectButton: 'আবার বিশ্লেষণ করুন',
      autoDetectFoundTemplate: '{count}টি মুখ পাওয়া গেছে। মুখে ক্লিক করুন অথবা "সব মুখ ব্লার করুন" চাপুন।',
      autoDetectNone:
        'মুখ পাওয়া যায়নি। ছবির যেকোনো বস্তু বা অংশে ক্লিক করুন অথবা ম্যানুয়াল ড্র ব্যবহার করুন।',
      autoDetectUnsupported: 'যেকোনো বস্তুতে ক্লিক করুন অথবা ম্যানুয়াল বক্স/ব্রাশ টুল ব্যবহার করুন।',
      addCenterMaskButton: 'মাঝে মাস্ক যোগ করুন',
      undoButton: 'পিছনে যান (Undo)',
      clearMasksButton: 'সব মাস্ক মুছুন',
      compareHoldLabel: 'চেপে ধরে আসল দেখুন',
      regionsHeadingTemplate: 'সক্রিয় মাস্কসমূহ ({count})',
      regionsEmpty:
        'ছবির যেকোনো চিহ্নিত মুখ বা গোপন বস্তুতে ক্লিক করুন—অথবা ম্যানুয়াল ড্র দিয়ে ফটোশপের মতো আঁকুন।',
      regionItemTemplate: '#{index} {effect} ({shape})',
      nudgeUpAria: 'উপরে সরান',
      nudgeDownAria: 'নিচে সরান',
      nudgeLeftAria: 'বামে সরান',
      nudgeRightAria: 'ডানে সরান',
      removeRegionAria: 'মাস্ক মুছুন',
      exportButton: 'ব্লার প্রয়োগ ও ডাউনলোড করুন',
      exportingButton: 'পিক্সেল প্রসেস হচ্ছে…',
      exportedHeading: 'নিরাপদ ফ্ল্যাট করা ছবি প্রস্তুত',
      exportedSummaryTemplate: '{fileName} · {width}×{height} px · {regions}টি মাস্ক যুক্ত · {size}',
      downloadAgainButton: 'আবার ডাউনলোড করুন',
      canvasAria: 'ইন্টারেক্টিভ ফটো এডিটর ক্যানভাস; মুখ বা গোপন তথ্য ঢাকতে ড্র্যাগ করুন',
      toastExported: 'ব্লার করা নিরাপদ ছবি ডাউনলোড হয়েছে।',
      nextWorkflowLinks: [
        { label: 'EXIF ও GPS মেটাডাটা মুছুন', path: '/image-metadata-remover/' },
        { label: 'ছবির সাইজ কমান (Compress)', path: '/image-compressor/' },
        { label: 'ছবি থেকে PDF বানান', path: '/image-to-pdf/' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'হালকা মার্কার নয়—কেন স্থায়ী পিক্সেল ব্লার ও সলিড রিড্যাকশন জরুরি?',
          paragraphs: [
            'অনেকে ফোনের গ্যালারি থেকে হালকা ট্রান্সপারেন্ট হাইলাইটার বা খুব কম শক্তির ব্লার দিয়ে NID নম্বর, ব্যাংক অ্যাকাউন্ট বা চ্যাটের নাম ঢেকে ছবি পোস্ট করেন। কিন্তু ট্রান্সপারেন্ট দাগের নিচে অনেক সময় লেখা স্পষ্ট পড়া যায় অথবা কনট্রাস্ট বাড়ালে সংখ্যা অনুমান করা সম্ভব হয়।',
            'নিরাপদ উপায় হলো ইমেজের ভেতরের আসল RGBA পিক্সেল স্থায়ীভাবে মুছে নতুন রঙ বা ব্লার/মোজাইক পিক্সেল দিয়ে প্রতিস্থাপন করা। AHADEX ছবি ব্লার টুল আউটপুট সেভ করার আগেই Canvas পিক্সেল বাফারে আসল তথ্য সম্পূর্ণ overwritten করে ফ্ল্যাট ফাইল তৈরি করে।',
          ],
        },
        {
          heading: 'Blur, Pixelate ও Solid Redact—কোন কাজের জন্য কোনটি সেরা?',
          paragraphs: ['ছবির ধরন ও গোপনীয়তার গুরুত্ব অনুযায়ী সঠিক মোড বেছে নেওয়া উচিত:'],
          list: [
            'ব্লার (Multi-Pass Blur): জনসমাগম বা অনুষ্ঠানের ছবিতে অন্য মানুষের বা শিশুদের চেহারা নরমভাবে ঝাপসা করতে দেখতে সবচেয়ে স্বাভাবিক লাগে।',
            'মোজাইক (Pixelate): গাড়ি বা মোটরসাইকেলের নম্বর প্লেট, রাস্তার সাইনবোর্ড বা ব্র্যান্ড লোগো দ্রুত ঢেকে দেওয়ার জন্য কার্যকর।',
            'সলিড বক্স (Solid Redact): জাতীয় পরিচয়পত্র (NID), পাসপোর্ট নম্বর, মোবাইল নম্বর, OTP, QR কোড ও ব্যাংকের তথ্য ঢাকার জন্য এটিই একমাত্র শতভাগ নিরাপদ পদ্ধতি।',
          ],
        },
        {
          heading: 'স্ক্রিনশট ও ডকুমেন্ট শেয়ার করার সময় যে ভুলগুলো বিপদ ডেকে আনে',
          paragraphs: [
            'অনলাইনে প্রোডাক্ট বিক্রির ছবি বা সাপোর্ট টিকিটের স্ক্রিনশট দেওয়ার সময় শুধু কোণার দিকের নম্বর ঢেকে রাখলেও অনেক সময় QR কোড, মেটাডাটা বা প্রতিফলনে (reflection) ব্যক্তিগত তথ্য থেকে যায়।',
            'দৃশ্যমান অংশ ব্লার বা কালো বক্স দিয়ে ঢাকার পর স্মার্টফোনের ছবি হলে ফাইলটির ভেতরের অদৃশ্য EXIF ও GPS লোকেশন তথ্যও পরীক্ষা করা উচিত। আমাদের EXIF রিমুভার টুলের সাথে মিলিয়ে ব্যবহার করলে দৃশ্যমান ও অদৃশ্য—দুই স্তরের গোপনীয়তাই সুরক্ষিত থাকে।',
          ],
        },
        {
          heading: 'বাংলাদেশি ব্যবহারকারীদের নিত্যদিনের বাস্তব প্রয়োজন',
          paragraphs: [
            'অনলাইন মার্কেটপ্লেসে গাড়ি-বাইক বিক্রির ছবি থেকে নম্বর প্লেট সরানো, ফেসবুকে গ্রুপ ছবির কিছু মুখ ঝাপসা করা, কিংবা চাকরির/অফিসের ডকুমেন্টে ব্যক্তিগত ফোন ও স্বাক্ষরের অংশ ঢেকে শেয়ার করা—সবকিছুই কয়েক সেকেন্ডে করা যায়।',
            'ফ্রিল্যান্সার ও ডেভেলপাররা ক্লায়েন্টের ইনভয়েস, API কী বা ইমেইল ঠিকানা নিরাপদে আড়াল করে টিম বা ক্লায়েন্টদের সাথে শেয়ার করতে পারেন কোনো থার্ড-পার্টি ক্লাউড এডিটর ছাড়াই।',
          ],
        },
        {
          heading: 'স্মার্ট AI ক্লিক ও চুল বাদে Face Mesh ইঞ্জিন কীভাবে কাজ করে',
          paragraphs: [
            'ছবি লোড করার সাথে সাথে আপনার ডিভাইসের ব্রাউজারেই WebAssembly দিয়ে দুটি ছোট কিন্তু শক্তিশালী Apache-2.0 ONNX মডেল (BlazeFace ৪৬০ KB এবং MediaPipe Face Mesh ২.৩৫ MB) কাজ শুরু করে। এটি শুধু মুখের অবস্থানই নয়, ৩৬ পয়েন্টের নিখুঁত কন্ট্যুর বের করে যাতে মাথার চুল, টুপি বা পেছনের দৃশ্য নষ্ট না হয়ে শুধু মুখটুকুই ব্লার হয়।',
            'মুখ ছাড়া অন্য কিছু—যেমন গাড়ির নম্বর প্লেট, মোবাইল স্ক্রিন বা কার্ডে ক্লিক করলে আমাদের Sobel এজ-অ্যাওয়ার সেগমেন্টেশন ক্লিক করা অংশটির কিনারা চিনে কেবল ওই বস্তুটুকু আলাদা করে। এছাড়া ম্যানুয়াল ড্র মোডে ফটোশপের মতো ১০০%/১৫০%/২০০% জুম এবং আঙুলের বিপরীতে থাকা ২.৪x প্রিসিশন জুম লুপ পাওয়া যায়।',
          ],
        },
        {
          heading: 'সঠিক ফরম্যাট নির্বাচন ও মোবাইল ব্যবহারের টিপস',
          paragraphs: [
            'টেক্সট বা স্ক্রিনশট সেন্সর করার পর PNG ফরম্যাটে সেভ করলে আশেপাশের লেখা ঝাপসা হয় না। সাধারণ ক্যামেরা ছবির ফাইল সাইজ ছোট রাখতে JPG বা WebP বেছে নিতে পারেন।',
            'স্মার্ট ক্লিক বা ম্যানুয়াল ড্র—যেভাবেই মাস্ক তৈরি করুন না কেন, মাস্কে ক্লিক করলেই সিলেক্টেড মাস্ক ইনস্পেক্টর দিয়ে Blur/Pixelate/Solid বদলানো বা −/+ দিয়ে ছোট-বড় করা যায়, আর ভুল ক্লিকে অপ্রয়োজনীয় ডট পড়ে না।',
          ],
        },
      ],
      howItWorksHeading: '৩ ধাপে স্মার্ট AI ও ম্যানুয়াল ফটো ব্লারের নিয়ম',
      howItWorks: [
        {
          step: 1,
          title: 'ডিভাইস থেকে ছবি নিন',
          body: 'যেকোনো JPG, PNG বা WebP ছবি (২৫ MB পর্যন্ত) দিন; ব্রাউজার সাথে সাথে মুখ ও অংশ বিশ্লেষণ করবে।',
        },
        {
          step: 2,
          title: 'মুখ/বস্তুতে ক্লিক বা ম্যানুয়াল ড্র',
          body: 'স্মার্ট ক্লিক মোডে চিহ্নিত মুখ বা বস্তুতে ট্যাপ করুন, অথবা ম্যানুয়াল ড্র দিয়ে ২x জুম ও লুপ ব্যবহার করুন।',
        },
        {
          step: 3,
          title: 'মাস্ক ঠিক করে ডাউনলোড করুন',
          body: 'প্রয়োজনে আকার ও ধরন ঠিক করে ফ্ল্যাট করা নিরাপদ PNG, JPG বা WebP সেভ করুন।',
        },
      ],
      useCasesHeading: 'কোথায় এই টুলটি সবচেয়ে বেশি কাজে লাগে',
      useCases: [
        {
          title: 'সোশ্যাল মিডিয়ায় চেহারা ঝাপসা করা',
          body: 'গ্রুপ বা ইভেন্টের ছবিতে শিশু বা অপরিচিত মানুষের মুখ নরম ব্লার দিয়ে আড়াল করুন।',
        },
        {
          title: 'গাড়ি ও বাইকের নম্বর প্লেট ঢাকা',
          body: 'বিজ্ঞাপন পোস্ট করার আগে প্লেট ও বাড়ির নম্বর মোজাইক বা সলিড বক্সে ঢেকে দিন।',
        },
        {
          title: 'NID, ইনভয়েস ও চ্যাট স্ক্রিনশট',
          body: 'ব্যাংক অ্যাকাউন্ট, ফোন নম্বর ও ব্যক্তিগত মেসেজ সলিড কালো বক্স দিয়ে ঢাকুন।',
        },
        {
          title: 'অফিস ও ক্লায়েন্ট রিপোর্ট তৈরি',
          body: 'কোনো ক্লাউড অ্যাপে আপলোড ছাড়াই অভ্যন্তরীণ ডকুমেন্ট ও ইমেইল সেন্সর করুন।',
        },
      ],
      supportedFormatsHeading: 'সমর্থিত ছবির ফরম্যাট ও ব্যবহারের পরামর্শ',
      tableHeaders: {
        format: 'ফরম্যাট',
        mime: 'MIME টাইপ',
        handling: 'প্রসেসিং পদ্ধতি',
        note: 'কোথায় ভালো',
      },
      supportedFormatsTable: [
        {
          name: 'JPEG / JPG',
          mime: 'image/jpeg',
          handling: 'পূর্ণ রেজোলিউশন ব্লার ও এক্সপোর্ট',
          note: 'ক্যামেরা ও মোবাইলে তোলা ছবির জন্য উপযোগী।',
        },
        {
          name: 'PNG',
          mime: 'image/png',
          handling: 'নিখুঁত স্ক্রিনশট রিড্যাকশন',
          note: 'লেখা, ইনভয়েস ও ডকুমেন্ট স্ক্রিনশটের জন্য সেরা।',
        },
        {
          name: 'WebP',
          mime: 'image/webp',
          handling: 'হালকা ও দ্রুত ওয়েব এক্সপোর্ট',
          note: 'ওয়েবসাইট ও দ্রুত শেয়ারিংয়ের জন্য কম সাইজের আউটপুট।',
        },
      ],
      privacy: {
        heading: 'শতভাগ লোকাল প্রাইভেসি — আপনার সংবেদনশীল ছবি ব্রাউজার ছাড়ে না',
        paragraphs: [
          'যে ছবিগুলো মানুষ ব্লার করে—যেমন NID কার্ড, পাসপোর্ট, ব্যাংকের কাগজ বা পরিবারের ছবি—সেগুলোই সবচেয়ে সংবেদনশীল। তাই কোনো অনলাইন সার্ভারে সেগুলো আপলোড করা নিরাপদ নয়।',
          'AHADEX প্রাইভেসি ব্লার টুল পুরো AI বিশ্লেষণ ও পিক্সেল হিসাব-নিকাশ আপনার নিজের ডিভাইসে করে। ক্যানভাস থেকে নতুন ফাইল সেভ হওয়ায় ভেতরের পুরোনো EXIF বা GPS লোকেশন ট্যাগও বাদ পড়ে।',
        ],
      },
      limitations: {
        heading: 'গুরুত্বপূর্ণ সীমাবদ্ধতা ও নিরাপত্তার পরামর্শ',
        list: [
          'ছোট লেখা ও সংখ্যার ক্ষেত্রে সতর্কতা: পাসওয়ার্ড, কার্ড নম্বর বা NID লেখা ঢাকার জন্য হালকা Blur ব্যবহার না করে অবশ্যই Solid Redact (সলিড কালো বক্স) বেছে নিন।',
          'মেমোরি সীমা: মোবাইল ব্রাউজার স্থিতিশীল রাখতে ২৫ MB এবং ৩৬ মেগাপিক্সেল পর্যন্ত ছবি সমর্থিত।',
          'লোকাল AI মডেল: প্রথমবার স্মার্ট AI চালুর সময় AHADEX থেকেই প্রায় ২.৮ MB মডেল ক্যাশ হয়; অতি ছোট বা আড়াল করা মুখের জন্য ম্যানুয়াল ড্র ব্যবহার করা যাবে।',
          'অ্যানিমেটেড ছবি: অ্যানিমেটেড WebP বা বহু-ফ্রেম ফাইল ক্যানভাসে সিঙ্গেল স্ট্যাটিক ছবিতে রূপান্তরিত হয়।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
      faq: [
        {
          question: 'এই টুল দিয়ে ব্লার বা কালো করা অংশ কি পরে কোনো অ্যাপ দিয়ে দেখা সম্ভব?',
          answer:
            'না, কারণ এখানে ছবিতে আলাদা লেয়ার রাখা হয় না—মূল পিক্সেল বাফারের রঙ পরিবর্তন করে নতুন ফ্ল্যাট ছবি তৈরি হয়। তবুও লেখা বা সংখ্যা ঢাকার সময় সর্বোচ্চ নিরাপত্তার জন্য Solid Redact ব্যবহার করা উচিত।',
        },
        {
          question: 'স্মার্ট AI বিশ্লেষণের জন্য কি আমার ছবি কোনো সার্ভারে পাঠানো হয়?',
          answer:
            'একেবারেই না। মাত্র ২.৮ MB সাইজের BlazeFace ও Face Mesh মডেল আপনার ব্রাউজারেই WebAssembly দিয়ে চলে; কোনো ছবি বা ব্যক্তিগত তথ্য সার্ভারে যায় না।',
        },
        {
          question: 'মুখ ব্লার করলে চুল বা ব্যাকগ্রাউন্ড কীভাবে অক্ষত থাকে?',
          answer:
            'সাধারণ বড় বক্সের বদলে আমাদের Face Mesh মডেল ৩৬ পয়েন্টের নিখুঁত জ-লাইন ও কপালের কন্ট্যুর অনুসরণ করে, তাই চুল, টুপি ও আশপাশের অংশ অক্ষত রেখে শুধু মুখটুকুই ব্লার হয়।',
        },
        {
          question: 'ছবিতে ক্লিক করলেই কি অযথা ব্লার ডট পড়ে যাবে?',
          answer:
            'না। স্মার্ট ক্লিক মোডে ক্লিক করলে কেবল আপনার ক্লিক করা অবজেক্ট বা মুখ আলাদা করে ব্লার হয়, আর আগে থেকেই থাকা মাস্কে ক্লিক করলে সেটি এডিট করার জন্য সিলেক্ট হয়।',
        },
        {
          question: 'মোবাইল ফোনে ফটোশপের মতো নিখুঁত কাজ কীভাবে করা যায়?',
          answer:
            'ম্যানুয়াল ড্র মোডে ১৫০%/২০০% জুম, আঙুল চালানোর সময় কর্নারে ২.৪x জুম লুপ এবং সিলেক্টেড মাস্ক ছোট-বড় (−/+) ও সরানোর তীর বাটন পাবেন।',
        },
        {
          question: 'এক্সপোর্ট করলে ছবির GPS ও ক্যামেরা EXIF তথ্যও কি মুছে যায়?',
          answer:
            'হ্যাঁ, ব্রাউজার Canvas থেকে নতুন ফাইল তৈরি করলে পুরোনো EXIF/GPS হেডার থাকে না। আরও নিশ্চিত হতে আমাদের Image Metadata Remover দিয়ে স্ক্যান করে নিতে পারেন।',
        },
        {
          question: 'নম্বর প্লেট বা নথির জন্য Blur নাকি Solid বক্স ভালো?',
          answer:
            'মুখ বা পটভূমির জন্য Blur ও Pixelate দেখতে ভালো লাগে, আর সংখ্যা, পাসওয়ার্ড বা নথির জন্য Solid বক্স সবচেয়ে নিরাপদ।',
        },
        {
          question: 'স্ক্রিনশট সেভ করতে PNG নাকি JPG বেছে নেব?',
          answer:
            'স্ক্রিনশট ও ডকুমেন্টের স্পষ্ট লেখা অক্ষত রাখতে PNG এবং ফটো শেয়ারের জন্য ছোট ফাইলের JPG বা WebP সেরা।',
        },
      ],
      relatedWorkflowsHeading: 'পরবর্তী প্রয়োজনীয় প্রাইভেসি ও ইমেজ টুল',
      internalLinks: [
        { label: 'EXIF ও GPS মেটাডাটা মুছুন', path: '/image-metadata-remover/' },
        { label: 'ছবির সাইজ কমান (Compress)', path: '/image-compressor/' },
        { label: 'ছবির মাপ পরিবর্তন করুন', path: '/image-resizer/' },
        { label: 'ছবি থেকে PDF বানান', path: '/image-to-pdf/' },
      ],
      referencesHeading: 'প্রযুক্তিগত মানদণ্ড ও রেফারেন্স',
      references: REFERENCES,
    },
  },
  ar: {
    schema: {
      name: 'أداة AHADEX لتمويه وتغبيش الصور وطمس الوجوه والبيانات',
      description:
        'تمويه وتغبيش الصور اون لاين وطمس الوجوه ولوحات السيارات وأرقام الهوية مباشرة داخل متصفحك بدون رفع الملفات—مع فرشاة ناعمة وطبقات ومقارنة قبل وبعد.',
      browserRequirements: 'متصفح حديث يدعم HTML5 Canvas 2D و WebAssembly و Pointer Events',
      featureList: [
        'تغبيش وتضبيب الوجه مع إبقاء الشعر والخلفية حادين',
        'طمس لوحات السيارات وأرقام الهوية والرسائل في لقطات الشاشة',
        'استوديو ملء الشاشة مع تكبير بإصبعين وفرشاة ناعمة ومقابض حجم',
        'تمويه ضبابي ناعم (Blur) وبكسلة (Pixelate) وتغطية صلبة (Solid)',
        'سجل تراجع وطبقات مستقلة ومقارنة قبل وبعد وتصدير PNG/JPG/WebP',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'تمويه وتغبيش الصور',
    },
    hero: {
      eyebrow: ['تمويه وتغبيش الصور', 'طمس الوجوه والأرقام', 'دون رفع للخوادم'],
      h1: 'أداة تمويه وتغبيش الصور وطمس الوجوه مجاناً',
      tagline:
        'قم بتضبيب الوجه وطمس لوحات السيارات أو إخفاء رقم الهوية في لقطة الشاشة مباشرة من الهاتف أو الكمبيوتر.',
      directAnswer:
        'تتيح لك أداة AHADEX تمويه وتغبيش الصور وطمس الأرقام الحساسة داخل متصفحك فقط دون رفع أي ملف للخادم. استخدم التمويه الناعم أو الفرشاة أو التغطية الصلبة مع تكبير بإصبعين ومقارنة قبل وبعد وتنزيل نسخة مسطحة آمنة.',
      trustSignals: [
        'عزل ذكي لمحيط الوجه والعناصر محلياً',
        'تكبير وعدسة لمس ومُعدِّل للأقنعة',
        'دون رفع ملفات إلى الخادم',
      ],
    },
    wizard: {
      workspaceAria: 'مساحة عمل تمويه وتغطية الصور',
      steps: [
        { number: '١', title: 'تحليل محلي بالـ AI', detail: 'افتح الصورة لكشف الوجوه في جهازك.' },
        {
          number: '٢',
          title: 'انقر أو ارسم يدوياً',
          detail: 'انقر الوجه/العنصر أو استخدم التكبير والعدسة.',
        },
        { number: '٣', title: 'احفظ النتيجة', detail: 'صدّر صورة مسطحة وآمنة للمشاركة.' },
      ],
    },
    tool: {
      dropzoneHint: 'صور JPG أو PNG أو WebP حتى ٢٥ ميجابايت — تتم المعالجة داخل جهازك',
      errorTitle: 'تعذر تحميل الصورة',
      changePhotoButton: 'فتح صورة أخرى',
      modeLabel: 'وضع التعديل',
      modes: { smartClick: 'النقر الذكي AI', manual: 'رسم يدوي' },
      smartStatusAnalyzing: 'جاري تحليل الصورة محلياً (كشف الوجوه والعناصر)…',
      smartStatusFacesTemplate:
        'تم العثور على {count} وجه — انقر على أي وجه (يبقى الشعر حاداً) أو انقر على أي عنصر لعزله وتمويهه.',
      smartStatusNoFaces:
        'اكتمل التحليل — انقر على العنصر أو اللوحة المراد إخفاؤها لعزلها تلقائياً، أو انتقل للرسم اليدوي.',
      smartStatusFallback: 'انقر على أي عنصر لعزله وتمويهه أو استخدم أدوات الرسم اليدوي الدقيقة.',
      blurAllFacesButton: 'تمويه كل الوجوه',
      faceTagLabel: 'وجه',
      zoomLabel: 'تكبير',
      zoomFit: 'ملائم',
      loupeLabel: 'تظهر عدسة التكبير 2.4× تلقائياً أثناء السحب باللمس أو الفأرة',
      selectedMaskEditLabel: 'تعديل القناع المحدد',
      shrinkMaskAria: 'تصغير القناع',
      expandMaskAria: 'توسيع القناع',
      shapeLabel: 'أداة الرسم',
      shapes: {
        rect: 'مربع',
        ellipse: 'بيضاوي للوجه',
        brush: 'فرشاة حرة',
        polygon: 'محيط الوجه',
        bitmap: 'عنصر ذكي',
      },
      effectLabel: 'أسلوب الإخفاء',
      effects: { blur: 'تمويه (Blur)', pixelate: 'بكسلة (Pixelate)', solid: 'تغطية صلبة' },
      strengthLabel: 'قوة التمويه / البكسلة',
      brushSizeLabel: 'حجم الفرشاة',
      solidColorLabel: 'لون التغطية',
      formatLabel: 'صيغة الحفظ',
      formatOptions: {
        png: 'PNG (واضح للقطات الشاشة)',
        jpeg: 'JPEG (حجم مضغوط للصور)',
        webp: 'WebP (حديث وخفيف للويب)',
      },
      autoDetectButton: 'إعادة تحليل الصورة',
      autoDetectFoundTemplate:
        'تم العثور على {count} وجه. انقر على الوجه أو اضغط "تمويه كل الوجوه".',
      autoDetectNone: 'لم يتم العثور على وجوه. انقر على أي عنصر لعزله أو استخدم الرسم اليدوي.',
      autoDetectUnsupported: 'انقر على أي عنصر بالصورة أو استخدم أدوات المربع والفرشاة.',
      addCenterMaskButton: 'إضافة قناع بالوسط',
      undoButton: 'تراجع',
      clearMasksButton: 'مسح الكل',
      compareHoldLabel: 'اضغط مطولاً لمعاينة الأصل',
      regionsHeadingTemplate: 'الأقنعة النشطة ({count})',
      regionsEmpty: 'انقر على أي وجه أو عنصر حساس بالصورة، أو اختر الرسم اليدوي للتحكم الدقيق.',
      regionItemTemplate: '#{index} {effect} ({shape})',
      nudgeUpAria: 'تحريك للأعلى',
      nudgeDownAria: 'تحريك للأسفل',
      nudgeLeftAria: 'تحريك لليسار',
      nudgeRightAria: 'تحريك لليمين',
      removeRegionAria: 'حذف القناع',
      exportButton: 'تطبيق وتنزيل الصورة',
      exportingButton: 'جاري معالجة البكسلات…',
      exportedHeading: 'الصورة المعدّلة جاهزة للتنزيل',
      exportedSummaryTemplate: '{fileName} · {width}×{height} px · {regions} أقنعة مطبقة · {size}',
      downloadAgainButton: 'تنزيل مرة أخرى',
      canvasAria: 'لوحة تحرير الصور التفاعلية؛ اسحب لتمويه الوجوه أو النصوص',
      toastExported: 'تم تنزيل الصورة بعد إخفاء المناطق المحددة.',
      nextWorkflowLinks: [
        { label: 'إزالة بيانات EXIF والموقع الجغرافي', path: '/image-metadata-remover/' },
        { label: 'ضغط حجم الصورة', path: '/image-compressor/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا لا تكفي أقلام التظليل الشفافة لإخفاء المعلومات الحساسة؟',
          paragraphs: [
            'يستخدم الكثيرون قلم التمييز الشفاف في تطبيقات الهاتف لإخفاء أرقام الحسابات البنكية أو بطاقات الهوية أو أسماء المحادثات. المشكلة أن هذه الطبقات الشفافة تترك تفاصيل الأرقام قابلة للقراءة عند رفع السطوع أو التباين.',
            'الأسلوب الصحيح هو استبدال قيم بكسلات الصورة الفعلية قبل حفظ الملف. عندما تقوم بالتصدير عبر أداة AHADEX، تتم إعادة كتابة مصفوفة RGBA في ذاكرة المتصفح بتمويه متعدد التمريرات أو مربعات فسيفسائية أو لون صلب معتم بالكامل.',
          ],
        },
        {
          heading: 'الفرق بين تمويه وتغبيش الصور (Blur) والبكسلة (Pixelate) والطمس الصلب (Solid)',
          paragraphs: ['اختيار النمط الصحيح يمنحك التوازن المطلوب بين الشكل الجمالي والأمان:'],
          list: [
            'التمويه الضبابي متعدد المراحل: مثالي لإخفاء وجوه الأطفال أو المارة في الصور العامة بطريقة طبيعية ناعمة.',
            'البكسلة الفسيفسائية: ممتازة لإخفاء لوحات السيارات واللافتات المرورية والشعارات بسرعة وبمظهر منظم.',
            'التغطية الصلبة المعتمة: الخيار الأكثر أماناً لإخفاء أرقام الهوية، كلمات المرور، رموز QR، الفواتير، وأرقام الهواتف لأنها لا تترك أي نمط لوني قابل للاستنتاج.',
          ],
        },
        {
          heading: 'أخطاء شائعة تكشف البيانات الخاصة في لقطات الشاشة',
          paragraphs: [
            'أثبتت دراسات أمنية أن التمويه الخفيف فوق النصوص الصغيرة ذات الخطوط الثابتة قد يسمح أحياناً بتخمين بعض الأرقام. لذلك يُنصح دائماً باستخدام التغطية الصلبة السوداء للوثائق والبيانات المالية.',
            'بالإضافة إلى المحتوى المرئي، تحتوي صور الهواتف على بيانات EXIF المخفية وإحداثيات GPS. يمكنك بعد إخفاء الوجوه تمرير الصورة عبر أداة إزالة EXIF لدينا لضمان نظافة الملف بالكامل.',
          ],
        },
        {
          heading: 'استخدامات يومية لحماية الهوية والمستندات',
          paragraphs: [
            'يعتمد بائعو السيارات على تمويه لوحات الأرقام قبل نشر الإعلانات، كما يستخدم المعلمون وأولياء الأمور القناع البيضاوي لحماية خصوصية الطلاب قبل مشاركة صور الأنشطة المدرسية.',
            'تتيح الأداة للمبرمجين وفرق الدعم الفني حجب رموز API وعناوين البريد الإلكتروني من لقطات الشاشة الداخلية دون رفعها إلى أي موقع سحابي.',
          ],
        },
        {
          heading: 'كيف يعمل محرك النقر الذكي وعزل الوجه دون الشعر محلياً',
          paragraphs: [
            'عند فتح صورة JPG أو PNG أو WebP، تعمل نماذج WebAssembly محلياً على جهازك فقط: يحدد نموذج BlazeFace (460 كيلوبايت) الوجوه، ثم يستخرج نموذج MediaPipe Face Mesh (2.35 ميجابايت) حلقة محيطية من 36 نقطة حول الوجه فقط، بحيث يبقى الشعر والقبعات والخلفية واضحة.',
            'وعند النقر على عنصر آخر مثل لوحة سيارة أو بطاقة أو شاشة هاتف، يعزل محرك التجزئة الواعي بالحواف العنصر المنقور فقط بدلاً من وضع نقاط عشوائية. كما يوفر وضع الرسم اليدوي تكبيراً حتى 200% وعدسة مكبرة عائمة 2.4x لدقة شبيهة بتطبيقات فوتوشوب على الجوال.',
          ],
        },
        {
          heading: 'نصائح لاختيار صيغة التصدير والتحكم بالأقنعة',
          paragraphs: [
            'احفظ لقطات الشاشة والمستندات بصيغة PNG للحفاظ على وضوح النصوص المحيطة بمنطقة التغطية. أما الصور الفوتوغرافية العادية فيمكن تصديرها بصيغة JPG أو WebP لتقليل حجم الملف.',
            'يمكنك النقر على أي قناع نشط لتغيير نمطه بين التمويه والبكسلة والتغطية الصلبة، أو توسيعه وتصغيره (−/+) وتحريكه بالأسهم بدقة.',
          ],
        },
      ],
      howItWorksHeading: 'طريقة تمويه الوجوه وإخفاء البيانات في ٣ خطوات',
      howItWorks: [
        {
          step: 1,
          title: 'تحليل الصورة محلياً',
          body: 'اسحب أو اختر ملف JPG أو PNG أو WebP ليقوم المتصفح بكشف الوجوه وتجهيز العزل التلقائي.',
        },
        {
          step: 2,
          title: 'انقر الوجه/العنصر أو ارسم يدوياً',
          body: 'في النقر الذكي انقر على الوجه أو اللوحة فقط، أو بدّل للرسم اليدوي مع التكبير والعدسة.',
        },
        {
          step: 3,
          title: 'تصدير الصورة الآمنة',
          body: 'عدّل الحجم والقوة ثم نزّل الملف المسطح بصيغة PNG أو JPG أو WebP.',
        },
      ],
      useCasesHeading: 'أبرز حالات الاستخدام اليومية',
      useCases: [
        {
          title: 'حماية خصوصية الوجوه في الصور',
          body: 'موّه وجوه المارة أو أفراد العائلة بلمسة واحدة قبل النشر على الشبكات الاجتماعية.',
        },
        {
          title: 'تغطية لوحات المركبات',
          body: 'أخفِ رقم لوحة السيارة أو الدراجة قبل رفع صور البيع في الأسواق الإلكترونية.',
        },
        {
          title: 'حجب أرقام الهوية والفواتير',
          body: 'استخدم الصندوق الصلب لتغطية أرقام الهوية والحسابات البنكية والرسائل الخاصة.',
        },
        {
          title: 'لقطات الشاشة التقنية',
          body: 'امسح بيانات العملاء ومفاتيح البرمجة محلياً قبل إرفاق الصور في تقارير الأخطاء.',
        },
      ],
      supportedFormatsHeading: 'صيغ الصور المدعومة وخيارات التصدير',
      tableHeaders: {
        format: 'الصيغة',
        mime: 'نوع MIME',
        handling: 'طريقة المعالجة',
        note: 'الاستخدام الأفضل',
      },
      supportedFormatsTable: [
        {
          name: 'JPEG / JPG',
          mime: 'image/jpeg',
          handling: 'تمويه كامل وتصدير مسطح',
          note: 'مناسبة للصور الفوتوغرافية وصور الكاميرا.',
        },
        {
          name: 'PNG',
          mime: 'image/png',
          handling: 'تغطية واضحة دون فقدان تفاصيل النص',
          note: 'الأفضل للقطات الشاشة والمستندات المصورة.',
        },
        {
          name: 'WebP',
          mime: 'image/webp',
          handling: 'تصدير ويب سريع ومضغوط',
          note: 'مثالية للنشر على الويب بحجم ملف صغير.',
        },
      ],
      privacy: {
        heading: 'خصوصية كاملة داخل جهازك — صورك لا تغادر المتصفح',
        paragraphs: [
          'الصور التي تحتاج إلى تمويه تحتوي عادةً على أكثر بياناتك حساسية كبطاقات الهوية أو صور العائلة أو المحادثات الخاصة، ولذلك صُممت الأداة لتعمل محلياً داخل متصفحك فقط.',
          'بفضل تشغيل الذكاء الاصطناعي ومعالجة HTML5 Canvas محلياً، لا يتم رفع أي ملف لأي خادم خارجي، كما تسقط تلقائياً وسوم EXIF وبيانات الموقع الجغرافي المخفية.',
        ],
      },
      limitations: {
        heading: 'القيود الواضحة وأفضل الممارسات الأمنية',
        list: [
          'النصوص والأرقام الدقيقة: لإخفاء كلمات المرور أو الأرقام السرية بشكل قاطع، استخدم التغطية الصلبة (Solid Redact) بدلاً من التمويه الخفيف.',
          'سقف الذاكرة: الحد الأقصى لحجم الملف ٢٥ ميجابايت و٣٦ ميجابكسل لضمان استقرار متصفح الهاتف.',
          'نماذج الـ AI المحلية: يتم تخزين ٢.٨ ميجابايت من نماذج ONNX محلياً من AHADEX في الاستخدام الأول؛ وللوجوه الصغيرة جداً يمكن استخدام الرسم اليدوي.',
          'الصور المتحركة: تُسطّح الصور المتحركة إلى إطار ثابت واحد عند المعالجة عبر Canvas.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل يمكن لأحد إزالة التمويه واسترجاع الصورة الأصلية؟',
          answer:
            'لا تحتفظ الصورة المصدّرة بأي طبقات مخفية لأن الأداة تعدّل قيم البكسلات فعلياً وتسطّح النتيجة عبر Canvas. ولحماية الأرقام والنصوص الحساسة بأعلى درجة، اختر دائماً التغطية الصلبة.',
        },
        {
          question: 'هل تُرفع الصور إلى خادم خارجي لتحليل الوجوه بالذكاء الاصطناعي؟',
          answer:
            'لا إطلاقاً. يتم تشغيل نموذجي BlazeFace وFace Mesh (2.8 ميجابايت إجمالاً) محلياً عبر WebAssembly في متصفحك دون إرسال أي صورة عبر الشبكة.',
        },
        {
          question: 'طريقة تغبيش وتضبيب الوجه: كيف تتجنب الأداة تمويه الشعر والخلفية؟',
          answer:
            'يرسم نموذج Face Mesh حلقة دقيقة من 36 نقطة تلتزم بملامح الفك والجبهة فقط، فلا يغطي الشعر أو الخلفية.',
        },
        {
          question: 'لماذا لا تُضيف النقرة العشوائية بقع تمويه مزعجة؟',
          answer:
            'في وضع النقر الذكي تعزل الأداة حدود العنصر المنقور فقط أو تحدد القناع الموجود مسبقاً للتعديل دون إضافة بقع زائدة.',
        },
        {
          question: 'كيف أحصل على دقة شبيهة بفوتوشوب على شاشة الهاتف؟',
          answer:
            'انتقل إلى وضع الرسم اليدوي لاستخدام التكبير (150% / 200%) والعدسة المكبرة العائمة 2.4x التي تظهر في الزاوية المقابلة لإصبعك.',
        },
        {
          question: 'هل يحذف التصدير بيانات الموقع الجغرافي EXIF أيضاً؟',
          answer:
            'نعم، إعادة التصدير عبر Canvas ينتج ملفاً جديداً خالياً من ترويسات EXIF وGPS، ويمكنك التأكد أكثر باستخدام أداة إزالة بيانات EXIF لدينا.',
        },
        {
          question: 'أي صيغة حفظ أفضل للقطات الشاشة؟',
          answer:
            'اختر PNG للقطات الشاشة والوثائق للحفاظ على حدة النصوص، واختر JPG أو WebP للصور الفوتوغرافية.',
        },
        {
          question: 'هل تدعم الأداة التراجع وتعديل كل قناع على حدة؟',
          answer:
            'نعم، يمكنك التراجع أو النقر على أي قناع لتغيير نمطه وتصغيره وتكبيره وحذفه بشكل مستقل.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات خصوصية وصور متكاملة',
      internalLinks: [
        { label: 'أداة إزالة بيانات EXIF والموقع', path: '/image-metadata-remover/' },
        { label: 'ضغط الصور مع الحفاظ على الجودة', path: '/image-compressor/' },
        { label: 'تغيير أبعاد الصور', path: '/image-resizer/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
      ],
      referencesHeading: 'المعايير والمراجع التقنية',
      references: REFERENCES,
    },
  },
};
