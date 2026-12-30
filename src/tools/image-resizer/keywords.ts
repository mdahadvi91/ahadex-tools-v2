/**
 * Keyword map for the Image Resizer tool. Targets pixel dimension,
 * aspect-ratio, and social-preset organic search intent across EN, BN, and AR
 * without overlapping Image Compressor or Blur Photo keywords.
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
  primary: 'image resizer',
  secondary: [
    'resize image online',
    'resize jpg',
    'resize png',
    'resize webp',
    'change image dimensions',
    'resize photo by pixels',
    'image dimension converter',
  ],
  longTail: [
    'resize image without uploading',
    'resize image to exact pixel dimensions',
    'resize image keeping aspect ratio',
    'resize image by percentage in browser',
    'resize photo for instagram 1080x1080',
    'youtube thumbnail resizer 1280x720',
    'client-side image resizer no signup',
    'resize multiple photos in browser',
  ],
  guideKeywords: [
    'batch image resizer guide',
    'step by step image resize tutorial',
    'how to resize photos without stretching or blurring',
    'social media image dimensions guide',
    'how to resize multiple images to zip',
  ],
  localized: {
    en: {
      primary: 'image resizer',
      secondary: [
        'resize image online',
        'resize jpg',
        'resize png',
        'resize webp',
        'change image dimensions',
        'resize photo by pixels',
        'image dimension converter',
      ],
      longTail: [
        'resize image without uploading',
        'resize image to exact pixel dimensions',
        'resize image keeping aspect ratio',
        'resize photo for instagram 1080x1080',
        'youtube thumbnail resizer 1280x720',
        'resize multiple photos in browser',
      ],
      guide: [
        'batch image resizer guide',
        'step by step image resize tutorial',
        'how to resize photos without stretching or blurring',
        'social media image dimensions guide',
      ],
    },
    bn: {
      primary: 'ইমেজ রিসাইজার ও ছবির মাপ পরিবর্তনের টুল',
      secondary: [
        'ছবির মাপ পরিবর্তন',
        'পিক্সেল মাপ পরিবর্তন',
        'ছবি রিসাইজ অনলাইন',
        'পাসপোর্ট সাইজ ছবি',
        'একসাথে অনেক ছবি রিসাইজ',
        'ইনস্টাগ্রাম ও ইউটিউব ছবির মাপ',
      ],
      longTail: [
        'আপলোড ছাড়াই ছবির পিক্সেল মাপ পরিবর্তন করুন',
        'অনুপাত ঠিক রেখে ছবি রিসাইজ করার নিয়ম',
        'পাসপোর্ট ও অনলাইন ফর্মের ছবির মাপ ৩০০x৩০০',
        'একাধিক ছবি একসাথে রিসাইজ করে ZIP ডাউনলোড',
      ],
      guide: [
        'ছবির মাপ পরিবর্তন করার ধাপে ধাপে গাইড',
        'ছবি চ্যাপ্টা বা ঝাপসা না করে রিসাইজ করার নিয়ম',
        'ফেসবুক ইনস্টাগ্রাম ও ইউটিউব থাম্বনেইলের সঠিক মাপ',
        'একসাথে একাধিক ছবি ব্যাচ রিসাইজ করার উপায়',
      ],
    },
    ar: {
      primary: 'تغيير حجم الصورة وتعديل أبعادها بالبكسل',
      secondary: [
        'تعديل مقاس الصورة',
        'تصغير أبعاد الصورة',
        'تغيير حجم الصور اون لاين',
        'تغيير مقاس الصورة بالبكسل',
        'تغيير حجم عدة صور دفعة واحدة',
        'مقاسات صور انستقرام ويوتيوب',
        'أداة تعديل أبعاد الصور',
      ],
      longTail: [
        'تعديل أبعاد الصورة بدون رفعها للإنترنت',
        'تغيير مقاس الصورة مع الحفاظ على النسبة الأصلية',
        'تغيير حجم صور المنتجات والمنشورات وتنزيلها ZIP',
        'تجهيز صورة الهوية أو الجواز بمقاس 300×300 بكسل',
        'تحويل مقاس الصورة بنسبة مئوية داخل المتصفح',
      ],
      guide: [
        'شرح تغيير مقاس الصورة بالبكسل خطوة بخطوة',
        'كيفية تعديل أبعاد الصورة دون تشويه أو تمطيط',
        'دليل مقاسات صور إنستغرام وفيسبوك ويوتيوب الرسمية',
        'طريقة تغيير حجم مجموعة صور دفعة واحدة وتنزيلها ZIP',
      ],
    },
  },
  intents: ['transactional', 'informational'],
};

export default keywords;
