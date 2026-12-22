import type { AppLocale } from '../i18n/config';

export type GuideSlug =
  | 'guides/compress-image-under-100kb'
  | 'guides/remove-gps-exif-before-sharing'
  | 'guides/shrink-pdf-for-email'
  | 'guides/build-ats-friendly-cv-pdf'
  | 'guides/create-photo-badge-qr-code'
  | 'guides/pick-hex-colors-wcag-contrast';

export interface GuideSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly list?: readonly string[];
}

export interface GuideFaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface GuideToolLink {
  readonly path: string;
  readonly label: string;
  readonly note: string;
}

export interface LocalizedGuideContent {
  readonly title: string;
  readonly shortTitle: string;
  readonly description: string;
  readonly readingMinutes: number;
  readonly categoryLabel: string;
  readonly intro: string;
  readonly sections: readonly GuideSection[];
  readonly checklistHeading: string;
  readonly checklist: readonly string[];
  readonly faqHeading: string;
  readonly faq: readonly GuideFaqItem[];
  readonly toolsHeading: string;
  readonly tools: readonly GuideToolLink[];
}

export interface GuideEntry {
  readonly slug: GuideSlug;
  readonly path: `/${GuideSlug}/`;
  readonly datePublished: string;
  readonly dateModified: string;
  readonly ogImage: string;
  readonly relatedToolPaths: readonly string[];
  readonly locales: Readonly<Record<AppLocale, LocalizedGuideContent>>;
}

export const GUIDES_UPDATED_DATE = '2026-12-21';

