import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { getEnvironment } from '../config/environment';
import { useLocale } from '../i18n/context';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';
import { serializeJsonLd } from '../lib/json-ld';

export default function About() {
  const { descriptor, locale, localizePath } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].about;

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
    isPartOf: { '@id': `${origin}/#website` },
    about: {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'AHADEX Tools',
      url: `${origin}/`,
      email: 'mdahadvi99@gmail.com',
      telephone: '+971507975837',
      sameAs: ['https://github.com/mdahadvi91/ahadex-tools-v2'],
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
