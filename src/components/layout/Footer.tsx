import { Link } from 'react-router-dom';
import { getShortToolName } from '../../lib/tool-display';
import { openConsentPreferences } from '../../platform/consent';
import { toolRoutes } from '../../router/route-registry';

const LEGAL_LINKS = [
  { to: '/about/', label: 'About Us' },
  { to: '/contact/', label: 'Contact Us' },
  { to: '/privacy-policy/', label: 'Privacy Policy' },
  { to: '/terms/', label: 'Terms of Service' },
  { to: '/disclaimer/', label: 'Disclaimer' },
  { to: '/cookie-policy/', label: 'Cookie Policy' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e6e2d8] bg-[#f4f1ea] text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight text-slate-900 no-underline"
            >
              <img
                src="/brand-logo.png"
                alt="AHADEX Tools logo"
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-slate-900/10"
              />
              <span>
                AHADEX{' '}
                <span className="bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text font-bold text-transparent">
                  Tools
                </span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
              Privacy-first browser utilities. Every image and PDF operation runs locally on your
              device with zero server uploads.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wide text-slate-900">Tools</h2>
            <ul className="mt-3 space-y-2">
              {toolRoutes.map((route) => (
                <li key={route.path}>
                  <Link
                    to={route.path}
                    className="text-sm text-slate-600 hover:text-brand-600 hover:underline"
                  >
                    {getShortToolName(route.meta.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wide text-slate-900">
              Company &amp; Legal
            </h2>
            <ul className="mt-3 space-y-2">
              {LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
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
                  Privacy &amp; Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#e6e2d8] pt-6 text-xs text-slate-600 sm:flex-row">
          <p>© {year} AHADEX Tools. All rights reserved.</p>
          <p>Client-side processing · Zero server file storage</p>
        </div>
      </div>
    </footer>
  );
}
