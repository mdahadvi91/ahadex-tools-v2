/**
 * Localized EN, BN, and AR (RTL) UI copy for the Photoshop-style Fullscreen
 * Batch Image Compressor Studio.
 */

import type { AppLocale } from '../../../i18n/config';

export interface CompressStudioCopy {
  readonly brandTitle: string;
  readonly themeDark: string;
  readonly themeLight: string;
  readonly dropTitle: string;
  readonly dropSubtitle: string;
  readonly demoHint: string;
  readonly demoButton: string;
  readonly demoLoading: string;
  readonly closeFullscreen: string;
  readonly openFullscreen: string;
  readonly addMorePhotos: string;
  readonly addBtn: string;
  readonly compareBtn: string;
  readonly exitCompareBtn: string;
  readonly beforeLabel: string;
  readonly afterLabel: string;
  readonly zoomHint: string;
  readonly resetZoom: string;
  readonly compressAllBtn: (count: number) => string;
  readonly compressOneBtn: string;
  readonly compressingLabel: (done: number, total: number) => string;
  readonly recompressBtn: string;
  readonly downloadBtn: string;
  readonly downloadZipBtn: (count: number) => string;
  readonly downloadAllBtn: (count: number) => string;
  readonly packingZip: string;
  readonly clearAllBtn: string;
  readonly badgeQueue: string;
  readonly badgeSaved: (percent: number) => string;
  readonly badgeMinimize: string;
  readonly tabQueue: string;
  readonly tabSelected: string;
  readonly scopeLabel: string;
  readonly scopeAll: string;
  readonly scopeSelected: string;
  readonly formatLabel: string;
  readonly presetsLabel: string;
  readonly presetSmaller: string;
  readonly presetBalanced: string;
  readonly presetHQ: string;
  readonly qualityLabel: string;
  readonly pngLosslessNote: string;
  readonly resizeLabel: string;
  readonly resizeOriginal: string;
  readonly resizeCustom: string;
  readonly resizePxPlaceholder: string;
  readonly customTag: string;
  readonly batchTag: string;
  readonly previewingLive: string;
  readonly statusPending: string;
  readonly statusReady: string;
  readonly statusStale: string;
  readonly smallerPct: (percent: number) => string;
  readonly largerPct: (percent: number) => string;
  readonly sameSize: string;
  readonly selectedSummaryTitle: string;
  readonly useBatchSettingsBtn: string;
  readonly customizeThisBtn: string;
  readonly selectedHintGlobal: string;
  readonly selectedHintCustom: string;
  readonly totalSavedSummary: (orig: string, next: string, percent: number) => string;
  readonly removePhotoAria: string;
  readonly collapsedCardTitle: (count: number) => string;
  readonly collapsedCardSub: (orig: string, next: string, percent: number) => string;
  readonly queueEmptyText: string;
}

