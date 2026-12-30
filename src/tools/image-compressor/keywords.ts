/**
 * Keyword map for the Image Compressor tool. Used for SEO validators
 * and content review. Targets genuine high-intent organic search queries
 * distinct from Image Resizer and PDF tools.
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
  primary: 'image compressor',
  secondary: [
    'compress image online',
    'compress jpg',
    'compress png',
    'compress webp',
    'reduce image size',
    'photo compressor',
    'image compression tool',
  ],
  longTail: [
    'compress image without uploading',
    'compress image to kb',
    'compress jpg without losing quality',
    'compress png without uploading',
    'reduce photo file size in browser',
    'shrink jpeg file size online',
    'bulk image compressor no signup',
    'reduce image file size for website',
    'compress image under 100kb online',
    'compress image under 200kb for form',
    'compress passport photo without uploading',
    'free image compressor no watermark',
  ],
  guideKeywords: [
    'batch image compression guide',
    'step by step image compressor tutorial',
    'how to shrink photo size for web without losing quality',
    'webp vs jpg vs png compression guide',
    'how to compress multiple photos to zip',
  ],
  localized: {
    en: {
      primary: 'image compressor',
      secondary: [
        'compress image online',
        'compress jpg',
        'compress png',
        'compress webp',
        'reduce image size',
        'photo compressor',
        'image compression tool',
      ],
      longTail: [
        'compress image without uploading',
        'compress image to kb',
        'compress jpg without losing quality',
        'compress image under 100kb online',
        'bulk image compressor no signup',
        'compress passport photo without uploading',
      ],
      guide: [
        'batch image compression guide',
        'step by step image compressor tutorial',
        'how to shrink photo size for web without losing quality',
        'webp vs jpg vs png compression guide',
      ],
    },
    bn: {
      primary: 'ইমেজ কমপ্রেসর ও ছবির সাইজ কমানোর টুল',
      secondary: [
        'ছবির সাইজ কমান',
        'ফটোর এমবি কমান',
        'ছবি কমপ্রেস অনলাইন',
        'JPG PNG WebP সাইজ কমান',
        'একসাথে অনেক ছবি কমপ্রেস',
        'ফ্রি ফটো কমপ্রেসর',
      ],
      longTail: [
        'আপলোড ছাড়াই ছবির সাইজ ১০০ KB করুন',
        'কোয়ালিটি ঠিক রেখে ছবির এমবি কমান',
        'পাসপোর্ট ও চাকরির ফর্মের ছবি কমপ্রেস',
        'একাধিক ছবি একসাথে কমপ্রেস করে ZIP ডাউনলোড',
      ],
      guide: [
        'কীভাবে ছবির সাইজ কমাবেন কোয়ালিটি নষ্ট না করে',
        'অনলাইন ফর্মের জন্য ছবি ১০০ KB করার নিয়ম',
        'একাধিক ছবি একসাথে কমপ্রেস করার গাইড',
        'WebP নাকি JPG কোন ফরম্যাটে সাইজ কম হয়',
      ],
    },
    ar: {
      primary: 'ضغط الصور وتصغير حجمها اون لاين',
      secondary: [
        'ضغط الصور',
        'تصغير حجم الصورة',
        'تقليل حجم الصور',
        'ضغط الصور بدون فقدان الجودة',
        'ضغط عدة صور دفعة واحدة',
        'تصغير حجم JPG وPNG وWebP',
        'ضغط الصور للويب',
        'برنامج ضغط الصور اون لاين',
      ],
      longTail: [
        'تقليل حجم الصورة إلى أقل من 100 كيلوبايت',
        'ضغط الصور بدون رفعها لأي خادم',
        'ضغط مجموعة صور وتحميلها في ملف ZIP',
        'تصغير حجم صور الجواز ونماذج التقديم مجاناً',
        'تقليل حجم الصور دون علامة مائية أو تسجيل',
      ],
      guide: [
        'طريقة ضغط الصور بدون فقدان الجودة خطوة بخطوة',
        'كيفية تصغير حجم الصورة بالبكسل والكيلوبايت',
        'شرح ضغط عدة صور دفعة واحدة وتنزيلها ZIP',
        'الفرق بين WebP وJPG وPNG في تقليل حجم الصور',
      ],
    },
  },
  intents: ['transactional', 'informational'],
};

export default keywords;
