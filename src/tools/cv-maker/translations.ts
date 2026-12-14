/**
 * Localized dictionaries (en, bn, ar) strictly scoped to the CV Maker tool.
 * Covers Hero, Wizard, 20 Template labels, CV Document sheet headings,
 * 4-Stage Tool workspace UI, Step-by-Step Editor, Editorial Content, FAQ, and Schema.
 */

import type { AppLocale } from '../../i18n/config';
import {
  DIRECT_ANSWER,
  FAQ,
  HERO,
  HOW_IT_WORKS,
  INTERNAL_LINKS,
  LIMITATIONS,
  PRIVACY,
  REFERENCES,
  SECTIONS,
  SUPPORTED_FORMATS,
  USE_CASES,
} from './content';
import { CV_TEMPLATES } from './data/templates';
import { manifest } from './manifest';

export interface CvSheetLabels {
  readonly contact: string;
  readonly skills: string;
  readonly hobbies: string;
  readonly languages: string;
  readonly certifications: string;
  readonly summary: string;
  readonly workExperience: string;
  readonly workLabel: string;
  readonly education: string;
  readonly workAndEducation: string;
  readonly educationAndTraining: string;
  readonly coreSkills: string;
  readonly hobbiesAndInterests: string;
  readonly certificationsAndLicenses: string;
  readonly skillsAndQualifications: string;
  readonly languagesAndCertifications: string;
  readonly yourFullNameFallback: string;
  readonly roleTitleFallback: string;
  readonly degreeFallback: string;
  readonly portraitAltSuffix: string;
  readonly demoBullet1: string;
  readonly demoBullet2: string;
  readonly verifiedCredentialLabel: string;
}

export interface TemplateLocaleMeta {
  readonly name: string;
  readonly badge: string;
  readonly tagline: string;
}

export interface CvMakerTranslations {
  readonly hero: {
    readonly h1: string;
    readonly tagline: string;
    readonly subtitle: string;
    readonly directAnswer: string;
    readonly trustSignals: readonly string[];
  };
  readonly wizard: {
    readonly sectionTitle: string;
    readonly workspaceLabel: string;
  };
  readonly templates: Record<string, TemplateLocaleMeta>;
  readonly cvSheet: CvSheetLabels;
  readonly tool: {
    readonly galleryTitle: string;
    readonly gallerySubtitle: string;
    readonly previewCardCta: string;
    readonly backToGallery: string;
    readonly useThisTemplate: string;
    readonly setupTitle: string;
    readonly setupSubtitle: string;
    readonly professionLabel: string;
    readonly cvLanguageLabel: string;
    readonly cvLanguageHint: string;
    readonly cvLanguageOptions: Record<AppLocale, string>;
    readonly startEditingButton: string;
    readonly changeTemplateOrRole: string;
    readonly editorProfessionPrefix: string;
    readonly editorTemplatePrefix: string;
    readonly editorCvLanguagePrefix: string;
    readonly resetDraft: string;
    readonly confirmReset: string;
    readonly cancel: string;
    readonly livePreviewTitle: string;
    readonly realTimeSyncLabel: string;
    readonly expandPreview: string;
    readonly compactPreview: string;
    readonly backToEditor: string;
    readonly exportStageTitle: string;
    readonly exportStageSubtitle: string;
    readonly pageSetupLabel: string;
    readonly filenameLabel: string;
    readonly downloadPdf: string;
    readonly printSearchablePdf: string;
    readonly vectorPdfNote: string;
    readonly rasterPdfNotice: string;
    readonly generatingPdf: string;
    readonly downloadedPrefix: string;
    readonly pageSingular: string;
    readonly pagePlural: string;
    readonly saveNoticeDefault: string;
    readonly saveNoticeRestored: string;
    readonly saveNoticeSaved: string;
    readonly saveNoticeReset: string;
    readonly invalidPhotoFallback: string;
    readonly checkDetailsFallback: string;
    readonly pdfFailedFallback: string;
    readonly pageSizes: {
      readonly A4: { readonly label: string; readonly dimensions: string };
      readonly Letter: { readonly label: string; readonly dimensions: string };
      readonly Legal: { readonly label: string; readonly dimensions: string };
    };
    readonly startNewCv: string;
    readonly recentSectionTitle: string;
    readonly recentSectionSubtitle: string;
    readonly recentClearAll: string;
    readonly recentResumeBtn: string;
    readonly recentResumeAriaTemplate: string;
    readonly recentDeleteBtn: string;
    readonly recentDeleteAriaTemplate: string;
    readonly recentUntitledFallback: string;
    readonly recentStageLabels: {
      readonly setup: string;
      readonly editor: string;
      readonly export: string;
    };
    readonly recentTimeJustNow: string;
    readonly recentTimeMinutesAgo: string;
    readonly recentTimeHoursAgo: string;
    readonly recentTimeDaysAgo: string;
  };
  readonly editor: {
    readonly tablistAria: string;
    readonly sections: {
      readonly personal: { readonly label: string; readonly shortLabel: string };
      readonly summary: { readonly label: string; readonly shortLabel: string };
      readonly experience: { readonly label: string; readonly shortLabel: string };
      readonly education: { readonly label: string; readonly shortLabel: string };
      readonly skills: { readonly label: string; readonly shortLabel: string };
      readonly hobbies: { readonly label: string; readonly shortLabel: string };
    };
    readonly personalTitle: string;
    readonly personalSubtitle: string;
    readonly fullNameLabel: string;
    readonly fullNamePlaceholder: string;
    readonly headlineLabel: string;
    readonly headlinePlaceholder: string;
    readonly emailLabel: string;
    readonly phoneLabel: string;
    readonly locationLabel: string;
    readonly websiteLabel: string;
    readonly photoTitle: string;
    readonly photoHelp: string;
    readonly noPhoto: string;
    readonly uploadPhoto: string;
    readonly removePhoto: string;
    readonly useDemoAvatar: string;
    readonly summaryTitle: string;
    readonly summarySubtitleTemplate: string;
    readonly restoreStarterTemplate: string;
    readonly summaryFieldLabel: string;
    readonly summaryPlaceholder: string;
    readonly quickIdeasLabel: string;
    readonly experienceTitle: string;
    readonly experienceSubtitle: string;
    readonly addExperienceBtn: string;
    readonly emptyExperience: string;
    readonly positionPrefix: string;
    readonly deleteRole: string;
    readonly jobTitleLabel: string;
    readonly companyLabel: string;
    readonly locationFieldLabel: string;
    readonly startDateLabel: string;
    readonly startDatePlaceholder: string;
    readonly endDateLabel: string;
    readonly endDatePlaceholder: string;
    readonly keyDutiesLabel: string;
    readonly addBulletBtn: string;
    readonly bulletAriaTemplate: string;
    readonly bulletPlaceholder: string;
    readonly removeBulletAriaTemplate: string;
    readonly removeBtn: string;
    readonly educationTitle: string;
    readonly educationSubtitle: string;
    readonly addEducationBtn: string;
    readonly emptyEducation: string;
    readonly qualificationPrefix: string;
    readonly deleteSchool: string;
    readonly degreeLabel: string;
    readonly schoolLabel: string;
    readonly graduationYearLabel: string;
    readonly graduationYearPlaceholder: string;
    readonly eduDetailsLabel: string;
    readonly skillsTitle: string;
    readonly skillsSubtitle: string;
    readonly coreSkillsLabel: string;
    readonly newSkillPlaceholder: string;
    readonly addSkillBtn: string;
    readonly removeSkillAriaTemplate: string;
    readonly languagesLabel: string;
    readonly newLanguagePlaceholder: string;
    readonly addBtn: string;
    readonly removeLanguageAriaTemplate: string;
    readonly certificationsLabel: string;
    readonly newCertPlaceholder: string;
    readonly removeCertAriaTemplate: string;
    readonly hobbiesTitle: string;
    readonly hobbiesSubtitle: string;
    readonly hobbyFieldLabel: string;
    readonly newHobbyPlaceholder: string;
    readonly addHobbyBtn: string;
    readonly removeHobbyAriaTemplate: string;
    readonly suggestedForTemplate: string;
    readonly previousStepBtn: string;
    readonly stepProgressTemplate: string;
    readonly nextStepTemplate: string;
    readonly allStepsReady: string;
    readonly exportCardTitle: string;
    readonly exportCardSubtitle: string;
    readonly exportCvBtn: string;
  };
  readonly content: {
    readonly sections: ReadonlyArray<{
      readonly heading: string;
      readonly paragraphs: readonly string[];
      readonly list?: readonly string[];
    }>;
    readonly howItWorksHeading: string;
    readonly howItWorks: ReadonlyArray<{
      readonly step: number;
      readonly title: string;
      readonly body: string;
    }>;
    readonly useCasesHeading: string;
    readonly useCases: ReadonlyArray<{ readonly title: string; readonly body: string }>;
    readonly supportedFormatsHeading: string;
    readonly supportedFormatsHeaders: {
      readonly component: string;
      readonly specification: string;
      readonly behavior: string;
    };
    readonly supportedFormats: ReadonlyArray<{
      readonly name: string;
      readonly spec: string;
      readonly behavior: string;
    }>;
    readonly privacy: { readonly heading: string; readonly paragraphs: readonly string[] };
    readonly limitations: { readonly heading: string; readonly list: readonly string[] };
    readonly faqHeading: string;
    readonly faq: ReadonlyArray<{ readonly question: string; readonly answer: string }>;
    readonly referencesHeading: string;
    readonly references: ReadonlyArray<{
      readonly label: string;
      readonly url: string;
      readonly note: string;
    }>;
    readonly relatedWorkflowsHeading: string;
    readonly internalLinks: ReadonlyArray<{ readonly label: string; readonly path: string }>;
  };
  readonly schema: {
    readonly name: string;
    readonly description: string;
    readonly browserRequirements: string;
    readonly featureList: readonly string[];
    readonly breadcrumbHome: string;
    readonly breadcrumbTool: string;
  };
}

const EN_TEMPLATE_META: Record<string, TemplateLocaleMeta> = Object.fromEntries(
  CV_TEMPLATES.map((t) => [t.id, { name: t.name, badge: t.badge, tagline: t.tagline }]),
);

const BN_TEMPLATE_META: Record<string, TemplateLocaleMeta> = {
  'obsidian-rail': {
    name: 'অবসিডিয়ান রেল (Obsidian Rail)',
    badge: 'বাম সাইডবার',
    tagline: 'গাঢ় চারকোল সাইডবার, উজ্জ্বল সাদা ক্যানভাস ও অ্যাম্বার হাইলাইট।',
  },
  'fjord-slate': {
    name: 'ফিয়র্ড স্লেট (Fjord Slate)',
    badge: 'নর্ডিক সাইডবার',
    tagline: 'গভীর টিল সাইডবার ও পরিচ্ছন্ন স্ক্যান্ডিনেভিয়ান স্পেসিং।',
  },
  'alabaster-margin': {
    name: 'অ্যালাবাস্টার মার্জিন',
    badge: 'ডান সাইডবার',
    tagline: 'ডান পাশে তথ্য কলাম রেখে কর্মঅভিজ্ঞতাকে সামনে রাখা লেআউট।',
  },
  'sage-atelier': {
    name: 'সেজ অ্যাটেলিয়ার',
    badge: 'বোটানিক্যাল',
    tagline: 'স্বাস্থ্যসেবা ও গবেষণা পদের জন্য প্রশান্ত সবুজ সাইডবার ডিজাইন।',
  },
  'zurich-timeline': {
    name: 'জুরিখ টাইমলাইন (Zurich Timeline)',
    badge: 'টাইমলাইন',
    tagline: 'জ্যামিতিক নোডসহ উল্লম্ব ক্যারিয়ার টাইমলাইন বিন্যাস।',
  },
  'meridian-pulse': {
    name: 'মেরিডিয়ান পালস',
    badge: 'মাইলফলক',
    tagline: 'প্রজেক্ট ম্যানেজার ও অপারেশনস লিডদের জন্য মাইলফলক-ভিত্তিক ডিজাইন।',
  },
  'cobalt-banner': {
    name: 'কোবাল্ট ব্যানার',
    badge: 'হিরো হেডার',
    tagline: 'পূর্ণ-প্রস্থ নীল হেডার ব্যানারের নিচে সুসজ্জিত ক্যারিয়ার তথ্য।',
  },
  'emerald-summit': {
    name: 'এমেরাল্ড সামিট',
    badge: 'এক্সিকিউটিভ',
    tagline: 'অর্থ ও ব্যবস্থাপনা দলের জন্য গাঢ় পান্না সবুজ এক্সিকিউটিভ ব্যানার।',
  },
  'nordic-swiss': {
    name: 'নর্ডিক সুইস',
    badge: 'সুইস গ্রিড',
    tagline: 'নিখুঁত হেয়ারলাইন বিভাজকসহ অ্যাসিমেট্রিক সুইস টাইপোগ্রাফিক গ্রিড।',
  },
  'bauhaus-ink': {
    name: 'বাউহাউস ইংক',
    badge: 'মডার্নিষ্ট',
    tagline: 'আধুনিক সুইস প্রিন্ট শৈলীতে হাই-কনট্রাস্ট তারিখ ও কর্মইতিহাস।',
  },
  'bento-slate': {
    name: 'বেন্টো স্লেট',
    badge: 'মডিউলার',
    tagline: 'অভিজ্ঞতা, শিক্ষা ও দক্ষতা আলাদা কার্ডে সাজানো মডিউলার শিট।',
  },
  'bento-sand': {
    name: 'বেন্টো স্যান্ড',
    badge: 'ওয়ার্ম বেন্টো',
    tagline: 'উষ্ণ ক্রিম ফ্রেমে দ্রুত পড়া যায় এমন আধুনিক বেন্টো প্যানেল।',
  },
  'kyoto-serif': {
    name: 'কিয়োটো সেরিফ',
    badge: 'এডিটোরিয়াল',
    tagline: 'শান্ত চারকোল সেরিফ শিরোনামসহ মার্জিত এডিটোরিয়াল CV।',
  },
  'oxford-scholar': {
    name: 'অক্সফোর্ড স্কলার',
    badge: 'একাডেমিক',
    tagline: 'উচ্চশিক্ষা ও গবেষণার জন্য সুশৃঙ্খল একাডেমিক CV বিন্যাস।',
  },
  'monogram-noir': {
    name: 'মনোগ্রাম নয়ার',
    badge: 'মনোগ্রাম',
    tagline: 'শীর্ষ বামে আদ্যক্ষর ক্রেস্টসহ পরিচ্ছন্ন ফরম্যাল ব্ল্যাক-টাই কাঠামো।',
  },
  'saffron-ribbon': {
    name: 'স্যাফরন রিবন',
    badge: 'এজ রিবন',
    tagline: 'বাম প্রান্তের উজ্জ্বল রিবন ও ইনিশিয়াল ব্যাজযুক্ত আকর্ষণীয় শিট।',
  },
  'vanguard-mono': {
    name: 'ভ্যানগার্ড মনো',
    badge: 'ডেভ ও টেক',
    tagline: 'ইঞ্জিনিয়ারিং ও কারিগরি পেশাজীবীদের জন্য কম্প্যাক্ট টেকনিক্যাল ডিজাইন।',
  },
  'kernel-grid': {
    name: 'কার্নেল স্পেক',
    badge: 'টেক স্পেক',
    tagline: 'ক্লাউড, ডেটা ও ফিল্ড টেকনিশিয়ানদের জন্য তথ্যসমৃদ্ধ একপাতার শিট।',
  },
  'manhattan-ats': {
    name: 'ম্যানহাটন ATS (Manhattan ATS)',
    badge: 'ATS স্ট্যান্ডার্ড',
    tagline: 'রিক্রুটার ও ATS সফটওয়্যার বান্ধব এক-কলাম মানসম্মত লেআউট।',
  },
  'diplomat-clean': {
    name: 'ডিপ্লোম্যাট ক্লিন',
    badge: 'ক্লিন ATS',
    tagline: 'স্পষ্ট টিল ডিভাইডার ও পরিচ্ছন্ন ATS পঠনযোগ্যতা সমৃদ্ধ হেডার।',
  },
};

