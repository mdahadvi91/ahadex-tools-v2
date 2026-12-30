/**
 * Full EN / BN / AR (RTL) UI copy for the AHADEX Fullscreen Image Resizer Studio.
 */

import type { AppLocale } from '../../../i18n/config';

export interface ResizeStudioCopy {
  readonly uploadHeading: string;
  readonly uploadSub: string;
  readonly choosePhotosBtn: string;
  readonly trySampleBtn: string;
  readonly sampleLoading: string;
  readonly privacyNote: string;
  readonly studioTitle: string;
  readonly addMoreBtn: string;
  readonly compareBtn: string;
  readonly exitCompareBtn: string;
  readonly themeToLightAria: string;
  readonly themeToDarkAria: string;
  readonly closeStudioBtn: string;
  readonly closeStudioAria: string;
  readonly openStudioBtn: string;
  readonly resizeAllBtn: (count: number) => string;
  readonly resizingLabel: (done: number, total: number) => string;
  readonly downloadBtn: string;
  readonly downloadAllBtn: (count: number) => string;
  readonly downloadZipBtn: (count: number) => string;
  readonly packingZip: string;
  readonly clearAllBtn: string;
  readonly modePixels: string;
  readonly modePercent: string;
  readonly modePresets: string;
  readonly widthShort: string;
  readonly heightShort: string;
  readonly widthAria: string;
  readonly heightAria: string;
  readonly aspectLockLabel: string;
  readonly aspectUnlockLabel: string;
  readonly aspectLockAria: string;
  readonly scaleAria: string;
  readonly presetFitLabel: string;
  readonly presetExactLabel: string;
  readonly formatAria: string;
  readonly qualityLabel: string;
  readonly qualityAria: string;
  readonly losslessNote: string;
  readonly scopeAll: string;
  readonly scopeThis: string;
  readonly scopeAria: string;
  readonly badgeQueue: string;
  readonly badgeDone: (done: number, total: number) => string;
  readonly badgeMinimize: string;
  readonly tabQueue: string;
  readonly tabSelected: string;
  readonly queueEmptyText: string;
  readonly removePhotoAria: string;
  readonly customTag: string;
  readonly selectedSummaryTitle: string;
  readonly selectedHintGlobal: string;
  readonly selectedHintCustom: string;
  readonly useBatchSettingsBtn: string;
  readonly customizeThisBtn: string;
  readonly beforeLabel: string;
  readonly afterLabel: string;
  readonly compareSliderAria: string;
  readonly previewingText: string;
  readonly zoomOutAria: string;
  readonly zoomInAria: string;
  readonly zoomResetTitle: string;
  readonly upscaleWarn: string;
  readonly summaryHeading: (count: number) => string;
  readonly summarySub: (done: number, total: number) => string;
  readonly toastSampleLoaded: string;
  readonly toastResized: (count: number) => string;
  readonly toastZipReady: (count: number) => string;
  readonly presetLabels: Record<string, string>;
}

