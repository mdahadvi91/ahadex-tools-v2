import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import TrustCrossLinks from '../components/layout/TrustCrossLinks';
import { getEnvironment } from '../config/environment';
import { useLocale } from '../i18n/context';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';
import { serializeJsonLd } from '../lib/json-ld';

const POLICY_UPDATED_DATE = '2026-12-21';

export default function Terms() {
  const { descriptor, locale, localizePath } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].terms;

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const pageUrl = `${origin}${localizePath('/terms/')}`;

  const pageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: t.h1,
    inLanguage: descriptor.htmlLang,
    dateModified: POLICY_UPDATED_DATE,
    isPartOf: { '@id': `${origin}/#website` },
    publisher: { '@id': `${origin}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(pageJsonLd) }}
      />
      <Breadcrumbs />
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6">
        <div className="ahadex-panel-glass rounded-2xl border p-6 sm:p-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.h1}
          </h1>
          <p className="mt-2 text-xs text-slate-600">{t.lastUpdated}</p>

          <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-700">
            <p>
              {t.introBeforeUrl}
              <span dir="ltr" className="font-medium text-slate-900">
                https://ahadex.online
              </span>
              {t.introAfterUrl}
            </p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s1Heading}
            </h2>
            <p>{t.s1Body}</p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s2Heading}
            </h2>
            <p>{t.s2Intro}</p>
            <ul className="list-disc space-y-1 ps-5">
              {t.s2Items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s3Heading}
            </h2>
            <p>{t.s3Body}</p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s4Heading}
            </h2>
            <p>
              {t.s4BeforeCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                localStorage
              </code>
              {t.s4AfterCode}
            </p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s5Heading}
            </h2>
            <p>{t.s5Body}</p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s6Heading}
            </h2>
            <p>{t.s6Body}</p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s7Heading}
            </h2>
            <p>
              {t.s7BeforeUrl}
              <span dir="ltr" className="font-medium text-slate-900">
                https://ahadex.online
              </span>
              {t.s7BetweenUrlAndEmail1}
              <a
                dir="ltr"
                href="mailto:mdahadvi99@gmail.com"
                className="text-slate-900 underline hover:text-slate-700"
              >
                mdahadvi99@gmail.com
              </a>
              {t.s7BetweenEmails}
              <a
                dir="ltr"
                href="https://wa.me/971507975837"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-900 underline hover:text-slate-700"
              >
                +971507975837
              </a>
              {t.s7BetweenEmail2AndLink}
              <Link
                to={localizePath('/contact/')}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.s7LinkLabel}
              </Link>
              {t.s7End}
            </p>
          </div>

          <TrustCrossLinks currentPath="/terms/" />
        </div>
      </div>
    </>
  );
}
