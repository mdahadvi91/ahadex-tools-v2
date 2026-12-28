import { Link } from 'react-router-dom';
import { FOUNDER_PROFILE } from '../../config/author';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import { getLocalizedRouteMeta } from '../../lib/tool-display';
import { openConsentPreferences } from '../../platform/consent';
import { toolRoutes } from '../../router/route-registry';
import { advanceNatureScene, NATURE_SCENES, useNatureSceneIndex } from './nature-scenes';

export default function Footer() {
  const { locale, localizePath } = useLocale();
  const t = COMMON_TRANSLATIONS[locale];
  const year = new Date().getFullYear();
  const sceneIndex = useNatureSceneIndex();
  const activeScene = NATURE_SCENES[sceneIndex] ?? NATURE_SCENES[0];

  const legalLinks = [
    { to: '/guides/', label: t.footer.guides },
    { to: '/about/', label: t.footer.aboutUs },
    { to: '/contact/', label: t.footer.contactUs },
    { to: '/privacy-policy/', label: t.footer.privacyPolicy },
    { to: '/terms/', label: t.footer.termsOfService },
    { to: '/disclaimer/', label: t.footer.disclaimer },
    { to: '/cookie-policy/', label: t.footer.cookiePolicy },
  ];

  return (
    <footer className="ahadex-footer-glass border-t border-white/75 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link
              to={localizePath('/')}
              className="group inline-flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-slate-900 no-underline"
            >
              <img
                src="/brand-logo.png"
                alt={t.brand.logoAlt}
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-slate-900/10 transition-transform duration-200 group-hover:rotate-6"
              />
              <span>
                {t.brand.primary}{' '}
                <span className="bg-gradient-to-r from-brand-700 to-sky-600 bg-clip-text font-bold text-transparent">
                  {t.brand.secondary}
                </span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-700">
              {t.footer.tagline}
            </p>
            <div className="mt-4 flex flex-col items-start gap-1 text-xs font-medium text-slate-700">
              <a
                dir="ltr"
                href="mailto:mdahadvi99@gmail.com"
                className="inline-flex min-h-7 items-center py-0.5 hover:text-brand-700 hover:underline"
              >
                mdahadvi99@gmail.com
              </a>
              <a
                dir="ltr"
                href="https://wa.me/971507975837"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp +971507975837"
                className="inline-flex min-h-7 items-center gap-1.5 py-0.5 hover:text-emerald-800 hover:underline"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3.5 w-3.5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
                  />
                </svg>
                <span>+971507975837</span>
              </a>
              <a
                href="https://github.com/mdahadvi91/ahadex-tools-v2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-7 items-center gap-1.5 py-0.5 hover:text-brand-700 hover:underline"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 shrink-0 text-slate-700"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
                <span>{t.footer.openSourceGithub}</span>
              </a>
              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <a
                  href={FOUNDER_PROFILE.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${FOUNDER_PROFILE.name} on LinkedIn`}
                  className="inline-flex min-h-7 items-center py-0.5 hover:text-brand-700 hover:underline"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
                <a
                  href={FOUNDER_PROFILE.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${FOUNDER_PROFILE.name} on Facebook`}
                  className="inline-flex min-h-7 items-center py-0.5 hover:text-brand-700 hover:underline"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold tracking-wide text-slate-900">
              {t.footer.toolsHeading}
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {toolRoutes.map((route) => (
                <li key={route.path}>
                  <Link
                    to={localizePath(route.path)}
                    className="text-sm text-slate-700 hover:text-brand-700 hover:underline"
                  >
                    {getLocalizedRouteMeta(route.meta, locale).shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wide text-slate-900">
              {t.footer.legalHeading}
            </h2>
            <ul className="mt-3 space-y-2">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={localizePath(link.to)}
                    className="text-sm text-slate-700 hover:text-brand-700 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => openConsentPreferences()}
                  className="ahadex-btn rounded-md px-1.5 py-0.5 text-sm text-slate-700 hover:text-brand-700 hover:underline"
                >
                  {t.footer.privacyCookieSettings}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-700 sm:flex-row">
          <p>
            © {year} {t.footer.copyrightSuffix}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-testid="nature-scene-cycle-btn"
              onClick={() => advanceNatureScene()}
              className="ahadex-btn group inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/52 px-3 py-1 text-xs font-medium text-slate-900 shadow-2xs hover:border-sky-300 hover:bg-white/80 hover:text-brand-700"
            >
              <svg
                className="h-3.5 w-3.5 text-brand-600 transition-transform duration-300 group-hover:rotate-180"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span>{activeScene.labels[locale]}</span>
              <span aria-hidden="true" className="text-slate-400">
                ·
              </span>
              <span className="tabular-nums text-slate-600">
                {sceneIndex + 1}/{NATURE_SCENES.length}
              </span>
            </button>
            <p>{t.footer.processingBadge}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
