/**
 * Single source of truth for the AHADEX Tools founder / author profile.
 * Contains only real, user-confirmed facts (city/country level only — no street address).
 */

import { localizePath, type AppLocale } from '../i18n/config';

export interface AuthorProfileLocale {
  readonly role: string;
  readonly locationLabel: string;
  readonly shortBio: string;
  readonly fullBio: string;
  readonly cardEyebrow: string;
  readonly compactLabel: string;
  readonly viewProfileLabel: string;
  readonly contactEmailLabel: string;
  readonly whatsappLabel: string;
  readonly linkedinLabel: string;
  readonly githubLabel: string;
  readonly facebookLabel: string;
}

export const FOUNDER_PROFILE = {
  idFragment: '#founder',
  name: 'Mohammad Ahad',
  jobTitle: 'Founder & CEO',
  organizationName: 'AHADEX Tools',
  imagePath: '/authors/mohammad-ahad.webp',
  imageWidth: 480,
  imageHeight: 480,
  email: 'mdahadvi99@gmail.com',
  phone: '+971507975837',
  whatsappUrl: 'https://wa.me/971507975837',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/mohammad-ahad-a4b3b2267',
    github: 'https://github.com/mdahadvi91',
    facebook: 'https://www.facebook.com/hm.hridoy.ahamed.2025',
  },
  locales: {
    en: {
      role: 'Founder & CEO, AHADEX Tools',
      locationLabel: 'Based in Dubai, United Arab Emirates · From Nawabganj, Dhaka, Bangladesh',
      shortBio:
        'Founder and CEO of AHADEX Tools. Builds and tests browser-based PDF, image, and everyday utility tools designed to run directly on your device without mandatory uploads or watermarks.',
      fullBio:
        'Mohammad Ahad is the Founder and CEO of AHADEX Tools. Based in Dubai, United Arab Emirates and originally from Nawabganj, Dhaka, Bangladesh, he builds, maintains, and reviews the platform’s client-side PDF, image, CV, and productivity utilities so everyday users on both mobile phones and laptops can complete file tasks quickly without creating accounts or uploading private files to remote servers. Every visual step-by-step guide and FAQ is written against the live browser controls tested on this site.',
      cardEyebrow: 'Meet the Founder & Author',
      compactLabel: 'Written & reviewed by',
      viewProfileLabel: 'About the author',
      contactEmailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      facebookLabel: 'Facebook',
    },
    bn: {
      role: 'প্রতিষ্ঠাতা ও প্রধান নির্বাহী (CEO), AHADEX Tools',
      locationLabel: 'বর্তমান অবস্থান: দুবাই, সংযুক্ত আরব আমিরাত · নবাবগঞ্জ, ঢাকা, বাংলাদেশ',
      shortBio:
        'AHADEX Tools-এর প্রতিষ্ঠাতা ও CEO। মোবাইল ও ল্যাপটপে ফাইল সার্ভারে আপলোড বা ওয়াটারমার্ক ছাড়াই সরাসরি ব্রাউজারে কাজ করার জন্য PDF, ইমেজ ও দৈনন্দিন ইউটিলিটি টুল তৈরি ও পরীক্ষা করেন।',
      fullBio:
        'মোহাম্মদ আহাদ (Mohammad Ahad) AHADEX Tools-এর প্রতিষ্ঠাতা ও প্রধান নির্বাহী (CEO)। তিনি বর্তমানে সংযুক্ত আরব আমিরাতের দুবাই শহরে বসবাস করেন এবং তাঁর স্থায়ী নিবাস বাংলাদেশের ঢাকার নবাবগঞ্জে। সাধারণ মোবাইল ও ল্যাপটপ ব্যবহারকারীরা যেন অ্যাকাউন্ট খোলা বা ব্যক্তিগত ফাইল সার্ভারে আপলোড না করেই দ্রুত PDF, ইমেজ, CV ও দৈনন্দিন ফাইল-প্রসেসিং কাজ শেষ করতে পারেন—সেই লক্ষ্যে তিনি প্ল্যাটফর্মের প্রতিটি ব্রাউজার-ভিত্তিক টুল তৈরি, রক্ষণাবেক্ষণ ও যাচাই করেন। সাইটের প্রতিটি ভিজ্যুয়াল গাইড ও FAQ সরাসরি চালু থাকা টুলের স্ক্রিন দেখে লেখা ও পরীক্ষা করা হয়।',
      cardEyebrow: 'প্রতিষ্ঠাতা ও লেখক পরিচিতি',
      compactLabel: 'লিখেছেন ও যাচাই করেছেন',
      viewProfileLabel: 'লেখক সম্পর্কে জানুন',
      contactEmailLabel: 'ইমেইল',
      whatsappLabel: 'WhatsApp',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      facebookLabel: 'Facebook',
    },
    ar: {
      role: 'المؤسس والرئيس التنفيذي، AHADEX Tools',
      locationLabel: 'مقيم في دبي، الإمارات العربية المتحدة · من نوابجانج، دكا، بنغلاديش',
      shortBio:
        'مؤسس AHADEX Tools ورئيسها التنفيذي. يطوّر ويختبر أدوات PDF والصور والأدوات اليومية التي تعمل مباشرة داخل المتصفح على الجوال والكمبيوتر دون رفع إلزامي أو علامات مائية.',
      fullBio:
        'محمد أحد (Mohammad Ahad) هو المؤسس والرئيس التنفيذي لمنصة AHADEX Tools. يقيم حاليًا في دبي بدولة الإمارات العربية المتحدة، وينحدر من نوابجانج في دكا ببنغلاديش. يبني ويدير ويراجع أدوات PDF والصور والسيرة الذاتية والإنتاجية التي تعمل محليًا داخل المتصفح، ليتمكن المستخدمون على الهواتف وأجهزة الكمبيوتر المحمولة من إنجاز مهامهم اليومية بسرعة دون إنشاء حسابات أو رفع ملفاتهم الخاصة إلى خوادم خارجية. وتُكتب جميع الأدلة المصوّرة والأسئلة الشائعة وتُراجع استنادًا إلى واجهة الأدوات الفعلية على الموقع.',
      cardEyebrow: 'تعرّف على المؤسس والكاتب',
      compactLabel: 'كتبها وراجعها',
      viewProfileLabel: 'نبذة عن الكاتب',
      contactEmailLabel: 'البريد الإلكتروني',
      whatsappLabel: 'واتساب',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      facebookLabel: 'Facebook',
    },
  } satisfies Record<AppLocale, AuthorProfileLocale>,
} as const;

