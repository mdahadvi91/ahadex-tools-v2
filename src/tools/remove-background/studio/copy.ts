/**
 * Localized EN, BN, and AR copy for the Remove Background Fullscreen Cutout Studio.
 */

import type { AppLocale } from '../../../i18n/config';
import type { BackdropPresetId, HistoryKind } from './mask';

export interface RemoveBgStudioCopy {
  readonly uploadHeading: string;
  readonly uploadSubtitle: string;
  readonly uploadButton: string;
  readonly trySampleButton: string;
  readonly formatsHint: string;
  readonly privacyNote: string;
  readonly studioTitle: string;
  readonly sampleBadge: string;
  readonly transparentPercentLabel: string;
  readonly undoAria: string;
  readonly redoAria: string;
  readonly undoLabel: string;
  readonly redoLabel: string;
  readonly compareToggle: string;
  readonly themeToLight: string;
  readonly themeToDark: string;
  readonly downloadButton: string;
  readonly downloadTransparentShort: string;
  readonly downloadBackdropShort: string;
  readonly closeAria: string;
  readonly closeLabel: string;
  readonly toolErase: string;
  readonly toolRestore: string;
  readonly toolPan: string;
  readonly brushSizeLabel: string;
  readonly brushHardnessLabel: string;
  readonly edgeSoft: string;
  readonly edgeHard: string;
  readonly featherLabel: string;
  readonly zoomFit: string;
  readonly rerunAi: string;
  readonly backdropHeading: string;
  readonly backdropPresets: Record<BackdropPresetId, string>;
  readonly customColorAria: string;
  readonly exportHeading: string;
  readonly exportTransparentLabel: string;
  readonly exportTransparentHint: string;
  readonly exportWithBackdropLabel: string;
  readonly exportFormatLabel: string;
  readonly panelBadgeTemplate: string;
  readonly tabHistory: string;
  readonly tabBackdrop: string;
  readonly historyEmpty: string;
  readonly historyResetMask: string;
  readonly historyKinds: Record<HistoryKind, string>;
  readonly beforeBadge: string;
  readonly afterBadge: string;
  readonly compareSliderLabel: string;
  readonly summaryHeading: string;
  readonly summaryOpenStudio: string;
  readonly summaryNewPhoto: string;
  readonly exportReadyToast: string;
  readonly sampleLoadedToast: string;
  readonly brushHintErase: string;
  readonly brushHintRestore: string;
  readonly brushHintPan: string;
}

