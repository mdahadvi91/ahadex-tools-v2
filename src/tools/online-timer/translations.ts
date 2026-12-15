/**
 * Complete English, Bengali, and Arabic localization dictionary for
 * AHADEX Online Timer.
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

export interface OnlineTimerTranslation {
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
    readonly displayHeading: string;
    readonly labelField: string;
    readonly labelPlaceholder: string;
    readonly statusLabels: {
      readonly idle: string;
      readonly running: string;
      readonly paused: string;
      readonly finished: string;
    };
    readonly presetsHeading: string;
    readonly presetLabels: {
      readonly '1m': string;
      readonly '3m': string;
      readonly '5m': string;
      readonly '10m': string;
      readonly '15m': string;
      readonly '25m': string;
      readonly '45m': string;
      readonly '60m': string;
    };
    readonly hoursLabel: string;
    readonly minutesLabel: string;
    readonly secondsLabel: string;
    readonly startButton: string;
    readonly pauseButton: string;
    readonly resumeButton: string;
    readonly resetButton: string;
    readonly addOneMinute: string;
    readonly addFiveMinutes: string;
    readonly fullscreenEnter: string;
    readonly fullscreenExit: string;
    readonly alarmSettingsHeading: string;
    readonly toneLabel: string;
    readonly tones: {
      readonly chime: string;
      readonly beep: string;
      readonly bell: string;
    };
    readonly volumeLabel: string;
    readonly muteLabel: string;
    readonly unmuteLabel: string;
    readonly testSoundButton: string;
    readonly showInTitleLabel: string;
    readonly enableNotifyButton: string;
    readonly notifyEnabledBadge: string;
    readonly notifyDeniedHint: string;
    readonly finishedBannerTitle: string;
    readonly finishedBannerBodyTemplate: string;
    readonly zeroDurationError: string;
    readonly errorTitle: string;
    readonly shortcutHint: string;
    readonly titleSuffix: string;
    readonly defaultTimerName: string;
    readonly progressAria: string;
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

export const ONLINE_TIMER_TRANSLATIONS: Record<AppLocale, OnlineTimerTranslation> = {
  en: {
    hero: {
      eyebrow: ['Productivity Utility', '100% Client-Side', 'Web Audio Alarm'],
      h1: HERO.h1,
      tagline: HERO.tagline,
      directAnswer: HERO.directAnswer,
      trustSignals: HERO.trustSignals,
    },
    wizard: {
      workspaceAria: 'Online Timer workspace',
      steps: [
        {
          number: '01',
          title: 'Pick Preset or Custom Time',
          detail: 'Select a quick interval or set custom hours, minutes, and seconds.',
        },
        {
          number: '02',
          title: 'Choose Sound & Tab Options',
          detail: 'Pick an alarm tone, adjust volume, and optionally test audio.',
        },
        {
          number: '03',
          title: 'Run & Track Live',
          detail: 'Start, pause, add +1m/+5m, or expand into fullscreen focus mode.',
        },
      ],
    },
    tool: {
      displayHeading: 'Countdown Clock',
      labelField: 'Timer label (optional)',
      labelPlaceholder: 'e.g. Pomodoro Study, Tea Steep, Workout',
      statusLabels: {
        idle: 'Ready',
        running: 'Running',
        paused: 'Paused',
        finished: 'Time Up',
      },
      presetsHeading: 'Quick Presets',
      presetLabels: {
        '1m': '1 min',
        '3m': '3 min',
        '5m': '5 min',
        '10m': '10 min',
        '15m': '15 min',
        '25m': '25 min Pomodoro',
        '45m': '45 min',
        '60m': '60 min',
      },
      hoursLabel: 'Hours',
      minutesLabel: 'Minutes',
      secondsLabel: 'Seconds',
      startButton: 'Start Timer',
      pauseButton: 'Pause',
      resumeButton: 'Resume',
      resetButton: 'Reset',
      addOneMinute: '+1m',
      addFiveMinutes: '+5m',
      fullscreenEnter: 'Fullscreen Focus',
      fullscreenExit: 'Exit Fullscreen',
      alarmSettingsHeading: 'Alarm Sound & Display Controls',
      toneLabel: 'Alarm sound',
      tones: {
        chime: 'Gentle Chime',
        beep: 'Classic Beep',
        bell: 'Soft Bell',
      },
      volumeLabel: 'Alarm volume',
      muteLabel: 'Mute Alarm',
      unmuteLabel: 'Sound On',
      testSoundButton: 'Test Sound',
      showInTitleLabel: 'Show live countdown in browser tab title',
      enableNotifyButton: 'Enable Desktop Alert',
      notifyEnabledBadge: 'Desktop Alerts Ready',
      notifyDeniedHint: 'Browser notifications are blocked in site settings.',
      finishedBannerTitle: 'Countdown Finished!',
      finishedBannerBodyTemplate:
        '{label} completed. Press Reset or choose another preset to run again.',
      zeroDurationError:
        'Please enter a duration greater than 0 seconds before starting the timer.',
      errorTitle: 'Invalid Timer Duration',
      shortcutHint: 'Shortcuts: Spacebar to Start/Pause, R to Reset (outside text inputs).',
      titleSuffix: 'Online Timer | AHADEX',
      defaultTimerName: 'Timer',
      progressAria: 'Countdown completion progress',
      nextWorkflowLinks: [
        {
          label: 'Open Online Stopwatch',
          path: '/online-stopwatch/',
          hint: 'Count upwards with millisecond laps and fastest/slowest split analytics.',
        },
        {
          label: 'Open Word Counter',
          path: '/word-counter/',
          hint: 'Track writing pace and reading time during timed drafting sprints.',
        },
      ],
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How AHADEX Online Timer Works',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Popular Ways to Use an Online Countdown Timer',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Technical Architecture & Timing Precision',
      tableHeaders: {
        format: 'Capability',
        mime: 'Engine / API',
        handling: 'Behavior',
        note: 'Benefit',
      },
      supportedFormatsTable: SUPPORTED_FORMATS,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently Asked Questions',
      faq: FAQ,
      relatedWorkflowsHeading: 'Related Browser Tools',
      internalLinks: INTERNAL_LINKS,
      referencesHeading: 'Technical References',
      references: REFERENCES,
    },
    schema: {
      name: 'AHADEX Online Timer',
      description:
        'Free browser-based countdown timer with presets, custom hours, minutes, seconds, live tab title updates, and local Web Audio alarm chimes.',
      browserRequirements: 'Requires a modern browser with JavaScript and Web Audio API support.',
      featureList: [
        'Drift-free monotonic timestamp countdown accuracy',
        'Quick presets including 25-minute Pomodoro',
        'Custom hours, minutes, and seconds input',
        'Synthesized Web Audio alarm tones with volume and mute controls',
        'Fullscreen focus mode and live browser tab title display',
      ],
      breadcrumbHome: 'AHADEX Tools',
      breadcrumbTool: 'Online Timer',
    },
  },
  bn: {
    hero: {
      eyebrow: ['প্রোডাক্টিভিটি ইউটিলিটি', '১০০% ব্রাউজার-ভিত্তিক', 'Web Audio অ্যালার্ম'],
      h1: 'ফ্রি অনলাইন টাইমার',
      tagline:
        'কুইক প্রিসেট, কাস্টম ঘণ্টা-মিনিট-সেকেন্ড, ব্রাউজার ট্যাব লাইভ কাউন্টডাউন এবং অ্যালার্ম সাউন্ডসহ নির্ভুল কাউন্টডাউন টাইমার।',
      directAnswer:
        'কোনো অ্যাপ ডাউনলোড ছাড়াই সরাসরি ব্রাউজারে দ্রুত কাউন্টডাউন টাইমার সেট করুন। AHADEX অনলাইন টাইমার মনোটোনিক ব্রাউজার ঘড়ি ব্যবহার করে যাতে অন্য ট্যাবে গেলেও সময় পিছিয়ে না যায় এবং সময় শেষে কাস্টম Web Audio অ্যালার্ম বাজে।',
      trustSignals: ['ড্রিফট-মুক্ত নির্ভুল সময়', 'বাহ্যিক কোনো ট্র্যাকিং নেই', 'ফুলস্ক্রিন ফোকাস মোড'],
    },
    wizard: {
      workspaceAria: 'অনলাইন টাইমার ওয়ার্কস্পেস',
      steps: [
        {
          number: '০১',
          title: 'প্রিসেট বা কাস্টম সময় দিন',
          detail: '১-৬০ মিনিটের প্রিসেট বেছে নিন অথবা ঘণ্টা, মিনিট ও সেকেন্ড লিখুন।',
        },
        {
          number: '০২',
          title: 'সাউন্ড ও ডিসপ্লে সেট করুন',
          detail: 'অ্যালার্মের ধরন ও ভলিউম ঠিক করে টেস্ট সাউন্ডে পরীক্ষা করুন।',
        },
        {
          number: '০৩',
          title: 'চালু ও পরিচালনা করুন',
          detail: 'স্টার্ট, পজ, +1m/+5m বা ফুলস্ক্রিন ফোকাস মোড ব্যবহার করুন।',
        },
      ],
    },
    tool: {
      displayHeading: 'কাউন্টডাউন ঘড়ি',
      labelField: 'টাইমারের নাম (ঐচ্ছিক)',
      labelPlaceholder: 'যেমন: পড়াশোনা, চা বানানো, ব্যায়াম',
      statusLabels: {
        idle: 'প্রস্তুত',
        running: 'চলছে',
        paused: 'বিরতিতে',
        finished: 'সময় শেষ',
      },
      presetsHeading: 'কুইক প্রিসেট',
      presetLabels: {
        '1m': '১ মিনিট',
        '3m': '৩ মিনিট',
        '5m': '৫ মিনিট',
        '10m': '১০ মিনিট',
        '15m': '১৫ মিনিট',
        '25m': '২৫ মি. পোমোডোরো',
        '45m': '৪৫ মিনিট',
        '60m': '৬০ মিনিট',
      },
      hoursLabel: 'ঘণ্টা',
      minutesLabel: 'মিনিট',
      secondsLabel: 'সেকেন্ড',
      startButton: 'টাইমার শুরু করুন',
      pauseButton: 'বিরতি দিন',
      resumeButton: 'আবার চালান',
      resetButton: 'রিসেট',
      addOneMinute: '+১ মি.',
      addFiveMinutes: '+৫ মি.',
      fullscreenEnter: 'ফুলস্ক্রিন ফোকাস',
      fullscreenExit: 'ফুলস্ক্রিন বন্ধ করুন',
      alarmSettingsHeading: 'অ্যালার্ম সাউন্ড ও ডিসপ্লে সেটিংস',
      toneLabel: 'অ্যালার্ম সাউন্ড',
      tones: {
        chime: 'হালকা চাইম',
        beep: 'ক্লাসিক বিপ',
        bell: 'সফট বেল',
      },
      volumeLabel: 'অ্যালার্ম ভলিউম',
      muteLabel: 'সাউন্ড মিউট',
      unmuteLabel: 'সাউন্ড চালু',
      testSoundButton: 'সাউন্ড টেস্ট করুন',
      showInTitleLabel: 'ব্রাউজার ট্যাব টাইটেলে লাইভ কাউন্টডাউন দেখান',
      enableNotifyButton: 'ডেস্কটপ অ্যালার্ট চালু করুন',
      notifyEnabledBadge: 'ডেস্কটপ অ্যালার্ট সক্রিয়',
      notifyDeniedHint: 'ব্রাউজার সেটিংস থেকে নোটিফিকেশন ব্লক করা রয়েছে।',
      finishedBannerTitle: 'নির্ধারিত সময় শেষ হয়েছে!',
      finishedBannerBodyTemplate:
        '{label} সম্পন্ন হয়েছে। আবার ব্যবহার করতে রিসেট বা নতুন প্রিসেট বেছে নিন।',
      zeroDurationError: 'টাইমার শুরু করার আগে কমপক্ষে ১ সেকেন্ড সময় নির্ধারণ করুন।',
      errorTitle: 'সঠিক সময় দিন',
      shortcutHint: 'শর্টকাট: Spacebar দিয়ে শুরু/বিরতি এবং R দিয়ে রিসেট করুন।',
      titleSuffix: 'অনলাইন টাইমার | AHADEX',
      defaultTimerName: 'টাইমার',
      progressAria: 'কাউন্টডাউন অগ্রগতি',
      nextWorkflowLinks: [
        {
          label: 'অনলাইন স্টপওয়াচ খুলুন',
          path: '/online-stopwatch/',
          hint: 'মিলিসেকেন্ড ও ল্যাপ বিশ্লেষণসহ সময়ের হিসাব রাখুন।',
        },
        {
          label: 'ওয়ার্ড কাউন্টার ব্যবহার করুন',
          path: '/word-counter/',
          hint: 'নির্ধারিত সময়ের মধ্যে লেখার গতি ও শব্দ সংখ্যা মাপুন।',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'সাধারণ ব্রাউজার টাইমারের চেয়ে মনোটোনিক টাইমার কেন বেশি নির্ভরযোগ্য?',
          paragraphs: [
            'সাধারণ অনেক অনলাইন টাইমারে প্রতি ১০০০ মিলিসেকেন্ড পরপর ১ সেকেন্ড বিয়োগ করা হয়। কিন্তু আপনি যখন অন্য ট্যাবে চলে যান বা ল্যাপটপের প্রসেসর ব্যস্ত থাকে, তখন ব্রাউজার ব্যাকগ্রাউন্ড ট্যাবের জাভাস্ক্রিপ্ট ধীর করে দেয়—ফলে টাইমার নির্দিষ্ট সময়ের অনেক পরে শেষ হয়।',
            'AHADEX অনলাইন টাইমার এই সমস্যা সমাধানের জন্য লক্ষ্য সময়কে উচ্চ-ক্ষমতাসম্পন্ন মনোটোনিক ঘড়ির (`performance.now()`) সাথে সংযুক্ত রাখে। ফলে আপনি অন্য ট্যাবে কাজ করলেও নির্ধারিত সেকেন্ডে ফিরে এলে একদম নিখুঁত বাকি সময় দেখতে পাবেন।',
          ],
          list: [
            '১, ৩, ৫, ১০, ১৫, ২৫ (পোমোডোরো), ৪৫ ও ৬০ মিনিটের এক-ক্লিক প্রিসেট।',
            'ঘণ্টা (০–৯৯), মিনিট (০–৫৯) ও সেকেন্ড (০–৫৯) অনুযায়ী কাস্টম টাইমার সেট করার সুবিধা।',
            'বাহ্যিক MP3 ছাড়াই Web Audio দিয়ে তৈরি Gentle Chime, Classic Beep ও Soft Bell সাউন্ড।',
            'ব্রাউজার ট্যাবের শিরোনামে লাইভ কাউন্টডাউন ও ফুলস্ক্রিন ফোকাস মোড।',
          ],
        },
        {
          heading: 'পড়াশোনা, পোমোডোরো রুটিন, রান্নাঘর এবং ব্যায়ামের ব্যবহার',
          paragraphs: [
            'মোবাইল ফোনের নোটিফিকেশনের ঝামেলা ছাড়া পড়াশোনা বা অফিসের কাজে মনোযোগ ধরে রাখতে পোমোডোরো পদ্ধতি দারুণ কার্যকর। ২৫ মিনিটের প্রিসেটে "রসায়ন অধ্যায় ৩" বা "কোড রিভিউ" নাম লিখে কাজ শুরু করে ৫ মিনিটের বিরতি টাইমার সেট করতে পারেন।',
            'রান্নাঘর, শ্রেণিকক্ষ, ওয়ার্কশপ বা স্পিচ প্র্যাকটিসের সময় ফুলস্ক্রিন ফোকাস মোড চালু করলে দূর থেকেই বড় অক্ষরে বাকি সময় স্পষ্ট দেখা যায় এবং প্রয়োজনে চলন্ত অবস্থায় +১ মিনিট বা +৫ মিনিট বাড়ানো যায়।',
          ],
        },
        {
          heading: 'বাহ্যিক ফাইল ছাড়াই Web Audio দিয়ে কীভাবে অ্যালার্ম বাজে?',
          paragraphs: [
            'তৃতীয় পক্ষের ওয়েবসাইট থেকে অডিও ফাইল ডাউনলোড না করেই AHADEX সরাসরি আপনার ব্রাউজারের নিজস্ব Web Audio API দিয়ে পরিষ্কার তরঙ্গ ও সুর তৈরি করে। এতে পেজ দ্রুত লোড হয় এবং কোনো অপ্রয়োজনীয় নেটওয়ার্ক অনুরোধ যায় না।',
            'নিরব লাইব্রেরি বা শেয়ার্ড অফিসে কাজ করার সময় Mute বোতাম চাপলে শব্দ বন্ধ হয়ে শুধু স্ক্রিনে নোটিফিকেশন ব্যানার দেখাবে।',
          ],
        },
        {
          heading: 'কিবোর্ড শর্টকাট ও ট্যাব টাইটেল ডিসপ্লে',
          paragraphs: [
            'দ্রুত কাজের জন্য ইনপুট বক্সের বাইরে থাকলে Spacebar চেপে টাইমার চালু বা বিরতি দিতে পারবেন এবং R চেপে সরাসরি রিসেট করতে পারবেন।',
            'ব্রাউজার ট্যাব টাইটেলে লাইভ কাউন্টডাউন চালু রাখলে আপনি ডকুমেন্ট পড়া বা কোডিং করার সময়ও ওপরের ট্যাবে বাকি সময় দেখতে পাবেন।',
          ],
        },
        {
          heading: 'সম্পূর্ণ লোকাল প্রসেসিং ও প্রাইভেসি নিরাপত্তা',
          paragraphs: [
            'আপনার টাইমারের নাম, পড়াশোনার সময়সূচি বা কাজের ব্যবধান সম্পূর্ণ আপনার ব্রাউজার ট্যাবের মেমোরিতেই সীমাবদ্ধ থাকে। কোনো তথ্য সার্ভারে সংরক্ষণ বা পাঠানো হয় না।',
            'পেজ একবার সম্পূর্ণ লোড হয়ে গেলে ইন্টারনেট ছাড়াও টাইমার ও সাউন্ড কাজ চালিয়ে যেতে পারে, তবে ব্রাউজার রিফ্রেশ করলে ইন্টারনেট ছাড়া পেজ লোড হবে না।',
          ],
        },
        {
          heading: 'সাউন্ড ও মোবাইল স্ক্রিন-লক সংক্রান্ত সাধারণ সমাধান',
          paragraphs: [
            'সময় শেষ হওয়ার পর শব্দ না শোনা গেলে আপনার ডিভাইসের স্পিকার ও ব্রাউজার ট্যাবের সাউন্ড আনমিউট আছে কি না দেখুন এবং কাজের আগে "সাউন্ড টেস্ট করুন" বোতামটি একবার চাপুন।',
          ],
          list: [
            'মোবাইল স্ক্রিন লক: ফোন পুরোপুরি লক করলে iOS বা Android ব্রাউজার টাইমার থামিয়ে দিতে পারে; গুরুত্বপূর্ণ কাজের সময় স্ক্রিন চালু রাখুন।',
            'সিস্টেম স্লিপ মোড: ল্যাপটপ বা পিসি স্লিপ মোডে গেলে কোনো ওয়েব ব্রাউজার অ্যালার্ম বাজাতে পারে না।',
            'Do Not Disturb: ডেস্কটপের Focus Assist বা DND চালু থাকলে ব্রাউজার পপ-আপ নোটিফিকেশন লুকানো থাকতে পারে।',
          ],
        },
      ],
      howItWorksHeading: 'অনলাইন টাইমার ব্যবহারের ৩টি সহজ ধাপ',
      howItWorks: [
        {
          step: 1,
          title: 'প্রিসেট বা কাস্টম সময় বেছে নিন',
          body: 'কুইক প্রিসেট বাছুন অথবা ঘণ্টা, মিনিট ও সেকেন্ড লিখে টাইমারের একটি নাম দিন।',
        },
        {
          step: 2,
          title: 'অ্যালার্ম সাউন্ড ও ভলিউম ঠিক করুন',
          body: 'পছন্দের টোন ও ভলিউম বেছে নিয়ে টেস্ট সাউন্ড বোতামে পরীক্ষা করুন।',
        },
        {
          step: 3,
          title: 'চালু করুন এবং প্রয়োজন অনুযায়ী সময় বাড়ান',
          body: 'স্টার্ট বোতামে ক্লিক করে +১মি বা +৫মি যোগ করুন অথবা ফুলস্ক্রিন ফোকাস চালু করুন।',
        },
      ],
      useCasesHeading: 'দৈনন্দিন জীবনে অনলাইন টাইমারের জনপ্রিয় ব্যবহার',
      useCases: [
        {
          title: 'পড়াশোনা ও পোমোডোরো সেশন',
          body: 'মোবাইলের অ্যাপ ছাড়াই ২৫ মিনিট মনোযোগ দিয়ে পড়া এবং ৫ মিনিট বিরতির নিয়ম মেনে চলুন।',
        },
        {
          title: 'প্রেজেন্টেশন ও মিটিং সময় নিয়ন্ত্রণ',
          body: 'ফুলস্ক্রিন মোডে বক্তা ও অংশগ্রহণকারীদের জন্য স্পষ্ট সময় প্রদর্শন করুন।',
        },
        {
          title: 'রান্না, বেকিং ও চা তৈরি',
          body: 'কাস্টম লেবেল দিয়ে এক সাথে সঠিক সময়ের রান্না ও চা ভিজানোর হিসাব রাখুন।',
        },
        {
          title: 'ব্যায়াম ও ইন্টারভাল ট্রেনিং',
          body: 'প্ল্যাঙ্ক, স্ট্রেচিং ও রেস্ট সেটের সময় স্পষ্ট সাউন্ড অ্যালার্টের মাধ্যমে অনুসরণ করুন।',
        },
      ],
      supportedFormatsHeading: 'টেকনিক্যাল সক্ষমতা ও সময় পরিমাপ পদ্ধতি',
      tableHeaders: {
        format: 'সুবিধা',
        mime: 'প্রযুক্তি / API',
        handling: 'কাজের ধরন',
        note: 'উপকারিতা',
      },
      supportedFormatsTable: [
        {
          name: 'নির্ভুল কাউন্টডাউন',
          mime: 'performance.now()',
          handling: 'টার্গেট টাইমস্ট্যাম্প তুলনা',
          note: 'ব্যাকগ্রাউন্ড ট্যাবে গেলেও সময় ধীর হয় না।',
        },
        {
          name: 'সর্বোচ্চ সময়সীমা',
          mime: '99:59:59',
          handling: 'ঘণ্টা (০–৯৯), মিনিট ও সেকেন্ড',
          note: 'স্বল্প সময়ের ড্রিল থেকে দীর্ঘ প্রজেক্ট সেশনে উপযোগী।',
        },
        {
          name: 'অডিও অ্যালার্ম',
          mime: 'Web Audio API',
          handling: 'লোকাল সিন্থেসাইজড টোন',
          note: 'কোনো MP3 ডাউনলোড ছাড়াই তাৎক্ষণিক শব্দ তৈরি করে।',
        },
        {
          name: 'ডিসপ্লে ও শর্টকাট',
          mime: 'Fullscreen / Title',
          handling: 'ট্যাব টাইটেল আপডেট ও কিবোর্ড শর্টকাট',
          note: 'মাল্টি-টাস্কিংয়ের সময়ও বাকি সময় দেখা যায়।',
        },
      ],
      privacy: {
        heading: 'প্রাইভেসি ও লোকাল ব্রাউজার নিরাপত্তা',
        paragraphs: [
          'আপনার সেট করা টাইমার লেবেল, সময়সীমা বা কাজের অভ্যাস কখনোই কোনো রিমোট সার্ভারে পাঠানো হয় না। সব হিসাব সরাসরি আপনার ডিভাইসের র‍্যামে সম্পন্ন হয়।',
          'অ্যালার্মের সুরগুলো স্ট্যান্ডার্ড Web Audio অসিলেটর দিয়ে ব্রাউজারের ভেতরেই তৈরি হওয়ায় কোনো তৃতীয় পক্ষের অডিও ট্র্যাকিং ঘটে না।',
        ],
      },
      limitations: {
        heading: 'সীমাবদ্ধতা ও ডিভাইস সংক্রান্ত তথ্য',
        list: [
          'ডিভাইস সম্পূর্ণ স্লিপ বা হাইবারনেশন মোডে গেলে ব্রাউজার অ্যালার্ম বাজাতে পারে না; গুরুত্বপূর্ণ টাইমারের জন্য স্ক্রিন সজাগ রাখুন।',
          'ব্রাউজার ট্যাব বন্ধ করলে চলমান টাইমার মুছে যায় কারণ কোনো ব্যাকএন্ড সার্ভার সেশন ব্যবহার করা হয় না।',
          'ফোনের স্ক্রিন সম্পূর্ণ লক করলে কিছু মোবাইল ব্রাউজার ব্যাকগ্রাউন্ড অডিও সীমিত করতে পারে।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
      faq: [
        {
          question: 'অন্য ব্রাউজার ট্যাবে গেলে কি টাইমার ধীর হয়ে যাবে?',
          answer:
            'না। এটি প্রতি সেকেন্ডে শুধু ১ বিয়োগ না করে মনোটোনিক ঘড়ির টার্গেট সময়ের সাথে পার্থক্য হিসাব করে, তাই ট্যাব পরিবর্তন করলেও সময় একদম ঠিক থাকে।',
        },
        {
          question: 'টাইমার শুরু করার আগে অ্যালার্ম সাউন্ড পরীক্ষা করব কীভাবে?',
          answer:
            'অ্যালার্ম সেটিংস অংশে থাকা "সাউন্ড টেস্ট করুন" বোতামে ক্লিক করলেই বর্তমান ভলিউমে নির্বাচিত টোন বেজে উঠবে।',
        },
        {
          question: 'সর্বোচ্চ কত সময়ের টাইমার সেট করা যায়?',
          answer:
            'আপনি ১ সেকেন্ড থেকে শুরু করে সর্বোচ্চ ৯৯ ঘণ্টা ৫৯ মিনিট ৫৯ সেকেন্ড পর্যন্ত কাস্টম কাউন্টডাউন সেট করতে পারবেন।',
        },
        {
          question: 'টাইমার চলার সময় কি বাড়তি মিনিট যোগ করা যায়?',
          answer:
            'হ্যাঁ। চলমান বা বিরতিতে থাকা অবস্থায় +১ মি. বা +৫ মি. বোতামে চাপলে সাথে সাথে সময় বৃদ্ধি পাবে।',
        },
        {
          question: 'এটি কি ইন্টারনেট ছাড়া কাজ করে?',
          answer:
            'পেজ লোড হয়ে যাওয়ার পর সব গণনা ও অডিও ব্রাউজারের ভেতরেই চলে, তবে ক্যাশ না থাকলে পেজ রিফ্রেশ করার জন্য ইন্টারনেট প্রয়োজন হবে (অফলাইন সাপোর্ট নিশ্চিত নয়)।',
        },
        {
          question: 'আমার টাইমারের নাম বা সময় কি সার্ভারে সেভ হয়?',
          answer:
            'না। কাস্টম লেবেল ও সেটিংস শুধু আপনার চলমান ব্রাউজার ট্যাবেই থাকে এবং কোথাও আপলোড করা হয় না।',
        },
        {
          question: 'কী কী কিবোর্ড শর্টকাট কাজ করে?',
          answer:
            'ইনপুট বক্সের বাইরে ফোকাস থাকলে Spacebar চেপে Start/Pause এবং R চেপে Reset করা যায়।',
        },
        {
          question: 'সময় শেষ হওয়ার পর শব্দ না শোনা গেলে কী করব?',
          answer:
            'টাইমারের Mute বন্ধ আছে কি না দেখুন, ভলিউম স্লাইডার বাড়ান এবং আপনার কম্পিউটার ও ব্রাউজার ট্যাবের সাউন্ড মিউট করা নেই তা নিশ্চিত করুন।',
        },
      ],
      relatedWorkflowsHeading: 'অন্যান্য দরকারি ব্রাউজার টুল',
      internalLinks: [
        { label: 'অনলাইন স্টপওয়াচ', path: '/online-stopwatch/' },
        { label: 'ওয়ার্ড কাউন্টার', path: '/word-counter/' },
        { label: 'সায়েন্টিফিক ক্যালকুলেটর', path: '/scientific-calculator/' },
        { label: 'প্রাইভেসি পলিসি', path: '/privacy-policy/' },
      ],
      referencesHeading: 'টেকনিক্যাল রেফারেন্স',
      references: [
        {
          label: 'MDN Web Docs – performance.now() টাইমিং স্ট্যান্ডার্ড',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
          note: 'ব্যাকগ্রাউন্ড ট্যাব ড্রিফট রোধে ব্যবহৃত হাই-রেজোলিউশন মনোটোনিক টাইমস্ট্যাম্প।',
        },
        {
          label: 'MDN Web Docs – Web Audio API গাইড',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API',
          note: 'বাহ্যিক অডিও ছাড়াই ব্রাউজারে অ্যালার্ম সাউন্ড তৈরির ওপেন স্ট্যান্ডার্ড।',
        },
      ],
    },
    schema: {
      name: 'AHADEX অনলাইন টাইমার',
      description:
        'প্রিসেট, কাস্টম ঘণ্টা-মিনিট-সেকেন্ড, লাইভ ট্যাব টাইটেল ও Web Audio অ্যালার্মসহ ব্রাউজার-ভিত্তিক ফ্রি অনলাইন টাইমার।',
      browserRequirements: 'JavaScript এবং Web Audio API সমর্থিত আধুনিক ব্রাউজার প্রয়োজন।',
      featureList: [
        'মনোটোনিক ঘড়ির মাধ্যমে ড্রিফট-মুক্ত কাউন্টডাউন',
        '২৫ মিনিটের পোমোডোরোসহ দ্রুত প্রিসেট বাটন',
        'কাস্টম ঘণ্টা, মিনিট ও সেকেন্ড ইনপুট',
        'ভলিউম ও মিউট কন্ট্রোলসহ Web Audio অ্যালার্ম টোন',
        'ফুলস্ক্রিন ফোকাস মোড ও লাইভ ট্যাব ডিসপ্লে',
      ],
      breadcrumbHome: 'AHADEX টুলস',
      breadcrumbTool: 'অনলাইন টাইমার',
    },
  },
  ar: {
    hero: {
      eyebrow: ['أداة إنتاجية', '100% داخل المتصفح', 'تنبيه Web Audio'],
      h1: 'مؤقت تنازلي مجاني عبر الإنترنت',
      tagline:
        'شغّل مؤقت عد تنازلي دقيقاً بإعدادات سريعة أو ساعات ودقائق وثوانٍ مخصصة مع عرض الوقت في عنوان التبويب وأصوات تنبيه مدمجة.',
      directAnswer:
        'اضبط مؤقتاً للعد التنازلي فوراً في متصفحك دون تثبيت تطبيقات. يعتمد مؤقت AHADEX على الساعة الرتيبة للمتصفح لمنع انحراف الوقت في الخلفية ويُشغّل نغمة Web Audio مخصصة عند انتهاء الوقت.',
      trustSignals: ['دقة زمنية بدون انحراف', 'دون تتبع أو رفع بيانات', 'وضع تركيز بملء الشاشة'],
    },
    wizard: {
      workspaceAria: 'مساحة عمل المؤقت التنازلي',
      steps: [
        {
          number: '01',
          title: 'اختر مدة سريعة أو مخصصة',
          detail: 'استخدم الأزرار الجاهزة أو أدخل الساعات والدقائق والثواني بدقة.',
        },
        {
          number: '02',
          title: 'اضبط الصوت والعرض',
          detail: 'اختر نغمة التنبيه ومستوى الصوت وجرّبها بزر اختبار الصوت.',
        },
        {
          number: '03',
          title: 'ابدأ وتابع مباشرة',
          detail: 'ابدأ أو أوقف مؤقتاً أو أضف +1 دقيقة/+5 دقائق أو فعّل ملء الشاشة.',
        },
      ],
    },
    tool: {
      displayHeading: 'ساعة العد التنازلي',
      labelField: 'تسمية المؤقت (اختياري)',
      labelPlaceholder: 'مثال: جلسة دراسة، تحضير شاي، تمرين',
      statusLabels: {
        idle: 'جاهز',
        running: 'يعمل',
        paused: 'متوقف مؤقتاً',
        finished: 'انتهى الوقت',
      },
      presetsHeading: 'إعدادات سريعة',
      presetLabels: {
        '1m': '1 دقيقة',
        '3m': '3 دقائق',
        '5m': '5 دقائق',
        '10m': '10 دقائق',
        '15m': '15 دقيقة',
        '25m': '25 دقيقة بومودورو',
        '45m': '45 دقيقة',
        '60m': '60 دقيقة',
      },
      hoursLabel: 'ساعات',
      minutesLabel: 'دقائق',
      secondsLabel: 'ثوانٍ',
      startButton: 'بدء المؤقت',
      pauseButton: 'إيقاف مؤقت',
      resumeButton: 'استئناف',
      resetButton: 'إعادة ضبط',
      addOneMinute: '+1 د',
      addFiveMinutes: '+5 د',
      fullscreenEnter: 'وضع ملء الشاشة',
      fullscreenExit: 'إنهاء ملء الشاشة',
      alarmSettingsHeading: 'إعدادات نغمة التنبيه والعرض',
      toneLabel: 'صوت التنبيه',
      tones: {
        chime: 'رنين هادئ',
        beep: 'صفير كلاسيكي',
        bell: 'جرس ناعم',
      },
      volumeLabel: 'مستوى الصوت',
      muteLabel: 'كتم الصوت',
      unmuteLabel: 'الصوت مفعّل',
      testSoundButton: 'اختبار الصوت',
      showInTitleLabel: 'عرض العد التنازلي مباشرة في عنوان التبويب',
      enableNotifyButton: 'تفعيل إشعار سطح المكتب',
      notifyEnabledBadge: 'الإشعارات جاهزة',
      notifyDeniedHint: 'تم حظر إشعارات المتصفح من إعدادات الموقع.',
      finishedBannerTitle: 'انتهى العد التنازلي!',
      finishedBannerBodyTemplate: 'اكتمل {label}. اضغط إعادة ضبط أو اختر مدة جديدة للبدء مجدداً.',
      zeroDurationError: 'يرجى إدخال مدة أكبر من صفر ثانية قبل بدء المؤقت.',
      errorTitle: 'مدة المؤقت غير صالحة',
      shortcutHint: 'الاختصارات: مسافة للبدء/الإيقاف، وحرف R لإعادة الضبط خارج الحقول النصية.',
      titleSuffix: 'مؤقت تنازلي | AHADEX',
      defaultTimerName: 'المؤقت',
      progressAria: 'نسبة تقدم العد التنازلي',
      nextWorkflowLinks: [
        {
          label: 'فتح ساعة الإيقاف (Stopwatch)',
          path: '/online-stopwatch/',
          hint: 'احسب الوقت تصاعدياً مع تسجيل اللفات وتحليل الأسرع والأبطأ.',
        },
        {
          label: 'فتح عداد الكلمات',
          path: '/word-counter/',
          hint: 'تتبّع سرعة الكتابة ووقت القراءة أثناء جلسات التركيز الموقوتة.',
        },
      ],
    },
    content: {
      sections: [
        {
          heading: 'لماذا يُعد المؤقت المعتمد على الساعة الرتيبة أدق في المتصفح؟',
          paragraphs: [
            'تعتمد الكثير من المؤقتات البسيطة على طرح ثانية واحدة داخل مؤقت متكرر كل 1000 مللي ثانية. لكن عند الانتقال إلى تبويب آخر أو انشغال المعالج، تقوم المتصفحات الحديثة بإبطاء المؤقتات في الخلفية لتوفير البطارية، مما يؤدي إلى تأخر انتهاء العد.',
            'يعالج مؤقت AHADEX هذه المشكلة عبر ربط نهاية العد بطابع زمني مستهدف عبر `performance.now()`، لذلك عند عودتك للتبويب أو تحديث العداد يتم حساب الوقت المتبقي الفعلي بدقة تامة دون أي انحراف.',
          ],
          list: [
            'أزرار سريعة لمدة 1 و3 و5 و10 و15 و25 (بومودورو) و45 و60 دقيقة.',
            'إدخال مرن للساعات (0–99) والدقائق (0–59) والثواني (0–59).',
            'توليد أصوات تنبيه محلياً عبر Web Audio بدون تحميل ملفات خارجية.',
            'عرض العد التنازلي في عنوان التبويب مع وضع التركيز بملء الشاشة.',
          ],
        },
        {
          heading: 'الدراسة بتقنية بومودورو والمطبخ والاجتماعات والتمارين',
          paragraphs: [
            'يساعد تقسيم الوقت على إنجاز المهام بتركيز أكبر دون مشتتات الهاتف. يمكن للطلاب تشغيل مدة 25 دقيقة مع تسمية مخصصة مثل "مراجعة الكيمياء" ثم أخذ استراحة 5 دقائق بضغطة واحدة.',
            'وفي المطبخ أو القاعات الدراسية أو الاجتماعات عن بُعد، يتيح وضع ملء الشاشة قراءة الأرقام بوضوح من مسافة بعيدة مع إمكانية إضافة +1 دقيقة أو +5 دقائق أثناء التشغيل.',
          ],
        },
        {
          heading: 'كيف يولّد Web Audio API نغمات التنبيه محلياً؟',
          paragraphs: [
            'بدلاً من جلب مقاطع صوتية من خوادم خارجية، يولّد مؤقت AHADEX موجات صوتية نقية داخل متصفحك مباشرة باستخدام واجهة Web Audio القياسية، مع خيارات رنين هادئ وصفير كلاسيكي وجرس ناعم.',
            'يمكنك تجربة النغمة قبل بدء الجلسة عبر زر اختبار الصوت أو تفعيل الكتم في أماكن العمل الهادئة للاكتفاء بالتنبيه البصري.',
          ],
        },
        {
          heading: 'اختصارات لوحة المفاتيح ومتابعة التبويب',
          paragraphs: [
            'استخدم مفتاح المسافة (Space) لبدء المؤقت أو إيقافه مؤقتاً ومفتاح R لإعادة الضبط عندما لا يكون المؤشر داخل حقل نصي.',
            'كما يعرض خيار عنوان التبويب الوقت المتبقي باستمرار بجانب اسم المهمة أثناء تنقلك بين تبويبات العمل.',
          ],
        },
        {
          heading: 'خصوصية كاملة وتشغيل محلي بدون خوادم',
          paragraphs: [
            'تبقى تسميات الجلسات والمدد الزمنية وتفضيلات الصوت داخل ذاكرة المتصفح فقط ولا تُرسل إلى أي خادم خارجي أو قاعدة بيانات.',
            'بعد تحميل الصفحة يعمل حساب الوقت وتوليد الصوت محلياً على جهازك، مع ملاحظة أن استمرار العمل دون إنترنت بعد تحديث الصفحة غير مضمون بدون تخزين مسبق.',
          ],
        },
        {
          heading: 'حلول سريعة لمشكلات الصوت وقفل الشاشة',
          paragraphs: [
            'إذا لم تسمع رنين التنبيه عند انتهاء العد، تأكد من رفع مستوى صوت النظام وإلغاء كتم التبويب وضغط زر اختبار الصوت قبل البدء.',
          ],
          list: [
            'قفل شاشة الهاتف: قد تُوقف أنظمة iOS وAndroid المؤقتات في الخلفية عند إغلاق الشاشة بالكامل.',
            'وضع السكون في الحاسوب: لا يمكن لأي متصفح إطلاق صوت تنبيه إذا دخل النظام في وضع السكون الكامل.',
            'وضع عدم الإزعاج: قد يُخفي إشعارات سطح المكتب المنبثقة حتى مع منح الإذن.',
          ],
        },
      ],
      howItWorksHeading: 'كيفية استخدام المؤقت في 3 خطوات',
      howItWorks: [
        {
          step: 1,
          title: 'اختر مدة جاهزة أو مخصصة',
          body: 'انقر على أحد الإعدادات السريعة أو أدخل الساعات والدقائق والثواني مع تسمية اختيارية.',
        },
        {
          step: 2,
          title: 'حدد صوت التنبيه والخيارات',
          body: 'اختر النغمة ومستوى الصوت وجرّبها عبر زر اختبار الصوت.',
        },
        {
          step: 3,
          title: 'ابدأ العد التنازلي وتابعه',
          body: 'ابدأ المؤقت، أضف دقائق إضافية عند الحاجة، أو فعّل وضع ملء الشاشة للتركيز.',
        },
      ],
      useCasesHeading: 'استخدامات شائعة للمؤقت التنازلي',
      useCases: [
        {
          title: 'جلسات الدراسة وبومودورو',
          body: 'قسّم وقت المذاكرة إلى فترات 25 دقيقة تركيز و5 دقائق راحة بوضوح تام.',
        },
        {
          title: 'ضبط وقت العروض والاجتماعات',
          body: 'اعرض الوقت المتبقي بملء الشاشة للمتحدثين خلال الندوات والاجتماعات.',
        },
        {
          title: 'الطهي والخبز وتحضير القهوة',
          body: 'تابع مدد الطهي الدقيقة مع إمكانية إضافة دقيقة إضافية دون إعادة التشغيل.',
        },
        {
          title: 'التمارين الرياضية وفترات الراحة',
          body: 'اضبط فترات التمرين والاستراحة بإشارات صوتية واضحة وعالية التباين.',
        },
      ],
      supportedFormatsHeading: 'المواصفات التقنية ودقة التوقيت',
      tableHeaders: {
        format: 'الميزة',
        mime: 'التقنية / API',
        handling: 'آلية العمل',
        note: 'الفائدة',
      },
      supportedFormatsTable: [
        {
          name: 'دقة العد التنازلي',
          mime: 'performance.now()',
          handling: 'مقارنة الطابع الزمني المستهدف',
          note: 'يمنع انحراف الوقت عند تباطؤ التبويبات الخلفية.',
        },
        {
          name: 'الحد الأقصى للمدة',
          mime: '99:59:59',
          handling: 'ساعات (0–99) ودقائق وثوانٍ',
          note: 'يدعم التمارين القصيرة وجلسات العمل الطويلة.',
        },
        {
          name: 'محرك التنبيه الصوتي',
          mime: 'Web Audio API',
          handling: 'توليد نغمات محلياً بالمتصفح',
          note: 'لا يحتاج لتحميل ملفات صوتية خارجية.',
        },
        {
          name: 'أوضاع العرض والاختصارات',
          mime: 'Fullscreen / Title',
          handling: 'عنوان التبويب المباشر واختصارات المفاتيح',
          note: 'متابعة سريعة للوقت أثناء تعدد المهام.',
        },
      ],
      privacy: {
        heading: 'الخصوصية والتشغيل المحلي داخل المتصفح',
        paragraphs: [
          'تظل تسميات المؤقت والمدد المحددة وتفضيلات الصوت محصورة في ذاكرة المتصفح الحالية ولا يتم إرسال أي بيانات إلى الخوادم.',
          'تُنشأ النغمات عبر مذبذبات Web Audio القياسية على جهازك مباشرة دون أي طلبات وسائط خارجية.',
        ],
      },
      limitations: {
        heading: 'القيود التقنية وسلوك النظام',
        list: [
          'دخول الحاسوب أو الهاتف في وضع السكون الكامل يوقف عمل المتصفح مؤقتاً حتى استيقاظ الجهاز.',
          'إغلاق التبويب ينهي المؤقت النشط لأن الحساب يتم في ذاكرة الجلسة المحلية فقط.',
          'قفل شاشة الجوال قد يقيّد تشغيل الصوت تلقائياً في بعض متصفحات الهواتف.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة (FAQ)',
      faq: [
        {
          question: 'هل يبقى المؤقت دقيقاً عند الانتقال إلى تبويب آخر؟',
          answer:
            'نعم، يحسب المؤقت الوقت المتبقي مقارنة بالوقت المستهدف عبر الساعة الرتيبة للمتصفح فلا يتأثر بتباطؤ التبويبات الخلفية.',
        },
        {
          question: 'كيف أختبر صوت التنبيه قبل بدء المؤقت؟',
          answer:
            'اضغط زر اختبار الصوت في قسم إعدادات التنبيه لسماع النغمة المختارة فوراً بالمستوى المحدد.',
        },
        {
          question: 'ما أطول مدة يمكن ضبطها في المؤقت؟',
          answer: 'يمكنك ضبط أي مدة تبدأ من ثانية واحدة وحتى 99 ساعة و59 دقيقة و59 ثانية.',
        },
        {
          question: 'هل يمكن زيادة الوقت أثناء عمل المؤقت؟',
          answer:
            'نعم، توفر أزرار +1 د و+5 د إضافة فورية للوقت سواء كان المؤقت يعمل أو متوقفاً مؤقتاً.',
        },
        {
          question: 'هل يعمل المؤقت بدون اتصال بالإنترنت؟',
          answer:
            'بعد تحميل الصفحة يعمل العد التنازلي والصوت محلياً داخل الذاكرة، لكن استمرار العمل عند انقطاع الشبكة بعد إعادة تحميل الصفحة غير مضمون.',
        },
        {
          question: 'هل تُحفظ تسميات المؤقت وجداولي على الخادم؟',
          answer: 'لا، جميع المدخلات والتفضيلات تبقى محلياً في جلستك الحالية ولا تُرسل لأي خادم.',
        },
        {
          question: 'ما اختصارات لوحة المفاتيح المتاحة؟',
          answer:
            'اضغط Space للبدء أو الإيقاف المؤقت واضغط R لإعادة الضبط عندما لا تكون داخل حقل كتابة.',
        },
        {
          question: 'لماذا لم أسمع رنين التنبيه عند انتهاء المؤقت؟',
          answer:
            'تحقق من عدم تفعيل خيار الكتم، وارفع شريط الصوت، وتأكد من أن صوت الجهاز والتبويب غير مكتومين.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات متصفح أخرى ذات صلة',
      internalLinks: [
        { label: 'ساعة الإيقاف عبر الإنترنت', path: '/online-stopwatch/' },
        { label: 'عداد الكلمات', path: '/word-counter/' },
        { label: 'الآلة الحاسبة العلمية', path: '/scientific-calculator/' },
        { label: 'سياسة الخصوصية', path: '/privacy-policy/' },
      ],
      referencesHeading: 'المراجع التقنية',
      references: [
        {
          label: 'MDN Web Docs – واجهة performance.now()',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Performance/now',
          note: 'معيار التوقيت عالي الدقة لمنع انحراف المؤقتات في المتصفح.',
        },
        {
          label: 'MDN Web Docs – دليل Web Audio API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API',
          note: 'الواجهة البرمجية لتوليد نغمات التنبيه محلياً بدون ملفات خارجية.',
        },
      ],
    },
    schema: {
      name: 'مؤقت AHADEX عبر الإنترنت',
      description:
        'مؤقت عد تنازلي مجاني في المتصفح بإعدادات سريعة ومدد مخصصة وتنبيهات Web Audio وعرض مباشر في عنوان التبويب.',
      browserRequirements: 'يتطلب متصفحاً حديثاً يدعم JavaScript وWeb Audio API.',
      featureList: [
        'عد تنازلي دقيق يعتمد على الطابع الزمني الرتيب',
        'إعدادات سريعة تشمل بومودورو 25 دقيقة',
        'إدخال مخصص للساعات والدقائق والثواني',
        'نغمات تنبيه محلية عبر Web Audio مع التحكم بالصوت والكتم',
        'وضع ملء الشاشة وعرض العد في عنوان التبويب',
      ],
      breadcrumbHome: 'أدوات AHADEX',
      breadcrumbTool: 'المؤقت التنازلي',
    },
  },
};
