/**
 * Localized dictionaries (en, bn, ar) strictly scoped to the CV Maker tool.
 * Covers Hero, Wizard, 20 Template labels, CV Document sheet headings,
 * 4-Stage Tool workspace UI, Step-by-Step Editor, Editorial Content, FAQ, and Schema.
 */

import type { AppLocale } from '../../i18n/config';
import type { GuideStepCopy } from './components/CvStepGuide';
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
    readonly pageFormatLabel: string;
    readonly downloadBtn: string;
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
      readonly setup: { readonly label: string; readonly shortLabel: string };
      readonly photo: { readonly label: string; readonly shortLabel: string };
      readonly personal: { readonly label: string; readonly shortLabel: string };
      readonly summary: { readonly label: string; readonly shortLabel: string };
      readonly experience: { readonly label: string; readonly shortLabel: string };
      readonly education: { readonly label: string; readonly shortLabel: string };
      readonly skills: { readonly label: string; readonly shortLabel: string };
      readonly hobbies: { readonly label: string; readonly shortLabel: string };
    };
    readonly setupStepTitle: string;
    readonly setupStepSubtitle: string;
    readonly photoStepTitle: string;
    readonly photoStepSubtitleSlot: string;
    readonly photoStepSubtitleOptional: string;
    readonly selectPhotoBtn: string;
    readonly changePhotoBtn: string;
    readonly adjustPhotoBtn: string;
    readonly adjustSectionTitle: string;
    readonly placementModeLabel: string;
    readonly placementSlotBtn: string;
    readonly placementCustomBtn: string;
    readonly moveUpBtn: string;
    readonly moveDownBtn: string;
    readonly moveLeftBtn: string;
    readonly moveRightBtn: string;
    readonly zoomInBtn: string;
    readonly zoomOutBtn: string;
    readonly resetPositionBtn: string;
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
    readonly backBtn: string;
    readonly nextBtn: string;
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
  readonly visualGuide: {
    readonly heading: string;
    readonly intro: string;
    readonly steps: readonly GuideStepCopy[];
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
      pageFormatLabel: 'Page Format',
      downloadBtn: 'Download',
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
        setup: { label: '1. Profession & Language', shortLabel: 'Profession' },
        photo: { label: '2. Photo', shortLabel: 'Photo' },
        personal: { label: '3. Personal Details', shortLabel: 'Personal' },
        summary: { label: '4. Summary', shortLabel: 'Summary' },
        experience: { label: '5. Experience', shortLabel: 'Experience' },
        education: { label: '6. Education', shortLabel: 'Education' },
        skills: { label: '7. Skills', shortLabel: 'Skills' },
        hobbies: { label: '8. Hobbies', shortLabel: 'Hobbies' },
      },
      setupStepTitle: 'Choose Profession & CV Language',
      setupStepSubtitle:
        'Select your profession and CV output language to update the live CV preview immediately.',
      photoStepTitle: 'Profile Photo',
      photoStepSubtitleSlot:
        'This template includes a portrait frame. Select your photo, then adjust how it sits in the frame.',
      photoStepSubtitleOptional:
        'Photo is optional on this clean template. Select a photo if you want one, then position it anywhere on your CV.',
      selectPhotoBtn: 'Select Photo',
      changePhotoBtn: 'Change Photo',
      adjustPhotoBtn: 'Adjust Photo Position',
      adjustSectionTitle: 'Adjust Photo',
      placementModeLabel: 'Placement Mode',
      placementSlotBtn: 'Template Slot',
      placementCustomBtn: 'Move Anywhere on CV',
      moveUpBtn: 'Up',
      moveDownBtn: 'Down',
      moveLeftBtn: 'Left',
      moveRightBtn: 'Right',
      zoomInBtn: 'Zoom +',
      zoomOutBtn: 'Zoom -',
      resetPositionBtn: 'Reset',
      personalTitle: 'Personal Information',
      personalSubtitle:
        'Update your name, job title, and contact details and watch the live CV preview update immediately.',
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
      removePhoto: 'Remove Photo',
      useDemoAvatar: 'Use Demo Avatar',
      summaryTitle: 'Professional Summary',
      summarySubtitleTemplate:
        'Starter summary tailored for {title}. Edit freely or tap an achievement idea below to append.',
      restoreStarterTemplate: 'Restore {title} Starter',
      summaryFieldLabel: 'Summary Statement',
      summaryPlaceholder: 'Summarize your core experience, licenses, and key achievements...',
      quickIdeasLabel: 'Quick achievement ideas (tap to append)',
      experienceTitle: 'Work Experience',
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
      educationTitle: 'Education, Schools & Trade Training',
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
      skillsTitle: 'Skills, Languages & Trade Licenses',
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
      hobbiesTitle: 'Hobbies & Personal Interests',
      hobbiesSubtitle:
        'Add hobbies or volunteer interests that showcase teamwork, focus, and personality.',
      hobbyFieldLabel: 'Hobby / Interest ({count}/{max})',
      newHobbyPlaceholder: 'e.g., Woodworking, Cycling, Community Volunteering',
      addHobbyBtn: 'Add Hobby',
      removeHobbyAriaTemplate: 'Remove hobby {item}',
      suggestedForTemplate: 'Suggested for {title}:',
      backBtn: 'Back',
      nextBtn: 'Next',
      previousStepBtn: 'Back',
      stepProgressTemplate: 'Step {current} of {total}',
      nextStepTemplate: 'Next',
      allStepsReady: 'All Steps Complete',
      exportCardTitle: 'Ready to export your finished CV?',
      exportCardSubtitle:
        'Choose your Page Format (A4, Letter, Legal), filename, print, or download PDF.',
      exportCvBtn: 'Export Your CV',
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
    visualGuide: {
      heading: 'How to Use AHADEX CV Maker: Complete Visual Step-by-Step Guide',
      intro:
        'Follow this illustrated walkthrough from start to finish. Each real interface preview marks exact buttons, selectors, and live-preview areas with numbered arrows so anyone—on mobile or desktop—can craft and download a polished CV in minutes.',
      steps: [
        {
          stepNumber: 1,
          title: 'Choose from 20 Ready-Made CV Templates (Gallery View)',
          caption:
            'Stage 1 shows 20 complete demo CV designs. Click any card—portrait sidebar or clean ATS layout—to open a full preview.',
          alt: 'CV Maker template gallery showing Obsidian Rail, Zurich Timeline, and 18 additional ready-made demo templates with numbered guide arrows',
          summary:
            'When CV Maker opens, you immediately see 20 distinct layouts filled with real sample content (contact info, experience, skills, and hobbies) instead of blank forms. If you previously worked on drafts in this browser, a Recent Use bar also appears at the top so you can resume older CVs in one tap without losing past files.',
          proTipLabel: 'Which template should you pick',
          proTip:
            'Choose clean single-column templates such as Manhattan ATS, Diplomat Clean, or Monogram Noir when applying through corporate ATS portals (no portrait required by default). Choose visual sidebar or timeline cards like Obsidian Rail, Cobalt Banner, or Zurich Timeline for direct applications, hospitality, trades, or creative studios.',
          callouts: [
            {
              id: 'sidebar-template',
              pointerLabel: 'Sidebar & Portrait Layouts',
              explanation:
                'Templates like Obsidian Rail display a dedicated frame for your portrait alongside compact contact details and core skills.',
            },
            {
              id: 'timeline-template',
              pointerLabel: 'Click Any Card to Preview',
              explanation:
                'Clicking Zurich Timeline—or any of the 20 cards—opens an enlarged demo sheet where you inspect spacing before editing.',
            },
          ],
        },
        {
          stepNumber: 2,
          title: 'Inspect the Ready-Made Full Sheet & Click "Use This Template"',
          caption:
            'Stage 2 displays a clear full-size CV sheet with two simple controls at the bottom: Back to 20 Templates and Use This Template.',
          alt: 'Full-page CV preview of Zurich Timeline showing Back to 20 Templates and Use This Template buttons marked with numbered arrows',
          summary:
            'Before committing to a layout, inspect typography sizing, section dividers, and paper proportions on the ready-made CV demo. Nothing is locked behind sign-ups—you can compare as many templates as you want in seconds.',
          proTipLabel: 'Quick comparison tip',
          proTip:
            'Use Back to 20 Templates if the heading alignment or sidebar balance does not match your job field, or tap Use This Template to enter the live side-by-side studio immediately.',
          callouts: [
            {
              id: 'back-gallery',
              pointerLabel: 'Back to 20 Templates',
              explanation:
                'Returns cleanly to the full 20-template gallery without overwriting any saved Recent Use CVs.',
            },
            {
              id: 'use-template',
              pointerLabel: 'Use This Template',
              explanation:
                'Confirms this design and opens the live split editor directly on Step 1 (Profession & CV Output Language).',
            },
          ],
        },
        {
          stepNumber: 3,
          title: 'Step 1 of 8 — Select Profession (21 Roles) & CV Output Language',
          caption:
            'Inside the split editor, live CV sheet stays visible (left on desktop, top on mobile) while Step 1 sets Profession and CV Language.',
          alt: 'Split CV Maker editor Step 1 highlighting the Profession dropdown, CV Output Language selector, and Next button next to the live CV preview',
          summary:
            'Instead of staring at empty sections, choose your closest occupation—such as Electrician, Painter, Plumber, Driver, Nurse, Teacher, Accountant, or Software Engineer—or pick Custom Blank. The live preview updates headline, summary, sample job bullets, trade certifications, skills, and hobbies automatically.',
          proTipLabel: 'Website language vs. CV language',
          proTip:
            'Changing CV Output Language converts the resume itself to English, বাংলা (Bengali), or العربية (Arabic RTL) while keeping all menus and buttons on the page in your preferred website language.',
          callouts: [
            {
              id: 'choose-profession',
              pointerLabel: 'Pick Profession (21 Starters)',
              explanation:
                'Selecting Painter or any trade swaps sample titles, bullet points, and domain skills inside the live CV immediately.',
            },
            {
              id: 'choose-language',
              pointerLabel: 'CV Output Language',
              explanation:
                'Switch the CV sheet independently between English LTR, বাংলা LTR, and العربية RTL layout orientation.',
            },
            {
              id: 'next-to-photo',
              pointerLabel: 'Next Button (Step 2)',
              explanation:
                'Moves cleanly from setup to the Profile Photo step—no clutter tabs or hidden popups.',
            },
          ],
        },
        {
          stepNumber: 4,
          title: 'Step 2 of 8 — Select Photo & Move/Zoom Anywhere on the CV',
          caption:
            'Initially only Select Photo is shown. Once you pick an image, full framing arrows, zoom, and Move Anywhere controls unlock automatically.',
          alt: 'Step 2 Profile Photo panel showing Select Photo button, Move Anywhere on CV controls, live floating portrait on the CV sheet, and Next button',
          summary:
            'All uploaded photos are resized locally inside your browser canvas (JPG, PNG, or WebP up to 10 MB) and never touch any upload server. After selecting your headshot, fine-tune framing inside the template frame—or switch to Move Anywhere on CV to position it freely on any corner, including clean ATS templates without a built-in photo slot.',
          proTipLabel: 'ATS & photo privacy note',
          proTip:
            'For photo-optional ATS layouts (Manhattan ATS, Diplomat Clean, Monogram Noir, Saffron Ribbon), no placeholder avatar appears until you upload one—keeping clean applications clean unless you explicitly place your photo.',
          callouts: [
            {
              id: 'select-photo',
              pointerLabel: 'Select or Change Photo',
              explanation:
                'On a laptop or desktop, click here to browse your Pictures or Downloads folder for a clear front-facing headshot (JPG, PNG, or WebP up to 10 MB). On Android or iPhone, tap to pick a photo from your Gallery, Photo Library, or Files app. Cropping and resizing run 100% locally in browser memory—your portrait is never uploaded to any server.',
            },
            {
              id: 'move-anywhere',
              pointerLabel: 'Move Anywhere + Arrows',
              explanation:
                'Unlocked after photo upload: toggle free CV placement and use Up, Down, Left, Right, and Zoom +/- buttons.',
            },
            {
              id: 'live-portrait',
              pointerLabel: 'Instant Visual Check',
              explanation:
                'Verify exact portrait alignment directly on the live CV sheet before tapping Next to enter Personal Information.',
            },
          ],
        },
        {
          stepNumber: 5,
          title: 'Steps 3 & 4 of 8 — Edit Personal Details & Professional Summary Live',
          caption:
            'Every keystroke inside Full Name, Headline, Contact fields, or Summary reflects instantaneously in the live CV preview.',
          alt: 'Split CV Maker Step 3 Personal Details form showing Full Name input syncing live into the top header of the CV preview',
          summary:
            'Replace the sample contact header with your authentic Full Name, Headline, Email, Phone, City/Country, and Portfolio or LinkedIn URL. On Step 4 (Summary), customize the role starter paragraph or tap one-click Quick Ideas phrases to highlight safety compliance, years of experience, or leadership metrics.',
          proTipLabel: 'Recruiter scanning tip',
          proTip:
            'Keep your headline under 8 words with exact job title clarity (for example, "Licensed Commercial Electrician — OSHA 30") so hiring managers grasp your seniority in 3 seconds.',
          callouts: [
            {
              id: 'edit-name-contact',
              pointerLabel: 'Edit Name & Contact Fields',
              explanation:
                'Type your full name, headline, phone, email, and city; invalid characters are safely sanitized on export.',
            },
            {
              id: 'live-sync-sheet',
              pointerLabel: 'Real-Time Live Sheet Sync',
              explanation:
                'Watch line wrapping, header spacing, and typography balance update immediately without page reloads.',
            },
          ],
        },
        {
          stepNumber: 6,
          title: 'Steps 5 & 6 of 8 — Customize Work Experience & Education',
          caption:
            'Manage chronological Work History cards, add measurable highlight bullets, and update Degrees or Trade Certificates in Steps 5 and 6.',
          alt: 'CV Maker Step 5 Work Experience editor highlighting Add Work Experience button and Add Bullet controls',
          summary:
            'Add multiple previous positions, edit dates cleanly, and break duties into short bullet statements that describe real tools, inspections, or revenue outcomes. On Step 6 (Education), include university degrees, vocational diplomas, or trade training institutes with graduation years.',
          proTipLabel: 'Writing stronger bullets',
          proTip:
            'Lead each bullet with an action verb plus measurable scope (such as "Completed 40+ commercial panel upgrades with 100% NEC inspection pass rate") instead of generic job descriptions.',
          callouts: [
            {
              id: 'add-experience',
              pointerLabel: '+ Add Work Experience',
              explanation:
                'Insert a new employment card (up to 15 roles); multi-page PDF pagination automatically splits long histories cleanly.',
            },
            {
              id: 'add-bullet',
              pointerLabel: '+ Add Bullet Point',
              explanation:
                'Append concise achievement lines under any job entry, or use Back anytime to refine earlier sections.',
            },
          ],
        },
        {
          stepNumber: 7,
          title: 'Steps 7 & 8 of 8 — Finalize Skills, Languages & Hobbies -> Export Your CV',
          caption:
            'Curate core technical skills, spoken languages, certifications, and personal hobbies, then click Export Your CV on the final step.',
          alt: 'Step 8 Hobbies & Interests panel highlighting the hobby input field and primary Export Your CV button',
          summary:
            'Step 7 lets you add or remove core skill tags, known languages, and trade licenses/certifications. Step 8 adds relevant Hobbies & Interests—either by typing custom interests or clicking one-tap suggestions tailored to your selected profession—before opening the dedicated Export stage.',
          proTipLabel: 'Browser auto-save protection',
          proTip:
            'Every edit across all 8 steps is stored automatically inside your browser localStorage, so accidental refreshes never erase your CV progress.',
          callouts: [
            {
              id: 'add-hobby',
              pointerLabel: 'Add Hobbies & Skills',
              explanation:
                'Type custom hobbies or click profession-matched suggestions below the input to personalize your CV footer.',
            },
            {
              id: 'export-cv-cta',
              pointerLabel: 'Export Your CV Button',
              explanation:
                'Replaces Next on Step 8 and opens Stage 4 for distraction-free paper setup and local PDF download.',
            },
          ],
        },
        {
          stepNumber: 8,
          title: 'Final Stage — Select Page Format (A4 / Letter / Legal), Filename & Download PDF',
          caption:
            'Review the finished document side-by-side with Page Format buttons, custom PDF Filename input, Download, and Print / Save Searchable PDF.',
          alt: 'CV Maker Final Export screen showing A4/Letter/Legal Page Format buttons, PDF Filename input, Download button, and Print option',
          summary:
            'On the final screen, inspect your entire CV margins cleanly, pick the paper dimension expected in your target country (A4 for UK/Europe/Middle East/Asia, Letter or Legal for US/Canada), set a professional filename (for example samir-hasan-cv), and click Download.',
          proTipLabel: 'Vector ATS PDF vs. Bengali/Arabic Print PDF',
          proTip:
            'English 1-click Download exports selectable vector PDFs parsed cleanly by ATS portals. For Bengali or Arabic, 1-click Download produces high-DPI pixel-exact script pages, while clicking Print / Save Searchable PDF generates selectable Unicode text PDFs via your browser.',
          callouts: [
            {
              id: 'choose-page-format',
              pointerLabel: 'Page Format (A4 / Letter / Legal)',
              explanation:
                'Updates both the preview paper aspect ratio and the exact PDF page geometry in points.',
            },
            {
              id: 'set-pdf-filename',
              pointerLabel: 'Custom PDF Filename',
              explanation:
                'Set a clean job-application filename before exporting; disallowed path characters are sanitized automatically.',
            },
            {
              id: 'download-or-print',
              pointerLabel: 'Download & Print Options',
              explanation:
                'Click Download to save your watermark-free PDF straight to your Downloads folder on Windows/Mac or your Files app on Android/iPhone. On English CVs, 1-click Download exports a selectable ATS-friendly vector PDF; for Bengali or Arabic CVs, use Print / Save Searchable PDF whenever a portal needs selectable Unicode text.',
            },
          ],
        },
      ],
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
      pageFormatLabel: 'পেজ ফরম্যাট',
      downloadBtn: 'ডাউনলোড',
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
        setup: { label: '১. পেশা ও ভাষা', shortLabel: 'পেশা ও ভাষা' },
        photo: { label: '২. ছবি', shortLabel: 'ছবি' },
        personal: { label: '৩. ব্যক্তিগত তথ্য', shortLabel: 'ব্যক্তিগত তথ্য' },
        summary: { label: '৪. সারসংক্ষেপ', shortLabel: 'সারসংক্ষেপ' },
        experience: { label: '৫. অভিজ্ঞতা', shortLabel: 'অভিজ্ঞতা' },
        education: { label: '৬. শিক্ষা', shortLabel: 'শিক্ষা' },
        skills: { label: '৭. দক্ষতা', shortLabel: 'দক্ষতা' },
        hobbies: { label: '৮. শখ ও আগ্রহ', shortLabel: 'শখ ও আগ্রহ' },
      },
      setupStepTitle: 'পেশা ও CV-এর ভাষা নির্বাচন করুন',
      setupStepSubtitle: 'আপনার পেশা এবং CV ভাষা বেছে নিন—লাইভ প্রিভিউ সাথে সাথেই পরিবর্তিত হবে।',
      photoStepTitle: 'প্রোফাইল ছবি',
      photoStepSubtitleSlot:
        'এই টেমপ্লেটে নির্ধারিত ছবির ফ্রেম রয়েছে। ছবি নির্বাচন করার পর প্রয়োজনমতো ফ্রেম ও অবস্থান ঠিক করুন।',
      photoStepSubtitleOptional:
        'এই পরিচ্ছন্ন টেমপ্লেটে ছবি ঐচ্ছিক। চাইলে ছবি নির্বাচন করে CV-এর যেকোনো পছন্দের জায়গায় সরিয়ে বসাতে পারবেন।',
      selectPhotoBtn: 'ছবি নির্বাচন করুন',
      changePhotoBtn: 'ছবি বদলান',
      adjustPhotoBtn: 'ছবির অবস্থান ঠিক করুন',
      adjustSectionTitle: 'ছবি এডজাস্ট করুন',
      placementModeLabel: 'বসানোর ধরন',
      placementSlotBtn: 'টেমপ্লেট স্লট',
      placementCustomBtn: 'CV-এর যেকোনো জায়গায় সরান',
      moveUpBtn: 'উপরে',
      moveDownBtn: 'নিচে',
      moveLeftBtn: 'বামে',
      moveRightBtn: 'ডানে',
      zoomInBtn: 'জুম +',
      zoomOutBtn: 'জুম -',
      resetPositionBtn: 'রিসেট',
      personalTitle: 'ব্যক্তিগত তথ্য',
      personalSubtitle:
        'আপনার নাম, পদবি ও যোগাযোগের তথ্য লিখুন—লাইভ প্রিভিউতে সাথে সাথেই পরিবর্তন দেখা যাবে।',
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
      summaryTitle: 'পেশাগত সারসংক্ষেপ',
      summarySubtitleTemplate:
        '{title} পেশার জন্য প্রস্তুত সারসংক্ষেপ। নিজের মতো এডিট করুন অথবা নিচের আইডিয়া যোগ করুন।',
      restoreStarterTemplate: '{title} নমুনা ফিরিয়ে আনুন',
      summaryFieldLabel: 'সারসংক্ষেপ বিবরণ',
      summaryPlaceholder: 'আপনার কাজের অভিজ্ঞতা, লাইসেন্স ও মূল সাফল্য সংক্ষেপে লিখুন...',
      quickIdeasLabel: 'দ্রুত যোগ করার বাক্য (ট্যাপ করুন)',
      experienceTitle: 'কর্মঅভিজ্ঞতা',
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
      educationTitle: 'শিক্ষাগত যোগ্যতা ও প্রশিক্ষণ',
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
      skillsTitle: 'দক্ষতা, ভাষা ও পেশাগত সনদ',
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
      hobbiesTitle: 'শখ ও ব্যক্তিগত আগ্রহ',
      hobbiesSubtitle: 'আপনার শখ ও স্বেচ্ছাসেবী আগ্রহ যুক্ত করুন যা কাজের বাইরে আপনার ব্যক্তিত্ব তুলে ধরে।',
      hobbyFieldLabel: 'শখ / আগ্রহ ({count}/{max})',
      newHobbyPlaceholder: 'যেমন: বাগান করা, সাইক্লিং, বই পড়া',
      addHobbyBtn: 'শখ যোগ করুন',
      removeHobbyAriaTemplate: 'শখ {item} মুছুন',
      suggestedForTemplate: '{title}-এর জন্য প্রস্তাবিত শখ:',
      backBtn: 'পেছনে',
      nextBtn: 'পরবর্তী',
      previousStepBtn: 'পেছনে',
      stepProgressTemplate: 'ধাপ {current} / {total}',
      nextStepTemplate: 'পরবর্তী',
      allStepsReady: 'সকল ধাপ সম্পন্ন',
      exportCardTitle: 'আপনার সম্পূর্ণ CV কি প্রস্তুত?',
      exportCardSubtitle:
        'পেজ ফরম্যাট (A4, Letter, Legal), ফাইলের নাম, প্রিন্ট ও PDF ডাউনলোড করতে এগিয়ে যান।',
      exportCvBtn: 'আপনার CV এক্সপোর্ট করুন',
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
    visualGuide: {
      heading: 'ছবিসহ ধাপে ধাপে নির্দেশিকা: কীভাবে AHADEX CV মেকার ব্যবহার করবেন',
      intro:
        'শুরু থেকে PDF ডাউনলোড পর্যন্ত প্রতিটি ধাপ নিচের বাস্তব স্ক্রিনশট ও লাল তীর চিহ্ন দেখে সহজে শিখে নিন। প্রতিটি বাটন, ছবি সমন্বয় এবং ভাষা পরিবর্তনের কাজ পরিষ্কারভাবে ব্যাখ্যা করা হয়েছে।',
      steps: [
        {
          stepNumber: 1,
          title: 'ধাপ ১: ২০টি তৈরি CV টেমপ্লেট থেকে আপনার পছন্দের ডিজাইন বাছাই করুন',
          caption:
            'প্রথম স্ক্রিনে সম্পূর্ণ নমুনা তথ্যসহ ২০টি আলাদা টেমপ্লেট থাকে। যেকোনো কার্ডে ক্লিক করলেই বড় প্রিভিউ খুলবে।',
          alt: 'CV মেকারের ২০টি প্রস্তুত টেমপ্লেট গ্যালারি যেখানে নম্বরযুক্ত লাল তীর দিয়ে টেমপ্লেট কার্ড চিহ্নিত করা হয়েছে',
          summary:
            'টুলটি খোলার সাথে সাথেই আপনি ফাঁকা ফর্মের বদলে বাস্তব নাম, অভিজ্ঞতা, দক্ষতা ও ছবিসহ ২০টি সম্পূর্ণ ডেমো CV দেখতে পাবেন। আপনি আগে এই ব্রাউজারে কোনো CV তৈরি করে থাকলে উপরের Recent Use অংশ থেকে এক ক্লিকেই আগের কাজ আবার শুরু করতে পারবেন।',
          proTipLabel: 'কোন টেমপ্লেট বেছে নেবেন',
          proTip:
            'কর্পোরেট বা অনলাইন ATS পোর্টালে আবেদনের জন্য Manhattan ATS, Diplomat Clean বা Monogram Noir-এর মতো এক-কলাম ডিজাইন ভালো। আর সরাসরি সিভি জমা, টেকনিক্যাল ট্রেড, হসপিটালিটি বা প্রবাসী চাকরির জন্য Obsidian Rail বা Zurich Timeline-এর মতো ভিজ্যুয়াল টেমপ্লেট চমৎকার।',
          callouts: [
            {
              id: 'sidebar-template',
              pointerLabel: 'সাইডবার ও ছবিসহ ডিজাইন',
              explanation:
                'Obsidian Rail-এর মতো কার্ডগুলোতে প্রোফাইল ছবি, যোগাযোগের তথ্য ও দক্ষতার জন্য আলাদা সাইডবার থাকে।',
            },
            {
              id: 'timeline-template',
              pointerLabel: 'যেকোনো কার্ডে ক্লিক করুন',
              explanation:
                'Zurich Timeline বা পছন্দের যেকোনো কার্ডে ট্যাপ করলে পরবর্তী স্ক্রিনে পূর্ণ মাপের ডেমো CV দেখা যাবে।',
            },
          ],
        },
        {
          stepNumber: 2,
          title: 'ধাপ ২: সম্পূর্ণ CV প্রিভিউ দেখুন এবং "এই টেমপ্লেট ব্যবহার করুন" চাপুন',
          caption:
            'দ্বিতীয় পর্দায় নির্বাচিত টেমপ্লেটের পূর্ণ আকারের ডেমো ও নিচে দুটি সহজ বাটন (ফিরে যান ও ব্যবহার করুন) থাকে।',
          alt: 'Zurich Timeline টেমপ্লেটের পূর্ণ স্ক্রিন প্রিভিউ যেখানে ফিরে যান এবং ব্যবহার করুন বাটন চিহ্নিত করা আছে',
          summary:
            'সম্পাদনা শুরু করার আগে ফন্টের আকার, লাইন স্পেসিং ও ডিজাইনের ভারসাম্য ভালোভাবে দেখে নিন। কোনো লগইন ছাড়াই আপনি ইচ্ছামতো একাধিক টেমপ্লেট ঘুরিয়ে দেখতে পারবেন।',
          proTipLabel: 'দ্রুত তুলনা টিপস',
          proTip:
            'লেআউট পছন্দ না হলে "২০টি টেমপ্লেটে ফিরুন" চাপুন; এতে আপনার পুরোনো সংরক্ষিত Recent Use ড্রাফটের কোনো ক্ষতি হবে না। আর পছন্দ হলে "এই টেমপ্লেট ব্যবহার করুন" বাটনে ক্লিক করুন।',
          callouts: [
            {
              id: 'back-gallery',
              pointerLabel: '২০টি টেমপ্লেটে ফিরুন',
              explanation: 'আগের সব ২০টি ডিজাইনের তালিকায় নিরাপদে ফিরে যেতে এই বাটনটি ব্যবহার করুন।',
            },
            {
              id: 'use-template',
              pointerLabel: 'এই টেমপ্লেট ব্যবহার করুন',
              explanation:
                'ডিজাইন চূড়ান্ত করে সরাসরি লাইভ প্রিভিউ এডিটরের ধাপ ১-এ (পেশা ও ভাষা নির্বাচন) নিয়ে যাবে।',
            },
          ],
        },
        {
          stepNumber: 3,
          title: 'ধাপ ৩ (এডিটর ১/৮): পেশা (২১টি ভূমিকা) ও CV-এর ভাষা নির্বাচন করুন',
          caption:
            'কম্পিউটারে বাম পাশে (এবং মোবাইলে উপরে) লাইভ CV রেখে ডান/নিচের প্যানেল থেকে পেশা ও CV-এর ভাষা সেট করুন।',
          alt: 'CV মেকারের স্প্লিট এডিটরের প্রথম ধাপে পেশা তালিকা, CV ভাষা নির্বাচন ও পরবর্তী বাটন চিহ্নিত স্ক্রিনশট',
          summary:
            'নিজে সব লিখতে না চাইলে ইলেকট্রিশিয়ান, পেইন্টার, প্লাম্বার, ড্রাইভার, নার্স, শিক্ষক, অ্যাকাউন্ট্যান্ট বা সফটওয়্যার ইঞ্জিনিয়ারসহ ২১টি পেশা থেকে বেছে নিন—অথবা Custom Blank নিন। পেশা বদলালেই লাইভ CV-তে কাজের শিরোনাম, সারসংক্ষেপ, অভিজ্ঞতা, দক্ষতা ও শখ স্বয়ংক্রিয়ভাবে বসে যাবে।',
          proTipLabel: 'ওয়েবসাইটের ভাষা বনাম CV-এর ভাষা',
          proTip:
            'এখান থেকে CV ভাষা বাংলা, ইংরেজি বা আরবি (RTL) বদলালে শুধুমাত্র আপনার CV ও PDF কাগজটির ভাষা ও দিক বদলাবে—ওয়েবসাইটের মেনু ও বাটন আপনার পছন্দের ভাষাতেই থাকবে।',
          callouts: [
            {
              id: 'choose-profession',
              pointerLabel: 'পেশা বেছে নিন (২১টি)',
              explanation:
                'পেশা সিলেক্ট করলেই সেই কাজের উপযোগী বাস্তব পয়েন্ট ও দক্ষতা দিয়ে লাইভ CV-টি মুহূর্তেই আপডেট হয়ে যায়।',
            },
            {
              id: 'choose-language',
              pointerLabel: 'CV আউটপুট ভাষা',
              explanation:
                'আপনার CV নথিটি ইংরেজি, বাংলা নাকি আরবি RTL ফরম্যাটে তৈরি হবে তা এখান থেকে ঠিক করুন।',
            },
            {
              id: 'next-to-photo',
              pointerLabel: 'পরবর্তী বাটন (ধাপ ২)',
              explanation:
                'পেশা ও ভাষা ঠিক হয়ে গেলে প্রোফাইল ছবি যোগ করার ধাপে যেতে এই বাটনে ক্লিক করুন।',
            },
          ],
        },
        {
          stepNumber: 4,
          title: 'ধাপ ৪ (এডিটর ২/৮): প্রোফাইল ছবি আপলোড ও CV-এর যেকোনো স্থানে সরানো',
          caption:
            'শুরুতে কেবল ছবি বাছাই করার বাটন দেখাবে। ছবি যুক্ত করলেই ফ্রেম জুম ও CV-তে অবাধে সরানোর নিয়ন্ত্রণ চালু হয়।',
          alt: 'প্রোফাইল ছবি ধাপে ছবি বাছাই, Move Anywhere অন CV বাটন ও লাইভ CV পাতায় ভাসমান ছবির প্রিভিউ',
          summary:
            'আপনার বাছাই করা ছবি (JPG, PNG বা WebP) সম্পূর্ণভাবে আপনার ব্রাউজারের ভেতরেই রিসাইজ হয়—কোনো সার্ভারে আপলোড হয় না। ছবি যোগ করার পর ফ্রেমের ভেতর ডানে-বামে ও জুম ঠিক করুন অথবা "Move Anywhere on CV" চালু করে CV-এর যেকোনো কোনায় ছবি বসিয়ে নিন।',
          proTipLabel: 'ছবি-ঐচ্ছিক ATS টেমপ্লেট সুবিধা',
          proTip:
            'Manhattan ATS বা Diplomat Clean-এর মতো যেসব টেমপ্লেটে সাধারণত ছবির ঘর নেই, সেখানেও আপনি ছবি চাইলে Move Anywhere ব্যবহার করে উপযুক্ত স্থানে সুন্দরভাবে বসাতে পারবেন।',
          callouts: [
            {
              id: 'select-photo',
              pointerLabel: 'ছবি বেছে নিন / বদলান',
              explanation:
                'ল্যাপটপ বা ডেস্কটপে এখানে ক্লিক করে Pictures বা Downloads ফোল্ডার থেকে স্পষ্ট পাসপোর্ট বা প্রোফাইল ছবি (JPG, PNG বা WebP, সর্বোচ্চ ১০ MB) বেছে নিন। মোবাইল (Android/iPhone) হলে ট্যাপ করে গ্যালারি, Photo Library বা Files অ্যাপ থেকে ছবি আনুন। পুরো প্রসেসিং আপনার ব্রাউজারেই হয়—ছবি কখনো কোনো সার্ভারে যায় না।',
            },
            {
              id: 'move-anywhere',
              pointerLabel: 'যেকোনো স্থানে সরান + তীর',
              explanation:
                'ছবি নেওয়ার পর আনলক হয়: উপরে, নিচে, ডানে, বামে ও Zoom +/- চেপে একদম নিখুঁত জায়গায় বসান।',
            },
            {
              id: 'live-portrait',
              pointerLabel: 'লাইভ ছবি যাচাই',
              explanation:
                'পরবর্তী ধাপে যাওয়ার আগেই লাইভ কাগজের ওপর ছবিটি ঠিকমতো বসেছে কিনা সরাসরি দেখে নিন।',
            },
          ],
        },
        {
          stepNumber: 5,
          title: 'ধাপ ৫ (এডিটর ৩ ও ৪/৮): ব্যক্তিগত তথ্য ও পেশাগত সারসংক্ষেপ লাইভ সম্পাদনা',
          caption:
            'পুরো নাম, পদবি, ফোন, ইমেইল বা সারসংক্ষেপ লেখার সাথে সাথেই লাইভ CV প্রিভিউতে লেখা বদলে যায়।',
          alt: 'ব্যক্তিগত তথ্য ধাপে পূর্ণ নাম লেখার সাথে সাথেই লাইভ CV হেডারে নাম পরিবর্তনের প্রদর্শনী',
          summary:
            'নমুনা নাম ও ঠিকানা মুছে আপনার নিজের পুরো নাম, কাজের শিরোনাম, ইমেইল, ফোন নম্বর, শহর/দেশ এবং LinkedIn বা পোর্টফোলিও লিংক দিন। ধাপ ৪-এ আপনার কাজের অভিজ্ঞতার মূল সারসংক্ষেপ লিখুন অথবা প্রস্তুত "Quick Ideas" বাক্যে ক্লিক করে দ্রুত সাজান।',
          proTipLabel: 'নিয়োগকর্তার দৃষ্টি আকর্ষণ টিপস',
          proTip:
            'আপনার শিরোনাম বা Headline সংক্ষিপ্ত ও সুনির্দিষ্ট রাখুন (যেমন: "অভিজ্ঞ কমার্শিয়াল ইলেকট্রিশিয়ান — ৫+ বছর"), যাতে HR মাত্র ৩ সেকেন্ডেই আপনার দক্ষতা বুঝতে পারেন।',
          callouts: [
            {
              id: 'edit-name-contact',
              pointerLabel: 'নাম ও যোগাযোগের ঘর',
              explanation:
                'নাম, পদবি, ফোন ও ইমেইল লিখুন; রপ্তানির সময় অনিরাপদ চিহ্ন স্বয়ংক্রিয়ভাবে পরিশোধিত হয়।',
            },
            {
              id: 'live-sync-sheet',
              pointerLabel: 'তাৎক্ষণিক লাইভ আপডেট',
              explanation:
                'পেজ রিলোড ছাড়াই হেডারের ফন্ট, লাইন ব্রেক ও মার্জিনের ভারসাম্য সরাসরি দেখতে পাবেন।',
            },
          ],
        },
        {
          stepNumber: 6,
          title: 'ধাপ ৬ (এডিটর ৫ ও ৬/৮): কর্ম-অভিজ্ঞতা ও শিক্ষাগত যোগ্যতা সাজান',
          caption:
            'ধাপ ৫ ও ৬-এ একাধিক চাকরির অভিজ্ঞতা, কাজের অর্জন বুলেট পয়েন্ট এবং ডিগ্রি বা ট্রেড সার্টিফিকেট যোগ করুন।',
          alt: 'কর্ম-অভিজ্ঞতা সম্পাদনা ধাপে Add Work Experience এবং Add Bullet বাটন চিহ্নিত স্ক্রিনশট',
          summary:
            'প্রতিটি চাকরির পদবি, কোম্পানির নাম ও সময়কাল লিখে নিচে সংক্ষিপ্ত পয়েন্ট আকারে আপনার আসল দায়িত্ব ও সাফল্য লিখুন। বড় অভিজ্ঞতা হলে স্বয়ংক্রিয়ভাবে একাধিক PDF পৃষ্ঠায় বিন্যস্ত হবে। পরের ধাপে স্কুল, কলেজ, বিশ্ববিদ্যালয় বা কারিগরি প্রশিক্ষণ সনদ যুক্ত করুন।',
          proTipLabel: 'শক্তিশালী বুলেট পয়েন্ট লেখার কৌশল',
          proTip:
            'সাধারণ কাজের বিবরণের বদলে সংখ্যা বা ফলাফল লিখুন—যেমন: "দৈনিক ৩০+ বৈদ্যুতিক ফল্ট নির্ণয় ও নিরাপত্তার সাথে সমাধান" বা "গুণগত মান বজায় রেখে ১৫+ কমার্শিয়াল প্রজেক্ট সম্পন্ন"।',
          callouts: [
            {
              id: 'add-experience',
              pointerLabel: '+ নতুন অভিজ্ঞতা যোগ করুন',
              explanation:
                'প্রয়োজনমতো সর্বোচ্চ ১৫টি পর্যন্ত পূর্ববর্তী চাকরির কার্ড যুক্ত করুন বা যেকোনো সময় পূর্ববর্তী ধাপে ফিরুন।',
            },
            {
              id: 'add-bullet',
              pointerLabel: '+ নতুন বুলেট পয়েন্ট',
              explanation:
                'প্রতিটি চাকরির নিচে আপনার গুরুত্বপূর্ণ অর্জন ও দক্ষতার সংক্ষিপ্ত লাইন যোগ করতে এটি চাপুন।',
            },
          ],
        },
        {
          stepNumber: 7,
          title: 'ধাপ ৭ (এডিটর ৭ ও ৮/৮): দক্ষতা, ভাষা ও শখ চূড়ান্ত করে "Export Your CV" চাপুন',
          caption:
            'দক্ষতা, জানা ভাষা ও সার্টিফিকেট যোগ করার পর শেষ ধাপে শখ যুক্ত করুন এবং Export Your CV বাটনে ক্লিক করুন।',
          alt: 'শেষ ধাপে শখ ইনপুট ঘর এবং পরবর্তী বাটনের বদলে Export Your CV বাটন চিহ্নিত স্ক্রিনশট',
          summary:
            'ধাপ ৭-এ আপনার কারিগরি দক্ষতা, জানা ভাষা ও লাইসেন্স ট্যাগ যোগ বা বাদ দিন। ধাপ ৮-এ পছন্দের শখ ও আগ্রহ লিখুন অথবা আপনার পেশার সাথে মানানসই সাজেশন ট্যাগ থেকে বেছে নিন—তারপর নিচের মূল Export Your CV বাটনে ট্যাপ করুন।',
          proTipLabel: 'অটো-সেভ সুরক্ষা',
          proTip:
            '৮টি ধাপের প্রতিটি পরিবর্তন আপনার ব্রাউজারের localStorage-এ তাৎক্ষণিক সংরক্ষিত থাকে, তাই ভুলবশত পেজ বন্ধ হলেও কোনো লেখা হারাবে না।',
          callouts: [
            {
              id: 'add-hobby',
              pointerLabel: 'শখ ও দক্ষতা যোগ করুন',
              explanation:
                'নিজে লিখে বা নিচের সাজেশন থেকে ট্যাগ বেছে CV-এর শেষ অংশটিকে আরও ব্যক্তিত্বপূর্ণ করে তুলুন।',
            },
            {
              id: 'export-cv-cta',
              pointerLabel: 'Export Your CV বাটন',
              explanation:
                'শেষ ধাপে Next-এর বদলে এই বাটনটি আসে; এটি চাপলে চূড়ান্ত কাগজের মাপ ও ডাউনলোড পর্দা খুলবে।',
            },
          ],
        },
        {
          stepNumber: 8,
          title: 'ধাপ ৮ (চূড়ান্ত রপ্তানি): কাগজের মাপ, ফাইলের নাম ও PDF ডাউনলোড',
          caption:
            'শেষ স্ক্রিনে A4/Letter/Legal কাগজের মাপ, কাস্টম ফাইলের নাম এবং Download বা Print PDF বাটন থেকে চূড়ান্ত ফাইল নিন।',
          alt: 'চূড়ান্ত রপ্তানি স্ক্রিনে কাগজের মাপ A4/Letter/Legal, ফাইলের নাম ইনপুট ও Download PDF বাটন',
          summary:
            'আপনার দেশের চাকরির বাজার অনুযায়ী কাগজের মাপ বেছে নিন (বাংলাদেশ, মধ্যপ্রাচ্য, ইউরোপ ও এশিয়ার জন্য A4 এবং যুক্তরাষ্ট্র বা কানাডার জন্য Letter/Legal), সুন্দর একটি ফাইলের নাম লিখুন (যেমন samir-hasan-cv) এবং Download বাটনে ক্লিক করুন।',
          proTipLabel: 'বাংলা ও আরবি সার্চেবল PDF টিপস',
          proTip:
            'ইংরেজি CV ১-ক্লিক Download-এ সরাসরি ATS-উপযোগী টেক্সট ভেক্টর PDF তৈরি করে। আর বাংলা বা আরবি যুক্তাক্ষর হুবহু ঠিক রাখতে ১-ক্লিক Download উচ্চ-মানের ইমেজ-ভিত্তিক PDF দেয়, তবে টেক্সট কপিযোগ্য বাংলা/আরবি PDF চাইলে নিচের Print / Save Searchable PDF বাটন ব্যবহার করুন।',
          callouts: [
            {
              id: 'choose-page-format',
              pointerLabel: 'কাগজের মাপ (A4 / Letter / Legal)',
              explanation:
                'বাছাই করার সাথে সাথেই ডান/উপরের প্রিভিউ ও আসল PDF পয়েন্ট ডাইমেনশন আপডেট হয়।',
            },
            {
              id: 'set-pdf-filename',
              pointerLabel: 'কাস্টম PDF ফাইলের নাম',
              explanation:
                'আবেদন করার উপযোগী পরিষ্কার নাম সেট করুন; অবৈধ চিহ্ন স্বয়ংক্রিয়ভাবে বাদ দেওয়া হয়।',
            },
            {
              id: 'download-or-print',
              pointerLabel: 'ডাউনলোড ও প্রিন্ট বিকল্প',
              explanation:
                'Download বাটনে ক্লিক করলেই ওয়াটারমার্ক-মুক্ত PDF সরাসরি কম্পিউটারের Downloads ফোল্ডারে বা মোবাইলের Files অ্যাপে সেভ হবে। ইংরেজি CV সরাসরি ATS-উপযোগী টেক্সট PDF দেয়; বাংলা বা আরবিতে কপিযোগ্য টেক্সট PDF চাইলে Print / Save Searchable PDF ব্যবহার করুন।',
            },
          ],
        },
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
      pageFormatLabel: 'مقاس الصفحة',
      downloadBtn: 'تنزيل',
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
        setup: { label: '١. المهنة واللغة', shortLabel: 'المهنة واللغة' },
        photo: { label: '٢. الصورة', shortLabel: 'الصورة' },
        personal: { label: '٣. المعلومات الشخصية', shortLabel: 'الشخصية' },
        summary: { label: '٤. الملخص', shortLabel: 'الملخص' },
        experience: { label: '٥. الخبرة', shortLabel: 'الخبرة' },
        education: { label: '٦. التعليم', shortLabel: 'التعليم' },
        skills: { label: '٧. المهارات', shortLabel: 'المهارات' },
        hobbies: { label: '٨. الهوايات', shortLabel: 'الهوايات' },
      },
      setupStepTitle: 'اختر المهنة ولغة السيرة الذاتية',
      setupStepSubtitle: 'حدد مهنتك ولغة السيرة الذاتية لتتحدث المعاينة المباشرة فوراً.',
      photoStepTitle: 'الصورة الشخصية',
      photoStepSubtitleSlot:
        'يحتوي هذا القالب على موضع مخصص للصورة. اختر صورتك أولاً ثم اضبط موضعها وإطارها.',
      photoStepSubtitleOptional:
        'الصورة اختيارية في هذا القالب. يمكنك اختيار صورة وتحريكها إلى أي موضع يناسبك في السيرة الذاتية.',
      selectPhotoBtn: 'اختيار صورة',
      changePhotoBtn: 'تغيير الصورة',
      adjustPhotoBtn: 'ضبط موضع الصورة',
      adjustSectionTitle: 'تعديل موضع الصورة',
      placementModeLabel: 'وضع التموضع',
      placementSlotBtn: 'إطار القالب',
      placementCustomBtn: 'تحريك حر في السيرة',
      moveUpBtn: 'أعلى',
      moveDownBtn: 'أسفل',
      moveLeftBtn: 'يسار',
      moveRightBtn: 'يمين',
      zoomInBtn: 'تكبير +',
      zoomOutBtn: 'تصغير -',
      resetPositionBtn: 'إعادة ضبط',
      personalTitle: 'المعلومات الشخصية',
      personalSubtitle:
        'أدخل اسمك والمسمى الوظيفي وبيانات التواصل لتشاهد التحديث الفوري في المعاينة.',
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
      summaryTitle: 'الملخص المهني',
      summarySubtitleTemplate:
        'ملخص ابتدائي مخصص لمهنة {title}. يمكنك تعديله بحرية أو إضافة جمل إنجاز جاهزة بالأسفل.',
      restoreStarterTemplate: 'استعادة نموذج {title}',
      summaryFieldLabel: 'نص الملخص المهني',
      summaryPlaceholder: 'اكتب نبذة موجزة عن خبرتك العملية وتراخيصك وأبرز إنجازاتك...',
      quickIdeasLabel: 'أفكار إنجازات سريعة (اضغط للإضافة)',
      experienceTitle: 'الخبرة العملية',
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
      educationTitle: 'التعليم والشهادات والتدريب المهني',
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
      skillsTitle: 'المهارات واللغات والتراخيص المهنية',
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
      hobbiesTitle: 'الهوايات والاهتمامات الشخصية',
      hobbiesSubtitle: 'أضف هواياتك أو أنشطتك التطوعية التي تعكس روح الفريق والشغف الشخصي.',
      hobbyFieldLabel: 'الهواية / الاهتمام ({count}/{max})',
      newHobbyPlaceholder: 'مثال: القراءة، ركوب الدراجات، العمل التطوعي',
      addHobbyBtn: 'إضافة هواية',
      removeHobbyAriaTemplate: 'حذف هواية {item}',
      suggestedForTemplate: 'اقتراحات لمهنة {title}:',
      backBtn: 'رجوع',
      nextBtn: 'التالي',
      previousStepBtn: 'رجوع',
      stepProgressTemplate: 'الخطوة {current} من {total}',
      nextStepTemplate: 'التالي',
      allStepsReady: 'اكتملت جميع الخطوات',
      exportCardTitle: 'هل أصبحت سيرتك الذاتية جاهزة؟',
      exportCardSubtitle: 'اختر مقاس الورق (A4 أو Letter أو Legal) واسم الملف ثم اطبع أو حمّل PDF.',
      exportCvBtn: 'تصدير السيرة الذاتية',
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
    visualGuide: {
      heading: 'دليل الاستخدام المصور خطوة بخطوة لصانع السيرة الذاتية من AHADEX',
      intro:
        'اتبع هذا الشرح التوضيحي الكامل بالصور الحقيقية والأسهم المرقمة. تشرح كل لقطة شاشة بدقة أين تضغط على الجوال أو الكمبيوتر لتعديل سيرتك الذاتية وتنزيلها بصيغة PDF باحترافية وخلال دقائق.',
      steps: [
        {
          stepNumber: 1,
          title: 'الخطوة ١: اختر من بين ٢٠ قالب سيرة ذاتية جاهزاً (معرض القوالب)',
          caption:
            'تعرض المرحلة الأولى ٢٠ تصميماً متكاملاً ببيانات نموذجية. اضغط على أي بطاقة لفتح معاينة مكبرة.',
          alt: 'معرض قوالب صانع السيرة الذاتية الذي يعرض قوالب Obsidian Rail وZurich Timeline و١٨ قالباً إضافياً مع أسهم مرقمة',
          summary:
            'عند فتح الأداة، تظهر لك فوراً ٢٠ سيرة ذاتية جاهزة مكتملة المحتوى بدلاً من النماذج الفارغة. وإذا كنت قد حفظت مسودات سابقة في هذا المتصفح، سيظهر شريط «الاستخدامات الأخيرة» في الأعلى لاستئناف عملك بضغطة واحدة.',
          proTipLabel: 'أي قالب تختار لهدفك الوظيفي',
          proTip:
            'اختر القوالب النظيفة أحادية العمود مثل Manhattan ATS أو Diplomat Clean أو Monogram Noir عند التقديم عبر بوابات التوظيف الآلية (ATS). أما قوالب الشريط الجانبي والخط الزمني مثل Obsidian Rail وZurich Timeline فمثالية للتقديم المباشر والمهن الفنية والإدارية.',
          callouts: [
            {
              id: 'sidebar-template',
              pointerLabel: 'تصاميم الشريط الجانبي والصورة',
              explanation:
                'تخصص قوالب مثل Obsidian Rail إطاراً واضحاً للصورة الشخصية مع تنسيق موجز لبيانات الاتصال والمهارات.',
            },
            {
              id: 'timeline-template',
              pointerLabel: 'اضغط على أي قالب للمعاينة',
              explanation:
                'النقر على Zurich Timeline أو أي بطاقة يفتح ورقة السيرة بالحجم الكامل لمراجعتها قبل التعديل.',
            },
          ],
        },
        {
          stepNumber: 2,
          title: 'الخطوة ٢: افحص السيرة الكاملة ثم اضغط «استخدام هذا القالب»',
          caption:
            'تعرض المرحلة الثانية السيرة الذاتية بالحجم الكامل مع زرين واضحين في الأسفل: الرجوع إلى المعرض أو استخدام القالب.',
          alt: 'معاينة كاملة لقالب Zurich Timeline توضح زري الرجوع إلى ٢٠ قالباً واستخدام هذا القالب بالأسهم المرقمة',
          summary:
            'قبل اعتماد التصميم، تأكد من وضوح الخطوط وتوازن الأقسام والمسافات. لا يوجد أي قيد أو تسجيل دخول، ويمكنك مقارنة جميع القوالب العشرين بسهولة.',
          proTipLabel: 'نصيحة المقارنة السريعة',
          proTip:
            'اضغط «رجوع إلى ٢٠ قالباً» لتجربة تصميم آخر دون التأثير على مسوداتك المحفوظة، أو اضغط «استخدام هذا القالب» لبدء التعديل الفوري.',
          callouts: [
            {
              id: 'back-gallery',
              pointerLabel: 'رجوع إلى ٢٠ قالباً',
              explanation: 'يعيدك فوراً إلى شبكة القوالب الكاملة لاختيار تنسيق مختلف.',
            },
            {
              id: 'use-template',
              pointerLabel: 'استخدام هذا القالب',
              explanation:
                'يثبت هذا التصميم وينقلك مباشرة إلى استوديو التعديل المباشر في الخطوة ١ (المهنة واللغة).',
            },
          ],
        },
        {
          stepNumber: 3,
          title: 'الخطوة ٣ (المحرر ١/٨): حدد المهنة (٢١ دوراً) ولغة السيرة الذاتية',
          caption:
            'تبقى الورقة الحية ظاهرة باستمرار (بجانب المحرر على الكمبيوتر أو أعلاه على الجوال) بينما تحدد المهنة واللغة.',
          alt: 'الخطوة الأولى في محرر صانع السيرة الذاتية تبرز قائمة المهنة واختيار لغة السيرة وزر التالي',
          summary:
            'بدلاً من الكتابة من الصفر، اختر مهنتك من بين ٢١ تخصصاً جاهزاً مثل الكهربائي، الدهان، السباك، السائق، الممرضة، المعلم، المحاسب، أو مهندس البرمجيات (أو اختر نموذجاً فارغاً). يتحدث العنوان والملخص والخبرات والمهارات تلقائياً في المعاينة الحية.',
          proTipLabel: 'لغة الموقع مقابل لغة السيرة الذاتية',
          proTip:
            'تغيير «لغة السيرة الذاتية المطلوبة» يحوّل ملف السيرة نفسه إلى العربية (RTL) أو الإنجليزية أو البنغالية مع الإبقاء على قوائم الموقع بلغتك الحالية.',
          callouts: [
            {
              id: 'choose-profession',
              pointerLabel: 'اختر المهنة (٢١ نموذجاً)',
              explanation:
                'اختيار أي مهنة يملأ المعاينة الحية فوراً بمسميات وظيفية ونقاط خبرة ومهارات متخصصة.',
            },
            {
              id: 'choose-language',
              pointerLabel: 'لغة السيرة الذاتية (RTL / LTR)',
              explanation:
                'بدّل اتجاه وتخطيط السيرة الذاتية بين العربية RTL والإنجليزية والبنغالية باستقلالية تامة.',
            },
            {
              id: 'next-to-photo',
              pointerLabel: 'زر التالي (للخطوة ٢)',
              explanation:
                'ينقلك بنقرة واحدة إلى خطوة الصورة الشخصية دون أي نوافذ منبثقة أو تبويبات مزدحمة.',
            },
          ],
        },
        {
          stepNumber: 4,
          title: 'الخطوة ٤ (المحرر ٢/٨): اختر صورتك وحرّكها في أي مكان على السيرة',
          caption:
            'يظهر زر اختيار الصورة أولاً؛ وبعد رفع الصورة تظهر أزرار التحريك والتكبير وخيار الوضع الحر تلقائياً.',
          alt: 'لوحة الصورة الشخصية في صانع السيرة الذاتية تعرض زر اختيار الصورة وأدوات Move Anywhere والصورة الحية على الورقة',
          summary:
            'تُعالج الصور محلياً بالكامل داخل متصفحك (JPG أو PNG أو WebP حتى ١٠ ميجابايت) ولا تُرفع إلى أي خادم. بعد اختيار الصورة، يمكنك ضبط تمركزها داخل الإطار أو تفعيل «التحريك في أي مكان» لوضعها بحرية حتى في قوالب ATS الخالية من خانة صورة.',
          proTipLabel: 'خصوصية وتوافق ATS',
          proTip:
            'في القوالب الاختيارية للصور (مثل Manhattan ATS)، لا يظهر أي إطار افتراضي مزعج؛ وتُعرض الصورة فقط إذا قررت إضافتها وضبط موضعها بنفسك.',
          callouts: [
            {
              id: 'select-photo',
              pointerLabel: 'اختر أو غيّر الصورة',
              explanation:
                'على الكمبيوتر انقر لاختيار صورة شخصية واضحة (JPG أو PNG أو WebP حتى ١٠ ميجابايت)، وعلى الهاتف اضغط لاختيارها من المعرض أو تطبيق الملفات؛ تتم المعالجة محليًا بالكامل دون رفع صورتك لأي خادم.',
            },
            {
              id: 'move-anywhere',
              pointerLabel: 'تحريك حر + أسهم الضبط',
              explanation:
                'تظهر بعد اختيار الصورة لضبط الموقع (أعلى، أسفل، يمين، يسار) والتكبير والتصغير بدقة.',
            },
            {
              id: 'live-portrait',
              pointerLabel: 'معاينة فورية على الورقة',
              explanation:
                'تحقق من تناسق الصورة مباشرة على السيرة الذاتية قبل الانتقال إلى البيانات الشخصية.',
            },
          ],
        },
        {
          stepNumber: 5,
          title: 'الخطوة ٥ (المحرر ٣ و٤/٨): تعديل البيانات الشخصية والملخص المهني مباشرة',
          caption:
            'كل حرف تكتبه في الاسم الكامل أو المسمى الوظيفي أو بيانات الاتصال والملخص يظهر لحظياً في الورقة.',
          alt: 'شاشة البيانات الشخصية في صانع السيرة الذاتية تظهر تحديث الاسم الكامل لحظياً في ترويسة المعاينة الحية',
          summary:
            'استبدل البيانات النموذجية باسمك الحقيقي ومسمى وظيفتك وبريدك الإلكتروني ورقم هاتفك ومدينتك ورابط أعمالك. وفي الخطوة ٤، عدّل الملخص المهني أو استخدم عبارات «أفكار سريعة» الجاهزة لتسليط الضوء على سنوات الخبرة.',
          proTipLabel: 'نصيحة لجذب انتباه مسؤولي التوظيف',
          proTip:
            'اجعل المسمى الوظيفي تحت اسمك واضحاً ومختصراً (أقل من ٨ كلمات، مثل: "فني كهرباء تجارية معتمد — خبرة ٦ سنوات") ليصل تخصصك خلال ثوانٍ.',
          callouts: [
            {
              id: 'edit-name-contact',
              pointerLabel: 'حقول الاسم والاتصال',
              explanation:
                'أدخل الاسم، المسمى، الهاتف، البريد، والمدينة؛ مع تنقية تلقائية لأي رموز غير صالحة عند التصدير.',
            },
            {
              id: 'live-sync-sheet',
              pointerLabel: 'تحديث لحظي في الورقة',
              explanation: 'راقب التفاف السطور وتناسق الترويسة لحظياً دون إعادة تحميل الصفحة.',
            },
          ],
        },
        {
          stepNumber: 6,
          title: 'الخطوة ٦ (المحرر ٥ و٦/٨): ترتيب الخبرات العملية والمؤهلات التعليمية',
          caption:
            'أضف وظائفك السابقة، واكتب إنجازاتك في نقاط مختصرة، وحدّث شهاداتك الأكاديمية والمهنية في الخطوتين ٥ و٦.',
          alt: 'لوحة الخبرة العملية تعرض زري إضافة خبرة عملية وإضافة نقطة إنجاز مع الأسهم المرقمة',
          summary:
            'أدرج أدوارك الوظيفية بالترتيب الزمني، واستخدم النقاط لتوضيح الأدوات التي تتقنها ونتائج عملك القابلة للقياس. وفي خطوة التعليم، أضف الدرجات الجامعية أو الدبلومات الفنية أو الدورات المعتمدة مع سنوات التخرج.',
          proTipLabel: 'صياغة نقاط خبرة مؤثرة',
          proTip:
            'ابدأ كل نقطة بفعل إنجاز ورقم ملموس (مثل: "تنفيذ صيانة وقائية لأكثر من ٤٥ لوحة توزيع مع التزام كامل بمعايير السلامة") بدلاً من الوصف العام.',
          callouts: [
            {
              id: 'add-experience',
              pointerLabel: '+ إضافة خبرة عملية',
              explanation:
                'أضف بطاقة عمل جديدة (حتى ١٥ وظيفة)؛ ويتولى المحرك تقسيم الصفحات الطويلة تلقائياً في ملف PDF.',
            },
            {
              id: 'add-bullet',
              pointerLabel: '+ إضافة نقطة جديدة',
              explanation:
                'أدرج نقاط إنجاز محددة تحت أي وظيفة، أو استخدم زر السابق للعودة وتعديل أي قسم سابق.',
            },
          ],
        },
        {
          stepNumber: 7,
          title: 'الخطوة ٧ (المحرر ٧ و٨/٨): إتمام المهارات واللغات والهوايات ثم «تصدير السيرة»',
          caption:
            'أضف المهارات واللغات والشهادات ثم الهوايات في الخطوة الأخيرة واضغط زر تصدير السيرة الذاتية.',
          alt: 'الخطوة الثامنة للهوايات والاهتمامات تبرز حقل إدخال الهواية وزر تصدير السيرة الذاتية الرئيسي',
          summary:
            'تتيح الخطوة ٧ إضافة أو حذف وسوم المهارات الأساسية واللغات والتراخيص المهنية. وتسمح الخطوة ٨ بإضافة الهوايات سواء بكتابتها أو باختيار اقتراحات سريعة مرتبطة بمهنتك، قبل الانتقال إلى مرحلة التصدير النهائي.',
          proTipLabel: 'الحفظ التلقائي داخل المتصفح',
          proTip:
            'تُحفظ جميع تعديلاتك تلقائياً في localStorage الخاص بمتصفحك مع كل خطوة، حتى لا تفقد أي معلومة عند تحديث الصفحة.',
          callouts: [
            {
              id: 'add-hobby',
              pointerLabel: 'إضافة الهوايات والمهارات',
              explanation:
                'اكتب اهتماماتك أو انقر على الاقتراحات الجاهزة أسفل الحقل لإكمال تذييل سيرتك الذاتية.',
            },
            {
              id: 'export-cv-cta',
              pointerLabel: 'زر تصدير السيرة الذاتية',
              explanation:
                'يظهر في الخطوة الثامنة بدلاً من زر التالي وينقلك إلى شاشة إعداد الورق والتنزيل النظيفة.',
            },
          ],
        },
        {
          stepNumber: 8,
          title: 'الخطوة ٨ (المرحلة النهائية): مقاس الورق، اسم الملف وتنزيل PDF',
          caption:
            'راجع السيرة كاملة واختر مقاس الورق (A4 أو Letter أو Legal) واكتب اسم الملف ثم اضغط تنزيل PDF.',
          alt: 'شاشة التصدير النهائية لصانع السيرة الذاتية وتظهر أزرار مقاس الورق وحقل اسم الملف وزر تنزيل PDF وخيار الطباعة',
          summary:
            'في الشاشة الأخيرة، راجع الهوامش والتنسيق العام، واختر مقاس الورق المعتمد في بلد التقديم (A4 للشرق الأوسط وأوروبا وآسيا، وLetter أو Legal لأمريكا وكندا)، واكتب اسماً احترافياً للملف ثم اضغط «تنزيل PDF».',
          proTipLabel: 'ملف PDF عربي/بنغالي قابل للبحث عبر الطباعة',
          proTip:
            'التنزيل الفوري بالإنجليزية ينتج ملف PDF متجهياً قابلاً للنسخ لأنظمة ATS. وللحفاظ على دقة الحروف العربية RTL وترابطها دون خوادم، ينتج التنزيل المباشر صفحات فائقة الدقة، بينما يوفر زر «طباعة / حفظ كـ PDF نصي» استخراج نص عربي قابل للتحديد والبحث مباشرة عبر متصفحك.',
          callouts: [
            {
              id: 'choose-page-format',
              pointerLabel: 'مقاس الورق (A4 / Letter / Legal)',
              explanation: 'يحدّث نسبة عرض المعاينة وأبعاد ملف PDF النهائي بالنقاط القياسية.',
            },
            {
              id: 'set-pdf-filename',
              pointerLabel: 'تسمية ملف PDF',
              explanation:
                'حدد اسماً احترافياً لسيرتك (مثل ahmed-cv) مع تنظيف أي رموز غير مسموحة تلقائياً.',
            },
            {
              id: 'download-or-print',
              pointerLabel: 'التنزيل والطباعة المحلية',
              explanation:
                'يحفظ ملف PDF الخالي من العلامة المائية في مجلد التنزيلات على الكمبيوتر أو تطبيق الملفات على الهاتف. للتقديم العربي أو البنغالي القابل للنسخ والبحث، استخدم زر الطباعة والحفظ كـ PDF نصي.',
            },
          ],
        },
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