export const REMOVE_BG_STUDIO_COPY: Record<AppLocale, RemoveBgStudioCopy> = {
  en: {
    uploadHeading: 'Drop a photo to remove its background',
    uploadSubtitle:
      'Runs U²-Netp AI locally inside your browser and opens a fullscreen studio with erase/restore brushes, backdrop colors, and instant PNG export.',
    uploadButton: 'Choose Photo',
    trySampleButton: 'Try Sample Photo',
    formatsHint: 'JPG, JPEG, PNG, or WebP · Max 25 MB · Up to 4096×4096 px',
    privacyNote: 'Zero server uploads · 100% processed inside your browser tab',
    studioTitle: 'Cutout Studio',
    sampleBadge: 'Demo cutout',
    transparentPercentLabel: 'removed',
    undoAria: 'Undo last mask edit',
    redoAria: 'Redo mask edit',
    undoLabel: 'Undo',
    redoLabel: 'Redo',
    compareToggle: 'Compare',
    themeToLight: 'Light',
    themeToDark: 'Dark',
    downloadButton: 'Download',
    downloadTransparentShort: 'Transparent PNG',
    downloadBackdropShort: 'With Backdrop',
    closeAria: 'Close fullscreen studio',
    closeLabel: 'Done',
    toolErase: 'Erase',
    toolRestore: 'Restore',
    toolPan: 'Pan',
    brushSizeLabel: 'Brush',
    brushHardnessLabel: 'Tip',
    edgeSoft: 'Soft',
    edgeHard: 'Hard',
    featherLabel: 'Feather',
    zoomFit: 'Fit',
    rerunAi: 'Run AI',
    backdropHeading: 'Canvas Backdrop',
    backdropPresets: {
      transparent: 'Transparent',
      white: 'White',
      black: 'Black',
      'passport-blue': 'Blue',
      crimson: 'Red',
      emerald: 'Green',
      amber: 'Amber',
      custom: 'Custom',
    },
    customColorAria: 'Pick custom background color',
    exportHeading: 'Export Output',
    exportTransparentLabel: 'Keep transparent (32-bit PNG)',
    exportTransparentHint: 'Backdrop swatches are preview-only unless you include them below.',
    exportWithBackdropLabel: 'Include selected backdrop color',
    exportFormatLabel: 'File format',
    panelBadgeTemplate: 'History · {count}',
    tabHistory: 'History',
    tabBackdrop: 'Backdrop',
    historyEmpty: 'Edits will appear here as you refine the mask.',
    historyResetMask: 'Reset Mask',
    historyKinds: {
      'ai-cutout': 'AI Auto Cutout',
      'sample-cutout': 'Sample Studio Cutout',
      erase: 'Brush Erase',
      restore: 'Brush Restore',
      feather: 'Edge Feather',
      'reset-mask': 'Reset Mask',
    },
    beforeBadge: 'Original',
    afterBadge: 'Cutout',
    compareSliderLabel: 'Before / After split',
    summaryHeading: 'Cutout Ready',
    summaryOpenStudio: 'Open Fullscreen Studio',
    summaryNewPhoto: 'New Photo',
    exportReadyToast: 'Exported file downloaded.',
    sampleLoadedToast: 'Sample photo loaded in Cutout Studio.',
    brushHintErase: 'Drag on canvas to erase leftover background pixels',
    brushHintRestore: 'Drag on canvas to bring back erased subject details',
    brushHintPan: 'Drag to pan · Pinch or Ctrl+Scroll to zoom',
  },
  bn: {
    uploadHeading: 'ব্যাকগ্রাউন্ড সরাতে ছবি আপলোড করুন',
    uploadSubtitle:
      'আপনার ব্রাউজারেই U²-Netp AI চালিয়ে ফুলস্ক্রিন স্টুডিও খুলে দেবে—যেখানে ইরেজ/রিস্টোর ব্রাশ, ব্যাকগ্রাউন্ড কালার ও আসল স্বচ্ছ PNG এক্সপোর্ট পাবেন।',
    uploadButton: 'ছবি বেছে নিন',
    trySampleButton: 'স্যাম্পল ছবি দিয়ে দেখুন',
    formatsHint: 'JPG, JPEG, PNG বা WebP · সর্বোচ্চ ২৫ MB · 4096×4096 px পর্যন্ত',
    privacyNote: 'সার্ভারে আপলোড হয় না · ১০০% আপনার ব্রাউজারেই প্রসেস হয়',
    studioTitle: 'কাটআউট স্টুডিও',
    sampleBadge: 'ডেমো কাটআউট',
    transparentPercentLabel: 'বাদ গেছে',
    undoAria: 'শেষ কাজ আনডু করুন',
    redoAria: 'রিডু করুন',
    undoLabel: 'আনডু',
    redoLabel: 'রিডু',
    compareToggle: 'তুলনা',
    themeToLight: 'লাইট',
    themeToDark: 'ডার্ক',
    downloadButton: 'ডাউনলোড',
    downloadTransparentShort: 'স্বচ্ছ PNG',
    downloadBackdropShort: 'ব্যাকগ্রাউন্ডসহ',
    closeAria: 'ফুলস্ক্রিন স্টুডিও বন্ধ করুন',
    closeLabel: 'সম্পন্ন',
    toolErase: 'মুছুন',
    toolRestore: 'ফেরান',
    toolPan: 'সরান',
    brushSizeLabel: 'ব্রাশ',
    brushHardnessLabel: 'টিপ',
    edgeSoft: 'নরম',
    edgeHard: 'শক্ত',
    featherLabel: 'ফেদার',
    zoomFit: 'ফিট',
    rerunAi: 'AI চালান',
    backdropHeading: 'ব্যাকগ্রাউন্ড রঙ',
    backdropPresets: {
      transparent: 'স্বচ্ছ',
      white: 'সাদা',
      black: 'কালো',
      'passport-blue': 'নীল',
      crimson: 'লাল',
      emerald: 'সবুজ',
      amber: 'হলুদ',
      custom: 'কাস্টম',
    },
    customColorAria: 'কাস্টম ব্যাকগ্রাউন্ড রঙ বেছে নিন',
    exportHeading: 'এক্সপোর্ট সেটিংস',
    exportTransparentLabel: 'স্বচ্ছ রাখুন (৩২-বিট PNG)',
    exportTransparentHint: 'নিচের অপশন চালু না করা পর্যন্ত রঙগুলো শুধু প্রিভিউতে দেখাবে।',
    exportWithBackdropLabel: 'নির্বাচিত ব্যাকগ্রাউন্ড রঙসহ সেভ করুন',
    exportFormatLabel: 'ফাইল ফরম্যাট',
    panelBadgeTemplate: 'হিস্ট্রি · {count}',
    tabHistory: 'হিস্ট্রি',
    tabBackdrop: 'ব্যাকগ্রাউন্ড',
    historyEmpty: 'মাস্ক এডিট করলে এখানে প্রতিটি ধাপ জমা থাকবে।',
    historyResetMask: 'মাস্ক রিসেট',
    historyKinds: {
      'ai-cutout': 'AI অটো কাটআউট',
      'sample-cutout': 'স্যাম্পল কাটআউট',
      erase: 'ব্রাশ দিয়ে মুছেছেন',
      restore: 'ব্রাশ দিয়ে ফিরিয়েছেন',
      feather: 'এজ ফেদার',
      'reset-mask': 'মাস্ক রিসেট',
    },
    beforeBadge: 'আসল',
    afterBadge: 'কাটআউট',
    compareSliderLabel: 'আগে / পরে তুলনা',
    summaryHeading: 'কাটআউট তৈরি',
    summaryOpenStudio: 'ফুলস্ক্রিন স্টুডিও খুলুন',
    summaryNewPhoto: 'নতুন ছবি',
    exportReadyToast: 'ফাইল ডাউনলোড হয়েছে।',
    sampleLoadedToast: 'স্যাম্পল ছবি কাটআউট স্টুডিওতে খোলা হয়েছে।',
    brushHintErase: 'ছবির যেকোনো অংশ মুছতে আঙুল বা মাউস ঘোরান',
    brushHintRestore: 'মুছে যাওয়া অংশ ফেরাতে আঙুল বা মাউস ঘোরান',
    brushHintPan: 'টেনে সরান · দুই আঙুল বা Ctrl+Scroll দিয়ে জুম করুন',
  },
  ar: {
    uploadHeading: 'أفلت صورة لإزالة خلفيتها',
    uploadSubtitle:
      'يعمل نموذج U²-Netp محلياً داخل متصفحك ويفتح استوديو بملء الشاشة مع فرش المسح والاستعادة وألوان الخلفية وتصدير PNG شفاف فوري.',
    uploadButton: 'اختر صورة',
    trySampleButton: 'جرّب صورة تجريبية',
    formatsHint: 'JPG أو JPEG أو PNG أو WebP · بحد أقصى 25 MB · حتى 4096×4096 بكسل',
    privacyNote: 'دون رفع للخادم · معالجة 100% داخل متصفحك',
    studioTitle: 'استوديو القص',
    sampleBadge: 'قناع تجريبي',
    transparentPercentLabel: 'مُزال',
    undoAria: 'تراجع عن آخر تعديل',
    redoAria: 'إعادة التعديل',
    undoLabel: 'تراجع',
    redoLabel: 'إعادة',
    compareToggle: 'مقارنة',
    themeToLight: 'فاتح',
    themeToDark: 'داكن',
    downloadButton: 'تنزيل',
    downloadTransparentShort: 'PNG شفاف',
    downloadBackdropShort: 'مع الخلفية',
    closeAria: 'إغلاق الاستوديو',
    closeLabel: 'تم',
    toolErase: 'مسح',
    toolRestore: 'استعادة',
    toolPan: 'تحريك',
    brushSizeLabel: 'الفرشاة',
    brushHardnessLabel: 'الحافة',
    edgeSoft: 'ناعمة',
    edgeHard: 'حادة',
    featherLabel: 'التنعيم',
    zoomFit: 'ملاءمة',
    rerunAi: 'تشغيل AI',
    backdropHeading: 'لون الخلفية',
    backdropPresets: {
      transparent: 'شفاف',
      white: 'أبيض',
      black: 'أسود',
      'passport-blue': 'أزرق',
      crimson: 'أحمر',
      emerald: 'أخضر',
      amber: 'كهرماني',
      custom: 'مخصص',
    },
    customColorAria: 'اختر لون خلفية مخصصاً',
    exportHeading: 'إعدادات التصدير',
    exportTransparentLabel: 'إبقاء الخلفية شفافة (PNG 32-بت)',
    exportTransparentHint: 'تبقى الألوان للمعاينة فقط ما لم تفعّل الخيار أدناه.',
    exportWithBackdropLabel: 'تضمين لون الخلفية المختار في الحفظ',
    exportFormatLabel: 'صيغة الملف',
    panelBadgeTemplate: 'السجل · {count}',
    tabHistory: 'السجل',
    tabBackdrop: 'الخلفية',
    historyEmpty: 'ستظهر تعديلات القناع هنا فور البدء.',
    historyResetMask: 'إعادة القناع',
    historyKinds: {
      'ai-cutout': 'قص تلقائي بالذكاء الاصطناعي',
      'sample-cutout': 'قص تجريبي للاستوديو',
      erase: 'مسح بالفرشاة',
      restore: 'استعادة بالفرشاة',
      feather: 'تنعيم الحواف',
      'reset-mask': 'إعادة القناع',
    },
    beforeBadge: 'الأصل',
    afterBadge: 'معزول',
    compareSliderLabel: 'مقارنة قبل / بعد',
    summaryHeading: 'الصورة المعزولة جاهزة',
    summaryOpenStudio: 'فتح الاستوديو بملء الشاشة',
    summaryNewPhoto: 'صورة جديدة',
    exportReadyToast: 'تم تنزيل الملف.',
    sampleLoadedToast: 'تم تحميل الصورة التجريبية في استوديو القص.',
    brushHintErase: 'مرّر على الصورة لمسح بقايا الخلفية',
    brushHintRestore: 'مرّر على الصورة لاستعادة تفاصيل العنصر',
    brushHintPan: 'اسحب للتحريك · قرّب بإصبعين أو Ctrl+Scroll للتكبير',
  },
};
