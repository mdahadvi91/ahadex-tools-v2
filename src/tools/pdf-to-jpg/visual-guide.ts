/**
 * Localized EN, BN, and AR editorial copy for the PDF to JPG visual step guide.
 * Strictly documents only supported output formats: JPG and PNG.
 */

import type { VisualGuideCopy } from '../../components/tools/ToolStepGuide';
import type { AppLocale } from '../../i18n/config';

export const VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy> = {
  en: {
    heading: 'Visual Step-by-Step Guide: How to Convert PDF to JPG',
    intro:
      'Follow these three annotated screenshots from the real PDF to JPG converter to choose your PDF from a phone or laptop, set output image format (JPG or PNG) and DPI resolution, and export individual pages or a ZIP bundle.',
    steps: [
      {
        stepNumber: 1,
        title: 'Upload Your PDF File',
        caption:
          'Figure 1 — Client-side dropzone that renders PDF pages using local canvas graphics.',
        alt: 'PDF to JPG upload screen pointing to the dashed file dropzone.',
        summary:
          'Drag and drop a PDF into the upload box or click to browse your device. Pages are rendered directly in browser memory via PDF.js so private documents never touch a remote server.',
        proTipLabel: 'Pro tip',
        proTip:
          'Give large multi-page PDFs a second or two after selecting so the browser finishes counting pages and preparing previews.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'Choose PDF File',
            explanation:
              'On a laptop or desktop, drag your PDF straight from File Explorer or Finder into this dashed dropzone, or click to select a file from your Documents or Downloads folder. On Android or iPhone, tap here to pick a PDF from your Files app or Downloads list—no account or server upload is needed.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'Pick Output Format and Resolution (DPI)',
        caption: 'Figure 2 — Select JPG or PNG and choose crisp render resolution.',
        alt: 'PDF to JPG settings highlighting the image format dropdown and DPI selector.',
        summary:
          'Choose your preferred image format (JPG for photos and smaller sizes, or PNG for crisp text diagrams) and pick the DPI resolution that matches how you will share or print the images.',
        proTipLabel: 'Pro tip',
        proTip:
          'Use 150 DPI for slides, WhatsApp, and emails, or 300 DPI for sharp printing and dense charts.',
        callouts: [
          {
            id: 'format-select',
            pointerLabel: 'Image Format',
            explanation:
              'Switch between JPG and PNG before running the conversion. Choose JPG when you want smaller, faster-loading images for slides, messaging apps, or social posts; choose PNG for text-heavy pages, certificates, and crisp diagrams where sharp letter edges matter most.',
          },
          {
            id: 'dpi-select',
            pointerLabel: 'DPI Resolution',
            explanation:
              'DPI controls how sharp each converted page will be. Lower DPI (72–100) keeps thumbnails tiny and fast for web previews; 150 DPI balances clarity and file size for everyday reading; 300 DPI produces high-resolution images suited for printing or zooming into fine text on mobile screens.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'Preview Converted Pages and Download ZIP',
        caption: 'Figure 3 — Rendered page gallery with one-click Download All ZIP export.',
        alt: 'PDF to JPG results screen showing the ZIP button and rendered image gallery.',
        summary:
          'Once conversion completes, every rendered page appears in the gallery below. Download individual page images directly or grab all converted images in one tidy ZIP archive.',
        proTipLabel: 'Pro tip',
        proTip:
          'Need even smaller web assets? Run the downloaded images through Image Compressor right afterward.',
        callouts: [
          {
            id: 'download-zip-btn',
            pointerLabel: 'Download ZIP',
            explanation:
              'Tap or click this button when you want every converted page saved together in one neat archive. On Windows or Mac, right-click the ZIP and choose Extract All (or double-click on Mac). On Android or iPhone, open the Files app and tap the ZIP once to unzip all page images automatically.',
          },
          {
            id: 'rendered-results',
            pointerLabel: 'Page Gallery',
            explanation:
              'Scroll through each converted page preview to verify text readability and orientation before leaving the tab. If you only need a single page—such as page 1 as a cover thumbnail—download that individual card instead of saving the entire ZIP.',
          },
        ],
      },
    ],
  },
  bn: {
    heading: 'ছবিসহ ধাপে ধাপে গাইড: যেভাবে PDF থেকে JPG তৈরি করবেন',
    intro:
      'আসল PDF to JPG টুলের নিচের তিনটি চিহ্নিত স্ক্রিনশট দেখে মোবাইল বা ল্যাপটপ থেকে PDF আপলোড করুন, JPG বা PNG ফরম্যাট ও DPI ঠিক করুন এবং এক ক্লিকে সব ছবি ডাউনলোড করুন।',
    steps: [
      {
        stepNumber: 1,
        title: 'PDF ফাইল আপলোড করুন',
        caption: 'চিত্র ১ — ব্রাউজারেই PDF পেজ রেন্ডার করার নিরাপদ ড্রপজোন।',
        alt: 'PDF to JPG আপলোড স্ক্রিনে তীর দিয়ে দেখানো ফাইল আপলোড বক্স।',
        summary:
          'আপলোড বক্সে আপনার PDF ড্র্যাগ করুন অথবা ক্লিক করে ডিভাইস থেকে সিলেক্ট করুন। PDF.js দিয়ে ব্রাউজারেই সব পেজ ইমেজে রূপান্তরিত হয়।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'বেশি পেজের PDF হলে প্রিভিউ লোড হওয়ার জন্য এক-দুই সেকেন্ড অপেক্ষা করুন।',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'PDF বেছে নিন',
            explanation:
              'ল্যাপটপ বা ডেস্কটপে ফোল্ডার থেকে PDF টেনে এনে এই ড্যাশড বক্সে ছাড়ুন অথবা ক্লিক করে সিলেক্ট করুন। মোবাইল (Android/iPhone) হলে এখানে ট্যাপ করে Files অ্যাপ বা Downloads ফোল্ডার থেকে ফাইলটি বেছে নিন—কোনো সার্ভারে ফাইল আপলোড হয় না।',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'ফরম্যাট ও DPI রেজোলিউশন ঠিক করুন',
        caption: 'চিত্র ২ — JPG অথবা PNG ফরম্যাট এবং ছবির স্পষ্টতা (DPI) নির্বাচন।',
        alt: 'PDF to JPG সেটিংসে ফরম্যাট ও DPI সিলেক্টর চিহ্নিত করা হয়েছে।',
        summary:
          'প্রয়োজন অনুযায়ী JPG বা PNG ফরম্যাট বেছে নিন এবং স্লাইড, ওয়েব বা প্রিন্টের জন্য উপযুক্ত DPI রেজোলিউশন সিলেক্ট করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'সাধারণ শেয়ারিংয়ের জন্য 150 DPI এবং প্রিন্টিং বা চার্টের জন্য 300 DPI সবচেয়ে ভালো।',
        callouts: [
          {
            id: 'format-select',
            pointerLabel: 'ইমেজ ফরম্যাট',
            explanation:
              'কনভার্ট করার আগেই JPG বা PNG বেছে নিন। ছোট ফাইল সাইজ ও দ্রুত শেয়ারিংয়ের জন্য JPG সেরা; আর লেখা, সার্টিফিকেট বা চার্টের প্রতিটি অক্ষর একদম ধারালো রাখতে চাইলে PNG বেছে নিন।',
          },
          {
            id: 'dpi-select',
            pointerLabel: 'DPI রেজোলিউশন',
            explanation:
              'DPI যত বেশি হবে ছবি তত বেশি শার্প হবে (এবং ফাইল সাইজও কিছুটা বাড়বে)। দ্রুত ওয়েব প্রিভিউর জন্য 72–100 DPI, সাধারণ পড়াশোনা ও WhatsApp-এর জন্য 150 DPI এবং প্রিন্ট বা ছোট লেখা জুম করে দেখার জন্য 300 DPI নির্বাচন করুন।',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'ছবি দেখে ZIP ডাউনলোড করুন',
        caption: 'চিত্র ৩ — রূপান্তরিত পেজ গ্যালারি ও Download ZIP বাটন।',
        alt: 'PDF to JPG রেজাল্ট স্ক্রিনে ZIP বাটন ও গ্যালারি দেখানো হয়েছে।',
        summary:
          'কনভার্শন শেষ হলে সব ছবি নিচের গ্যালারিতে দেখা যাবে। আলাদা আলাদা ছবি অথবা এক ক্লিকেই সব ছবি একটি ZIP ফাইলে ডাউনলোড করুন।',
        proTipLabel: 'প্রো টিপ',
        proTip: 'ওয়েবসাইটে আপলোড করার আগে Image Compressor দিয়ে ছবিগুলো আরও হালকা করে নিতে পারবেন।',
        callouts: [
          {
            id: 'download-zip-btn',
            pointerLabel: 'ZIP ডাউনলোড',
            explanation:
              'সবগুলো পেজের ছবি একসাথে সেভ করতে এখানে ট্যাপ বা ক্লিক করুন। কম্পিউটারে ZIP ফাইলে রাইট-ক্লিক করে Extract All দিন; মোবাইলে Files অ্যাপে গিয়ে ZIP ফাইলটিতে একবার ট্যাপ করলেই সব ছবি আলাদা হয়ে ফোল্ডারে চলে আসবে।',
          },
          {
            id: 'rendered-results',
            pointerLabel: 'রেজাল্ট গ্যালারি',
            explanation:
              'প্রতিটি পেজের ছবি এখানে দেখে নিশ্চিত হোন যে লেখা পরিষ্কার আছে। পুরো ZIP না লাগলে (যেমন শুধু ১ নম্বর পেজ দরকার) সরাসরি সেই ছবির নিচের ডাউনলোড বাটন থেকেই আলাদাভাবে সেভ করতে পারবেন।',
          },
        ],
      },
    ],
  },
  ar: {
    heading: 'دليل مصوّر خطوة بخطوة: تحويل PDF إلى JPG',
    intro:
      'اتبع لقطات الشاشة الثلاث الموضحة لاختيار ملف PDF من الهاتف أو الكمبيوتر وضبط صيغة JPG أو PNG ودقة DPI وتحميل الصفحات منفردة أو داخل ملف ZIP.',
    steps: [
      {
        stepNumber: 1,
        title: 'ارفع ملف PDF',
        caption: 'الشكل ١ — منطقة رفع الملف لمعالجة الصفحات محليًا عبر المتصفح.',
        alt: 'شاشة رفع تحويل PDF إلى JPG تشير إلى منطقة الإفلات.',
        summary:
          'اسحب ملف PDF إلى مربع الرفع أو انقر لاختياره من جهازك. تتم عملية التصيير بالكامل داخل ذاكرة المتصفح للحفاظ على خصوصيتك.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'انتظر لحظة عند تحميل ملف كبير حتى يجهز المتصفح عدد الصفحات والمعاينات.',
        callouts: [
          {
            id: 'upload-dropzone',
            pointerLabel: 'اختر ملف PDF',
            explanation:
              'على الكمبيوتر اسحب ملف PDF إلى هنا أو انقر لاختياره من مجلداتك. وعلى الهاتف (Android أو iPhone)، اضغط على المربع واختر الملف من تطبيق الملفات أو التنزيلات دون أي رفع إلى خوادم خارجية.',
          },
        ],
      },
      {
        stepNumber: 2,
        title: 'اختر الصيغة ودقة العرض (DPI)',
        caption: 'الشكل ٢ — تحديد صيغة JPG أو PNG ودقة التصيير.',
        alt: 'إعدادات تحويل PDF إلى JPG مع تحديد الصيغة والدقة.',
        summary:
          'اختر الصيغة المناسبة لاستخدامك (JPG للصور والأحجام الأصغر، أو PNG للنصوص الواضحة والرسوم) وحدد دقة DPI المناسبة للعرض أو الطباعة.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'اختر 150 DPI للعروض والويب، أو 300 DPI للطباعة عالية الوضوح.',
        callouts: [
          {
            id: 'format-select',
            pointerLabel: 'صيغة الصورة',
            explanation:
              'اختر JPG لملفات أصغر ومناسبة للمشاركة السريعة، أو PNG للصفحات التي تحتوي على نصوص دقيقة أو شهادات أو رسوم بيانية تحتاج لحواف حادة.',
          },
          {
            id: 'dpi-select',
            pointerLabel: 'دقة DPI',
            explanation:
              'كلما زادت قيمة DPI أصبحت الصورة أوضح (مع حجم أكبر قليلًا). اختر 72–100 للمعاينات السريعة، و150 للمشاركة اليومية، و300 للطباعة أو تكبير النصوص الصغيرة.',
          },
        ],
      },
      {
        stepNumber: 3,
        title: 'عاين الصور وحمّل ملف ZIP',
        caption: 'الشكل ٣ — معرض الصفحات المحولة وزر تحميل الكل بصيغة ZIP.',
        alt: 'شاشة نتائج تحويل PDF إلى JPG تشير إلى زر ZIP ومعرض الصور.',
        summary:
          'بعد اكتمال التحويل، تظهر كل الصفحات في المعرض أدناه. يمكنك تحميل كل صورة على حدة أو تنزيل جميع الصفحات في ملف ZIP واحد.',
        proTipLabel: 'نصيحة احترافية',
        proTip: 'لتقليل حجم الصور أكثر للنشر على الويب، استخدم أداة ضغط الصور بعد التحويل.',
        callouts: [
          {
            id: 'download-zip-btn',
            pointerLabel: 'تحميل ZIP',
            explanation:
              'يجمع كل الصفحات المحولة في ملف مضغوط واحد. على الكمبيوتر فك الضغط لاستخراج الصور، وعلى الهاتف اضغط على الملف داخل تطبيق الملفات لفكه تلقائيًا.',
          },
          {
            id: 'rendered-results',
            pointerLabel: 'معرض الصفحات',
            explanation:
              'تصفّح كل صفحة محولة للتأكد من وضوح النصوص، ويمكنك حفظ صفحة واحدة فقط مباشرة دون تنزيل الأرشيف الكامل.',
          },
        ],
      },
    ],
  },
};
