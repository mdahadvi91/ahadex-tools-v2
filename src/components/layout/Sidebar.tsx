import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import {
  detectToolCategory,
  detectToolVisualKind,
  getLocalizedRouteMeta,
} from '../../lib/tool-display';
import { toolRoutes } from '../../router/route-registry';
import ToolVectorIcon from '../tools/ToolVectorIcon';

export default function Sidebar() {
  const { locale, localizePath } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].sidebar;

  const sectionLinks = [
    { href: '#tools', label: t.sectionLinks.tools },
    { href: '#popular-tools', label: t.sectionLinks.popularTools },
    { href: '#categories', label: t.sectionLinks.categories },
    { href: '#how-it-works', label: t.sectionLinks.howItWorks },
    { href: '#benefits', label: t.sectionLinks.benefits },
    { href: '#guide', label: t.sectionLinks.guide },
    { href: '#faq', label: t.sectionLinks.faq },
  ] as const;

  const imageTools = toolRoutes.filter((r) => detectToolCategory(r) === 'image');
  const pdfTools = toolRoutes.filter((r) => detectToolCategory(r) === 'pdf');
  const documentTools = toolRoutes.filter((r) => detectToolCategory(r) === 'document');
  const utilityTools = toolRoutes.filter((r) => detectToolCategory(r) === 'utility');

  return (
    <aside aria-label={t.ariaLabel} className="hidden w-64 shrink-0 lg:block">
      <div className="ahadex-glass sticky top-24 space-y-5 rounded-2xl border border-[#e6e2d8]/90 p-4 shadow-xs">
        {imageTools.length > 0 && (
          <div>
            <h2 className="px-2 text-xs font-semibold tracking-wide text-slate-600">
              {t.imageUtilities}
            </h2>
            <ul className="mt-2 space-y-1">
              {imageTools.map((route) => (
                <li key={route.path}>
                  <Link
                    to={localizePath(route.path)}
                    className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-[#faf8f5] hover:text-brand-600"
                  >
                    <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                    <span className="truncate">
                      {getLocalizedRouteMeta(route.meta, locale).shortName}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {pdfTools.length > 0 && (
          <div className="border-t border-[#e6e2d8] pt-4">
            <h2 className="px-2 text-xs font-semibold tracking-wide text-slate-600">
              {t.pdfUtilities}
            </h2>
            <ul className="mt-2 space-y-1">
              {pdfTools.map((route) => (
                <li key={route.path}>
                  <Link
                    to={localizePath(route.path)}
                    className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-[#faf8f5] hover:text-brand-600"
                  >
                    <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                    <span className="truncate">
                      {getLocalizedRouteMeta(route.meta, locale).shortName}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {documentTools.length > 0 && (
          <div className="border-t border-[#e6e2d8] pt-4">
            <h2 className="px-2 text-xs font-semibold tracking-wide text-slate-600">
              {t.cvDocuments}
            </h2>
            <ul className="mt-2 space-y-1">
              {documentTools.map((route) => (
                <li key={route.path}>
                  <Link
                    to={localizePath(route.path)}
                    className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-[#faf8f5] hover:text-brand-600"
                  >
                    <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                    <span className="truncate">
                      {getLocalizedRouteMeta(route.meta, locale).shortName}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {utilityTools.length > 0 && (
          <div className="border-t border-[#e6e2d8] pt-4">
            <h2 className="px-2 text-xs font-semibold tracking-wide text-slate-600">
              {t.utilityTools}
            </h2>
            <ul className="mt-2 space-y-1">
              {utilityTools.map((route) => (
                <li key={route.path}>
                  <Link
                    to={localizePath(route.path)}
                    className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-[#faf8f5] hover:text-brand-600"
                  >
                    <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                    <span className="truncate">
                      {getLocalizedRouteMeta(route.meta, locale).shortName}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-[#e6e2d8] pt-4">
          <h2 className="px-2 text-xs font-semibold tracking-wide text-slate-600">
            {t.onThisPage}
          </h2>
          <nav aria-label={t.onThisPage} className="mt-2 space-y-0.5">
            {sectionLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-md px-2 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-[#faf8f5] hover:text-brand-600"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-[#e6e2d8] px-2 pt-4">
          <p className="text-xs leading-relaxed text-slate-600">{t.privacySummary}</p>
          <Link
            to={localizePath('/privacy-policy/')}
            className="mt-2 inline-block text-xs font-semibold text-brand-600 hover:underline"
          >
            {t.readPrivacyPolicy}
          </Link>
        </div>
      </div>
    </aside>
  );
}