const AR_TEMPLATE_META: Record<string, TemplateLocaleMeta> = {
  'obsidian-rail': {
    name: 'أوبسيديان ريل (Obsidian Rail)',
    badge: 'شريط جانبي',
    tagline: 'شريط داكن أنيق مع مساحة بيضاء واضحة ولمسات كهرمانية.',
  },
  'fjord-slate': {
    name: 'فيورد سلايت (Fjord Slate)',
    badge: 'شريط نورديك',
    tagline: 'شريط أزرق مخضر عميق بتباعد اسكندنافي مريح للعين.',
  },
  'alabaster-margin': {
    name: 'ألاباستر مارجن',
    badge: 'هامش جانبي',
    tagline: 'عمود جانبي دافئ للمؤهلات يبقي الخبرة المهنية في الصدارة.',
  },
  'sage-atelier': {
    name: 'سيج أتيليه',
    badge: 'نباتي هادئ',
    tagline: 'تصميم جانبي أخضر هادئ مخصص للرعاية الصحية والأبحاث.',
  },
  'zurich-timeline': {
    name: 'زيورخ تايم لاين (Zurich Timeline)',
    badge: 'خط زمني',
    tagline: 'محور زمني عمودي يبرز التدرج المهني بوضوح هندسي.',
  },
  'meridian-pulse': {
    name: 'ميريديان بالس',
    badge: 'محطات مهنية',
    tagline: 'مسار إنجازات قرمزي مصمم لمديري المشاريع والعمليات.',
  },
  'cobalt-banner': {
    name: 'كوبالت بانر',
    badge: 'ترويسة بارزة',
    tagline: 'شريط عنوان أزرق عريض فوق محتوى متوازن للمهارات والخبرة.',
  },
  'emerald-summit': {
    name: 'إيميرالد ساميت',
    badge: 'تنفيذي',
    tagline: 'ترويسة زمردية رصينة مصممة لفرق المالية والإدارة العليا.',
  },
  'nordic-swiss': {
    name: 'نورديك سويس',
    badge: 'شبكة سويسرية',
    tagline: 'شبكة طباعية سويسرية دقيقة بفواصل رفيعة وأنيقة.',
  },
  'bauhaus-ink': {
    name: 'باوهاوس إنك',
    badge: 'حداثي',
    tagline: 'تباين حاد للخطوط والتواريخ مستوحى من الطباعة السويسرية الحديثة.',
  },
  'bento-slate': {
    name: 'بينتو سلايت',
    badge: 'بطاقات مرنة',
    tagline: 'بطاقات مستقلة تفصل الخبرات والتعليم والمهارات بوضوح تام.',
  },
  'bento-sand': {
    name: 'بينتو ساند',
    badge: 'بينتو دافئ',
    tagline: 'ألواح رملية دافئة لسهولة القراءة السريعة في السير الحديثة.',
  },
  'kyoto-serif': {
    name: 'كيوتو سيريف',
    badge: 'تحريري',
    tagline: 'ترويسة تحريرية كلاسيكية بخط رصين ومظهر هادئ متزن.',
  },
  'oxford-scholar': {
    name: 'أكسفورد سكولار',
    badge: 'أكاديمي',
    tagline: 'تنسيق أكاديمي منظم للدرجات العلمية والشهادات والبحوث.',
  },
  'monogram-noir': {
    name: 'مونوجرام نوار',
    badge: 'شعار الأحرف',
    tagline: 'ختم أحرف مميز في الزاوية مع بنية رسمية كلاسيكية عالية الأناقة.',
  },
  'saffron-ribbon': {
    name: 'سافرون ريبون',
    badge: 'شريط جانبي',
    tagline: 'شريط لوني جانبي مع شارة الأحرف الأولى لإبراز الهوية المهنية.',
  },
  'vanguard-mono': {
    name: 'فانجارد مونو',
    badge: 'تقني ومطورون',
    tagline: 'تنسيق هندسي مضغوط يركز على المهارات التقنية والنتائج.',
  },
  'kernel-grid': {
    name: 'كيرنل سبيك',
    badge: 'مواصفات تقنية',
    tagline: 'صفحة مكثفة ومنظمة لمتخصصي الحوسبة والبيانات والصيانة.',
  },
  'manhattan-ats': {
    name: 'مانهاتن ATS (Manhattan ATS)',
    badge: 'متوافق مع ATS',
    tagline: 'تنسيق عمود واحد قياسي لقراءة مثالية في أنظمة التوظيف الآلية.',
  },
  'diplomat-clean': {
    name: 'ديبلومات كلين',
    badge: 'ATS نظيف',
    tagline: 'رأس صفحة متكامل بفواصل أنيقة ووضوح تام لأنظمة الفرز.',
  },
};

