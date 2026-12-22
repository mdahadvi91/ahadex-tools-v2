import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { getEnvironment } from '../config/environment';
import { GUIDE_ENTRIES, GUIDES_UPDATED_DATE } from '../content/guides';
import { useLocale } from '../i18n/context';
import { serializeJsonLd } from '../lib/json-ld';
import type { AppLocale } from '../i18n/config';

const LIVE_TOOLS_COUNT = Object.keys(import.meta.glob('../tools/*/index.ts')).length;

function toBengaliDigits(num: number): string {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

const HUB_COPY: Readonly<
  Record<
    AppLocale,
    {
      readonly h1: string;
      readonly subtitle: string;
      readonly updatedLabel: string;
      readonly minReadSuffix: string;
      readonly readGuideLabel: string;
      readonly browseToolsLabel: string;
      readonly ctaHeading: string;
      readonly ctaBody: string;
    }
  >
> = {
  en: {
    h1: 'Practical Browser Tool Guides',
    subtitle:
      'Step-by-step tutorials for compressing photos under 100 KB, stripping GPS EXIF tags, shrinking PDFs for email, building ATS-friendly CVs, creating photo-badge QR codes, and picking accessible HEX colors—all locally with zero uploads.',
    updatedLabel: `Last updated: ${GUIDES_UPDATED_DATE}`,
    minReadSuffix: 'min read',
    readGuideLabel: 'Read guide',
    browseToolsLabel: `Explore all ${LIVE_TOOLS_COUNT} free tools`,
    ctaHeading: 'Prefer jumping straight into a tool?',
    ctaBody:
      'Every guide pairs directly with our free client-side tools—no signup, no watermark, and zero server file uploads.',
  },
  bn: {
    h1: 'ব্যবহারিক ব্রাউজার টুল গাইড',
    subtitle:
      '১০০ KB-এর নিচে ছবি কমানো, ছবি থেকে GPS EXIF মোছা, ইমেইলের জন্য PDF ছোট করা, ATS-ফ্রেন্ডলি CV বানানো, ফটো-ব্যাজ QR কোড তৈরি এবং WCAG-সম্মত HEX রঙ বাছাইয়ের ধাপে ধাপে নির্দেশিকা—সবই আপলোড ছাড়া আপনার ব্রাউজারে।',
    updatedLabel: `সর্বশেষ হালনাগাদ: ${GUIDES_UPDATED_DATE}`,
    minReadSuffix: 'মিনিট পড়া',
    readGuideLabel: 'গাইড পড়ুন',
    browseToolsLabel: `সব ${toBengaliDigits(LIVE_TOOLS_COUNT)}টি ফ্রি টুল দেখুন`,
    ctaHeading: 'সরাসরি টুল ব্যবহার করতে চান?',
    ctaBody:
      'প্রতিটি গাইড আমাদের ফ্রি ক্লায়েন্ট-সাইড টুলগুলোর সাথে যুক্ত—সাইনআপ, ওয়াটারমার্ক বা সার্ভার আপলোড ছাড়াই।',
  },
  ar: {
    h1: 'أدلة عملية لاستخدام أدوات المتصفح',
    subtitle:
      'شروحات خطوة بخطوة لضغط الصور لأقل من 100 كيلوبايت، وإزالة بيانات GPS وEXIF، وتقليص ملفات PDF، وبناء سيرة ذاتية متوافقة مع ATS، وإنشاء رموز QR على الصور، واختيار ألوان HEX متوافقة مع WCAG محلياً دون رفع ملفات.',
    updatedLabel: `آخر تحديث: ${GUIDES_UPDATED_DATE}`,
    minReadSuffix: 'دقائق قراءة',
    readGuideLabel: 'اقرأ الدليل',
    browseToolsLabel: `تصفح جميع الأدوات الـ ${LIVE_TOOLS_COUNT} المجانية`,
    ctaHeading: 'هل تفضّل البدء مباشرة بالأدوات؟',
    ctaBody:
      'يرتبط كل دليل مباشرةً بأدواتنا المحلية المجانية دون تسجيل حساب أو علامات مائية أو رفع ملفات للخادم.',
  },
};

export default function Guides() {
  const { descriptor, locale, localizePath } = useLocale();
  const copy = HUB_COPY[locale];

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const pageUrl = `${origin}${localizePath('/guides/')}`;

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: copy.h1,
        description: copy.subtitle,
        inLanguage: descriptor.htmlLang,
        dateModified: GUIDES_UPDATED_DATE,
        isPartOf: { '@id': `${origin}/#website` },
        publisher: { '@id': `${origin}/#organization` },
      },
      {
        '@type': 'ItemList',
        name: copy.h1,
        numberOfItems: GUIDE_ENTRIES.length,
        itemListElement: GUIDE_ENTRIES.map((guide, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: guide.locales[locale].title,
          url: `${origin}${localizePath(guide.path)}`,
          image: guide.ogImage,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
      />
      <Breadcrumbs />
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6">
        <div className="ahadex-panel-glass rounded-2xl border p-6 sm:p-10">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {copy.h1}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
            {copy.subtitle}
          </p>
          <p className="mt-2 text-xs text-slate-600">{copy.updatedLabel}</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {GUIDE_ENTRIES.map((guide) => {
              const g = guide.locales[locale];
              return (
                <article
                  key={guide.slug}
                  className="flex flex-col justify-between rounded-xl border border-white/80 bg-white/60 p-5 shadow-2xs transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600">
                      <span className="text-brand-700">{g.categoryLabel}</span>
                      <span className="tabular-nums">
                        {g.readingMinutes} {copy.minReadSuffix}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-lg font-bold leading-snug text-slate-900">
                      <Link
                        to={localizePath(guide.path)}
                        className="hover:text-brand-700 hover:underline"
                      >
                        {g.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{g.description}</p>
                  </div>

                  <div className="mt-4 pt-3">
                    <Link
                      to={localizePath(guide.path)}
                      className="inline-flex min-h-8 items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800 hover:underline"
                    >
                      <span>{copy.readGuideLabel}</span>
                      <span aria-hidden="true" className="inline-block rtl:rotate-180">
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 rounded-xl border border-slate-200/80 bg-slate-50/75 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">{copy.ctaHeading}</h2>
              <p className="mt-1 text-sm text-slate-700">{copy.ctaBody}</p>
            </div>
            <Link
              to={localizePath('/')}
              className="mt-4 inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl bg-brand-700 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-800 sm:mt-0"
            >
              {copy.browseToolsLabel}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
