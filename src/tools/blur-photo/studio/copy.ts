/**
 * Localized EN / বাংলা / العربية (RTL) UI copy specifically for the
 * Photoshop-style Fullscreen Blur Photo Pro Studio.
 */

import type { AppLocale } from '../../../i18n/config';

export interface BlurStudioCopy {
  readonly trySampleButton: string;
  readonly sampleHint: string;
  readonly sampleFileName: string;
  readonly openFullscreen: string;
  readonly closeFullscreen: string;
  readonly zoomHint: string;
  readonly tools: {
    readonly smart: string;
    readonly brush: string;
    readonly box: string;
    readonly oval: string;
    readonly hand: string;
    readonly addLayer: string;
  };
  readonly blurPresets: readonly {
    readonly value: number;
    readonly label: string;
  }[];
  readonly smartFallbackToast: string;
  readonly faceQuickBlur: (count: number) => string;
  readonly tabs: {
    readonly settings: string;
    readonly layers: string;
    readonly history: string;
  };
  readonly badge: {
    readonly historyAndLayers: string;
    readonly minimize: string;
  };
  readonly toolbar: {
    readonly undo: string;
    readonly redo: string;
    readonly compare: string;
    readonly compareOff: string;
    readonly peekOriginal: string;
    readonly tips: string;
    readonly darkStudio: string;
    readonly lightStudio: string;
    readonly export: string;
    readonly exporting: string;
    readonly resetZoom: string;
  };
  readonly tips: {
    readonly heading: string;
    readonly items: readonly { readonly keyLabel: string; readonly text: string }[];
    readonly fullGuideLink: string;
  };
  readonly compare: {
    readonly beforeLabel: string;
    readonly afterLabel: string;
    readonly sliderAria: string;
  };
  readonly layers: {
    readonly layerPrefix: string;
    readonly activeBadge: string;
    readonly strokesCount: (count: number) => string;
    readonly baseLayerTitle: string;
    readonly baseLayerSub: string;
    readonly hideLayer: string;
    readonly showLayer: string;
    readonly deleteLayer: string;
    readonly newLayerBtn: string;
    readonly deleteMaskLabel: string;
  };
  readonly history: {
    readonly heading: string;
    readonly originalLabel: string;
    readonly brushStrokeLabel: string;
    readonly smartMarkLabel: string;
    readonly boxMaskLabel: string;
    readonly ovalMaskLabel: string;
    readonly blurAllFacesLabel: string;
    readonly editStyleLabel: string;
    readonly resizeMaskLabel: string;
    readonly moveMaskLabel: string;
    readonly newLayerLabel: string;
    readonly deleteLayerLabel: string;
    readonly deleteMaskLabel: string;
    readonly visibilityLabel: string;
    readonly clearAllLabel: string;
    readonly currentBadge: string;
  };
  readonly result: {
    readonly beforeLabel: string;
    readonly afterLabel: string;
    readonly compareNote: string;
    readonly sizeLabel: string;
    readonly masksLabel: string;
    readonly editAgain: string;
  };
}

