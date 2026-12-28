import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import AuthorCard from '../components/sections/AuthorCard';
import { buildFounderPersonJsonLd } from '../config/author';
import { getEnvironment } from '../config/environment';
import { GUIDE_ENTRIES, getGuideBySlug, type GuideSlug } from '../content/guides';
import { useLocale } from '../i18n/context';
import type { AppLocale } from '../i18n/config';
import { serializeJsonLd } from '../lib/json-ld';

const UI_COPY: Readonly<
  Record<
    AppLocale,
    {
      readonly updatedPrefix: string;
      readonly minReadSuffix: string;
      readonly moreGuidesHeading: string;
      readonly allGuidesLabel: string;
      readonly openToolLabel: string;
    }
  >
> = {
  en: {
    updatedPrefix: 'Last updated:',
    minReadSuffix: 'min read',
    moreGuidesHeading: 'More practical guides',
    allGuidesLabel: 'View all guides',
    openToolLabel: 'Open tool',
  },
  bn: {
    updatedPrefix: 'সর্বশেষ হালনাগাদ:',
    minReadSuffix: 'মিনিট পড়া',
    moreGuidesHeading: 'আরও ব্যবহারিক গাইড',
    allGuidesLabel: 'সব গাইড দেখুন',
    openToolLabel: 'টুল খুলুন',
  },
  ar: {
    updatedPrefix: 'آخر تحديث:',
    minReadSuffix: 'دقائق قراءة',
    moreGuidesHeading: 'مزيد من الأدلة العملية',
    allGuidesLabel: 'عرض جميع الأدلة',
    openToolLabel: 'افتح الأداة',
  },
};

export interface GuideDetailProps {
  readonly slug: GuideSlug;
}

export default function GuideDetail({ slug }: GuideDetailProps) {
  const { descriptor, locale, localizePath } = useLocale();
  const guide = getGuideBySlug(slug);
  const content = guide.locales[locale];
  const ui = UI_COPY[locale];
  const otherGuides = GUIDE_ENTRIES.filter((entry) => entry.slug !== guide.slug);

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const pageUrl = `${origin}${localizePath(guide.path)}`;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${pageUrl}#article`,
        headline: content.title,
        description: content.description,
        image: guide.ogImage,
        datePublished: guide.datePublished,
        dateModified: guide.dateModified,
        inLanguage: descriptor.htmlLang,
        mainEntityOfPage: pageUrl,
        author: buildFounderPersonJsonLd(origin, locale),
        publisher: {
          '@type': 'Organization',
          '@id': `${origin}/#organization`,
          name: 'AHADEX Tools',
          logo: {
            '@type': 'ImageObject',
            url: `${origin}/icon-512.png`,
            width: 512,
            height: 512,
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <article className="ahadex-panel-glass rounded-2xl border p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
            <span className="text-brand-700">{content.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {content.readingMinutes} {ui.minReadSuffix}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {ui.updatedPrefix} {guide.dateModified}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {content.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-700">{content.intro}</p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.list && (
                  <ul className="mt-3 list-disc space-y-2 ps-5">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-5">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                {content.checklistHeading}
              </h2>
              <ul className="mt-3 list-disc space-y-1.5 ps-5 text-slate-800">
                {content.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {content.toolsHeading}
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {content.tools.map((tool) => (
                  <Link
                    key={tool.path}
                    to={localizePath(tool.path)}
                    className="flex flex-col justify-between rounded-xl border border-white/80 bg-white/70 p-4 text-slate-900 no-underline shadow-2xs transition-colors hover:border-brand-300 hover:bg-white"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-brand-700">{tool.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{tool.note}</p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                      <span>{ui.openToolLabel}</span>
                      <span aria-hidden="true" className="inline-block rtl:rotate-180">
                        →
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {content.faqHeading}
              </h2>
              <div className="mt-3 space-y-3">
                {content.faq.map((item) => (
                  <div
                    key={item.question}
                    className="rounded-xl border border-white/80 bg-white/55 p-4"
                  >
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      {item.question}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <AuthorCard variant="compact" />

            <section className="border-t border-slate-200/80 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {ui.moreGuidesHeading}
                </h2>
                <Link
                  to={localizePath('/guides/')}
                  className="inline-flex min-h-7 items-center text-xs font-semibold text-brand-700 hover:underline"
                >
                  {ui.allGuidesLabel}
                </Link>
              </div>
              <ul className="mt-3 space-y-2">
                {otherGuides.map((other) => (
                  <li key={other.slug}>
                    <Link
                      to={localizePath(other.path)}
                      className="inline-flex min-h-7 items-center text-sm text-brand-700 hover:text-brand-800 hover:underline"
                    >
                      {other.locales[locale].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </>
  );
}