export const CV_MAKER_TRANSLATIONS: Record<AppLocale, CvMakerTranslations> = {
  en: {
    hero: { ...HERO, directAnswer: DIRECT_ANSWER },
    wizard: {
      sectionTitle: 'Interactive CV Studio',
      workspaceLabel: 'CV Maker interactive workspace',
    },
    templates: EN_TEMPLATE_META,
    cvSheet: {
      contact: 'Contact',
      skills: 'Skills',
      hobbies: 'Hobbies',
      languages: 'Languages',
      certifications: 'Certifications',
      summary: 'Professional Summary',
      workExperience: 'Work Experience',
      workLabel: 'Work',
      education: 'Education',
      workAndEducation: 'Work & Education',
      educationAndTraining: 'Education & Training',
      coreSkills: 'Core Skills',
      hobbiesAndInterests: 'Hobbies & Interests',
      certificationsAndLicenses: 'Certifications & Licenses',
      skillsAndQualifications: 'Skills & Qualifications',
      languagesAndCertifications: 'Languages & Certifications',
      yourFullNameFallback: 'Your Full Name',
      roleTitleFallback: 'Role Title',
      degreeFallback: 'Degree or Certificate',
      portraitAltSuffix: 'portrait',
      demoBullet1: '100% NEC & BS 7671 inspection pass rate.',
      demoBullet2: 'Delivered diagnostics & scheduled upgrades on time.',
      verifiedCredentialLabel: 'Verified Trade Qualification',
    },
    tool: {
      galleryTitle: '1. Choose From 20 Ready-Made CV Templates',
      gallerySubtitle:
        'Every design renders a complete demo CV with portrait photo, contact details, summary, experience, education, skills, and hobbies. Tap any design to preview.',
      previewCardCta: 'Preview →',
      backToGallery: '← Back to 20 Templates',
      useThisTemplate: 'Use This Template',
      setupTitle: '2. Choose Profession & CV Output Language',
      setupSubtitle:
        'Select your profession and the language for your CV sheet. Changing CV language updates your CV format without changing the website language.',
      professionLabel: 'Profession',
      cvLanguageLabel: 'CV Output Language',
      cvLanguageHint:
        'Applies only to your CV template and exported PDF (English / বাংলা / العربية).',
      cvLanguageOptions: {
        en: 'English',
        bn: 'বাংলা (Bengali)',
        ar: 'العربية (Arabic RTL)',
      },
      startEditingButton: 'Next: Start Editing CV →',
      changeTemplateOrRole: '← Change Template / Role',
      editorProfessionPrefix: 'Profession: ',
      editorTemplatePrefix: 'Template: ',
      editorCvLanguagePrefix: 'CV Language: ',
      resetDraft: 'Reset Draft',
      confirmReset: 'Confirm Reset',
      cancel: 'Cancel',
      livePreviewTitle: 'Live CV Preview',
      realTimeSyncLabel: 'Real-time sync',
      expandPreview: 'Expand Full Sheet',
      compactPreview: 'Compact Preview Height',
      backToEditor: '← Back to Editor',
      exportStageTitle: '4. Final CV Preview & Page Setup',
      exportStageSubtitle:
        'Review your completed CV below, choose your paper size (A4, Letter, Legal), and download your PDF.',
      pageSetupLabel: 'Page Setup (Paper Size)',
      filenameLabel: 'PDF Filename (Optional)',
      downloadPdf: 'Download PDF',
      printSearchablePdf: 'Print / Save Searchable PDF',
      vectorPdfNote:
        'English 1-click PDF downloads use selectable vector text for ATS parsing. You can also use browser Print → Save as PDF at any time.',
      rasterPdfNotice:
        'Note for Bengali & Arabic 1-click PDFs: To keep complex script ligatures and RTL shaping accurate locally without server uploads, Download PDF exports high-DPI image pages (text is not selectable or searchable). Need selectable/ATS vector text? Click "Print / Save Searchable PDF" below and select "Save as PDF".',
      generatingPdf: 'Generating PDF...',
      downloadedPrefix: 'Downloaded: ',
      pageSingular: 'page',
      pagePlural: 'pages',
      saveNoticeDefault: 'Auto-saves locally in browser',
      saveNoticeRestored: 'Restored saved draft',
      saveNoticeSaved: 'Saved locally',
      saveNoticeReset: 'Draft reset to role sample',
      invalidPhotoFallback: 'Invalid photo file.',
      checkDetailsFallback: 'Please check your CV details before exporting.',
      pdfFailedFallback: 'PDF generation failed unexpectedly.',
      pageSizes: {
        A4: { label: 'A4', dimensions: '210 × 297 mm' },
        Letter: { label: 'Letter', dimensions: '8.5 × 11 in' },
        Legal: { label: 'Legal', dimensions: '8.5 × 14 in' },
      },
      startNewCv: '← New CV (20 Templates)',
      recentSectionTitle: 'Recent Use — Previous Saved CVs',
      recentSectionSubtitle:
        'CV Builder opens fresh every time. Resume any previous draft below in one click, or pick a new template below to start fresh.',
      recentClearAll: 'Clear All',
      recentResumeBtn: 'Resume →',
      recentResumeAriaTemplate: 'Resume saved CV for {name}',
      recentDeleteBtn: 'Remove',
      recentDeleteAriaTemplate: 'Remove saved CV for {name}',
      recentUntitledFallback: 'Untitled CV',
      recentStageLabels: {
        setup: 'Setup Stage',
        editor: 'Step: {step}',
        export: 'Ready to Export',
      },
      recentTimeJustNow: 'Just now',
      recentTimeMinutesAgo: '{n}m ago',
      recentTimeHoursAgo: '{n}h ago',
      recentTimeDaysAgo: '{n}d ago',
    },
    editor: {
      tablistAria: 'CV editor sections',
      sections: {
        personal: { label: '1. Name & Photo', shortLabel: 'Name & Photo' },
        summary: { label: '2. Summary', shortLabel: 'Summary' },
        experience: { label: '3. Experience', shortLabel: 'Experience' },
        education: { label: '4. Education', shortLabel: 'Education' },
        skills: { label: '5. Skills', shortLabel: 'Skills' },
        hobbies: { label: '6. Hobby', shortLabel: 'Hobby' },
      },
      personalTitle: 'Step 1: Name, Contact & Portrait Photo',
      personalSubtitle:
        'Update your name, job title, contact details, or portrait photo and watch the CV preview above change instantly.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Alex Morgan',
      headlineLabel: 'Professional Headline',
      headlinePlaceholder: 'Licensed Electrician',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone Number',
      locationLabel: 'City & Country',
      websiteLabel: 'LinkedIn or Portfolio URL',
      photoTitle: 'Portrait Photo (Optional)',
      photoHelp:
        'Processed locally in your browser (JPG, PNG, or WebP up to 10 MB). Never uploaded.',
      noPhoto: 'No photo',
      uploadPhoto: 'Upload Portrait Photo',
      removePhoto: 'Remove photo',
      useDemoAvatar: 'Use Demo Avatar',
      summaryTitle: 'Step 2: Professional Summary',
      summarySubtitleTemplate:
        'Starter summary tailored for {title}. Edit freely or tap an achievement idea below to append.',
      restoreStarterTemplate: 'Restore {title} Starter',
      summaryFieldLabel: 'Summary Statement',
      summaryPlaceholder: 'Summarize your core experience, licenses, and key achievements...',
      quickIdeasLabel: 'Quick achievement ideas (tap to append)',
      experienceTitle: 'Step 3: Work Experience',
      experienceSubtitle: 'Edit positions, contracts, or freelance gigs, or add more employers.',
      addExperienceBtn: '+ Add Work Experience',
      emptyExperience: 'No work experience added yet. Tap "+ Add Work Experience" above.',
      positionPrefix: 'Position #',
      deleteRole: 'Delete role',
      jobTitleLabel: 'Job Title',
      companyLabel: 'Company / Organization',
      locationFieldLabel: 'Location',
      startDateLabel: 'Start Date',
      startDatePlaceholder: 'Jan 2022',
      endDateLabel: 'End Date',
      endDatePlaceholder: 'Present',
      keyDutiesLabel: 'Key Duties & Results',
      addBulletBtn: '+ Add bullet',
      bulletAriaTemplate: 'Achievement bullet {index}',
      bulletPlaceholder: 'Describe measurable responsibility or result...',
      removeBulletAriaTemplate: 'Remove bullet {index}',
      removeBtn: 'Remove',
      educationTitle: 'Step 4: Education, Schools & Trade Training',
      educationSubtitle:
        'Add degrees, vocational certificates, apprenticeships, or training programs.',
      addEducationBtn: '+ Add School / Degree',
      emptyEducation: 'No education added yet. Tap "+ Add School / Degree" above.',
      qualificationPrefix: 'Qualification #',
      deleteSchool: 'Delete school',
      degreeLabel: 'Degree / Certificate / Diploma',
      schoolLabel: 'School / Institute Name',
      graduationYearLabel: 'Graduation / Completion Year',
      graduationYearPlaceholder: '2024',
      eduDetailsLabel: 'Honors, Apprenticeship, or Details (Optional)',
      skillsTitle: 'Step 5: Skills, Languages & Trade Licenses',
      skillsSubtitle: 'Customize key strengths, spoken languages, and verified certifications.',
      coreSkillsLabel: 'Core Skills ({count}/{max})',
      newSkillPlaceholder: 'e.g., Three-Phase Wiring, HVLP Spraying, Forklift Operation',
      addSkillBtn: 'Add Skill',
      removeSkillAriaTemplate: 'Remove skill {item}',
      languagesLabel: 'Languages',
      newLanguagePlaceholder: 'e.g., English (Fluent)',
      addBtn: 'Add',
      removeLanguageAriaTemplate: 'Remove language {item}',
      certificationsLabel: 'Certifications & Trade Licenses',
      newCertPlaceholder: 'e.g., OSHA 30, CSCS Card, PMP',
      removeCertAriaTemplate: 'Remove certification {item}',
      hobbiesTitle: 'Step 6: Hobbies & Personal Interests',
      hobbiesSubtitle:
        'Add hobbies or volunteer interests that showcase teamwork, focus, and personality.',
      hobbyFieldLabel: 'Hobby / Interest ({count}/{max})',
      newHobbyPlaceholder: 'e.g., Woodworking, Cycling, Community Volunteering',
      addHobbyBtn: 'Add Hobby',
      removeHobbyAriaTemplate: 'Remove hobby {item}',
      suggestedForTemplate: 'Suggested for {title}:',
      previousStepBtn: '← Previous',
      stepProgressTemplate: 'Step {current} of {total}',
      nextStepTemplate: 'Next: {nextLabel} →',
      allStepsReady: 'All Steps Complete',
      exportCardTitle: 'Ready to inspect your finished CV?',
      exportCardSubtitle:
        'Open the final CV page to choose Page Setup (A4, Letter, Legal) and download your PDF.',
      exportCvBtn: 'Export CV →',
    },
    content: {
      sections: SECTIONS,
      howItWorksHeading: 'How to create and export your CV',
      howItWorks: HOW_IT_WORKS,
      useCasesHeading: 'Common use cases',
      useCases: USE_CASES,
      supportedFormatsHeading: 'Supported formats and capabilities',
      supportedFormatsHeaders: {
        component: 'Component',
        specification: 'Specification',
        behavior: 'Behavior',
      },
      supportedFormats: SUPPORTED_FORMATS,
      privacy: PRIVACY,
      limitations: LIMITATIONS,
      faqHeading: 'Frequently asked questions',
      faq: FAQ,
      referencesHeading: 'References',
      references: REFERENCES,
      relatedWorkflowsHeading: 'Related AHADEX Tools',
      internalLinks: INTERNAL_LINKS,
    },
    schema: {
      name: manifest.locales?.en?.title ?? manifest.title,
      description: manifest.locales?.en?.description ?? manifest.description,
      browserRequirements:
        'Requires JavaScript, HTML5 Canvas, Web Storage, and Blob downloads (Chrome, Safari, Firefox, Edge).',
      featureList: [
        '20 distinct CV templates pre-populated with full demo data in English, Bengali, and Arabic',
        'Independent CV output language selector (English, Bengali, Arabic RTL) separate from website language',
        '21 profession starters including Electrician, Painter, Labour, Plumber, Driver, Nurse, Teacher, and Software Engineer',
        'Step-by-step live top-preview editor covering Personal Info, Summary, Work Experience, Education, Skills, and Hobbies',
        'Local browser draft auto-save with zero server uploads and zero watermarks',
        'Instant A4, US Letter, and US Legal PDF export',
      ],
      breadcrumbHome: 'Home',
      breadcrumbTool: manifest.locales?.en?.shortName ?? 'CV Maker',
    },
  },
  bn: {
    hero: {
      h1: 'ফ্রি CV মেকার ও রিজিউম বিল্ডার',
      tagline:
        '২০টি সম্পূর্ণ রেডি টেমপ্লেট, ২১টি পেশার ডেমো এবং বাংলা, ইংরেজি ও আরবি ভাষায় লাইভ প্রিভিউসহ মুহূর্তেই আপনার প্রফেশনাল CV তৈরি করুন।',
      subtitle:
        'ব্রাউজারে অটো-সেভ, কোনো ওয়াটারমার্ক বা অ্যাকাউন্ট ছাড়াই A4, Letter বা Legal মাপে সরাসরি PDF ডাউনলোড।',
      directAnswer:
        'AHADEX ফ্রি CV মেকার হলো একটি মোবাইল-প্রথম অনলাইন রিজিউম বিল্ডার যেখানে ২০টি সম্পূর্ণ ডেমো টেমপ্লেট, ২১টি পেশার প্রস্তুত নমুনা, বাংলা, ইংরেজি ও আরবি RTL আউটপুট নির্বাচন, ধাপে ধাপে লাইভ প্রিভিউ এবং সরাসরি A4, Letter ও Legal PDF ডাউনলোডের সুবিধা রয়েছে।',
      trustSignals: [
        '২০টি রেডি টেমপ্লেট ও ২১টি পেশা',
        'বাংলা, ইংরেজি ও আরবি CV সাপোর্ট',
        'A4, Letter ও Legal PDF ডাউনলোড',
      ],
    },
    wizard: {
      sectionTitle: 'ইন্টারঅ্যাক্টিভ CV স্টুডিও',
      workspaceLabel: 'CV মেকার কাজের ক্ষেত্র',
    },
    templates: BN_TEMPLATE_META,
    cvSheet: {
      contact: 'যোগাযোগ',
      skills: 'দক্ষতা',
      hobbies: 'শখ ও আগ্রহ',
      languages: 'ভাষা',
      certifications: 'সনদ ও লাইসেন্স',
      summary: 'পেশাগত সারসংক্ষেপ',
      workExperience: 'কর্মঅভিজ্ঞতা',
      workLabel: 'অভিজ্ঞতা',
      education: 'শিক্ষাগত যোগ্যতা',
      workAndEducation: 'কর্মঅভিজ্ঞতা ও শিক্ষা',
      educationAndTraining: 'শিক্ষা ও প্রশিক্ষণ',
      coreSkills: 'মূল দক্ষতা',
      hobbiesAndInterests: 'শখ ও ব্যক্তিগত আগ্রহ',
      certificationsAndLicenses: 'সনদ ও পেশাগত লাইসেন্স',
      skillsAndQualifications: 'দক্ষতা ও যোগ্যতা',
      languagesAndCertifications: 'ভাষা ও সনদপত্র',
      yourFullNameFallback: 'আপনার পূর্ণ নাম',
      roleTitleFallback: 'পদের নাম',
      degreeFallback: 'ডিগ্রি বা সনদ',
      portraitAltSuffix: 'প্রতিকৃতি',
      demoBullet1: '১০০% নিরাপত্তা মানদণ্ডে বাণিজ্যিক ও আবাসিক ওয়্যারিং সম্পন্ন।',
      demoBullet2: 'সময়মতো ত্রুটি শনাক্ত ও নিয়মিত রক্ষণাবেক্ষণ সম্পন্ন।',
      verifiedCredentialLabel: 'যাচাইকৃত কারিগরি যোগ্যতা',
    },
    tool: {
      galleryTitle: '১. ২০টি সম্পূর্ণ রেডি CV টেমপ্লেট থেকে বেছে নিন',
      gallerySubtitle:
        'প্রতিটি ডিজাইনেই ছবি, নাম, যোগাযোগ, সারসংক্ষেপ, অভিজ্ঞতা, শিক্ষা, দক্ষতা ও শখসহ পূর্ণাঙ্গ ডেমো CV সাজানো রয়েছে। যেকোনো একটিতে ক্লিক করে দেখুন।',
      previewCardCta: 'দেখুন →',
      backToGallery: '← পেছনে যান (২০টি টেমপ্লেট)',
      useThisTemplate: 'এই টেমপ্লেট ব্যবহার করুন',
      setupTitle: '২. পেশা এবং CV-এর ভাষা নির্বাচন করুন',
      setupSubtitle:
        'আপনার পেশা এবং কোন ভাষায় আপনার CV তৈরি ও ডাউনলোড করতে চান তা নির্বাচন করুন। এতে কেবল CV-এর ভাষা পরিবর্তন হবে।',
      professionLabel: 'আপনার পেশা',
      cvLanguageLabel: 'কোন ভাষায় আপনার CV চান?',
      cvLanguageHint:
        'এটি শুধুমাত্র আপনার CV ফরম্যাট ও PDF ডাউনলোডের ভাষা পরিবর্তন করবে (বাংলা / ইংরেজি / আরবি)।',
      cvLanguageOptions: {
        en: 'English (ইংরেজি)',
        bn: 'বাংলা (Bengali)',
        ar: 'العربية (আরবি RTL)',
      },
      startEditingButton: 'পরবর্তী: তথ্য এডিট শুরু করুন →',
      changeTemplateOrRole: '← টেমপ্লেট / পেশা বদলান',
      editorProfessionPrefix: 'পেশা: ',
      editorTemplatePrefix: 'টেমপ্লেট: ',
      editorCvLanguagePrefix: 'CV ভাষা: ',
      resetDraft: 'রিসেট করুন',
      confirmReset: 'নিশ্চিত রিসেট',
      cancel: 'বাতিল',
      livePreviewTitle: 'লাইভ CV প্রিভিউ',
      realTimeSyncLabel: 'তাৎক্ষণিক আপডেট',
      expandPreview: 'সম্পূর্ণ শিট দেখুন',
      compactPreview: 'ছোট উচ্চতা করুন',
      backToEditor: '← এডিটরে ফিরে যান',
      exportStageTitle: '৪. আপনার চূড়ান্ত CV ও পেজ সেটআপ',
      exportStageSubtitle:
        'নিচে আপনার সকল তথ্যসহ সম্পূর্ণ CV দেখুন, পেজ সাইজ (A4, Letter, Legal) নির্বাচন করে PDF ডাউনলোড করুন।',
      pageSetupLabel: 'পেজ সেটআপ (কাগজের মাপ)',
      filenameLabel: 'PDF ফাইলের নাম (ঐচ্ছিক)',
      downloadPdf: 'PDF ডাউনলোড করুন',
      printSearchablePdf: 'প্রিন্ট / সার্চেবল PDF সেভ করুন',
      vectorPdfNote:
        'ইংরেজি PDF ডাউনলোডে সরাসরি সিলেক্টযোগ্য ভেক্টর টেক্সট থাকে। চাইলে নিচের বাটনে ক্লিক করে ব্রাউজার প্রিন্ট থেকেও PDF সেভ করতে পারেন।',
      rasterPdfNotice:
        'বাংলা ও আরবি PDF সম্পর্কে গুরুত্বপূর্ণ তথ্য: জটিল যুক্তাক্ষর ও RTL বিন্যাস নির্ভুল রাখতে "PDF ডাউনলোড করুন" বাটনটি উচ্চ-DPI ইমেজ পৃষ্ঠা হিসেবে PDF তৈরি করে (তাই এর টেক্সট সিলেক্ট বা সার্চ করা যায় না)। আপনার যদি সিলেক্টযোগ্য বা ATS-বান্ধব টেক্সট PDF প্রয়োজন হয়, তবে নিচের "প্রিন্ট / সার্চেবল PDF সেভ করুন" বাটনে ক্লিক করে "Save as PDF" বেছে নিন।',
      generatingPdf: 'PDF তৈরি হচ্ছে...',
      downloadedPrefix: 'ডাউনলোড সম্পন্ন: ',
      pageSingular: 'পৃষ্ঠা',
      pagePlural: 'পৃষ্ঠা',
      saveNoticeDefault: 'ব্রাউজারে স্বয়ংক্রিয়ভাবে সংরক্ষিত',
      saveNoticeRestored: 'সংরক্ষিত খসড়া পুনরুদ্ধার হয়েছে',
      saveNoticeSaved: 'স্থানীয়ভাবে সংরক্ষিত হয়েছে',
      saveNoticeReset: 'ডেমো তথ্যে রিসেট করা হয়েছে',
      invalidPhotoFallback: 'অনুগ্রহ করে সঠিক ছবি ফাইল নির্বাচন করুন।',
      checkDetailsFallback: 'PDF ডাউনলোডের আগে অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।',
      pdfFailedFallback: 'PDF তৈরি করতে অপ্রত্যাশিত ত্রুটি হয়েছে।',
      pageSizes: {
        A4: { label: 'A4', dimensions: '২১০ × ২৯৭ মিমি' },
        Letter: { label: 'Letter', dimensions: '৮.৫ × ১১ ইঞ্চি' },
        Legal: { label: 'Legal', dimensions: '৮.৫ × ১৪ ইঞ্চি' },
      },
      startNewCv: '← নতুন CV (২০টি টেমপ্লেট)',
      recentSectionTitle: 'সাম্প্রতিক ব্যবহার (Recent Use)',
      recentSectionSubtitle:
        'CV মেকার প্রতিবার নতুনভাবে শুরু হয়। আগের তৈরি করা খসড়ায় ফিরতে নিচের "আগের অবস্থায় যান" বাটনে ক্লিক করুন, অথবা নিচ থেকে নতুন টেমপ্লেট নিন।',
      recentClearAll: 'সব মুছুন',
      recentResumeBtn: 'আগের অবস্থায় যান →',
      recentResumeAriaTemplate: '{name}-এর আগের CV চালু করুন',
      recentDeleteBtn: 'মুছুন',
      recentDeleteAriaTemplate: '{name}-এর সেভ করা CV মুছুন',
      recentUntitledFallback: 'শিরোনামহীন CV',
      recentStageLabels: {
        setup: 'পেশা ও ভাষা সেটআপ',
        editor: 'ধাপ: {step}',
        export: 'ডাউনলোডের জন্য প্রস্তুত',
      },
      recentTimeJustNow: 'এইমাত্র',
      recentTimeMinutesAgo: '{n} মি. আগে',
      recentTimeHoursAgo: '{n} ঘ. আগে',
      recentTimeDaysAgo: '{n} দিন আগে',
    },
    editor: {
      tablistAria: 'CV সম্পাদনার ধাপসমূহ',
      sections: {
        personal: { label: '১. নাম ও ছবি', shortLabel: 'নাম ও ছবি' },
        summary: { label: '২. সারসংক্ষেপ', shortLabel: 'সারসংক্ষেপ' },
        experience: { label: '৩. অভিজ্ঞতা', shortLabel: 'অভিজ্ঞতা' },
        education: { label: '৪. শিক্ষা', shortLabel: 'শিক্ষা' },
        skills: { label: '৫. দক্ষতা', shortLabel: 'দক্ষতা' },
        hobbies: { label: '৬. শখ ও আগ্রহ', shortLabel: 'শখ ও আগ্রহ' },
      },
      personalTitle: 'ধাপ ১: আপনার নাম, যোগাযোগ ও ছবি',
      personalSubtitle:
        'নাম, পদবি, ইমেইল, ফোন, ঠিকানা ও প্রোফাইল ছবি লিখুন—উপরের লাইভ প্রিভিউতে সাথে সাথেই পরিবর্তন দেখা যাবে।',
      fullNameLabel: 'পূর্ণ নাম',
      fullNamePlaceholder: 'সজল আহমেদ',
      headlineLabel: 'পেশাগত শিরোনাম / পদবি',
      headlinePlaceholder: 'লাইসেন্সপ্রাপ্ত ইলেকট্রিশিয়ান',
      emailLabel: 'ইমেইল ঠিকানা',
      phoneLabel: 'ফোন নম্বর',
      locationLabel: 'শহর ও দেশ',
      websiteLabel: 'লিঙ্কডইন বা পোর্টফোলিও লিংক',
      photoTitle: 'প্রোফাইল ছবি (ঐচ্ছিক)',
      photoHelp: 'সম্পূর্ণ ব্রাউজারে প্রসেস হয় (JPG, PNG বা WebP সর্বোচ্চ ১০ MB)। সার্ভারে আপলোড হয় না।',
      noPhoto: 'ছবি নেই',
      uploadPhoto: 'ছবি আপলোড করুন',
      removePhoto: 'ছবি মুছুন',
      useDemoAvatar: 'ডেমো ছবি ব্যবহার করুন',
      summaryTitle: 'ধাপ ২: পেশাগত সারসংক্ষেপ',
      summarySubtitleTemplate:
        '{title} পেশার জন্য প্রস্তুত সারসংক্ষেপ। নিজের মতো এডিট করুন অথবা নিচের আইডিয়া যোগ করুন।',
      restoreStarterTemplate: '{title} নমুনা ফিরিয়ে আনুন',
      summaryFieldLabel: 'সারসংক্ষেপ বিবরণ',
      summaryPlaceholder: 'আপনার কাজের অভিজ্ঞতা, লাইসেন্স ও মূল সাফল্য সংক্ষেপে লিখুন...',
      quickIdeasLabel: 'দ্রুত যোগ করার বাক্য (ট্যাপ করুন)',
      experienceTitle: 'ধাপ ৩: কর্মঅভিজ্ঞতা',
      experienceSubtitle: 'আপনার পূর্ববর্তী ও বর্তমান চাকরির তথ্য এডিট করুন বা নতুন পদ যোগ করুন।',
      addExperienceBtn: '+ নতুন অভিজ্ঞতা যোগ করুন',
      emptyExperience:
        'এখনো কোনো অভিজ্ঞতা যোগ করা হয়নি। উপরের "+ নতুন অভিজ্ঞতা যোগ করুন" বাটনে ক্লিক করুন।',
      positionPrefix: 'পদ #',
      deleteRole: 'মুছে ফেলুন',
      jobTitleLabel: 'পদের নাম',
      companyLabel: 'প্রতিষ্ঠান / কোম্পানির নাম',
      locationFieldLabel: 'অবস্থান / শহর',
      startDateLabel: 'শুরুর তারিখ',
      startDatePlaceholder: 'জানু ২০২২',
      endDateLabel: 'শেষের তারিখ',
      endDatePlaceholder: 'বর্তমান',
      keyDutiesLabel: 'মূল দায়িত্ব ও সাফল্য',
      addBulletBtn: '+ পয়েন্ট যোগ করুন',
      bulletAriaTemplate: 'সাফল্যের পয়েন্ট {index}',
      bulletPlaceholder: 'আপনার কাজের দায়িত্ব বা পরিমাপযোগ্য ফলাফল লিখুন...',
      removeBulletAriaTemplate: 'পয়েন্ট {index} মুছুন',
      removeBtn: 'মুছুন',
      educationTitle: 'ধাপ ৪: শিক্ষাগত যোগ্যতা ও প্রশিক্ষণ',
      educationSubtitle: 'আপনার ডিগ্রি, ডিপ্লোমা, কারিগরি সনদ বা প্রশিক্ষণ কোর্স যুক্ত করুন।',
      addEducationBtn: '+ শিক্ষা / ডিগ্রি যোগ করুন',
      emptyEducation: 'কোনো শিক্ষাগত তথ্য নেই। উপরের "+ শিক্ষা / ডিগ্রি যোগ করুন" বাটনে ট্যাপ করুন।',
      qualificationPrefix: 'যোগ্যতা #',
      deleteSchool: 'মুছে ফেলুন',
      degreeLabel: 'ডিগ্রি / সার্টিফিকেট / ডিপ্লোমা',
      schoolLabel: 'শিক্ষা প্রতিষ্ঠান / প্রশিক্ষণ কেন্দ্র',
      graduationYearLabel: 'পাসের বছর / সময়কাল',
      graduationYearPlaceholder: '২০২৪',
      eduDetailsLabel: 'বিভাগ, ফলাফল বা বিস্তারিত (ঐচ্ছিক)',
      skillsTitle: 'ধাপ ৫: দক্ষতা, ভাষা ও পেশাগত সনদ',
      skillsSubtitle: 'আপনার কারিগরি দক্ষতা, জানা ভাষা এবং প্রশিক্ষণ সনদগুলো কাস্টমাইজ করুন।',
      coreSkillsLabel: 'মূল দক্ষতা ({count}/{max})',
      newSkillPlaceholder: 'যেমন: থ্রি-ফেজ ওয়্যারিং, এক্সেল মডেলিং, React',
      addSkillBtn: 'যোগ করুন',
      removeSkillAriaTemplate: 'দক্ষতা {item} মুছুন',
      languagesLabel: 'জানা ভাষাসমূহ',
      newLanguagePlaceholder: 'যেমন: বাংলা (মাতৃভাষা)',
      addBtn: 'যোগ',
      removeLanguageAriaTemplate: 'ভাষা {item} মুছুন',
      certificationsLabel: 'সনদপত্র ও ট্রেড লাইসেন্স',
      newCertPlaceholder: 'যেমন: OSHA 30, কারিগরি সনদ',
      removeCertAriaTemplate: 'সনদ {item} মুছুন',
      hobbiesTitle: 'ধাপ ৬: শখ ও ব্যক্তিগত আগ্রহ',
      hobbiesSubtitle: 'আপনার শখ ও স্বেচ্ছাসেবী আগ্রহ যুক্ত করুন যা কাজের বাইরে আপনার ব্যক্তিত্ব তুলে ধরে।',
      hobbyFieldLabel: 'শখ / আগ্রহ ({count}/{max})',
      newHobbyPlaceholder: 'যেমন: বাগান করা, সাইক্লিং, বই পড়া',
      addHobbyBtn: 'শখ যোগ করুন',
      removeHobbyAriaTemplate: 'শখ {item} মুছুন',
      suggestedForTemplate: '{title}-এর জন্য প্রস্তাবিত শখ:',
      previousStepBtn: '← পূর্ববর্তী ধাপ',
      stepProgressTemplate: 'ধাপ {current} / {total}',
      nextStepTemplate: 'পরবর্তী: {nextLabel} →',
      allStepsReady: 'সকল ধাপ সম্পন্ন',
      exportCardTitle: 'আপনার সম্পূর্ণ CV কি প্রস্তুত?',
      exportCardSubtitle:
        'চূড়ান্ত পৃষ্ঠায় গিয়ে আপনার তথ্যসমৃদ্ধ পূর্ণাঙ্গ CV দেখুন, পেজ সেটআপ নির্বাচন করুন এবং PDF ডাউনলোড করুন।',
      exportCvBtn: 'CV এক্সপোর্ট করুন →',
    },
    content: {
      sections: [
        {
          heading: 'এই ফ্রি CV মেকার ও রিজিউম বিল্ডার কীভাবে আপনার কাজ সহজ করে',
          paragraphs: [
            'AHADEX ফ্রি CV মেকার আপনাকে কোনো জটিল সফটওয়্যার বা সাইনআপ ছাড়াই সরাসরি মোবাইল কিংবা ডেস্কটপ ব্রাউজারে প্রফেশনাল জীবনবৃত্তান্ত তৈরি ও PDF ডাউনলোড করার সুবিধা দেয়। খালি বক্সের সামনে বসে থাকার বদলে শুরুতেই আপনি ২০টি স্বতন্ত্র ডিজাইনের গ্যালারি দেখতে পান, যেখানে প্রতিটি টেমপ্লেটেই ছবি, নাম, ঠিকানা, সারসংক্ষেপ, কর্মঅভিজ্ঞতা, শিক্ষা, দক্ষতা এবং শখসহ পূর্ণাঙ্গ ডেমো CV সাজানো থাকে।',
            'যেকোনো টেমপ্লেটে ক্লিক করলেই আপনি পূর্ণ আকারের প্রিভিউ দেখতে পাবেন এবং নিচে থাকা "এই টেমপ্লেট ব্যবহার করুন" বাটনে ট্যাপ করে আপনার পেশা (যেমন ইলেকট্রিশিয়ান, পেইন্টার, প্লাম্বার, ড্রাইভার, নার্স, শিক্ষক বা সফটওয়্যার ইঞ্জিনিয়ার) ও পছন্দের CV ভাষা (বাংলা, ইংরেজি বা আরবি) নির্বাচন করতে পারবেন।',
          ],
          list: [
            '২০টি ইউনিক CV টেমপ্লেট: ATS স্ট্যান্ডার্ড, সাইডবার, টাইমলাইন, বেন্টো কার্ড, সুইস গ্রিড এবং সেরিফ শৈলী',
            '২১টি বাস্তবসম্মত পেশার পূর্ণাঙ্গ ডেমো সেট ও নিজস্ব তথ্য দিয়ে শূন্য থেকে শুরু করার অপশন',
            'তিন ভাষায় CV তৈরি: বাংলা, ইংরেজি এবং ডান-থেকে-বামে (RTL) আরবি লেআউট সাপোর্ট',
            'মোবাইল-বান্ধব ধাপে ধাপে এডিটর: উপরে লাইভ প্রিভিউ এবং নিচে নাম, ছবি, সারসংক্ষেপ, অভিজ্ঞতা, শিক্ষা, দক্ষতা ও শখ এডিটের সুবিধা',
            'ব্রাউজারের localStorage-এ স্বয়ংক্রিয় খসড়া সংরক্ষণ—কোনো ক্লাউড অ্যাকাউন্ট প্রয়োজন নেই',
            'A4, US Letter এবং US Legal কাগজের মাপে নিখুঁত ইউনিকোড বাংলা, আরবি ও ইংরেজি PDF ডাউনলোড',
          ],
        },
        {
          heading: '৪-ধাপের সহজ মোবাইল-প্রথম কর্মপ্রবাহ',
          paragraphs: [
            'আজকের চাকরির বাজারে বেশিরভাগ আবেদনকারী স্মার্টফোন থেকেই CV তৈরি বা আপডেট করেন। সে কথা মাথায় রেখে প্রথম ধাপে শুধু ২০টি রেডিমেড ডিজাইন রাখা হয়েছে। পছন্দসই ডিজাইনে ক্লিক করলে বড় প্রিভিউ ও নিচে স্পষ্ট "পেছনে যান" ও "এই টেমপ্লেট ব্যবহার করুন" বাটন পাওয়া যায়।',
            'পরবর্তী ধাপে পেশা ও CV ভাষা নির্বাচন করে এডিটরে প্রবেশ করলে স্ক্রিনের একদম উপরে থাকে লাইভ CV শিট এবং নিচে থাকে ধাপ অনুযায়ী এডিটিং প্যানেল। প্রতিটি তথ্য টাইপ করার সাথে সাথে উপরের প্রিভিউ আপডেট হয় এবং শেষে "CV এক্সপোর্ট করুন" বাটনে ক্লিক করলে পেজ সেটআপ ও ডাউনলোড পেজ খুলে যায়।',
          ],
        },
        {
          heading: '২১টি পেশার জন্য উপযোগী কারিগরি, স্বাস্থ্য, শিক্ষা ও কর্পোরেট ডেমো',
          paragraphs: [
            'সঠিক শব্দচয়ন ও কাঠামো থাকলে প্রথমবার CV তৈরি করা অনেক সহজ হয়ে যায়। আপনি যখন পেশার তালিকা থেকে ইলেকট্রিশিয়ান, পেইন্টার, ওয়েল্ডার, কার্পেন্টার, লেবার, মেকানিক, ড্রাইভার বা টেকনিশিয়ান বেছে নেন, তখন সংশ্লিষ্ট পেশার উপযোগী শিরোনাম, অভিজ্ঞতা, ট্রেড লাইসেন্স ও দক্ষতা স্বয়ংক্রিয়ভাবে যুক্ত হয়ে যায়।',
            'একইভাবে নার্স, শেফ, ফটোগ্রাফার, শিক্ষক, অ্যাকাউন্ট্যান্ট, সেলস ম্যানেজার, UI/UX ডিজাইনার, প্রজেক্ট ম্যানেজার এবং সফটওয়্যার ইঞ্জিনিয়ার পদের জন্যও সম্পূর্ণ পরিমাপযোগ্য বুলেট পয়েন্ট ও শিক্ষাগত যোগ্যতা প্রস্তুত রাখা হয়েছে—বাংলা, ইংরেজি এবং আরবি তিনটি ভাষাতেই।',
          ],
        },
        {
          heading: 'গোপনীয়তা ও স্থানীয় ডিভাইসে সুরক্ষিত প্রক্রিয়াকরণ',
          paragraphs: [
            'আপনার ব্যক্তিগত ফোন নম্বর, ইমেইল, চাকরির ইতিহাস এবং প্রোফাইল ছবি অত্যন্ত সংবেদনশীল তথ্য। AHADEX CV মেকারের সমস্ত প্রিভিউ রেন্ডারিং, ছবি ক্রপিং, খসড়া সংরক্ষণ ও PDF তৈরি সম্পূর্ণরূপে আপনার নিজের ব্রাউজারের ভেতরেই সম্পন্ন হয়।',
            'কোনো ব্যক্তিগত তথ্য আমাদের সার্ভারে পাঠানো বা সংরক্ষণ করা হয় না। প্রয়োজনে এডিটরের উপরের "রিসেট করুন" বাটনে ক্লিক করে আপনি যেকোনো সময় ব্রাউজারে সংরক্ষিত খসড়া মুছে ফেলতে পারবেন।',
          ],
        },
        {
          heading: 'ATS-বান্ধব লেআউট নাকি ভিজ্যুয়াল সাইডবার ডিজাইন?',
          paragraphs: [
            'বড় কর্পোরেট প্রতিষ্ঠান, সরকারি পোর্টাল বা অনলাইন জব বোর্ডে আবেদন করার সময় স্বয়ংক্রিয় ATS (Applicant Tracking System) সফটওয়্যার এক-কলামের সরলরৈখিক বিন্যাস সবচেয়ে সহজে পড়তে পারে। সেসব ক্ষেত্রে ম্যানহাটন ATS, ডিপ্লোম্যাট ক্লিন বা অক্সফোর্ড স্কলার টেমপ্লেটগুলো দারুণ কার্যকর।',
            'অন্যদিকে সরাসরি ইমেইল, হোয়াটসঅ্যাপ বা সৃজনশীল ও কারিগরি প্রতিষ্ঠানে CV পাঠানোর সময় অবসিডিয়ান রেল, ফিয়র্ড স্লেট, কোবাল্ট ব্যানার বা জুরিখ টাইমলাইন ডিজাইনগুলো আপনার ছবি, দক্ষতা, যোগাযোগ ও শখকে চোখে পড়ার মতো সুন্দরভাবে উপস্থাপন করে।',
          ],
        },
        {
          heading: 'কাগজের মাপ (A4, Letter, Legal) ও ব্যবহারিক নির্দেশিকা',
          paragraphs: [
            'বাংলাদেশ, মধ্যপ্রাচ্য, ইউরোপ ও এশিয়ায় প্রিন্ট ও দাপ্তরিক আবেদনের জন্য A4 (২১০ × ২৯৭ মিমি) কাগজের মাপ আদর্শ, আর উত্তর আমেরিকায় US Letter এবং Legal ফরম্যাট প্রচলিত। চূড়ান্ত এক্সপোর্ট পেজে যেকোনো একটি মাপ বেছে নিলেই আপনার PDF সেই অনুপাতে তৈরি হয়।',
            'খসড়াগুলো আপনার বর্তমান ব্রাউজারে স্থানীয়ভাবে সংরক্ষিত থাকে এবং একাধিক ডিভাইসে স্বয়ংক্রিয়ভাবে সিঙ্ক হয় না। অভিজ্ঞতার সনদ যুক্ত করতে বা PDF সাইজ কমাতে আমাদের Merge PDF এবং PDF Compressor টুল ব্যবহার করতে পারেন।',
          ],
        },
        {
          heading: 'CV তৈরির সাধারণ সমস্যার সমাধান',
          paragraphs: [
            'অধিকাংশ ব্যবহারকারীর প্রশ্ন থাকে বাংলা বা আরবি PDF-এ টেক্সট সিলেকশন, প্রোফাইল ছবি যাচাই এবং ব্রাউজারে সেভ করা পুরোনো খসড়া খুঁজে পাওয়া নিয়ে।',
            'নিচের সমাধানগুলো দেখলে কোনো অ্যাকাউন্ট বা বাড়তি সফটওয়্যার ছাড়াই এক্সপোর্ট ও খসড়া সংক্রান্ত সমস্যা দূর করা যায়।',
          ],
          list: [
            'বাংলা বা আরবি ১-ক্লিক PDF-এ লেখা কপি বা সার্চ করা যাচ্ছে না: যুক্তাক্ষর ও RTL অক্ষুণ্ণ রাখতে সেটি ইমেজ পেজ হিসেবে তৈরি হয়; সিলেক্টযোগ্য ATS টেক্সট PDF পেতে "প্রিন্ট / সার্চেবল PDF সেভ করুন" ব্যবহার করুন।',
            'প্রোফাইল ছবি আপলোড নিচ্ছে না: ছবিটি আসল JPG, PNG বা WebP ফরম্যাটে এবং ১০ MB-এর কম সাইজের আছে কি না নিশ্চিত করুন।',
            'আগের বানানো CV সরাসরি খোলেনি: CV মেকার প্রতিবার নতুনভাবে শুরু হয়—তাই টেমপ্লেট গ্যালারির উপরের "সাম্প্রতিক ব্যবহার (Recent Use)" অংশ থেকে আগের খসড়া চালু বা মুছে দিন।',
            'সনদপত্র যুক্ত বা PDF-এর সাইজ কমাতে চাইলে: ডাউনলোডের পর Merge PDF দিয়ে সনদ যুক্ত করুন বা PDF Compressor দিয়ে সাইজ কমান।',
          ],
        },
      ],
      howItWorksHeading: 'কীভাবে ৪ ধাপে আপনার CV তৈরি ও ডাউনলোড করবেন',
      howItWorks: [
        {
          step: 1,
          title: '২০টি রেডি টেমপ্লেট থেকে পছন্দ করুন',
          body: 'প্রতিটি টেমপ্লেটেই ছবি ও পূর্ণাঙ্গ ডেমো তথ্য দেওয়া আছে—যেকোনো একটি ডিজাইনে ক্লিক করে পূর্ণ প্রিভিউ দেখুন।',
        },
        {
          step: 2,
          title: 'পেশা ও CV-এর ভাষা নির্বাচন করুন',
          body: '"এই টেমপ্লেট ব্যবহার করুন" চাপুন, আপনার পেশা বেছে নিন এবং বাংলা, ইংরেজি বা আরবি—কোন ভাষায় CV বানাতে চান তা ঠিক করুন।',
        },
        {
          step: 3,
          title: 'ধাপে ধাপে আপনার তথ্য লিখুন',
          body: 'উপরের লাইভ প্রিভিউ দেখে নিচে নাম ও ছবি, সারসংক্ষেপ, অভিজ্ঞতা, শিক্ষা, দক্ষতা এবং শখ ধাপে ধাপে আপডেট করুন।',
        },
        {
          step: 4,
          title: 'পেজ সেটআপ ঠিক করে PDF ডাউনলোড করুন',
          body: 'চূড়ান্ত পৃষ্ঠায় আপনার সম্পূর্ণ CV মিলিয়ে দেখুন, A4, Letter বা Legal নির্বাচন করে সরাসরি PDF সেভ করুন।',
        },
      ],
      useCasesHeading: 'কারা এই CV বিল্ডার ব্যবহার করতে পারেন',
      useCases: [
        {
          title: 'কারিগরি ও বিদেশগামী কর্মী',
          body: 'ইলেকট্রিশিয়ান, প্লাম্বার, ওয়েল্ডার, পেইন্টার, ড্রাইভার ও নির্মাণকর্মীরা মধ্যপ্রাচ্য, ইউরোপ বা দেশীয় চাকরির জন্য বাংলা, ইংরেজি বা আরবি CV বানাতে পারবেন।',
        },
        {
          title: 'কর্পোরেট, আইটি ও ডিজাইন পেশাজীবী',
          body: 'সফটওয়্যার ইঞ্জিনিয়ার, অ্যাকাউন্ট্যান্ট, প্রজেক্ট ম্যানেজার ও ডিজাইনাররা পরিচ্ছন্ন ATS ও টাইমলাইন ডিজাইনে অভিজ্ঞতা তুলে ধরতে পারবেন।',
        },
        {
          title: 'স্বাস্থ্যসেবা ও শিক্ষাপ্রতিষ্ঠান',
          body: 'নার্স, শিক্ষক ও প্রশাসনিক পদের জন্য স্পষ্ট শিক্ষাগত যোগ্যতা, সনদপত্র ও লাইসেন্স হাইলাইট করার উপযোগী ফরম্যাট রয়েছে।',
        },
        {
          title: 'সদ্য স্নাতক ও ফ্রেশার আবেদনকারী',
          body: 'পেশাগত সারসংক্ষেপ, একাডেমিক অর্জন, ভাষা দক্ষতা ও ব্যক্তিগত শখ গুছিয়ে প্রথম পেশাদার CV তৈরি করুন।',
        },
      ],
      supportedFormatsHeading: 'সাপোর্টেড ফরম্যাট ও প্রযুক্তিগত সক্ষমতা',
      supportedFormatsHeaders: {
        component: 'বৈশিষ্ট্য',
        specification: 'মানদণ্ড / বিবরণ',
        behavior: 'কার্যকারিতা',
      },
      supportedFormats: [
        {
          name: 'আউটপুট PDF পেজ সাইজ',
          spec: 'A4 (২১০×২৯৭ মিমি), Letter, Legal',
          behavior:
            'ইংরেজি PDF ভেক্টর টেক্সট; বাংলা/আরবি ১-ক্লিক PDF উচ্চ-DPI ইমেজ (সার্চেবল টেক্সটের জন্য Print-to-PDF)',
        },
        {
          name: 'প্রোফাইল ছবি (ঐচ্ছিক)',
          spec: 'JPG, PNG, WebP (সর্বোচ্চ ১০ MB)',
          behavior: 'ব্রাউজার ক্যানভাসে লোকালি প্রসেস হয় ও খসড়ায় সংরক্ষিত থাকে',
        },
        {
          name: 'টেমপ্লেট ও ভাষা সাপোর্ট',
          spec: '২০টি টেমপ্লেট · ২১টি পেশা · ৩ ভাষা',
          behavior: 'বাংলা (LTR), ইংরেজি (LTR) ও আরবি (RTL) স্বাধীন CV ভাষা নির্বাচন',
        },
      ],
      privacy: {
        heading: 'প্রাইভেসি ও স্থানীয় স্টোরেজ নিরাপত্তা',
        paragraphs: [
          'আপনার টাইপ করা সকল তথ্য, আপলোড করা ছবি, নির্বাচিত টেমপ্লেট এবং ডাউনলোড করা PDF সম্পূর্ণভাবে আপনার ডিভাইসের মধ্যেই থাকে। কোনো অ্যাকাউন্ট তৈরি করতে হয় না এবং কোনো সার্ভারে ফাইল যায় না।',
          'ব্রাউজার রিফ্রেশ হলেও যেন তথ্য হারিয়ে না যায় সেজন্য খসড়াটি স্থানীয় localStorage-এ সংরক্ষিত থাকে, যা আপনি এক ক্লিকেই রিসেট করতে পারেন।',
        ],
      },
      limitations: {
        heading: 'ব্যবহারবিধি ও সীমাবদ্ধতা',
        list: [
          'অটো-সেভ করা খসড়া কেবল আপনার বর্তমান ব্রাউজার ও ডিভাইসেই থাকে; অন্য ডিভাইসে স্বয়ংক্রিয়ভাবে সিঙ্ক হয় না।',
          'প্রোফাইল ছবির সর্বোচ্চ আকার ১০ MB (JPG, PNG বা WebP), যাতে চাকরির পোর্টালে জমা দেওয়ার জন্য PDF ফাইল হালকা থাকে।',
          'ইংরেজি CV-এর ১-ক্লিক PDF ডাউনলোডে সিলেক্টযোগ্য ভেক্টর টেক্সট থাকে। তবে বাংলা ও আরবি ১-ক্লিক PDF ডাউনলোডে জটিল যুক্তাক্ষর ও RTL বিন্যাস অক্ষুণ্ণ রাখতে উচ্চ-রেজোলিউশন ইমেজ (raster PNG) হিসেবে PDF তৈরি হয়—ফলে সেই ফাইলের টেক্সট সিলেক্ট বা সার্চ করা যায় না। সার্চেবল/ATS টেক্সট PDF চাইলে "প্রিন্ট / সার্চেবল PDF সেভ করুন" অপশন ব্যবহার করুন।',
          'দীর্ঘ কর্মইতিহাস বা একাধিক অভিজ্ঞতা থাকলে নির্ধারিত A4, Letter বা Legal মাপে স্বয়ংক্রিয়ভাবে পরবর্তী পৃষ্ঠা যুক্ত হয়।',
        ],
      },
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
      faq: [
        {
          question: 'এই CV মেকার কি সম্পূর্ণ বিনামূল্যে ব্যবহার করা যায়?',
          answer:
            'হ্যাঁ, ২০টি ডিজাইন টেমপ্লেট, ২১টি পেশার ডেমো, ৩টি ভাষা এবং A4, Letter বা Legal মাপে PDF ডাউনলোড সম্পূর্ণ বিনামূল্যে—কোনো ওয়াটারমার্ক বা পেমেন্ট নেই।',
        },
        {
          question: 'আমি কি বাংলা বা আরবি ভাষায় CV তৈরি করে PDF ডাউনলোড করতে পারব?',
          answer:
            'অবশ্যই। টেমপ্লেট বাছাইয়ের পর "CV-এর ভাষা" থেকে বাংলা, ইংরেজি বা আরবি বেছে নিন। ১-ক্লিক PDF ডাউনলোড বাংলা ও আরবির যুক্তাক্ষর ও RTL বিন্যাস নির্ভুল রাখতে ইমেজ-ভিত্তিক পৃষ্ঠা তৈরি করে; আর সিলেক্টযোগ্য/সার্চেবল টেক্সট PDF চাইলে চূড়ান্ত পেজে "প্রিন্ট / সার্চেবল PDF সেভ করুন" বাটন ব্যবহার করে ব্রাউজারের Save as PDF দিয়ে সেভ করতে পারবেন।',
        },
        {
          question: 'CV-এর ভাষা বদলালে কি পুরো ওয়েবসাইটের ভাষা বদলে যাবে?',
          answer:
            'না। উপরের মেনুবার থেকে পুরো ওয়েবসাইটের ভাষা বদলানো যায়, আর টেমপ্লেটের ভেতরে থাকা "CV-এর ভাষা" অপশনটি কেবল আপনার CV শিট ও PDF-এর ভাষা পরিবর্তন করে।',
        },
        {
          question: 'আমার তথ্য বা ছবি কি কোনো সার্ভারে আপলোড হয়?',
          answer:
            'না। সব এডিটিং, প্রিভিউ ও PDF তৈরি আপনার নিজের ডিভাইসের ব্রাউজারে হয়—কোনো ব্যক্তিগত তথ্য বাইরে পাঠানো হয় না।',
        },
        {
          question: 'প্রথম পাতায় সবগুলো টেমপ্লেটে ডেমো তথ্য দেওয়া থাকে কেন?',
          answer:
            'ফাঁকা বাক্সের বদলে পূর্ণাঙ্গ ডেমো তথ্য থাকায় প্রতিটি ডিজাইনের প্রকৃত রূপ, রঙের সমন্বয় ও পঠনযোগ্যতা দেখে আপনি সহজে সেরা টেমপ্লেট বাছাই করতে পারবেন।',
        },
        {
          question: 'ডাউনলোডের আগে কাগজের মাপ পরিবর্তন করা যাবে?',
          answer:
            'হ্যাঁ। চূড়ান্ত এক্সপোর্ট পেজে আপনার CV-এর নিচে থাকা পেজ সেটআপ থেকে A4, Letter বা Legal নির্বাচন করে PDF ডাউনলোড করতে পারবেন।',
        },
        {
          question: 'পেজ রিলোড দিলে কি লেখা তথ্য মুছে যাবে?',
          answer:
            'না, আপনার এডিট করা তথ্য স্বয়ংক্রিয়ভাবে ব্রাউজারে সেভ থাকে। চাইলে "রিসেট করুন" চাপলে নতুন করে শুরু করা যাবে।',
        },
        {
          question: 'CV-তে কি একাধিক চাকরি ও শখ যুক্ত করা যাবে?',
          answer:
            'হ্যাঁ। উপরের লাইভ প্রিভিউর নিচে থাকা ধাপভিত্তিক এডিটরে নাম ও ছবি, সারসংক্ষেপ, একাধিক কর্মঅভিজ্ঞতা, শিক্ষা, দক্ষতা, ভাষা এবং শখ আলাদাভাবে এডিট ও যোগ করা যায়।',
        },
        {
          question: 'CV-তে প্রোফাইল ছবি দেওয়া কি বাধ্যতামূলক?',
          answer:
            'না, প্রোফাইল ছবি সম্পূর্ণ ঐচ্ছিক। মধ্যপ্রাচ্য, এশিয়া ও ইউরোপের অনেক চাকরিতে ছবি প্রয়োজন হয়, আবার অনেক দেশে ছবি ছাড়া CV পছন্দ করা হয়—তাই আপনি চাইলে ছবি যুক্ত বা বাদ দিতে পারবেন।',
        },
        {
          question: 'CV-এর সাথে অভিজ্ঞতার সনদ যুক্ত বা ফাইলের সাইজ কমানো যাবে?',
          answer:
            'হ্যাঁ। PDF ডাউনলোড করার পর আপনি আমাদের Merge PDF টুল দিয়ে সার্টিফিকেট যুক্ত করতে এবং PDF Compressor দিয়ে ফাইলের সাইজ কমাতে পারবেন।',
        },
      ],
      referencesHeading: 'তথ্যসূত্র ও মানদণ্ড',
      references: [
        {
          label: 'ISO 32000-1 PDF ডকুমেন্ট স্ট্যান্ডার্ড',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'A4, Letter ও Legal PDF পৃষ্ঠার মাপ ও কাঠামোগত আন্তর্জাতিক মানদণ্ড।',
        },
        {
          label: 'W3C ওয়েব অ্যাক্সেসিবিলিটি নির্দেশিকা (WCAG 2.2)',
          url: 'https://www.w3.org/TR/WCAG22/',
          note: 'মোবাইল টাচ টার্গেট ও সহজপাঠ্য ফর্ম ডিজাইনের নির্দেশিকা।',
        },
        {
          label: 'MDN Web Storage ও Blob API ডকুমেন্টেশন',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage',
          note: 'ব্রাউজারে স্থানীয় খসড়া সংরক্ষণ ও সরাসরি ফাইল ডাউনলোডের প্রযুক্তি।',
        },
      ],
      relatedWorkflowsHeading: 'সম্পর্কিত AHADEX টুলসমূহ',
      internalLinks: [
        { label: 'PDF মার্জ করুন', path: '/merge-pdf/' },
        { label: 'PDF কমপ্রেসর', path: '/pdf-compressor/' },
        { label: 'ইমেজ রিসাইজার', path: '/image-resizer/' },
        { label: 'সকল AHADEX টুলস', path: '/' },
      ],
    },
    schema: {
      name: manifest.locales?.bn?.title ?? manifest.title,
      description: manifest.locales?.bn?.description ?? manifest.description,
      browserRequirements:
        'JavaScript, HTML5 Canvas, Web Storage এবং Blob ডাউনলোড সমর্থনকারী যেকোনো আধুনিক ব্রাউজার।',
      featureList: [
        'বাংলা, ইংরেজি ও আরবি ডেমোসহ ২০টি পূর্ণাঙ্গ CV টেমপ্লেট',
        'ওয়েবসাইট থেকে স্বতন্ত্র CV আউটপুট ভাষা নির্বাচন (বাংলা, ইংরেজি, আরবি RTL)',
        'ইলেকট্রিশিয়ান, পেইন্টার, ড্রাইভার, নার্স, শিক্ষক ও ইঞ্জিনিয়ারসহ ২১টি পেশার প্রস্তুত নমুনা',
        'উপরে লাইভ প্রিভিউ রেখে নাম ও ছবি, সারসংক্ষেপ, অভিজ্ঞতা, শিক্ষা, দক্ষতা ও শখ সম্পাদনার ধাপ',
        'কোনো সার্ভার আপলোড বা ওয়াটারমার্ক ছাড়াই ব্রাউজারে অটো-সেভ',
        'A4, US Letter এবং US Legal কাগজের মাপে তাৎক্ষণিক PDF ডাউনলোড',
      ],
      breadcrumbHome: 'হোম',
      breadcrumbTool: manifest.locales?.bn?.shortName ?? 'CV মেকার',
    },
  },
  ar: {
    hero: {
      h1: 'صانع السيرة الذاتية الاحترافي مجاناً',
      tagline:
        'أنشئ سيرتك الذاتية مجاناً خلال دقائق عبر ٢٠ قالباً جاهزاً و٢١ مهنة متنوعة مع معاينة حية باللغة العربية (RTL) والإنجليزية والبنغالية.',
      subtitle:
        'حفظ تلقائي للمسودة داخل المتصفح دون علامات مائية أو تسجيل حساب، وتصدير فوري بصيغة PDF بمقاس A4 وLetter وLegal.',
      directAnswer:
        'صانع السيرة الذاتية المجاني من AHADEX هو أداة متوافقة مع الجوال تضم ٢٠ قالباً متكاملاً و٢١ مهنة جاهزة مع دعم اللغة العربية RTL والإنجليزية والبنغالية ومحرر بمعاينة مباشرة وتصدير محلي بصيغة PDF بمقاس A4 وLetter وLegal.',
      trustSignals: [
        '٢٠ قالباً جاهزاً و٢١ مهنة',
        'دعم العربية والإنجليزية والبنغالية',
        'تصدير PDF بمقاسات A4 وLetter وLegal',
      ],
    },
    wizard: {
      sectionTitle: 'استوديو السيرة الذاتية التفاعلي',
      workspaceLabel: 'مساحة عمل صانع السيرة الذاتية',
    },
    templates: AR_TEMPLATE_META,
    cvSheet: {
      contact: 'معلومات التواصل',
      skills: 'المهارات',
      hobbies: 'الهوايات',
      languages: 'اللغات',
      certifications: 'الشهادات والتراخيص',
      summary: 'الملخص المهني',
      workExperience: 'الخبرة العملية',
      workLabel: 'الخبرة',
      education: 'التعليم والتأهيل',
      workAndEducation: 'الخبرات والتعليم',
      educationAndTraining: 'التعليم والتدريب المهني',
      coreSkills: 'المهارات الأساسية',
      hobbiesAndInterests: 'الهوايات والاهتمامات',
      certificationsAndLicenses: 'الشهادات والتراخيص المهنية',
      skillsAndQualifications: 'المهارات والمؤهلات',
      languagesAndCertifications: 'اللغات والشهادات',
      yourFullNameFallback: 'الاسم الكامل',
      roleTitleFallback: 'المسمى الوظيفي',
      degreeFallback: 'الدرجة العلمية أو الشهادة',
      portraitAltSuffix: 'صورة شخصية',
      demoBullet1: 'اجتياز 100% من فحوصات السلامة والتمديدات القياسية.',
      demoBullet2: 'تنفيذ الصيانة الوقائية والتحديثات في المواعيد المحددة.',
      verifiedCredentialLabel: 'مؤهل مهني معتمد',
    },
    tool: {
      galleryTitle: '١. اختر من بين ٢٠ قالب سيرة ذاتية جاهزاً',
      gallerySubtitle:
        'يعرض كل قالب نموذج سيرة ذاتية متكاملاً مع الصورة الشخصية وبيانات التواصل والملخص والخبرات والتعليم والمهارات والهوايات. اضغط على أي تصميم للمعاينة.',
      previewCardCta: 'معاينة ←',
      backToGallery: 'رجوع إلى ٢٠ قالباً →',
      useThisTemplate: 'استخدام هذا القالب',
      setupTitle: '٢. اختر المهنة ولغة السيرة الذاتية',
      setupSubtitle:
        'حدد مهنتك واللغة التي ترغب في إنشاء سيرتك الذاتية وتصديرها بها. تغيير لغة السيرة يغيّر تنسيق السيرة الذاتية فقط دون تغيير لغة الموقع.',
      professionLabel: 'المهنة',
      cvLanguageLabel: 'لغة السيرة الذاتية المطلوبة',
      cvLanguageHint:
        'ينطبق هذا الاختيار على قالب السيرة الذاتية وملف PDF فقط (العربية RTL / الإنجليزية / البنغالية).',
      cvLanguageOptions: {
        en: 'English (الإنجليزية)',
        bn: 'বাংলা (البنغالية)',
        ar: 'العربية (Arabic RTL)',
      },
      startEditingButton: 'التالي: ابدأ تعديل السيرة الذاتية ←',
      changeTemplateOrRole: 'تغيير القالب / المهنة →',
      editorProfessionPrefix: 'المهنة: ',
      editorTemplatePrefix: 'القالب: ',
      editorCvLanguagePrefix: 'لغة السيرة: ',
      resetDraft: 'إعادة ضبط المسودة',
      confirmReset: 'تأكيد إعادة الضبط',
      cancel: 'إلغاء',
      livePreviewTitle: 'المعاينة المباشرة للسيرة الذاتية',
      realTimeSyncLabel: 'تحديث فوري',
      expandPreview: 'عرض الورقة بالكامل',
      compactPreview: 'تقليص ارتفاع المعاينة',
      backToEditor: 'العودة إلى المحرر →',
      exportStageTitle: '٤. المعاينة النهائية وإعدادات الصفحة',
      exportStageSubtitle:
        'راجع سيرتك الذاتية المكتملة بالأسفل، ثم اختر مقاس الورق (A4 أو Letter أو Legal) واضغط تنزيل PDF.',
      pageSetupLabel: 'إعداد الصفحة (مقاس الورق)',
      filenameLabel: 'اسم ملف PDF (اختياري)',
      downloadPdf: 'تنزيل PDF',
      printSearchablePdf: 'طباعة / حفظ كـ PDF نصي قابل للبحث',
      vectorPdfNote:
        'ملف PDF الإنجليزي يستخدم نصوصاً متجهة قابلة للتحديد لأنظمة ATS. يمكنك أيضاً استخدام زر الطباعة أدناه للحفظ كـ PDF عبر المتصفح في أي وقت.',
      rasterPdfNotice:
        'ملاحظة لملفات PDF العربية والبنغالية: للحفاظ على ترابط الحروف واتجاه RTL بدقة محلياً دون خوادم، يُصدّر زر "تنزيل PDF" صفحات صورية عالية الدقة (النص غير قابل للتحديد أو البحث). وإذا احتجت لملف PDF نصي قابل للتحديد والبحث (ATS)، اضغط "طباعة / حفظ كـ PDF نصي قابل للبحث" أدناه واختر الحفظ كـ PDF.',
      generatingPdf: 'جارٍ إنشاء ملف PDF...',
      downloadedPrefix: 'تم التنزيل: ',
      pageSingular: 'صفحة',
      pagePlural: 'صفحات',
      saveNoticeDefault: 'يُحفظ تلقائياً في المتصفح',
      saveNoticeRestored: 'تمت استعادة المسودة المحفوظة',
      saveNoticeSaved: 'تم الحفظ محلياً',
      saveNoticeReset: 'تمت إعادة المسودة لنموذج المهنة',
      invalidPhotoFallback: 'ملف الصورة غير صالح.',
      checkDetailsFallback: 'يرجى كتابة الاسم الكامل قبل تصدير السيرة الذاتية.',
      pdfFailedFallback: 'حدث خطأ غير متوقع أثناء إنشاء ملف PDF.',
      pageSizes: {
        A4: { label: 'A4', dimensions: '٢١٠ × ٢٩٧ مم' },
        Letter: { label: 'Letter', dimensions: '٨.٥ × ١١ بوصة' },
        Legal: { label: 'Legal', dimensions: '٨.٥ × ١٤ بوصة' },
      },
      startNewCv: 'سيرة جديدة (٢٠ قالباً) →',
      recentSectionTitle: 'الاستخدام الأخير (المسودات المحفوظة)',
      recentSectionSubtitle:
        'يبدأ منشئ السيرة الذاتية بصفحة جديدة في كل زيارة. يمكنك متابعة مسودتك السابقة بنقرة واحدة أو اختيار قالب جديد بالأسفل.',
      recentClearAll: 'مسح الكل',
      recentResumeBtn: 'متابعة التعديل ←',
      recentResumeAriaTemplate: 'متابعة السيرة الذاتية المحفوظة لـ {name}',
      recentDeleteBtn: 'حذف',
      recentDeleteAriaTemplate: 'حذف السيرة المحفوظة لـ {name}',
      recentUntitledFallback: 'سيرة ذاتية بدون عنوان',
      recentStageLabels: {
        setup: 'مرحلة الإعداد',
        editor: 'الخطوة: {step}',
        export: 'جاهزة للتصدير',
      },
      recentTimeJustNow: 'الآن',
      recentTimeMinutesAgo: 'منذ {n} د',
      recentTimeHoursAgo: 'منذ {n} س',
      recentTimeDaysAgo: 'منذ {n} ي',
    },
    editor: {
      tablistAria: 'أقسام تعديل السيرة الذاتية',
      sections: {
        personal: { label: '١. الاسم والصورة', shortLabel: 'الاسم والصورة' },
        summary: { label: '٢. الملخص', shortLabel: 'الملخص' },
        experience: { label: '٣. الخبرة', shortLabel: 'الخبرة' },
        education: { label: '٤. التعليم', shortLabel: 'التعليم' },
        skills: { label: '٥. المهارات', shortLabel: 'المهارات' },
        hobbies: { label: '٦. الهوايات', shortLabel: 'الهوايات' },
      },
      personalTitle: 'الخطوة ١: الاسم وبيانات التواصل والصورة الشخصية',
      personalSubtitle:
        'أدخل اسمك والمسمى الوظيفي وبيانات التواصل أو ارفع صورتك لتشاهد التحديث الفوري في المعاينة بالأعلى.',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'أحمد العتيبي',
      headlineLabel: 'المسمى الوظيفي / العنوان المهني',
      headlinePlaceholder: 'كهربائي معتمد للمباني والمنشآت',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'رقم الهاتف',
      locationLabel: 'المدينة والدولة',
      websiteLabel: 'رابط لينكدإن أو معرض الأعمال',
      photoTitle: 'الصورة الشخصية (اختياري)',
      photoHelp: 'تُعالج محلياً داخل متصفحك (JPG أو PNG أو WebP حتى ١٠ ميجابايت) دون أي رفع للخادم.',
      noPhoto: 'بلا صورة',
      uploadPhoto: 'رفع صورة شخصية',
      removePhoto: 'إزالة الصورة',
      useDemoAvatar: 'استخدام الصورة الافتراضية',
      summaryTitle: 'الخطوة ٢: الملخص المهني',
      summarySubtitleTemplate:
        'ملخص ابتدائي مخصص لمهنة {title}. يمكنك تعديله بحرية أو إضافة جمل إنجاز جاهزة بالأسفل.',
      restoreStarterTemplate: 'استعادة نموذج {title}',
      summaryFieldLabel: 'نص الملخص المهني',
      summaryPlaceholder: 'اكتب نبذة موجزة عن خبرتك العملية وتراخيصك وأبرز إنجازاتك...',
      quickIdeasLabel: 'أفكار إنجازات سريعة (اضغط للإضافة)',
      experienceTitle: 'الخطوة ٣: الخبرة العملية',
      experienceSubtitle: 'عدّل وظائفك السابقة والحالية أو أضف خبرات وعقود عمل جديدة.',
      addExperienceBtn: '+ إضافة خبرة عملية',
      emptyExperience: 'لم تُضف خبرات بعد. اضغط على "+ إضافة خبرة عملية" بالأعلى.',
      positionPrefix: 'الوظيفة #',
      deleteRole: 'حذف الوظيفة',
      jobTitleLabel: 'المسمى الوظيفي',
      companyLabel: 'الشركة أو الجهة',
      locationFieldLabel: 'الموقع / المدينة',
      startDateLabel: 'تاريخ البدء',
      startDatePlaceholder: 'يناير 2022',
      endDateLabel: 'تاريخ الانتهاء',
      endDatePlaceholder: 'الحالي',
      keyDutiesLabel: 'المهام الرئيسية والنتائج',
      addBulletBtn: '+ إضافة نقطة',
      bulletAriaTemplate: 'نقطة إنجاز {index}',
      bulletPlaceholder: 'صف مسؤولية رئيسية أو نتيجة قابلة للقياس...',
      removeBulletAriaTemplate: 'حذف النقطة {index}',
      removeBtn: 'حذف',
      educationTitle: 'الخطوة ٤: التعليم والشهادات والتدريب المهني',
      educationSubtitle: 'أضف الدرجات الجامعية أو الدبلومات أو الشهادات المهنية وبرامج التدريب.',
      addEducationBtn: '+ إضافة مؤهل دراسي',
      emptyEducation: 'لم يُضف مؤهل تعليمي بعد. اضغط على "+ إضافة مؤهل دراسي" بالأعلى.',
      qualificationPrefix: 'المؤهل #',
      deleteSchool: 'حذف المؤهل',
      degreeLabel: 'الدرجة العلمية / الدبلوم / الشهادة',
      schoolLabel: 'اسم الجامعة أو المعهد',
      graduationYearLabel: 'سنة التخرج أو الإتمام',
      graduationYearPlaceholder: '2024',
      eduDetailsLabel: 'التخصص أو التقدير أو التفاصيل (اختياري)',
      skillsTitle: 'الخطوة ٥: المهارات واللغات والتراخيص المهنية',
      skillsSubtitle: 'خصص مهاراتك الأساسية واللغات التي تتقنها والشهادات المعتمدة.',
      coreSkillsLabel: 'المهارات الأساسية ({count}/{max})',
      newSkillPlaceholder: 'مثال: التمديدات الكهربائية، إدارة المشاريع، TypeScript',
      addSkillBtn: 'إضافة مهارة',
      removeSkillAriaTemplate: 'حذف مهارة {item}',
      languagesLabel: 'اللغات',
      newLanguagePlaceholder: 'مثال: العربية (اللغة الأم)',
      addBtn: 'إضافة',
      removeLanguageAriaTemplate: 'حذف لغة {item}',
      certificationsLabel: 'الشهادات والتراخيص المهنية',
      newCertPlaceholder: 'مثال: OSHA 30، شهادة PMP',
      removeCertAriaTemplate: 'حذف شهادة {item}',
      hobbiesTitle: 'الخطوة ٦: الهوايات والاهتمامات الشخصية',
      hobbiesSubtitle: 'أضف هواياتك أو أنشطتك التطوعية التي تعكس روح الفريق والشغف الشخصي.',
      hobbyFieldLabel: 'الهواية / الاهتمام ({count}/{max})',
      newHobbyPlaceholder: 'مثال: القراءة، ركوب الدراجات، العمل التطوعي',
      addHobbyBtn: 'إضافة هواية',
      removeHobbyAriaTemplate: 'حذف هواية {item}',
      suggestedForTemplate: 'اقتراحات لمهنة {title}:',
      previousStepBtn: 'الخطوة السابقة →',
      stepProgressTemplate: 'الخطوة {current} من {total}',
      nextStepTemplate: 'التالي: {nextLabel} ←',
      allStepsReady: 'اكتملت جميع الخطوات',
      exportCardTitle: 'هل أصبحت سيرتك الذاتية جاهزة؟',
      exportCardSubtitle:
        'انتقل إلى صفحة المعاينة النهائية لاختيار مقاس الورق (A4 أو Letter أو Legal) وتنزيل ملف PDF.',
      exportCvBtn: 'تصدير السيرة الذاتية ←',
    },
    content: {
      sections: [
        {
          heading: 'ماذا يقدم صانع السيرة الذاتية المجاني من AHADEX؟',
          paragraphs: [
            'يتيح لك صانع السيرة الذاتية من AHADEX تصميم سيرة ذاتية احترافية وتنزيلها بصيغة PDF مباشرة من متصفح الهاتف أو الحاسوب دون أي تسجيل أو قيود. بدلاً من البدء بحقول فارغة، تبدأ داخل معرض يضم ٢٠ قالباً مصمماً بعناية، يعرض كل منها نموذجاً متكاملاً بالصورة الشخصية والاسم وبيانات التواصل والملخص والخبرات والتعليم والمهارات والهوايات.',
            'بمجرد النقر على أي قالب، تظهر المعاينة الكاملة مع زري "رجوع" و"استخدام هذا القالب". وبعدها تختار مهنتك من بين ٢١ مهنة جاهزة (مثل كهربائي، دهان، سباك، سائق، ممرضة، معلم، محاسب، مهندس برمجيات) وتحدد لغة السيرة الذاتية المطلوبة (العربية RTL أو الإنجليزية أو البنغالية) دون تغيير لغة الموقع نفسه.',
          ],
          list: [
            '٢٠ قالباً متنوعاً تشمل تنسيقات ATS القياسية والأشرطة الجانبية والخط الزمني والبطاقات المرنة',
            '٢١ نموذج مهنة متكامل مع بيانات جاهزة إضافة إلى خيار البدء من نموذج فارغ مخصص',
            'اختيار مستقل للغة السيرة الذاتية يدعم الاتجاه من اليمين إلى اليسار (RTL) للغة العربية بدقة',
            'محرر متسلسل خطوة بخطوة: الاسم والصورة ثم الملخص والخبرة والتعليم والمهارات والهوايات',
            'حفظ تلقائي للمسودة داخل المتصفح عبر localStorage دون إرسال أي بيانات لخوادم خارجية',
            'تصدير حقيقي لملفات PDF بمقاسات A4 وUS Letter وUS Legal مباشرة على جهازك',
          ],
        },
        {
          heading: 'تجربة متوافقة مع الجوال من ٤ مراحل واضحة',
          paragraphs: [
            'يقوم معظم الباحثين عن عمل بإنشاء سيرهم الذاتية أو تحديثها عبر الهواتف الذكية. لذلك تبقى المعاينة المباشرة واضحة في أعلى الشاشة طوال وقت التعديل، بينما تظهر حقول الإدخال والأزرار الكبيرة المريحة للمس أسفلها خطوة تلو الأخرى.',
            'وعند الانتهاء، ينقلك زر "تصدير السيرة الذاتية" إلى صفحة خالية من التشتيت تعرض سيرتك المكتملة بالكامل مع أزرار إعداد الصفحة (A4 وLetter وLegal) وزر تنزيل PDF المباشر.',
          ],
        },
        {
          heading: 'نماذج مهن متخصصة للأعمال الحرفية والصحية والإدارية والتقنية',
          paragraphs: [
            'البدء بصياغة مهنية مناسبة لمجال عملك يوفّر الوقت ويرفع جودة السيرة الذاتية. عند اختيار مهنة مثل الكهربائي أو النجار أو الدهان أو السائق أو فني التكييف، يتم ملء المسمى الوظيفي والملخص ونقاط الخبرة والتراخيص والمهارات والهوايات فوراً باللغة التي تختارها للسيرة.',
            'كما يغطي الصانع التخصصات الطبية والتعليمية والمالية والهندسية والإدارية مثل التمريض، التدريس، المحاسبة، إدارة المبيعات، التصميم، وإدارة المشاريع بصياغة منظمة جاهزة للتخصيص الفوري.',
          ],
        },
        {
          heading: 'الخصوصية التامة والمعالجة المحلية داخل جهازك',
          paragraphs: [
            'تبقى معلوماتك الشخصية وأرقام التواصل وسجل العمل والصورة الشخصية محصورة داخل ذاكرة متصفحك. لا يتم رفع أي ملفات أو مسودات إلى خوادم خارجية ولا يتطلب الموقع إنشاء حساب أو تسجيل دخول.',
            'تعمل ميزة الحفظ التلقائي عبر localStorage لحماية عملك عند تحديث الصفحة، ويمكنك مسح المسودة وإعادتها للوضع الافتراضي في أي وقت عبر زر إعادة الضبط.',
          ],
        },
        {
          heading: 'قوالب ATS القياسية أم التصاميم ذات الشريط الجانبي؟',
          paragraphs: [
            'عند التقديم عبر بوابات الشركات الكبرى والأنظمة الآلية لفرز السير الذاتية (ATS)، تُعد القوالب ذات العمود الواحد مثل مانهاتن ATS وديبلومات كلين وأكسفورد سكولار الخيار الأمثل لأنها تبرز العناوين والتواريخ والمهارات بتسلسل واضح وسهل القراءة.',
            'أما عند إرسال السيرة الذاتية مباشرة عبر البريد الإلكتروني أو لمسؤولي التوظيف والشركات الإبداعية، فتمنحك تصاميم مثل أوبسيديان ريل وفيورد سلايت وكوبالت بانر وزيورخ تايم لاين توازناً بصرياً أنيقاً يجمع معلومات التواصل والهوايات بوضوح.',
          ],
        },
        {
          heading: 'دعم مقاسات الورق (A4 وLetter وLegal) ونصائح التصدير',
          paragraphs: [
            'يُعد مقاس A4 (210 × 297 مم) المعيار الرسمي في العالم العربي وأوروبا وآسيا، بينما يُستخدم مقاس Letter وLegal بكثرة في أمريكا الشمالية. اختيار المقاس من صفحة التصدير يضبط أبعاد السيرة وملف PDF الناتج بدقة متطابقة.',
            'نظراً لحفظ المسودات محلياً في متصفحك دون حسابات سحابية، فإن التعديلات تبقى على جهازك الحالي فقط. وإذا احتجت إلى إرفاق شهادات الخبرة أو تقليل حجم الملف، يمكنك استخدام أداتي دمج وضغط ملفات PDF في AHADEX.',
          ],
        },
        {
          heading: 'حل مشكلات منشئ السيرة الذاتية الشائعة',
          paragraphs: [
            'تتعلق معظم الأسئلة الشائعة بإمكانية تحديد النص في التصدير العربي والبنغالي، أو التحقق من الصورة الشخصية، أو استرجاع المسودات المحفوظة في المتصفح.',
            'تساعدك النقاط التالية على حل مشكلات التصدير والمسودات مباشرة من داخل متصفحك دون تعقيد.',
          ],
          list: [
            'تعذّر نسخ أو البحث في نص PDF العربي أو البنغالي: يصدّر الزر المباشر صفحات صورية عالية الدقة لضمان ترابط الحروف واتجاه RTL؛ وللحصول على نص ATS قابل للتحديد استخدم "طباعة / حفظ كـ PDF نصي قابل للبحث".',
            'رفض الصورة الشخصية عند الرفع: تأكد أن الملف بصيغة JPG أو PNG أو WebP حقيقية وبحجم أقل من 10 ميجابايت.',
            'عدم فتح المسودة السابقة تلقائياً: يبدأ الصانع بصفحة جديدة كل مرة، لذا استخدم قسم "الاستخدام الأخير" أعلى معرض القوالب لمتابعة أي مسودة سابقة أو حذفها.',
            'الحاجة لإرفاق الشهادات أو تقليص حجم الملف: ادمج الشهادات عبر أداة دمج PDF أو قلّل الحجم بأداة ضغط PDF.',
          ],
        },
      ],
      howItWorksHeading: 'خطوات إنشاء وتنزيل سيرتك الذاتية',
      howItWorks: [
        {
          step: 1,
          title: 'استعرض ٢٠ قالباً متكاملاً',
          body: 'ابدأ في معرض التصاميم حيث يعرض كل قالب نموذجاً كاملاً بالصورة والخبرة والمهارات والهوايات، واختر التصميم الأنسب لك.',
        },
        {
          step: 2,
          title: 'اختر المهنة ولغة السيرة الذاتية',
          body: 'اضغط "استخدام هذا القالب"، ثم حدد مهنتك واختر لغة السيرة الذاتية (العربية أو الإنجليزية أو البنغالية) واضغط التالي.',
        },
        {
          step: 3,
          title: 'عدّل الأقسام خطوة بخطوة',
          body: 'أدخل الاسم والصورة والملخص والخبرة العملية والتعليم والمهارات والهوايات مع متابعة المعاينة الحية في الأعلى.',
        },
        {
          step: 4,
          title: 'اضبط مقاس الصفحة وحمّل PDF',
          body: 'راجع النسخة النهائية، واختر A4 أو Letter أو Legal من إعدادات الصفحة ثم حمّل ملف PDF مباشرة.',
        },
      ],
      useCasesHeading: 'أبرز حالات الاستخدام',
      useCases: [
        {
          title: 'أصحاب المهن الفنية والحرفية واللوجستية',
          body: 'عرض الرخص المهنية وخبرات الصيانة والقيادة والبناء في قوالب واضحة وسريعة القراءة لمديري التوظيف.',
        },
        {
          title: 'التخصصات التقنية والمالية والإدارية',
          body: 'تقديم الإنجازات الرقمية والمهارات البرمجية والشهادات المهنية مثل PMP وACCA في تنسيقات ATS والخط الزمني.',
        },
        {
          title: 'التقديم السريع عبر الهاتف المحمول',
          body: 'تحرير سلس بفضل المعاينة العلوية الثابتة والأزرار الواسعة وتنزيل PDF بمقاس متوافق مع كل البوابات.',
        },
        {
          title: 'الخريجون الجدد والباحثون عن تغيير المسار',
          body: 'الاستفادة من النماذج الجاهزة لتنظيم التعليم والمشاريع والهوايات بصورة متناسقة ومقنعة.',
        },
      ],
      supportedFormatsHeading: 'التنسيقات المدعومة والقدرات الفنية',
      supportedFormatsHeaders: {
        component: 'المكون',
        specification: 'المواصفات',
        behavior: 'آلية العمل',
      },
      supportedFormats: [
        {
          name: 'مقاسات ملف PDF الناتج',
          spec: 'A4 (210×297 مم)، Letter، Legal',
          behavior:
            'ملف PDF الإنجليزي نص متجه قابل للتحديد؛ والعربي/البنغالي يصدر كصفحات صورية عالية الدقة (أو نص متجه عبر زر الطباعة)',
        },
        {
          name: 'الصورة الشخصية (اختيارية)',
          spec: 'JPG وPNG وWebP (حتى 10 MB)',
          behavior: 'تُعالج محلياً عبر HTML5 Canvas وتُحفظ داخل مسودتك المحلية',
        },
        {
          name: 'القوالب والمهن واللغات',
          spec: '٢٠ قالباً · ٢١ مهنة · ٣ لغات',
          behavior: 'تبديل ديناميكي للمهن واللغات مع حفظ تلقائي في المتصفح',
        },
      ],
      privacy: {
        heading: 'الخصوصية والتخزين المحلي في المتصفح',
        paragraphs: [
          'جميع بيانات السيرة الذاتية والصور المرفوعة والهوايات والمسودات المحفوظة وملفات PDF المصدرة تبقى حصراً على جهازك دون إرسال أي بيانات إلى أي خادم خارجي.',
          'بما أن AHADEX Tools لا يتطلب حسابات مستخدمين أو قواعد بيانات سحابية، فأنت تتحكم بالكامل في مسودتك ويمكنك مسحها في أي لحظة.',
        ],
      },
      limitations: {
        heading: 'ملاحظات التوافق والحدود العملية',
        list: [
          'تُحفظ المسودات التلقائية داخل localStorage في متصفحك الحالي على نفس الجهاز ولا تتم مزامنتها سحابياً.',
          'الحد الأقصى لحجم الصورة الشخصية هو 10 ميجابايت لضمان خفة حجم ملف PDF النهائي عند رفعه لبوابات التوظيف.',
          'تُصدَّر السير الإنجليزية عبر زر التنزيل المباشر بنصوص متجهة قابلة للتحديد. أما عند اختيار العربية أو البنغالية، فيُنشئ زر التنزيل المباشر صفحات PNG عالية الدقة داخل ملف PDF لضمان سلامة ترابط الحروف واتجاه RTL محلياً—لذا لا يكون النص في ذلك الملف قابلاً للتحديد أو البحث. للحصول على PDF نصي قابل للتحديد لأنظمة ATS، استخدم زر "طباعة / حفظ كـ PDF نصي قابل للبحث".',
          'عند زيادة طول الخبرة العملية أو التعليم، يضيف المحرك صفحات إضافية تلقائياً وفق مقاس A4 أو Letter أو Legal المختار.',
        ],
      },
      faqHeading: 'الأسئلة الشائعة',
      faq: [
        {
          question: 'هل صانع السيرة الذاتية مجاني بالكامل دون رسوم مخفية؟',
          answer:
            'نعم، جميع القوالب العشرين ونماذج المهن الـ ٢١ وإضافة الهوايات والحفظ التلقائي وتصدير PDF بمقاس A4 وLetter وLegal مجانية بالكامل ودون علامات مائية.',
        },
        {
          question:
            'هل يمكنني إنشاء وتنزيل السيرة الذاتية باللغة العربية أو البنغالية أو الإنجليزية؟',
          answer:
            'نعم، بعد اختيار القالب يمكنك تحديد اللغة العربية (RTL) أو الإنجليزية أو البنغالية. يصدر زر التنزيل المباشر السير العربية والبنغالية كصفحات صورية عالية الدقة (غير قابلة للتحديد) لضمان دقة التشكيل واتجاه RTL؛ وللحصول على ملف PDF نصي قابل للتحديد والبحث لأنظمة ATS، اضغط على زر "طباعة / حفظ كـ PDF نصي قابل للبحث" في الصفحة النهائية واختر الحفظ كـ PDF.',
        },
        {
          question: 'هل تغيير لغة السيرة الذاتية يغيّر لغة الموقع بالكامل؟',
          answer:
            'لا، خيار لغة السيرة داخل الأداة يغير لغة ومحاذاة السيرة الذاتية وملف PDF فقط، بينما يمكنك تغيير لغة الموقع من زر اللغة في الشريط العلوي.',
        },
        {
          question: 'هل تُرفع بياناتي أو صورتي إلى أي خادم؟',
          answer:
            'لا مطلقاً. تتم كافة عمليات المعاينة والتعديل وتوليد ملف PDF محلياً داخل متصفحك على جهازك فقط.',
        },
        {
          question: 'لماذا تعرض القوالب العشرون بيانات مكتملة عند فتح الصفحة؟',
          answer:
            'لأن معاينة التصميم ببيانات كاملة تشمل الصورة والخبرة والمهارات والهوايات تساعدك على تقييم التوازن البصري بوضوح قبل اختيار القالب وتعديله ببياناتك.',
        },
        {
          question: 'ما هي مقاسات الورق المتاحة عند التنزيل؟',
          answer:
            'يمكنك الاختيار بين A4 وUS Letter وUS Legal من قسم إعدادات الصفحة أسفل السيرة المكتملة قبل الضغط على تنزيل PDF.',
        },
        {
          question: 'هل تحفظ بياناتي إذا قمت بتحديث الصفحة؟',
          answer:
            'نعم، يحفظ المتصفح مسودتك وقالبك ولغتك المختارة تلقائياً بعد كل تعديل، ويمكنك تصفيرها في أي وقت بزر إعادة الضبط.',
        },
        {
          question: 'هل يمكنني إضافة عدة وظائف سابقة وهوايات متعددة في السيرة الذاتية؟',
          answer:
            'نعم، يتيح لك المحرر المتدرج أسفل المعاينة تعديل وإضافة عدة خبرات عمل وشهادات دراسية ومهارات ولغات وهوايات بسهولة تامة.',
        },
        {
          question: 'هل رفع الصورة الشخصية إلزامي لإنشاء السيرة الذاتية؟',
          answer:
            'لا، الصورة الشخصية اختيارية تماماً. يمكنك رفع صورتك إذا كان التقديم يتطلبها، أو إزالتها بضغطة واحدة لإنشاء سيرة ذاتية بدون صورة.',
        },
        {
          question: 'هل يمكنني دمج الشهادات مع السيرة الذاتية أو ضغط حجم ملف PDF؟',
          answer:
            'نعم، بعد تنزيل سيرتك الذاتية يمكنك استخدام أداة دمج ملفات PDF لإرفاق شهاداتك أو أداة ضغط ملفات PDF لتقليل الحجم.',
        },
      ],
      referencesHeading: 'المراجع والمعايير الفنية',
      references: [
        {
          label: 'مواصفة مستندات PDF القياسية ISO 32000-1',
          url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
          note: 'المعيار الدولي لأبعاد صفحات A4 وLetter وLegal وهيكلة مستندات PDF.',
        },
        {
          label: 'مبادئ إمكانية الوصول للويب W3C WCAG 2.2',
          url: 'https://www.w3.org/TR/WCAG22/',
          note: 'إرشادات وضوح النصوص وأحجام أزرار اللمس على الجوال.',
        },
        {
          label: 'توثيق MDN لواجهتي Web Storage وBlob API',
          url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage',
          note: 'تقنيات المتصفح للحفظ المحلي التلقائي وتنزيل الملفات دون خادم.',
        },
      ],
      relatedWorkflowsHeading: 'أدوات AHADEX ذات الصلة',
      internalLinks: [
        { label: 'دمج ملفات PDF', path: '/merge-pdf/' },
        { label: 'ضغط ملفات PDF', path: '/pdf-compressor/' },
        { label: 'تغيير حجم الصور', path: '/image-resizer/' },
        { label: 'جميع أدوات AHADEX', path: '/' },
      ],
    },
    schema: {
      name: manifest.locales?.ar?.title ?? manifest.title,
      description: manifest.locales?.ar?.description ?? manifest.description,
      browserRequirements:
        'يتطلب متصفحاً حديثاً يدعم JavaScript وHTML5 Canvas وWeb Storage وتنزيل ملفات Blob.',
      featureList: [
        '٢٠ قالب سيرة ذاتية بنماذج كاملة بالعربية والإنجليزية والبنغالية',
        'اختيار مستقل للغة السيرة الذاتية يدعم العربية RTL والإنجليزية والبنغالية',
        '٢١ مهنة جاهزة تشمل الكهربائي والدهان والسائق والممرضة والمعلم ومهندس البرمجيات',
        'محرر متدرج بمعاينة علوية فورية للاسم والصورة والملخص والخبرة والتعليم والمهارات والهوايات',
        'حفظ محلي تلقائي في المتصفح دون رفع للخوادم أو علامات مائية',
        'تصدير فوري بصيغة PDF بمقاسات A4 وUS Letter وUS Legal',
      ],
      breadcrumbHome: 'الرئيسية',
      breadcrumbTool: manifest.locales?.ar?.shortName ?? 'صانع السيرة الذاتية',
    },
  },
};