export function buildFounderPersonJsonLd(
  origin: string,
  locale: AppLocale = 'en',
): Record<string, unknown> {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const copy = FOUNDER_PROFILE.locales[locale];
  const profileUrl = `${cleanOrigin}${localizePath('/about/', locale)}${FOUNDER_PROFILE.idFragment}`;

  return {
    '@type': 'Person',
    '@id': `${cleanOrigin}/${FOUNDER_PROFILE.idFragment}`,
    name: FOUNDER_PROFILE.name,
    jobTitle: FOUNDER_PROFILE.jobTitle,
    description: copy.shortBio,
    url: profileUrl,
    image: {
      '@type': 'ImageObject',
      url: `${cleanOrigin}${FOUNDER_PROFILE.imagePath}`,
      width: FOUNDER_PROFILE.imageWidth,
      height: FOUNDER_PROFILE.imageHeight,
    },
    email: `mailto:${FOUNDER_PROFILE.email}`,
    telephone: FOUNDER_PROFILE.phone,
    homeLocation: {
      '@type': 'Place',
      name: 'Dubai, United Arab Emirates',
    },
    worksFor: {
      '@type': 'Organization',
      '@id': `${cleanOrigin}/#organization`,
      name: FOUNDER_PROFILE.organizationName,
      url: `${cleanOrigin}/`,
    },
    sameAs: [
      FOUNDER_PROFILE.socialLinks.linkedin,
      FOUNDER_PROFILE.socialLinks.github,
      FOUNDER_PROFILE.socialLinks.facebook,
    ],
  };
}