export const RESIZE_STUDIO_COPY: Record<AppLocale, ResizeStudioCopy> = {
  en: {
    uploadHeading: 'Drop photos to resize in fullscreen',
    uploadSub: 'JPG, PNG, WebP, GIF, AVIF · up to 25 MB each · batch resize + ZIP',
    choosePhotosBtn: 'Choose Photos',
    trySampleBtn: 'Try Sample Batch (3)',
    sampleLoading: 'Preparing samples…',
    privacyNote: '100% local in your browser — photos never leave your device.',
    studioTitle: 'Resize Studio',
    addMoreBtn: '+ Add',
    compareBtn: 'Compare',
    exitCompareBtn: 'Single View',
    themeToLightAria: 'Switch studio to light paper canvas',
    themeToDarkAria: 'Switch studio to dark obsidian canvas',
    closeStudioBtn: 'Close',
    closeStudioAria: 'Close fullscreen resize studio',
    openStudioBtn: 'Open Fullscreen Studio',
    resizeAllBtn: (n) => (n <= 1 ? 'Resize Photo' : `Resize All (${n})`),
    resizingLabel: (done, total) => `Resizing ${done}/${total}…`,
    downloadBtn: 'Download',
    downloadAllBtn: (n) => `Download All (${n})`,
    downloadZipBtn: (n) => `Download ZIP (${n})`,
    packingZip: 'Packing ZIP…',
    clearAllBtn: 'Clear queue',
    modePixels: 'Pixels',
    modePercent: '%',
    modePresets: 'Presets',
    widthShort: 'W',
    heightShort: 'H',
    widthAria: 'Target width in pixels',
    heightAria: 'Target height in pixels',
    aspectLockLabel: 'Lock ratio',
    aspectUnlockLabel: 'Free size',
    aspectLockAria: 'Toggle aspect ratio lock',
    scaleAria: 'Resize percentage scale',
    presetFitLabel: 'Keep Ratio',
    presetExactLabel: 'Exact Box',
    formatAria: 'Output image format',
    qualityLabel: 'Quality',
    qualityAria: 'Output compression quality',
    losslessNote: 'Lossless PNG',
    scopeAll: 'All Photos',
    scopeThis: 'This Photo',
    scopeAria: 'Apply resize settings scope',
    badgeQueue: 'Queue',
    badgeDone: (done, total) => `${done}/${total} ready`,
    badgeMinimize: 'Minimize panel',
    tabQueue: 'Queue',
    tabSelected: 'This Photo',
    queueEmptyText: 'No photos in queue yet.',
    removePhotoAria: 'Remove photo from queue',
    customTag: 'Custom',
    selectedSummaryTitle: 'Per-photo override',
    selectedHintGlobal: 'This photo currently follows your batch resize settings.',
    selectedHintCustom: 'This photo has custom dimensions or format separate from the batch.',
    useBatchSettingsBtn: 'Follow Batch Settings',
    customizeThisBtn: 'Customize Only This Photo',
    beforeLabel: 'Original',
    afterLabel: 'Resized',
    compareSliderAria: 'Compare original and resized image',
    previewingText: 'Updating preview…',
    zoomOutAria: 'Zoom out',
    zoomInAria: 'Zoom in',
    zoomResetTitle: 'Reset zoom to 100%',
    upscaleWarn: 'Upscaling above original size may soften sharpness.',
    summaryHeading: (n) => (n === 1 ? '1 photo in Resize Studio' : `${n} photos in Resize Studio`),
    summarySub: (done, total) => `${done} of ${total} resized and ready to save`,
    toastSampleLoaded: 'Loaded 3 sample photos with different aspect ratios.',
    toastResized: (n) => (n === 1 ? 'Resized 1 photo.' : `Resized ${n} photos.`),
    toastZipReady: (n) => `ZIP archive ready with ${n} resized photos.`,
    presetLabels: {
      'ig-square': 'IG 1080²',
      'ig-portrait': 'IG 4:5',
      'ig-story': 'Story 9:16',
      'yt-thumb': 'YT 1280×720',
      fhd: 'FHD 1920×1080',
      'fb-cover': 'FB Cover',
      'web-800': 'Web 800',
      passport: 'ID 300²',
    },
  },
  bn: {
    uploadHeading: 'ফুলস্ক্রিন স্টুডিওতে রিসাইজ করতে ছবি দিন',
    uploadSub: 'JPG, PNG, WebP, GIF, AVIF · প্রতিটি সর্বোচ্চ ২৫ MB · ব্যাচ রিসাইজ ও ZIP',
    choosePhotosBtn: 'ছবি বাছাই করুন',
    trySampleBtn: 'স্যাম্পল ব্যাচ দেখুন (৩)',
    sampleLoading: 'স্যাম্পল তৈরি হচ্ছে…',
    privacyNote: '১০০% আপনার ব্রাউজারেই প্রসেস হয় — কোনো ছবি সার্ভারে আপলোড হয় না।',
    studioTitle: 'রিসাইজ স্টুডিও',
    addMoreBtn: '+ যোগ করুন',
    compareBtn: 'তুলনা করুন',
    exitCompareBtn: 'একক ভিউ',
    themeToLightAria: 'হালকা ক্যানভাসে পরিবর্তন করুন',
    themeToDarkAria: 'ডার্ক ক্যানভাসে পরিবর্তন করুন',
    closeStudioBtn: 'বন্ধ করুন',
    closeStudioAria: 'ফুলস্ক্রিন রিসাইজ স্টুডিও বন্ধ করুন',
    openStudioBtn: 'ফুলস্ক্রিন স্টুডিও খুলুন',
    resizeAllBtn: (n) => (n <= 1 ? 'রিসাইজ করুন' : `সব রিসাইজ (${n})`),
    resizingLabel: (done, total) => `রিসাইজ হচ্ছে ${done}/${total}…`,
    downloadBtn: 'ডাউনলোড',
    downloadAllBtn: (n) => `সব ডাউনলোড (${n})`,
    downloadZipBtn: (n) => `ZIP ডাউনলোড (${n})`,
    packingZip: 'ZIP তৈরি হচ্ছে…',
    clearAllBtn: 'তালিকা মুছুন',
    modePixels: 'পিক্সেল',
    modePercent: '%',
    modePresets: 'প্রিসেট',
    widthShort: 'প্রস্থ',
    heightShort: 'উচ্চতা',
    widthAria: 'পিক্সেলে কাঙ্ক্ষিত প্রস্থ',
    heightAria: 'পিক্সেলে কাঙ্ক্ষিত উচ্চতা',
    aspectLockLabel: 'রেশিও লক',
    aspectUnlockLabel: 'মুক্ত মাপ',
    aspectLockAria: 'অ্যাসপেক্ট রেশিও লক পরিবর্তন করুন',
    scaleAria: 'শতাংশ অনুযায়ী স্কেল',
    presetFitLabel: 'অনুপাত ঠিক',
    presetExactLabel: 'সঠিক বক্স',
    formatAria: 'আউটপুট ফরম্যাট',
    qualityLabel: 'কোয়ালিটি',
    qualityAria: 'আউটপুট ছবির মান',
    losslessNote: 'লসলেস PNG',
    scopeAll: 'সব ছবি',
    scopeThis: 'শুধু এই ছবি',
    scopeAria: 'রিসাইজ সেটিংস প্রয়োগের ক্ষেত্র',
    badgeQueue: 'তালিকা',
    badgeDone: (done, total) => `${done}/${total} রেডি`,
    badgeMinimize: 'প্যানেল ছোট করুন',
    tabQueue: 'তালিকা',
    tabSelected: 'এই ছবি',
    queueEmptyText: 'তালিকায় এখনো কোনো ছবি নেই।',
    removePhotoAria: 'তালিকা থেকে ছবিটি সরান',
    customTag: 'কাস্টম',
    selectedSummaryTitle: 'আলাদা ছবির সেটিংস',
    selectedHintGlobal: 'এই ছবিটি বর্তমানে পুরো ব্যাচের সেটিংস অনুসরণ করছে।',
    selectedHintCustom: 'এই ছবির জন্য আলাদা মাপ বা ফরম্যাট সেট করা আছে।',
    useBatchSettingsBtn: 'ব্যাচ সেটিংস অনুসরণ করুন',
    customizeThisBtn: 'শুধু এই ছবির মাপ আলাদা করুন',
    beforeLabel: 'আসল',
    afterLabel: 'রিসাইজড',
    compareSliderAria: 'আসল ও রিসাইজড ছবির তুলনা করুন',
    previewingText: 'প্রিভিউ আপডেট হচ্ছে…',
    zoomOutAria: 'জুম আউট',
    zoomInAria: 'জুম ইন',
    zoomResetTitle: 'জুম ১০০% করুন',
    upscaleWarn: 'মূল মাপের চেয়ে বড় করলে ছবি কিছুটা নরম বা ঝাপসা দেখাতে পারে।',
    summaryHeading: (n) => `রিসাইজ স্টুডিওতে ${n}টি ছবি`,
    summarySub: (done, total) => `${total}টির মধ্যে ${done}টি রিসাইজ হয়ে সেভ করার জন্য তৈরি`,
    toastSampleLoaded: 'আলাদা অনুপাতের ৩টি স্যাম্পল ছবি লোড হয়েছে।',
    toastResized: (n) => `${n}টি ছবি সফলভাবে রিসাইজ হয়েছে।`,
    toastZipReady: (n) => `${n}টি রিসাইজড ছবির ZIP ফাইল প্রস্তুত।`,
    presetLabels: {
      'ig-square': 'IG ১০৮০²',
      'ig-portrait': 'IG ৪:৫',
      'ig-story': 'স্টোরি ৯:১৬',
      'yt-thumb': 'YT ১২৮০×৭২০',
      fhd: 'FHD ১৯২০×১০৮০',
      'fb-cover': 'FB কভার',
      'web-800': 'ওয়েব ৮০০',
      passport: 'পাসপোর্ট ৩০০²',
    },
  },
  ar: {
    uploadHeading: 'أسقط الصور لتغيير مقاسها بملء الشاشة',
    uploadSub: 'JPG, PNG, WebP, GIF, AVIF · حتى 25 ميجابايت · تغيير حجم جماعي و ZIP',
    choosePhotosBtn: 'اختر الصور',
    trySampleBtn: 'جرّب الدفعة التجريبية (3)',
    sampleLoading: 'جارٍ تجهيز الصور…',
    privacyNote: 'معالجة محلية 100% داخل متصفحك — لا تغادر صورك جهازك أبداً.',
    studioTitle: 'استوديو المقاسات',
    addMoreBtn: '+ إضافة',
    compareBtn: 'مقارنة',
    exitCompareBtn: 'عرض منفرد',
    themeToLightAria: 'التبديل إلى الخلفية الفاتحة',
    themeToDarkAria: 'التبديل إلى الخلفية الداكنة',
    closeStudioBtn: 'إغلاق',
    closeStudioAria: 'إغلاق استوديو تغيير حجم الصور',
    openStudioBtn: 'فتح الاستوديو بملء الشاشة',
    resizeAllBtn: (n) => (n <= 1 ? 'تغيير الحجم' : `تغيير الكل (${n})`),
    resizingLabel: (done, total) => `جارٍ المعالجة ${done}/${total}…`,
    downloadBtn: 'تنزيل',
    downloadAllBtn: (n) => `تنزيل الكل (${n})`,
    downloadZipBtn: (n) => `تنزيل ZIP (${n})`,
    packingZip: 'جارٍ ضغط ZIP…',
    clearAllBtn: 'مسح القائمة',
    modePixels: 'بكسل',
    modePercent: '%',
    modePresets: 'قوالب جاهزة',
    widthShort: 'عرض',
    heightShort: 'طول',
    widthAria: 'العرض المطلوب بالبكسل',
    heightAria: 'الارتفاع المطلوب بالبكسل',
    aspectLockLabel: 'قفل النسبة',
    aspectUnlockLabel: 'حر',
    aspectLockAria: 'تفعيل أو تعطيل قفل نسبة العرض إلى الارتفاع',
    scaleAria: 'نسبة تغيير الحجم المئوية',
    presetFitLabel: 'حفظ النسبة',
    presetExactLabel: 'مقاس ثابت',
    formatAria: 'صيغة الإخراج',
    qualityLabel: 'الجودة',
    qualityAria: 'جودة الصورة الناتجة',
    losslessNote: 'PNG بدون فقدان',
    scopeAll: 'كل الصور',
    scopeThis: 'هذه الصورة',
    scopeAria: 'نطاق تطبيق إعدادات المقاس',
    badgeQueue: 'القائمة',
    badgeDone: (done, total) => `${done}/${total} جاهزة`,
    badgeMinimize: 'تصغير اللوحة',
    tabQueue: 'القائمة',
    tabSelected: 'هذه الصورة',
    queueEmptyText: 'لا توجد صور في القائمة حالياً.',
    removePhotoAria: 'إزالة الصورة من القائمة',
    customTag: 'مخصص',
    selectedSummaryTitle: 'تخصيص هذه الصورة',
    selectedHintGlobal: 'تتبع هذه الصورة حالياً إعدادات الدفعة الكاملة.',
    selectedHintCustom: 'تم ضبط مقاس أو صيغة خاصة لهذه الصورة بشكل مستقل.',
    useBatchSettingsBtn: 'اتّباع إعدادات الدفعة',
    customizeThisBtn: 'تخصيص هذه الصورة فقط',
    beforeLabel: 'الأصلية',
    afterLabel: 'بعد التعديل',
    compareSliderAria: 'مقارنة الصورة الأصلية والمعدّلة',
    previewingText: 'جارٍ تحديث المعاينة…',
    zoomOutAria: 'تصغير العرض',
    zoomInAria: 'تكبير العرض',
    zoomResetTitle: 'إعادة الضبط إلى 100%',
    upscaleWarn: 'التكبير فوق المقاس الأصلي قد يقلل حدة التفاصيل.',
    summaryHeading: (n) =>
      n === 1 ? 'صورة واحدة في استوديو المقاسات' : `${n} صور في استوديو المقاسات`,
    summarySub: (done, total) => `تم تعديل ${done} من أصل ${total} وجاهزة للحفظ`,
    toastSampleLoaded: 'تم تحميل 3 صور تجريبية بنسب أبعاد مختلفة.',
    toastResized: (n) => (n === 1 ? 'تم تغيير حجم صورة واحدة.' : `تم تغيير حجم ${n} صور.`),
    toastZipReady: (n) => `ملف ZIP جاهز ويضم ${n} صور معدّلة.`,
    presetLabels: {
      'ig-square': 'إنستغرام 1080²',
      'ig-portrait': 'بورتريه 4:5',
      'ig-story': 'ستوري 9:16',
      'yt-thumb': 'يوتيوب 720p',
      fhd: 'FHD 1080p',
      'fb-cover': 'غلاف فيسبوك',
      'web-800': 'ويب 800',
      passport: 'هوية 300²',
    },
  },
};
