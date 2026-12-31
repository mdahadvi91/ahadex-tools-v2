/**
 * Localized EN, BN, and AR keyword map for AI Image Background Remover.
 * Includes transactional tool keywords and informational Visual Guide / Blog
 * keywords with zero cross-tool overlap across sibling AHADEX tools.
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
  primary: 'image background remover',
  secondary: [
    'remove background',
    'background remover',
    'remove background from image',
    'transparent background maker',
    'free background remover online',
    'ai background remover',
    'transparent png maker',
    'photo cutout studio',
  ],
  longTail: [
    'remove image background in browser without uploading',
    'free ai background remover no signup',
    'make image background transparent png online',
    'remove background from product photo locally',
    'client side ai background removal wasm',
    'cut out subject from photo transparent png',
    'change photo background to white or blue online',
    'manual erase restore brush background remover',
  ],
  guideKeywords: [
    'background remover visual guide',
    'step by step remove background tutorial',
    'how to erase and restore cutout edges manually',
    'how to make transparent png for ecommerce',
    'how to change passport photo background color locally',
  ],
  localized: {
    en: {
      primary: 'image background remover',
      secondary: [
        'remove background',
        'background remover',
        'remove background from image',
        'transparent background maker',
        'free background remover online',
        'ai background remover',
        'transparent png maker',
        'photo cutout studio',
      ],
      longTail: [
        'remove image background in browser without uploading',
        'free ai background remover no signup',
        'make image background transparent png online',
        'remove background from product photo locally',
        'change photo background to white or blue online',
        'manual erase restore brush background remover',
      ],
      guide: [
        'background remover visual guide',
        'step by step remove background tutorial',
        'how to erase and restore cutout edges manually',
        'how to make transparent png for ecommerce',
      ],
    },
    bn: {
      primary: 'ছবির ব্যাকগ্রাউন্ড রিমুভার ও পরিবর্তনের টুল',
      secondary: [
        'ব্যাকগ্রাউন্ড রিমুভ',
        'ছবির ব্যাকগ্রাউন্ড পরিবর্তন',
        'ফটোর ব্যাকগ্রাউন্ড মুছুন',
        'পাসপোর্ট ছবির ব্যাকগ্রাউন্ড পরিবর্তন',
        'স্বচ্ছ PNG মেকার',
        'ফ্রি AI ব্যাকগ্রাউন্ড রিমুভার',
        'নীল ও সাদা ব্যাকগ্রাউন্ড ছবি',
      ],
      longTail: [
        'আপলোড ছাড়াই ছবির ব্যাকগ্রাউন্ড রিমুভ করুন',
        'মোবাইলে ফটোর ব্যাকগ্রাউন্ড পরিবর্তন করার নিয়ম',
        'ইরেজ ও রিস্টোর ব্রাশ দিয়ে ছবির ধার ঠিক করা',
        'ই-কমার্স পণ্যের ছবি স্বচ্ছ PNG বানানোর উপায়',
      ],
      guide: [
        'ব্যাকগ্রাউন্ড রিমুভ করার ছবিসহ ধাপে ধাপে গাইড',
        'পাসপোর্ট ছবির ব্যাকগ্রাউন্ড নীল বা সাদা করার নিয়ম',
        'ছবির চুল ও ধার নিখুঁতভাবে কাটার টিপস',
        'স্বচ্ছ PNG ও সাদা ব্যাকগ্রাউন্ড JPG কোনটি ভালো',
      ],
    },
    ar: {
      primary: 'إزالة خلفية الصورة وتغييرها بالذكاء الاصطناعي',
      secondary: [
        'إزالة خلفية الصورة',
        'حذف الخلفية من الصورة',
        'تفريغ الصور مجاناً',
        'تغيير خلفية الصورة',
        'مسح الخلفية بدون علامة مائية',
        'تحويل الصورة إلى PNG شفاف',
        'تغيير خلفية الصورة الشخصية إلى أزرق أو أبيض',
        'استوديو قص الصور بالمتصفح',
      ],
      longTail: [
        'إزالة خلفية الصورة بدون رفعها إلى الإنترنت',
        'حذف خلفية صور المنتجات بالذكاء الاصطناعي مجاناً',
        'تعديل حواف القص بفرشاة المسح والاستعادة',
        'تغيير خلفية الصورة إلى اللون الأبيض للمتاجر الإلكترونية',
        'أداة تفريغ الصور بدون تسجيل أو علامة مائية',
      ],
      guide: [
        'شرح إزالة خلفية الصورة خطوة بخطوة بالصور',
        'طريقة تعديل حواف القص بفرش المسح والاستعادة',
        'كيفية تغيير خلفية الصورة الشخصية إلى أزرق أو أبيض',
        'الفرق بين PNG الشفاف وتصدير الصورة مع خلفية ملونة',
      ],
    },
  },
  intents: ['transactional', 'informational'],
};

export default keywords;
