import { Link } from 'react-router-dom';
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
        <div className="grid gap-8 md:grid-cols-3">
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
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wide text-slate-900">
              {t.footer.toolsHeading}
            </h2>
            <ul className="mt-3 space-y-2">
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
