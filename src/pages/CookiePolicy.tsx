import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import TrustCrossLinks from '../components/layout/TrustCrossLinks';
import { getEnvironment } from '../config/environment';
import { useLocale } from '../i18n/context';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';
import { serializeJsonLd } from '../lib/json-ld';
import { openConsentPreferences } from '../platform/consent';

const POLICY_UPDATED_DATE = '2026-12-21';

export default function CookiePolicy() {
  const { descriptor, locale, localizePath } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].cookie;

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const pageUrl = `${origin}${localizePath('/cookie-policy/')}`;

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
              {t.introBetweenUrlAndCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                localStorage
              </code>
              {t.introAfterCode}
            </p>

            <div className="rounded-xl border border-white/75 bg-white/54 p-4">
              <p className="text-sm font-semibold text-slate-900">{t.manageHeading}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.manageBody}</p>
              <button
                type="button"
                onClick={() => openConsentPreferences()}
                className="mt-3 rounded-md bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {t.manageBtn}
              </button>
            </div>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.explainedHeading}
            </h2>
            <p>
              {t.explainedBeforeCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                localStorage
              </code>
              {t.explainedAfterCode}
            </p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.categoriesHeading}
            </h2>

            <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
              {t.c1Heading}
            </h3>
            <p>
              {t.c1BeforeCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                localStorage
              </code>
              {t.c1AfterCode}
            </p>
            <ul className="mt-2 list-disc space-y-1.5 ps-5">
              <li>
                <strong>
                  {t.c1Item1TitlePrefix}
                  <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                    ahadex_consent_v1
                  </code>
                  {t.c1Item1Desc}
                </strong>
              </li>
              <li>
                <strong>
                  {t.c1Item2TitlePrefix}
                  <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                    ahadex.cv-maker.draft.v2
                  </code>
                  {t.c1Item2BeforeReset}
                </strong>
                <strong dir="ltr">{t.c1Item2ResetLabel}</strong>
                {t.c1Item2AfterReset}
              </li>
              <li>
                <strong>
                  {t.c1Item3TitlePrefix}
                  <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                    ahadex_favorite_tools_v1
                  </code>
                  {t.c1Item3Desc}
                </strong>
              </li>
            </ul>

            <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
              {t.c2Heading}
            </h3>
            <p>{t.c2Intro}</p>
            <ul className="mt-2 list-disc space-y-1.5 ps-5">
              <li>
                <strong>{t.c2ClarityTitle}</strong> {t.c2ClarityBeforeCode1}
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  _clck
                </code>
                {t.c2ClarityBetweenCodes}
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  _clsk
                </code>
                {t.c2ClarityAfterCode2BeforeConsentCode}
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  clarity(&apos;consentv2&apos;, &#123; ad_Storage: &apos;denied&apos;,
                  analytics_Storage: &apos;denied&apos; &#125;)
                </code>
                {t.c2ClarityBetweenConsentCodeAndLink}
                <a
                  href="https://privacy.microsoft.com/privacystatement"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.c2ClarityLinkLabel}
                </a>
                {t.c2ClarityEnd}
              </li>
              <li>
                <strong>{t.c2GaTitle}</strong> {t.c2GaBeforeCode}
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  gtag
                </code>
                {t.c2GaBetweenCodeAndLink}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.c2GaLinkLabel}
                </a>
                {t.c2GaEnd}
              </li>
            </ul>

            <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
              {t.c3Heading}
            </h3>
            <p>
              {t.c3BeforeCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                adsbygoogle.js
              </code>
              {t.c3BetweenCodeAndLink1}
              <a
                href="https://adssettings.google.com/"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.c3Link1Label}
              </a>
              {t.c3BetweenLinks}
              <a
                href="https://www.aboutads.info/"
                className="text-slate-900 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.c3Link2Label}
              </a>
              {t.c3End}
            </p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.manageBrowserHeading}
            </h2>
            <p>{t.manageBrowserIntro}</p>
            <ul className="list-disc space-y-1 ps-5">
              {t.browserInstructions.map((item) => (
                <li key={item.browser}>
                  <strong>{item.browser}</strong> {item.steps}
                </li>
              ))}
            </ul>
            <p className="mt-2">
              {t.manageBrowserOutroBeforeCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                localStorage
              </code>
              {t.manageBrowserOutroAfterCode}
            </p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.contactHeading}
            </h2>
            <p>
              {t.contactBeforeEmail1}
              <a
                dir="ltr"
                href="mailto:mdahadvi99@gmail.com"
                className="text-slate-900 underline hover:text-slate-700"
              >
                mdahadvi99@gmail.com
              </a>
              {t.contactBetweenEmails}
              <a
                dir="ltr"
                href="https://wa.me/971507975837"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-900 underline hover:text-slate-700"
              >
                +971507975837
              </a>
              {t.contactBetweenEmail2AndLink}
              <Link
                to={localizePath('/privacy-policy/')}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.contactLinkLabel}
              </Link>
              {t.contactEnd}
            </p>
          </div>

          <TrustCrossLinks currentPath="/cookie-policy/" />
        </div>
      </div>
    </>
  );
}