export const COMPRESS_STUDIO_COPY: Record<AppLocale, CompressStudioCopy> = {
  en: {
    brandTitle: 'AHADEX Compress Studio',
    themeDark: 'Dark',
    themeLight: 'Light',
    dropTitle: 'Drop one or many photos here, or click to browse',
    dropSubtitle: 'JPG, PNG, WebP, GIF, or AVIF — batch compressed locally in your browser',
    demoHint: 'No photos handy? Load 3 rich sample images locally to test batch controls.',
    demoButton: 'Try Sample Batch (3)',
    demoLoading: 'Loading…',
    closeFullscreen: 'Close fullscreen',
    openFullscreen: 'Open Fullscreen Studio',
    addMorePhotos: 'Add more photos',
    addBtn: '+ Add',
    compareBtn: 'Compare',
    exitCompareBtn: 'Exit Compare',
    beforeLabel: 'Original',
    afterLabel: 'Compressed',
    zoomHint: 'Pinch / Scroll to zoom · Drag slider to compare',
    resetZoom: 'Reset',
    compressAllBtn: (n) => (n === 1 ? 'Compress Photo' : `Compress All (${n})`),
    compressOneBtn: 'Compress',
    compressingLabel: (done, total) => `Compressing ${done}/${total}`,
    recompressBtn: 'Apply & Re-compress',
    downloadBtn: 'Download',
    downloadZipBtn: (n) => `Download ZIP (${n})`,
    downloadAllBtn: (n) => `Download All (${n})`,
    packingZip: 'Packing ZIP…',
    clearAllBtn: 'Clear queue',
    badgeQueue: 'Queue',
    badgeSaved: (pct) => `−${pct}%`,
    badgeMinimize: 'Minimize panel',
    tabQueue: 'Queue',
    tabSelected: 'This Photo',
    scopeLabel: 'Apply to',
    scopeAll: 'All Photos',
    scopeSelected: 'This Photo',
    formatLabel: 'Format',
    presetsLabel: 'Preset',
    presetSmaller: 'Smaller',
    presetBalanced: 'Balanced',
    presetHQ: 'High Quality',
    qualityLabel: 'Quality',
    pngLosslessNote: 'PNG uses lossless encoding (use WebP or JPG for smaller photo files).',
    resizeLabel: 'Max Size',
    resizeOriginal: 'Original',
    resizeCustom: 'Custom',
    resizePxPlaceholder: 'px',
    customTag: 'Custom',
    batchTag: 'Batch',
    previewingLive: 'Updating preview…',
    statusPending: 'Pending',
    statusReady: 'Ready',
    statusStale: 'Changed',
    smallerPct: (pct) => `−${pct}%`,
    largerPct: (pct) => `+${pct}%`,
    sameSize: '0%',
    selectedSummaryTitle: 'Active Photo Settings',
    useBatchSettingsBtn: 'Follow Batch Settings',
    customizeThisBtn: 'Customize Only This Photo',
    selectedHintGlobal:
      'Currently using global batch settings. Switch to custom to keep a screenshot as PNG while photos stay WebP.',
    selectedHintCustom: 'This photo has its own independent format, quality, and resize settings.',
    totalSavedSummary: (orig, next, pct) => `Total: ${orig} → ${next} (−${pct}%)`,
    removePhotoAria: 'Remove photo from queue',
    collapsedCardTitle: (n) =>
      n === 1 ? '1 photo loaded in studio' : `${n} photos in batch studio`,
    collapsedCardSub: (orig, next, pct) =>
      pct > 0
        ? `${orig} → ${next} (−${pct}% saved) · Ready locally`
        : `${orig} total · Ready locally`,
    queueEmptyText: 'Add photos to build your batch queue.',
  },
  bn: {
    brandTitle: 'AHADEX Compress Studio',
    themeDark: 'ডার্ক',
    themeLight: 'লাইট',
    dropTitle: 'এক বা একসাথে অনেকগুলো ছবি এখানে ছাড়ুন বা সিলেক্ট করুন',
    dropSubtitle: 'JPG, PNG, WebP, GIF বা AVIF — সব ছবি ব্রাউজারেই নিরাপদে কমপ্রেস হয়',
    demoHint: 'হাতে ছবি নেই? ৩টি নমুনা ছবি লোড করে ব্যাচ কন্ট্রোল টেস্ট করুন।',
    demoButton: 'নমুনা ব্যাচ দেখুন (৩)',
    demoLoading: 'লোড হচ্ছে…',
    closeFullscreen: 'ফুলস্ক্রিন বন্ধ করুন',
    openFullscreen: 'ফুলস্ক্রিন স্টুডিও খুলুন',
    addMorePhotos: 'আরও ছবি যোগ করুন',
    addBtn: '+ যোগ করুন',
    compareBtn: 'তুলনা',
    exitCompareBtn: 'তুলনা বন্ধ',
    beforeLabel: 'মূল ছবি',
    afterLabel: 'কমপ্রেসড',
    zoomHint: '২ আঙুলে জুম করুন · স্লাইডার সরিয়ে তুলনা করুন',
    resetZoom: 'রিসেট',
    compressAllBtn: (n) => (n === 1 ? 'কমপ্রেস করুন' : `সব কমপ্রেস (${n})`),
    compressOneBtn: 'কমপ্রেস',
    compressingLabel: (done, total) => `কমপ্রেস হচ্ছে ${done}/${total}`,
    recompressBtn: 'আবার কমপ্রেস',
    downloadBtn: 'ডাউনলোড',
    downloadZipBtn: (n) => `ZIP ডাউনলোড (${n})`,
    downloadAllBtn: (n) => `সব ডাউনলোড (${n})`,
    packingZip: 'ZIP তৈরি হচ্ছে…',
    clearAllBtn: 'সব মুছুন',
    badgeQueue: 'কিউ',
    badgeSaved: (pct) => `−${pct}%`,
    badgeMinimize: 'প্যানেল মিনিমাইজ করুন',
    tabQueue: 'তালিকা',
    tabSelected: 'এই ছবি',
    scopeLabel: 'প্রয়োগ করুন',
    scopeAll: 'সব ছবিতে',
    scopeSelected: 'শুধু এই ছবি',
    formatLabel: 'ফরম্যাট',
    presetsLabel: 'প্রিসেট',
    presetSmaller: 'ছোট সাইজ',
    presetBalanced: 'ব্যালেন্সড',
    presetHQ: 'উচ্চ মান',
    qualityLabel: 'কোয়ালিটি',
    pngLosslessNote: 'PNG লসলেস ফরম্যাট (ছোট সাইজের জন্য WebP বা JPG নিন)।',
    resizeLabel: 'সর্বোচ্চ সাইজ',
    resizeOriginal: 'মূল',
    resizeCustom: 'কাস্টম',
    resizePxPlaceholder: 'px',
    customTag: 'কাস্টম',
    batchTag: 'ব্যাচ',
    previewingLive: 'প্রিভিউ আপডেট হচ্ছে…',
    statusPending: 'অপেক্ষায়',
    statusReady: 'প্রস্তুত',
    statusStale: 'পরিবর্তিত',
    smallerPct: (pct) => `−${pct}%`,
    largerPct: (pct) => `+${pct}%`,
    sameSize: '0%',
    selectedSummaryTitle: 'সিলেক্ট করা ছবির সেটিংস',
    useBatchSettingsBtn: 'ব্যাচ সেটিংস ব্যবহার করুন',
    customizeThisBtn: 'শুধু এই ছবি আলাদা করুন',
    selectedHintGlobal:
      'এখন সব ছবির সাধারণ সেটিংস চলছে। স্ক্রিনশট PNG রেখে বাকি ছবি WebP করতে আলাদা করুন।',
    selectedHintCustom: 'এই ছবিটির নিজস্ব ফরম্যাট, কোয়ালিটি ও রিসাইজ সেটিংস চালু আছে।',
    totalSavedSummary: (orig, next, pct) => `মোট: ${orig} → ${next} (−${pct}%)`,
    removePhotoAria: 'তালিকা থেকে ছবি সরান',
    collapsedCardTitle: (n) =>
      n === 1 ? '১টি ছবি স্টুডিওতে লোড আছে' : `${n}টি ছবি ব্যাচ স্টুডিওতে আছে`,
    collapsedCardSub: (orig, next, pct) =>
      pct > 0 ? `${orig} → ${next} (−${pct}% কমেছে) · প্রস্তুত` : `মোট ${orig} · প্রস্তুত`,
    queueEmptyText: 'ব্যাচ তৈরি করতে ছবি যোগ করুন।',
  },
  ar: {
    brandTitle: 'AHADEX Compress Studio',
    themeDark: 'داكن',
    themeLight: 'فاتح',
    dropTitle: 'أفلت صورة واحدة أو عدة صور هنا، أو انقر للاختيار',
    dropSubtitle: 'JPG أو PNG أو WebP أو GIF أو AVIF — ضغط جماعي محلي داخل متصفحك',
    demoHint: 'لا توجد صور جاهزة؟ حمّل 3 صور تجريبية محليًا لاختبار الاستوديو.',
    demoButton: 'تجربة دفعة (3)',
    demoLoading: 'جارٍ التحميل…',
    closeFullscreen: 'إغلاق ملء الشاشة',
    openFullscreen: 'فتح استوديو ملء الشاشة',
    addMorePhotos: 'إضافة المزيد من الصور',
    addBtn: '+ إضافة',
    compareBtn: 'مقارنة',
    exitCompareBtn: 'إنهاء المقارنة',
    beforeLabel: 'الأصلية',
    afterLabel: 'المضغوطة',
    zoomHint: 'قرّب بإصبعين · اسحب الفاصل للمقارنة',
    resetZoom: 'إعادة',
    compressAllBtn: (n) => (n === 1 ? 'ضغط الصورة' : `ضغط الكل (${n})`),
    compressOneBtn: 'ضغط',
    compressingLabel: (done, total) => `جارٍ الضغط ${done}/${total}`,
    recompressBtn: 'إعادة الضغط',
    downloadBtn: 'تحميل',
    downloadZipBtn: (n) => `تحميل ZIP (${n})`,
    downloadAllBtn: (n) => `تحميل الكل (${n})`,
    packingZip: 'جارٍ ضغط ZIP…',
    clearAllBtn: 'مسح القائمة',
    badgeQueue: 'القائمة',
    badgeSaved: (pct) => `−${pct}%`,
    badgeMinimize: 'تصغير اللوحة',
    tabQueue: 'القائمة',
    tabSelected: 'هذه الصورة',
    scopeLabel: 'تطبيق على',
    scopeAll: 'جميع الصور',
    scopeSelected: 'هذه الصورة',
    formatLabel: 'الصيغة',
    presetsLabel: 'الإعداد',
    presetSmaller: 'أصغر',
    presetBalanced: 'متوازن',
    presetHQ: 'جودة عالية',
    qualityLabel: 'الجودة',
    pngLosslessNote: 'صيغة PNG بدون فقدان (استخدم WebP أو JPG لحجم أصغر).',
    resizeLabel: 'أقصى حجم',
    resizeOriginal: 'الأصلي',
    resizeCustom: 'مخصص',
    resizePxPlaceholder: 'px',
    customTag: 'مخصص',
    batchTag: 'جماعي',
    previewingLive: 'تحديث المعاينة…',
    statusPending: 'قيد الانتظار',
    statusReady: 'جاهز',
    statusStale: 'معدّل',
    smallerPct: (pct) => `−${pct}%`,
    largerPct: (pct) => `+${pct}%`,
    sameSize: '0%',
    selectedSummaryTitle: 'إعدادات الصورة النشطة',
    useBatchSettingsBtn: 'اتّباع إعدادات الدفعة',
    customizeThisBtn: 'تخصيص هذه الصورة فقط',
    selectedHintGlobal:
      'تستخدم هذه الصورة الإعدادات الجماعية. خصصها لإبقاء لقطة الشاشة بصيغة PNG بينما تبقى الصور WebP.',
    selectedHintCustom: 'لهذه الصورة إعدادات مستقلة للصيغة والجودة والحجم.',
    totalSavedSummary: (orig, next, pct) => `الإجمالي: ${orig} → ${next} (−${pct}%)`,
    removePhotoAria: 'إزالة الصورة من القائمة',
    collapsedCardTitle: (n) => (n === 1 ? 'صورة واحدة محمّلة' : `${n} صور في استوديو الضغط`),
    collapsedCardSub: (orig, next, pct) =>
      pct > 0 ? `${orig} → ${next} (توفير ${pct}%) · جاهز محليًا` : `الإجمالي ${orig} · جاهز محليًا`,
    queueEmptyText: 'أضف صورًا لبدء قائمة الضغط الجماعي.',
  },
};
