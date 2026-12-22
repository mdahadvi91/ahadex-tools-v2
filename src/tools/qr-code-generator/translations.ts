/**
 * Complete EN, BN, and AR RTL translations for AHADEX QR Code Generator.
 */

import type { AppLocale } from '../../i18n/config';
import type { BadgeCardStyle, BadgePreset, QrPayloadType } from './types';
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

export interface QrToolTranslation {
  hero: {
    eyebrow: readonly [string, string, string];
    h1: string;
    tagline: string;
    directAnswer: string;
    trustSignals: readonly [string, string, string];
  };
  wizard: {
    workspaceAria: string;
  };
  ui: {
    previewHeading: string;
    previewBadgeMode: string;
    previewStandaloneMode: string;
    previewEmptyTitle: string;
    previewEmptyHint: string;
    dragHint: string;
    encodedPreviewLabel: string;
    bytesUnit: string;
    scannableGood: string;
    contrastWarning: string;
    copyImageBtn: string;
    copiedLabel: string;
    downloadHeading: string;
    downloadPng: string;
    downloadJpg: string;
    downloadWebp: string;
    downloadSvg: string;
    resetFields: string;
    step1Heading: string;
    step1Sub: string;
    photoDropTitle: string;
    photoDropHint: string;
    photoChooseBtn: string;
    photoRemoveBtn: string;
    photoErrorType: string;
    photoErrorSize: string;
    badgeControlsHeading: string;
    positionLabel: string;
    presets: Record<BadgePreset, string>;
    sizeLabel: string;
    marginLabel: string;
    radiusLabel: string;
    cardStyleLabel: string;
    cardStyles: Record<BadgeCardStyle, string>;
    captionLabel: string;
    captionPlaceholder: string;
    step2Heading: string;
    step2Sub: string;
    payloadLabels: Record<QrPayloadType, string>;
    step3Heading: string;
    step4Heading: string;
    fgLabel: string;
    bgLabel: string;
    quietZoneLabel: string;
    ecLabel: string;
    exportSizeLabel: string;
    fields: {
      urlLabel: string;
      urlPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      waPhoneLabel: string;
      waMessageLabel: string;
      waMessagePlaceholder: string;
      textLabel: string;
      textPlaceholder: string;
      emailToLabel: string;
      emailToPlaceholder: string;
      emailSubjectLabel: string;
      emailBodyLabel: string;
      smsPhoneLabel: string;
      smsMessageLabel: string;
      wifiSsidLabel: string;
      wifiSsidPlaceholder: string;
      wifiPasswordLabel: string;
      wifiEncryptionLabel: string;
      wifiEncWpa: string;
      wifiEncWep: string;
      wifiEncNone: string;
      wifiHiddenLabel: string;
      vcardNameLabel: string;
      vcardOrgLabel: string;
      vcardTitleLabel: string;
      vcardPhoneLabel: string;
      vcardEmailLabel: string;
      vcardWebsiteLabel: string;
      vcardAddressLabel: string;
      locLatLabel: string;
      locLngLabel: string;
      locLabelField: string;
      locLabelPlaceholder: string;
      evtTitleLabel: string;
      evtStartLabel: string;
      evtEndLabel: string;
      evtLocationLabel: string;
      evtDescLabel: string;
      socialPlatformLabel: string;
      socialHandleLabel: string;
      upiIdLabel: string;
      upiIdPlaceholder: string;
      upiNameLabel: string;
      upiAmountLabel: string;
      upiNoteLabel: string;
    };
    errors: {
      required: string;
      invalidUrl: string;
      invalidPhone: string;
      invalidEmail: string;
      invalidWifi: string;
      invalidLocation: string;
      invalidEvent: string;
      invalidUpi: string;
      tooLong: string;
      renderFailed: string;
    };
  };
  schema: {
    name: string;
    description: string;
    howToName: string;
    browserRequirements: string;
    breadcrumbHome: string;
    breadcrumbTool: string;
    featureList: readonly string[];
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
}

export const QR_CODE_GENERATOR_TRANSLATIONS: Record<AppLocale, QrToolTranslation> = {
  en: {
    hero: {
      eyebrow: ['100% Free', 'Zero Uploads', 'Live Photo Badge'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: DIRECT_ANSWER,
      trustSignals: [
        '12 real-world QR payloads',
        'Drag badge to any side of photo',
        'PNG, JPG, WebP & vector SVG',
      ],
    },
    wizard: {
      workspaceAria: 'QR Code Generator interactive workspace',
    },
    ui: {
      previewHeading: 'Live QR Preview',
      previewBadgeMode: 'Photo Badge Mode',
      previewStandaloneMode: 'Standalone QR Mode',
      previewEmptyTitle: 'Enter details below to generate your live QR code',
      previewEmptyHint: 'Pick a payload like Phone, Link, WhatsApp, or Wi-Fi and start typing.',
      dragHint: 'Drag the QR badge anywhere on the photo or click a side preset below.',
      encodedPreviewLabel: 'Encoded payload preview',
      bytesUnit: 'bytes',
      scannableGood: 'High contrast · Scannable',
      contrastWarning: 'Low contrast (< 4:1) — darken dots or lighten card for reliable scanning.',
      copyImageBtn: 'Copy Image',
      copiedLabel: 'Copied!',
      downloadHeading: 'Download',
      downloadPng: 'Download PNG',
      downloadJpg: 'Download JPG',
      downloadWebp: 'Download WebP',
      downloadSvg: 'Download SVG',
      resetFields: 'Reset fields',
      step1Heading: '1. Photo Select (Optional)',
      step1Sub: 'Add a photo to place the QR code as a badge on top. Skip to generate only the QR.',
      photoDropTitle: 'Drop a photo here or browse',
      photoDropHint: 'PNG, JPG, or WebP up to 15 MB · Never uploaded',
      photoChooseBtn: 'Select Photo',
      photoRemoveBtn: 'Remove Photo (QR Only)',
      photoErrorType: 'Please choose a PNG, JPG, or WebP image file.',
      photoErrorSize: 'Image exceeds the 15 MB browser limit. Compress it first and try again.',
      badgeControlsHeading: 'Badge Position & Style',
      positionLabel: 'Place badge on any side or corner',
      presets: {
        'top-left': 'Top Left',
        'top-center': 'Top Center',
        'top-right': 'Top Right',
        'middle-left': 'Middle Left',
        center: 'Center',
        'middle-right': 'Middle Right',
        'bottom-left': 'Bottom Left',
        'bottom-center': 'Bottom Center',
        'bottom-right': 'Bottom Right',
      },
      sizeLabel: 'Badge size',
      marginLabel: 'Edge margin',
      radiusLabel: 'Corner radius',
      cardStyleLabel: 'Badge card',
      cardStyles: {
        'solid-white': 'Solid White',
        'soft-glass': 'Soft White',
        minimal: 'Minimal',
      },
      captionLabel: 'Optional caption',
      captionPlaceholder: 'e.g. Scan Me',
      step2Heading: '2. Choose QR Purpose (Payload)',
      step2Sub: 'Select what your QR code should open or share when scanned.',
      payloadLabels: {
        url: 'Website Link',
        phone: 'Phone Number',
        whatsapp: 'WhatsApp',
        text: 'Plain Text',
        email: 'Email',
        sms: 'SMS',
        wifi: 'Wi-Fi',
        vcard: 'Contact vCard',
        location: 'Map Location',
        event: 'Calendar Event',
        social: 'Social Profile',
        upi: 'Payment / UPI',
      },
      step3Heading: '3. Enter Details',
      step4Heading: '4. Colors, Quiet Zone & Quality',
      fgLabel: 'QR dots color',
      bgLabel: 'Background color',
      quietZoneLabel: 'Quiet zone',
      ecLabel: 'Error correction',
      exportSizeLabel: 'Export resolution',
      fields: {
        urlLabel: 'Website URL',
        urlPlaceholder: 'https://ahadex.online',
        phoneLabel: 'Phone number',
        phonePlaceholder: '+971507975837',
        waPhoneLabel: 'WhatsApp number (with country code)',
        waMessageLabel: 'Pre-filled message (optional)',
        waMessagePlaceholder: 'Hello! I scanned your QR code.',
        textLabel: 'Text or note',
        textPlaceholder: 'Type any text, code, or instructions...',
        emailToLabel: 'Recipient email',
        emailToPlaceholder: 'name@example.com',
        emailSubjectLabel: 'Subject (optional)',
        emailBodyLabel: 'Message (optional)',
        smsPhoneLabel: 'SMS phone number',
        smsMessageLabel: 'SMS text (optional)',
        wifiSsidLabel: 'Wi-Fi network name (SSID)',
        wifiSsidPlaceholder: 'MyHomeWiFi',
        wifiPasswordLabel: 'Password',
        wifiEncryptionLabel: 'Security type',
        wifiEncWpa: 'WPA / WPA2 / WPA3',
        wifiEncWep: 'WEP',
        wifiEncNone: 'No password (Open)',
        wifiHiddenLabel: 'Hidden network',
        vcardNameLabel: 'Full name *',
        vcardOrgLabel: 'Company / Organization',
        vcardTitleLabel: 'Job title',
        vcardPhoneLabel: 'Phone number',
        vcardEmailLabel: 'Email address',
        vcardWebsiteLabel: 'Website URL',
        vcardAddressLabel: 'Address',
        locLatLabel: 'Latitude (-90 to 90)',
        locLngLabel: 'Longitude (-180 to 180)',
        locLabelField: 'Place label (optional)',
        locLabelPlaceholder: 'Office Entrance',
        evtTitleLabel: 'Event title *',
        evtStartLabel: 'Start date & time *',
        evtEndLabel: 'End date & time',
        evtLocationLabel: 'Location',
        evtDescLabel: 'Description',
        socialPlatformLabel: 'Platform',
        socialHandleLabel: 'Username or full profile URL',
        upiIdLabel: 'UPI ID (VPA) *',
        upiIdPlaceholder: 'merchant@bank',
        upiNameLabel: 'Payee name',
        upiAmountLabel: 'Amount in INR (optional)',
        upiNoteLabel: 'Payment note (optional)',
      },
      errors: {
        required: 'Please fill in the required field to generate a live QR code.',
        invalidUrl: 'Enter a valid website link (e.g. https://example.com).',
        invalidPhone: 'Enter a valid phone number (4 to 16 digits, optional leading +).',
        invalidEmail: 'Enter a valid email address (e.g. name@example.com).',
        invalidWifi: 'Enter the Wi-Fi password, or choose “No password (Open)”.',
        invalidLocation: 'Latitude must be -90..90 and longitude must be -180..180.',
        invalidEvent: 'Please choose a valid event end date & time.',
        invalidUpi: 'Enter a valid UPI ID (name@bank) and positive amount if provided.',
        tooLong: 'This payload is too large for a reliable QR code (max 2,200 bytes).',
        renderFailed: 'Could not render the QR code in this browser. Try shorter text.',
      },
    },
    schema: {
      name: 'AHADEX QR Code Generator',
      description: DIRECT_ANSWER,
      howToName: 'How to Create a QR Code or Photo QR Badge',
      browserRequirements: 'Modern browser with HTML5 Canvas and JavaScript enabled.',
      breadcrumbHome: 'Home',
      breadcrumbTool: 'QR Code Generator',
      featureList: [
        '12 real-world QR payloads including Link, Phone, WhatsApp, Text, Email, SMS, Wi-Fi, vCard, Location, Event, Social, and UPI',
        'Optional photo upload placing a movable scannable QR badge over any image',
        'Drag-and-drop plus 9 one-click side and corner badge presets',
        'Live instant preview with contrast ratio warning and encoded payload check',
        'Exports PNG, JPG, WebP, and SVG locally with zero uploads or watermarks',
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How It Works',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Popular Use Cases',
      useCases: USE_CASES,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently Asked Questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Related Tools',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Technical References',
      references: REFERENCES,
    },
  },
  bn: {
    hero: {
      eyebrow: ['১০০% ফ্রি', 'জিরো আপলোড', 'ফটো ব্যাজ QR'],
      h1: 'QR কোড জেনারেটর',
      tagline: '১২টি কাজের জন্য আসল QR কোড বানান—আলাদাভাবে অথবা যেকোনো ছবির ওপর ব্যাজ হিসেবে।',
      directAnswer:
        'AHADEX QR কোড জেনারেটর দিয়ে লিংক, ফোন নম্বর, WhatsApp, টেক্সট, ইমেইল, SMS, Wi-Fi, vCard কন্টাক্ট, ম্যাপ লোকেশন, ক্যালেন্ডার ইভেন্ট, সোশ্যাল প্রোফাইল ও UPI পেমেন্টের আসল স্ক্যানযোগ্য QR কোড সরাসরি ব্রাউজারেই তৈরি করুন—কোনো আপলোড ছাড়াই।',
      trustSignals: [
        '১২ ধরনের আসল QR পেলোড',
        'ছবির যেকোনো পাশে ব্যাজ বসান',
        'PNG, JPG, WebP ও SVG ডাউনলোড',
      ],
    },
    wizard: {
      workspaceAria: 'QR কোড জেনারেটর ওয়ার্কস্পেস',
    },
    ui: {
      previewHeading: 'লাইভ QR প্রিভিউ',
      previewBadgeMode: 'ফটো ব্যাজ মোড',
      previewStandaloneMode: 'শুধু QR মোড',
      previewEmptyTitle: 'লাইভ QR দেখতে নিচে তথ্য লিখুন',
      previewEmptyHint: 'লিংক, ফোন নম্বর, WhatsApp বা Wi-Fi বেছে নিয়ে টাইপ শুরু করুন।',
      dragHint: 'ছবির ওপর QR ব্যাজ ড্র্যাগ করে যেকোনো পাশে নিন অথবা নিচের ৯টি বাটন ব্যবহার করুন।',
      encodedPreviewLabel: 'QR-এ সংরক্ষিত আসল ডেটা',
      bytesUnit: 'বাইট',
      scannableGood: 'ভালো কনট্রাস্ট · স্ক্যানযোগ্য',
      contrastWarning: 'কনট্রাস্ট কম (< ৪:১) — সহজে স্ক্যানের জন্য গাঢ় ডট ও হালকা ব্যাকগ্রাউন্ড রাখুন।',
      copyImageBtn: 'ইমেজ কপি',
      copiedLabel: 'কপি হয়েছে!',
      downloadHeading: 'ডাউনলোড',
      downloadPng: 'PNG ডাউনলোড',
      downloadJpg: 'JPG ডাউনলোড',
      downloadWebp: 'WebP ডাউনলোড',
      downloadSvg: 'SVG ডাউনলোড',
      resetFields: 'রিসেট করুন',
      step1Heading: '১. ছবি সিলেক্ট করুন (অপশনাল)',
      step1Sub: 'ছবি দিলে তার ওপরে QR কোড ব্যাজ হিসেবে বসবে। না দিলে শুধু QR কোড তৈরি হবে।',
      photoDropTitle: 'ছবি এখানে ছাড়ুন বা বেছে নিন',
      photoDropHint: 'PNG, JPG বা WebP (সর্বোচ্চ ১৫ MB) · সার্ভারে আপলোড হয় না',
      photoChooseBtn: 'ছবি সিলেক্ট করুন',
      photoRemoveBtn: 'ছবি সরান (শুধু QR)',
      photoErrorType: 'দয়া করে PNG, JPG বা WebP ছবি নির্বাচন করুন।',
      photoErrorSize: 'ছবিটি ১৫ MB সীমার বেশি। আগে কমপ্রেস করে চেষ্টা করুন।',
      badgeControlsHeading: 'ব্যাজের অবস্থান ও স্টাইল',
      positionLabel: 'ছবির যেকোনো পাশে বা কোণায় বসান',
      presets: {
        'top-left': 'উপরে বামে',
        'top-center': 'উপরে মাঝে',
        'top-right': 'উপরে ডানে',
        'middle-left': 'মাঝে বামে',
        center: 'ঠিক মাঝে',
        'middle-right': 'মাঝে ডানে',
        'bottom-left': 'নিচে বামে',
        'bottom-center': 'নিচে মাঝে',
        'bottom-right': 'নিচে ডানে',
      },
      sizeLabel: 'ব্যাজের সাইজ',
      marginLabel: 'পাশের দূরত্ব',
      radiusLabel: 'কোণার গোলাকৃতি',
      cardStyleLabel: 'ব্যাজ কার্ড',
      cardStyles: {
        'solid-white': 'সলিড সাদা',
        'soft-glass': 'হালকা সাদা',
        minimal: 'মিনিমাল',
      },
      captionLabel: 'ক্যাপশন (অপশনাল)',
      captionPlaceholder: 'যেমন: Scan Me',
      step2Heading: '২. QR কী কাজের জন্য? (পেলোড)',
      step2Sub: 'স্ক্যান করলে কী খুলবে বা শেয়ার হবে তা বেছে নিন।',
      payloadLabels: {
        url: 'ওয়েবসাইট লিংক',
        phone: 'ফোন নম্বর',
        whatsapp: 'WhatsApp',
        text: 'সাধারণ টেক্সট',
        email: 'ইমেইল',
        sms: 'SMS',
        wifi: 'Wi-Fi',
        vcard: 'কন্টাক্ট vCard',
        location: 'ম্যাপ লোকেশন',
        event: 'ক্যালেন্ডার ইভেন্ট',
        social: 'সোশ্যাল প্রোফাইল',
        upi: 'পেমেন্ট / UPI',
      },
      step3Heading: '৩. তথ্য লিখুন',
      step4Heading: '৪. রঙ, মার্জিন ও কোয়ালিটি',
      fgLabel: 'QR ডটের রঙ',
      bgLabel: 'ব্যাকগ্রাউন্ড রঙ',
      quietZoneLabel: 'কোয়ায়েট জোন',
      ecLabel: 'এরর কারেকশন',
      exportSizeLabel: 'ডাউনলোড সাইজ',
      fields: {
        urlLabel: 'ওয়েবসাইট URL',
        urlPlaceholder: 'https://ahadex.online',
        phoneLabel: 'ফোন নম্বর',
        phonePlaceholder: '+971507975837',
        waPhoneLabel: 'WhatsApp নম্বর (কান্ট্রি কোডসহ)',
        waMessageLabel: 'আগে থেকে লেখা মেসেজ (অপশনাল)',
        waMessagePlaceholder: 'হ্যালো! আমি আপনার QR স্ক্যান করেছি।',
        textLabel: 'টেক্সট বা নোট',
        textPlaceholder: 'যেকোনো লেখা, কোড বা নির্দেশনা লিখুন...',
        emailToLabel: 'প্রাপকের ইমেইল',
        emailToPlaceholder: 'name@example.com',
        emailSubjectLabel: 'বিষয় (অপশনাল)',
        emailBodyLabel: 'মেসেজ (অপশনাল)',
        smsPhoneLabel: 'SMS ফোন নম্বর',
        smsMessageLabel: 'SMS লেখা (অপশনাল)',
        wifiSsidLabel: 'Wi-Fi নেটওয়ার্কের নাম (SSID)',
        wifiSsidPlaceholder: 'MyHomeWiFi',
        wifiPasswordLabel: 'পাসওয়ার্ড',
        wifiEncryptionLabel: 'সিকিউরিটি টাইপ',
        wifiEncWpa: 'WPA / WPA2 / WPA3',
        wifiEncWep: 'WEP',
        wifiEncNone: 'পাসওয়ার্ড নেই (Open)',
        wifiHiddenLabel: 'হিডেন নেটওয়ার্ক',
        vcardNameLabel: 'পূর্ণ নাম *',
        vcardOrgLabel: 'প্রতিষ্ঠান / কোম্পানি',
        vcardTitleLabel: 'পদবি',
        vcardPhoneLabel: 'ফোন নম্বর',
        vcardEmailLabel: 'ইমেইল ঠিকানা',
        vcardWebsiteLabel: 'ওয়েবসাইট',
        vcardAddressLabel: 'ঠিকানা',
        locLatLabel: 'Latitude (-90 থেকে 90)',
        locLngLabel: 'Longitude (-180 থেকে 180)',
        locLabelField: 'জায়গার নাম (অপশনাল)',
        locLabelPlaceholder: 'অফিসের গেট',
        evtTitleLabel: 'ইভেন্টের নাম *',
        evtStartLabel: 'শুরুর তারিখ ও সময় *',
        evtEndLabel: 'শেষের তারিখ ও সময়',
        evtLocationLabel: 'স্থান',
        evtDescLabel: 'বিস্তারিত',
        socialPlatformLabel: 'প্ল্যাটফর্ম',
        socialHandleLabel: 'ইউজারনেম বা পুরো প্রোফাইল লিংক',
        upiIdLabel: 'UPI আইডি (VPA) *',
        upiIdPlaceholder: 'merchant@bank',
        upiNameLabel: 'প্রাপকের নাম',
        upiAmountLabel: 'টাকার পরিমাণ (INR, অপশনাল)',
        upiNoteLabel: 'পেমেন্ট নোট (অপশনাল)',
      },
      errors: {
        required: 'লাইভ QR তৈরি করতে প্রয়োজনীয় ঘরটি পূরণ করুন।',
        invalidUrl: 'একটি সঠিক ওয়েবসাইট লিংক লিখুন (যেমন https://example.com)।',
        invalidPhone: 'সঠিক ফোন নম্বর দিন (৪ থেকে ১৬ ডিজিট, চাইলে শুরুতে +)।',
        invalidEmail: 'সঠিক ইমেইল ঠিকানা লিখুন।',
        invalidWifi: 'Wi-Fi পাসওয়ার্ড দিন অথবা “পাসওয়ার্ড নেই (Open)” সিলেক্ট করুন।',
        invalidLocation: 'Latitude -90..90 এবং Longitude -180..180 এর মধ্যে হতে হবে।',
        invalidEvent: 'সঠিক শেষের তারিখ ও সময় বেছে নিন।',
        invalidUpi: 'সঠিক UPI আইডি (name@bank) এবং পরিমাণ দিলে ধনাত্মক সংখ্যা লিখুন।',
        tooLong: 'এই ডেটা খুব বড় (সর্বোচ্চ ২,২০০ বাইট)। লেখা ছোট করুন।',
        renderFailed: 'এই ব্রাউজারে QR তৈরি করা যায়নি। লেখা ছোট করে চেষ্টা করুন।',
      },
    },
    schema: {
      name: 'AHADEX QR কোড জেনারেটর',
      description:
        'লিংক, ফোন নম্বর, WhatsApp, Wi-Fi, vCard, SMS, ইমেইল, লোকেশন, ইভেন্ট, সোশ্যাল প্রোফাইল ও UPI-এর জন্য ফ্রি ব্রাউজার-ভিত্তিক QR কোড ও ফটো ব্যাজ জেনারেটর।',
      howToName: 'কীভাবে QR কোড বা ফটো ব্যাজ QR বানাবেন',
      browserRequirements: 'HTML5 Canvas ও JavaScript সমর্থিত আধুনিক ব্রাউজার।',
      breadcrumbHome: 'হোম',
      breadcrumbTool: 'QR কোড জেনারেটর',
      featureList: [
        'লিংক, ফোন, WhatsApp, টেক্সট, ইমেইল, SMS, Wi-Fi, vCard, লোকেশন, ইভেন্ট, সোশ্যাল ও UPI-সহ ১২টি QR পেলোড',
        'ছবি আপলোড করলে ছবির ওপরে ড্র্যাগ-যোগ্য স্ক্যানিং ব্যাজ হিসেবে QR কোড বসানো যায়',
        '৯টি দ্রুত পজিশন প্রিসেট ও রিয়েল-টাইম লাইভ প্রিভিউ',
        'কনট্রাস্ট চেকসহ PNG, JPG, WebP ও ভেক্টর SVG এক্সপোর্ট',
      ],
    },
    content: {
      sections: [
        {
          heading: 'এক টুলে শুধু QR কোড এবং ফটো ব্যাজ QR—দুটোই',
          paragraphs: [
            'অনেক QR টুল কেবল সাধারণ সাদা-কালো QR দেয় অথবা ছবির ওপর QR বসাতে অ্যাকাউন্ট খুলতে ও ফাইল আপলোড করতে বাধ্য করে। AHADEX QR কোড জেনারেটরে পুরো কাজটিই আপনার ব্রাউজারে সম্পূর্ণ গোপনীয়তার সাথে সম্পন্ন হয়।',
            'প্রথমে চাইলে যেকোনো প্রোডাক্ট ছবি, পোস্টার, ফ্লায়ার বা মেনু কার্ড বেছে নিন—সাথে সাথেই আপনার QR কোডটি ছবির ওপরে একটি পরিষ্কার স্ক্যানযোগ্য ব্যাজ হিসেবে বসে যাবে। মাউস বা আঙুল দিয়ে টেনে অথবা ৯টি পজিশন বাটনে ক্লিক করে ছবির যেকোনো পাশে ব্যাজটি বসাতে পারবেন। ছবি না দিলে কেবল পরিষ্কার QR কোডটিই তৈরি হবে।',
          ],
        },
        {
          heading: 'দৈনন্দিন কাজের সবচেয়ে বেশি ব্যবহৃত ১২টি QR পেলোড',
          paragraphs: [
            'একসাথে অনেক ইনপুট দেখিয়ে জটিল না করে, আপনি যে পেলোডটি সিলেক্ট করবেন শুধু তার প্রয়োজনীয় ঘরগুলোই নিচে দেখাবে। আর কিছু লেখার সাথে সাথেই উপরের লাইভ প্রিভিউতে আসল QR কোড আপডেট হয়ে যাবে।',
          ],
          list: [
            'ওয়েবসাইট লিংক (URL): যেকোনো সাইট বা ডিজিটাল মেনুর জন্য।',
            'ফোন নম্বর (tel:): স্ক্যান করলেই সরাসরি ডায়ালার খুলবে।',
            'WhatsApp (wa.me): প্রস্তুত মেসেজসহ সরাসরি চ্যাট শুরু করার জন্য।',
            'সাধারণ টেক্সট: কুপন কোড, নোট বা অফলাইন নির্দেশনা।',
            'ইমেইল (mailto:): প্রাপক, বিষয় ও মেসেজসহ ইমেইল ড্রাফট।',
            'SMS: নির্দিষ্ট নম্বরে দ্রুত টেক্সট মেসেজ।',
            'Wi-Fi: পাসওয়ার্ড টাইপ না করেই অতিথিদের কানেক্ট করানোর জন্য।',
            'কন্টাক্ট vCard 3.0: নাম, কোম্পানি, ফোন ও ইমেইল এক স্ক্যানে ফোনে সেভ।',
            'ম্যাপ লোকেশন (geo:): GPS কোঅর্ডিনেট ও স্থানের নাম।',
            'ক্যালেন্ডার ইভেন্ট (VEVENT): অনুষ্ঠানের সময়, স্থান ও বিবরণ।',
            'সোশ্যাল প্রোফাইল: Instagram, Facebook, YouTube, TikTok ও আরও অনেক কিছু।',
            'UPI পেমেন্ট: নাম, আইডি, পরিমাণ ও নোটসহ পেমেন্ট QR কোড।',
          ],
        },
        {
          heading: 'সহজে স্ক্যান করার জন্য দরকারি টিপস',
          paragraphs: [
            'QR কোডের চারপাশে সাদা মার্জিন (Quiet Zone) এবং গাঢ় ডট ও হালকা ব্যাকগ্রাউন্ডের মধ্যে ভালো কনট্রাস্ট থাকা জরুরি। আমাদের টুল স্বয়ংক্রিয়ভাবে কনট্রাস্ট ৪:১-এর নিচে নামলে সতর্কতা দেখায়। প্রিন্ট করার আগে দুটি ভিন্ন ফোনে একবার টেস্ট স্ক্যান করে নিন।',
          ],
        },
      ],
      howItWorksHeading: 'যেভাবে ব্যবহার করবেন',
      howItWorks: [
        {
          step: 1,
          title: 'অপশনাল ছবি বেছে নিন',
          body: 'ছবির ওপরে QR ব্যাজ বসাতে PNG, JPG বা WebP ছবি সিলেক্ট করুন। শুধু QR চাইলে এই ধাপটি এড়িয়ে যান।',
        },
        {
          step: 2,
          title: 'পেলোড বেছে তথ্য লিখুন',
          body: '১২টি পেলোডের মধ্য থেকে প্রয়োজনীয়টি বেছে নিয়ে নিচের ইনপুট ঘরে নম্বর, লিংক বা তথ্য দিন।',
        },
        {
          step: 3,
          title: 'পজিশন ঠিক করে ডাউনলোড করুন',
          body: 'ব্যাজটি ছবির যেকোনো পাশে বসান, সাইজ ও রঙ ঠিক করুন এবং PNG, JPG, WebP বা SVG ফরম্যাটে ডাউনলোড করুন।',
        },
      ],
      useCasesHeading: 'কোথায় ব্যবহার করবেন',
      useCases: [
        {
          title: 'পোস্টার ও প্রোডাক্ট ব্যানার',
          body: 'পণ্যের ছবি বা ফ্লায়ারের কোণায় WhatsApp বা ওয়েবসাইট QR ব্যাজ বসিয়ে সরাসরি শেয়ার করুন।',
        },
        {
          title: 'ক্যাফে ও অফিসের গেস্ট Wi-Fi',
          body: 'নিরাপদ Wi-Fi QR তৈরি করে প্রিন্ট রাখুন যাতে সবাই সহজে যুক্ত হতে পারে।',
        },
        {
          title: 'ভিজিটিং কার্ড ও কন্টাক্ট শেয়ার',
          body: 'vCard 3.0 দিয়ে পুরো যোগাযোগের তথ্য এক স্ক্যানেই ফোনে সেভ করান।',
        },
        {
          title: 'দোকান ও অনলাইন পেমেন্ট',
          body: 'UPI পেমেন্ট QR তৈরি করে কাস্টমারের কাছ থেকে ঝামেলা ছাড়া পেমেন্ট নিন।',
        },
      ],
      privacy: {
        heading: 'সম্পূর্ণ গোপনীয়তা ও স্থায়ী QR কোড',
        paragraphs: [
          'আপনার ছবি, ফোন নম্বর, Wi-Fi পাসওয়ার্ড বা UPI আইডি কোনো সার্ভারে পাঠানো হয় না—সবকিছু ব্রাউজারেই প্রসেস হয়।',
          'এগুলো স্ট্যাটিক QR কোড হওয়ায় কোনো মেয়াদ শেষ হয় না, ওয়াটারমার্ক থাকে না এবং স্ক্যান করার সময় কোনো রিডাইরেক্ট বিজ্ঞাপন আসে না।',
        ],
      },
      limitations: {
        heading: 'সীমাবদ্ধতা ও প্রয়োজনীয় তথ্য',
        list: [
          'স্ট্যাটিক QR কোড প্রিন্ট করার পর ভেতরের লিংক বা নম্বর বদলানো যায় না—নতুন করে বানাতে হবে।',
          'খুব বড় ডেটা (২,২০০ বাইটের বেশি) দিলে গ্রিড ঘন হয়ে যায় এবং পুরনো ক্যামেরায় স্ক্যান হতে সময় নিতে পারে।',
          'ছবিসহ SVG এক্সপোর্টে ছবিটি SVG ফাইলের ভেতরে এমবেড থাকে; সম্পূর্ণ ভেক্টর প্রিন্টের জন্য ছবি ছাড়া SVG নিন।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
      faq: [
        {
          question: 'আমার ছবি বা QR তথ্য কি কোনো সার্ভারে আপলোড হয়?',
          answer:
            'না। সবকিছু ১০০% আপনার ব্রাউজারেই তৈরি হয়। কোনো ছবি, নম্বর বা পাসওয়ার্ড বাইরে যায় না।',
        },
        {
          question: 'ছবির ওপরে QR ব্যাজ কীভাবে বসাবো?',
          answer:
            'প্রথম ধাপে PNG, JPG বা WebP ছবি সিলেক্ট করলেই QR কোডটি ছবির ওপরে ব্যাজ হয়ে বসবে। তারপর ড্র্যাগ করে বা ৯টি বাটনে ক্লিক করে যেকোনো পাশে নিতে পারবেন।',
        },
        {
          question: 'ছবি সিলেক্ট না করলে কী হবে?',
          answer:
            'ছবি ছাড়া শুধুমাত্র পরিষ্কার QR কোড তৈরি হবে, যা PNG, JPG, WebP বা SVG-তে ডাউনলোড করা যাবে।',
        },
        {
          question: 'কোন কোন কাজের জন্য QR বানানো যাবে?',
          answer:
            'ওয়েবসাইট লিংক, ফোন নম্বর, WhatsApp, টেক্সট, ইমেইল, SMS, Wi-Fi, vCard কন্টাক্ট, ম্যাপ লোকেশন, ইভেন্ট, সোশ্যাল প্রোফাইল ও UPI পেমেন্ট।',
        },
        {
          question: 'এই QR কোডগুলোর মেয়াদ কি শেষ হয়ে যাবে?',
          answer: 'না। এগুলো সরাসরি স্ট্যাটিক QR কোড—কোনো সাবস্ক্রিপশন বা মেয়াদ নেই।',
        },
        {
          question: 'রঙিন বা ফটো ব্যাজ QR প্রিন্ট করার আগে কী খেয়াল রাখব?',
          answer:
            'ডট ও ব্যাকগ্রাউন্ডের কনট্রাস্ট ৪:১-এর বেশি রাখুন, সাদা কার্ড চালু রাখুন এবং প্রিন্টের আগে দুটি ফোনে টেস্ট স্ক্যান করুন।',
        },
        {
          question: 'Wi-Fi পাসওয়ার্ডে স্পেশাল ক্যারেক্টার থাকলে কি কাজ করবে?',
          answer:
            'হ্যাঁ। আমাদের এনকোডার স্বয়ংক্রিয়ভাবে সেমিকোলন, কমা, কোলন ও ব্যাকস্ল্যাশ সঠিকভাবে এস্কেপ করে যাতে iPhone ও Android ক্যামেরা সহজে কানেক্ট হয়।',
        },
        {
          question: 'প্রিন্ট নাকি সোশ্যাল মিডিয়ার জন্য কোন ফরম্যাট সেরা?',
          answer:
            'শুধু QR প্রিন্ট করার জন্য SVG, ফটো ব্যাজ পোস্টার ও মেনুর জন্য হাই-রেজোলিউশন PNG (1024/2048 px) এবং ওয়েবসাইটে ব্যবহারের জন্য WebP সেরা।',
        },
      ],
      relatedWorkflowsHeading: 'সংশ্লিষ্ট টুলসমূহ',
      internalLinks: [
        { label: 'ইমেজ কমপ্রেসর', path: '/image-compressor/' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'ইমেজ টু PDF', path: '/image-to-pdf/' },
        { label: 'মেটাডেটা রিমুভার', path: '/image-metadata-remover/' },
        { label: 'ফ্যাভিকন জেনারেটর', path: '/favicon-generator/' },
      ],
      referencesHeading: 'প্রযুক্তিগত রেফারেন্স',
      references: REFERENCES,
    },
  },
  ar: {
    hero: {
      eyebrow: ['مجاني 100%', 'دون رفع ملفات', 'شارة فوق الصورة'],
      h1: 'مولد رمز QR',
      tagline: 'أنشئ رموز QR حقيقية لـ 12 استخدامًا يوميًا—بشكل مستقل أو كشارة فوق أي صورة.',
      directAnswer:
        'يتيح لك مولد رمز QR من AHADEX إنشاء رموز QR قابلة للمسح مباشرة في متصفحك للروابط والهاتف وواتساب والنص والبريد الإلكتروني وSMS وWi-Fi وبطاقة vCard والموقع والفعاليات والشبكات الاجتماعية ودفع UPI، دون رفع أي ملفات إلى الخادم.',
      trustSignals: [
        '12 نوع محتوى QR عملي',
        'اسحب الشارة إلى أي جهة في الصورة',
        'تصدير PNG وJPG وWebP وSVG',
      ],
    },
    wizard: {
      workspaceAria: 'مساحة عمل مولد رمز QR',
    },
    ui: {
      previewHeading: 'معاينة QR المباشرة',
      previewBadgeMode: 'وضع الشارة على الصورة',
      previewStandaloneMode: 'وضع QR المستقل',
      previewEmptyTitle: 'أدخل البيانات بالأسفل لإنشاء رمز QR مباشر',
      previewEmptyHint: 'اختر نوع المحتوى مثل رقم هاتف أو رابط أو واتساب أو Wi-Fi وابدأ الكتابة.',
      dragHint: 'اسحب شارة QR إلى أي مكان على الصورة أو اختر أحد أزرار المواضع التسعة أدناه.',
      encodedPreviewLabel: 'البيانات المرمّزة داخل QR',
      bytesUnit: 'بايت',
      scannableGood: 'تباين ممتاز · قابل للمسح',
      contrastWarning: 'تباين منخفض (< 4:1) — اجعل النقاط أغمق أو الخلفية أفتح لمسح موثوق.',
      copyImageBtn: 'نسخ الصورة',
      copiedLabel: 'تم النسخ!',
      downloadHeading: 'تحميل',
      downloadPng: 'تحميل PNG',
      downloadJpg: 'تحميل JPG',
      downloadWebp: 'تحميل WebP',
      downloadSvg: 'تحميل SVG',
      resetFields: 'إعادة تعيين',
      step1Heading: '1. اختيار صورة (اختياري)',
      step1Sub: 'أضف صورة لوضع رمز QR كشارة فوقها، أو اتركها فارغة لإنشاء رمز QR فقط.',
      photoDropTitle: 'أفلت صورة هنا أو اختر ملفًا',
      photoDropHint: 'PNG أو JPG أو WebP حتى 15 ميجابايت · لا تُرفع لأي خادم',
      photoChooseBtn: 'اختر صورة',
      photoRemoveBtn: 'إزالة الصورة (QR فقط)',
      photoErrorType: 'يرجى اختيار صورة بصيغة PNG أو JPG أو WebP.',
      photoErrorSize: 'حجم الصورة يتجاوز حد 15 ميجابايت. اضغطها أولًا ثم أعد المحاولة.',
      badgeControlsHeading: 'موضع وشكل الشارة',
      positionLabel: 'ضع الشارة في أي جهة أو زاوية',
      presets: {
        'top-left': 'أعلى اليسار',
        'top-center': 'أعلى الوسط',
        'top-right': 'أعلى اليمين',
        'middle-left': 'وسط اليسار',
        center: 'المنتصف',
        'middle-right': 'وسط اليمين',
        'bottom-left': 'أسفل اليسار',
        'bottom-center': 'أسفل الوسط',
        'bottom-right': 'أسفل اليمين',
      },
      sizeLabel: 'حجم الشارة',
      marginLabel: 'الهامش من الحافة',
      radiusLabel: 'استدارة الزوايا',
      cardStyleLabel: 'خلفية الشارة',
      cardStyles: {
        'solid-white': 'أبيض مصمت',
        'soft-glass': 'أبيض شفاف',
        minimal: 'مبسّط',
      },
      captionLabel: 'عنوان اختياري',
      captionPlaceholder: 'مثال: امسح هنا',
      step2Heading: '2. اختر نوع محتوى QR',
      step2Sub: 'حدد الإجراء الذي سيحدث عند مسح الرمز بالكاميرا.',
      payloadLabels: {
        url: 'رابط موقع',
        phone: 'رقم هاتف',
        whatsapp: 'واتساب',
        text: 'نص عادي',
        email: 'بريد إلكتروني',
        sms: 'رسالة SMS',
        wifi: 'شبكة Wi-Fi',
        vcard: 'بطاقة vCard',
        location: 'موقع خريطة',
        event: 'فعالية تقويم',
        social: 'حساب اجتماعي',
        upi: 'دفع / UPI',
      },
      step3Heading: '3. أدخل البيانات',
      step4Heading: '4. الألوان والهامش والجودة',
      fgLabel: 'لون نقاط QR',
      bgLabel: 'لون الخلفية',
      quietZoneLabel: 'المنطقة الهادئة',
      ecLabel: 'تصحيح الأخطاء',
      exportSizeLabel: 'دقة التصدير',
      fields: {
        urlLabel: 'رابط الموقع (URL)',
        urlPlaceholder: 'https://ahadex.online',
        phoneLabel: 'رقم الهاتف',
        phonePlaceholder: '+971507975837',
        waPhoneLabel: 'رقم واتساب (مع رمز الدولة)',
        waMessageLabel: 'رسالة جاهزة (اختياري)',
        waMessagePlaceholder: 'مرحبًا! قمت بمسح رمز QR الخاص بك.',
        textLabel: 'النص أو الملاحظة',
        textPlaceholder: 'اكتب أي نص أو كود أو تعليمات...',
        emailToLabel: 'البريد الإلكتروني للمستلم',
        emailToPlaceholder: 'name@example.com',
        emailSubjectLabel: 'الموضوع (اختياري)',
        emailBodyLabel: 'نص الرسالة (اختياري)',
        smsPhoneLabel: 'رقم الهاتف للرسالة',
        smsMessageLabel: 'نص SMS (اختياري)',
        wifiSsidLabel: 'اسم شبكة Wi-Fi (SSID)',
        wifiSsidPlaceholder: 'MyHomeWiFi',
        wifiPasswordLabel: 'كلمة المرور',
        wifiEncryptionLabel: 'نوع الحماية',
        wifiEncWpa: 'WPA / WPA2 / WPA3',
        wifiEncWep: 'WEP',
        wifiEncNone: 'بدون كلمة مرور (مفتوحة)',
        wifiHiddenLabel: 'شبكة مخفية',
        vcardNameLabel: 'الاسم الكامل *',
        vcardOrgLabel: 'الشركة / المؤسسة',
        vcardTitleLabel: 'المسمى الوظيفي',
        vcardPhoneLabel: 'رقم الهاتف',
        vcardEmailLabel: 'البريد الإلكتروني',
        vcardWebsiteLabel: 'الموقع الإلكتروني',
        vcardAddressLabel: 'العنوان',
        locLatLabel: 'خط العرض Latitude (-90 إلى 90)',
        locLngLabel: 'خط الطول Longitude (-180 إلى 180)',
        locLabelField: 'اسم المكان (اختياري)',
        locLabelPlaceholder: 'مدخل المكتب',
        evtTitleLabel: 'عنوان الفعالية *',
        evtStartLabel: 'وقت البدء *',
        evtEndLabel: 'وقت الانتهاء',
        evtLocationLabel: 'المكان',
        evtDescLabel: 'الوصف',
        socialPlatformLabel: 'المنصة',
        socialHandleLabel: 'اسم المستخدم أو الرابط الكامل',
        upiIdLabel: 'معرّف UPI (VPA) *',
        upiIdPlaceholder: 'merchant@bank',
        upiNameLabel: 'اسم المستفيد',
        upiAmountLabel: 'المبلغ بعملة INR (اختياري)',
        upiNoteLabel: 'ملاحظة الدفع (اختياري)',
      },
      errors: {
        required: 'يرجى تعبئة الحقل المطلوب لإنشاء رمز QR مباشر.',
        invalidUrl: 'أدخل رابط موقع صحيحًا (مثال: https://example.com).',
        invalidPhone: 'أدخل رقم هاتف صحيحًا (من 4 إلى 16 رقمًا، مع + اختيارية).',
        invalidEmail: 'أدخل عنوان بريد إلكتروني صحيحًا.',
        invalidWifi: 'أدخل كلمة مرور Wi-Fi أو اختر "بدون كلمة مرور".',
        invalidLocation: 'يجب أن يكون خط العرض بين -90 و90 وخط الطول بين -180 و180.',
        invalidEvent: 'يرجى اختيار وقت انتهاء صحيح للفعالية.',
        invalidUpi: 'أدخل معرّف UPI صحيحًا ومبلغًا موجبًا عند الحاجة.',
        tooLong: 'البيانات طويلة جدًا لرمز QR موثوق (الحد الأقصى 2200 بايت).',
        renderFailed: 'تعذر إنشاء رمز QR في هذا المتصفح. جرّب نصًا أقصر.',
      },
    },
    schema: {
      name: 'مولد رمز QR من AHADEX',
      description:
        'أداة مجانية تعمل محليًا في المتصفح لإنشاء رموز QR حقيقية لـ 12 استخدامًا، مع خيار وضع الرمز كشارة فوق أي صورة دون رفع ملفات.',
      howToName: 'كيفية إنشاء رمز QR أو شارة QR فوق صورة',
      browserRequirements: 'متصفح حديث يدعم HTML5 Canvas وJavaScript.',
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: 'مولد رمز QR',
      featureList: [
        '12 نوع محتوى عملي: رابط، هاتف، واتساب، نص، بريد، SMS، Wi-Fi، vCard، موقع، فعالية، اجتماعي، وUPI',
        'وضع رمز QR كشارة متحركة فوق أي صورة مع السحب والإفلات',
        '9 مواضع جاهزة لكل الجهات والزوايا مع معاينة فورية',
        'تصدير PNG وJPG وWebP وSVG محليًا دون علامات مائية',
      ],
    },
    content: {
      sections: [
        {
          heading: 'أداة واحدة لرمز QR المستقل وشارة QR فوق الصور',
          paragraphs: [
            'تُجبرك كثير من الأدوات إما على رمز مربع بسيط أو على إنشاء حساب ورفع صورك الخاصة لوضع رمز QR على تصميم. يحافظ مولد رمز QR من AHADEX على كل شيء سريعًا ومحليًا 100% داخل متصفحك.',
            'ابدأ باختيار صورة اختيارية مثل ملصق منتج أو دعوة فعالية أو قائمة طعام ليظهر الرمز فورًا كشارة واضحة قابلة للمسح فوق الصورة. اسحب الشارة بحرية أو اختر أيًا من الأزرار التسعة لوضعها في الزاوية أو الحافة المناسبة. وإذا لم تختر صورة، تحصل على رمز QR مستقل وجاهز للتحميل.',
          ],
        },
        {
          heading: 'أكثر 12 نوع محتوى QR استخدامًا في الحياة اليومية',
          paragraphs: [
            'عند اختيار نوع المحتوى تظهر فقط الحقول المطلوبة لهذا النوع، وتُحدَّث المعاينة العلوية فورًا برمز QR حقيقي قابل للمسح عبر كاميرات iOS وAndroid.',
          ],
          list: [
            'رابط موقع (URL): لتحويل الزوار إلى صفحتك أو قائمتك الرقمية فورًا.',
            'رقم هاتف (tel:): لفتح تطبيق الاتصال مباشرة بمسحة واحدة.',
            'واتساب (wa.me): لبدء محادثة واتساب مع رسالة ترحيب اختيارية.',
            'نص عادي: للملاحظات والأكواد والتعليمات دون إنترنت.',
            'بريد إلكتروني (mailto:): لفتح رسالة جاهزة بالمستلم والموضوع والمحتوى.',
            'رسالة SMS: لتجهيز رسالة نصية إلى رقم محدد.',
            'شبكة Wi-Fi: لربط الضيوف بالشبكة دون كتابة كلمات مرور معقدة.',
            'بطاقة تواصل vCard 3.0: لحفظ الاسم والشركة والهاتف والبريد في جهات الاتصال.',
            'موقع خريطة (geo:): لفتح إحداثيات GPS مع تسمية المكان.',
            'فعالية تقويم (VEVENT): لمشاركة موعد الفعالية ومكانها وتفاصيلها.',
            'حسابات اجتماعية: لأنستغرام وفيسبوك ويوتيوب وتيك توك ولينكدإن وX وتلغرام.',
            'دفع UPI: لإنشاء رمز دفع سريع مع الاسم والمبلغ والملاحظة.',
          ],
        },
        {
          heading: 'نصائح لضمان سهولة المسح والطباعة',
          paragraphs: [
            'احرص دائمًا على إبقاء هامش أبيض واضح حول الرمز وتباين عالٍ بين النقاط والخلفية. تنبّهك الأداة تلقائيًا إذا انخفض التباين عن 4:1، ويُفضّل تجربة المسح بهاتفين مختلفين قبل الطباعة.',
          ],
        },
      ],
      howItWorksHeading: 'كيف تعمل الأداة',
      howItWorks: [
        {
          step: 1,
          title: 'اختر صورة (اختياري)',
          body: 'ارفع صورة PNG أو JPG أو WebP لوضع رمز QR كشارة فوقها، أو تخطّ الخطوة للحصول على رمز QR فقط.',
        },
        {
          step: 2,
          title: 'حدد نوع المحتوى وأدخل بياناتك',
          body: 'اختر أحد الأنواع الـ 12 مثل رقم الهاتف أو واتساب أو الرابط أو Wi-Fi وأدخل التفاصيل في النموذج.',
        },
        {
          step: 3,
          title: 'اضبط الموضع وحمّل الرمز',
          body: 'حرّك الشارة إلى أي جهة، عدّل الحجم والألوان، ثم حمّل النتيجة بصيغة PNG أو JPG أو WebP أو SVG.',
        },
      ],
      useCasesHeading: 'استخدامات شائعة',
      useCases: [
        {
          title: 'ملصقات المنتجات والإعلانات',
          body: 'أضف شارة QR لواتساب أو متجرك في زاوية هادئة من الصورة مع عبارة قصيرة.',
        },
        {
          title: 'واي فاي المقاهي والمكاتب',
          body: 'وفّر على الضيوف عناء كتابة كلمة المرور ببطاقة Wi-Fi جاهزة للمسح.',
        },
        {
          title: 'بطاقات العمل الرقمية',
          body: 'شارك بياناتك الكاملة عبر بطاقة vCard 3.0 ليحفظها الجميع فورًا.',
        },
        {
          title: 'دعوات الفعاليات والمواقع',
          body: 'ضع رابط الموقع أو الفعالية مباشرة فوق صورة الدعوة.',
        },
      ],
      privacy: {
        heading: 'خصوصية كاملة ورموز دائمة لا تنتهي',
        paragraphs: [
          'لا تُرفع صورك أو أرقامك أو كلمات مرور Wi-Fi إلى أي خادم؛ جميع العمليات تجري داخل ذاكرة متصفحك فقط.',
          'تشفّر الرموز بياناتك مباشرة دون روابط مختصرة، لذلك تبقى دائمة وخالية من الإعلانات أو العلامات المائية.',
        ],
      },
      limitations: {
        heading: 'قيود مهمة وملاحظات عملية',
        list: [
          'الرموز الثابتة لا يمكن تعديلها بعد الطباعة؛ عند تغيير الرابط أو الرقم يلزم إنشاء رمز جديد.',
          'المحتوى الطويل جدًا (أكثر من 2200 بايت) يجعل الشبكة كثيفة وقد يصعّب المسح على الكاميرات القديمة.',
          'عند تصدير SVG مع صورة، تُضمَّن الصورة النقطية داخل الملف؛ لطباعة متجهة صافية اختر QR بدون صورة.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل تُرفع صوري أو بياناتي إلى أي خادم؟',
          answer: 'لا، يتم توليد الرمز ودمج الشارة فوق الصورة بالكامل محليًا داخل متصفحك.',
        },
        {
          question: 'كيف أضع رمز QR كشارة فوق صورة؟',
          answer:
            'اختر صورة PNG أو JPG أو WebP في الخطوة الأولى، ثم اسحب الشارة مباشرة فوق المعاينة أو اختر أحد المواضع التسعة.',
        },
        {
          question: 'ماذا يحدث إذا لم أختر صورة؟',
          answer: 'سيتم إنشاء رمز QR مستقل فقط ويمكنك تحميله بصيغ PNG أو JPG أو WebP أو SVG.',
        },
        {
          question: 'ما هي أنواع المحتوى المدعومة؟',
          answer:
            'تدعم الأداة 12 نوعًا: رابط موقع، رقم هاتف، واتساب، نص، بريد إلكتروني، SMS، Wi-Fi، بطاقة vCard، موقع خريطة، فعالية، حسابات اجتماعية، وUPI.',
        },
        {
          question: 'هل تنتهي صلاحية هذه الرموز؟',
          answer: 'أبدًا، فهي رموز ثابتة دائمة دون اشتراك أو حدود استخدام.',
        },
        {
          question: 'كيف أضمن سرعة مسح الرمز بعد الطباعة؟',
          answer:
            'حافظ على خلفية الشارة البيضاء وتباين أعلى من 4:1 وجرّب مسح الرمز بهاتفين قبل الطباعة النهائية.',
        },
        {
          question: 'هل تعمل رموز Wi-Fi مع كلمات مرور تحتوي على رموز خاصة؟',
          answer:
            'نعم، يتم ترميز الفواصل والنقطتين وعلامات الاقتباس والشرطة المائلة تلقائيًا وفق صيغة WIFI: القياسية لتتعرف عليها هواتف iPhone وAndroid بدقة.',
        },
        {
          question: 'أي صيغة تصدير هي الأنسب للطباعة مقابل النشر الرقمي؟',
          answer:
            'استخدم SVG لطباعة رمز QR المستقل بجودة متجهة فائقة، وPNG بدقة 1024 أو 2048 بكسل لملصقات الشارة فوق الصور، وWebP لسرعة التحميل على المواقع.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات ذات صلة',
      internalLinks: [
        { label: 'ضغط الصور', path: '/image-compressor/' },
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'تحويل الصور إلى PDF', path: '/image-to-pdf/' },
        { label: 'إزالة بيانات EXIF', path: '/image-metadata-remover/' },
        { label: 'مولد أيقونات المواقع', path: '/favicon-generator/' },
      ],
      referencesHeading: 'المراجع التقنية',
      references: REFERENCES,
    },
  },
};
