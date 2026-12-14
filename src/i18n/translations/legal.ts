import type { AppLocale } from '../config';

export interface AboutTranslation {
  readonly h1: string;
  readonly introPart1BeforeSite: string;
  readonly introPart1AfterSite: string;
  readonly introStrong: string;
  readonly introPart2: string;
  readonly whyBuiltHeading: string;
  readonly whyBuiltBody: string;
  readonly howWorksHeading: string;
  readonly howWorksBeforeOnnx: string;
  readonly howWorksMidPdfLib: string;
  readonly howWorksAfterPdfLib: string;
  readonly storageHeading: string;
  readonly storageBeforeCvBold: string;
  readonly storageCvLabel: string;
  readonly storageAfterCvBeforePhoto: string;
  readonly storagePhotoStrong: string;
  readonly storageAfterPhotoBeforeStorageCode: string;
  readonly storageAfterStorageCodeBeforeReset: string;
  readonly storageResetLabel: string;
  readonly storageAfterReset: string;
  readonly dontDoHeading: string;
  readonly dontDoItems: readonly string[];
  readonly engineeringHeading: string;
  readonly engineeringBody: string;
  readonly contactHeading: string;
  readonly contactBeforeEmail: string;
  readonly contactBetweenEmailAndWhatsapp: string;
  readonly contactBetweenWhatsappAndContactPage: string;
  readonly contactPageLabel: string;
  readonly contactBetweenContactPageAndGithub: string;
  readonly githubLabel: string;
  readonly contactBetweenGithubAndPrivacy: string;
  readonly privacyPageLabel: string;
  readonly contactAfterPrivacy: string;
}

export interface ContactTranslation {
  readonly h1: string;
  readonly intro: string;
  readonly channels: {
    readonly whatsappTitle: string;
    readonly whatsappDesc: string;
    readonly whatsappBtn: string;
    readonly gmailTitle: string;
    readonly gmailDesc: string;
    readonly gmailMailtoBtn: string;
    readonly gmailWebBtn: string;
  };
  readonly form: {
    readonly heading: string;
    readonly nameLabel: string;
    readonly emailLabel: string;
    readonly topicLabel: string;
    readonly messageLabel: string;
    readonly messagePlaceholder: string;
    readonly submitBtn: string;
    readonly topics: {
      readonly bug: string;
      readonly feature: string;
      readonly privacy: string;
      readonly business: string;
    };
    readonly errors: {
      readonly name: string;
      readonly email: string;
      readonly message: string;
    };
    readonly mailtoReadyHeading: string;
    readonly mailtoReadyBody: string;
    readonly whatsappSendBtn: string;
    readonly mailtoOpenDraftBtn: string;
    readonly gmailComposeBtn: string;
    readonly mailtoSubjectTemplate: string;
    readonly mailtoBodyNameLabel: string;
    readonly mailtoBodyEmailLabel: string;
    readonly mailtoBodyTopicLabel: string;
  };
  readonly operatorHeading: string;
  readonly operatorPrefix: string;
  readonly operatorSuffix: string;
  readonly whatsappContactLabel: string;
  readonly gmailContactLabel: string;
  readonly categoriesHeading: string;
  readonly cat1Label: string;
  readonly cat1BeforeWhatsapp: string;
  readonly cat1BetweenWhatsappAndGmail: string;
  readonly cat1AfterGmail: string;
  readonly cat2Label: string;
  readonly cat2BeforeEmail: string;
  readonly cat2AfterEmail: string;
  readonly cat3Label: string;
  readonly cat3BeforeEmail: string;
  readonly cat3BetweenEmailAndWhatsapp: string;
  readonly cat3AfterWhatsapp: string;
  readonly responseHeading: string;
  readonly responseBody: string;
}

export interface PrivacyPolicyTranslation {
  readonly h1: string;
  readonly lastUpdated: string;
  readonly introBeforeUrl: string;
  readonly introAfterUrl: string;
  readonly s1Heading: string;
  readonly s1Strong: string;
  readonly s1BeforePdfLib: string;
  readonly s1AfterPdfLib: string;
  readonly s2HeadingPrefix: string;
  readonly s2HeadingSuffix: string;
  readonly s2IntroBeforeCode: string;
  readonly s2IntroAfterCode: string;
  readonly s2Item1TitlePrefix: string;
  readonly s2Item1BeforeStrongPhoto: string;
  readonly s2Item1StrongPhoto: string;
  readonly s2Item1AfterPhotoBeforeCode: string;
  readonly s2Item1StrongNoUpload: string;
  readonly s2Item1End: string;
  readonly s2Item2Title: string;
  readonly s2Item2Part1: string;
  readonly s2Item2ResetLabel: string;
  readonly s2Item2BetweenResetAndConfirm: string;
  readonly s2Item2ConfirmLabel: string;
  readonly s2Item2BetweenConfirmAndRemove: string;
  readonly s2Item2RemoveLabel: string;
  readonly s2Item2BetweenRemoveAndCode: string;
  readonly s2Item2AfterCode: string;
  readonly s2Item3Title: string;
  readonly s2Item3BeforeCode: string;
  readonly s2Item3AfterCodeBeforeReset: string;
  readonly s2Item3AfterReset: string;
  readonly s2Item4Title: string;
  readonly s2Item4Body: string;
  readonly s2Item5TitlePrefix: string;
  readonly s2Item5BeforeCode: string;
  readonly s2Item5AfterCode: string;
  readonly s2Item6TitlePrefix: string;
  readonly s2Item6Body: string;
  readonly s2Item7Title: string;
  readonly s2Item7Body: string;
  readonly s3Heading: string;
  readonly s3Intro: string;
  readonly s3ClarityTitle: string;
  readonly s3ClarityBeforeCode: string;
  readonly s3ClarityBetweenCodeAndLink: string;
  readonly s3ClarityLinkLabel: string;
  readonly s3ClarityEnd: string;
  readonly s3AnalyticsTitle: string;
  readonly s3AnalyticsBeforeLink: string;
  readonly s3AnalyticsLinkLabel: string;
  readonly s3AnalyticsEnd: string;
  readonly s3AdsTitle: string;
  readonly s3AdsBeforeLink1: string;
  readonly s3AdsLink1Label: string;
  readonly s3AdsBetween1And2: string;
  readonly s3AdsLink2Label: string;
  readonly s3AdsBetween2And3: string;
  readonly s3AdsLink3Label: string;
  readonly s3AdsBetween3And4: string;
  readonly s3AdsLink4Label: string;
  readonly s3AdsEnd: string;
  readonly s3InfraTitle: string;
  readonly s3InfraBeforeLink: string;
  readonly s3InfraLinkLabel: string;
  readonly s3InfraEnd: string;
  readonly s4Heading: string;
  readonly s4BeforeCode: string;
  readonly s4AfterCodeBeforeBtn: string;
  readonly s4BtnLabel: string;
  readonly s4BetweenBtnAndLink: string;
  readonly s4LinkLabel: string;
  readonly s4End: string;
  readonly s5Heading: string;
  readonly s5Intro: string;
  readonly s5Items: readonly [string, string, string, string];
  readonly s5Item3BeforeBold: string;
  readonly s5Item3Bold: string;
  readonly s5Item3AfterBold: string;
  readonly s6Heading: string;
  readonly s6Body: string;
  readonly s7Heading: string;
  readonly s7Body: string;
  readonly s8Heading: string;
  readonly s8BeforeUrl: string;
  readonly s8AfterUrlBeforeEmail1: string;
  readonly s8BetweenEmails: string;
  readonly s8BetweenEmail2AndLink: string;
  readonly s8LinkLabel: string;
  readonly s8End: string;
}

export interface TermsTranslation {
  readonly h1: string;
  readonly lastUpdated: string;
  readonly introBeforeUrl: string;
  readonly introAfterUrl: string;
  readonly s1Heading: string;
  readonly s1Body: string;
  readonly s2Heading: string;
  readonly s2Intro: string;
  readonly s2Items: readonly string[];
  readonly s3Heading: string;
  readonly s3Body: string;
  readonly s4Heading: string;
  readonly s4BeforeCode: string;
  readonly s4AfterCode: string;
  readonly s5Heading: string;
  readonly s5Body: string;
  readonly s6Heading: string;
  readonly s6Body: string;
  readonly s7Heading: string;
  readonly s7BeforeUrl: string;
  readonly s7BetweenUrlAndEmail1: string;
  readonly s7BetweenEmails: string;
  readonly s7BetweenEmail2AndLink: string;
  readonly s7LinkLabel: string;
  readonly s7End: string;
}

export interface DisclaimerTranslation {
  readonly h1: string;
  readonly lastUpdated: string;
  readonly s1Heading: string;
  readonly s1BeforeUrl: string;
  readonly s1AfterUrl: string;
  readonly s2Heading: string;
  readonly s2BeforeCode: string;
  readonly s2BetweenCodeAndStrong: string;
  readonly s2Strong: string;
  readonly s2AfterStrong: string;
  readonly s3Heading: string;
  readonly s3Body: string;
  readonly s4Heading: string;
  readonly s4Body: string;
  readonly s5Heading: string;
  readonly s5Body: string;
  readonly s6Heading: string;
  readonly s6Body: string;
  readonly s7Heading: string;
  readonly s7BeforeEmail: string;
  readonly s7BetweenEmailAndWhatsapp: string;
  readonly s7BetweenWhatsappAndLink: string;
  readonly s7LinkLabel: string;
  readonly s7End: string;
}

export interface CookiePolicyTranslation {
  readonly h1: string;
  readonly lastUpdated: string;
  readonly introBeforeUrl: string;
  readonly introBetweenUrlAndCode: string;
  readonly introAfterCode: string;
  readonly manageHeading: string;
  readonly manageBody: string;
  readonly manageBtn: string;
  readonly explainedHeading: string;
  readonly explainedBeforeCode: string;
  readonly explainedAfterCode: string;
  readonly categoriesHeading: string;
  readonly c1Heading: string;
  readonly c1BeforeCode: string;
  readonly c1AfterCode: string;
  readonly c1Item1TitlePrefix: string;
  readonly c1Item1Desc: string;
  readonly c1Item2TitlePrefix: string;
  readonly c1Item2BeforeReset: string;
  readonly c1Item2ResetLabel: string;
  readonly c1Item2AfterReset: string;
  readonly c1Item3TitlePrefix: string;
  readonly c1Item3Desc: string;
  readonly c2Heading: string;
  readonly c2Intro: string;
  readonly c2ClarityTitle: string;
  readonly c2ClarityBeforeCode1: string;
  readonly c2ClarityBetweenCodes: string;
  readonly c2ClarityAfterCode2BeforeConsentCode: string;
  readonly c2ClarityBetweenConsentCodeAndLink: string;
  readonly c2ClarityLinkLabel: string;
  readonly c2ClarityEnd: string;
  readonly c2GaTitle: string;
  readonly c2GaBeforeCode: string;
  readonly c2GaBetweenCodeAndLink: string;
  readonly c2GaLinkLabel: string;
  readonly c2GaEnd: string;
  readonly c3Heading: string;
  readonly c3BeforeCode: string;
  readonly c3BetweenCodeAndLink1: string;
  readonly c3Link1Label: string;
  readonly c3BetweenLinks: string;
  readonly c3Link2Label: string;
  readonly c3End: string;
  readonly manageBrowserHeading: string;
  readonly manageBrowserIntro: string;
  readonly browserInstructions: readonly { readonly browser: string; readonly steps: string }[];
  readonly manageBrowserOutroBeforeCode: string;
  readonly manageBrowserOutroAfterCode: string;
  readonly contactHeading: string;
  readonly contactBeforeEmail1: string;
  readonly contactBetweenEmails: string;
  readonly contactBetweenEmail2AndLink: string;
  readonly contactLinkLabel: string;
  readonly contactEnd: string;
}

export interface NotFoundTranslation {
  readonly code: string;
  readonly h1: string;
  readonly body: string;
  readonly backHomeBtn: string;
  readonly browseToolsBtn: string;
}

export interface LegalBundle {
  readonly about: AboutTranslation;
  readonly contact: ContactTranslation;
  readonly privacy: PrivacyPolicyTranslation;
  readonly terms: TermsTranslation;
  readonly disclaimer: DisclaimerTranslation;
  readonly cookie: CookiePolicyTranslation;
  readonly notFound: NotFoundTranslation;
}

