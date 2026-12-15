import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { render } from '../app/entry-server';

describe('Phase 3 Homepage & Static Pages SSR Rendering', () => {
  it('renders Homepage with all required sections and JSON-LD without browser globals', () => {
    const html = render('/');
    expect(html).toContain('Fast, Privacy-First Online File Tools');
    expect(html).toContain('Popular Tools');
    expect(html).toContain(
      'Shrink photo file weights with live side-by-side quality preview and batch ZIP export.',
    );
    expect(html).toContain('All Tools');
    expect(html).toContain('Search tools');
    expect(html).toContain('Browse by Category');
    expect(html).toContain('How It Works');
    expect(html).toContain('Why Choose AHADEX Tools?');
    expect(html).toContain('Related Tools');
    expect(html).toContain('Frequently Asked Questions');
    expect(html).toContain('application/ld+json');
    expect(html).toContain('"@type":"WebSite"');
    expect(html).toContain('"@type":"FAQPage"');
  });

  it('renders required static pages cleanly on trailing-slash paths with accurate localStorage disclosures', () => {
    const aboutHtml = render('/about/');
    expect(aboutHtml).toContain('About AHADEX Tools');
    expect(aboutHtml).toContain('Reset Draft');
    expect(aboutHtml).toContain('localStorage');

    const contactHtml = render('/contact/');
    expect(contactHtml).toContain('Contact Us');
    expect(contactHtml).toContain('mdahadvi99@gmail.com');
    expect(contactHtml).toContain('+971507975837');
    expect(contactHtml).toContain('https://wa.me/971507975837');
    expect(contactHtml).not.toMatch(/(?:contact|business|privacy|legal)@ahadex\.online/i);

    const privacyHtml = render('/privacy-policy/');
    expect(privacyHtml).toContain('Privacy Policy');
    expect(privacyHtml).toContain('ahadex.cv-maker.draft.v2');
    expect(privacyHtml).toContain('data URL');
    expect(privacyHtml).toContain('Reset Draft');
    expect(privacyHtml).toContain('Shared or Public Device Privacy Risk');

    const cookieHtml = render('/cookie-policy/');
    expect(cookieHtml).toContain('Cookie &amp; Storage Policy');
    expect(cookieHtml).toContain('ahadex.cv-maker.draft.v2');
    expect(cookieHtml).toContain('ahadex_consent_v1');

    expect(render('/terms/')).toContain('Terms of Service');
    expect(render('/disclaimer/')).toContain('Disclaimer');
  });

  it('renders localized Bengali and Arabic Homepage and Legal pages via SSR with RTL dir and localized links', () => {
    const bnHomeHtml = render('/bn/');
    expect(bnHomeHtml).toContain('dir="ltr"');
    expect(bnHomeHtml).toContain('দ্রুত ও প্রাইভেসি-প্রথম অনলাইন ফাইল টুলস');
    expect(bnHomeHtml).toContain('href="/bn/privacy-policy/"');
    expect(bnHomeHtml).toContain('"inLanguage":"bn"');
    expect(bnHomeHtml).toContain('"@type":"FAQPage"');

    const arHomeHtml = render('/ar/');
    expect(arHomeHtml).toContain('dir="rtl"');
    expect(arHomeHtml).toContain('أدوات ملفات سريعة عبر الإنترنت تحفظ خصوصيتك أولاً');
    expect(arHomeHtml).toContain('href="/ar/privacy-policy/"');
    expect(arHomeHtml).toContain('"inLanguage":"ar"');
    expect(arHomeHtml).toContain('"@type":"WebSite"');

    const bnAboutHtml = render('/bn/about/');
    expect(bnAboutHtml).toContain('AHADEX Tools সম্পর্কে');
    expect(bnAboutHtml).toContain('href="/bn/contact/"');
    expect(bnAboutHtml).toContain('Reset Draft');

    const bnContactHtml = render('/bn/contact/');
    expect(bnContactHtml).toContain('যোগাযোগ করুন');
    expect(bnContactHtml).toContain('mdahadvi99@gmail.com');
    expect(bnContactHtml).toContain('+971507975837');

    const arContactHtml = render('/ar/contact/');
    expect(arContactHtml).toContain('dir="rtl"');
    expect(arContactHtml).toContain('اتصل بنا');
    expect(arContactHtml).toContain('mdahadvi99@gmail.com');
    expect(arContactHtml).toContain('+971507975837');
    expect(arContactHtml).toContain('https://wa.me/971507975837');

    const bnPrivacyHtml = render('/bn/privacy-policy/');
    expect(bnPrivacyHtml).toContain('প্রাইভেসি পলিসি');
    expect(bnPrivacyHtml).toContain('ahadex.cv-maker.draft.v2');
    expect(bnPrivacyHtml).toContain('data URL');

    const arPrivacyHtml = render('/ar/privacy-policy/');
    expect(arPrivacyHtml).toContain('dir="rtl"');
    expect(arPrivacyHtml).toContain('سياسة الخصوصية');
    expect(arPrivacyHtml).toContain('ahadex.cv-maker.draft.v2');
    expect(arPrivacyHtml).toContain('ahadex_consent_v1');

    const arTermsHtml = render('/ar/terms/');
    expect(arTermsHtml).toContain('شروط الخدمة');

    const bnDisclaimerHtml = render('/bn/disclaimer/');
    expect(bnDisclaimerHtml).toContain('দায়মুক্তি');

    const arCookieHtml = render('/ar/cookie-policy/');
    expect(arCookieHtml).toContain('سياسة ملفات الارتباط والتخزين');
    expect(arCookieHtml).toContain('ahadex_consent_v1');
  });

  it('renders localized tool names on BN/AR Homepage and SSR HTML for all 10 localized tool routes', () => {
    const bnHomeHtml = render('/bn/');
    expect(bnHomeHtml).toContain('PDF মার্জ করুন');
    expect(bnHomeHtml).toContain('PDF স্প্লিট করুন');
    expect(bnHomeHtml).toContain('PDF কমপ্রেসর');
    expect(bnHomeHtml).toContain('ইমেজ কমপ্রেসর');
    expect(bnHomeHtml).toContain('ইমেজ রিসাইজার');
    expect(bnHomeHtml).toContain('ইমেজ থেকে PDF');
    expect(bnHomeHtml).toContain('ব্যাকগ্রাউন্ড রিমুভার');
    expect(bnHomeHtml).toContain('CV মেকার');
    expect(bnHomeHtml).toContain('EXIF রিমুভার');
    expect(bnHomeHtml).toContain('ছবি ব্লার ও রিড্যাক্ট');
    expect(bnHomeHtml).toContain('JSON থেকে CSV');
    expect(bnHomeHtml).toContain('ফ্যাভিকন জেনারেটর');
    expect(bnHomeHtml).toContain('অনলাইন টাইমার');
    expect(bnHomeHtml).toContain('ওয়ার্ড কাউন্টার');
    expect(bnHomeHtml).toContain('সায়েন্টিফিক ক্যালকুলেটর');
    expect(bnHomeHtml).toContain('PDF থেকে JPG');
    expect(bnHomeHtml).toContain('অনলাইন স্টপওয়াচ');

    const arHomeHtml = render('/ar/');
    expect(arHomeHtml).toContain('دمج ملفات PDF');
    expect(arHomeHtml).toContain('تقسيم ملف PDF');
    expect(arHomeHtml).toContain('ضغط ملفات PDF');
    expect(arHomeHtml).toContain('ضغط الصور');
    expect(arHomeHtml).toContain('تغيير حجم الصور');
    expect(arHomeHtml).toContain('تحويل الصور إلى PDF');
    expect(arHomeHtml).toContain('إزالة خلفية الصور');
    expect(arHomeHtml).toContain('صانع السيرة الذاتية');
    expect(arHomeHtml).toContain('إزالة بيانات EXIF');
    expect(arHomeHtml).toContain('تمويه وإخفاء الصور');
    expect(arHomeHtml).toContain('تحويل JSON إلى CSV');
    expect(arHomeHtml).toContain('مولد أيقونات المواقع');
    expect(arHomeHtml).toContain('مؤقت تنازلي عبر الإنترنت');
    expect(arHomeHtml).toContain('عداد الكلمات');
    expect(arHomeHtml).toContain('الآلة الحاسبة العلمية');
    expect(arHomeHtml).toContain('تحويل PDF إلى JPG');
    expect(arHomeHtml).toContain('ساعة إيقاف عبر الإنترنت');

    const localizedToolExpectations = [
      {
        slug: 'merge-pdf',
        bnH1: 'PDF মার্জ করুন',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
        bnInternalHref: 'href="/bn/split-pdf/"',
        arH1: 'دمج ملفات PDF',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/split-pdf/"',
      },
      {
        slug: 'split-pdf',
        bnH1: 'PDF স্প্লিট করুন',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
        bnInternalHref: 'href="/bn/merge-pdf/"',
        arH1: 'تقسيم ملف PDF',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/merge-pdf/"',
      },
      {
        slug: 'pdf-compressor',
        bnH1: 'PDF কমপ্রেসর',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
        bnInternalHref: 'href="/bn/merge-pdf/"',
        arH1: 'ضغط ملفات PDF',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/merge-pdf/"',
      },
      {
        slug: 'image-compressor',
        bnH1: 'ইমেজ কমপ্রেসর',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
        bnInternalHref: 'href="/bn/image-resizer/"',
        arH1: 'ضغط الصور',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/image-resizer/"',
      },
      {
        slug: 'image-resizer',
        bnH1: 'ইমেজ রিসাইজার',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
        bnInternalHref: 'href="/bn/image-compressor/"',
        arH1: 'تغيير حجم الصور',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/image-compressor/"',
      },
      {
        slug: 'image-to-pdf',
        bnH1: 'ফ্রি ইমেজ থেকে PDF রূপান্তরকারী',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
        bnInternalHref: 'href="/bn/merge-pdf/"',
        arH1: 'تحويل الصور إلى PDF مجاناً',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/merge-pdf/"',
      },
      {
        slug: 'remove-background',
        bnH1: 'ফ্রি AI ইমেজ ব্যাকগ্রাউন্ড রিমুভার',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
        bnInternalHref: 'href="/bn/image-compressor/"',
        arH1: 'إزالة خلفية الصور بالذكاء الاصطناعي مجاناً',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/image-compressor/"',
      },
      {
        slug: 'cv-maker',
        bnH1: 'ফ্রি CV মেকার ও রিজিউম বিল্ডার',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
        bnInternalHref: 'href="/bn/merge-pdf/"',
        arH1: 'صانع السيرة الذاتية الاحترافي مجاناً',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/merge-pdf/"',
      },
      {
        slug: 'image-metadata-remover',
        bnH1: 'ফ্রি ইমেজ মেটাডাটা ও EXIF রিমুভার',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি',
        bnInternalHref: 'href="/bn/image-compressor/"',
        arH1: 'أداة إزالة بيانات الصور و EXIF مجاناً',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/image-compressor/"',
      },
      {
        slug: 'blur-photo',
        bnH1: 'ফ্রি ছবি ব্লার ও প্রাইভেসি সেন্সর টুল',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
        bnInternalHref: 'href="/bn/image-compressor/"',
        arH1: 'أداة تمويه الصور وإخفاء البيانات الحساسة مجاناً',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/image-compressor/"',
      },
      {
        slug: 'json-to-csv',
        bnH1: 'ফ্রি JSON থেকে CSV কনভার্টার',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
        bnInternalHref: 'href="/bn/favicon-generator/"',
        arH1: 'محول JSON إلى CSV مجاناً',
        arFaqHeading: 'الأسئلة الشائعة (FAQ)',
        arInternalHref: 'href="/ar/favicon-generator/"',
      },
      {
        slug: 'favicon-generator',
        bnH1: 'ফ্রি ফ্যাভিকন জেনারেটর',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)',
        bnInternalHref: 'href="/bn/image-resizer/"',
        arH1: 'مولد أيقونات Favicon مجاني',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/image-resizer/"',
      },
      {
        slug: 'online-timer',
        bnH1: 'ফ্রি অনলাইন টাইমার',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
        bnInternalHref: 'href="/bn/online-stopwatch/"',
        arH1: 'مؤقت تنازلي مجاني عبر الإنترنت',
        arFaqHeading: 'الأسئلة الشائعة (FAQ)',
        arInternalHref: 'href="/ar/online-stopwatch/"',
      },
      {
        slug: 'word-counter',
        bnH1: 'ফ্রি ওয়ার্ড কাউন্টার',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
        bnInternalHref: 'href="/bn/online-timer/"',
        arH1: 'عداد الكلمات والأحرف المجاني',
        arFaqHeading: 'الأسئلة الشائعة (FAQ)',
        arInternalHref: 'href="/ar/online-timer/"',
      },
      {
        slug: 'scientific-calculator',
        bnH1: 'ফ্রি সায়েন্টিফিক ক্যালকুলেটর',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
        bnInternalHref: 'href="/bn/online-timer/"',
        arH1: 'آلة حاسبة علمية مجانية',
        arFaqHeading: 'الأسئلة الشائعة (FAQ)',
        arInternalHref: 'href="/ar/online-timer/"',
      },
      {
        slug: 'pdf-to-jpg',
        bnH1: 'ফ্রি PDF থেকে JPG কনভার্টার',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
        bnInternalHref: 'href="/bn/split-pdf/"',
        arH1: 'محول PDF إلى JPG مجاني',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/split-pdf/"',
      },
      {
        slug: 'online-stopwatch',
        bnH1: 'ফ্রি অনলাইন স্টপওয়াচ',
        bnFaqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)',
        bnInternalHref: 'href="/bn/online-timer/"',
        arH1: 'ساعة إيقاف مجانية عبر الإنترنت',
        arFaqHeading: 'الأسئلة الشائعة',
        arInternalHref: 'href="/ar/online-timer/"',
      },
    ] as const;

    for (const item of localizedToolExpectations) {
      const bnHtml = render(`/bn/${item.slug}/`);
      expect(bnHtml).toContain('dir="ltr"');
      expect(bnHtml).toContain(item.bnH1);
      expect(bnHtml).toContain(item.bnFaqHeading);
      expect(bnHtml).toContain(item.bnInternalHref);
      expect(bnHtml).toContain('"inLanguage":"bn"');
      expect(bnHtml).toContain('"@type":"FAQPage"');

      const arHtml = render(`/ar/${item.slug}/`);
      expect(arHtml).toContain('dir="rtl"');
      expect(arHtml).toContain(item.arH1);
      expect(arHtml).toContain(item.arFaqHeading);
      expect(arHtml).toContain(item.arInternalHref);
      expect(arHtml).toContain('"inLanguage":"ar"');
      expect(arHtml).toContain('"@type":"BreadcrumbList"');
    }
  });

  it('keeps package-lock.json root dependency specifiers in sync with package.json for npm ci', () => {
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const lock = JSON.parse(fs.readFileSync('package-lock.json', 'utf8')) as {
      packages?: Record<
        string,
        { dependencies?: Record<string, string>; devDependencies?: Record<string, string> }
      >;
    };
    const lockRoot = lock.packages?.[''];
    expect(lockRoot).toBeDefined();
    for (const [name, version] of Object.entries(pkg.dependencies ?? {})) {
      expect(lockRoot?.dependencies?.[name]).toBe(version);
      expect(lock.packages?.[`node_modules/${name}`]).toBeDefined();
    }
    for (const [name, version] of Object.entries(pkg.devDependencies ?? {})) {
      expect(lockRoot?.devDependencies?.[name]).toBe(version);
    }
  });
});
