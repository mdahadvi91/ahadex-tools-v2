/**
 * Localized EN, BN, and AR editorial copy for the Image to PDF visual step guide.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Convert Images to PDF',
    intro:
      'Follow these three annotated screenshots from the real Image to PDF workspace to drop photos from your phone or laptop, arrange their exact page order in the queue, and export a clean multi-page PDF locally.',
    steps: [
      {
        stepNumber: 1,
        title: 'Add JPG, PNG, or WebP Images',
        caption: 'Figure 1 — Drag multiple photos or scans into the local upload zone.',
        alt: 'Image to PDF upload screen pointing to the dashed image dropzone.',
        summary:
          'Drag one or more images onto the dropzone, or click to select photos from your computer or phone. Every image is decoded inside your browser with zero uploads to external servers.',
        proTipLabel: 'Pro tip',
        proTip:
          'You can mix JPG, PNG, and WebP photos in the same PDF document—they are normalized cleanly into uniform PDF pages.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Add Images',
            explanation:
              'On a laptop or desktop, select multiple scanned receipts, notes, or passport pages in File Explorer or Finder and drag them straight into this dashed box (or click to browse). On Android or iPhone, tap the box and select several photos from your Gallery, Camera Roll, or Files app in one go—you can even mix horizontal and vertical shots inside the same PDF.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Review and Arrange Your Image Queue',
        caption: 'Figure 2 — Check thumbnails and ordering before generating the PDF.',
        alt: 'Image to PDF queue screen highlighting the loaded image cards and controls.',
        summary:
          'Inspect the queued images to confirm they appear in the exact page sequence you want. Scroll below the queue to adjust page size, orientation, or margins before pressing Create PDF.',
        proTipLabel: 'Pro tip',
        proTip:
          'Remove accidental duplicates or blurry retakes directly from the queue card before generating the final PDF.',
        callouts: [
          {
            id: 'image-queue',
            pointerLabel: 'Image Page Queue',
            explanation:
              'Each thumbnail card here represents one page in your finished PDF. Check the filename and order from top to bottom—for example, placing ID front before ID back or page 1 of a handwritten form before page 2. Delete unwanted entries right from the card controls, then pick A4/Letter or Fit-to-Image options below before compiling.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Preview Result and Download PDF',
        caption: 'Figure 3 — Instant download button and generated PDF details panel.',
        alt: 'Image to PDF result screen highlighting the Download PDF button and output card.',
        summary:
          'When your PDF finishes building, review the summary panel and click Download PDF to save your multi-page document directly to your device.',
        proTipLabel: 'Pro tip',
        proTip:
          'Need to attach this PDF to a typed cover letter or existing report? Combine both files privately with Merge PDF.',
        callouts: [
          {
            id: 'download-pdf-btn',
            pointerLabel: 'Download PDF',
            explanation:
              'Click or tap this button to save the freshly compiled PDF with zero watermarks. On Windows or Mac, it lands inside your Downloads folder ready to attach to email or upload to visa/job portals. On Android or iPhone, open the Files app or browser Downloads menu to rename, view, or send it directly over WhatsApp.',
          },
          {
            id: 'result-panel',
            pointerLabel: 'PDF Output Panel',
            explanation:
              'Review this summary area to confirm your finished page count and file size before leaving the page. If an application portal rejects a PDF because it is too large, save it now and run it through PDF Compressor (or compress the original photos first with Image Compressor) for a much lighter upload.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে ছবি থেকে PDF বানাবেন',
    intro:
      'আসল Image to PDF ইন্টারফেসের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে একাধিক ছবি সাজান এবং কোনো আপলোড ছাড়াই পরিষ্কার PDF তৈরি করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'JPG, PNG বা WebP ছবি যোগ করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই একাধিক ছবি লোড করার ড্রপজোন।',
        alt: 'Image to PDF আপলোড স্ক্রিনে তীর দিয়ে দেখানো ইমেজ ড্রপজোন।',
        summary:
          'এক বা একাধিক ছবি ড্র্যাগ করে আপলোড বক্সে ছাড়ুন অথবা ক্লিক করে ডিভাইস থেকে সিলেক্ট করুন। সব ছবি আপনার ব্রাউজারেই প্রসেস হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'একই PDF-এর ভেতর JPG, PNG ও WebP—সব ফরম্যাটের ছবি একসাথে ব্যবহার করতে পারবেন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'ছবি যোগ করুন',
            explanation:
              'ল্যাপটপ বা ডেস্কটপে File Explorer বা Finder থেকে স্ক্যান করা নোট, রসিদ বা ডকুমেন্টের ছবি টেনে এনে এখানে ছাড়ুন অথবা ক্লিক করে একসাথে অনেকগুলো ছবি সিলেক্ট করুন। Android বা iPhone হলে এই বক্সে ট্যাপ করে গ্যালারি বা Files অ্যাপ থেকে সব ছবি একসাথে নিতে পারবেন।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ছবির কিউ যাচাই ও সাজান',
        caption: 'চিত্র ২ — PDF তৈরির আগে ছবির থাম্বনেইল ও ক্রম যাচাই করুন।',
        alt: 'Image to PDF কিউ স্ক্রিনে ছবির তালিকা ও কন্ট্রোল চিহ্নিত করা হয়েছে।',
        summary:
          'কিউতে থাকা ছবিগুলো সঠিক ক্রমে আছে কিনা দেখে নিন। নিচে স্ক্রল করে পেজ সাইজ, ওরিয়েন্টেশন বা মার্জিন ঠিক করে PDF তৈরি করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ভুলবশত যুক্ত হওয়া অতিরিক্ত বা ঝাপসা ছবি কিউ থেকেই মুছে ফেলতে পারবেন।',
        callouts: [
          {
            id: 'image-queue',
            pointerLabel: 'ছবির কিউ তালিকা',
            explanation:
              'এখানে থাকা প্রতিটি কার্ড আপনার PDF-এর একেকটি পৃষ্ঠা হিসেবে যুক্ত হবে। যেমন—জাতীয় পরিচয়পত্রের সামনের অংশ আগে ও পেছনের অংশ পরে, বা ফর্মের পৃষ্ঠা ১ ও ২ ঠিক ক্রমে আছে কিনা মিলিয়ে নিন। অপ্রয়োজনীয় ছবি বাদ দিয়ে নিচ থেকে A4/Letter বা Fit-to-Image পেজ সাইজ বেছে নিন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ফলাফল দেখে PDF ডাউনলোড করুন',
        caption: 'চিত্র ৩ — তৈরি হওয়া PDF-এর প্যানেল ও সরাসরি ডাউনলোড বাটন।',
        alt: 'Image to PDF রেজাল্ট স্ক্রিনে ডাউনলোড বাটন ও আউটপুট প্যানেল দেখানো হয়েছে।',
        summary:
          'PDF তৈরি শেষ হলে সামারি কার্ডে তথ্য দেখে Download PDF বাটনে ক্লিক করে সরাসরি ডিভাইসে সেভ করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'আরও ডকুমেন্ট যুক্ত করতে চাইলে এই ফাইলটি Merge PDF টুলে নিয়ে ব্যবহার করুন।',
        callouts: [
          {
            id: 'download-pdf-btn',
            pointerLabel: 'PDF ডাউনলোড',
            explanation:
              'ডাউনলোড বাটনে ট্যাপ বা ক্লিক করলেই ওয়াটারমার্ক ছাড়াই নতুন মাল্টি-পেজ PDF আপনার ডিভাইসে সেভ হবে। কম্পিউটারে এটি Downloads ফোল্ডারে জমা হয় এবং মোবাইলে Files অ্যাপ বা ব্রাউজারের Downloads তালিকা থেকে সরাসরি ইমেইল, WhatsApp বা অনলাইন পোর্টালে পাঠাতে পারবেন।',
          },
          {
            id: 'result-panel',
            pointerLabel: 'আউটপুট প্যানেল',
            explanation:
              'এই প্যানেলে তৈরি হওয়া PDF-এর মোট পৃষ্ঠাসংখ্যা ও ফাইল সাইজ দেখা যায়। কোনো ফর্মে ফাইলের সাইজ বড় দেখিয়ে রিজেক্ট করলে আগে মূল ছবিগুলো Image Compressor দিয়ে হালকা করুন অথবা তৈরি হওয়া PDF-টি PDF Compressor-এ ছোট করে নিন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تحويل الصور إلى PDF',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لإضافة الصور من الهاتف أو الكمبيوتر وترتيبها وتصدير مستند PDF متعدد الصفحات محليًا.',
    steps: [
      {
        stepNumber: 1,
        title: 'أضف صور JPG أو PNG أو WebP',
        caption: 'الشكل ١ — منطقة رفع الصور داخل المتصفح دون رفعها للخادم.',
        alt: 'شاشة رفع تحويل الصور إلى PDF تشير إلى منطقة الإفلات.',
        summary:
          'اسحب صورة أو عدة صور إلى مربع الرفع أو انقر لاختيارها من جهازك. تتم معالجة الصور بالكامل داخل متصفحك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'يمكنك خلط صور JPG وPNG وWebP داخل نفس مستند PDF بسهولة.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'إضافة صور',
            explanation:
              'على الكمبيوتر اسحب عدة صور ممسوحة ضوئيًا أو إيصالات إلى هنا أو انقر لاختيارها. وعلى الهاتف (Android أو iPhone)، اضغط على المربع لاختيار عدة صور من المعرض أو تطبيق الملفات دفعة واحدة ودمجها في ملف PDF واحد.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'راجع قائمة الصور ورتّبها',
        caption: 'الشكل ٢ — معاينة الصور المصغّرة وترتيبها قبل إنشاء الملف.',
        alt: 'شاشة قائمة الصور مع تحديد بطاقات الصور المضافة.',
        summary:
          'تأكد من ترتيب الصور حسب تسلسل الصفحات المطلوب. مرّر لأسفل لضبط حجم الصفحة والهوامش والاتجاه قبل إنشاء الملف.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'احذف أي صورة مكررة أو غير واضحة مباشرة من بطاقة القائمة قبل التصدير النهائي.',
        callouts: [
          {
            id: 'image-queue',
            pointerLabel: 'قائمة الصور',
            explanation:
              'تمثّل كل بطاقة هنا صفحة مستقلة داخل مستند PDF النهائي. راجع التسلسل جيدًا (مثل وجه الهوية قبل ظهرها أو الصفحة الأولى قبل الثانية) واحذف أي لقطة زائدة قبل اختيار مقاس A4 أو Letter.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'عاين النتيجة وحمّل ملف PDF',
        caption: 'الشكل ٣ — زر التحميل المباشر ولوحة تفاصيل ملف PDF الناتج.',
        alt: 'شاشة نتائج تحويل الصور إلى PDF تشير إلى زر التحميل.',
        summary:
          'بعد اكتمال الإنشاء، اضغط على زر تحميل PDF لحفظ المستند متعدد الصفحات مباشرة على جهازك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'لإضافة مستندات أخرى إلى هذا الملف، استخدم أداة دمج PDF بعد التنزيل.',
        callouts: [
          {
            id: 'download-pdf-btn',
            pointerLabel: 'تحميل PDF',
            explanation:
              'يحفظ ملف PDF الجديد دون علامة مائية في مجلد التنزيلات على الكمبيوتر أو في تطبيق الملفات على الهاتف ليكون جاهزًا للإرسال عبر البريد الإلكتروني أو واتساب.',
          },
          {
            id: 'result-panel',
            pointerLabel: 'لوحة النتيجة',
            explanation:
              'تعرض عدد الصفحات والحجم النهائي للملف قبل المغادرة. وإذا كان حجم الملف أكبر من حد البريد الإلكتروني، مرّره عبر أداة ضغط PDF أو اضغط الصور الأصلية أولًا.',
          },
        ],
      },
    ],
  },
};
