import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import AuthorCard from '../components/sections/AuthorCard';
import { FOUNDER_PROFILE, buildFounderPersonJsonLd } from '../config/author';
import { getEnvironment } from '../config/environment';
import { useLocale } from '../i18n/context';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';
import { serializeJsonLd } from '../lib/json-ld';

const ABOUT_UPDATED_DATE = '2026-12-28';

const ABOUT_TRUST_COPY = {
  en: {
    lastUpdated: `Last updated: ${ABOUT_UPDATED_DATE}`,
    editorialHeading: 'Editorial & Testing Standards',
    editorialBody:
      'Every tool and tutorial on AHADEX Tools is built and documented against the real browser implementation shipped in this repository. Before publishing updates, automated checks verify TypeScript compilation, static HTML metadata, Schema.org structured data, canonical/hreflang links, unit tests, and WCAG 2.2 AA accessibility across English, Bengali, and Arabic RTL layouts.',
    editorialList: [
      'Accuracy first: limitations, supported file formats, and browser-memory constraints are stated plainly without exaggerated claims.',
      'Reproducible fixes: bugs or documentation gaps reported by users are corrected in code and reflected in updated guides and FAQs.',
      'Independent testing: every workflow runs locally in modern browsers without requiring sign-up, hidden uploads, or watermarked exports.',
    ],
    editorialGuidesPrefix: 'Browse our step-by-step tutorials in ',
    editorialGuidesLabel: 'AHADEX Practical Guides',
    editorialGuidesSuffix: ' to see how each tool works on common everyday tasks.',
  },
  bn: {
    lastUpdated: `সর্বশেষ হালনাগাদ: ${ABOUT_UPDATED_DATE}`,
    editorialHeading: 'সম্পাদনা ও টেস্টিং মানদণ্ড',
    editorialBody:
      'AHADEX Tools-এর প্রতিটি টুল ও গাইড এই রিপোজিটরিতে থাকা বাস্তব ব্রাউজার ইমপ্লিমেন্টেশনের ওপর ভিত্তি করে তৈরি ও নথিভুক্ত করা হয়। আপডেট প্রকাশের আগে স্বয়ংক্রিয় যাচাইয়ের মাধ্যমে TypeScript বিল্ড, স্ট্যাটিক HTML মেটাডেটা, Schema.org স্ট্রাকচার্ড ডেটা, canonical/hreflang লিংক, ইউনিট টেস্ট এবং ইংরেজি, বাংলা ও আরবি RTL লেআউটে WCAG 2.2 AA অ্যাক্সেসিবিলিটি পরীক্ষা করা হয়।',
    editorialList: [
      'সঠিক তথ্য আগে: সীমাবদ্ধতা, সমর্থিত ফাইল ফরম্যাট এবং ব্রাউজার মেমোরি সীমা অতিরঞ্জন ছাড়াই স্পষ্টভাবে উল্লেখ করা হয়।',
      'পুনরুৎপাদনযোগ্য সমাধান: ব্যবহারকারীর জানানো বাগ বা তথ্যের ঘাটতি কোডে সংশোধন করে সংশ্লিষ্ট গাইড ও FAQ-এ হালনাগাদ করা হয়।',
      'স্বাধীন পরীক্ষা: প্রতিটি কাজ সাইন-আপ, লুকানো আপলোড বা ওয়াটারমার্ক ছাড়াই আধুনিক ব্রাউজারে লোকালি সম্পন্ন হয়।',
    ],
    editorialGuidesPrefix: 'সাধারণ দৈনন্দিন কাজে প্রতিটি টুল কীভাবে ব্যবহার করবেন তা জানতে ',
    editorialGuidesLabel: 'AHADEX ব্যবহারিক গাইডসমূহ',
    editorialGuidesSuffix: ' দেখুন।',
  },
  ar: {
    lastUpdated: `آخر تحديث: ${ABOUT_UPDATED_DATE}`,
    editorialHeading: 'معايير التحرير والاختبار',
    editorialBody:
      'تُبنى كل أداة وكل دليل في AHADEX Tools وتُوثَّق استنادًا إلى التنفيذ الفعلي داخل المتصفح في هذا المستودع. وقبل نشر التحديثات، تتحقق الفحوصات الآلية من بناء TypeScript والبيانات الوصفية لـ HTML الثابت وبيانات Schema.org المنظمة وروابط canonical/hreflang واختبارات الوحدة وإمكانية الوصول WCAG 2.2 AA عبر الإنجليزية والبنغالية والعربية (RTL).',
    editorialList: [
      'الدقة أولًا: نوضح القيود والصيغ المدعومة وحدود ذاكرة المتصفح بصراحة دون وعود مبالغ فيها.',
      'إصلاحات قابلة للتتبع: تُعالَج الأخطاء أو فجوات التوثيق التي يبلغ عنها المستخدمون في الشيفرة وتُحدَّث الأدلة والأسئلة الشائعة تبعًا لها.',
      'اختبار مستقل: يعمل كل سير عمل محليًا في المتصفحات الحديثة دون تسجيل حساب أو رفع خفي أو علامات مائية.',
    ],
    editorialGuidesPrefix: 'اطّلع على الشروحات العملية خطوة بخطوة في ',
    editorialGuidesLabel: 'أدلة AHADEX العملية',
    editorialGuidesSuffix: ' للتعرّف على كيفية استخدام كل أداة في المهام اليومية الشائعة.',
  },
} as const;

