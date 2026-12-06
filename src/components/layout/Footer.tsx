import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import { getLocalizedRouteMeta } from '../../lib/tool-display';
import { openConsentPreferences } from '../../platform/consent';
import { toolRoutes } from '../../router/route-registry';

export default function Footer() {
  const { locale, localizePath } = useLocale();
  const t = COMMON_TRANSLATIONS[locale];
  const year = new Date().getFullYear();

  const legalLinks = [
    { to: '/about/', label: t.footer.aboutUs },
    { to: '/contact/', label: t.footer.contactUs },
    { to: '/privacy-policy/', label: t.footer.privacyPolicy },
    { to: '/terms/', label: t.footer.termsOfService },
    { to: '/disclaimer/', label: t.footer.disclaimer },
    { to: '/cookie-policy/', label: t.footer.cookiePolicy },
  ];

  return (
    <footer className="border-t border-[#e6e2d8] bg-[#f4f1ea] text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link
              to={localizePath('/')}
              className="inline-flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-slate-900 no-underline"
            >
              <img
                src="/brand-logo.png"
                alt={t.brand.logoAlt}
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-slate-900/10"
              />
              <span>
                {t.brand.primary}{' '}
                <span className="bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text font-bold text-transparent">
                  {t.brand.secondary}
                </span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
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
                    className="text-sm text-slate-600 hover:text-brand-600 hover:underline"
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
                    className="text-sm text-slate-600 hover:text-brand-600 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => openConsentPreferences()}
                  className="text-sm text-slate-600 hover:text-brand-600 hover:underline"
                >
                  {t.footer.privacyCookieSettings}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#e6e2d8] pt-6 text-xs text-slate-600 sm:flex-row">
          <p>
            © {year} {t.footer.copyrightSuffix}
          </p>
          <p>{t.footer.processingBadge}</p>
        </div>
      </div>
    </footer>
  );
}
