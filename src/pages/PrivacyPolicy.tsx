import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import TrustCrossLinks from '../components/layout/TrustCrossLinks';
import { getEnvironment } from '../config/environment';
import { useLocale } from '../i18n/context';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';
import { serializeJsonLd } from '../lib/json-ld';
import { openConsentPreferences } from '../platform/consent';

const POLICY_UPDATED_DATE = '2026-12-21';

export default function PrivacyPolicy() {
  const { descriptor, locale, localizePath } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].privacy;

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : 'https://ahadex.online';
  const pageUrl = `${origin}${localizePath('/privacy-policy/')}`;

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
            <p>
              <strong>{t.s1Strong}</strong>
              {t.s1BeforePdfLib}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                pdf-lib
              </code>
              {t.s1AfterPdfLib}
            </p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s2HeadingPrefix}
              <code dir="ltr" className="text-base">
                localStorage
              </code>
              {t.s2HeadingSuffix}
            </h2>
            <p>
              {t.s2IntroBeforeCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                localStorage
              </code>
              {t.s2IntroAfterCode}
            </p>
            <ul className="list-disc space-y-2 ps-5">
              <li>
                <strong>
                  {t.s2Item1TitlePrefix}
                  <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                    ahadex.cv-maker.draft.v2
                  </code>
                  {t.s2Item1BeforeStrongPhoto}
                </strong>
                <strong>{t.s2Item1StrongPhoto}</strong>
                {t.s2Item1AfterPhotoBeforeCode}
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  localStorage
                </code>
                . <strong>{t.s2Item1StrongNoUpload}</strong>
                {t.s2Item1End}
              </li>
              <li>
                <strong>{t.s2Item2Title}</strong> {t.s2Item2Part1}
                <strong dir="ltr">{t.s2Item2ResetLabel}</strong>
                {t.s2Item2BetweenResetAndConfirm}
                <strong dir="ltr">{t.s2Item2ConfirmLabel}</strong>
                {t.s2Item2BetweenConfirmAndRemove}
                <strong dir="ltr">{t.s2Item2RemoveLabel}</strong>
                {t.s2Item2BetweenRemoveAndCode}
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  localStorage
                </code>
                {t.s2Item2AfterCode}
              </li>
              <li>
                <strong>{t.s2Item3Title}</strong> {t.s2Item3BeforeCode}
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  localStorage
                </code>
                {t.s2Item3AfterCodeBeforeReset}
                <strong dir="ltr">{t.s2Item2ResetLabel}</strong>
                {t.s2Item3AfterReset}
              </li>
              <li>
                <strong>{t.s2Item4Title}</strong> {t.s2Item4Body}
              </li>
              <li>
                <strong>
                  {t.s2Item5TitlePrefix}
                  <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                    ahadex_consent_v1
                  </code>
                  {t.s2Item5BeforeCode}
                </strong>
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  false
                </code>
                {t.s2Item5AfterCode}
              </li>
              <li>
                <strong>
                  {t.s2Item6TitlePrefix}
                  <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                    ahadex_favorite_tools_v1
                  </code>
                  {t.s2Item6Body}
                </strong>
              </li>
              <li>
                <strong>{t.s2Item7Title}</strong> {t.s2Item7Body}
              </li>
            </ul>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s3Heading}
            </h2>
            <p>{t.s3Intro}</p>
            <ul className="list-disc space-y-2 ps-5">
              <li>
                <strong>{t.s3ClarityTitle}</strong> {t.s3ClarityBeforeCode}
                <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  clarity(&apos;consentv2&apos;, &#123; ad_Storage: &apos;denied&apos;,
                  analytics_Storage: &apos;denied&apos; &#125;)
                </code>
                {t.s3ClarityBetweenCodeAndLink}
                <a
                  href="https://privacy.microsoft.com/privacystatement"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.s3ClarityLinkLabel}
                </a>
                {t.s3ClarityEnd}
              </li>
              <li>
                <strong>{t.s3AnalyticsTitle}</strong> {t.s3AnalyticsBeforeLink}
                <a
                  href="https://policies.google.com/privacy"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.s3AnalyticsLinkLabel}
                </a>
                {t.s3AnalyticsEnd}
              </li>
              <li>
                <strong>{t.s3AdsTitle}</strong> {t.s3AdsBeforeLink1}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.s3AdsLink1Label}
                </a>
                {t.s3AdsBetween1And2}
                <a
                  href="https://adssettings.google.com/"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.s3AdsLink2Label}
                </a>
                {t.s3AdsBetween2And3}
                <a
                  href="https://www.aboutads.info/"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.s3AdsLink3Label}
                </a>
                {t.s3AdsBetween3And4}
                <a
                  href="https://policies.google.com/technologies/ads"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.s3AdsLink4Label}
                </a>
                {t.s3AdsEnd}
              </li>
              <li>
                <strong>{t.s3InfraTitle}</strong> {t.s3InfraBeforeLink}
                <a
                  href="https://www.cloudflare.com/privacypolicy/"
                  className="text-slate-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.s3InfraLinkLabel}
                </a>
                {t.s3InfraEnd}
              </li>
            </ul>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s4Heading}
            </h2>
            <p>
              {t.s4BeforeCode}
              <code dir="ltr" className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                localStorage
              </code>
              {t.s4AfterCodeBeforeBtn}
              <button
                type="button"
                onClick={() => openConsentPreferences()}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.s4BtnLabel}
              </button>
              {t.s4BetweenBtnAndLink}
              <Link
                to={localizePath('/cookie-policy/')}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.s4LinkLabel}
              </Link>
              {t.s4End}
            </p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s5Heading}
            </h2>
            <p>{t.s5Intro}</p>
            <ul className="list-disc space-y-1.5 ps-5">
              <li>{t.s5Items[0]}</li>
              <li>{t.s5Items[1]}</li>
              <li>
                {t.s5Item3BeforeBold}
                <strong dir="ltr">{t.s5Item3Bold}</strong>
                {t.s5Item3AfterBold}
              </li>
              <li>{t.s5Items[3]}</li>
            </ul>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s6Heading}
            </h2>
            <p>{t.s6Body}</p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s7Heading}
            </h2>
            <p>{t.s7Body}</p>

            <h2 className="mt-8 font-display text-xl font-semibold text-slate-900">
              {t.s8Heading}
            </h2>
            <p>
              {t.s8BeforeUrl}
              <span dir="ltr" className="font-medium text-slate-900">
                https://ahadex.online
              </span>
              {t.s8AfterUrlBeforeEmail1}
              <a
                dir="ltr"
                href="mailto:mdahadvi99@gmail.com"
                className="text-slate-900 underline hover:text-slate-700"
              >
                mdahadvi99@gmail.com
              </a>
              {t.s8BetweenEmails}
              <a
                dir="ltr"
                href="https://wa.me/971507975837"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-900 underline hover:text-slate-700"
              >
                +971507975837
              </a>
              {t.s8BetweenEmail2AndLink}
              <Link
                to={localizePath('/contact/')}
                className="font-medium text-brand-700 underline hover:text-brand-800"
              >
                {t.s8LinkLabel}
              </Link>
              {t.s8End}
            </p>
          </div>

          <TrustCrossLinks currentPath="/privacy-policy/" />
        </div>
      </div>
    </>
  );
}