export const BLUR_STUDIO_COPY: Record<AppLocale, BlurStudioCopy> = {
  en: {
    trySampleButton: 'Try Sample Demo',
    sampleHint: 'No photo handy? Load a fictional receipt & ID card locally to test the studio.',
    sampleFileName: 'ahadex-sample-privacy-demo.png',
    openFullscreen: 'Open Fullscreen Editor',
    closeFullscreen: 'Close to page',
    zoomHint: 'Pinch / Scroll to zoom · Drag to pan in Hand mode',
    tools: {
      smart: 'Smart',
      brush: 'Brush',
      box: 'Box',
      oval: 'Oval',
      hand: 'Move',
      addLayer: '+ Layer',
    },
    blurPresets: [
      { value: 15, label: '15% Soft' },
      { value: 25, label: '25% Natural' },
      { value: 45, label: '45% Medium' },
      { value: 75, label: '75% Strong' },
    ],
    smartFallbackToast: 'Area too uneven to auto-isolate — switched to Soft Brush.',
    faceQuickBlur: (count) => `Blur ${count} Face${count === 1 ? '' : 's'}`,
    tabs: {
      settings: 'Settings',
      layers: 'Layers',
      history: 'History',
    },
    badge: {
      historyAndLayers: 'History & Layers',
      minimize: 'Minimize panel',
    },
    toolbar: {
      undo: 'Undo',
      redo: 'Redo',
      compare: 'Before / After',
      compareOff: 'Exit Compare',
      peekOriginal: 'Hold Original',
      tips: 'Tips',
      darkStudio: 'Dark',
      lightStudio: 'Light',
      export: 'Export',
      exporting: 'Saving...',
      resetZoom: 'Fit',
    },
    tips: {
      heading: 'Photoshop Studio controls',
      items: [
        {
          keyLabel: 'Smart / Brush',
          text: 'Tap uneven spots with Smart AI or paint smoothly with Soft Brush — all inside Layer 1.',
        },
        {
          keyLabel: '2 Fingers',
          text: 'Pinch to zoom in/out and slide two fingers to move the photo on mobile.',
        },
        {
          keyLabel: '+ Layer',
          text: 'Click + Layer only when you want a separate Blur %, Pixelate, or Solid style.',
        },
        {
          keyLabel: 'Ctrl+Z / Space',
          text: 'Undo/Redo strokes anytime or hold Space to peek at the original.',
        },
      ],
      fullGuideLink: 'Read full screenshot guide',
    },
    compare: {
      beforeLabel: 'Before',
      afterLabel: 'After',
      sliderAria: 'Compare original and blurred photo',
    },
    layers: {
      layerPrefix: 'Layer',
      activeBadge: 'Active',
      strokesCount: (count) => (count === 0 ? 'Empty' : `${count} mark${count === 1 ? '' : 's'}`),
      baseLayerTitle: 'Original Photo',
      baseLayerSub: 'Locked base · Local browser',
      hideLayer: 'Hide layer',
      showLayer: 'Show layer',
      deleteLayer: 'Delete layer',
      newLayerBtn: '+ New Layer',
      deleteMaskLabel: 'Remove selected box',
    },
    history: {
      heading: 'Edit history',
      originalLabel: 'Photo loaded',
      brushStrokeLabel: 'Brush blur stroke',
      smartMarkLabel: 'Smart mark blur',
      boxMaskLabel: 'Added box blur',
      ovalMaskLabel: 'Added oval blur',
      blurAllFacesLabel: 'Blurred detected faces',
      editStyleLabel: 'Adjusted blur style',
      resizeMaskLabel: 'Resized selection',
      moveMaskLabel: 'Moved selection',
      newLayerLabel: 'Added new layer',
      deleteLayerLabel: 'Deleted layer',
      deleteMaskLabel: 'Removed mark',
      visibilityLabel: 'Toggled visibility',
      clearAllLabel: 'Clear all blurs',
      currentBadge: 'Active',
    },
    result: {
      beforeLabel: 'Original',
      afterLabel: 'Blurred',
      compareNote: 'Flattened locally in your browser with zero uploads.',
      sizeLabel: 'Output size',
      masksLabel: 'Marks applied',
      editAgain: 'Continue Editing',
    },
  },
  bn: {
    trySampleButton: 'স্যাম্পল ছবি দিয়ে দেখুন',
    sampleHint: 'হাতে ছবি নেই? এক ক্লিকে ডেমো রসিদ ও আইডি কার্ড লোড করে স্টুডিও টেস্ট করুন।',
    sampleFileName: 'ahadex-sample-privacy-demo.png',
    openFullscreen: 'ফুলস্ক্রিন এডিটর খুলুন',
    closeFullscreen: 'পেজে ফিরে যান',
    zoomHint: '২ আঙুলে জুম ও মুভ করুন · ব্রাশ দিয়ে হালকা ঝাপসা করুন',
    tools: {
      smart: 'স্মার্ট',
      brush: 'ব্রাশ',
      box: 'বক্স',
      oval: 'ওভাল',
      hand: 'মুভ',
      addLayer: '+ লেয়ার',
    },
    blurPresets: [
      { value: 15, label: '15% হালকা' },
      { value: 25, label: '25% স্বাভাবিক' },
      { value: 45, label: '45% মাঝারি' },
      { value: 75, label: '75% কড়া' },
    ],
    smartFallbackToast: 'অংশটি আলাদা করা যায়নি — সফট ব্রাশ চালু করা হয়েছে।',
    faceQuickBlur: (count) => `সব মুখ ব্লার (${count})`,
    tabs: {
      settings: 'সেটিংস',
      layers: 'লেয়ার',
      history: 'হিস্ট্রি',
    },
    badge: {
      historyAndLayers: 'হিস্ট্রি ও লেয়ার',
      minimize: 'মিনিমাইজ করুন',
    },
    toolbar: {
      undo: 'Undo',
      redo: 'Redo',
      compare: 'আগে / পরে',
      compareOff: 'তুলনা বন্ধ',
      peekOriginal: 'মূল ছবি',
      tips: 'শর্টকাট',
      darkStudio: 'ডার্ক',
      lightStudio: 'লাইট',
      export: 'সেভ করুন',
      exporting: 'সেভ হচ্ছে...',
      resetZoom: 'ফিট',
    },
    tips: {
      heading: 'ফটোশপ স্টুডিও কন্ট্রোল',
      items: [
        {
          keyLabel: 'স্মার্ট / ব্রাশ',
          text: 'আঁকাবাঁকা অংশে ট্যাপ করুন অথবা সফট ব্রাশে ঘষুন — সব একই লেয়ারে হবে।',
        },
        { keyLabel: '২ আঙুল', text: 'মোবাইলে ২ আঙুল দিয়ে ছবি বড়-ছোট ও এদিক-সেদিক সরান।' },
        { keyLabel: '+ লেয়ার', text: 'ভিন্ন Blur % বা Pixelate চাইলে তবেই + লেয়ার চাপুন।' },
        { keyLabel: 'Undo / Redo', text: 'বেশি ব্লার হয়ে গেলে সঙ্গে সঙ্গেই Undo করে পরিষ্কার করুন।' },
      ],
      fullGuideLink: 'ছবিসহ পূর্ণ গাইড পড়ুন',
    },
    compare: {
      beforeLabel: 'আগে',
      afterLabel: 'পরে',
      sliderAria: 'মূল ছবি ও ব্লার করা ছবির তুলনা স্লাইডার',
    },
    layers: {
      layerPrefix: 'লেয়ার',
      activeBadge: 'চালু',
      strokesCount: (count) => (count === 0 ? 'খালি' : `${count}টি মার্ক`),
      baseLayerTitle: 'মূল ছবি',
      baseLayerSub: 'লক করা বেস · ব্রাউজার মেমরি',
      hideLayer: 'লেয়ার লুকান',
      showLayer: 'লেয়ার দেখান',
      deleteLayer: 'লেয়ার মুছুন',
      newLayerBtn: '+ নতুন লেয়ার',
      deleteMaskLabel: 'সিলেক্ট করা বক্স মুছুন',
    },
    history: {
      heading: 'কাজের হিস্ট্রি',
      originalLabel: 'ছবি লোড হয়েছে',
      brushStrokeLabel: 'ব্রাশ ব্লার স্ট্রোক',
      smartMarkLabel: 'স্মার্ট মার্ক ব্লার',
      boxMaskLabel: 'বক্স ব্লার যোগ',
      ovalMaskLabel: 'ওভাল ব্লার যোগ',
      blurAllFacesLabel: 'সব মুখ ব্লার হয়েছে',
      editStyleLabel: 'ব্লার % পরিবর্তন',
      resizeMaskLabel: 'বক্স বড়/ছোট',
      moveMaskLabel: 'বক্স সরানো হয়েছে',
      newLayerLabel: 'নতুন লেয়ার যোগ',
      deleteLayerLabel: 'লেয়ার মুছে ফেলা',
      deleteMaskLabel: 'মার্ক মুছে ফেলা',
      visibilityLabel: 'দেখানো/লুকানো',
      clearAllLabel: 'সব ব্লার পরিষ্কার',
      currentBadge: 'বর্তমান',
    },
    result: {
      beforeLabel: 'মূল ছবি',
      afterLabel: 'ব্লার করা',
      compareNote: 'সরাসরি আপনার ব্রাউজারে সেভ হয়েছে — কোনো আপলোড হয়নি।',
      sizeLabel: 'ফাইল সাইজ',
      masksLabel: 'মোট মার্ক',
      editAgain: 'আবার এডিট করুন',
    },
  },
  ar: {
    trySampleButton: 'جرّب صورة نموذجية',
    sampleHint: 'ليس لديك صورة؟ حمّل إيصالاً وبطاقة تجريبية محلياً لتجربة الاستوديو فوراً.',
    sampleFileName: 'ahadex-sample-privacy-demo.png',
    openFullscreen: 'فتح محرر ملء الشاشة',
    closeFullscreen: 'إغلاق والعودة للصفحة',
    zoomHint: 'قرّب/حرّك بإصبعين · ارسم بفرشاة التمويه الناعمة',
    tools: {
      smart: 'ذكي',
      brush: 'فرشاة',
      box: 'مربع',
      oval: 'بيضاوي',
      hand: 'تحريك',
      addLayer: '+ طبقة',
    },
    blurPresets: [
      { value: 15, label: '15% خفيف' },
      { value: 25, label: '25% طبيعي' },
      { value: 45, label: '45% متوسط' },
      { value: 75, label: '75% قوي' },
    ],
    smartFallbackToast: 'تعذر عزل الحواف بدقة — تم التحويل إلى الفرشاة الناعمة.',
    faceQuickBlur: (count) => `تمويه الوجوه (${count})`,
    tabs: {
      settings: 'الإعدادات',
      layers: 'الطبقات',
      history: 'السجل',
    },
    badge: {
      historyAndLayers: 'السجل والطبقات',
      minimize: 'تصغير اللوحة',
    },
    toolbar: {
      undo: 'تراجع',
      redo: 'إعادة',
      compare: 'قبل / بعد',
      compareOff: 'إغلاق المقارنة',
      peekOriginal: 'الأصل',
      tips: 'تلميحات',
      darkStudio: 'داكن',
      lightStudio: 'فاتح',
      export: 'تصدير',
      exporting: 'جارٍ الحفظ...',
      resetZoom: 'ملاءمة',
    },
    tips: {
      heading: 'أدوات استوديو فوتوشوب',
      items: [
        {
          keyLabel: 'ذكي / فرشاة',
          text: 'اضغط لتحديد الحواف غير المنتظمة أو ارسم بالفرشاة الناعمة داخل الطبقة الأولى.',
        },
        { keyLabel: 'إصبعان', text: 'قرّب وحرّك الصورة بإصبعين بحرية تامة على الهاتف.' },
        { keyLabel: '+ طبقة', text: 'أضف طبقة جديدة فقط عند الحاجة لنسبة تمويه أو نمط مختلف.' },
        { keyLabel: 'تراجع / إعادة', text: 'يمكنك مسح أي ضربة فرشاة زائدة بضغطة واحدة فوراً.' },
      ],
      fullGuideLink: 'اقرأ الدليل المصور الكامل',
    },
    compare: {
      beforeLabel: 'قبل',
      afterLabel: 'بعد',
      sliderAria: 'مقارنة الصورة الأصلية والمموّهة',
    },
    layers: {
      layerPrefix: 'طبقة',
      activeBadge: 'نشطة',
      strokesCount: (count) => (count === 0 ? 'فارغة' : `${count} تحديد`),
      baseLayerTitle: 'الصورة الأصلية',
      baseLayerSub: 'طبقة أساسية مقفلة · محلياً',
      hideLayer: 'إخفاء الطبقة',
      showLayer: 'إظهار الطبقة',
      deleteLayer: 'حذف الطبقة',
      newLayerBtn: '+ طبقة جديدة',
      deleteMaskLabel: 'حذف التحديد المحدد',
    },
    history: {
      heading: 'سجل التعديلات',
      originalLabel: 'تم تحميل الصورة',
      brushStrokeLabel: 'ضربة فرشاة تمويه',
      smartMarkLabel: 'تحديد ذكي مموّه',
      boxMaskLabel: 'مربع تمويه',
      ovalMaskLabel: 'تمويه بيضاوي',
      blurAllFacesLabel: 'تمويه الوجوه المكتشفة',
      editStyleLabel: 'تعديل نسبة التمويه',
      resizeMaskLabel: 'تغيير حجم التحديد',
      moveMaskLabel: 'تحريك التحديد',
      newLayerLabel: 'إضافة طبقة جديدة',
      deleteLayerLabel: 'حذف طبقة',
      deleteMaskLabel: 'حذف تحديد',
      visibilityLabel: 'إظهار/إخفاء',
      clearAllLabel: 'مسح الكل',
      currentBadge: 'الحالي',
    },
    result: {
      beforeLabel: 'الأصل',
      afterLabel: 'بعد التمويه',
      compareNote: 'تم الدمج محلياً داخل متصفحك دون رفع أي صورة.',
      sizeLabel: 'حجم الملف',
      masksLabel: 'التعديلات المطبقة',
      editAgain: 'متابعة التعديل',
    },
  },
};
