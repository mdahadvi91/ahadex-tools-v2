/**
 * Complete EN, BN, and AR translations for AHADEX Color Picker.
 */

import type { AppLocale } from '../../i18n/config';
import type { HarmonyKind } from './types';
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
  USE_CASES,
} from './content';

export interface ColorPickerLocalePack {
  hero: {
    eyebrow: readonly [string, string, string];
    h1: string;
    tagline: string;
    directAnswer: string;
    trustSignals: readonly [string, string, string];
  };
  wizard: {
    workspaceAria: string;
    steps: readonly [string, string, string];
    stepNavAria: string;
    backBtn: string;
    nextToPaletteBtn: string;
    nextToExportBtn: string;
    startOverBtn: string;
  };
  ui: {
    step1Heading: string;
    step1Sub: string;
    activeColorLabel: string;
    hexLabel: string;
    hexInvalid: string;
    rgbHeading: string;
    hslHeading: string;
    hsvHeading: string;
    cmykHeading: string;
    eyedropperBtn: string;
    eyedropperUnsupported: string;
    photoHeading: string;
    photoSub: string;
    photoChooseBtn: string;
    photoRemoveBtn: string;
    photoDropTitle: string;
    photoClickHint: string;
    zoomLabel: string;
    zoomInAria: string;
    zoomOutAria: string;
    zoomResetLabel: string;
    loupeLabel: string;
    hoverHint: string;
    dominantHeading: string;
    photoErrorType: string;
    photoErrorSize: string;
    quickSwatchesLabel: string;
    copyBtn: string;
    copiedLabel: string;
    step2Heading: string;
    step2Sub: string;
    harmonyLabels: Record<HarmonyKind, string>;
    scaleHeading: string;
    scaleHint: string;
    wcagHeading: string;
    wcagSub: string;
    fgLabel: string;
    bgLabel: string;
    swapBtn: string;
    ratioLabel: string;
    passLabel: string;
    failLabel: string;
    aaNormalLabel: string;
    aaLargeLabel: string;
    aaaNormalLabel: string;
    aaaLargeLabel: string;
    sampleHeadline: string;
    sampleBody: string;
    step3Heading: string;
    step3Sub: string;
    exportTabCss: string;
    exportTabTailwind: string;
    exportTabJson: string;
    copyCodeBtn: string;
    downloadHeading: string;
    downloadPng: string;
    downloadSvg: string;
    downloadCss: string;
    downloadJson: string;
    previewLabel: string;
    resetBtn: string;
  };
  content: {
    sections: readonly {
      heading: string;
      paragraphs: readonly string[];
      list?: readonly string[];
    }[];
    howItWorksHeading: string;
    howItWorks: readonly { step: number; title: string; body: string }[];
    useCasesHeading: string;
    useCases: readonly { title: string; body: string }[];
    privacy: { heading: string; paragraphs: readonly string[] };
    limitations: { heading: string; list: readonly string[] };
    faqHeading: string;
    faq: readonly { question: string; answer: string }[];
    relatedWorkflowsHeading: string;
    internalLinks: readonly { label: string; path: string }[];
    referencesHeading: string;
    references: readonly { label: string; url: string; note: string }[];
  };
  schema: {
    name: string;
    description: string;
    browserRequirements: string;
    featureList: readonly string[];
    breadcrumbHome: string;
    breadcrumbTool: string;
  };
}

