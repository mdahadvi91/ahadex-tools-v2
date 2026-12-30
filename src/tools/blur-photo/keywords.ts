/**
 * Non-overlapping search keyword map dedicated to Privacy Photo Blur & Redact.
 */

export interface LocalizedKeywordSet {
  readonly primary: string;
  readonly secondary: readonly string[];
  readonly longTail: readonly string[];
  readonly guide: readonly string[];
}

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  guideKeywords: readonly string[];
  localized: Record<'en' | 'bn' | 'ar', LocalizedKeywordSet>;
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'blur photo online',
  secondary: [
    'pixelate image online',
    'censor photo online',
    'face blur tool',
    'redact image online',
    'hide sensitive info in photo',
    'blur license plate in photo',
    'solid black redact image',
  ],
  longTail: [
    'how to blur faces in a photo without uploading',
    'pixelate text and numbers in screenshot',
    'censor id card details before sharing',
    'black out sensitive information on image',
    'blur image regions in browser safely',
  ],
  guideKeywords: [
    'photo blur tutorial step by step',
    'how to blur license plate on mobile',
    'guide to redacting sensitive screenshots',
    'blur vs pixelate vs solid redact guide',
    'how to hide id details safely before sharing',
  ],
  localized: {
    en: {
      primary: 'blur photo online',
      secondary: [
        'pixelate image online',
        'censor photo online',
        'face blur tool',
        'redact image online',
        'hide sensitive info in photo',
        'blur license plate in photo',
        'solid black redact image',
      ],
      longTail: [
        'how to blur faces in a photo without uploading',
        'pixelate text and numbers in screenshot',
        'censor id card details before sharing',
        'black out sensitive information on image',
        'blur image regions in browser safely',
      ],
      guide: [
        'photo blur tutorial step by step',
        'how to blur license plate on mobile',
        'guide to redacting sensitive screenshots',
        'blur vs pixelate vs solid redact guide',
      ],
    },
    bn: {
      primary: 'ছবি ব্লার ও মুখ ঝাপসা করার টুল',
      secondary: [
        'ছবি ব্লার অনলাইন',
        'মুখ ঝাপসা করা',
        'ছবি ঝাপসা করার অ্যাপ',
        'নম্বর প্লেট ঢাকা',
        'NID কার্ড ব্লার',
        'স্ক্রিনশট সেন্সর ও রিড্যাক্ট',
        'গোপন তথ্য ঢাকুন',
      ],
      longTail: [
        'আপলোড ছাড়াই ছবিতে মুখ ব্লার করার টুল',
        'মোবাইলে ছবির নির্দিষ্ট অংশ ঝাপসা করা',
        'গাড়ির নম্বর প্লেট মোজাইক করে ঢাকুন',
        'ব্যাংক ও এনআইডি নম্বর কালো বক্স দিয়ে ঢাকুন',
      ],
      guide: [
        'কীভাবে ছবিতে মুখ ব্লার করবেন গাইড',
        'মোবাইলে ছবি ঝাপসা করার নিয়ম ধাপে ধাপে',
        'স্ক্রিনশটের গোপন তথ্য ঢাকার সঠিক পদ্ধতি',
        'ব্লার নাকি সলিড বক্স কোনটি নিরাপদ',
      ],
    },
    ar: {
      primary: 'تمويه وتغبيش الصور اون لاين',
      secondary: [
        'تغبيش الصور',
        'طمس الصور',
        'تضبيب الوجه',
        'تغطية الوجه في الصور',
        'إخفاء الوجوه في الصور',
        'طمس رقم لوحة السيارة',
        'إخفاء البيانات الحساسة في الصور',
        'تغطية رقم الهوية',
        'تظليل جزء من الصورة',
        'تشويش الصورة اون لاين',
      ],
      longTail: [
        'تمويه الوجه في الصورة بدون رفعها',
        'تغبيش جزء من الصورة من الجوال مجاناً',
        'طمس الأرقام والرسائل في لقطة الشاشة',
        'إخفاء معلومات بطاقة الهوية قبل المشاركة',
        'أداة تغبيش الصور بدون برامج وبدون علامة مائية',
      ],
      guide: [
        'طريقة تمويه الوجه في الصورة خطوة بخطوة',
        'كيفية تغبيش جزء من الصورة على الهاتف',
        'شرح طمس رقم لوحة السيارة والبيانات الحساسة',
        'الفرق بين التمويه والبكسلة والتغطية الصلبة',
      ],
    },
  },
  intents: ['transactional', 'informational'],
};

export default keywords;