export const LEGAL_TRANSLATIONS: Record<AppLocale, LegalBundle> = {
  en: {
    about: {
      h1: 'About AHADEX Tools',
      introPart1BeforeSite: 'AHADEX Tools (',
      introPart1AfterSite:
        ') is an independently maintained collection of free, browser-based file and document utilities built with one core principle: ',
      introStrong: 'your files never leave your device to be processed on remote servers',
      introPart2:
        'Traditional online tools upload your images or documents to third-party servers, process them remotely, and send a download back. AHADEX takes a local-first approach: every utility runs inside your own browser using standard Web APIs. Your files are processed directly on your device with zero server uploads.',
      whyBuiltHeading: 'Why We Built This',
      whyBuiltBody:
        'We wanted practical image, PDF, and CV creation tools that work cleanly without forcing account signups, uploading sensitive documents to unknown servers, or locking basic exports behind paywalls and watermarks.',
      howWorksHeading: 'How It Works',
      howWorksBeforeOnnx:
        'When you open an AHADEX utility, all processing executes inside your browser tab: image compression and resizing run via the Canvas API in isolated Web Workers, binary EXIF/XMP metadata stripping parses local file chunks in memory, AI background removal and local face-aware photo blurring execute client-side WebAssembly inference via ',
      howWorksMidPdfLib:
        ', and PDF compression, merging, splitting, image-to-PDF conversion, and CV PDF generation use ',
      howWorksAfterPdfLib: ' directly in local memory.',
      storageHeading: 'Local Storage & CV Maker Transparency',
      storageBeforeCvBold:
        'All image and PDF file conversion tools discard processed buffers as soon as you reset or close the tab. To protect your editing progress against accidental refreshes, our ',
      storageCvLabel: 'CV Maker',
      storageAfterCvBeforePhoto: ' tool automatically saves your active CV draft—including ',
      storagePhotoStrong: 'any optional portrait photo converted to a local JPEG/PNG data URL',
      storageAfterPhotoBeforeStorageCode: '—strictly inside your device’s browser ',
      storageAfterStorageCodeBeforeReset:
        ' (never on AHADEX servers). You can erase that draft anytime via the ',
      storageResetLabel: 'Reset Draft',
      storageAfterReset:
        ' button or browser site-data settings, and we recommend resetting drafts before leaving a shared computer.',
      dontDoHeading: "What We Don't Do",
      dontDoItems: [
        "We don't upload your files, images, or CV drafts to any remote server",
        "We don't store your files or document metadata on AHADEX servers",
        "We don't require account registration or user logins",
        "We don't stamp watermarks onto your downloads",
        "We don't sell personal data or processed documents",
      ],
      engineeringHeading: 'Engineering & Sustainability',
      engineeringBody:
        'Each tool on AHADEX Tools is built as a self-contained module with explicit file-size and memory limits, automated unit and browser end-to-end tests, and clear usage documentation. Core utilities remain free without paywalls; optional, consent-gated advertising helps cover domain and hosting costs.',
      contactHeading: 'Identity & Contact',
      contactBeforeEmail: 'Questions, bug reports, or compliance feedback? Email ',
      contactBetweenEmailAndWhatsapp: ' or message us on WhatsApp at ',
      contactBetweenWhatsappAndContactPage: ', visit our ',
      contactPageLabel: 'contact page',
      contactBetweenContactPageAndGithub: ', inspect the open-source codebase on ',
      githubLabel: 'GitHub',
      contactBetweenGithubAndPrivacy: ', or review our ',
      privacyPageLabel: 'privacy policy',
      contactAfterPrivacy: '.',
    },
    contact: {
      h1: 'Contact Us',
      intro:
        'Have a question, feature suggestion, or bug report? Reach out directly via WhatsApp or Gmail below, or prepare a quick message to send in one click.',
      channels: {
        whatsappTitle: 'WhatsApp',
        whatsappDesc: 'Direct chat for fast support, bug reports, or general questions.',
        whatsappBtn: 'Message on WhatsApp',
        gmailTitle: 'Gmail',
        gmailDesc: 'Direct email for detailed support, privacy inquiries, or business requests.',
        gmailMailtoBtn: 'Send Email',
        gmailWebBtn: 'Open in Gmail',
      },
      form: {
        heading: 'Prepare a Quick Message',
        nameLabel: 'Your Name',
        emailLabel: 'Email Address',
        topicLabel: 'Topic',
        messageLabel: 'Message',
        messagePlaceholder:
          'Include the tool name, browser/OS, and file format if reporting a bug...',
        submitBtn: 'Validate & Prepare Message',
        topics: {
          bug: 'Bug Report',
          feature: 'Feature Request',
          privacy: 'Privacy & Security',
          business: 'Business & Partnerships',
        },
        errors: {
          name: 'Please enter your name (at least 2 characters).',
          email: 'Please enter a valid email address.',
          message: 'Please include at least 15 characters describing your inquiry.',
        },
        mailtoReadyHeading: 'Message validated and ready to send.',
        mailtoReadyBody:
          'Because AHADEX Tools is a static privacy-first site without server-side form storage, choose WhatsApp or Gmail below to send your message directly:',
        whatsappSendBtn: 'Send via WhatsApp',
        mailtoOpenDraftBtn: 'Open Email Draft',
        gmailComposeBtn: 'Open in Gmail',
        mailtoSubjectTemplate: '[AHADEX Tools - {topic}] From {name}',
        mailtoBodyNameLabel: 'Name',
        mailtoBodyEmailLabel: 'Reply Email',
        mailtoBodyTopicLabel: 'Topic',
      },
      operatorHeading: 'Direct Contact Channels',
      operatorPrefix: 'AHADEX Tools (',
      operatorSuffix: ') is maintained independently with two official support channels:',
      whatsappContactLabel: 'WhatsApp (direct chat):',
      gmailContactLabel: 'Gmail (direct email):',
      categoriesHeading: 'Support Categories',
      cat1Label: 'Bug Reports & Feature Requests:',
      cat1BeforeWhatsapp: 'Message us on WhatsApp at ',
      cat1BetweenWhatsappAndGmail: ' or email ',
      cat1AfterGmail:
        ' with the tool path (for example /cv-maker/), browser version, and file format.',
      cat2Label: 'Privacy & Consent Inquiries:',
      cat2BeforeEmail: 'Email ',
      cat2AfterEmail:
        ' for privacy questions, CV Maker local storage details, or cookie preference support.',
      cat3Label: 'Business, Legal & Copyright Notices:',
      cat3BeforeEmail: 'Email ',
      cat3BetweenEmailAndWhatsapp: ' or reach out on WhatsApp at ',
      cat3AfterWhatsapp: ' for partnerships, terms, licensing, or takedown requests.',
      responseHeading: 'Response Time',
      responseBody:
        'We review WhatsApp messages and Gmail inquiries regularly and typically respond as quickly as possible within 1–2 business days. For urgent security or accessibility issues, include "URGENT" in your message.',
    },
    privacy: {
      h1: 'Privacy Policy',
      lastUpdated: 'Last updated: December 2026',
      introBeforeUrl: 'AHADEX Tools (',
      introAfterUrl:
        ', "we", "our", or "us") is an independent, privacy-first web utility platform. This policy explains accurately how client-side file processing, local browser storage (including CV Maker drafts), and optional third-party services operate on our site.',
      s1Heading: '1. Files You Process (Zero Server Upload)',
      s1Strong:
        'We do not receive, upload, store, or inspect any files you process using our tools.',
      s1BeforePdfLib:
        ' Image compression, image resizing, binary EXIF/GPS metadata removal, AI background removal and local AI face/object photo blurring (via client-side WebAssembly), PDF manipulation (via client-side ',
      s1AfterPdfLib:
        '), and CV PDF generation run exclusively inside your browser memory and Web Workers. Your source files and generated outputs remain strictly on your device.',
      s2HeadingPrefix: '2. Browser Storage (',
      s2HeadingSuffix: ') & Operational Data',
      s2IntroBeforeCode:
        'While we maintain zero user accounts and zero remote file databases, specific features save preferences or in-progress work locally inside your browser’s ',
      s2IntroAfterCode: ':',
      s2Item1TitlePrefix: 'CV Maker Draft & Portrait Photo Persistence (',
      s2Item1BeforeStrongPhoto:
        '): When you use our CV Maker tool, your selected template, profession preset, paper size preference, contact details, summary, work experience, education, skills, hobbies, and ',
      s2Item1StrongPhoto:
        'any optional profile photo you upload (stored locally as a JPEG or PNG data URL)',
      s2Item1AfterPhotoBeforeCode: ' are automatically saved in your browser’s ',
      s2Item1StrongNoUpload:
        'This draft data is never uploaded to, transmitted to, or stored on AHADEX servers.',
      s2Item1End:
        ' It remains strictly inside your device’s browser storage so accidental refreshes do not erase your edits.',
      s2Item2Title: 'How to Delete or Clear Your CV Draft:',
      s2Item2Part1:
        'You can permanently erase your saved CV draft and portrait photo at any time by clicking ',
      s2Item2ResetLabel: 'Reset Draft',
      s2Item2BetweenResetAndConfirm: ' (and confirming ',
      s2Item2ConfirmLabel: 'Confirm Reset',
      s2Item2BetweenConfirmAndRemove: ') inside the CV Maker editor toolbar, clicking ',
      s2Item2RemoveLabel: 'Remove photo',
      s2Item2BetweenRemoveAndCode:
        ' to delete only the uploaded image, or clearing website data / ',
      s2Item2AfterCode: ' in your browser’s privacy settings.',
      s2Item3Title: 'Shared or Public Device Privacy Risk:',
      s2Item3BeforeCode: 'Because browser ',
      s2Item3AfterCodeBeforeReset:
        ' persists across tab closures and browser restarts until manually cleared, anyone else using the same browser profile on a shared, work, school, or public computer could access or view your saved CV details and portrait photo if you leave them stored. Always click ',
      s2Item3AfterReset: ' or clear site storage before leaving a shared device.',
      s2Item4Title: 'Draft Loss When Clearing Browser Storage:',
      s2Item4Body:
        'Because CV drafts are stored exclusively on your current device and are never backed up or synced to our servers, clearing your browser cookies/site data, using private/incognito windows, uninstalling your browser, or switching devices will permanently delete or omit your saved draft.',
      s2Item5TitlePrefix: 'Local Consent Preferences (',
      s2Item5BeforeCode:
        '): Stores your optional analytics and advertising consent choices along with a decision timestamp. Both optional categories default to off (',
      s2Item5AfterCode: ').',
      s2Item6TitlePrefix: 'Pinned Favorite Tools (',
      s2Item6Body:
        '): Stores the list of tools you star/pin on the site so they stay pinned across visits on your current browser.',
      s2Item7Title: 'No Automated Error Telemetry or File Logging:',
      s2Item7Body:
        'AHADEX Tools does not transmit client JavaScript error logs, filenames, or file contents to any external logging server.',
      s3Heading: '3. Optional Third-Party Analytics, Advertising & Infrastructure',
      s3Intro:
        'Optional analytics and advertising remain disabled by default and only activate if both configured for a deployment and explicitly permitted by your consent settings:',
      s3ClarityTitle: 'Microsoft Clarity (consent-gated):',
      s3ClarityBeforeCode:
        'Unless disabled in environment configuration, Microsoft Clarity is configured cleanly behind our consent gate. When you grant optional analytics consent, Clarity loads its tag and collects aggregate interaction metrics (page views, scroll depth, navigation heatmaps) to improve tool usability. Clarity never reads local file buffers, uploaded images, or CV PDF exports, and revoking analytics consent immediately signals ',
      s3ClarityBetweenCodeAndLink: '. See the ',
      s3ClarityLinkLabel: 'Microsoft Privacy Statement',
      s3ClarityEnd: '.',
      s3AnalyticsTitle: 'Google Analytics (optional, consent-gated):',
      s3AnalyticsBeforeLink:
        'Only fires aggregate tool-usage events (without filenames or file contents) when a Measurement ID is configured and you have granted optional analytics consent (',
      s3AnalyticsLinkLabel: 'Google Privacy Policy',
      s3AnalyticsEnd: ').',
      s3AdsTitle: 'Google AdSense (optional, consent-gated):',
      s3AdsBeforeLink1:
        'Advertising slots inject Google AdSense scripts only when a verified publisher ID is configured and fail-closed consent requirements are satisfied—including explicit Google-certified IAB TCF v2.2/v2.3 CMP consent (Purpose 1 and Google Vendor 755 with a valid TC string) in the EEA, UK, and Switzerland, or a verified CMP signal and your optional advertising preference elsewhere. When active, Google and third-party vendors may use cookies to serve and measure ads based on prior visits. You can review ',
      s3AdsLink1Label: 'how Google uses data on partner sites',
      s3AdsBetween1And2: ' or manage personalized ad settings at ',
      s3AdsLink2Label: 'Google Ad Settings',
      s3AdsBetween2And3: ' and ',
      s3AdsLink3Label: 'aboutads.info',
      s3AdsBetween3And4: ' (',
      s3AdsLink4Label: 'Google Ads Policy',
      s3AdsEnd: ').',
      s3InfraTitle: 'Cloudflare Pages & Google Fonts:',
      s3InfraBeforeLink:
        'Static assets are delivered via Cloudflare Pages, which processes standard HTTP request metadata (IP address and user agent) transiently at the network edge for DDoS protection, routing, and security (',
      s3InfraLinkLabel: 'Cloudflare Privacy Policy',
      s3InfraEnd: '). Typography stylesheets and font files are served via Google Fonts.',
      s4Heading: '4. Cookies & Privacy Controls',
      s4BeforeCode: 'Essential site preferences and CV Maker drafts use browser ',
      s4AfterCodeBeforeBtn:
        ' rather than tracking cookies. Optional analytics or advertising scripts only set cookies if configured and explicitly enabled by your choice. You can review or update your choices anytime using ',
      s4BtnLabel: 'Privacy & Cookie Settings',
      s4BetweenBtnAndLink: ' or read our ',
      s4LinkLabel: 'Cookie & Storage Policy',
      s4End: '.',
      s5Heading: '5. Your Rights',
      s5Intro: 'Depending on your jurisdiction, you have the right to:',
      s5Items: [
        'Use every tool without enabling optional analytics or advertising',
        'Withdraw or customize consent preferences at any time',
        'Delete local CV Maker drafts via Reset Draft or clear browser site data and cookies via browser settings',
        'Lodge a complaint with your local data protection supervisory authority',
      ],
      s5Item3BeforeBold: 'Delete local CV Maker drafts via ',
      s5Item3Bold: 'Reset Draft',
      s5Item3AfterBold: ' or clear browser site data and cookies via browser settings',
      s6Heading: "6. Children's Privacy",
      s6Body:
        'Our tools are not directed at children under 13. We do not knowingly collect personal information from children.',
      s7Heading: '7. Changes to This Policy',
      s7Body:
        'We may update this policy when site features or integrations change. Updates will be published on this page with a revised update date.',
      s8Heading: '8. Operator Identity & Contact',
      s8BeforeUrl: 'AHADEX Tools (',
      s8AfterUrlBeforeEmail1:
        ') is an independently maintained web utility suite. For privacy or data questions, email ',
      s8BetweenEmails: ' or message us on WhatsApp at ',
      s8BetweenEmail2AndLink: ', or visit our ',
      s8LinkLabel: 'Contact page',
      s8End: '.',
    },
    terms: {
      h1: 'Terms of Service',
      lastUpdated: 'Last updated: December 2026',
      introBeforeUrl: 'By accessing or using AHADEX Tools (',
      introAfterUrl:
        '), you agree to these Terms of Service. If you do not agree, please discontinue use of the site.',
      s1Heading: '1. Use of Service',
      s1Body:
        'AHADEX Tools provides free, client-side browser utilities for image processing, PDF manipulation, and CV building. You may use them for personal or commercial workflows, subject to these terms.',
      s2Heading: '2. Acceptable Use',
      s2Intro: 'You agree not to use AHADEX Tools to:',
      s2Items: [
        'Process files you do not have legal rights or permission to handle',
        'Process illegal material, malware, or copyright-infringing content',
        'Attempt to disrupt, scrape abusively, or exploit site infrastructure',
        "Interfere with other visitors' access to the service",
      ],
      s3Heading: '3. No Warranty',
      s3Body:
        'All tools are provided "as is" without warranties of any kind, express or implied. We do not guarantee uninterrupted availability or fitness for a particular regulatory or hiring purpose.',
      s4Heading: '4. Local Processing, Drafts & Limitation of Liability',
      s4BeforeCode:
        'AHADEX Tools executes operations locally inside your browser without storing your files on remote servers. Any optional CV Maker draft saved in browser ',
      s4AfterCode:
        ' remains solely on your device and may be lost if browser storage is cleared or inaccessible on another device. We are not liable for data loss, file corruption, or consequential damages; always export your finished files and retain backups of originals.',
      s5Heading: '5. Intellectual Property',
      s5Body:
        'The AHADEX Tools brand, interface, and original documentation are protected under applicable copyright law. Documents, images, and CVs you generate remain 100% yours.',
      s6Heading: '6. Changes to Service & Terms',
      s6Body:
        'We may modify, add, or discontinue tools and update these terms as the site evolves. Continued use after updates are posted constitutes acceptance of the revised terms.',
      s7Heading: '7. Contact & Legal Notices',
      s7BeforeUrl: 'For legal, copyright, or compliance inquiries regarding AHADEX Tools (',
      s7BetweenUrlAndEmail1: '), email ',
      s7BetweenEmails: ' or contact us on WhatsApp at ',
      s7BetweenEmail2AndLink: ', or reach us via the ',
      s7LinkLabel: 'Contact page',
      s7End: '.',
    },
    disclaimer: {
      h1: 'Disclaimer',
      lastUpdated: 'Last updated: December 2026',
      s1Heading: 'General Information',
      s1BeforeUrl: 'The utilities and guides on AHADEX Tools (',
      s1AfterUrl:
        ') are provided for general informational and practical productivity use. While we build and test each utility carefully, we make no warranties regarding completeness, accuracy, or fitness for specialized legal, print, or archival workflows.',
      s2Heading: 'Client-Side File Processing & Local Drafts',
      s2BeforeCode:
        'All file tools run locally inside your browser with zero server uploads. Image and PDF conversion utilities hold buffers only transiently in browser memory, whereas our CV Maker optionally keeps your active draft and portrait data URL inside your device’s browser ',
      s2BetweenCodeAndStrong: ' so you do not lose unsaved edits. ',
      s2Strong: 'Always keep backups of original files and export completed CVs as PDFs',
      s2AfterStrong: ', because clearing browser data removes locally stored drafts.',
      s3Heading: 'No Professional Advice',
      s3Body:
        'Nothing on this site constitutes legal, hiring, financial, or compliance advice. Sample CV text and industry templates are illustrative starters meant to be customized with your real credentials.',
      s4Heading: 'External Links',
      s4Body:
        'Our pages may link to external standards, documentation, or partner policies. We do not control or assume responsibility for external websites.',
      s5Heading: 'Advertising',
      s5Body:
        'AHADEX Tools may display advertising (such as Google AdSense) only when approved, configured, and enabled by your consent preferences. Third-party ads do not represent endorsements by AHADEX Tools.',
      s6Heading: 'No Guarantee of Availability',
      s6Body:
        'We do not guarantee uninterrupted uptime; pages may occasionally be updated or temporarily unavailable during maintenance.',
      s7Heading: 'Contact',
      s7BeforeEmail: 'Questions about this disclaimer? Email ',
      s7BetweenEmailAndWhatsapp: ' or message us on WhatsApp at ',
      s7BetweenWhatsappAndLink: ', or visit our ',
      s7LinkLabel: 'Contact page',
      s7End: '.',
    },
    cookie: {
      h1: 'Cookie & Storage Policy',
      lastUpdated: 'Last updated: December 2026',
      introBeforeUrl: 'This policy explains how AHADEX Tools (',
      introBetweenUrlAndCode: ') uses browser storage (',
      introAfterCode:
        ') and optional third-party cookies, and how your privacy choices control analytics and advertising scripts.',
      manageHeading: 'Manage Your Preferences',
      manageBody:
        'Essential consent storage stays active so your choices are remembered. Optional analytics and advertising default to disabled until you explicitly allow them.',
      manageBtn: 'Manage Privacy Preferences',
      explainedHeading: 'Cookies & Local Storage Explained',
      explainedBeforeCode:
        'Cookies are small text files stored by your browser for websites or third-party scripts. Browser ',
      explainedAfterCode:
        ' stores key-value state strictly on your device without sending it in HTTP request headers.',
      categoriesHeading: 'Categories of Storage & Cookies',
      c1Heading: '1. Essential & Functional Browser Storage (Local Only)',
      c1BeforeCode: 'AHADEX Tools uses browser ',
      c1AfterCode:
        ' strictly on your device for three client-side functions (never transmitted to our servers):',
      c1Item1TitlePrefix: 'Consent Preferences (',
      c1Item1Desc:
        '): Remembers whether you allowed or declined optional analytics and advertising.',
      c1Item2TitlePrefix: 'CV Maker Draft & Optional Photo (',
      c1Item2BeforeReset:
        '): Automatically saves your in-progress CV text, template/role selection, and any uploaded portrait photo (as a local JPEG/PNG data URL) inside your browser until you click ',
      c1Item2ResetLabel: 'Reset Draft',
      c1Item2AfterReset:
        ' or clear browser storage. Avoid leaving sensitive drafts on shared devices.',
      c1Item3TitlePrefix: 'Pinned Favorite Tools (',
      c1Item3Desc: '): Remembers tools you star so they appear first in your tool directory.',
      c2Heading: '2. Optional Analytics Cookies (Disabled by Default)',
      c2Intro:
        'Microsoft Clarity and optional Google Analytics remain disabled (no analytics requests are sent) until you grant analytics consent via the consent banner or preference panel. When analytics consent is granted:',
      c2ClarityTitle: 'Microsoft Clarity:',
      c2ClarityBeforeCode1: 'Loads the Clarity script and sets analytical cookies (such as ',
      c2ClarityBetweenCodes: ' and ',
      c2ClarityAfterCode2BeforeConsentCode:
        ') to measure aggregate navigation and UX heatmaps without inspecting local files or CV contents. Revoking analytics consent immediately triggers ',
      c2ClarityBetweenConsentCodeAndLink: ' (see the ',
      c2ClarityLinkLabel: 'Microsoft Privacy Statement',
      c2ClarityEnd: ').',
      c2GaTitle: 'Google Analytics (when configured):',
      c2GaBeforeCode: 'Sends aggregate tool-usage counts without filenames or file contents via ',
      c2GaBetweenCodeAndLink: ' (opt out via ',
      c2GaLinkLabel: 'Google Analytics Opt-out',
      c2GaEnd: ').',
      c3Heading: '3. Optional Advertising Cookies (Disabled by Default)',
      c3BeforeCode: 'Google AdSense (',
      c3BetweenCodeAndLink1:
        ') never loads unless a verified publisher ID is configured, a Google-certified IAB TCF CMP (such as Google Privacy & Messaging) initializes first via window.__tcfapi, and valid consent is confirmed—including a valid TCF tcString, Purpose 1, and Google Advertising Products consent in the EEA, UK, and Switzerland, or explicit local opt-in only when the CMP confirms GDPR does not apply. If a valid CMP signal is unavailable, advertising fails closed and local browser preferences never substitute for TCF consent. Manage personalization via ',
      c3Link1Label: 'Google Ad Settings',
      c3BetweenLinks: ' or ',
      c3Link2Label: 'aboutads.info',
      c3End: '.',
      manageBrowserHeading: 'Managing Cookies & Storage in Your Browser',
      manageBrowserIntro:
        'You can inspect, block, or clear cookies and site storage in your browser settings:',
      browserInstructions: [
        {
          browser: 'Chrome:',
          steps: 'Settings → Privacy and security → Third-party cookies / Site data',
        },
        { browser: 'Firefox:', steps: 'Settings → Privacy & Security → Cookies and Site Data' },
        { browser: 'Safari:', steps: 'Settings → Privacy → Manage Website Data' },
        { browser: 'Edge:', steps: 'Settings → Cookies and site permissions' },
      ],
      manageBrowserOutroBeforeCode:
        'Blocking optional cookies or declining analytics/advertising never restricts any tool; every image, PDF, and CV tool continues to operate locally in your browser. Clearing ',
      manageBrowserOutroAfterCode:
        ' clears your saved consent choice, pinned tools, and any unsaved CV Maker draft.',
      contactHeading: 'Contact',
      contactBeforeEmail1: 'Questions about storage or cookies? Email ',
      contactBetweenEmails: ' or message us on WhatsApp at ',
      contactBetweenEmail2AndLink: ', or read our ',
      contactLinkLabel: 'Privacy Policy',
      contactEnd: '.',
    },
    notFound: {
      code: '404',
      h1: 'Page Not Found',
      body: "The page you're looking for doesn't exist or has been moved. Return home to access all browser tools.",
      backHomeBtn: 'Back to Home',
      browseToolsBtn: 'Browse Tools',
    },
  },
  bn: {
    about: {
      h1: 'AHADEX Tools সম্পর্কে',
      introPart1BeforeSite: 'AHADEX Tools (',
      introPart1AfterSite:
        ') একটি স্বাধীনভাবে পরিচালিত ফ্রি ব্রাউজার-ভিত্তিক ফাইল ও ডকুমেন্ট ইউটিলিটির সংগ্রহ, যা একটি মূল নীতিকে সামনে রেখে নির্মিত: ',
      introStrong:
        'প্রসেসিংয়ের জন্য আপনার ফাইল কখনোই দূরবর্তী সার্ভারে যায় না এবং ডিভাইসের বাইরে বের হয় না',
      introPart2:
        'প্রচলিত অনলাইন টুলগুলো আপনার ছবি বা ডকুমেন্ট তৃতীয় পক্ষের সার্ভারে আপলোড করে প্রসেস করার পর ডাউনলোড লিংক দেয়। AHADEX পুরোপুরি লোকাল-ফার্স্ট পদ্ধতি অনুসরণ করে: প্রতিটি টুল আপনার নিজের ব্রাউজারের স্ট্যান্ডার্ড Web API ব্যবহার করে সরাসরি আপনার ডিভাইসেই কাজ সম্পন্ন করে—সার্ভারে কোনো আপলোড হয় না।',
      whyBuiltHeading: 'আমরা কেন এটি তৈরি করেছি',
      whyBuiltBody:
        'আমাদের লক্ষ্য ছিল এমন কার্যকর ইমেজ, পিডিএফ ও সিভি তৈরির টুল সরবরাহ করা, যেখানে অ্যাকাউন্ট খোলা, সংবেদনশীল ফাইল অচেনা সার্ভারে পাঠানো বা সাধারণ ফাইল ডাউনলোডে পেওয়াল ও ওয়াটারমার্কের কোনো ঝামেলা থাকবে না।',
      howWorksHeading: 'এটি কীভাবে কাজ করে',
      howWorksBeforeOnnx:
        'আপনি যখন AHADEX-এর কোনো টুল চালু করেন, তখন সব কাজ আপনার ব্রাউজার ট্যাবের ভেতরেই হয়: বিচ্ছিন্ন Web Workers-এ Canvas API দিয়ে ছবি কম্প্রেস ও রিসাইজ হয়, লোকাল মেমোরিতে বাইনারি EXIF/XMP মেটাডেটা পরিষ্কার হয় এবং AI ব্যাকগ্রাউন্ড রিমুভাল ও লোকাল ফেস-অ্যাওয়্যার ফটো ব্লারিং চলে WebAssembly ইঞ্জিনে (',
      howWorksMidPdfLib: '), এবং পিডিএফ কম্প্রেশন, মার্জ, স্প্লিট, ইমেজ-টু-পিডিএফ ও সিভি পিডিএফ তৈরি হয় ',
      howWorksAfterPdfLib: ' দিয়ে সরাসরি লোকাল মেমোরিতে।',
      storageHeading: 'লোকাল স্টোরেজ ও সিভি মেকারের স্বচ্ছতা',
      storageBeforeCvBold:
        'সব ইমেজ ও পিডিএফ কনভার্সন টুল কাজ শেষে বা ট্যাব বন্ধ করলে মেমোরি থেকে বাফার মুছে ফেলে। তবে এডিট করার সময় পেজ রিফ্রেশ হলেও যেন তথ্য না হারায়, সেজন্য আমাদের ',
      storageCvLabel: 'CV Maker',
      storageAfterCvBeforePhoto: ' টুলটি আপনার সক্রিয় সিভি ড্রাফট—এবং ',
      storagePhotoStrong: 'আপলোড করা ঐচ্ছিক প্রোফাইল ছবিও (লোকাল JPEG/PNG data URL হিসেবে)',
      storageAfterPhotoBeforeStorageCode: '—সরাসরি আপনার ডিভাইসের ব্রাউজারের ',
      storageAfterStorageCodeBeforeReset:
        '-এ সংরক্ষণ করে (কখনোই AHADEX সার্ভারে নয়)। আপনি যেকোনো সময় এডিটরের ',
      storageResetLabel: 'Reset Draft',
      storageAfterReset:
        ' বাটন বা ব্রাউজারের সাইট-ডেটা সেটিংস থেকে ড্রাফটটি মুছে ফেলতে পারবেন। শেয়ার্ড বা পাবলিক কম্পিউটার ব্যবহার করলে কাজ শেষে ড্রাফট রিসেট করার পরামর্শ দেওয়া হচ্ছে।',
      dontDoHeading: 'আমরা যা করি না',
      dontDoItems: [
        'আমরা আপনার ফাইল, ছবি বা সিভি ড্রাফট কোনো দূরবর্তী সার্ভারে আপলোড করি না',
        'আমরা AHADEX সার্ভারে আপনার ফাইল বা ডকুমেন্টের কোনো মেটাডেটা সংরক্ষণ করি না',
        'আমরা অ্যাকাউন্ট নিবন্ধন বা লগইন বাধ্যতামূলক করি না',
        'আমরা আপনার ডাউনলোড করা ফাইলে কোনো ওয়াটারমার্ক বসাই না',
        'আমরা ব্যক্তিগত তথ্য বা প্রসেস করা ডকুমেন্ট বিক্রি করি না',
      ],
      engineeringHeading: 'প্রকৌশল মান ও স্থায়িত্ব',
      engineeringBody:
        'AHADEX Tools-এর প্রতিটি টুল স্বয়ংসম্পূর্ণ মডিউল হিসেবে তৈরি, যেখানে স্পষ্ট ফাইল সাইজ ও মেমোরি সীমা, স্বয়ংক্রিয় ইউনিট ও ব্রাউজার এন্ড-টু-এন্ড টেস্ট এবং বিস্তারিত নির্দেশিকা রয়েছে। মূল ইউটিলিটিগুলো কোনো পেওয়াল ছাড়াই ফ্রি থাকে; ডোমেইন ও হোস্টিং খরচ চালাতে কেবল সম্মতি-নির্ভর (consent-gated) ঐচ্ছিক বিজ্ঞাপন ব্যবহৃত হয়।',
      contactHeading: 'পরিচিতি ও যোগাযোগ',
      contactBeforeEmail: 'কোনো প্রশ্ন, বাগ রিপোর্ট বা পরামর্শ থাকলে ইমেইল করুন ',
      contactBetweenEmailAndWhatsapp: ' অথবা WhatsApp-এ বার্তা পাঠান ',
      contactBetweenWhatsappAndContactPage: ' নম্বরে, আমাদের ',
      contactPageLabel: 'যোগাযোগ পেজ',
      contactBetweenContactPageAndGithub: ' দেখুন, ওপেন-সোর্স কোড যাচাই করুন ',
      githubLabel: 'GitHub',
      contactBetweenGithubAndPrivacy: '-এ, অথবা আমাদের ',
      privacyPageLabel: 'প্রাইভেসি পলিসি',
      contactAfterPrivacy: ' পড়ুন।',
    },
    contact: {
      h1: 'যোগাযোগ করুন',
      intro:
        'কোনো প্রশ্ন, নতুন ফিচারের পরামর্শ বা বাগ রিপোর্ট আছে? সরাসরি নিচের WhatsApp বা Gmail-এ যোগাযোগ করুন অথবা এক ক্লিকে পাঠানোর জন্য একটি বার্তা প্রস্তুত করুন।',
      channels: {
        whatsappTitle: 'WhatsApp',
        whatsappDesc: 'দ্রুত সহায়তা, বাগ রিপোর্ট বা যেকোনো সাধারণ প্রশ্নের জন্য সরাসরি চ্যাট করুন।',
        whatsappBtn: 'WhatsApp-এ বার্তা পাঠান',
        gmailTitle: 'Gmail',
        gmailDesc: 'বিস্তারিত সাপোর্ট, প্রাইভেসি সংক্রান্ত অনুরোধ বা ব্যবসায়িক যোগাযোগের জন্য ইমেইল করুন।',
        gmailMailtoBtn: 'ইমেইল পাঠান',
        gmailWebBtn: 'Gmail-এ খুলুন',
      },
      form: {
        heading: 'দ্রুত বার্তা প্রস্তুত করুন',
        nameLabel: 'আপনার নাম',
        emailLabel: 'ইমেইল ঠিকানা',
        topicLabel: 'বিষয়',
        messageLabel: 'বার্তা',
        messagePlaceholder: 'বাগ রিপোর্ট করলে টুলের নাম, ব্রাউজার/ডিভাইস ও ফাইল ফরম্যাট উল্লেখ করুন...',
        submitBtn: 'যাচাই করে বার্তা প্রস্তুত করুন',
        topics: {
          bug: 'বাগ রিপোর্ট (Bug Report)',
          feature: 'ফিচার অনুরোধ (Feature Request)',
          privacy: 'প্রাইভেসি ও নিরাপত্তা',
          business: 'ব্যবসা ও পার্টনারশিপ',
        },
        errors: {
          name: 'অনুগ্রহ করে আপনার নাম লিখুন (কমপক্ষে ২ অক্ষর)।',
          email: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।',
          message: 'অনুগ্রহ করে আপনার বিষয়টি বিস্তারিত লিখুন (কমপক্ষে ১৫ অক্ষর)।',
        },
        mailtoReadyHeading: 'আপনার বার্তা যাচাই সম্পন্ন এবং পাঠানোর জন্য প্রস্তুত।',
        mailtoReadyBody:
          'AHADEX Tools একটি স্ট্যাটিক প্রাইভেসি-প্রথম ওয়েবসাইট হওয়ায় কোনো সার্ভারে ফর্ম ডেটা সংরক্ষণ করা হয় না। সরাসরি পাঠাতে নিচের WhatsApp বা Gmail বাটন ব্যবহার করুন:',
        whatsappSendBtn: 'WhatsApp-এ পাঠান',
        mailtoOpenDraftBtn: 'ইমেইল ড্রাফট খুলুন',
        gmailComposeBtn: 'Gmail-এ লিখুন',
        mailtoSubjectTemplate: '[AHADEX Tools - {topic}] প্রেরক: {name}',
        mailtoBodyNameLabel: 'নাম',
        mailtoBodyEmailLabel: 'উত্তর পাঠানোর ইমেইল',
        mailtoBodyTopicLabel: 'বিষয়',
      },
      operatorHeading: 'সরাসরি যোগাযোগের মাধ্যম',
      operatorPrefix: 'AHADEX Tools (',
      operatorSuffix:
        ') স্বাধীনভাবে পরিচালিত একটি প্ল্যাটফর্ম এবং নিচের দুটি অফিসিয়াল চ্যানেলের মাধ্যমে যোগাযোগ করা যায়:',
      whatsappContactLabel: 'WhatsApp (সরাসরি চ্যাট):',
      gmailContactLabel: 'Gmail (সরাসরি ইমেইল):',
      categoriesHeading: 'সাপোর্ট বিভাগসমূহ',
      cat1Label: 'বাগ রিপোর্ট ও ফিচার অনুরোধ:',
      cat1BeforeWhatsapp: 'WhatsApp-এ বার্তা পাঠান ',
      cat1BetweenWhatsappAndGmail: ' নম্বরে অথবা ইমেইল করুন ',
      cat1AfterGmail:
        ' ঠিকানায় (টুলের পাথ যেমন /cv-maker/, ব্রাউজারের সংস্করণ ও ফাইল ফরম্যাট উল্লেখ করুন)।',
      cat2Label: 'প্রাইভেসি ও সম্মতি সংক্রান্ত প্রশ্ন:',
      cat2BeforeEmail: 'গোপনীয়তা, সিভি মেকারের লোকাল স্টোরেজ বা কুকি পছন্দ সংক্রান্ত সহায়তার জন্য লিখুন ',
      cat2AfterEmail: ' ঠিকানায়।',
      cat3Label: 'ব্যবসায়িক, আইনি ও কপিরাইট নোটিশ:',
      cat3BeforeEmail: 'ব্যবসায়িক আলোচনা, শর্তাবলি বা লাইসেন্সিংয়ের জন্য ইমেইল করুন ',
      cat3BetweenEmailAndWhatsapp: ' অথবা WhatsApp-এ যোগাযোগ করুন ',
      cat3AfterWhatsapp: ' নম্বরে।',
      responseHeading: 'উত্তর দেওয়ার সময়সীমা',
      responseBody:
        'আমরা নিয়মিত WhatsApp বার্তা ও Gmail ইমেইল পর্যালোচনা করি এবং সাধারণত ১–২ কার্যদিবসের মধ্যে দ্রুত উত্তর দেওয়ার চেষ্টা করি। জরুরি নিরাপত্তা বা অ্যাক্সেসিবিলিটি সমস্যার ক্ষেত্রে বার্তার শুরুতে "URGENT" উল্লেখ করুন।',
    },
    privacy: {
      h1: 'প্রাইভেসি পলিসি',
      lastUpdated: 'সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬',
      introBeforeUrl: 'AHADEX Tools (',
      introAfterUrl:
        ', "আমরা" বা "আমাদের") একটি স্বাধীন ও প্রাইভেসি-প্রথম ওয়েব ইউটিলিটি প্ল্যাটফর্ম। এই নীতিমালায় ক্লায়েন্ট-সাইড ফাইল প্রসেসিং, লোকাল ব্রাউজার স্টোরেজ (সিভি মেকারের ড্রাফটসহ) এবং ঐচ্ছিক তৃতীয় পক্ষের সেবাগুলো কীভাবে কাজ করে তা স্পষ্টভাবে ব্যাখ্যা করা হয়েছে।',
      s1Heading: '১. আপনি যে ফাইলগুলো প্রসেস করেন (শূন্য সার্ভার আপলোড)',
      s1Strong:
        'আমাদের টুল ব্যবহার করে আপনি যে ফাইলগুলো প্রসেস করেন, আমরা তার কোনোটিই গ্রহণ, আপলোড, সংরক্ষণ বা পরিদর্শন করি না।',
      s1BeforePdfLib:
        ' ছবি কম্প্রেস করা, ছবি রিসাইজ করা, EXIF/GPS মেটাডেটা অপসারণ, AI ব্যাকগ্রাউন্ড রিমুভাল ও লোকাল AI ফেস/অবজেক্ট ফটো ব্লারিং (লোকাল WebAssembly দিয়ে), পিডিএফ সম্পাদনা (ক্লায়েন্ট-সাইড ',
      s1AfterPdfLib:
        ' দিয়ে) এবং সিভি পিডিএফ তৈরি—সবই একান্তভাবে আপনার ব্রাউজার মেমোরি ও Web Workers-এ চলে। আপনার মূল ফাইল এবং তৈরি হওয়া আউটপুট সম্পূর্ণভাবে আপনার ডিভাইসেই থাকে।',
      s2HeadingPrefix: '২. ব্রাউজার স্টোরেজ (',
      s2HeadingSuffix: ') ও অপারেশনাল ডেটা',
      s2IntroBeforeCode:
        'আমরা কোনো ইউজার অ্যাকাউন্ট বা দূরবর্তী ফাইল ডেটাবেস রাখি না; তবে কিছু নির্ধারিত ফিচার আপনার ব্রাউজারের ',
      s2IntroAfterCode: '-এ লোকালি পছন্দ বা চলমান কাজ সংরক্ষণ করে:',
      s2Item1TitlePrefix: 'সিভি মেকার ড্রাফট ও প্রোফাইল ছবি সংরক্ষণ (',
      s2Item1BeforeStrongPhoto:
        '): আপনি যখন আমাদের CV Maker টুল ব্যবহার করেন, তখন আপনার বাছাই করা টেমপ্লেট, পেশার ধরন, পেজ ফরম্যাট, যোগাযোগের তথ্য, সামারি, কাজের অভিজ্ঞতা, শিক্ষা, দক্ষতা, শখ এবং ',
      s2Item1StrongPhoto:
        'আপলোড করা যেকোনো ঐচ্ছিক প্রোফাইল ছবি (লোকাল JPEG বা PNG data URL হিসেবে সংরক্ষিত)',
      s2Item1AfterPhotoBeforeCode: ' স্বয়ংক্রিয়ভাবে আপনার ব্রাউজারের ',
      s2Item1StrongNoUpload: 'এই ড্রাফট ডেটা কখনোই AHADEX সার্ভারে আপলোড, প্রেরণ বা সংরক্ষণ করা হয় না।',
      s2Item1End:
        ' পেজ দুর্ঘটনাবশত রিফ্রেশ হলেও যেন আপনার লেখা হারিয়ে না যায়, সেজন্য এটি শুধু আপনার ডিভাইসের ব্রাউজার স্টোরেজে থাকে।',
      s2Item2Title: 'কীভাবে সিভি ড্রাফট মুছবেন বা পরিষ্কার করবেন:',
      s2Item2Part1: 'আপনি যেকোনো সময় সিভি এডিটর টুলবার থেকে ',
      s2Item2ResetLabel: 'Reset Draft',
      s2Item2BetweenResetAndConfirm: ' বাটনে ক্লিক করে (এবং ',
      s2Item2ConfirmLabel: 'Confirm Reset',
      s2Item2BetweenConfirmAndRemove:
        ' নিশ্চিত করে) সংরক্ষিত সিভি ড্রাফট ও ছবি সম্পূর্ণ মুছে ফেলতে পারেন। শুধু ছবি মুছতে ',
      s2Item2RemoveLabel: 'Remove photo',
      s2Item2BetweenRemoveAndCode:
        ' ক্লিক করুন, অথবা ব্রাউজারের প্রাইভেসি সেটিংস থেকে ওয়েবসাইটের ডেটা / ',
      s2Item2AfterCode: ' ক্লিয়ার করুন।',
      s2Item3Title: 'শেয়ার্ড বা পাবলিক ডিভাইসে গোপনীয়তার ঝুঁকি:',
      s2Item3BeforeCode: 'যেহেতু ব্রাউজারের ',
      s2Item3AfterCodeBeforeReset:
        ' ট্যাব বন্ধ করার বা ব্রাউজার রিস্টার্টের পরও ম্যানুয়ালি না মোছা পর্যন্ত থেকে যায়, তাই অফিস, স্কুল বা শেয়ার্ড কম্পিউটারের একই ব্রাউজার প্রোফাইল অন্য কেউ ব্যবহার করলে আপনার সংরক্ষিত সিভি ও ছবি দেখতে পেতে পারেন। শেয়ার্ড ডিভাইস ছাড়ার আগে অবশ্যই ',
      s2Item3AfterReset: ' ক্লিক করুন অথবা ব্রাউজারের সাইট-ডেটা মুছে ফেলুন।',
      s2Item4Title: 'ব্রাউজার স্টোরেজ পরিষ্কার করলে ড্রাফট হারিয়ে যাওয়া:',
      s2Item4Body:
        'যেহেতু সিভি ড্রাফট শুধু আপনার বর্তমান ডিভাইসে থাকে এবং সার্ভারে কোনো ব্যাকআপ রাখা হয় না, তাই ব্রাউজারের কুকি/সাইট ডেটা মুছলে, ইনকগনিটো/প্রাইভেট মোড ব্যবহার করলে, ব্রাউজার আনইনস্টল করলে বা অন্য ডিভাইসে গেলে আপনার সংরক্ষিত ড্রাফট স্থায়ীভাবে মুছে যাবে।',
      s2Item5TitlePrefix: 'লোকাল সম্মতির পছন্দ (',
      s2Item5BeforeCode:
        '): সময়সহ আপনার ঐচ্ছিক অ্যানালিটিক্স ও বিজ্ঞাপন সম্মতির সিদ্ধান্ত সংরক্ষণ করে। উভয় ঐচ্ছিক বিভাগ ডিফল্টভাবে বন্ধ (',
      s2Item5AfterCode: ') থাকে।',
      s2Item6TitlePrefix: 'পছন্দসই পিন করা টুলস (',
      s2Item6Body:
        '): আপনি যেসব টুল স্টার বা পিন করে রাখেন, সেগুলোর তালিকা আপনার বর্তমান ব্রাউজারে মনে রাখে যাতে পরের ভিজিটে সেগুলো আগে দেখা যায়।',
      s2Item7Title: 'কোনো স্বয়ংক্রিয় ত্রুটি টেলিমেট্রি বা ফাইল লগিং নেই:',
      s2Item7Body:
        'AHADEX Tools কোনো বাইরের লগিং সার্ভারে JavaScript এরর লগ, ফাইলের নাম বা ফাইলের ভেতরের তথ্য পাঠায় না।',
      s3Heading: '৩. ঐচ্ছিক তৃতীয় পক্ষের অ্যানালিটিক্স, বিজ্ঞাপন ও অবকাঠামো',
      s3Intro:
        'ঐচ্ছিক অ্যানালিটিক্স ও বিজ্ঞাপন ডিফল্টভাবে নিষ্ক্রিয় থাকে এবং কেবল তখনই সক্রিয় হয় যখন সেগুলো সাইটে কনফিগার করা থাকে ও আপনি স্পষ্টভাবে সম্মতি দেন:',
      s3ClarityTitle: 'Microsoft Clarity (সম্মতি-নির্ভর):',
      s3ClarityBeforeCode:
        'কনফিগারেশনে বন্ধ না থাকলে, Microsoft Clarity আমাদের সম্মতি গেটের মাধ্যমে নিয়ন্ত্রিত থাকে। আপনি ঐচ্ছিক অ্যানালিটিক্সে সম্মতি দিলে Clarity শুধু সাইটের ব্যবহারযোগ্যতা উন্নয়নে সামগ্রিক নেভিগেশন ও স্ক্রল মেট্রিক্স সংগ্রহ করে—কখনোই লোকাল ফাইল, আপলোড করা ছবি বা সিভি পিডিএফ পড়ে না। সম্মতি প্রত্যাহার করলে সাথে সাথেই ',
      s3ClarityBetweenCodeAndLink: ' সংকেত পাঠানো হয়। বিস্তারিত দেখুন ',
      s3ClarityLinkLabel: 'Microsoft Privacy Statement',
      s3ClarityEnd: '-এ।',
      s3AnalyticsTitle: 'Google Analytics (ঐচ্ছিক ও সম্মতি-নির্ভর):',
      s3AnalyticsBeforeLink:
        'কেবল Measurement ID কনফিগার করা থাকলে ও আপনি সম্মতি দিলে ফাইলের নাম বা বিষয়বস্তু ছাড়াই সামগ্রিক টুল ব্যবহারের সংখ্যা পাঠায় (',
      s3AnalyticsLinkLabel: 'Google Privacy Policy',
      s3AnalyticsEnd: ')।',
      s3AdsTitle: 'Google AdSense (ঐচ্ছিক ও সম্মতি-নির্ভর):',
      s3AdsBeforeLink1:
        'কেবল যাচাইকৃত পাবলিশার আইডি যুক্ত থাকলে এবং ফেইল-ক্লোজড সম্মতির শর্ত পূরণ হলেই—যার মধ্যে EEA, যুক্তরাজ্য ও সুইজারল্যান্ডে Google-সার্টিফাইড IAB TCF v2.2/v2.3 CMP সম্মতি (Purpose 1, Google Vendor 755 ও বৈধ TC স্ট্রিং) এবং অন্যান্য অঞ্চলে যাচাইকৃত CMP সিগন্যাল ও আপনার ঐচ্ছিক বিজ্ঞাপন সম্মতি অন্তর্ভুক্ত—তবেই Google AdSense স্ক্রিপ্ট লোড হয়। সক্রিয় অবস্থায় Google ও তৃতীয় পক্ষের ভেন্ডররা পূর্বের ভিজিটের ভিত্তিতে বিজ্ঞাপন দেখাতে কুকি ব্যবহার করতে পারে। দেখুন ',
      s3AdsLink1Label: 'পার্টনার সাইটে Google কীভাবে ডেটা ব্যবহার করে',
      s3AdsBetween1And2: ' অথবা ব্যক্তিগতকৃত বিজ্ঞাপন নিয়ন্ত্রণ করুন ',
      s3AdsLink2Label: 'Google Ad Settings',
      s3AdsBetween2And3: ' এবং ',
      s3AdsLink3Label: 'aboutads.info',
      s3AdsBetween3And4: ' (',
      s3AdsLink4Label: 'Google Ads Policy',
      s3AdsEnd: ')-তে।',
      s3InfraTitle: 'Cloudflare Pages ও Google Fonts:',
      s3InfraBeforeLink:
        'স্ট্যাটিক ফাইলগুলো Cloudflare Pages-এর মাধ্যমে পরিবেশিত হয়, যা DDoS সুরক্ষা, রাউটিং ও নিরাপত্তার জন্য নেটওয়ার্ক এজ-এ সাময়িকভাবে সাধারণ HTTP মেটাডেটা (IP ও User-Agent) প্রসেস করে (',
      s3InfraLinkLabel: 'Cloudflare Privacy Policy',
      s3InfraEnd: ')। ওয়েব ফন্ট স্টাইলশিট Google Fonts থেকে পরিবেশিত হয়।',
      s4Heading: '৪. কুকি ও প্রাইভেসি নিয়ন্ত্রণ',
      s4BeforeCode: 'প্রয়োজনীয় সাইট পছন্দ ও সিভি মেকার ড্রাফট ট্র্যাকিং কুকির বদলে ব্রাউজারের ',
      s4AfterCodeBeforeBtn:
        ' ব্যবহার করে। ঐচ্ছিক অ্যানালিটিক্স বা বিজ্ঞাপন স্ক্রিপ্ট কেবল কনফিগার করা থাকলে ও আপনার সম্মতি থাকলে কুকি সেট করে। আপনি যেকোনো সময় ',
      s4BtnLabel: 'প্রাইভেসি ও কুকি সেটিংস',
      s4BetweenBtnAndLink: ' থেকে আপনার পছন্দ বদলাতে পারেন অথবা আমাদের ',
      s4LinkLabel: 'কুকি ও স্টোরেজ নীতিমালা',
      s4End: ' পড়তে পারেন।',
      s5Heading: '৫. আপনার অধিকারসমূহ',
      s5Intro: 'আপনার অঞ্চলের আইন অনুযায়ী আপনার যেসব অধিকার রয়েছে:',
      s5Items: [
        'ঐচ্ছিক অ্যানালিটিক্স বা বিজ্ঞাপন চালু না করেই প্রতিটি টুল ব্যবহার করা',
        'যেকোনো সময় আপনার সম্মতির পছন্দ পরিবর্তন বা প্রত্যাহার করা',
        'সিভি মেকারের Reset Draft বাটন দিয়ে অথবা ব্রাউজার সেটিংস থেকে সাইট ডেটা ও কুকি মুছে ফেলা',
        'আপনার স্থানীয় ডেটা সুরক্ষা কর্তৃপক্ষের কাছে অভিযোগ দায়ের করা',
      ],
      s5Item3BeforeBold: 'সিভি মেকারের ',
      s5Item3Bold: 'Reset Draft',
      s5Item3AfterBold: ' বাটন বা ব্রাউজারের সাইট ডেটা সেটিংস থেকে লোকাল ড্রাফট মুছে ফেলা',
      s6Heading: '৬. শিশুদের গোপনীয়তা',
      s6Body:
        'আমাদের টুলগুলো ১৩ বছরের কম বয়সী শিশুদের জন্য তৈরি নয়। আমরা জেনেশুনে শিশুদের কাছ থেকে কোনো ব্যক্তিগত তথ্য সংগ্রহ করি না।',
      s7Heading: '৭. এই নীতিমালায় পরিবর্তন',
      s7Body:
        'সাইটের ফিচার বা ইন্টিগ্রেশন পরিবর্তন হলে আমরা এই নীতিমালা হালনাগাদ করতে পারি এবং সংশোধিত তারিখসহ এই পেজে প্রকাশ করব।',
      s8Heading: '৮. পরিচয় ও যোগাযোগ',
      s8BeforeUrl: 'AHADEX Tools (',
      s8AfterUrlBeforeEmail1:
        ') একটি স্বাধীনভাবে পরিচালিত ওয়েব ইউটিলিটি প্ল্যাটফর্ম। প্রাইভেসি বা ডেটা সংক্রান্ত প্রশ্নের জন্য ইমেইল করুন ',
      s8BetweenEmails: ' অথবা WhatsApp-এ বার্তা পাঠান ',
      s8BetweenEmail2AndLink: ' নম্বরে, কিংবা দেখুন আমাদের ',
      s8LinkLabel: 'যোগাযোগ পেজ',
      s8End: '।',
    },
    terms: {
      h1: 'ব্যবহারের শর্তাবলি',
      lastUpdated: 'সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬',
      introBeforeUrl: 'AHADEX Tools (',
      introAfterUrl:
        ') ব্যবহার করার মাধ্যমে আপনি এই ব্যবহারের শর্তাবলিতে সম্মত হচ্ছেন। শর্তগুলোর সাথে একমত না হলে অনুগ্রহ করে সাইটটি ব্যবহার করা থেকে বিরত থাকুন।',
      s1Heading: '১. সেবার ব্যবহার',
      s1Body:
        'AHADEX Tools ছবি প্রসেসিং, পিডিএফ সম্পাদনা এবং সিভি তৈরির জন্য ফ্রি ও ক্লায়েন্ট-সাইড ব্রাউজার ইউটিলিটি প্রদান করে। এই শর্তাবলি মেনে আপনি ব্যক্তিগত বা বাণিজ্যিক উভয় কাজে এগুলো ব্যবহার করতে পারবেন।',
      s2Heading: '২. গ্রহণযোগ্য ব্যবহার',
      s2Intro: 'আপনি সম্মত হচ্ছেন যে আপনি AHADEX Tools ব্যবহার করে নিচের কাজগুলো করবেন না:',
      s2Items: [
        'যে ফাইলগুলোর ওপর আপনার আইনি অধিকার বা অনুমতি নেই সেগুলো প্রসেস করা',
        'অবৈধ উপাদান, ম্যালওয়্যার বা কপিরাইট লঙ্ঘনকারী কনটেন্ট প্রসেস করা',
        'সাইটের অবকাঠামো বিঘ্নিত করা, অতিরিক্ত স্ক্র্যাপিং বা অপব্যবহারের চেষ্টা করা',
        'অন্য ব্যবহারকারীদের সেবা গ্রহণে বিঘ্ন সৃষ্টি করা',
      ],
      s3Heading: '৩. কোনো ওয়ারেন্টি নয়',
      s3Body:
        'সব টুলই কোনো প্রকার প্রত্যক্ষ বা পরোক্ষ গ্যারান্টি ছাড়াই "যেমন আছে" (as is) ভিত্তিতে দেওয়া হচ্ছে। নিরবচ্ছিন্ন প্রাপ্যতা বা কোনো নির্দিষ্ট আইনি/চাকরির মানদণ্ড পূরণের নিশ্চয়তা আমরা দিই না।',
      s4Heading: '৪. লোকাল প্রসেসিং, ড্রাফট ও দায়বদ্ধতার সীমা',
      s4BeforeCode:
        'AHADEX Tools কোনো দূরবর্তী সার্ভারে ফাইল না রেখে সরাসরি আপনার ব্রাউজারে কাজ সম্পন্ন করে। ব্রাউজারের ',
      s4AfterCode:
        '-এ সংরক্ষিত সিভি মেকারের যেকোনো ড্রাফট শুধু আপনার ডিভাইসে থাকে এবং ব্রাউজার স্টোরেজ মুছে ফেললে বা অন্য ডিভাইস থেকে দেখলে তা পাওয়া যাবে না। কোনো ডেটা হারানো বা ফাইল ক্ষতির জন্য আমরা দায়ী থাকব না; সর্বদা কাজ শেষে ফাইল এক্সপোর্ট করুন এবং মূল ফাইলের ব্যাকআপ রাখুন।',
      s5Heading: '৫. মেধাস্বত্ব অধিকার',
      s5Body:
        'AHADEX Tools-এর ব্র্যান্ড, ইন্টারফেস এবং মূল ডকুমেন্টেশন প্রযোজ্য কপিরাইট আইন দ্বারা সুরক্ষিত। আপনি যে ডকুমেন্ট, ছবি এবং সিভি তৈরি করবেন তার ১০০% মালিকানা আপনারই।',
      s6Heading: '৬. সেবা ও শর্তাবলিতে পরিবর্তন',
      s6Body:
        'সাইটের উন্নয়নের সাথে আমরা নতুন টুল যোগ, পরিবর্তন বা অপসারণ এবং এই শর্তাবলি হালনাগাদ করতে পারি। পরিবর্তনের পর ব্যবহার চালিয়ে গেলে আপনি নতুন শর্ত মেনে নিয়েছেন বলে গণ্য হবে।',
      s7Heading: '৭. যোগাযোগ ও আইনি নোটিশ',
      s7BeforeUrl: 'AHADEX Tools (',
      s7BetweenUrlAndEmail1: ') সংক্রান্ত আইনি, কপিরাইট বা কমপ্লায়েন্স বিষয়ে ইমেইল করুন ',
      s7BetweenEmails: ' ঠিকানায় বা WhatsApp-এ যোগাযোগ করুন ',
      s7BetweenEmail2AndLink: ' নম্বরে, অথবা আমাদের ',
      s7LinkLabel: 'যোগাযোগ পেজ',
      s7End: '-এর মাধ্যমে।',
    },
    disclaimer: {
      h1: 'দায়মুক্তি (ডিসক্লেইমার)',
      lastUpdated: 'সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬',
      s1Heading: 'সাধারণ তথ্য',
      s1BeforeUrl: 'AHADEX Tools (',
      s1AfterUrl:
        ')-এ থাকা ইউটিলিটি ও নির্দেশিকাগুলো সাধারণ তথ্য ও দৈনন্দিন উৎপাদনশীলতার কাজে ব্যবহারের জন্য দেওয়া হয়েছে। প্রতিটি টুল যত্নসহকারে তৈরি ও পরীক্ষিত হলেও কোনো বিশেষায়িত আইনি, প্রিন্টিং বা আর্কাইভ কাজের জন্য সম্পূর্ণ নিশ্চয়তা দেওয়া হয় না।',
      s2Heading: 'ক্লায়েন্ট-সাইড ফাইল প্রসেসিং ও লোকাল ড্রাফট',
      s2BeforeCode:
        'সব ফাইল টুল সার্ভারে কোনো আপলোড ছাড়াই আপনার ব্রাউজারে চলে। ইমেজ ও পিডিএফ কনভার্সন টুল ফাইলগুলো শুধু সাময়িকভাবে মেমোরিতে রাখে, আর আমাদের সিভি মেকার আপনার চলমান ড্রাফট ও ছবির data URL আপনার ডিভাইসের ব্রাউজারের ',
      s2BetweenCodeAndStrong: '-এ রাখে যাতে অসাবধানতাবশত কাজ হারিয়ে না যায়। ',
      s2Strong: 'সর্বদা মূল ফাইলের ব্যাকআপ রাখুন এবং সম্পূর্ণ সিভি PDF হিসেবে এক্সপোর্ট করে সংরক্ষণ করুন',
      s2AfterStrong: ', কারণ ব্রাউজার ডেটা মুছলে লোকাল ড্রাফটও মুছে যায়।',
      s3Heading: 'পেশাদার পরামর্শ নয়',
      s3Body:
        'এই সাইটের কোনো তথ্য আইনি, নিয়োগ, আর্থিক বা পেশাগত পরামর্শ হিসেবে গণ্য হবে না। সিভির ডেমো টেক্সটগুলো কেবল উদাহরণ, যেগুলোতে আপনার নিজের প্রকৃত তথ্য বসিয়ে ব্যবহার করবেন।',
      s4Heading: 'বহিঃস্থ লিংক',
      s4Body:
        'আমাদের পেজগুলোতে বিভিন্ন মানদণ্ড, ডকুমেন্টেশন বা পার্টনার নীতিমালার লিংক থাকতে পারে। বাইরের ওয়েবসাইটের কনটেন্ট বা নীতির জন্য আমরা দায়ী নই।',
      s5Heading: 'বিজ্ঞাপন',
      s5Body:
        'AHADEX Tools-এ কেবল অনুমোদিত, কনফিগারকৃত এবং আপনার সম্মতি সাপেক্ষে বিজ্ঞাপন (যেমন Google AdSense) প্রদর্শিত হতে পারে। তৃতীয় পক্ষের বিজ্ঞাপন আমাদের কোনো অনুমোদন বোঝায় না।',
      s6Heading: 'প্রাপ্যতার নিশ্চয়তা নয়',
      s6Body:
        'আমরা সার্বক্ষণিক নিরবচ্ছিন্ন আপটাইমের নিশ্চয়তা দিই না; রক্ষণাবেক্ষণ বা আপডেটের সময় সাইট সাময়িকভাবে পরিবর্তিত হতে পারে।',
      s7Heading: 'যোগাযোগ',
      s7BeforeEmail: 'এই ডিসক্লেইমার সম্পর্কে কোনো প্রশ্ন থাকলে ইমেইল করুন ',
      s7BetweenEmailAndWhatsapp: ' অথবা WhatsApp-এ বার্তা পাঠান ',
      s7BetweenWhatsappAndLink: ' নম্বরে, কিংবা ভিজিট করুন আমাদের ',
      s7LinkLabel: 'যোগাযোগ পেজ',
      s7End: '।',
    },
    cookie: {
      h1: 'কুকি ও স্টোরেজ নীতিমালা',
      lastUpdated: 'সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬',
      introBeforeUrl: 'এই নীতিমালায় AHADEX Tools (',
      introBetweenUrlAndCode: ') কীভাবে ব্রাউজার স্টোরেজ (',
      introAfterCode:
        ') ও ঐচ্ছিক তৃতীয় পক্ষের কুকি ব্যবহার করে এবং কীভাবে আপনার পছন্দ অ্যানালিটিক্স ও বিজ্ঞাপন নিয়ন্ত্রণ করে তা ব্যাখ্যা করা হয়েছে।',
      manageHeading: 'আপনার পছন্দ পরিচালনা করুন',
      manageBody:
        'প্রয়োজনীয় সম্মতি স্টোরেজ সক্রিয় থাকে যেন আপনার পছন্দ মনে রাখা যায়। ঐচ্ছিক অ্যানালিটিক্স ও বিজ্ঞাপন আপনি স্পষ্টভাবে অনুমতি না দেওয়া পর্যন্ত বন্ধ থাকে।',
      manageBtn: 'প্রাইভেসি পছন্দ পরিবর্তন করুন',
      explainedHeading: 'কুকি ও লোকাল স্টোরেজ কী',
      explainedBeforeCode:
        'কুকি হলো ওয়েবসাইট বা তৃতীয় পক্ষের স্ক্রিপ্টের জন্য ব্রাউজারে সংরক্ষিত ছোট টেক্সট ফাইল। অন্যদিকে ব্রাউজার ',
      explainedAfterCode:
        'HTTP রিকোয়েস্টের মাধ্যমে সার্ভারে না পাঠিয়েই সরাসরি আপনার ডিভাইসে key-value তথ্য জমা রাখে।',
      categoriesHeading: 'স্টোরেজ ও কুকির বিভাগসমূহ',
      c1Heading: '১. প্রয়োজনীয় ও কার্যকরী ব্রাউজার স্টোরেজ (শুধুই লোকাল)',
      c1BeforeCode: 'AHADEX Tools কেবল তিনটি ক্লায়েন্ট-সাইড সুবিধার জন্য আপনার ডিভাইসে ব্রাউজার ',
      c1AfterCode: ' ব্যবহার করে (কখনোই আমাদের সার্ভারে পাঠানো হয় না):',
      c1Item1TitlePrefix: 'সম্মতি পছন্দ (',
      c1Item1Desc: '): আপনি ঐচ্ছিক অ্যানালিটিক্স ও বিজ্ঞাপনের অনুমতি দিয়েছেন কি না তা মনে রাখে।',
      c1Item2TitlePrefix: 'সিভি মেকার ড্রাফট ও ঐচ্ছিক ছবি (',
      c1Item2BeforeReset: '): আপনি এডিটর থেকে ',
      c1Item2ResetLabel: 'Reset Draft',
      c1Item2AfterReset:
        ' চাপার বা ব্রাউজার স্টোরেজ মোছার আগ পর্যন্ত আপনার সিভির লেখা, টেমপ্লেট/পেশা এবং আপলোড করা প্রোফাইল ছবি (লোকাল data URL হিসেবে) ব্রাউজারে সংরক্ষণ করে। শেয়ার্ড ডিভাইসে সংবেদনশীল ড্রাফট রেখে যাবেন না।',
      c1Item3TitlePrefix: 'পছন্দের পিন করা টুলস (',
      c1Item3Desc: '): আপনি যে টুলগুলোতে স্টার দিয়েছেন সেগুলো তালিকার শুরুতে দেখাতে মনে রাখে।',
      c2Heading: '২. ঐচ্ছিক অ্যানালিটিক্স কুকি (ডিফল্টভাবে বন্ধ)',
      c2Intro:
        'আপনি সম্মতি ব্যানার বা সেটিংস থেকে অনুমতি না দেওয়া পর্যন্ত Microsoft Clarity এবং ঐচ্ছিক Google Analytics সম্পূর্ণ বন্ধ থাকে (সম্মতি ছাড়া কোনো অ্যানালিটিক্স রিকোয়েস্ট পাঠানো হয় না)। অনুমতি দিলে:',
      c2ClarityTitle: 'Microsoft Clarity:',
      c2ClarityBeforeCode1: 'Clarity স্ক্রিপ্ট লোড হয়ে অ্যানালিটিক্যাল কুকি (যেমন ',
      c2ClarityBetweenCodes: ' ও ',
      c2ClarityAfterCode2BeforeConsentCode:
        ') ব্যবহার করে লোকাল ফাইল বা সিভি না দেখেই সামগ্রিক নেভিগেশন পরিমাপ করে। সম্মতি বাতিল করলে সঙ্গে সঙ্গে ',
      c2ClarityBetweenConsentCodeAndLink: ' ট্রিগার হয় (দেখুন ',
      c2ClarityLinkLabel: 'Microsoft Privacy Statement',
      c2ClarityEnd: ')।',
      c2GaTitle: 'Google Analytics (কনফিগার করা থাকলে):',
      c2GaBeforeCode: 'ফাইলের নাম বা বিষয়বস্তু ছাড়া শুধু টুল ব্যবহারের সংখ্যা পাঠায় ',
      c2GaBetweenCodeAndLink: ' দিয়ে (অপ্ট-আউট করুন ',
      c2GaLinkLabel: 'Google Analytics Opt-out',
      c2GaEnd: ')।',
      c3Heading: '৩. ঐচ্ছিক বিজ্ঞাপন কুকি (ডিফল্টভাবে বন্ধ)',
      c3BeforeCode: 'Google AdSense (',
      c3BetweenCodeAndLink1:
        ') কখনোই লোড হয় না যতক্ষণ না বৈধ পাবলিশার আইডি যুক্ত থাকে, একটি Google-certified IAB TCF CMP (যেমন Google Privacy & Messaging) আগে window.__tcfapi-এ চালু হয় এবং বৈধ সম্মতি নিশ্চিত হয়—EEA, যুক্তরাজ্য ও সুইজারল্যান্ডে বৈধ TCF tcString, Purpose 1 ও Google Advertising Products সম্মতি এবং কেবল CMP যখন নিশ্চিত করে GDPR প্রযোজ্য নয় তখন লোকাল সম্মতি প্রয়োজন হয়। বৈধ CMP সিগন্যাল না থাকলে বিজ্ঞাপন fail closed অবস্থায় বন্ধ থাকে এবং localStorage কখনোই TCF সম্মতির বিকল্প হিসেবে ব্যবহৃত হয় না। পার্সোনালাইজেশন নিয়ন্ত্রণ করুন ',
      c3Link1Label: 'Google Ad Settings',
      c3BetweenLinks: ' অথবা ',
      c3Link2Label: 'aboutads.info',
      c3End: '-এ।',
      manageBrowserHeading: 'ব্রাউজারে কুকি ও স্টোরেজ নিয়ন্ত্রণ',
      manageBrowserIntro:
        'আপনার ব্রাউজারের সেটিংস থেকে কুকি ও সাইট স্টোরেজ দেখা, ব্লক বা পরিষ্কার করা যাবে:',
      browserInstructions: [
        {
          browser: 'Chrome:',
          steps: 'Settings → Privacy and security → Third-party cookies / Site data',
        },
        { browser: 'Firefox:', steps: 'Settings → Privacy & Security → Cookies and Site Data' },
        { browser: 'Safari:', steps: 'Settings → Privacy → Manage Website Data' },
        { browser: 'Edge:', steps: 'Settings → Cookies and site permissions' },
      ],
      manageBrowserOutroBeforeCode:
        'ঐচ্ছিক কুকি বন্ধ রাখলে আমাদের কোনো টুলের কাজ বাধাগ্রস্ত হয় না; প্রতিটি ইমেজ, পিডিএফ ও সিভি টুল স্বাভাবিকভাবেই কাজ করে। তবে ',
      manageBrowserOutroAfterCode:
        ' মুছে ফেললে আপনার সংরক্ষিত সম্মতি, পছন্দের টুল তালিকা এবং অসংরক্ষিত সিভি ড্রাফট মুছে যাবে।',
      contactHeading: 'যোগাযোগ',
      contactBeforeEmail1: 'স্টোরেজ বা কুকি নিয়ে প্রশ্ন থাকলে ইমেইল করুন ',
      contactBetweenEmails: ' ঠিকানায় বা WhatsApp-এ যোগাযোগ করুন ',
      contactBetweenEmail2AndLink: ' নম্বরে, অথবা পড়ুন আমাদের ',
      contactLinkLabel: 'প্রাইভেসি পলিসি',
      contactEnd: '।',
    },
    notFound: {
      code: '৪০৪',
      h1: 'পেজটি পাওয়া যায়নি',
      body: 'আপনি যে পেজটি খুঁজছেন তা আর নেই বা ঠিকানা পরিবর্তিত হয়েছে। সব ব্রাউজার টুল ব্যবহার করতে হোমপেজে ফিরে যান।',
      backHomeBtn: 'হোমে ফিরে যান',
      browseToolsBtn: 'সব টুল দেখুন',
    },
  },
  ar: {
    about: {
      h1: 'من نحن — أدوات AHADEX',
      introPart1BeforeSite: 'موقع أدوات AHADEX (',
      introPart1AfterSite:
        ') هو مجموعة مستقلة من الأدوات المجانية لمعالجة الملفات والمستندات داخل المتصفح، مبنية على مبدأ أساسي واحد: ',
      introStrong: 'لا تغادر ملفاتك جهازك أبداً ولا تُرفع للمعالجة على خوادم بعيدة',
      introPart2:
        'تعتمد المواقع التقليدية على رفع صورك ومستنداتك إلى خوادم خارجية ثم إرسال ملف التنزيل إليك. أما AHADEX فيتبنى المعالجة المحلية أولاً: كل أداة تعمل داخل متصفحك عبر واجهات الويب القياسية وتُعالج ملفاتك مباشرة على جهازك دون أي رفع إلى الخادم.',
      whyBuiltHeading: 'لماذا أنشأنا هذه المنصة',
      whyBuiltBody:
        'أردنا توفير أدوات عملية للصور وملفات PDF وبناء السيرة الذاتية تعمل بسلاسة دون فرض إنشاء حساب، ودون رفع المستندات الحساسة إلى خوادم مجهولة، ودون حجب النتائج خلف اشتراكات أو علامات مائية.',
      howWorksHeading: 'كيف تعمل الأدوات',
      howWorksBeforeOnnx:
        'عند فتح أي أداة في AHADEX، تتم المعالجة بالكامل داخل تبويب المتصفح: ضغط الصور وتغيير أبعادها عبر Canvas API داخل Web Workers معزولة، وإزالة بيانات EXIF/XMP الثنائية في الذاكرة المحلية، وإزالة الخلفية وتمويه الوجوه والعناصر بالذكاء الاصطناعي محلياً عبر WebAssembly باستخدام ',
      howWorksMidPdfLib:
        '، بينما تعمل أدوات ضغط PDF والدمج والتقسيم وتحويل الصور إلى PDF وتوليد السيرة الذاتية باستخدام ',
      howWorksAfterPdfLib: ' مباشرة في الذاكرة المحلية.',
      storageHeading: 'التخزين المحلي وشفافية منشئ السيرة الذاتية',
      storageBeforeCvBold:
        'تقوم جميع أدوات تحويل الصور و PDF بالتخلص من البيانات المؤقتة فور إعادة الضبط أو إغلاق التبويب. ولحماية تعديلاتك من الضياع عند إعادة تحميل الصفحة، يقوم ',
      storageCvLabel: 'منشئ السيرة الذاتية (CV Maker)',
      storageAfterCvBeforePhoto: ' بحفظ مسودتك النشطة تلقائياً—بما في ذلك ',
      storagePhotoStrong: 'أي صورة شخصية اختيارية ترفعها (محفوظة محلياً بصيغة JPEG أو PNG data URL)',
      storageAfterPhotoBeforeStorageCode: '—داخل وحدة التخزين المحلية لمتصفحك ',
      storageAfterStorageCodeBeforeReset:
        ' فقط (ولا تصل أبداً إلى خوادم AHADEX). يمكنك مسح المسودة في أي وقت عبر زر ',
      storageResetLabel: 'Reset Draft',
      storageAfterReset:
        ' أو من إعدادات بيانات الموقع في المتصفح، وننصح دائماً بمسح المسودة قبل مغادرة أي جهاز مشترك.',
      dontDoHeading: 'ما لا نقوم به أبداً',
      dontDoItems: [
        'لا نرفع ملفاتك أو صورك أو مسودات سيرتك الذاتية إلى أي خادم بعيد',
        'لا نخزن ملفاتك أو بيانات المستندات الوصفية على خوادم AHADEX',
        'لا نطلب تسجيل حساب أو تسجيل دخول',
        'لا نضع علامات مائية على ملفاتك المُنزلة',
        'لا نبيع البيانات الشخصية أو المستندات المعالجة',
      ],
      engineeringHeading: 'الجودة الهندسية والاستدامة',
      engineeringBody:
        'صُممت كل أداة في AHADEX كوحدة مستقلة بحدود واضحة لحجم الملف والذاكرة واختبارات تلقائية شاملة ودليل استخدام مفصل. تبقى جميع الأدوات مجانية بدون حواجز دفع؛ وتساعد الإعلانات الاختيارية المعتمدة على الموافقة فقط في تغطية تكاليف النطاق والاستضافة.',
      contactHeading: 'الهوية والتواصل',
      contactBeforeEmail: 'هل لديك أسئلة أو تقارير أخطاء أو ملاحظات؟ راسلنا عبر ',
      contactBetweenEmailAndWhatsapp: ' أو تواصل معنا عبر واتساب على ',
      contactBetweenWhatsappAndContactPage: ' أو زر ',
      contactPageLabel: 'صفحة اتصل بنا',
      contactBetweenContactPageAndGithub: ' أو تفحص الشيفرة المصدرية المفتوحة على ',
      githubLabel: 'GitHub',
      contactBetweenGithubAndPrivacy: ' أو راجع ',
      privacyPageLabel: 'سياسة الخصوصية',
      contactAfterPrivacy: '.',
    },
    contact: {
      h1: 'اتصل بنا',
      intro:
        'هل لديك سؤال أو اقتراح لميزة جديدة أو تقرير عن خطأ؟ تواصل معنا مباشرة عبر واتساب أو Gmail أدناه، أو جهّز رسالتك لإرسالها بنقرة واحدة.',
      channels: {
        whatsappTitle: 'واتساب (WhatsApp)',
        whatsappDesc: 'محادثة مباشرة للدعم السريع أو الإبلاغ عن الأخطاء أو الاستفسارات العامة.',
        whatsappBtn: 'تواصل عبر واتساب',
        gmailTitle: 'Gmail',
        gmailDesc: 'بريد مباشر للاستفسارات التفصيلية أو طلبات الخصوصية أو الأعمال.',
        gmailMailtoBtn: 'إرسال بريد إلكتروني',
        gmailWebBtn: 'الفتح في Gmail',
      },
      form: {
        heading: 'جهّز رسالة سريعة',
        nameLabel: 'الاسم',
        emailLabel: 'البريد الإلكتروني',
        topicLabel: 'الموضوع',
        messageLabel: 'الرسالة',
        messagePlaceholder:
          'اذكر اسم الأداة ونوع المتصفح/النظام وصيغة الملف عند الإبلاغ عن مشكلة...',
        submitBtn: 'التحقق وتجهيز الرسالة',
        topics: {
          bug: 'الإبلاغ عن خطأ',
          feature: 'اقتراح ميزة جديدة',
          privacy: 'الخصوصية والأمان',
          business: 'الأعمال والشراكات',
        },
        errors: {
          name: 'يرجى إدخال اسمك (حرفين على الأقل).',
          email: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
          message: 'يرجى كتابة 15 حرفاً على الأقل لتوضيح استفسارك.',
        },
        mailtoReadyHeading: 'تم التحقق من الرسالة وهي جاهزة للإرسال.',
        mailtoReadyBody:
          'نظراً لأن موقع أدوات AHADEX يعمل بشكل ثابت ويضع الخصوصية أولاً دون تخزين نماذج على الخادم، اختر الإرسال عبر واتساب أو Gmail أدناه:',
        whatsappSendBtn: 'إرسال عبر واتساب',
        mailtoOpenDraftBtn: 'فتح مسودة البريد الإلكتروني',
        gmailComposeBtn: 'الفتح في Gmail',
        mailtoSubjectTemplate: '[AHADEX Tools - {topic}] من {name}',
        mailtoBodyNameLabel: 'الاسم',
        mailtoBodyEmailLabel: 'بريد الرد',
        mailtoBodyTopicLabel: 'الموضوع',
      },
      operatorHeading: 'قنوات التواصل المباشر',
      operatorPrefix: 'يتم تشغيل موقع أدوات AHADEX (',
      operatorSuffix: ') بشكل مستقل مع قناتي تواصل رسميتين مباشرتين:',
      whatsappContactLabel: 'واتساب (محادثة مباشرة):',
      gmailContactLabel: 'Gmail (بريد مباشر):',
      categoriesHeading: 'فئات الدعم',
      cat1Label: 'تقارير الأخطاء واقتراحات الميزات:',
      cat1BeforeWhatsapp: 'راسلنا على واتساب عبر ',
      cat1BetweenWhatsappAndGmail: ' أو أرسل بريداً إلى ',
      cat1AfterGmail: ' متضمناً مسار الأداة (مثل /cv-maker/) وإصدار المتصفح وصيغة الملف.',
      cat2Label: 'استفسارات الخصوصية والموافقة:',
      cat2BeforeEmail: 'راسل ',
      cat2AfterEmail:
        ' للاستفسارات حول الخصوصية وتفاصيل التخزين المحلي لمنشئ السيرة الذاتية أو إعدادات ملفات الارتباط.',
      cat3Label: 'الأعمال والإشعارات القانونية وحقوق النشر:',
      cat3BeforeEmail: 'راسل ',
      cat3BetweenEmailAndWhatsapp: ' أو تواصل عبر واتساب على ',
      cat3AfterWhatsapp: ' للاستفسار حول الشراكات أو الشروط أو التراخيص أو طلبات الإزالة.',
      responseHeading: 'وقت الاستجابة',
      responseBody:
        'نراجع رسائل واتساب وبريد Gmail بانتظام ونرد عادة خلال 1–2 يوم عمل. للمسائل العاجلة المتعلقة بالأمان أو إمكانية الوصول، أضف كلمة "URGENT" في رسالتك.',
    },
    privacy: {
      h1: 'سياسة الخصوصية',
      lastUpdated: 'آخر تحديث: ديسمبر 2026',
      introBeforeUrl: 'تُعد منصة أدوات AHADEX (',
      introAfterUrl:
        '، ويُشار إليها بـ «نحن») منصة ويب مستقلة تضع الخصوصية أولاً. توضح هذه السياسة بدقة آلية معالجة الملفات محلياً، والتخزين المحلي في المتصفح (بما في ذلك مسودات منشئ السيرة الذاتية)، والخدمات الاختيارية للجهات الخارجية.',
      s1Heading: '1. الملفات التي تعالجها (دون رفع إلى الخادم)',
      s1Strong: 'نحن لا نستقبل ولا نرفع ولا نخزن ولا نفحص أي ملفات تعالجها عبر أدواتنا.',
      s1BeforePdfLib:
        ' يتم ضغط الصور وتغيير أبعادها، وإزالة بيانات EXIF/GPS، وإزالة الخلفية وتمويه الوجوه والعناصر بالذكاء الاصطناعي (عبر WebAssembly محلياً)، ومعالجة ملفات PDF (عبر ',
      s1AfterPdfLib:
        ' من جانب العميل) وتوليد السيرة الذاتية حصرياً داخل ذاكرة متصفحك و Web Workers. وتبقى ملفاتك الأصلية والمخرجات على جهازك فقط.',
      s2HeadingPrefix: '2. تخزين المتصفح (',
      s2HeadingSuffix: ') والبيانات التشغيلية',
      s2IntroBeforeCode:
        'بينما لا نحتفظ بأي حسابات مستخدمين أو قواعد بيانات ملفات، تقوم ميزات محددة بحفظ التفضيلات أو التقدم محلياً داخل ',
      s2IntroAfterCode: ' في متصفحك:',
      s2Item1TitlePrefix: 'حفظ مسودة السيرة الذاتية والصورة الشخصية (',
      s2Item1BeforeStrongPhoto:
        '): عند استخدام أداة منشئ السيرة الذاتية، يتم حفظ القالب المختار والمهنة وحجم الورق وبيانات التواصل والملخص والخبرات والتعليم والمهارات والهوايات، بالإضافة إلى ',
      s2Item1StrongPhoto: 'أي صورة شخصية اختيارية ترفعها (محفوظة محلياً بصيغة JPEG أو PNG data URL)',
      s2Item1AfterPhotoBeforeCode: ' تلقائياً داخل ',
      s2Item1StrongNoUpload:
        'لا يتم رفع بيانات المسودة هذه أو إرسالها أو تخزينها على خوادم AHADEX إطلاقاً.',
      s2Item1End: ' وتبقى فقط في متصفح جهازك حتى لا تضيع تعديلاتك عند تحديث الصفحة عن طريق الخطأ.',
      s2Item2Title: 'كيفية حذف أو مسح مسودة السيرة الذاتية:',
      s2Item2Part1: 'يمكنك مسح مسودة السيرة الذاتية والصورة نهائياً في أي وقت بالنقر على ',
      s2Item2ResetLabel: 'Reset Draft',
      s2Item2BetweenResetAndConfirm: ' (وتأكيد ',
      s2Item2ConfirmLabel: 'Confirm Reset',
      s2Item2BetweenConfirmAndRemove: ') داخل شريط أداة المحرر، أو النقر على ',
      s2Item2RemoveLabel: 'Remove photo',
      s2Item2BetweenRemoveAndCode: ' لحذف الصورة فقط، أو مسح بيانات الموقع / ',
      s2Item2AfterCode: ' من إعدادات الخصوصية في متصفحك.',
      s2Item3Title: 'مخاطر الخصوصية على الأجهزة المشتركة أو العامة:',
      s2Item3BeforeCode: 'نظراً لأن ',
      s2Item3AfterCodeBeforeReset:
        ' في المتصفح يظل محفوظاً بعد إغلاق التبويب وإعادة تشغيل المتصفح حتى يُمسح يدوياً، يمكن لأي شخص آخر يستخدم ملف المتصفح نفسه على جهاز عمل أو مدرسة أو كمبيوتر عام الاطلاع على مسودة سيرتك الذاتية وصورتك إذا تركتهما محفوظتين. احرص دائماً على النقر على ',
      s2Item3AfterReset: ' أو مسح تخزين الموقع قبل مغادرة الجهاز المشترك.',
      s2Item4Title: 'فقدان المسودة عند مسح تخزين المتصفح:',
      s2Item4Body:
        'لأن مسودات السيرة الذاتية تُحفظ حصرياً على جهازك الحالي ولا يتم نسخها احتياطياً أو مزامنتها على خوادمنا، فإن مسح ملفات الارتباط/بيانات الموقع أو استخدام التصفح المتخفي أو حذف المتصفح أو الانتقال لجهاز آخر سيؤدي لفقدان المسودة نهائياً.',
      s2Item5TitlePrefix: 'تفضيلات الموافقة المحلية (',
      s2Item5BeforeCode:
        '): يحفظ اختياراتك للتحليلات والإعلانات الاختيارية مع الطابع الزمني. ويظل كلا القسمين الاختياريين معطلاً افتراضياً (',
      s2Item5AfterCode: ').',
      s2Item6TitlePrefix: 'الأدوات المفضلة المثبتة (',
      s2Item6Body:
        '): يحفظ قائمة الأدوات التي تضع عليها نجمة لتظهر أولاً عبر زياراتك على المتصفح نفسه.',
      s2Item7Title: 'دون تسجيل تلقائي للأخطاء أو الملفات:',
      s2Item7Body:
        'لا يرسل موقع أدوات AHADEX سجلات أخطاء JavaScript أو أسماء الملفات أو محتواها إلى أي خادم تسجيل خارجي.',
      s3Heading: '3. التحليلات والإعلانات والبنية التحتية الاختيارية للجهات الخارجية',
      s3Intro:
        'تبقى التحليلات والإعلانات الاختيارية معطلة افتراضياً ولا تعمل إلا إذا تم تهيئتها في النشر ووافقت عليها صراحة في إعدادات الخصوصية:',
      s3ClarityTitle: 'Microsoft Clarity (بموافقة المستخدم):',
      s3ClarityBeforeCode:
        'ما لم يكن معطلاً في الإعدادات، يعمل Microsoft Clarity خلف بوابة الموافقة. عند منح موافقة التحليلات الاختيارية، يجمع مقاييس تفاعل إجمالية لتحسين التجربة دون قراءة الملفات المحلية أو الصور أو السير الذاتية، وعند سحب الموافقة يُرسل فوراً ',
      s3ClarityBetweenCodeAndLink: '. راجع ',
      s3ClarityLinkLabel: 'بيان خصوصية Microsoft',
      s3ClarityEnd: '.',
      s3AnalyticsTitle: 'Google Analytics (اختياري وبموافقة المستخدم):',
      s3AnalyticsBeforeLink:
        'يرسل فقط أحداث استخدام إجمالية للأدوات (دون أسماء ملفات أو محتوى) عند تهيئة معرف القياس ومنحك الموافقة (',
      s3AnalyticsLinkLabel: 'سياسة خصوصية Google',
      s3AnalyticsEnd: ').',
      s3AdsTitle: 'Google AdSense (اختياري وبموافقة المستخدم):',
      s3AdsBeforeLink1:
        'لا تُحمَّل نصوص Google AdSense الإعلانية إلا عند توفر معرف ناشر موثق واستيفاء متطلبات الموافقة الآمنة (fail-closed)، بما في ذلك موافقة منصة CMP معتمدة من Google وفق IAB TCF v2.2/v2.3 (الغرض 1 والمورد 755 مع سلسلة TC صالحة) في المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، أو إشارة CMP موثقة مع تفضيلك الاختياري في المناطق الأخرى. وعند تفعيله قد تستخدم Google وشركاؤها ملفات ارتباط لعرض الإعلانات وقياسها. يمكنك مراجعة ',
      s3AdsLink1Label: 'كيفية استخدام Google للبيانات في المواقع الشريكة',
      s3AdsBetween1And2: ' أو ضبط الإعلانات المخصصة في ',
      s3AdsLink2Label: 'إعدادات إعلانات Google',
      s3AdsBetween2And3: ' و ',
      s3AdsLink3Label: 'aboutads.info',
      s3AdsBetween3And4: ' (',
      s3AdsLink4Label: 'سياسة إعلانات Google',
      s3AdsEnd: ').',
      s3InfraTitle: 'Cloudflare Pages و Google Fonts:',
      s3InfraBeforeLink:
        'تُقدَّم الملفات الثابتة عبر Cloudflare Pages، التي تعالج بيانات طلبات HTTP القياسية (عنوان IP ووكيل المستخدم) بشكل عابر على الشبكة للحماية من هجمات DDoS والأمان (',
      s3InfraLinkLabel: 'سياسة خصوصية Cloudflare',
      s3InfraEnd: '). وتُخدم ملفات الخطوط عبر Google Fonts.',
      s4Heading: '4. ملفات الارتباط وضوابط الخصوصية',
      s4BeforeCode: 'تعتمد التفضيلات الأساسية ومسودات السيرة الذاتية على ',
      s4AfterCodeBeforeBtn:
        ' بالمتصفح بدلاً من ملفات تعريف الارتباط التتبعية. يمكنك مراجعة اختياراتك أو تعديلها في أي وقت عبر ',
      s4BtnLabel: 'إعدادات الخصوصية وملفات الارتباط',
      s4BetweenBtnAndLink: ' أو قراءة ',
      s4LinkLabel: 'سياسة ملفات الارتباط والتخزين',
      s4End: '.',
      s5Heading: '5. حقوقك',
      s5Intro: 'بحسب نظامك القانوني، يحق لك:',
      s5Items: [
        'استخدام كل أداة دون تفعيل التحليلات أو الإعلانات الاختيارية',
        'سحب الموافقة أو تخصيص التفضيلات في أي وقت',
        'حذف مسودات منشئ السيرة الذاتية عبر Reset Draft أو مسح بيانات الموقع من المتصفح',
        'تقديم شكوى إلى جهة حماية البيانات المختصة في بلدك',
      ],
      s5Item3BeforeBold: 'حذف مسودات السيرة الذاتية المحلية عبر ',
      s5Item3Bold: 'Reset Draft',
      s5Item3AfterBold: ' أو مسح بيانات الموقع وملفات الارتباط من إعدادات المتصفح',
      s6Heading: '6. خصوصية الأطفال',
      s6Body:
        'أدواتنا غير موجهة للأطفال دون سن 13 عاماً، ولا نجمع عن علم أي معلومات شخصية من الأطفال.',
      s7Heading: '7. التغييرات على هذه السياسة',
      s7Body:
        'قد نحدّث هذه السياسة عند تغيير الميزات أو التكاملات، وتُنشر التحديثات هنا مع تاريخ مراجعة محدّث.',
      s8Heading: '8. هوية المشغل والتواصل',
      s8BeforeUrl: 'موقع أدوات AHADEX (',
      s8AfterUrlBeforeEmail1: ') مجموعة أدوات ويب مستقلة. لأي استفسارات تتعلق بالخصوصية، راسل ',
      s8BetweenEmails: ' أو تواصل عبر واتساب على ',
      s8BetweenEmail2AndLink: '، أو زر ',
      s8LinkLabel: 'صفحة اتصل بنا',
      s8End: '.',
    },
    terms: {
      h1: 'شروط الخدمة',
      lastUpdated: 'آخر تحديث: ديسمبر 2026',
      introBeforeUrl: 'بدخولك أو استخدامك لأدوات AHADEX (',
      introAfterUrl:
        ')، فإنك توافق على شروط الخدمة هذه. إذا لم توافق، يرجى التوقف عن استخدام الموقع.',
      s1Heading: '1. استخدام الخدمة',
      s1Body:
        'توفر أدوات AHADEX أدوات مجانية تعمل محلياً في المتصفح لمعالجة الصور وملفات PDF وبناء السيرة الذاتية. يمكنك استخدامها للأعمال الشخصية أو التجارية وفق هذه الشروط.',
      s2Heading: '2. الاستخدام المقبول',
      s2Intro: 'توافق على عدم استخدام أدوات AHADEX من أجل:',
      s2Items: [
        'معالجة ملفات لا تملك حقاً قانونياً أو إذناً للتعامل معها',
        'معالجة مواد غير قانونية أو برمجيات خبيثة أو محتوى ينتهك حقوق النشر',
        'محاولة تعطيل البنية التحتية أو جمع البيانات بشكل مسيء أو استغلال الموقع',
        'إعاقة وصول الزوار الآخرين إلى الخدمة',
      ],
      s3Heading: '3. إخلاء الضمان',
      s3Body:
        'تُقدَّم جميع الأدوات «كما هي» دون أي ضمانات صريحة أو ضمنية، ولا نضمن التوفر المستمر دون انقطاع أو ملاءمتها لغرض قانوني أو توظيفي محدد.',
      s4Heading: '4. المعالجة المحلية والمسودات وحدود المسؤولية',
      s4BeforeCode:
        'تنفذ أدوات AHADEX العمليات محلياً داخل متصفحك دون تخزين ملفاتك على خوادم بعيدة. أي مسودة اختيارية محفوظة في ',
      s4AfterCode:
        ' تبقى على جهازك فقط وقد تُفقد إذا مُسحت بيانات المتصفح أو استُخدم جهاز آخر. لسنا مسؤولين عن فقدان البيانات؛ احرص دائماً على تصدير ملفاتك والاحتفاظ بنسخ احتياطية.',
      s5Heading: '5. الملكية الفكرية',
      s5Body:
        'العلامة التجارية والواجهة والتوثيق الأصلي لأدوات AHADEX محمية بموجب قوانين حقوق النشر. جميع المستندات والصور والسير الذاتية التي تنشئها تبقى ملكاً لك 100%.',
      s6Heading: '6. تعديل الخدمة والشروط',
      s6Body:
        'قد نضيف أدوات أو نعدلها أو نزيلها ونحدّث هذه الشروط مع تطور الموقع. يعني استمرارك في الاستخدام قبولك للشروط المحدّثة.',
      s7Heading: '7. التواصل والإشعارات القانونية',
      s7BeforeUrl: 'للاستفسارات القانونية أو حقوق النشر بشأن أدوات AHADEX (',
      s7BetweenUrlAndEmail1: ')، راسل ',
      s7BetweenEmails: ' أو تواصل عبر واتساب على ',
      s7BetweenEmail2AndLink: '، أو عبر ',
      s7LinkLabel: 'صفحة اتصل بنا',
      s7End: '.',
    },
    disclaimer: {
      h1: 'إخلاء المسؤولية',
      lastUpdated: 'آخر تحديث: ديسمبر 2026',
      s1Heading: 'معلومات عامة',
      s1BeforeUrl: 'تُقدَّم الأدوات والأدلة على موقع أدوات AHADEX (',
      s1AfterUrl:
        ') للاستخدام المعلوماتي والإنتاجي العام. ورغم اختبار كل أداة بعناية، لا نقدم ضمانات حول الاكتمال أو الملاءمة للأغراض القانونية أو الطباعية المتخصصة.',
      s2Heading: 'المعالجة المحلية والمسودات',
      s2BeforeCode:
        'تعمل جميع الأدوات محلياً في متصفحك دون رفع ملفات. تحتفظ أدوات الصور و PDF بالملفات مؤقتاً في الذاكرة فقط، بينما يحتفظ منشئ السيرة الذاتية بمسودتك وصورتك داخل ',
      s2BetweenCodeAndStrong: ' في متصفحك حتى لا تفقد تعديلاتك. ',
      s2Strong: 'احتفظ دائماً بنسخ احتياطية من ملفاتك وصدّر سيرتك المكتملة بصيغة PDF',
      s2AfterStrong: '، لأن مسح بيانات المتصفح يزيل المسودات المحلية.',
      s3Heading: 'ليست استشارة مهنية',
      s3Body:
        'لا يُعد أي محتوى في الموقع استشارة قانونية أو توظيفية أو مالية. نصوص السيرة الذاتية التجريبية مجرد أمثلة استرشادية لتعديلها ببياناتك الحقيقية.',
      s4Heading: 'الروابط الخارجية',
      s4Body:
        'قد تشير صفحاتنا إلى معايير أو وثائق خارجية، ولا نتحكم في تلك المواقع الخارجية أو نتحمل مسؤوليتها.',
      s5Heading: 'الإعلانات',
      s5Body:
        'قد يعرض الموقع إعلانات (مثل Google AdSense) فقط عند الموافقة عليها وتهيئتها وموافقتك عليها في التفضيلات. لا تمثل الإعلانات تزكية منا.',
      s6Heading: 'عدم ضمان التوفر المستمر',
      s6Body: 'لا نضمن عملاً مستمراً دون توقف؛ فقد تخضع الصفحات للتحديث أو الصيانة مؤقتاً.',
      s7Heading: 'التواصل',
      s7BeforeEmail: 'هل لديك أسئلة حول إخلاء المسؤولية؟ راسل ',
      s7BetweenEmailAndWhatsapp: ' أو تواصل عبر واتساب على ',
      s7BetweenWhatsappAndLink: '، أو زر ',
      s7LinkLabel: 'صفحة اتصل بنا',
      s7End: '.',
    },
    cookie: {
      h1: 'سياسة ملفات الارتباط والتخزين',
      lastUpdated: 'آخر تحديث: ديسمبر 2026',
      introBeforeUrl: 'توضح هذه السياسة كيفية استخدام أدوات AHADEX (',
      introBetweenUrlAndCode: ') لتخزين المتصفح (',
      introAfterCode:
        ') وملفات تعريف الارتباط الاختيارية، وكيفية تحكم اختياراتك في نصوص التحليلات والإعلانات.',
      manageHeading: 'إدارة تفضيلاتك',
      manageBody:
        'يبقى تخزين الموافقة الأساسي نشطاً لحفظ اختياراتك، بينما تبقى التحليلات والإعلانات الاختيارية معطلة حتى تسمح بها صراحة.',
      manageBtn: 'إدارة تفضيلات الخصوصية',
      explainedHeading: 'شرح ملفات الارتباط والتخزين المحلي',
      explainedBeforeCode: 'ملفات الارتباط هي ملفات نصية صغيرة يحفظها المتصفح. أما ',
      explainedAfterCode:
        ' في المتصفح فيخزن البيانات محلياً على جهازك فقط دون إرسالها في ترويسات HTTP.',
      categoriesHeading: 'فئات التخزين وملفات الارتباط',
      c1Heading: '1. التخزين الأساسي والوظيفي (محلي فقط)',
      c1BeforeCode: 'تستخدم أدوات AHADEX ميزة ',
      c1AfterCode: ' حصرياً على جهازك لثلاث وظائف محلية (دون إرسالها لخوادمنا أبداً):',
      c1Item1TitlePrefix: 'تفضيلات الموافقة (',
      c1Item1Desc: '): تحفظ موافقتك أو رفضك للتحليلات والإعلانات الاختيارية.',
      c1Item2TitlePrefix: 'مسودة السيرة الذاتية والصورة الاختيارية (',
      c1Item2BeforeReset:
        '): تحفظ نص سيرتك الذاتية والقالب والصورة الشخصية (بصيغة data URL محلياً) حتى تنقر على ',
      c1Item2ResetLabel: 'Reset Draft',
      c1Item2AfterReset: ' أو تمسح تخزين المتصفح. تجنب ترك المسودات الحساسة على الأجهزة المشتركة.',
      c1Item3TitlePrefix: 'الأدوات المفضلة المثبتة (',
      c1Item3Desc: '): تحفظ الأدوات المميزة بنجمة لتظهر أولاً في دليلك.',
      c2Heading: '2. ملفات ارتباط التحليلات الاختيارية (معطلة افتراضياً)',
      c2Intro:
        'يبقى Microsoft Clarity و Google Analytics الاختياري معطلين تماماً (لا تُرسل أي طلبات تحليلات دون موافقتك) حتى تمنح موافقة التحليلات عبر الشريط أو لوحة التفضيلات:',
      c2ClarityTitle: 'Microsoft Clarity:',
      c2ClarityBeforeCode1: 'يحمل السكربت ويضبط ملفات تحليلية (مثل ',
      c2ClarityBetweenCodes: ' و ',
      c2ClarityAfterCode2BeforeConsentCode:
        ') لقياس التصفح إجمالاً دون قراءة الملفات المحلية أو السير الذاتية، وعند السحب يُنفذ ',
      c2ClarityBetweenConsentCodeAndLink: ' (راجع ',
      c2ClarityLinkLabel: 'بيان خصوصية Microsoft',
      c2ClarityEnd: ').',
      c2GaTitle: 'Google Analytics (عند التهيئة):',
      c2GaBeforeCode: 'يرسل عدادات استخدام إجمالية دون أسماء ملفات عبر ',
      c2GaBetweenCodeAndLink: ' (يمكنك إلغاء الاشتراك عبر ',
      c2GaLinkLabel: 'أداة تعطيل Google Analytics',
      c2GaEnd: ').',
      c3Heading: '3. ملفات ارتباط الإعلانات الاختيارية (معطلة افتراضياً)',
      c3BeforeCode: 'لا يتم تحميل Google AdSense (',
      c3BetweenCodeAndLink1:
        ') إلا إذا توفر معرف ناشر موثق، وتمت تهيئة منصة IAB TCF CMP معتمدة من Google أولاً (مثل Google Privacy & Messaging) عبر window.__tcfapi، وتم تأكيد الموافقة الصالحة—بما في ذلك سلسلة tcString صالحة والغرض 1 وموافقة Google Advertising Products في المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، أو الموافقة المحلية الصريحة فقط عندما تؤكد المنصة عدم انطباق GDPR. وفي حال عدم توفر إشارة CMP صالحة تُحجب الإعلانات تلقائياً (fail closed) ولا تحل تفضيلات المتصفح المحلية أبداً محل موافقة TCF. تحكم بالتخصيص عبر ',
      c3Link1Label: 'إعدادات إعلانات Google',
      c3BetweenLinks: ' أو ',
      c3Link2Label: 'aboutads.info',
      c3End: '.',
      manageBrowserHeading: 'إدارة ملفات الارتباط والتخزين في متصفحك',
      manageBrowserIntro:
        'يمكنك مراجعة ملفات الارتباط وبيانات المواقع أو مسحها عبر إعدادات متصفحك:',
      browserInstructions: [
        {
          browser: 'Chrome:',
          steps: 'الإعدادات ← الخصوصية والأمان ← ملفات تعريف الارتباط / بيانات المواقع',
        },
        {
          browser: 'Firefox:',
          steps: 'الإعدادات ← الخصوصية والأمان ← ملفات الارتباط وبيانات المواقع',
        },
        { browser: 'Safari:', steps: 'الإعدادات ← الخصوصية ← إدارة بيانات الموقع' },
        { browser: 'Edge:', steps: 'الإعدادات ← ملفات تعريف الارتباط وأذونات الموقع' },
      ],
      manageBrowserOutroBeforeCode:
        'لا يؤثر حظر الكوكيز الاختيارية على عمل أي أداة؛ فجميع أدوات الصور و PDF والسيرة الذاتية تعمل محلياً بشكل كامل. لكن مسح ',
      manageBrowserOutroAfterCode: ' يزيل تفضيلاتك وأدواتك المثبتة وأي مسودة سيرة ذاتية غير مصدرة.',
      contactHeading: 'التواصل',
      contactBeforeEmail1: 'هل لديك استفسار حول التخزين أو الكوكيز؟ راسل ',
      contactBetweenEmails: ' أو تواصل عبر واتساب على ',
      contactBetweenEmail2AndLink: '، أو راجع ',
      contactLinkLabel: 'سياسة الخصوصية',
      contactEnd: '.',
    },
    notFound: {
      code: '404',
      h1: 'الصفحة غير موجودة',
      body: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها. عُد إلى الصفحة الرئيسية للوصول إلى جميع الأدوات.',
      backHomeBtn: 'العودة للرئيسية',
      browseToolsBtn: 'تصفح الأدوات',
    },
  },
};