export const COLOR_PICKER_TRANSLATIONS: Record<AppLocale, ColorPickerLocalePack> = {
  en: {
    hero: {
      eyebrow: ['Color Studio', 'WCAG 2.2', 'Zero Uploads'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: ['HEX · RGB · HSL · CMYK', 'Photo Eyedropper', 'Free · No Watermarks'],
    },
    wizard: {
      workspaceAria: 'Interactive Hex Color Picker and WCAG Contrast Checker',
      steps: ['Pick Color', 'Harmonies & Contrast', 'Export & Download'],
      stepNavAria: 'Color Picker steps',
      backBtn: 'Back',
      nextToPaletteBtn: 'Next: Harmonies & Contrast',
      nextToExportBtn: 'Next: Export & Download',
      startOverBtn: 'Start Over',
    },
    ui: {
      step1Heading: '1. Select a Color or Sample From a Photo',
      step1Sub: 'Every color format updates live inside your browser with zero server uploads.',
      activeColorLabel: 'Selected Color',
      hexLabel: 'HEX Code',
      hexInvalid: 'Enter a valid 3- or 6-digit hex code (for example #1D4ED8 or #F60).',
      rgbHeading: 'RGB (Red, Green, Blue)',
      hslHeading: 'HSL (Hue, Saturation, Lightness)',
      hsvHeading: 'HSV / HSB',
      cmykHeading: 'CMYK (Print Estimate)',
      eyedropperBtn: 'Screen Eyedropper',
      eyedropperUnsupported: 'Screen Eyedropper requires a Chromium desktop browser.',
      photoHeading: 'Photo Eyedropper (Optional)',
      photoSub: 'Upload PNG, JPG, or WebP to click any pixel and extract 6 dominant hex colors.',
      photoChooseBtn: 'Choose Photo',
      photoRemoveBtn: 'Remove Photo',
      photoDropTitle: 'Drop a photo here or browse',
      photoClickHint: 'Zoom in, hover to inspect pixels, and click to pick the exact color.',
      zoomLabel: 'Zoom',
      zoomInAria: 'Zoom in photo',
      zoomOutAria: 'Zoom out photo',
      zoomResetLabel: 'Reset',
      loupeLabel: 'Pixel loupe',
      hoverHint: 'Hover or tap photo to inspect pixel',
      dominantHeading: '6 Dominant Colors',
      photoErrorType: 'Please upload a valid PNG, JPG, or WebP image.',
      photoErrorSize: 'Image must be 15 MB or smaller.',
      quickSwatchesLabel: 'Quick Presets',
      copyBtn: 'Copy',
      copiedLabel: 'Copied!',
      step2Heading: '2. Color Harmonies & 9-Step Scale',
      step2Sub: 'Click any swatch below to make it your active color immediately.',
      harmonyLabels: {
        complementary: 'Complementary',
        analogous: 'Analogous',
        triadic: 'Triadic',
        splitComplementary: 'Split-Complementary',
        tetradic: 'Tetradic',
      },
      scaleHeading: 'Tints & Shades Scale (50–900)',
      scaleHint: 'Balanced light-to-dark variations for backgrounds, borders, and headings.',
      wcagHeading: 'WCAG 2.2 Contrast Checker',
      wcagSub: 'Verify text legibility against W3C luminance thresholds.',
      fgLabel: 'Text Color (FG)',
      bgLabel: 'Background (BG)',
      swapBtn: 'Swap FG / BG',
      ratioLabel: 'Contrast Ratio',
      passLabel: 'PASS',
      failLabel: 'FAIL',
      aaNormalLabel: 'AA Normal (4.5:1)',
      aaLargeLabel: 'AA Large (3.0:1)',
      aaaNormalLabel: 'AAA Normal (7.0:1)',
      aaaLargeLabel: 'AAA Large (4.5:1)',
      sampleHeadline: 'Readable heading sample',
      sampleBody:
        'The quick brown fox jumps over the lazy dog. Verify body copy legibility before launch.',
      step3Heading: '3. Export Code & Download Swatch Card',
      step3Sub: 'All exports and downloads appear here after you finish reviewing your palette.',
      exportTabCss: 'CSS Variables',
      exportTabTailwind: 'Tailwind v4 @theme',
      exportTabJson: 'JSON Bundle',
      copyCodeBtn: 'Copy Code',
      downloadHeading: 'Download Files',
      downloadPng: 'Download PNG Card',
      downloadSvg: 'Download SVG Card',
      downloadCss: 'Download .css',
      downloadJson: 'Download .json',
      previewLabel: 'Final Palette Card Preview',
      resetBtn: 'Reset Color',
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How It Works',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Practical Use Cases',
      useCases: USE_CASES,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently Asked Questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Related Tools',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Standards & References',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX Hex Color Picker & Contrast Checker',
      description:
        'Free browser-based hex color picker with RGB, HSL, HSV, CMYK conversion, photo eyedropper palette extraction, WCAG 2.2 contrast checking, and CSS/Tailwind/JSON/SVG/PNG exports.',
      browserRequirements: 'Modern HTML5 Canvas browser with JavaScript enabled.',
      featureList: [
        'HEX, RGB, HSL, HSV, and CMYK real-time conversion',
        'Local photo pixel eyedropper and 6-color dominant palette extraction',
        '5 color-theory harmonies and 9-step tint-to-shade scale',
        'W3C WCAG 2.2 AA and AAA luminance contrast checker',
        'CSS variables, Tailwind v4 @theme, JSON, SVG, and PNG swatch exports',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: 'Color Picker',
    },
  },
  bn: {
    hero: {
      eyebrow: ['কালার স্টুডিও', 'WCAG 2.2', 'জিরো আপলোড'],
      h1: 'হেক্স কালার পিকার ও কনট্রাস্ট চেকার',
      tagline:
        'রঙ বাছাই করুন, ছবি থেকে প্যালেট নিন, WCAG 2.2 কনট্রাস্ট চেক করুন এবং CSS, SVG বা PNG এক্সপোর্ট করুন।',
      directAnswer:
        'AHADEX Color Picker একটি ফ্রি ব্রাউজার-ভিত্তিক হেক্স কালার পিকার ও হেক্সাডেসিমাল কালার সিলেক্টর যা সাথে সাথে HEX, RGB, HSL, HSV ও CMYK কনভার্ট করে, যেকোনো ছবি থেকে ৬টি প্রধান রঙ বের করে, ৫টি কালার হারমনি ও WCAG 2.2 AA/AAA কনট্রাস্ট চেক করে এবং শেষ ধাপে CSS, Tailwind v4, JSON, SVG ও PNG ডাউনলোড দেয়।',
      trustSignals: ['HEX · RGB · HSL · CMYK', 'ফটো আইড্রপার', 'ফ্রি · ওয়াটারমার্ক মুক্ত'],
    },
    wizard: {
      workspaceAria: 'ইন্টারেক্টিভ হেক্স কালার পিকার ও WCAG কনট্রাস্ট চেকার',
      steps: ['রঙ বাছাই', 'হারমনি ও কনট্রাস্ট', 'এক্সপোর্ট ও ডাউনলোড'],
      stepNavAria: 'কালার পিকার ধাপসমূহ',
      backBtn: 'পেছনে যান',
      nextToPaletteBtn: 'পরবর্তী: হারমনি ও কনট্রাস্ট',
      nextToExportBtn: 'পরবর্তী: এক্সপোর্ট ও ডাউনলোড',
      startOverBtn: 'নতুন করে শুরু করুন',
    },
    ui: {
      step1Heading: '১. রঙ বাছাই করুন অথবা ছবি থেকে নিন',
      step1Sub: 'সব রঙের কনভার্সন আপনার ব্রাউজারেই লাইভ চলে—সার্ভারে কোনো ফাইল আপলোড হয় না।',
      activeColorLabel: 'বাছাই করা রঙ',
      hexLabel: 'HEX কোড',
      hexInvalid: 'সঠিক ৩ বা ৬ সংখ্যার হেক্স কোড লিখুন (যেমন #1D4ED8 বা #F60)।',
      rgbHeading: 'RGB (লাল, সবুজ, নীল)',
      hslHeading: 'HSL (হিউ, স্যাচুরেশন, লাইটনেস)',
      hsvHeading: 'HSV / HSB',
      cmykHeading: 'CMYK (প্রিন্ট আনুমানিক)',
      eyedropperBtn: 'স্ক্রিন আইড্রপার',
      eyedropperUnsupported: 'স্ক্রিন আইড্রপার শুধুমাত্র ডেস্কটপ Chromium ব্রাউজারে কাজ করে।',
      photoHeading: 'ফটো আইড্রপার (অপশনাল)',
      photoSub: 'PNG, JPG বা WebP ছবি দিয়ে ক্লিক করে পিক্সেল রঙ ও ৬টি প্রধান রঙ বের করুন।',
      photoChooseBtn: 'ছবি সিলেক্ট করুন',
      photoRemoveBtn: 'ছবি মুছুন',
      photoDropTitle: 'ছবি ড্র্যাগ করে ছাড়ুন বা বেছে নিন',
      photoClickHint: 'জুম করে সঠিক পিক্সেল দেখুন ও ক্লিক করে হুবহু রঙ নিন।',
      zoomLabel: 'জুম',
      zoomInAria: 'ছবি জুম ইন করুন',
      zoomOutAria: 'ছবি জুম আউট করুন',
      zoomResetLabel: 'রিসেট',
      loupeLabel: 'পিক্সেল লুপ',
      hoverHint: 'ছবির ওপর কার্সার বা ট্যাপ করে পিক্সেল দেখুন',
      dominantHeading: '৬টি ডমিন্যান্ট রঙ',
      photoErrorType: 'অনুগ্রহ করে সঠিক PNG, JPG বা WebP ছবি দিন।',
      photoErrorSize: 'ছবির সাইজ ১৫ MB বা তার কম হতে হবে।',
      quickSwatchesLabel: 'কুইক প্রিসেট',
      copyBtn: 'কপি',
      copiedLabel: 'কপি হয়েছে!',
      step2Heading: '২. কালার হারমনি ও ৯-ধাপের স্কেল',
      step2Sub: 'যেকোনো সোয়াচে ক্লিক করলে সেটিই সাথে সাথে মূল রঙ হয়ে যাবে।',
      harmonyLabels: {
        complementary: 'কমপ্লিমেন্টারি',
        analogous: 'অ্যানালগাস',
        triadic: 'ট্রায়াডিক',
        splitComplementary: 'স্প্লিট-কমপ্লিমেন্টারি',
        tetradic: 'টেট্রাডিক',
      },
      scaleHeading: 'টিন্ট ও শেড স্কেল (50–900)',
      scaleHint: 'ব্যাকগ্রাউন্ড, বর্ডার ও হেডিংয়ের জন্য হালকা থেকে গাঢ় ৯টি শেড।',
      wcagHeading: 'WCAG 2.2 কনট্রাস্ট চেকার',
      wcagSub: 'W3C অ্যাক্সেসিবিলিটি মানদণ্ডে টেক্সট পড়া যায় কি না যাচাই করুন।',
      fgLabel: 'টেক্সটের রঙ (FG)',
      bgLabel: 'ব্যাকগ্রাউন্ড (BG)',
      swapBtn: 'রঙ অদলবদল করুন',
      ratioLabel: 'কনট্রাস্ট অনুপাত',
      passLabel: 'পাস',
      failLabel: 'ফেল',
      aaNormalLabel: 'AA সাধারণ (4.5:1)',
      aaLargeLabel: 'AA বড় (3.0:1)',
      aaaNormalLabel: 'AAA সাধারণ (7.0:1)',
      aaaLargeLabel: 'AAA বড় (4.5:1)',
      sampleHeadline: 'পরিষ্কার হেডিং উদাহরণ',
      sampleBody:
        'পাবলিশ করার আগে টেক্সট এবং ব্যাকগ্রাউন্ডের মধ্যে পর্যাপ্ত কনট্রাস্ট আছে কি না যাচাই করে নিন।',
      step3Heading: '৩. কোড এক্সপোর্ট ও সোয়াচ কার্ড ডাউনলোড',
      step3Sub: 'সব ডাউনলোড ও কপি অপশন শুধুমাত্র এই শেষ ধাপেই পাওয়া যাবে।',
      exportTabCss: 'CSS ভেরিয়েবল',
      exportTabTailwind: 'Tailwind v4 @theme',
      exportTabJson: 'JSON ডেটা',
      copyCodeBtn: 'কোড কপি করুন',
      downloadHeading: 'ফাইল ডাউনলোড করুন',
      downloadPng: 'PNG কার্ড ডাউনলোড',
      downloadSvg: 'SVG কার্ড ডাউনলোড',
      downloadCss: '.css ডাউনলোড',
      downloadJson: '.json ডাউনলোড',
      previewLabel: 'ফাইনাল প্যালেট কার্ড প্রিভিউ',
      resetBtn: 'রঙ রিসেট করুন',
    },
    content: {
      sections: [
        {
          heading: 'নির্ভুল হেক্স কালার পিকার ও মাল্টি-ফরম্যাট কনভার্টার',
          paragraphs: [
            'ওয়েব ডিজাইন, ব্র্যান্ডিং ও গ্রাফিক্সের কাজে একটি নির্ভুল হেক্স কালার পিকার (hex colour picker) অপরিহার্য। ডিজাইনাররা HSL পছন্দ করেন, ডেভেলপাররা CSS ও Tailwind-এ HEX কোড ব্যবহার করেন এবং প্রিন্টের কাজে CMYK মান প্রয়োজন হয়।',
            'ধাপ ১-এ ভিজ্যুয়াল সিলেক্টর, স্লাইডার বা সরাসরি ৩/৬ সংখ্যার HEX কোড লিখলেই HEX, RGB, HSL, HSV ও CMYK মান সাথে সাথে আপডেট হয়।',
          ],
        },
        {
          heading: 'HEX, RGB, HSL, HSV ও CMYK মডেলের ব্যবহার',
          paragraphs: [
            'একই রঙকে আলাদা কাজের জন্য ভিন্ন নোটেশনে লেখা হয়। কোন ফরম্যাট কখন কাজে লাগে তা জানলে ডিজাইন ও প্রিন্টে ভুল হয় না।',
          ],
          list: [
            'HEX (#1D4ED8): HTML, CSS, SVG ও ডিজাইন টোকেনে সবচেয়ে প্রচলিত ৬-অক্ষরের কোড।',
            'RGB (29, 78, 216): স্ক্রিনে লাল, সবুজ ও নীলের মাত্রা (০–২৫৫) প্রকাশ করে।',
            'HSL: হোভার স্টেট ও ডার্ক-মোড প্যালেট বানানোর জন্য সবচেয়ে সহজ।',
            'HSV / HSB: ফটো এডিটর ও ডিজিটাল পেইন্টিংয়ে ব্যবহৃত ব্রাইটনেস মডেল।',
            'CMYK: প্রিন্টিংয়ের জন্য আনুমানিক কালির অনুপাত (চূড়ান্ত প্রিন্টের আগে ICC প্রোফাইলে যাচাই করুন)।',
          ],
        },
        {
          heading: 'যেকোনো ছবি থেকে সরাসরি রঙ ও প্যালেট বের করুন',
          paragraphs: [
            'ব্র্যান্ড ব্যানার বা প্রোডাক্ট ছবির রঙ মেলাতে ধাপ ১-এ PNG, JPG বা WebP ছবি সিলেক্ট করুন। সব প্রসেসিং আপনার ব্রাউজারেই চলে—কোনো ছবি সার্ভারে পাঠানো হয় না।',
            'ছবির ওপর ক্লিক করলেই সেই পিক্সেলের হেক্স কোড পাওয়া যাবে এবং নিচে স্বয়ংক্রিয়ভাবে ৬টি প্রধান ডমিন্যান্ট রঙ দেখাবে।',
          ],
        },
        {
          heading: '৫টি কালার হারমনি ও ৯-ধাপের টিন্ট-শেড স্কেল',
          paragraphs: [
            'ধাপ ২-এ আপনার মূল রঙ থেকে কমপ্লিমেন্টারি, অ্যানালগাস, ট্রায়াডিক, স্প্লিট-কমপ্লিমেন্টারি ও টেট্রাডিক—এই ৫টি হারমনি তৈরি হয়।',
            'পাশাপাশি 50 থেকে 900 পর্যন্ত ৯টি হালকা ও গাঢ় শেড পাওয়া যায়, যা দিয়ে ওয়েবসাইটের ব্যাকগ্রাউন্ড, বর্ডার ও বাটন সহজেই সাজানো যায়।',
          ],
        },
        {
          heading: 'কেন WCAG 2.2 কনট্রাস্ট চেক করা জরুরি',
          paragraphs: [
            'রঙ সুন্দর হলেও টেক্সট যদি ব্যাকগ্রাউন্ডে মিশে যায়, পাঠকের পড়তে কষ্ট হয়। W3C WCAG 2.2 মানদণ্ড অনুযায়ী সাধারণ টেক্সটে কমপক্ষে ৪.৫:১ এবং বড় টেক্সটে ৩:১ কনট্রাস্ট থাকা প্রয়োজন।',
            'ধাপ ২-এ লাইভ অনুপাত এবং AA/AAA পাস বা ফেল চিহ্ন দেখে সহজেই অ্যাক্সেসিবল রঙ বাছাই করতে পারবেন।',
          ],
        },
        {
          heading: 'শেষ ধাপে পরিষ্কার ডেভেলপার এক্সপোর্ট',
          paragraphs: [
            'প্রথম পেজ পরিষ্কার রাখতে সব ডাউনলোড ও কোড এক্সপোর্ট শুধু ধাপ ৩-এ রাখা হয়েছে। CSS ভেরিয়েবল, Tailwind v4 @theme, JSON, ভেক্টর SVG ও PNG সোয়াচ কার্ড এক ক্লিকেই কপি বা ডাউনলোড করা যায়।',
          ],
        },
      ],
      howItWorksHeading: 'যেভাবে ব্যবহার করবেন',
      howItWorks: [
        {
          step: 1,
          title: 'রঙ বাছাই বা ছবি থেকে স্যাম্পল নিন',
          body: 'হেক্স সিলেক্টর, স্লাইডার বা ছবি আপলোড করে আপনার মূল রঙ নির্বাচন করুন।',
        },
        {
          step: 2,
          title: 'হারমনি ও WCAG কনট্রাস্ট যাচাই করুন',
          body: '৫টি কালার হারমনি, ৯-ধাপের স্কেল ও AA/AAA কনট্রাস্ট অনুপাত পরীক্ষা করুন।',
        },
        {
          step: 3,
          title: 'শেষ ধাপে কোড ও কার্ড ডাউনলোড করুন',
          body: 'CSS, Tailwind v4, JSON কপি করুন অথবা SVG/PNG সোয়াচ কার্ড ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'কোথায় ব্যবহার করবেন',
      useCases: [
        {
          title: 'ব্র্যান্ড ডিজাইন সিস্টেম',
          body: 'লোগোর একটি HEX কোড থেকে 50–900 পর্যন্ত পুরো কালার স্কেল তৈরি করুন।',
        },
        {
          title: 'অ্যাক্সেসিবিলিটি অডিট',
          body: 'ওয়েবসাইট লঞ্চের আগে WCAG 2.2 AA ও AAA কনট্রাস্ট যাচাই করুন।',
        },
        {
          title: 'ছবি থেকে ম্যাচিং প্যালেট',
          body: 'ব্যানার বা পোস্টারের ছবি থেকে প্রধান ৬টি রঙ বের করে নিন।',
        },
        {
          title: 'ডেভেলপার হ্যান্ডঅফ',
          body: 'Tailwind v4 @theme ও CSS ভেরিয়েবল সাথে সাথে কপি করে প্রজেক্টে ব্যবহার করুন।',
        },
      ],
      privacy: {
        heading: 'সম্পূর্ণ ব্যক্তিগত ও ব্রাউজার-ভিত্তিক প্রসেসিং',
        paragraphs: [
          'সব হেক্স কনভার্সন, ছবি থেকে রঙ নেওয়া ও সোয়াচ কার্ড তৈরি আপনার নিজের ডিভাইসেই সম্পন্ন হয়। কোনো ছবি বা প্যালেট সার্ভারে আপলোড হয় না।',
        ],
      },
      limitations: {
        heading: 'ব্যবহারিক সীমাবদ্ধতা ও পরামর্শ',
        list: [
          'CMYK মানটি গাণিতিক sRGB কনভার্সন; প্রফেশনাল অফসেট প্রিন্টের আগে প্রিন্টারের ICC প্রোফাইল দিয়ে মিলিয়ে নিন।',
          'স্ক্রিন আইড্রপার বাটনটি শুধুমাত্র আধুনিক Chromium ডেস্কটপ ব্রাউজারে কাজ করে।',
          'ট্রান্সপারেন্ট বা গ্রেডিয়েন্ট ব্যাকগ্রাউন্ডের ক্ষেত্রে কার্যকর ব্লেন্ডেড রঙ দিয়ে কনট্রাস্ট পরীক্ষা করুন।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
      faq: [
        {
          question: 'হেক্স কালার পিকার ও হেক্সাডেসিমাল কালার সিলেক্টর কি একই জিনিস?',
          answer: 'হ্যাঁ, দুটিই #RRGGBB ফরম্যাটে ওয়েব ও গ্রাফিক্সের জন্য রঙের কোড নির্বাচন করে।',
        },
        {
          question: 'আমি যে ছবি আপলোড করি তা কি সার্ভারে যায়?',
          answer: 'না, ছবি সম্পূর্ণ আপনার ব্রাউজারেই প্রসেস হয়; কখনোই কোনো সার্ভারে পাঠানো হয় না।',
        },
        {
          question: '৩ সংখ্যার শর্ট হেক্স কোড (#f60) কি কাজ করে?',
          answer: 'হ্যাঁ, #F60 বা #FF6600 উভয়ই স্বয়ংক্রিয়ভাবে কনভার্ট হয়ে সব মান আপডেট করে।',
        },
        {
          question: 'WCAG 2.2 AA ও AAA পাস করতে কত কনট্রাস্ট অনুপাত লাগে?',
          answer:
            'AA সাধারণ টেক্সটে ৪.৫:১, AA বড় টেক্সটে ৩:১, AAA সাধারণ টেক্সটে ৭:১ এবং AAA বড় টেক্সটে ৪.৫:১।',
        },
        {
          question: 'Screen Eyedropper বাটন সব ব্রাউজারে দেখা যায় না কেন?',
          answer:
            'এটি বর্তমানে Chromium-ভিত্তিক ডেস্কটপ ব্রাউজারে সমর্থিত। অন্য ব্রাউজারে ছবি আপলোড করে সরাসরি পিক্সেলে ক্লিক করুন।',
        },
        {
          question: 'CMYK মান কি অফসেট প্রিন্টের জন্য শতভাগ নির্ভুল?',
          answer:
            'এটি দ্রুত আনুমানিক হিসাব। কাগজ ও কালির ভিন্নতার কারণে চূড়ান্ত প্রিন্টের আগে ICC প্রোফাইল যাচাই করুন।',
        },
        {
          question: 'শেষ ধাপে কী কী ফরম্যাট ডাউনলোড করা যায়?',
          answer: 'CSS ভেরিয়েবল, Tailwind v4 @theme, JSON, ভেক্টর SVG কার্ড ও PNG সোয়াচ কার্ড।',
        },
        {
          question: 'এই টুল ব্যবহারে কি কোনো অ্যাকাউন্ট বা চার্জ লাগে?',
          answer: 'একদমই না—সম্পূর্ণ ফ্রি, সাইনআপ ও ওয়াটারমার্ক ছাড়াই আনলিমিটেড ব্যবহার।',
        },
      ],
      relatedWorkflowsHeading: 'সম্পর্কিত টুলস',
      internalLinks: [
        { label: 'QR কোড জেনারেটর', path: '/qr-code-generator/' },
        { label: 'ফ্যাভিকন জেনারেটর', path: '/favicon-generator/' },
        { label: 'ইমেজ কম্প্রেসর', path: '/image-compressor/' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'ব্যাকগ্রাউন্ড রিমুভার', path: '/remove-background/' },
      ],
      referencesHeading: 'মানদণ্ড ও রেফারেন্স',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX হেক্স কালার পিকার ও কনট্রাস্ট চেকার',
      description:
        'ব্রাউজারে ফ্রি হেক্স কালার পিকার: HEX, RGB, HSL, HSV, CMYK কনভার্সন, ছবি থেকে রঙ নেওয়া ও WCAG 2.2 কনট্রাস্ট চেক।',
      browserRequirements: 'HTML5 Canvas সমর্থিত আধুনিক ব্রাউজার ও JavaScript।',
      featureList: [
        'HEX, RGB, HSL, HSV ও CMYK লাইভ কনভার্সন',
        'ফটো আইড্রপার ও ৬টি ডমিন্যান্ট রঙ',
        '৫টি কালার হারমনি ও ৯-ধাপের স্কেল',
        'WCAG 2.2 AA ও AAA কনট্রাস্ট চেকার',
        'CSS, Tailwind v4, JSON, SVG ও PNG এক্সপোর্ট',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'কালার পিকার',
    },
  },
  ar: {
    hero: {
      eyebrow: ['استوديو الألوان', 'WCAG 2.2', 'دون رفع ملفات'],
      h1: 'منتقي ألوان HEX وفاحص التباين',
      tagline: 'اختر الألوان، استخرج لوحة من أي صورة، افحص تباين WCAG 2.2، وصدّر CSS أو SVG أو PNG.',
      directAnswer:
        'منتقي الألوان من AHADEX أداة مجانية تعمل داخل المتصفح لتحويل HEX وRGB وHSL وHSV وCMYK فورًا، واستخراج 6 ألوان سائدة من الصور، وإنشاء 5 تناغمات لونية وفحص تباين WCAG 2.2 AA/AAA وتصدير CSS وTailwind v4 وJSON وSVG وPNG في الخطوة الأخيرة.',
      trustSignals: ['HEX · RGB · HSL · CMYK', 'قطارة الصور', 'مجاني · بلا علامة مائية'],
    },
    wizard: {
      workspaceAria: 'منتقي ألوان HEX التفاعلي وفاحص تباين WCAG',
      steps: ['اختيار اللون', 'التناغم والتباين', 'التصدير والتحميل'],
      stepNavAria: 'خطوات منتقي الألوان',
      backBtn: 'السابق',
      nextToPaletteBtn: 'التالي: التناغم والتباين',
      nextToExportBtn: 'التالي: التصدير والتحميل',
      startOverBtn: 'البدء من جديد',
    },
    ui: {
      step1Heading: '1. اختر لونًا أو التقطه من صورة',
      step1Sub: 'جميع التحويلات تتم داخل متصفحك مباشرة دون رفع أي ملفات إلى الخوادم.',
      activeColorLabel: 'اللون المحدد',
      hexLabel: 'رمز HEX',
      hexInvalid: 'أدخل رمز HEX صحيحًا من 3 أو 6 خانات (مثل #1D4ED8 أو #F60).',
      rgbHeading: 'RGB (أحمر، أخضر، أزرق)',
      hslHeading: 'HSL (تدرج، تشبع، إضاءة)',
      hsvHeading: 'HSV / HSB',
      cmykHeading: 'CMYK (تقدير الطباعة)',
      eyedropperBtn: 'قطارة الشاشة',
      eyedropperUnsupported: 'قطارة الشاشة متوفرة في متصفحات Chromium على الحاسوب.',
      photoHeading: 'قطارة الصور (اختياري)',
      photoSub: 'ارفع صورة PNG أو JPG أو WebP للنقر على أي بكسل واستخراج 6 ألوان سائدة.',
      photoChooseBtn: 'اختر صورة',
      photoRemoveBtn: 'إزالة الصورة',
      photoDropTitle: 'اسحب صورة إلى هنا أو تصفح',
      photoClickHint: 'كبّر الصورة ومرّر فوقها لفحص البكسل ثم انقر لالتقاط اللون بدقة.',
      zoomLabel: 'التكبير',
      zoomInAria: 'تكبير الصورة',
      zoomOutAria: 'تصغير الصورة',
      zoomResetLabel: 'إعادة ضبط',
      loupeLabel: 'مكبّر البكسل',
      hoverHint: 'مرّر أو المس الصورة لمعاينة البكسل',
      dominantHeading: 'أبرز 6 ألوان سائدة',
      photoErrorType: 'يرجى رفع صورة PNG أو JPG أو WebP صالحة.',
      photoErrorSize: 'يجب أن يكون حجم الصورة 15 ميجابايت أو أقل.',
      quickSwatchesLabel: 'ألوان سريعة',
      copyBtn: 'نسخ',
      copiedLabel: 'تم النسخ!',
      step2Heading: '2. التناغمات اللونية وتدرّج 50–900',
      step2Sub: 'انقر على أي عينة لاعتمادها كلونك الأساسي فورًا.',
      harmonyLabels: {
        complementary: 'متكامل',
        analogous: 'متجاور',
        triadic: 'ثلاثي',
        splitComplementary: 'متكامل منقسم',
        tetradic: 'رباعي',
      },
      scaleHeading: 'سلّم التدرجات (50–900)',
      scaleHint: 'درجات متوازنة من الفاتح إلى الداكن للخلفيات والحدود والعناوين.',
      wcagHeading: 'فاحص تباين WCAG 2.2',
      wcagSub: 'تحقق من وضوح النصوص وفق معايير الإضاءة من W3C.',
      fgLabel: 'لون النص (FG)',
      bgLabel: 'الخلفية (BG)',
      swapBtn: 'تبديل الألوان',
      ratioLabel: 'نسبة التباين',
      passLabel: 'ناجح',
      failLabel: 'راسب',
      aaNormalLabel: 'AA عادي (4.5:1)',
      aaLargeLabel: 'AA كبير (3.0:1)',
      aaaNormalLabel: 'AAA عادي (7.0:1)',
      aaaLargeLabel: 'AAA كبير (4.5:1)',
      sampleHeadline: 'نموذج عنوان واضح',
      sampleBody: 'تحقق من وضوح النص الأساسي على الخلفية المختارة قبل نشر التصميم.',
      step3Heading: '3. تصدير الكود وتحميل بطاقة الألوان',
      step3Sub: 'تظهر جميع خيارات النسخ والتحميل هنا في الخطوة الأخيرة فقط.',
      exportTabCss: 'متغيرات CSS',
      exportTabTailwind: 'Tailwind v4 @theme',
      exportTabJson: 'ملف JSON',
      copyCodeBtn: 'نسخ الكود',
      downloadHeading: 'تحميل الملفات',
      downloadPng: 'تحميل بطاقة PNG',
      downloadSvg: 'تحميل بطاقة SVG',
      downloadCss: 'تحميل .css',
      downloadJson: 'تحميل .json',
      previewLabel: 'معاينة بطاقة الألوان النهائية',
      resetBtn: 'إعادة ضبط',
    },
    content: {
      sections: [
        {
          heading: 'منتقي ألوان HEX دقيق ومحوّل شامل للصيغ',
          paragraphs: [
            'يُعد منتقي ألوان HEX أداة أساسية لكل مصمم ويب ومطوّر واجهات. يتطلب التصميم الرقمي التبديل السلس بين HEX وRGB وHSL للويب، وHSV لبرامج التحرير، وCMYK للتحضير الطباعي.',
            'عند اختيار لون أو كتابة رمز من 3 أو 6 خانات في الخطوة 1 تتحدّث جميع القيم الأخرى لحظيًا داخل متصفحك.',
          ],
        },
        {
          heading: 'الفرق بين أنظمة الألوان HEX وRGB وHSL وHSV وCMYK',
          paragraphs: ['فهم استخدام كل نموذج يمنع الأخطاء عند تسليم الألوان بين الشاشات والطباعة.'],
          list: [
            'HEX (#1D4ED8): الصيغة القياسية المختصرة في HTML وCSS وSVG.',
            'RGB: مزيج الأحمر والأخضر والأزرق للشاشات الرقمية.',
            'HSL: الأسهل لبناء حالات التمرير والأوضاع الداكنة.',
            'HSV / HSB: شائع في تطبيقات تعديل الصور والرسم الرقمي.',
            'CMYK: تقدير تقريبي لأحبار الطباعة قبل المطابقة بملف ICC.',
          ],
        },
        {
          heading: 'استخراج الألوان السائدة مباشرة من أي صورة',
          paragraphs: [
            'ارفع صورة PNG أو JPG أو WebP في الخطوة 1 لتحليلها محليًا بالكامل دون إرسالها إلى أي خادم. انقر على أي بكسل لالتقاط لونه فورًا واستعرض أبرز 6 ألوان سائدة.',
          ],
        },
        {
          heading: 'خمسة تناغمات لونية وتدرّج 50–900',
          paragraphs: [
            'في الخطوة 2 يولّد المحرك تلقائيًا المخططات المتكاملة والمتجاورة والثلاثية والمنقسمة والرباعية، إضافةً إلى سلّم من 9 درجات لتصميم الواجهات المتناسقة.',
          ],
        },
        {
          heading: 'أهمية فحص تباين WCAG 2.2 لسهولة القراءة',
          paragraphs: [
            'تشترط معايير W3C WCAG 2.2 نسبة تباين لا تقل عن 4.5:1 للنص العادي و3:1 للنص الكبير لضمان وضوح القراءة لجميع المستخدمين.',
          ],
        },
        {
          heading: 'تصدير نظيف للمطوّرين في الخطوة الأخيرة فقط',
          paragraphs: [
            'تتجمع جميع خيارات النسخ والتحميل في الخطوة 3: متغيرات CSS وTailwind v4 @theme وملف JSON وبطاقات SVG وPNG جاهزة للمشاركة.',
          ],
        },
      ],
      howItWorksHeading: 'كيف تعمل الأداة',
      howItWorks: [
        {
          step: 1,
          title: 'اختر لونًا أو التقطه من صورة',
          body: 'حدد اللون عبر المنتقي أو أدخل كود HEX أو انقر على صورة.',
        },
        {
          step: 2,
          title: 'افحص التناغمات والتباين',
          body: 'استعرض 5 مخططات لونية واختبر معايير WCAG 2.2 AA وAAA.',
        },
        {
          step: 3,
          title: 'صدّر وحمّل في الخطوة الأخيرة',
          body: 'انسخ CSS/Tailwind/JSON أو حمّل بطاقة الألوان بصيغة SVG أو PNG.',
        },
      ],
      useCasesHeading: 'استخدامات عملية',
      useCases: [
        {
          title: 'أنظمة التصميم والهوية',
          body: 'حوّل لون الشعار إلى سلّم كامل من 50 إلى 900.',
        },
        {
          title: 'تدقيق إمكانية الوصول',
          body: 'تحقق من نسب WCAG 2.2 قبل إطلاق الموقع.',
        },
        {
          title: 'مطابقة الصور والتصاميم',
          body: 'استخرج 6 ألوان متناسقة من أي صورة محليًا.',
        },
        {
          title: 'تسليم الكود للمطوّرين',
          body: 'انسخ كتل Tailwind v4 ومتغيرات CSS في ثوانٍ.',
        },
      ],
      privacy: {
        heading: 'خصوصية كاملة ومعالجة محلية دون رفع ملفات',
        paragraphs: [
          'تُنفَّذ جميع عمليات تحويل الألوان وتحليل الصور وتصدير البطاقات داخل ذاكرة متصفحك فقط دون تخزين أي بيانات.',
        ],
      },
      limitations: {
        heading: 'ملاحظات وحدود عملية',
        list: [
          'قيم CMYK تقريبية؛ استخدم ملف تعريف ICC للمطابع الاحترافية.',
          'قطارة الشاشة متوفرة حاليًا في متصفحات Chromium على سطح المكتب.',
          'اختبر الخلفيات الشفافة أو المتدرجة باستخدام اللون الفعلي الممزوج.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل يختلف منتقي ألوان HEX عن محدد الألوان السداسي العشري؟',
          answer: 'لا، كلاهما يصف نفس الأداة التي تنتج رمز #RRGGBB للاستخدام في الويب والتصميم.',
        },
        {
          question: 'هل تُرفع صوري إلى أي خادم؟',
          answer: 'لا، تتم معالجة الصور واستخراج الألوان محليًا بالكامل داخل متصفحك.',
        },
        {
          question: 'هل تدعم الأداة أكواد HEX المختصرة مثل #f60؟',
          answer: 'نعم، تتحول تلقائيًا إلى 6 خانات وتحدّث جميع القيم الأخرى.',
        },
        {
          question: 'ما نسبة التباين المطلوبة لمعيار WCAG 2.2؟',
          answer: '4.5:1 للنص العادي AA، و3:1 للنص الكبير AA، و7:1 للنص العادي AAA.',
        },
        {
          question: 'لماذا لا تظهر قطارة الشاشة في كل متصفح؟',
          answer:
            'واجهة EyeDropper API مدعومة حاليًا في متصفحات Chromium على الحاسوب؛ يمكنك دائمًا استخدام قطارة الصور.',
        },
        {
          question: 'هل قيم CMYK دقيقة تمامًا للطباعة؟',
          answer: 'هي تحويل رياضي تقريبي؛ راجع المطبعة بملف ICC للأعمال الحساسة.',
        },
        {
          question: 'ما الصيغ المتاحة في الخطوة الأخيرة؟',
          answer: 'CSS وTailwind v4 @theme وJSON وبطاقات SVG وPNG.',
        },
        {
          question: 'هل الأداة مجانية بالكامل؟',
          answer: 'نعم، بلا تسجيل أو علامة مائية أو حدود للاستخدام.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات ذات صلة',
      internalLinks: [
        { label: 'مولد رمز QR', path: '/qr-code-generator/' },
        { label: 'مولد الأيقونات Favicon', path: '/favicon-generator/' },
        { label: 'ضاغط الصور', path: '/image-compressor/' },
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'إزالة الخلفية', path: '/remove-background/' },
      ],
      referencesHeading: 'المعايير والمراجع',
      references: REFERENCES,
    },
    schema: {
      name: 'منتقي ألوان HEX وفاحص التباين من AHADEX',
      description:
        'أداة مجانية لتحويل HEX وRGB وHSL وHSV وCMYK واستخراج الألوان من الصور وفحص تباين WCAG 2.2.',
      browserRequirements: 'متصفح حديث يدعم HTML5 Canvas وJavaScript.',
      featureList: [
        'تحويل فوري بين HEX وRGB وHSL وHSV وCMYK',
        'قطارة صور واستخراج 6 ألوان سائدة محليًا',
        '5 تناغمات لونية وسلّم 50–900',
        'فحص تباين WCAG 2.2 AA وAAA',
        'تصدير CSS وTailwind v4 وJSON وSVG وPNG',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'منتقي الألوان',
    },
  },
};