export const GUIDE_ENTRIES: readonly GuideEntry[] = [
  {
    slug: 'guides/compress-image-under-100kb',
    path: '/guides/compress-image-under-100kb/',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    ogImage: 'https://ahadex.online/og/image-compressor.png',
    relatedToolPaths: ['/image-compressor/', '/image-resizer/', '/image-to-pdf/'],
    locales: {
      en: {
        title: 'How to Compress an Image Under 100 KB or 200 KB for Forms',
        shortTitle: 'Compress Image Under 100 KB',
        description:
          'Step-by-step guide to shrinking JPG, PNG & WebP photos under 100 KB or 200 KB for visa, passport & job portals locally with zero server uploads.',
        readingMinutes: 4,
        categoryLabel: 'Image Optimization',
        intro:
          'Government portals, passport applications, university admissions, and job boards frequently reject photos over 100 KB or 200 KB. You can hit those exact limits cleanly inside your browser without uploading private ID documents to a remote server or sacrificing clarity on your face or text.',
        sections: [
          {
            heading: 'Why dimension caps matter more than lowering quality alone',
            paragraphs: [
              'A modern smartphone photo often measures 4000 × 3000 pixels (12 megapixels) and weighs 3 MB to 6 MB. Pushing only the quality slider down to 10% on a massive image produces ugly blocky artifacts while still struggling to dip below 100 KB.',
              'Combining a sensible maximum width or height with moderate quality produces a much sharper file at a fraction of the byte count. For most profile and portal uploads, 800 px to 1280 px on the longest side retains crisp detail.',
            ],
            list: [
              'Visa or passport headshot portals: try 600 px to 800 px max dimension with JPEG quality around 72%–82%.',
              'Job or university form uploads (100–200 KB): cap width at 1000 px–1280 px and use JPEG or WebP at 70%–80%.',
              'Website blog heroes (under 200 KB): choose WebP output with a 1280 px–1600 px cap for smaller modern delivery.',
            ],
          },
          {
            heading: 'Step-by-step workflow with zero uploads',
            paragraphs: [
              'Using a local Canvas-based tool keeps passports, national ID scans, and signatures strictly inside browser memory rather than passing them through an external cloud worker.',
            ],
            list: [
              'Open Image Compressor and select your original JPG, PNG, WebP, GIF, or AVIF photo (up to 25 MB each).',
              'Switch output format to JPEG (for strict older portals) or WebP (for websites and modern apps). Avoid PNG for photographs because lossless PNG files are much larger.',
              'Set a max dimension cap such as 1000 px or 1280 px when the original photo came straight from a phone camera.',
              'Lower the quality slider gradually (start at 75%), click Compress, and check the exact before/after KB readout.',
              'If a portal also enforces exact pixel dimensions such as 300 × 300 px or 600 × 600 px, adjust dimensions first with Image Resizer and then compress.',
            ],
          },
          {
            heading: 'Avoid these common compression mistakes',
            paragraphs: [
              'Re-compressing an already saved JPEG three or four times strips fine detail cumulatively. Always start from the original camera file when experimenting with different quality levels.',
              'Remember that JPEG does not support transparent backgrounds—transparent logos or signatures turn solid black if exported as JPEG. Pick WebP or PNG when transparency must stay intact.',
            ],
          },
        ],
        checklistHeading: 'Quick checklist before uploading to a portal',
        checklist: [
          'Verify final file size is comfortably below the portal cap (e.g., 85 KB for a 100 KB limit).',
          'Check that face features, glasses, or document text remain clearly legible at 100% zoom.',
          'Confirm required format (many government forms strictly require .jpg/.jpeg rather than .webp).',
          'Combine multi-page document photos into a single submission PDF using Image to PDF if requested.',
        ],
        faqHeading: 'Frequently asked questions',
        faq: [
          {
            question: 'Why did my PNG file grow larger after compression?',
            answer:
              'PNG is lossless, so re-encoding an already optimized PNG cannot discard pixel detail to shrink it. Switch output format to JPEG (for photos) or WebP (for transparency) to achieve real KB reductions.',
          },
          {
            question: 'Is compressing passport or visa photos in the browser safe?',
            answer:
              'Yes on AHADEX Tools. Compression executes locally via the Canvas API and a Web Worker inside your browser tab, so zero bytes of your photo leave your device.',
          },
          {
            question: 'Should I choose JPEG or WebP for government forms?',
            answer:
              'Choose JPEG for government, visa, and exam portals because nearly every legacy uploader accepts .jpg. Use WebP for websites, email newsletters, and modern apps.',
          },
        ],
        toolsHeading: 'Open the free local tools used in this guide',
        tools: [
          {
            path: '/image-compressor/',
            label: 'Image Compressor',
            note: 'Batch compress JPG, PNG & WebP privately in your browser.',
          },
          {
            path: '/image-resizer/',
            label: 'Image Resizer',
            note: 'Set exact pixel width & height with locked aspect ratio.',
          },
          {
            path: '/image-to-pdf/',
            label: 'Image to PDF Converter',
            note: 'Combine compressed scans into a clean A4 or Letter PDF.',
          },
        ],
      },
      bn: {
        title: 'অনলাইন ফর্মের জন্য ছবি ১০০ KB বা ২০০ KB-এর নিচে কমানোর উপায়',
        shortTitle: 'ছবি ১০০ KB-এর নিচে কমান',
        description:
          'আপলোড ছাড়াই ব্রাউজারে পাসপোর্ট, ভিসা ও চাকরির ফর্মের জন্য JPG, PNG ও WebP ছবি ১০০ KB বা ২০০ KB-এর নিচে নামানোর সহজ ধাপে ধাপে গাইড।',
        readingMinutes: 4,
        categoryLabel: 'ইমেজ অপটিমাইজেশন',
        intro:
          'চাকরির আবেদন, ভিসা, পাসপোর্ট বা বিশ্ববিদ্যালয় ভর্তি পোর্টালে প্রায়ই ছবির সর্বোচ্চ সীমা ১০০ KB বা ২০০ KB নির্ধারিত থাকে। ব্যক্তিগত ছবি কোনো বাইরের সার্ভারে আপলোড না করেই ব্রাউজার থেকে পরিষ্কার মান রেখে সহজেই এই সীমার মধ্যে আনা যায়।',
        sections: [
          {
            heading: 'শুধু কোয়ালিটি না কমিয়ে ডাইমেনশন কমানো কেন বেশি জরুরি',
            paragraphs: [
              'স্মার্টফোনে তোলা একটি ছবির মাপ সাধারণত ৪০০০ × ৩০০০ পিক্সেল এবং সাইজ ৩–৬ MB হয়। এত বড় ছবির শুধু কোয়ালিটি ১০%-এ নামালে ছবি ঘোলা হয়ে যায়, তবুও অনেক সময় ১০০ KB-এর নিচে নামে না।',
              'সর্বোচ্চ প্রস্থ/উচ্চতা (যেমন ৮০০ px বা ১২৮০ px) নির্দিষ্ট করে মাঝারি কোয়ালিটি দিলে ছবিটি স্পষ্ট থাকে এবং ফাইলের সাইজও দ্রুত কমে।',
            ],
            list: [
              'পাসপোর্ট বা ভিসা পোর্টাল: ৬০০ px থেকে ৮০০ px ম্যাক্স ডাইমেনশন এবং JPEG কোয়ালিটি ৭২%–৮২%।',
              'চাকরি বা ভর্তি ফর্ম (১০০–২০০ KB): ১০০০ px–১২৮০ px মাপ এবং JPEG বা WebP কোয়ালিটি ৭০%–৮০%।',
              'ওয়েবসাইটের ব্যানার ছবি: WebP ফরম্যাট ও ১২৮০ px–১৬০০ px ম্যাক্স মাপ ব্যবহার করুন।',
            ],
          },
          {
            heading: 'আপলোড ছাড়াই ধাপে ধাপে ছবি ছোট করার নিয়ম',
            paragraphs: [
              'লোকাল ব্রাউজার টুল ব্যবহার করলে পাসপোর্ট, এনআইডি বা স্বাক্ষরের ছবি আপনার ডিভাইসের মেমোরির বাইরে কোথাও যায় না।',
            ],
            list: [
              'Image Compressor খুলে আপনার মূল JPG, PNG, WebP, GIF বা AVIF ছবি নির্বাচন করুন (প্রতিটি সর্বোচ্চ ২৫ MB)।',
              'আউটপুট ফরম্যাট হিসেবে সরকারি ফর্মের জন্য JPEG এবং ওয়েবসাইটের জন্য WebP বেছে নিন। ছবির জন্য PNG এড়িয়ে চলুন।',
              'ফোন ক্যামেরার বড় ছবি হলে Max dimension হিসেবে ১০০০ px বা ১২৮০ px বসান।',
              'কোয়ালিটি স্লাইডার ৭৫% দিয়ে Compress চাপুন এবং আগে-পরের KB সাইজ দেখে প্রয়োজনে সামান্য কমান।',
              'নির্দিষ্ট পিক্সেল মাপ (যেমন ৩০০ × ৩০০ বা ৬০০ × ৬০০) চাইলে আগে Image Resizer দিয়ে মাপ ঠিক করে তারপর কমপ্রেস করুন।',
            ],
          },
          {
            heading: 'যেসব সাধারণ ভুল এড়িয়ে চলবেন',
            paragraphs: [
              'একই JPEG ছবি বারবার কমপ্রেস করলে মান দ্রুত নষ্ট হয়; প্রতিবার মূল ছবি থেকে শুরু করুন। এছাড়া JPEG স্বচ্ছ (transparent) ব্যাকগ্রাউন্ড রাখে না—লোগো বা স্বচ্ছ স্বাক্ষরের জন্য WebP বা PNG বেছে নিন।',
            ],
          },
        ],
        checklistHeading: 'ফর্মে আপলোডের আগে দ্রুত চেকলিস্ট',
        checklist: [
          'চূড়ান্ত ফাইল সাইজ সীমার চেয়ে কিছুটা কম রাখুন (যেমন ১০০ KB লিমিটে ৮৫ KB)।',
          '১০০% জুমে মুখ, চশমা বা লেখার স্পষ্টতা পরীক্ষা করুন।',
          'পোর্টাল `.jpg/.jpeg` চাইলে WebP নয় বরং JPEG ডাউনলোড করুন।',
          'একাধিক ডকুমেন্টের ছবি একসাথে জমা দিতে Image to PDF ব্যবহার করুন।',
        ],
        faqHeading: 'সাধারণ প্রশ্নোত্তর',
        faq: [
          {
            question: 'কমপ্রেস করার পর PNG ছবি বড় দেখাচ্ছে কেন?',
            answer:
              'PNG লসলেস ফরম্যাট হওয়ায় পুনরায় এনকোড করলে কখনো সাইজ বেড়ে যেতে পারে। ছোট KB সাইজ পেতে JPEG বা WebP নির্বাচন করুন।',
          },
          {
            question: 'পাসপোর্ট বা এনআইডির ছবি ব্রাউজারে কমপ্রেস করা কি নিরাপদ?',
            answer:
              'হ্যাঁ। AHADEX Tools-এ পুরো কাজ আপনার ব্রাউজার ট্যাবে চলে—কোনো ছবি সার্ভারে আপলোড বা সংরক্ষণ হয় না।',
          },
          {
            question: 'সরকারি বা চাকরির ফর্মের জন্য JPEG নাকি WebP ভালো?',
            answer:
              'প্রায় সব সরকারি ও চাকরির পোর্টাল JPEG সমর্থন করে, তাই ফর্মের জন্য JPEG ব্যবহার করুন; ওয়েবসাইটের জন্য WebP সেরা।',
          },
        ],
        toolsHeading: 'এই গাইডে ব্যবহৃত ফ্রি লোকাল টুলস',
        tools: [
          {
            path: '/image-compressor/',
            label: 'ইমেজ কমপ্রেসর',
            note: 'আপলোড ছাড়াই JPG, PNG ও WebP ছবি একসাথে ছোট করুন।',
          },
          {
            path: '/image-resizer/',
            label: 'ইমেজ রিসাইজার',
            note: 'অনুপাত ঠিক রেখে নির্দিষ্ট পিক্সেল মাপ সেট করুন।',
          },
          {
            path: '/image-to-pdf/',
            label: 'ইমেজ থেকে PDF',
            note: 'ছোট করা ডকুমেন্ট ছবিগুলো একটি A4 PDF-এ সাজান।',
          },
        ],
      },
      ar: {
        title: 'كيفية ضغط الصورة لأقل من 100 أو 200 كيلوبايت لنماذج التقديم',
        shortTitle: 'ضغط الصورة لأقل من 100 KB',
        description:
          'دليل عملي خطوة بخطوة لتقليل حجم صور JPG وPNG وWebP لأقل من 100 أو 200 كيلوبايت لجوازات السفر وطلبات الوظائف محلياً دون رفع الملفات.',
        readingMinutes: 4,
        categoryLabel: 'تحسين الصور',
        intro:
          'تفرض بوابات التأشيرات وجوازات السفر والجامعات وطلبات التوظيف عادةً حداً أقصى يتراوح بين 100 و200 كيلوبايت للصورة. يمكنك الوصول إلى هذا الحجم بدقة داخل متصفحك دون رفع مستنداتك الشخصية إلى أي خادم خارجي.',
        sections: [
          {
            heading: 'لماذا يُعد تحديد الأبعاد أهم من خفض الجودة وحده؟',
            paragraphs: [
              'غالباً ما تبلغ أبعاد صورة الهاتف الحديث 4000 × 3000 بكسل وبحجم 3 إلى 6 ميجابايت. خفض الجودة وحدها إلى 10% يشوّه الصورة دون أن يضمن النزول تحت 100 كيلوبايت.',
              'الجمع بين سقف أبعاد مناسب (مثل 800 أو 1280 بكسل) وجودة متوسطة يعطيك صورة واضحة وحجماً صغيراً جداً.',
            ],
            list: [
              'صور الجوازات والتأشيرات: حد أقصى 600 إلى 800 بكسل بجودة JPEG بين 72% و82%.',
              'طلبات الوظائف والجامعات (100–200 KB): عرض 1000–1280 بكسل بصيغة JPEG أو WebP بجودة 70%–80%.',
              'صور المواقع والمدونات: استخدم صيغة WebP مع سقف 1280–1600 بكسل.',
            ],
          },
          {
            heading: 'خطوات الضغط الآمن دون رفع الملفات',
            paragraphs: [
              'تُبقي المعالجة المحلية عبر Canvas API صور الهويات والتوقيعات داخل ذاكرة متصفحك فقط.',
            ],
            list: [
              'افتح أداة ضغط الصور واختر الصورة الأصلية (JPG أو PNG أو WebP أو GIF أو AVIF حتى 25 ميجابايت).',
              'اختر JPEG لبوابات التقديم الرسمية، أو WebP للمواقع الحديثة. تجنب PNG للصور الفوتوغرافية.',
              'أدخل الحد الأقصى للأبعاد مثل 1000 أو 1280 بكسل إن كانت الصورة كبيرة من كاميرا الهاتف.',
              'ابدأ بجودة 75% ثم اضغط لمراجعة الحجم الجديد بالكيلوبايت وعدّله عند الحاجة.',
              'إذا اشترط الموقع مقاساً محدداً بالبكسل (مثل 600 × 600) فعدّل المقاس أولاً بأداة تغيير حجم الصور ثم اضغطها.',
            ],
          },
          {
            heading: 'أخطاء شائعة تجنبها',
            paragraphs: [
              'إعادة ضغط ملف JPEG نفسه عدة مرات تُضعف التفاصيل تدريجياً؛ ابدأ دائماً من النسخة الأصلية. وتذكّر أن JPEG لا يدعم الشفافية، لذا استخدم WebP أو PNG للشعارات والتوقيعات الشفافة.',
            ],
          },
        ],
        checklistHeading: 'قائمة تحقق سريعة قبل الإرسال',
        checklist: [
          'اجعل الحجم أقل قليلاً من الحد المطلوب (مثلاً 85 KB لحد 100 KB).',
          'راجع وضوح الوجه أو النص عند تكبير 100%.',
          'تأكد من الصيغة المقبولة في النموذج (معظم البوابات الرسمية تشترط .jpg).',
          'ادمج صور المستندات المتعددة في ملف واحد عبر تحويل الصور إلى PDF إذا لزم الأمر.',
        ],
        faqHeading: 'الأسئلة الشائعة',
        faq: [
          {
            question: 'لماذا أصبح حجم ملف PNG أكبر بعد الضغط؟',
            answer:
              'لأن PNG صيغة بدون فقدان، فلا تستطيع حذف التفاصيل لتقليل الحجم. حوّل الإخراج إلى JPEG أو WebP للحصول على تقليل حقيقي.',
          },
          {
            question: 'هل ضغط صور الجوازات والهوية داخل المتصفح آمن؟',
            answer:
              'نعم، تعمل أدوات AHADEX محلياً بالكامل داخل متصفحك دون إرسال أو حفظ أي ملف على خادم خارجي.',
          },
          {
            question: 'هل أختار JPEG أم WebP للنماذج الحكومية؟',
            answer:
              'اختر JPEG للنماذج الحكومية وطلبات التأشيرات والتوظيف لتوافقها الواسع، واستخدم WebP للمواقع الإلكترونية.',
          },
        ],
        toolsHeading: 'الأدوات المحلية المجانية المستخدمة في الدليل',
        tools: [
          {
            path: '/image-compressor/',
            label: 'ضغط الصور',
            note: 'اضغط صور JPG وPNG وWebP دفعة واحدة دون رفع.',
          },
          {
            path: '/image-resizer/',
            label: 'تغيير حجم الصور',
            note: 'اضبط الأبعاد الدقيقة بالبكسل مع حفظ التناسب.',
          },
          {
            path: '/image-to-pdf/',
            label: 'تحويل الصور إلى PDF',
            note: 'اجمع الصور المضغوطة في ملف PDF بمقاس A4 أو Letter.',
          },
        ],
      },
    },
  },
  {
    slug: 'guides/remove-gps-exif-before-sharing',
    path: '/guides/remove-gps-exif-before-sharing/',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    ogImage: 'https://ahadex.online/og/image-metadata-remover.png',
    relatedToolPaths: ['/image-metadata-remover/', '/blur-photo/', '/image-compressor/'],
    locales: {
      en: {
        title: 'How to Remove GPS Location & EXIF Data from Photos Safely',
        shortTitle: 'Remove GPS & EXIF from Photos',
        description:
          'Learn what hidden GPS, camera & timestamp tags live inside iPhone and Android photos and how to strip EXIF metadata locally before sharing online.',
        readingMinutes: 4,
        categoryLabel: 'Photo Privacy',
        intro:
          'Every photo taken on an iPhone, Android phone, or DSLR camera can silently carry GPS coordinates, exact capture time, device model, lens data, and editing history. Removing those hidden tags before uploading to marketplaces, forums, or public drives takes only seconds inside your browser.',
        sections: [
          {
            heading: 'What hidden metadata is stored inside a photo?',
            paragraphs: [
              'Even when an image looks harmless, binary headers inside JPG, PNG, and WebP files often embed extra metadata sections invisible to the naked eye.',
            ],
            list: [
              'GPS latitude, longitude, and altitude pinpointing your home, workplace, or school.',
              'Device make, model, serial hints, and camera lens settings.',
              'Exact date, time, and timezone when the photo was captured or edited.',
              'XMP, IPTC, and PNG text chunks added by editors, scanners, or screenshot apps.',
            ],
          },
          {
            heading: 'How to inspect and strip EXIF metadata locally',
            paragraphs: [
              'If you care about privacy, uploading your original GPS-tagged photo to a third-party cleaner defeats the point. Cleaning metadata directly in browser memory ensures the unstripped original never crosses the network.',
            ],
            list: [
              'Open Image Metadata Remover and drop in your JPG, PNG, or WebP photo.',
              'Inspect the detected EXIF, GPS, XMP, and text-chunk summary right on screen.',
              'Click Remove Metadata to generate a clean copy without sending file bytes anywhere.',
              'Download the cleaned photo and re-open it if you want to verify zero location tags remain.',
            ],
          },
          {
            heading: 'Don’t forget visible sensitive details inside the pixels',
            paragraphs: [
              'Removing EXIF headers protects hidden data, but it does not hide details printed inside the image itself—such as a license plate, house number, child’s face, or ID card barcode. Pair metadata removal with local face blurring or pixelation before posting publicly.',
            ],
          },
        ],
        checklistHeading: 'Before posting photos publicly',
        checklist: [
          'Strip GPS and camera EXIF tags for listings, classifieds, and community forums.',
          'Blur or pixelate faces, license plates, receipts, QR codes, and ID numbers.',
          'Keep an untouched original backup separately if you need capture dates for personal albums.',
          'Check file size afterward—removing large embedded thumbnails often trims extra KB too.',
        ],
        faqHeading: 'Frequently asked questions',
        faq: [
          {
            question: 'Does removing EXIF metadata lower photo quality?',
            answer:
              'Removing metadata headers leaves the photo looking virtually identical; inspect the clean preview and save your backup copy before replacing an original archive file.',
          },
          {
            question: 'Which photo formats can carry hidden location data?',
            answer:
              'JPG/JPEG files commonly carry EXIF and GPS tags, while PNG and WebP files can store XMP, ICC, or text metadata chunks.',
          },
          {
            question: 'Can social apps always be trusted to strip metadata?',
            answer:
              'Major social feeds often strip GPS on public posts, but direct email attachments, cloud-share links, messaging "send as file" options, and classified sites frequently keep original EXIF intact.',
          },
        ],
        toolsHeading: 'Privacy tools to pair with this workflow',
        tools: [
          {
            path: '/image-metadata-remover/',
            label: 'EXIF & Metadata Remover',
            note: 'Inspect and strip GPS, camera EXIF, XMP & text chunks locally.',
          },
          {
            path: '/blur-photo/',
            label: 'Blur & Redact Photo',
            note: 'Blur faces, license plates, screenshots & ID details privately.',
          },
          {
            path: '/image-compressor/',
            label: 'Image Compressor',
            note: 'Trim cleaned photos down for fast sharing or form limits.',
          },
        ],
      },
      bn: {
        title: 'ছবি শেয়ারের আগে GPS লোকেশন ও EXIF মেটাডেটা নিরাপদে মুছুন',
        shortTitle: 'ছবি থেকে GPS ও EXIF মুছুন',
        description:
          'iPhone ও Android ছবিতে লুকানো GPS লোকেশন, ক্যামেরা তথ্য ও সময় কীভাবে থাকে এবং আপলোড ছাড়াই ব্রাউজারে নিরাপদে মুছে ফেলার সহজ নির্দেশিকা।',
        readingMinutes: 4,
        categoryLabel: 'ফটো প্রাইভেসি',
        intro:
          'iPhone, Android বা DSLR ক্যামেরায় তোলা প্রায় প্রতিটি ছবিতেই আপনার অবস্থান (GPS), সময়, ফোনের মডেল ও এডিটিং তথ্য লুকানো থাকতে পারে। অনলাইনে বা মার্কেটপ্লেসে শেয়ার করার আগে ব্রাউজার থেকেই কয়েক সেকেন্ডে এসব গোপন তথ্য মুছে ফেলা যায়।',
        sections: [
          {
            heading: 'একটি ছবির ভেতরে কী কী গোপন তথ্য থাকতে পারে?',
            paragraphs: [
              'চোখে সাধারণ দেখালেও JPG, PNG ও WebP ফাইলের হেডারে অতিরিক্ত মেটাডেটা লুকানো থাকতে পারে:',
            ],
            list: [
              'বাসা, অফিস বা স্কুলের নির্ভুল GPS অক্ষাংশ ও দ্রাঘিমাংশ।',
              'ফোন বা ক্যামেরার ব্র্যান্ড, মডেল এবং লেন্সের বিবরণ।',
              'ছবি তোলা বা এডিট করার সঠিক তারিখ, সময় ও টাইমজোন।',
              'এডিটর বা স্ক্যানার অ্যাপ থেকে যুক্ত XMP, IPTC ও PNG টেক্সট চাংক।',
            ],
          },
          {
            heading: 'ব্রাউজারে লোকালি EXIF দেখার ও মোছার নিয়ম',
            paragraphs: [
              'প্রাইভেসি বাঁচাতে গিয়ে GPS-সহ ছবি কোনো থার্ড-পার্টি সার্ভারে আপলোড করা ঝুঁকিপূর্ণ। লোকাল টুল ব্যবহার করলে মূল ছবি কখনো আপনার ডিভাইস ছেড়ে বাইরে যায় না।',
            ],
            list: [
              'EXIF & Metadata Remover খুলে আপনার JPG, PNG বা WebP ছবি নির্বাচন করুন।',
              'ছবিতে কোন কোন EXIF, GPS, XMP বা টেক্সট তথ্য আছে তা স্ক্রিনেই দেখে নিন।',
              'Remove Metadata চাপলে কোনো আপলোড ছাড়াই পরিষ্কার কপি তৈরি হবে।',
              'নতুন ছবি ডাউনলোড করে নিশ্চিত হয়ে নিন যে কোনো লোকেশন ট্যাগ আর নেই।',
            ],
          },
          {
            heading: 'ছবিতে দৃশ্যমান ব্যক্তিগত তথ্যও ঢেকে দিন',
            paragraphs: [
              'EXIF মুছলে শুধু লুকানো ডেটা সরে; কিন্তু ছবির ভেতরে দেখা যাওয়া মুখ, গাড়ির নম্বর প্লেট, বাসার ঠিকানা বা এনআইডি নম্বর মুছতে Blur & Redact Photo ব্যবহার করুন।',
            ],
          },
        ],
        checklistHeading: 'পাবলিক জায়গায় ছবি পোস্টের আগে চেকলিস্ট',
        checklist: [
          'অনলাইন মার্কেটপ্লেস বা ফোরামে দেওয়ার আগে GPS ও ক্যামেরা EXIF মুছুন।',
          'মুখ, নম্বর প্লেট, রসিদ, QR কোড বা পরিচয়পত্রের তথ্য ব্লার করুন।',
          'ব্যক্তিগত অ্যালবামের তারিখ দরকার হলে মূল ছবির আলাদা ব্যাকআপ রাখুন।',
          'বড় এমবেডেড থাম্বনেইল মুছলে অনেক সময় ছবির ফাইল সাইজও কিছুটা কমে।',
        ],
        faqHeading: 'সাধারণ প্রশ্নোত্তর',
        faq: [
          {
            question: 'EXIF মেটাডেটা মুছলে কি ছবির দৃশ্যমান মান নষ্ট হয়?',
            answer:
              'না, মেটাডেটা হেডার পরিষ্কার করলে ছবি আগের মতোই পরিষ্কার থাকে; তবে ব্যক্তিগত আর্কাইভের জন্য মূল কপিটি আলাদা সংরক্ষণ করুন।',
          },
          {
            question: 'কোন কোন ছবিতে লোকেশন তথ্য থাকতে পারে?',
            answer:
              'JPG/JPEG ছবিতে সাধারণত EXIF ও GPS থাকে, আর PNG ও WebP ফাইলে XMP বা টেক্সট মেটাডেটা থাকতে পারে।',
          },
          {
            question: 'সোশ্যাল মিডিয়া কি সবসময় নিজে থেকেই GPS মুছে দেয়?',
            answer:
              'অনেক বড় সোশ্যাল প্ল্যাটফর্ম পাবলিক পোস্টে GPS সরালেও ইমেইল অ্যাটাচমেন্ট, ড্রাইভ লিংক বা "Send as file" শেয়ারে মূল EXIF থেকে যায়।',
          },
        ],
        toolsHeading: 'প্রাইভেসি রক্ষার সহায়ক টুলস',
        tools: [
          {
            path: '/image-metadata-remover/',
            label: 'EXIF রিমুভার',
            note: 'GPS, ক্যামেরা EXIF, XMP ও টেক্সট চাংক লোকালি মুছুন।',
          },
          {
            path: '/blur-photo/',
            label: 'ছবি ব্লার ও রিড্যাক্ট',
            note: 'মুখ, নম্বর প্লেট, স্ক্রিনশট ও আইডি কার্ড ঢেকে দিন।',
          },
          {
            path: '/image-compressor/',
            label: 'ইমেজ কমপ্রেসর',
            note: 'পরিষ্কার করা ছবি দ্রুত শেয়ারের জন্য ছোট করুন।',
          },
        ],
      },
      ar: {
        title: 'كيفية إزالة موقع GPS وبيانات EXIF من الصور بأمان قبل المشاركة',
        shortTitle: 'إزالة GPS وEXIF من الصور',
        description:
          'تعرّف على بيانات الموقع والكاميرا المخفية داخل صور iPhone وAndroid وكيفية حذف بيانات EXIF محلياً في متصفحك قبل مشاركتها عبر الإنترنت.',
        readingMinutes: 4,
        categoryLabel: 'خصوصية الصور',
        intro:
          'تحمل الصور الملتقطة بهواتف iPhone أو Android أو الكاميرات الاحترافية أحياناً إحداثيات GPS الدقيقة وتوقيت التصوير وطراز الجهاز. حذف هذه البيانات المخفية قبل النشر في المتاجر أو المنتديات لا يستغرق سوى ثوانٍ داخل متصفحك.',
        sections: [
          {
            heading: 'ما البيانات المخفية التي تُحفظ داخل الصورة؟',
            paragraphs: [
              'حتى لو بدت الصورة عادية، قد تحتوي ترويسات ملفات JPG وPNG وWebP على حقول غير مرئية مثل:',
            ],
            list: [
              'إحداثيات الموقع الجغرافي (GPS) التي قد تكشف عنوان المنزل أو العمل.',
              'الشركة المصنّعة وطراز الهاتف أو الكاميرا وإعدادات العدسة.',
              'تاريخ وتوقيت التقاط الصورة والمنطقة الزمنية.',
              'حقول XMP وIPTC ونصوص التعليقات التي تضيفها برامج التعديل.',
            ],
          },
          {
            heading: 'خطوات فحص وحذف بيانات EXIF محلياً',
            paragraphs: [
              'رفع صورة تحتوي موقعك الجغرافي إلى خادم خارجي لتنظيفها يناقض هدف الخصوصية؛ التنظيف داخل المتصفح يُبقي الأصل على جهازك فقط.',
            ],
            list: [
              'افتح أداة إزالة بيانات الصور وEXIF واختر صورة JPG أو PNG أو WebP.',
              'استعرض ملخص حقول EXIF وGPS وXMP المكتشفة أمامك.',
              'اضغط لإزالة البيانات الوصفية وإنشاء نسخة نظيفة دون إرسال بايت واحد للخادم.',
              'نزّل النسخة النظيفة وأعد فحصها للتأكد من خلوها من أي موقع جغرافي.',
            ],
          },
          {
            heading: 'لا تنسَ إخفاء التفاصيل الحساسة الظاهرة في الصورة',
            paragraphs: [
              'حذف EXIF يزيل البيانات المخفية فقط، لكنه لا يخفي الوجوه أو لوحات السيارات أو البطاقات الظاهرة. استخدم أداة تمويه وإخفاء الصور لتغطيتها قبل النشر.',
            ],
          },
        ],
        checklistHeading: 'قبل مشاركة الصور للعامة',
        checklist: [
          'امسح GPS وبيانات الكاميرا قبل النشر في مواقع البيع والمنتديات.',
          'موّه الوجوه ولوحات السيارات والإيصالات ورموز QR.',
          'احتفظ بنسخة أصلية منفصلة إذا كنت تحتاج تاريخ الالتقاط لأرشيفك الشخصي.',
          'حذف الصور المصغّرة المدمجة قد يقلل حجم الملف قليلاً أيضاً.',
        ],
        faqHeading: 'الأسئلة الشائعة',
        faq: [
          {
            question: 'هل يقلل حذف بيانات EXIF من وضوح الصورة؟',
            answer:
              'لا، تبقى الصورة واضحة بنفس المظهر؛ احتفظ فقط بالنسخة الأصلية إن كنت تحتاج تاريخ الالتقاط لأرشيفك.',
          },
          {
            question: 'ما الصيغ التي قد تحمل بيانات موقع مخفية؟',
            answer:
              'غالباً ما تخزن ملفات JPG/JPEG بيانات EXIF وGPS، بينما تخزن PNG وWebP حقول XMP أو نصوص وصفية.',
          },
          {
            question: 'هل تحذف جميع التطبيقات الاجتماعية الموقع تلقائياً؟',
            answer:
              'العديد من المنصات تزيلها في المنشورات العامة، لكن مرفقات البريد الإلكتروني وروابط التخزين السحابي وخيار الإرسال كملف تحتفظ عادةً ببيانات EXIF كاملة.',
          },
        ],
        toolsHeading: 'أدوات خصوصية مكملة لهذا الدليل',
        tools: [
          {
            path: '/image-metadata-remover/',
            label: 'إزالة بيانات EXIF',
            note: 'افحص وامسح بيانات GPS والكاميرا وXMP محلياً.',
          },
          {
            path: '/blur-photo/',
            label: 'تمويه وإخفاء الصور',
            note: 'أخفِ الوجوه ولوحات السيارات وبيانات الهوية بسهولة.',
          },
          {
            path: '/image-compressor/',
            label: 'ضغط الصور',
            note: 'قلّل حجم الصور النظيفة للمشاركة السريعة.',
          },
        ],
      },
    },
  },
  {
    slug: 'guides/shrink-pdf-for-email',
    path: '/guides/shrink-pdf-for-email/',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    ogImage: 'https://ahadex.online/og/pdf-compressor.png',
    relatedToolPaths: ['/pdf-compressor/', '/split-pdf/', '/image-compressor/', '/merge-pdf/'],
    locales: {
      en: {
        title: 'How to Shrink a PDF for Email Without Losing Text Sharpness',
        shortTitle: 'Shrink PDF for Email',
        description:
          'Learn when lossless PDF object-stream optimization shrinks documents instantly and how to handle bulky scanned PDFs safely inside your browser.',
        readingMinutes: 4,
        categoryLabel: 'PDF Workflows',
        intro:
          'Email providers and job portals commonly enforce attachment limits between 5 MB and 25 MB. Understanding why a PDF is oversized lets you shrink it dramatically without turning crisp contracts, invoices, or resumes into blurry screenshots.',
        sections: [
          {
            heading: 'Two very different reasons a PDF becomes oversized',
            paragraphs: [
              'Not all large PDFs behave the same way. Picking the right fix saves time and preserves sharpness:',
            ],
            list: [
              'Structural bloat (repeated saves & metadata): Word exports, signed agreements, and multi-revision PDFs store stale incremental edits and uncompressed object tables. Lossless optimization removes that bloat while keeping text 100% selectable and razor sharp.',
              'Heavy embedded scans or camera photos: A 10-page PDF built from raw 5 MB phone photos stays bulky unless the source images themselves are compressed or unnecessary pages are split off.',
            ],
          },
          {
            heading: 'Best privacy-first workflow to reduce PDF size',
            paragraphs: [
              'Contracts, payslips, tax forms, and bank statements should stay on your device. Follow this order inside your browser:',
            ],
            list: [
              'Run PDF Compressor first with object-stream compression and metadata cleanup enabled (supports up to 20 files, 50 MB each).',
              'Compare the before/after byte count shown on the result card—keep the smaller copy.',
              'If unneeded appendix pages bloat the file, extract only the required pages with Split PDF.',
              'When creating a PDF from phone scans, compress the photos in Image Compressor before combining them with Image to PDF.',
            ],
          },
          {
            heading: 'Why some tiny PDFs barely shrink',
            paragraphs: [
              'If a single-page PDF was already freshly exported with modern object streams, re-saving can change the size by only a few hundred bytes or stay flat. That is completely normal—it means no redundant structure remained to discard.',
            ],
          },
        ],
        checklistHeading: 'Before sending your PDF attachment',
        checklist: [
          'Check that selectable text, clickable links, and signatures still display cleanly.',
          'Confirm optional Author/Title/Creator metadata is stripped if privacy matters.',
          'Make sure total attachment size fits comfortably below the recipient email limit.',
          'If sending multiple PDFs together, combine them cleanly with Merge PDF.',
        ],
        faqHeading: 'Frequently asked questions',
        faq: [
          {
            question: 'Does PDF Compressor blur my text or vector graphics?',
            answer:
              'No. Structural optimization rewrites PDF cross-reference and object streams losslessly, keeping fonts, selectable text, hyperlinks, and vector lines sharp.',
          },
          {
            question: 'Can I compress password-protected PDFs?',
            answer:
              'No. Encrypted PDFs must be unlocked before their internal object streams can be rewritten safely.',
          },
          {
            question: 'Why did my scanned PDF only drop by a small percentage?',
            answer:
              'Because browser-side structural optimization preserves embedded JPEGs losslessly rather than lowering scan DPI. Compress the source scan photos first before exporting to PDF for dramatic reductions.',
          },
        ],
        toolsHeading: 'Local PDF tools for this workflow',
        tools: [
          {
            path: '/pdf-compressor/',
            label: 'PDF Compressor',
            note: 'Lossless object-stream optimization and metadata cleanup.',
          },
          {
            path: '/split-pdf/',
            label: 'Split PDF',
            note: 'Remove unnecessary pages or extract custom ranges.',
          },
          {
            path: '/merge-pdf/',
            label: 'Merge PDF',
            note: 'Combine optimized documents in exact order.',
          },
        ],
      },
      bn: {
        title: 'লেখার মান নষ্ট না করে ইমেইলের জন্য PDF ফাইলের সাইজ কমানোর উপায়',
        shortTitle: 'ইমেইলের জন্য PDF ছোট করুন',
        description:
          'লেখা ঝাপসা না করে লসলেস অবজেক্ট-স্ট্রিম অপটিমাইজেশনে PDF ছোট করার নিয়ম এবং বড় স্ক্যান করা PDF সামলানোর নিরাপদ ব্রাউজার গাইড।',
        readingMinutes: 4,
        categoryLabel: 'PDF ওয়ার্কফ্লো',
        intro:
          'ইমেইল ও চাকরির পোর্টালে প্রায়ই ৫ MB থেকে ২৫ MB সীমা থাকে। PDF কেন বড় হয়েছে তা জানলে চুক্তিপত্র, ইনভয়েস বা সিভির লেখা ঝাপসা না করেই নিরাপদে সাইজ কমানো যায়।',
        sections: [
          {
            heading: 'PDF বড় হওয়ার ২টি প্রধান কারণ',
            paragraphs: [
              'সব বড় PDF একইভাবে ছোট হয় না; কারণ অনুযায়ী সঠিক ধাপ বেছে নিলে মান অক্ষুণ্ণ থাকে:',
            ],
            list: [
              'কাঠামোগত বাড়তি ডেটা: বারবার সেভ করা ফাইল ও অফিস এক্সপোর্টে পুরোনো রিভিশন এবং অপ্রয়োজনীয় মেটাডেটা জমে থাকে। লসলেস অপটিমাইজেশনে লেখা ১০০% স্পষ্ট রেখেই এগুলো পরিষ্কার হয়।',
              'বড় স্ক্যান করা ছবি: ফোনের কাঁচা ৫ MB ছবি দিয়ে বানানো PDF ছোট করতে মূল ছবি আগে কমপ্রেস করতে হবে অথবা অপ্রয়োজনীয় পাতা আলাদা করতে হবে।',
            ],
          },
          {
            heading: 'নিরাপদ ব্রাউজার ওয়ার্কফ্লো',
            paragraphs: ['চুক্তিপত্র, বেতন স্লিপ বা ট্যাক্স ডকুমেন্ট আপনার ডিভাইসেই রাখুন:'],
            list: [
              'প্রথমে PDF Compressor-এ অবজেক্ট-স্ট্রিম কম্প্রেশন ও মেটাডেটা ক্লিনআপ চালু রেখে চালান (সর্বোচ্চ ২০টি ফাইল, প্রতিটি ৫০ MB)।',
              'আগে-পরের বাইট কাউন্ট তুলনা করে ছোট ফাইলটি ডাউনলোড করুন।',
              'অপ্রয়োজনীয় পাতা থাকলে Split PDF দিয়ে শুধু দরকারি পাতাগুলো বের করে নিন।',
              'ফোনের ছবি থেকে PDF বানালে আগে Image Compressor দিয়ে ছবি ছোট করে তারপর Image to PDF করুন।',
            ],
          },
          {
            heading: 'ছোট PDF কেন কখনো কম কমে?',
            paragraphs: [
              'আগে থেকেই অপটিমাইজড এক পাতার PDF-এ বাড়তি কাঠামো না থাকায় সাইজ প্রায় অপরিবর্তিত থাকতে পারে—এটি স্বাভাবিক।',
            ],
          },
        ],
        checklistHeading: 'ইমেইলে পাঠানোর আগে চেকলিস্ট',
        checklist: [
          'লেখা, লিংক ও স্বাক্ষর পরিষ্কার দেখাচ্ছে কি না দেখে নিন।',
          'প্রয়োজন হলে Author/Title/Creator মেটাডেটা মুছে নিন।',
          'ইমেইল বা পোর্টাল লিমিটের চেয়ে ফাইল সাইজ কম নিশ্চিত করুন।',
          'একাধিক PDF একসাথে পাঠাতে Merge PDF দিয়ে জুড়ে নিন।',
        ],
        faqHeading: 'সাধারণ প্রশ্নোত্তর',
        faq: [
          {
            question: 'PDF Compressor কি লেখা বা ভেক্টর ঝাপসা করে?',
            answer:
              'না। এটি লসলেস পদ্ধতিতে অবজেক্ট স্ট্রিম সাজায়, তাই ফন্ট, সিলেক্টেবল টেক্সট ও ভেক্টর লাইন সম্পূর্ণ স্পষ্ট থাকে।',
          },
          {
            question: 'পাসওয়ার্ড-দেওয়া PDF কি কমপ্রেস করা যাবে?',
            answer: 'না। এনক্রিপ্টেড PDF কমপ্রেস করার আগে আনলক করতে হবে।',
          },
          {
            question: 'স্ক্যান করা PDF খুব কম ছোট হলে কী করব?',
            answer:
              'লোকাল অপটিমাইজেশন স্ক্যান করা ছবির DPI কমায় না। বেশি ছোট করতে চাইলে মূল ছবিগুলো আগে Image Compressor দিয়ে ছোট করে নতুন PDF বানান।',
          },
        ],
        toolsHeading: 'সহায়ক লোকাল PDF টুলস',
        tools: [
          {
            path: '/pdf-compressor/',
            label: 'PDF কমপ্রেসর',
            note: 'লসলেস অবজেক্ট-স্ট্রিম অপটিমাইজেশন ও মেটাডেটা ক্লিনআপ।',
          },
          {
            path: '/split-pdf/',
            label: 'PDF স্প্লিট',
            note: 'অপ্রয়োজনীয় পাতা বাদ দিয়ে নির্দিষ্ট রেঞ্জ আলাদা করুন।',
          },
          {
            path: '/merge-pdf/',
            label: 'PDF মার্জ',
            note: 'অপটিমাইজড PDF ফাইলগুলো ক্রম অনুযায়ী জুড়ুন।',
          },
        ],
      },
      ar: {
        title: 'كيفية تقليل حجم ملف PDF للبريد الإلكتروني دون فقدان وضوح النص',
        shortTitle: 'تقليل حجم PDF للبريد',
        description:
          'تعرّف على متى ينجح ضغط تدفقات كائنات PDF بدون فقدان وكيف تتعامل مع ملفات PDF الممسوحة ضوئياً كبيرة الحجم محلياً داخل متصفحك.',
        readingMinutes: 4,
        categoryLabel: 'سير عمل PDF',
        intro:
          'تفرض خدمات البريد الإلكتروني وبوابات التوظيف حدوداً للمرفقات بين 5 و25 ميجابايت. فهم سبب تضخم ملف PDF يساعدك على تقليله دون تحويل العقود أو السير الذاتية إلى صور ضبابية.',
        sections: [
          {
            heading: 'سببان مختلفان لتضخم حجم ملف PDF',
            paragraphs: ['اختيار الطريقة الصحيحة يحافظ على حدة النصوص ويوفر وقتك:'],
            list: [
              'تضخم هيكلي (حفظ متكرر وبيانات وصفية): تزيل المعالجة بدون فقدان هذه التراكمات مع بقاء النصوص واضحة وقابلة للتحديد بنسبة 100%.',
              'صور ممسوحة ضوئياً كبيرة الحجم: لتقليصها بفعالية اضغط الصور الأصلية أولاً أو احذف الصفحات غير الضرورية.',
            ],
          },
          {
            heading: 'أفضل خطوات لتقليل الحجم محلياً',
            paragraphs: ['أبقِ العقود وكشوف الرواتب والملفات الضريبية على جهازك فقط:'],
            list: [
              'شغّل ضغط PDF مع تفعيل ضغط تدفقات الكائنات وتنظيف البيانات الوصفية (حتى 20 ملفاً، 50 MB لكل ملف).',
              'قارن الحجم قبل وبعد التنزيل واختر النسخة الأصغر.',
              'احذف الصفحات الزائدة عبر تقسيم PDF عند الحاجة.',
              'عند إنشاء PDF من صور الهاتف، اضغط الصور أولاً بأداة ضغط الصور ثم ادمجها بأداة تحويل الصور إلى PDF.',
            ],
          },
          {
            heading: 'لماذا لا ينخفض حجم بعض الملفات الصغيرة كثيراً؟',
            paragraphs: [
              'إذا كان الملف من صفحة واحدة ومضغوطاً حديثاً، فقد يتغير حجمه بمئات البايتات فقط لأن بنيته الداخلية مضغوطة مسبقاً.',
            ],
          },
        ],
        checklistHeading: 'قبل إرسال مرفق PDF',
        checklist: [
          'تأكد من وضوح النصوص القابلة للتحديد والروابط والتوقيعات.',
          'احذف بيانات المؤلف والعنوان عند الحاجة للخصوصية.',
          'تأكد من أن الحجم أقل من حد البريد الإلكتروني.',
          'ادمج عدة ملفات PDF في مستند واحد مرتب عبر دمج PDF.',
        ],
        faqHeading: 'الأسئلة الشائعة',
        faq: [
          {
            question: 'هل يسبب ضغط PDF تشويش النصوص أو الرسوم المتجهة؟',
            answer:
              'لا، إعادة تنظيم تدفقات الكائنات تتم بدون فقدان مع بقاء الخطوط والنصوص حادة تماماً.',
          },
          {
            question: 'هل يدعم الملفات المحمية بكلمة مرور؟',
            answer: 'لا، يجب إزالة التشفير أولاً قبل إعادة بناء بنية الملف.',
          },
          {
            question: 'لماذا لم ينخفض حجم ملف ممسوح ضوئياً كثيراً؟',
            answer:
              'لأن التحسين الهيكلي يحافظ على دقة الصور المدمجة دون فقدان؛ اضغط الصور الأصلية قبل تحويلها إلى PDF لخفض أكبر.',
          },
        ],
        toolsHeading: 'أدوات PDF المحلية لهذا الدليل',
        tools: [
          {
            path: '/pdf-compressor/',
            label: 'ضغط PDF',
            note: 'تحسين هيكلي بدون فقدان وتنظيف البيانات الوصفية.',
          },
          {
            path: '/split-pdf/',
            label: 'تقسيم PDF',
            note: 'استخرج الصفحات المطلوبة واحذف الصفحات الزائدة.',
          },
          {
            path: '/merge-pdf/',
            label: 'دمج PDF',
            note: 'اجمع الملفات المحسّنة بالترتيب الذي تريده.',
          },
        ],
      },
    },
  },
  {
    slug: 'guides/build-ats-friendly-cv-pdf',
    path: '/guides/build-ats-friendly-cv-pdf/',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    ogImage: 'https://ahadex.online/og/cv-maker.png',
    relatedToolPaths: ['/cv-maker/', '/merge-pdf/', '/pdf-compressor/'],
    locales: {
      en: {
        title: 'How to Build an ATS-Friendly CV in English, Bengali & Arabic',
        shortTitle: 'Build an ATS-Friendly CV PDF',
        description:
          'Practical guide to choosing clean single-column CV templates, handling Bengali & Arabic RTL PDF text, and exporting job-ready resumes locally for free.',
        readingMinutes: 5,
        categoryLabel: 'Career & Documents',
        intro:
          'Large employers, staffing agencies, and online job portals pass resumes through Applicant Tracking Systems (ATS) before a recruiter ever opens them. Clean structure, standard headings, and searchable text determine whether your experience actually gets read.',
        sections: [
          {
            heading: 'Single-column ATS layouts vs visual sidebar resumes',
            paragraphs: [
              'Creative two-column templates look impressive when emailed directly to a small business owner, but older ATS parsers sometimes scramble dates and skills when reading sidebars.',
            ],
            list: [
              'Corporate, government, and international job portals: pick clean single-column templates such as Manhattan ATS, Diplomat Clean, or Oxford Scholar.',
              'Direct WhatsApp, email, or in-person applications: modern sidebar, timeline, or boxed layouts stand out visually.',
              'Stick to standard section titles: Summary, Experience, Education, Skills, Languages, Certifications.',
            ],
          },
          {
            heading: 'Important note for Bengali & Arabic (RTL) PDF exports',
            paragraphs: [
              'English CVs downloaded via the 1-click Download PDF button inside CV Maker contain crisp, selectable vector text ideal for ATS parsing.',
              'Bengali and Arabic 1-click PDFs render high-DPI image pages inside the PDF so complex ligatures and right-to-left (RTL) shaping never break across PDF viewers. Whenever a portal requires selectable Unicode text for Bengali or Arabic, click Print / Save Searchable PDF instead.',
            ],
          },
          {
            heading: 'Regional photo & paper-size tips',
            paragraphs: [
              'Resume expectations differ across international markets. Adjusting two quick settings avoids instant friction:',
            ],
            list: [
              'US, UK, Canada & Australia: typically omit portrait photos and export US Letter (North America) or A4.',
              'Europe, UAE & South Asia: optional professional headshots are widely accepted, and A4 (210 × 297 mm) is the standard paper size.',
              'Keep your final PDF lightweight and attach supporting certificates afterward using Merge PDF.',
            ],
          },
        ],
        checklistHeading: 'Final CV check before applying',
        checklist: [
          'Proofread phone number (with country code), email address, and job dates carefully.',
          'Quantify achievements where possible (numbers, percentages, projects completed).',
          'Use selectable vector text (English 1-click PDF or browser Print → Save as PDF) for ATS portals.',
          'Remember drafts stay saved locally in your browser—keep a downloaded PDF backup.',
        ],
        faqHeading: 'Frequently asked questions',
        faq: [
          {
            question: 'Is AHADEX CV Maker completely free without watermarks?',
            answer:
              'Yes. All 20 templates, 21 profession starters, A4/Letter/Legal exports, and optional portrait photos are free with no signup or watermarks.',
          },
          {
            question: 'Are my resume details or photo uploaded anywhere?',
            answer:
              'No. Drafts auto-save strictly in localStorage inside your current browser, and PDF generation runs locally on your device.',
          },
          {
            question: 'How do I attach trade licenses or certificates to my CV?',
            answer:
              'Download your CV PDF first, then open Merge PDF to append certificates, reference letters, or portfolios in exact order.',
          },
        ],
        toolsHeading: 'Free career & document tools',
        tools: [
          {
            path: '/cv-maker/',
            label: 'CV Maker',
            note: '20 templates, 21 profession starters, EN/BN/AR & PDF export.',
          },
          {
            path: '/merge-pdf/',
            label: 'Merge PDF',
            note: 'Combine your CV with certificates into one PDF.',
          },
          {
            path: '/pdf-compressor/',
            label: 'PDF Compressor',
            note: 'Optimize your final application PDF before uploading.',
          },
        ],
      },
      bn: {
        title: 'ইংরেজি, বাংলা ও আরবিতে ATS-ফ্রেন্ডলি CV তৈরির সম্পূর্ণ গাইড',
        shortTitle: 'ATS-ফ্রেন্ডলি CV তৈরি করুন',
        description:
          'কর্পোরেট ও আন্তর্জাতিক চাকরির জন্য সঠিক সিঙ্গেল-কলাম টেমপ্লেট বাছাই, বাংলা ও আরবি RTL PDF এক্সপোর্ট এবং ফ্রি লোকাল CV তৈরির বাস্তব নির্দেশিকা।',
        readingMinutes: 5,
        categoryLabel: 'ক্যারিয়ার ও ডকুমেন্ট',
        intro:
          'বড় কোম্পানি ও অনলাইন জব পোর্টালগুলো রিক্রুটারের কাছে পাঠানোর আগে Applicant Tracking System (ATS) দিয়ে সিভি পড়ে। পরিষ্কার গঠন ও সঠিক ফরম্যাট থাকলে আপনার অভিজ্ঞতা ঠিকভাবে যাচাই হয়।',
        sections: [
          {
            heading: 'সিঙ্গেল-কলাম ATS লেআউট বনাম সাইডবার রিজিউম',
            paragraphs: [
              'ছোট ব্যবসায় সরাসরি ইমেইলে সাইডবার টেমপ্লেট সুন্দর দেখায়, কিন্তু বড় পোর্টালের ATS অনেক সময় দুই কলামের তারিখ ও স্কিল এলোমেলো করে ফেলে।',
            ],
            list: [
              'কর্পোরেট, সরকারি ও আন্তর্জাতিক পোর্টাল: Manhattan ATS, Diplomat Clean বা Oxford Scholar-এর মতো সিঙ্গেল-কলাম টেমপ্লেট নিন।',
              'সরাসরি WhatsApp বা হাতে জমা দেওয়ার সিভি: আধুনিক সাইডবার বা টাইমলাইন লেআউট ব্যবহার করুন।',
              'সহজ ও প্রচলিত শিরোনাম রাখুন: Summary, Experience, Education, Skills, Languages।',
            ],
          },
          {
            heading: 'বাংলা ও আরবি (RTL) PDF এক্সপোর্টের জরুরি টিপস',
            paragraphs: [
              'CV Maker-এ ইংরেজি ১-ক্লিক PDF সিলেক্টেবল ভেক্টর টেক্সট হিসেবে সেভ হয়, যা ATS-এর জন্য সেরা।',
              'বাংলা ও আরবি ১-ক্লিক PDF-এ যুক্তাক্ষর ও RTL লেআউট ভাঙা ঠেকাতে হাই-DPI ইমেজ পেজ ব্যবহৃত হয়। কোনো পোর্টালে সিলেক্টেবল ইউনিকোড টেক্সট দরকার হলে Print / Save Searchable PDF অপশন ব্যবহার করুন।',
            ],
          },
          {
            heading: 'ছবি ও পেপার সাইজের আন্তর্জাতিক নিয়ম',
            paragraphs: ['দেশভেদে সিভির নিয়ম কিছুটা আলাদা হয়:'],
            list: [
              'যুক্তরাষ্ট্র, যুক্তরাজ্য, কানাডা ও অস্ট্রেলিয়া: সাধারণত ছবি ছাড়া সিভি পছন্দ করে (উত্তর আমেরিকায় Letter, অন্যত্র A4)।',
              'ইউরোপ, UAE ও দক্ষিণ এশিয়া: প্রফেশনাল ছবি গ্রহণযোগ্য এবং A4 (২১০ × ২৯৭ মিমি) স্ট্যান্ডার্ড।',
              'সার্টিফিকেট একসাথে যুক্ত করতে শেষে Merge PDF ব্যবহার করুন।',
            ],
          },
        ],
        checklistHeading: 'আবেদনের আগে শেষ চেকলিস্ট',
        checklist: [
          'কান্ট্রি কোডসহ ফোন নম্বর, ইমেইল এবং কাজের তারিখ যাচাই করুন।',
          'সম্ভব হলে সংখ্যা ও ফলাফলসহ কাজের সাফল্য লিখুন।',
          'ATS পোর্টালের জন্য সিলেক্টেবল টেক্সট PDF নিশ্চিত করুন।',
          'ড্রাফট শুধু বর্তমান ব্রাউজারে থাকে—চূড়ান্ত PDF ডাউনলোড করে ব্যাকআপ রাখুন।',
        ],
        faqHeading: 'সাধারণ প্রশ্নোত্তর',
        faq: [
          {
            question: 'AHADEX CV Maker কি সম্পূর্ণ ফ্রি ও ওয়াটারমার্ক-মুক্ত?',
            answer:
              'হ্যাঁ, ২০টি টেমপ্লেট, ২১টি পেশার ডেমো এবং A4/Letter/Legal PDF ডাউনলোড সম্পূর্ণ ফ্রি ও সাইনআপ ছাড়াই।',
          },
          {
            question: 'আমার সিভির তথ্য বা ছবি কি কোনো সার্ভারে আপলোড হয়?',
            answer: 'না, ড্রাফট শুধু ব্রাউজারের localStorage-এ থাকে এবং PDF তৈরি হয় আপনার ডিভাইসেই।',
          },
          {
            question: 'সিভির সাথে সার্টিফিকেট কীভাবে জুড়ব?',
            answer:
              'আগে সিভি PDF ডাউনলোড করুন, তারপর Merge PDF খুলে অভিজ্ঞতা বা লাইসেন্স সার্টিফিকেট ক্রম অনুযায়ী জুড়ে নিন।',
          },
        ],
        toolsHeading: 'ফ্রি ক্যারিয়ার ও ডকুমেন্ট টুলস',
        tools: [
          {
            path: '/cv-maker/',
            label: 'CV মেকার',
            note: '২০টি টেমপ্লেট, ৩ ভাষা এবং ফ্রি PDF এক্সপোর্ট।',
          },
          {
            path: '/merge-pdf/',
            label: 'PDF মার্জ',
            note: 'সিভির সাথে সার্টিফিকেট এক ফাইলে জুড়ুন।',
          },
          {
            path: '/pdf-compressor/',
            label: 'PDF কমপ্রেসর',
            note: 'আপলোডের আগে চূড়ান্ত PDF অপটিমাইজ করুন।',
          },
        ],
      },
      ar: {
        title: 'كيفية إنشاء سيرة ذاتية متوافقة مع ATS بالإنجليزية والعربية',
        shortTitle: 'إنشاء سيرة ذاتية متوافقة مع ATS',
        description:
          'دليل عملي لاختيار قوالب السيرة الذاتية أحادية العمود وتصدير ملفات PDF عربية (RTL) وإنجليزية وبنغالية جاهزة للتقديم محلياً ومجاناً.',
        readingMinutes: 5,
        categoryLabel: 'السيرة الذاتية والمستندات',
        intro:
          'تعتمد الشركات الكبرى وبوابات التوظيف على أنظمة تتبع المتقدمين (ATS) لفرز السير الذاتية قبل وصولها إلى مسؤول التوظيف. اختيار قالب نظيف ونص قابل للبحث يضمن قراءة خبراتك بشكل صحيح.',
        sections: [
          {
            heading: 'قوالب العمود الواحد المتوافقة مع ATS مقابل الشريط الجانبي',
            paragraphs: [
              'تبدو القوالب ذات العمودين رائعة عند إرسالها مباشرة لصاحب عمل صغير، لكن بعض أنظمة ATS قد تخلط التواريخ والمهارات فيها.',
            ],
            list: [
              'بوابات الشركات والجهات الحكومية: اختر قوالب نظيفة مثل Manhattan ATS أو Diplomat Clean أو Oxford Scholar.',
              'التقديم المباشر عبر البريد أو واتساب: يمكنك استخدام قوالب الشريط الجانبي أو الخط الزمني.',
              'اعتمد عناوين واضحة: الملخص، الخبرات، التعليم، المهارات، اللغات، الشهادات.',
            ],
          },
          {
            heading: 'ملاحظة مهمة عند تصدير PDF باللغة العربية (RTL) والبنغالية',
            paragraphs: [
              'السير الذاتية الإنجليزية عبر زر Download PDF تنتج نصاً متجهاً قابلاً للتحديد والبحث لـ ATS.',
              'أما العربية والبنغالية فتُصدّر بنقرة واحدة كصفحات عالية الدقة لضمان عدم تقطّع الحروف واتجاه RTL. وعند الحاجة إلى نص عربي قابل للتحديد والبحث اختر Print / Save Searchable PDF.',
            ],
          },
          {
            heading: 'نصائح الصورة ومقاس الورق حسب الدولة',
            paragraphs: ['تختلف أعراف السيرة الذاتية بين الأسواق العالمية:'],
            list: [
              'الولايات المتحدة وبريطانيا وكندا وأستراليا: يُفضّل عادةً عدم إضافة صورة شخصية (Letter لأمريكا الشمالية وA4 لغيرها).',
              'أوروبا والإمارات ودول الخليج وجنوب آسيا: الصورة الاحترافية اختيارية ومقبولة، والمقاس القياسي هو A4.',
              'أضف الشهادات والرخص إلى سيرتك لاحقاً عبر أداة دمج PDF.',
            ],
          },
        ],
        checklistHeading: 'مراجعة أخيرة قبل التقديم',
        checklist: [
          'تحقق من رقم الهاتف مع رمز الدولة والبريد الإلكتروني وتواريخ العمل.',
          'أضف أرقاماً وإنجازات ملموسة حيثما أمكن.',
          'اختر نصاً قابلاً للبحث لبوابات التوظيف التي تستخدم ATS.',
          'تُحفظ المسودات في متصفحك فقط—احتفظ بنسخة PDF محملة كنسخة احتياطية.',
        ],
        faqHeading: 'الأسئلة الشائعة',
        faq: [
          {
            question: 'هل صانع السيرة الذاتية مجاني تماماً وبدون علامة مائية؟',
            answer:
              'نعم، جميع القوالب الـ 20 والمهن الـ 21 وتصدير PDF بمقاس A4 أو Letter أو Legal مجانية بدون تسجيل.',
          },
          {
            question: 'هل تُرفع بياناتي أو صورتي إلى أي خادم؟',
            answer:
              'لا، تُحفظ المسودات محلياً في localStorage داخل متصفحك وتُنشأ ملفات PDF على جهازك فقط.',
          },
          {
            question: 'كيف أرفق الشهادات مع ملف السيرة الذاتية؟',
            answer: 'نزّل سيرتك بصيغة PDF أولاً ثم استخدم دمج PDF لضم الشهادات في ملف واحد مرتب.',
          },
        ],
        toolsHeading: 'أدوات مجانية للوظائف والمستندات',
        tools: [
          {
            path: '/cv-maker/',
            label: 'صانع السيرة الذاتية',
            note: '20 قالباً جاهزاً و3 لغات وتصدير PDF فوري.',
          },
          {
            path: '/merge-pdf/',
            label: 'دمج PDF',
            note: 'اجمع السيرة الذاتية مع الشهادات في ملف واحد.',
          },
          {
            path: '/pdf-compressor/',
            label: 'ضغط PDF',
            note: 'حسّن حجم ملف التقديم النهائي قبل الرفع.',
          },
        ],
      },
    },
  },
  {
    slug: 'guides/create-photo-badge-qr-code',
    path: '/guides/create-photo-badge-qr-code/',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    ogImage: 'https://ahadex.online/og/qr-code-generator.png',
    relatedToolPaths: ['/qr-code-generator/', '/image-resizer/', '/image-compressor/'],
    locales: {
      en: {
        title: 'How to Put a Scannable QR Code Badge on Any Photo or Poster',
        shortTitle: 'Photo Badge QR Guide',
        description:
          'Add clean, scannable URL, phone, WhatsApp, Wi-Fi, SMS, email, map, event, UPI or vCard QR badges onto posters and photos with zero server uploads.',
        readingMinutes: 4,
        categoryLabel: 'QR & Print Design',
        intro:
          'Placing a raw QR code straight over a busy photograph often breaks smartphone cameras because dark textures bleed into the quiet zone. Adding a framed QR badge on a clean card—with high contrast, proper error correction, and generous padding—keeps your poster attractive and reliably scannable on both iPhone and Android.',
        sections: [
          {
            heading: '1. Choose Whether You Need a Standalone QR or Photo Badge',
            paragraphs: [
              'Start on Step 1 of the AHADEX QR Code Generator by deciding whether your code stands alone or sits on an image. Flyers, restaurant menus, business cards, and product banners usually look far more trustworthy when the QR code appears as a neat corner badge on the actual artwork.',
              'If you skip photo selection, the tool outputs a clean standalone QR code suitable for documents, PDF invoices, websites, and screen sharing.',
            ],
          },
          {
            heading: '2. Pick the Right Payload Type for Faster Scanning',
            paragraphs: [
              'Modern camera apps natively understand structured QR payloads, so selecting the exact payload saves your visitors manual typing:',
            ],
            list: [
              'URL / Website — links straight to menus, booking pages, or portfolios.',
              'Phone & WhatsApp — opens the dialer or pre-filled chat message with one tap.',
              'Wi-Fi — lets cafe, office, or home guests join without typing long passwords.',
              'vCard Contact — saves your name, company, phone, and email straight to contacts.',
              'UPI, Maps, SMS, Email, Event, and Plain Text — ready for payments, locations, and RSVPs.',
            ],
          },
          {
            heading: '3. Position, Style & Protect the Quiet Zone',
            paragraphs: [
              'In Step 3, drag the badge directly on the live preview or tap any of the 9 corner, edge, and center presets. Keep the badge size large enough relative to the viewing distance—at least 20–30% width on phone-viewed posters—and leave the quiet zone at 2 modules or higher.',
              'Avoid placing light-colored dots over light backgrounds. Aim for strong foreground-to-background contrast (at least 4.5:1) and choose Error Correction Q (25%) or H (30%) for printed materials that may get scratched or folded.',
            ],
          },
          {
            heading: '4. Export Sharp Vector SVG or High-Resolution PNG',
            paragraphs: [
              'Advance to Step 4 to unlock downloads. Use PNG (1024–2048 px) for social posts and photo badges, WebP for fast websites, JPG for compact email previews, and vector SVG for standalone print signs where infinite sharpness matters.',
            ],
          },
        ],
        checklistHeading: 'Pre-Print QR Scan Checklist',
        checklist: [
          'Test the exported image with at least one iPhone and one Android camera app.',
          'Keep a crisp white or soft-glass card backing whenever placing QR codes over photos.',
          'Check contrast ratio readout shows scannable status before downloading.',
          'For outdoor posters, pick Error Correction Q or H and export at 1536–2048 px.',
        ],
        faqHeading: 'Frequently Asked Questions',
        faq: [
          {
            question: 'Does placing a QR code on a photo make it harder to scan?',
            answer:
              'Not if you keep a framed card style (solid white or soft glass) with a clear quiet zone around the modules and strong dark-on-light contrast.',
          },
          {
            question: 'Are my photos or Wi-Fi passwords uploaded to any server?',
            answer:
              'No. QR encoding, photo compositing, and PNG/SVG export run 100% locally inside your browser memory.',
          },
          {
            question: 'Can I move the QR badge to any corner or side of my image?',
            answer:
              'Yes. Step 3 provides 9 preset positions plus smooth click-and-drag placement anywhere inside the photo frame.',
          },
        ],
        toolsHeading: 'Pair With These Free Tools',
        tools: [
          {
            path: '/qr-code-generator/',
            label: 'QR Code Generator',
            note: 'Create standalone or photo-badge QR codes across 11 payload types.',
          },
          {
            path: '/image-resizer/',
            label: 'Image Resizer',
            note: 'Resize posters and banners to exact social or print dimensions.',
          },
          {
            path: '/image-compressor/',
            label: 'Image Compressor',
            note: 'Optimize finished QR flyers for fast WhatsApp or web sharing.',
          },
        ],
      },
      bn: {
        title: 'যেকোনো ছবির ওপর স্ক্যানযোগ্য QR কোড ব্যাজ বসানোর সহজ গাইড',
        shortTitle: 'ফটো-ব্যাজ QR গাইড',
        description:
          'আপলোড ছাড়াই পোস্টার, মেনু বা ফটোতে URL, ফোন, WhatsApp, Wi-Fi, vCard, ম্যাপ ও পেমেন্ট QR কোড ব্যাজ হিসেবে বসান এবং ঝাপসা না করে ডাউনলোড করুন।',
        readingMinutes: 4,
        categoryLabel: 'QR ও প্রিন্ট ডিজাইন',
        intro:
          'সরাসরি রঙিন ছবির ওপর সাধারণ QR কোড বসালে ব্যাকগ্রাউন্ডের সাথে মিশে গিয়ে মোবাইলের ক্যামেরা ঠিকমতো স্ক্যান করতে পারে না। কিন্তু সাদা বা সফট-গ্লাস কার্ড ব্যাজ, সঠিক মার্জিন (quiet zone) এবং পর্যাপ্ত কনট্রাস্ট রাখলে ডিজাইন সুন্দর থাকে এবং iPhone ও Android দুই ফোনেই মুহূর্তে স্ক্যান হয়।',
        sections: [
          {
            heading: '১. শুধু QR কোড নাকি ফটো-ব্যাজ — প্রথমে ঠিক করুন',
            paragraphs: [
              'AHADEX QR Code Generator-এর প্রথম ধাপে আপনার পোস্টার, মেনু বা ব্যানার ছবিটি সিলেক্ট করুন। ছবি ছাড়াও এগিয়ে যেতে চাইলে Skip চাপলেই শুধু পরিষ্কার QR কোড তৈরি হবে।',
            ],
          },
          {
            heading: '২. সঠিক পেলোড বেছে নিন',
            paragraphs: [
              'সঠিক পেলোড দিলে স্ক্যান করার সাথে সাথেই ব্যবহারকারীর ফোনে সঠিক অ্যাপ খুলে যায়:',
            ],
            list: [
              'URL / ওয়েবসাইট — মেনু, ওয়েবসাইট বা পোর্টফোলিও লিংক।',
              'ফোন ও WhatsApp — এক ট্যাপেই কল বা চ্যাট শুরু।',
              'Wi-Fi — পাসওয়ার্ড টাইপ না করেই নেটওয়ার্কে যুক্ত হওয়ার সুবিধা।',
              'vCard কনট্যাক্ট — নাম, ফোন ও ইমেইল সরাসরি সেভ করার জন্য।',
              'SMS, Email, Map, Event, UPI ও Plain Text।',
            ],
          },
          {
            heading: '৩. ব্যাজের অবস্থান, রঙ ও কনট্রাস্ট মিলিয়ে নিন',
            paragraphs: [
              'তৃতীয় ধাপে লাইভ প্রিভিউয়ে ড্র্যাগ করে বা ৯টি প্রিসেট বাটন দিয়ে QR ব্যাজটি ছবির যেকোনো কোণায় বা পাশে বসান। প্রিন্টের জন্য Error Correction Q (25%) বা H (30%) ব্যবহার করলে সামান্য ভাঁজ বা দাগেও স্ক্যান ঠিক থাকে।',
            ],
          },
          {
            heading: '৪. শেষ ধাপ থেকে হাই-রেজোলিউশন ডাউনলোড করুন',
            paragraphs: [
              'চতুর্থ ধাপে গিয়ে PNG, JPG, WebP বা ভেক্টর SVG ফরম্যাটে ডাউনলোড করুন। ফটো-ব্যাজ পোস্টারের জন্য ১০২৪–২০৪৮ পিক্সেল PNG সবচেয়ে ভালো।',
            ],
          },
        ],
        checklistHeading: 'প্রিন্টের আগে দ্রুত চেকলিস্ট',
        checklist: [
          'কমপক্ষে একটি iPhone ও একটি Android ক্যামেরা দিয়ে স্ক্যান করে দেখুন।',
          'ছবির ওপর বসালে সবসময় Solid White বা Soft Glass কার্ড স্টাইল রাখুন।',
          'কনট্রাস্ট স্ট্যাটাস Scannable আছে কি না নিশ্চিত করুন।',
          'বড় ব্যানার বা আউটডোর পোস্টারের জন্য 1536–2048 px সিলেক্ট করুন।',
        ],
        faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
        faq: [
          {
            question: 'ছবির ওপর QR কোড বসালে কি স্ক্যান হতে সমস্যা হয়?',
            answer: 'না, কার্ড ব্যাকগ্রাউন্ড ও যথেষ্ট Quiet Zone রাখলে সহজেই স্ক্যান হয়।',
          },
          {
            question: 'আমার ছবি বা Wi-Fi পাসওয়ার্ড কি সার্ভারে যায়?',
            answer: 'না, সব প্রসেসিং ও এক্সপোর্ট ১০০% আপনার ব্রাউজারেই লোকালি হয়।',
          },
          {
            question: 'QR ব্যাজ কি ছবির যেকোনো পাশে নেওয়া যায়?',
            answer: 'হ্যাঁ, ৯টি প্রিসেট ছাড়াও লাইভ প্রিভিউয়ে ড্র্যাগ করে যেকোনো জায়গায় রাখা যায়।',
          },
        ],
        toolsHeading: 'সম্পর্কিত ফ্রি টুলস',
        tools: [
          {
            path: '/qr-code-generator/',
            label: 'QR কোড জেনারেটর',
            note: '১১ ধরনের পেলোডসহ ফটো-ব্যাজ ও সাধারণ QR তৈরি করুন।',
          },
          {
            path: '/image-resizer/',
            label: 'ইমেজ রিসাইজার',
            note: 'পোস্টার বা ব্যানারের সঠিক মাপ ঠিক করুন।',
          },
          {
            path: '/image-compressor/',
            label: 'ইমেজ কম্প্রেসার',
            note: 'চূড়ান্ত ফ্লায়ারের সাইজ কমিয়ে দ্রুত শেয়ার করুন।',
          },
        ],
      },
      ar: {
        title: 'كيفية وضع شارة رمز QR قابلة للمسح على أي صورة أو ملصق',
        shortTitle: 'دليل شارة QR على الصور',
        description:
          'أضف رموز QR واضحة للروابط والهاتف وواتساب وWi-Fi وvCard كشارة احترافية على الصور والملصقات مع معالجة محلية 100%.',
        readingMinutes: 4,
        categoryLabel: 'تصميم QR والطباعة',
        intro:
          'وضع رمز QR مباشرةً فوق صورة مزدحمة يضعف قدرة كاميرا الهاتف على قراءته. استخدام إطار شارة نظيف (خلفية بيضاء أو زجاجية ناعمة) مع منطقة هادئة واضحة وتباين قوي يحافظ على جاذبية التصميم وسرعة المسح.',
        sections: [
          {
            heading: '1. اختر وضع QR المستقل أو شارة الصورة',
            paragraphs: [
              'في الخطوة الأولى من مولد QR في AHADEX يمكنك رفع صورة الملصق أو القائمة أو تخطي الصورة لإنشاء رمز QR مستقل فقط.',
            ],
          },
          {
            heading: '2. حدّد نوع البيانات المناسب',
            paragraphs: ['اختر النوع الدقيق لفتح التطبيق الصحيح تلقائياً عند المسح:'],
            list: [
              'رابط موقع URL أو رقم هاتف أو رسالة واتساب.',
              'شبكة Wi-Fi للاتصال السريع دون كتابة كلمة المرور.',
              'بطاقة اتصال vCard أو بريد إلكتروني أو موقع على الخريطة أو فعالية أو UPI.',
            ],
          },
          {
            heading: '3. اضبط الموضع والتباين ومستوى تصحيح الخطأ',
            paragraphs: [
              'اسحب الشارة مباشرة في المعاينة الحية أو اختر من بين 9 مواضع جاهزة. للطباعة يُفضّل اختيار مستوى تصحيح الخطأ Q (25%) أو H (30%).',
            ],
          },
          {
            heading: '4. صدّر بدقة عالية من الخطوة الأخيرة',
            paragraphs: [
              'في الخطوة الرابعة نزّل الرمز بصيغة PNG أو JPG أو WebP أو SVG المتجهي للحصول على أفضل وضوح للشاشات والطباعة.',
            ],
          },
        ],
        checklistHeading: 'قائمة فحص سريعة قبل الطباعة',
        checklist: [
          'اختبر الصورة المصدّرة بهاتف iPhone وهاتف Android.',
          'احتفظ بخلفية بيضاء أو زجاجية للشارة عند وضعها فوق الصور.',
          'تأكد من ظهور حالة التباين الجيدة قبل التحميل.',
          'اختر دقة 1536–2048 بكسل للملصقات المطبوعة.',
        ],
        faqHeading: 'الأسئلة الشائعة',
        faq: [
          {
            question: 'هل تُرفع صوري أو بيانات Wi-Fi إلى أي خادم؟',
            answer: 'لا، يتم توليد الرمز ودمجه مع الصورة محلياً داخل متصفحك فقط.',
          },
          {
            question: 'هل يمكن تحريك شارة QR لأي زاوية في الصورة؟',
            answer: 'نعم، تتوفر 9 مواضع جاهزة مع إمكانية السحب والإفلات المباشر.',
          },
        ],
        toolsHeading: 'أدوات مجانية مكملة',
        tools: [
          {
            path: '/qr-code-generator/',
            label: 'مولد رمز QR',
            note: 'أنشئ رموز QR مستقلة أو كشارة على الصور بـ 11 صيغة.',
          },
          {
            path: '/image-resizer/',
            label: 'تغيير حجم الصور',
            note: 'اضبط أبعاد الملصقات والمنشورات بدقة.',
          },
          {
            path: '/image-compressor/',
            label: 'ضغط الصور',
            note: 'قلّل حجم التصميم النهائي للمشاركة السريعة.',
          },
        ],
      },
    },
  },
  {
    slug: 'guides/pick-hex-colors-wcag-contrast',
    path: '/guides/pick-hex-colors-wcag-contrast/',
    datePublished: '2026-12-21',
    dateModified: '2026-12-21',
    ogImage: 'https://ahadex.online/og/color-picker.png',
    relatedToolPaths: ['/color-picker/', '/favicon-generator/', '/remove-background/'],
    locales: {
      en: {
        title: 'How to Pick Exact HEX Colors from Photos & Pass WCAG 2.2',
        shortTitle: 'HEX Colors & WCAG Guide',
        description:
          'Use 1×–8× zoom and a live 9×9 pixel loupe to sample exact HEX, RGB, HSL & CMYK colors from any photo, generate harmonies, and check WCAG 2.2 contrast.',
        readingMinutes: 4,
        categoryLabel: 'Color & Accessibility',
        intro:
          'Matching a brand shade from a logo, screenshot, or product photo by eye almost always misses by a few RGB units. Using a zoomable photo eyedropper with a live pixel loupe lets you pinpoint the exact pixel—then immediately verify whether that color stays legible against white or dark text under WCAG 2.2 standards.',
        sections: [
          {
            heading: '1. Zoom In With the Pixel Loupe to Avoid Anti-Aliased Edges',
            paragraphs: [
              'Upload any PNG, JPG, or WebP photo in Step 1 of the AHADEX Color Picker. Use the zoom controls (1× to 8×) to magnify tight logos, buttons, or gradients, then glide over the image to watch the 9×9 crosshair pixel loupe and live HEX readout update pixel by pixel.',
              'Always click inside a flat interior region rather than a soft letter edge so anti-aliasing does not skew your brand HEX code.',
            ],
          },
          {
            heading: '2. Convert Between HEX, RGB, HSL, HSV & CMYK Instantly',
            paragraphs: [
              'Every pixel pick or slider adjustment synchronizes all five color models automatically. Use HEX and RGB for CSS, HSL when lightening or darkening shades smoothly, and approximate CMYK as a quick starting point before checking printer ICC profiles.',
            ],
          },
          {
            heading: '3. Verify WCAG 2.2 AA & AAA Contrast Ratios Before Publishing',
            paragraphs: [
              'Move to Step 2 to review five classic harmonies (complementary, analogous, triadic, split-complementary, and tetradic) plus a 9-step tint-and-shade scale (50–800). Then inspect the live WCAG 2.2 Contrast Checker:',
            ],
            list: [
              'AA Normal text (< 18pt / 24px): requires at least 4.5:1.',
              'AA Large text (≥ 18pt bold or ≥ 24px): requires at least 3.0:1.',
              'AAA Normal text: requires at least 7.0:1.',
              'AAA Large text: requires at least 4.5:1.',
            ],
          },
          {
            heading: '4. Export Clean CSS Variables, Tailwind v4 Tokens & Swatch Cards',
            paragraphs: [
              'In Step 3, copy production-ready CSS custom properties, Tailwind v4 @theme tokens, or JSON bundles—or download high-resolution PNG and SVG palette cards for client presentations.',
            ],
          },
        ],
        checklistHeading: 'Brand Color Quality Checklist',
        checklist: [
          'Sample flat interior pixels at 3×–8× zoom instead of fuzzy borders.',
          'Check that body copy passes WCAG 2.2 AA (4.5:1 or higher).',
          'Test light-mode and dark-mode background swaps with the Swap FG/BG button.',
          'Export Tailwind v4 @theme or CSS variables to keep design and code synced.',
        ],
        faqHeading: 'Frequently Asked Questions',
        faq: [
          {
            question: 'Does the Color Picker zoom work on mobile phones too?',
            answer:
              'Yes. Use the + / − zoom buttons or slider, scroll inside the photo viewport to pan, and tap any pixel to pick its exact HEX code.',
          },
          {
            question: 'Are uploaded photos sent to a server when sampling colors?',
            answer:
              'No. Image decoding, zoom rendering, dominant color extraction, and palette card exports all happen privately in your browser.',
          },
          {
            question: 'Why does my logo color look slightly different across parts of a photo?',
            answer:
              'JPEG compression and lighting gradients shift neighboring pixels. Zooming in with the 9×9 pixel loupe makes it easy to pick the cleanest representative shade.',
          },
        ],
        toolsHeading: 'Pair With These Free Tools',
        tools: [
          {
            path: '/color-picker/',
            label: 'Hex Color Picker',
            note: 'Zoomable photo eyedropper, 9×9 loupe, WCAG 2.2 checker, and CSS/PNG export.',
          },
          {
            path: '/favicon-generator/',
            label: 'Favicon Generator',
            note: 'Turn your brand mark and colors into crisp browser icons.',
          },
          {
            path: '/remove-background/',
            label: 'Background Remover',
            note: 'Isolate products cleanly before building color palettes around them.',
          },
        ],
      },
      bn: {
        title: 'ছবি থেকে জুম করে সঠিক HEX রঙ নেওয়া ও WCAG 2.2 কনট্রাস্ট চেক গাইড',
        shortTitle: 'HEX রঙ ও WCAG গাইড',
        description:
          '১×–৮× জুম ও লাইভ ৯×৯ পিক্সেল লুপ ব্যবহার করে যেকোনো ছবি থেকে হুবহু HEX, RGB ও HSL রঙ বের করুন এবং WCAG 2.2 কনট্রাস্ট যাচাই করুন।',
        readingMinutes: 4,
        categoryLabel: 'রঙ ও অ্যাক্সেসিবিলিটি',
        intro:
          'লোগো বা স্ক্রিনশট দেখে আন্দাজে রঙের কোড মেলাতে গেলে প্রায়ই আসল রঙ থেকে আলাদা হয়ে যায়। জুম ও পিক্সেল লুপসহ ফটো আইড্রপার দিয়ে সঠিক পিক্সেলে ক্লিক করলে হুবহু HEX পাওয়া যায়—এবং সাথে সাথেই WCAG 2.2 কনট্রাস্ট রেশিও যাচাই করা যায়।',
        sections: [
          {
            heading: '১. ১×–৮× জুম ও পিক্সেল লুপ দিয়ে সঠিক পিক্সেল ধরুন',
            paragraphs: [
              'Color Picker-এর প্রথম ধাপে PNG, JPG বা WebP ছবি আপলোড করে জুম স্লাইডার বা + / − বাটনে বড় করুন। ছবির ওপর মাউস নিলে বা ট্যাপ করলে ৯×৯ পিক্সেল লুপ ও হুবহু HEX মান দেখাবে।',
            ],
          },
          {
            heading: '২. HEX, RGB, HSL, HSV ও CMYK সাথে সাথে কনভার্ট করুন',
            paragraphs: [
              'যেকোনো রঙ বাছাই করলেই ৫টি কালার মডেল একসাথে আপডেট হয়। ওয়েবসাইটের জন্য HEX/RGB/HSL ও প্রিন্টের আনুমানিক ধারণার জন্য CMYK ব্যবহার করুন।',
            ],
          },
          {
            heading: '৩. WCAG 2.2 AA ও AAA কনট্রাস্ট পরীক্ষা করুন',
            paragraphs: [
              'দ্বিতীয় ধাপে ৫ ধরনের কালার হারমনি ও ৯-ধাপের শেড স্কেল দেখার পাশাপাশি কনট্রাস্ট চেক করুন:',
            ],
            list: [
              'AA সাধারণ টেক্সট: কমপক্ষে ৪.৫:১',
              'AA বড় টেক্সট: কমপক্ষে ৩.০:১',
              'AAA সাধারণ টেক্সট: কমপক্ষে ৭.০:১',
              'AAA বড় টেক্সট: কমপক্ষে ৪.৫:১',
            ],
          },
          {
            heading: '৪. CSS, Tailwind v4 ও সোয়াচ কার্ড এক্সপোর্ট করুন',
            paragraphs: [
              'তৃতীয় ধাপে গিয়ে CSS ভেরিয়েবল, Tailwind v4 @theme, JSON, ভেক্টর SVG ও PNG প্যালেট কার্ড কপি বা ডাউনলোড করুন।',
            ],
          },
        ],
        checklistHeading: 'দ্রুত কালার চেকলিস্ট',
        checklist: [
          'ঝাপসা বর্ডার বাদ দিয়ে ৩×–৮× জুমে ভেতরের পরিষ্কার পিক্সেল বেছে নিন।',
          'সাধারণ টেক্সটের জন্য কমপক্ষে ৪.৫:১ কনট্রাস্ট নিশ্চিত করুন।',
          'Swap বাটন দিয়ে ডার্ক ও লাইট ব্যাকগ্রাউন্ড দুটোই পরীক্ষা করুন।',
        ],
        faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
        faq: [
          {
            question: 'মোবাইলেও কি ছবির ওপর জুম করে রঙ নেওয়া যাবে?',
            answer:
              'হ্যাঁ, + / − বা স্লাইডার দিয়ে জুম করে স্ক্রল/প্যান করা যাবে এবং ট্যাপ করলেই পিক্সেল রঙ সিলেক্ট হবে।',
          },
          {
            question: 'ছবি কি কোনো সার্ভারে আপলোড হয়?',
            answer: 'না, পুরো প্রসেসিং আপনার ব্রাউজারের ভেতরেই সম্পূর্ণ ব্যক্তিগতভাবে হয়।',
          },
        ],
        toolsHeading: 'সম্পর্কিত ফ্রি টুলস',
        tools: [
          {
            path: '/color-picker/',
            label: 'হেক্স কালার পিকার',
            note: 'জুম, পিক্সেল লুপ, WCAG 2.2 চেকার ও CSS/PNG এক্সপোর্ট।',
          },
          {
            path: '/favicon-generator/',
            label: 'ফেভিকন জেনারেটর',
            note: 'আপনার ব্র্যান্ড রঙ দিয়ে ব্রাউজার আইকন বানান।',
          },
          {
            path: '/remove-background/',
            label: 'ব্যাকগ্রাউন্ড রিমুভার',
            note: 'ছবির ব্যাকগ্রাউন্ড মুছে পরিষ্কার প্যালেট বানান।',
          },
        ],
      },
      ar: {
        title: 'كيفية التقاط ألوان HEX بدقة من الصور واجتياز معيار WCAG 2.2',
        shortTitle: 'دليل ألوان HEX وWCAG',
        description:
          'استخدم التكبير من 1× إلى 8× ومكبّر البكسل 9×9 لالتقاط أكواد HEX وRGB وHSL من الصور وفحص تباين WCAG 2.2 محلياً.',
        readingMinutes: 4,
        categoryLabel: 'الألوان وإمكانية الوصول',
        intro:
          'تقدير ألوان الشعار أو الصور بالعين المجردة يخطئ عادةً بعدة درجات. باستخدام قطارة الصور القابلة للتكبير ومكبّر البكسل يمكنك التقاط البكسل الصحيح تماماً والتحقق من وضوح النصوص وفق معيار WCAG 2.2.',
        sections: [
          {
            heading: '1. كبّر الصورة وميّز البكسل الدقيق',
            paragraphs: [
              'ارفع صورة PNG أو JPG أو WebP ثم كبّرها حتى 8× واستخدم مكبّر البكسل 9×9 لتفادي الحواف المموهة واختيار اللون الصافي.',
            ],
          },
          {
            heading: '2. تحويل فوري بين HEX وRGB وHSL وHSV وCMYK',
            paragraphs: [
              'تتحدث جميع الصيغ تلقائياً عند كل نقرة أو تعديل، مما يسهّل النسخ المباشر إلى CSS أو التصميم.',
            ],
          },
          {
            heading: '3. فحص نسب تباين WCAG 2.2 AA وAAA',
            paragraphs: ['تحقق من قابلية القراءة قبل النشر:'],
            list: [
              'AA للنص العادي: 4.5:1 على الأقل.',
              'AA للنص الكبير: 3.0:1 على الأقل.',
              'AAA للنص العادي: 7.0:1 على الأقل.',
            ],
          },
          {
            heading: '4. تصدير متغيرات CSS وTailwind v4 وبطاقات SVG/PNG',
            paragraphs: [
              'من الخطوة الثالثة انسخ الكود الجاهز أو نزّل بطاقة الألوان بصيغة PNG أو SVG عالية الدقة.',
            ],
          },
        ],
        checklistHeading: 'قائمة فحص الألوان',
        checklist: [
          'التقط البكسل من منطقة مسطحة عند تكبير 3×–8×.',
          'تأكد من اجتياز النص العادي لنسبة 4.5:1.',
          'اختبر التبديل بين الخلفية الفاتحة والداكنة.',
        ],
        faqHeading: 'الأسئلة الشائعة',
        faq: [
          {
            question: 'هل يعمل التكبير على الهاتف المحمول؟',
            answer: 'نعم، استخدم أزرار + / − أو شريط التكبير وحرّك الصورة ثم المس البكسل المطلوب.',
          },
          {
            question: 'هل تُرفع الصور إلى الخادم؟',
            answer: 'لا، تتم جميع العمليات محلياً بالكامل داخل متصفحك.',
          },
        ],
        toolsHeading: 'أدوات مجانية مكملة',
        tools: [
          {
            path: '/color-picker/',
            label: 'منتقي ألوان HEX',
            note: 'قطارة صور قابلة للتكبير ومكبّر بكسل وفاحص WCAG 2.2.',
          },
          {
            path: '/favicon-generator/',
            label: 'مولد الأيقونات Favicon',
            note: 'حوّل ألوان علامتك وشعارك إلى أيقونات جاهزة.',
          },
          {
            path: '/remove-background/',
            label: 'إزالة الخلفية',
            note: 'اعزل المنتج بوضوح قبل بناء لوحة الألوان.',
          },
        ],
      },
    },
  },
] as const;

export function getGuideBySlug(slug: GuideSlug): GuideEntry {
  const match = GUIDE_ENTRIES.find((entry) => entry.slug === slug);
  if (!match) {
    throw new Error(`Unknown guide slug: ${slug}`);
  }
  return match;
}