export default function About() {
  const { descriptor, locale, localizePath } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].about;
  const trust = ABOUT_TRUST_COPY[locale];

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const pageUrl = `${origin}${localizePath('/about/')}`;

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: t.h1,
    description: `${t.introPart1BeforeSite}https://ahadex.online${t.introPart1AfterSite}${t.introStrong}.`,
    inLanguage: descriptor.htmlLang,
    dateModified: ABOUT_UPDATED_DATE,
    isPartOf: { '@id': `${origin}/#website` },
    publisher: { '@id': `${origin}/#organization` },
    about: {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'AHADEX Tools',
      url: `${origin}/`,
      email: 'mdahadvi99@gmail.com',
      telephone: '+971507975837',
      sameAs: [
        'https://github.com/mdahadvi91/ahadex-tools-v2',
        FOUNDER_PROFILE.socialLinks.linkedin,
        FOUNDER_PROFILE.socialLinks.facebook,
      ],
      founder: buildFounderPersonJsonLd(origin, locale),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutJsonLd) }}
      />
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <div className="ahadex-panel-glass rounded-2xl border p-6 sm:p-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.h1}
          </h1>
          <p className="mt-2 text-xs text-slate-600">{trust.lastUpdated}</p>

          <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-700">
            <p>
              {t.introPart1BeforeSite}
              <span dir="ltr" className="font-medium text-slate-900">
                https://ahadex.online
              </span>
              {t.introPart1AfterSite}
              <strong>{t.introStrong}</strong>.
            </p>

            <p>{t.introPart2}</p>

            <div className="pt-2">
              <AuthorCard variant="full" id="founder" />
            </div>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {t.whyBuiltHeading}
            </h2>
            <p>{t.whyBuiltBody}</p>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {t.howWorksHeading}
            </h2>
            <p>
              {t.howWorksBeforeOnnx}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                onnxruntime-web
              </code>
              {t.howWorksMidPdfLib}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                pdf-lib
              </code>
              {t.howWorksAfterPdfLib}
            </p>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {t.storageHeading}
            </h2>
            <p>
              {t.storageBeforeCvBold}
              <strong>{t.storageCvLabel}</strong>
              {t.storageAfterCvBeforePhoto}
              {t.storagePhotoStrong}
              {t.storageAfterPhotoBeforeStorageCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                localStorage
              </code>
              {t.storageAfterStorageCodeBeforeReset}
              <strong dir="ltr">{t.storageResetLabel}</strong>
              {t.storageAfterReset}
            </p>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {t.dontDoHeading}
            </h2>
            <ul className="list-disc space-y-1.5 ps-5">
              {t.dontDoItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {t.engineeringHeading}
            </h2>
            <p>{t.engineeringBody}</p>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {trust.editorialHeading}
            </h2>
            <p>{trust.editorialBody}</p>
            <ul className="list-disc space-y-1.5 ps-5">
              {trust.editorialList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              {trust.editorialGuidesPrefix}
              <Link
                to={localizePath('/guides/')}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {trust.editorialGuidesLabel}
              </Link>
              {trust.editorialGuidesSuffix}
            </p>

            <h2 className="pt-4 font-display text-xl font-semibold text-slate-900">
              {t.contactHeading}
            </h2>
            <p>
              {t.contactBeforeEmail}
              <a
                dir="ltr"
                href="mailto:mdahadvi99@gmail.com"
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                mdahadvi99@gmail.com
              </a>
              {t.contactBetweenEmailAndWhatsapp}
              <a
                dir="ltr"
                href="https://wa.me/971507975837"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-800 underline hover:text-emerald-900"
              >
                +971507975837
              </a>
              {t.contactBetweenWhatsappAndContactPage}
              <Link
                to={localizePath('/contact/')}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.contactPageLabel}
              </Link>
              {t.contactBetweenContactPageAndGithub}
              <a
                href="https://github.com/mdahadvi91/ahadex-tools-v2"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.githubLabel}
              </a>
              {t.contactBetweenGithubAndPrivacy}
              <Link
                to={localizePath('/privacy-policy/')}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.privacyPageLabel}
              </Link>
              {t.contactAfterPrivacy}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
