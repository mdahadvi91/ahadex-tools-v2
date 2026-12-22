import { useMemo, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import {
  detectToolCategory,
  detectToolVisualKind,
  getLocalizedRouteMeta,
} from '../../lib/tool-display';
import { toolRoutes } from '../../router/route-registry';
import ToolVectorIcon from '../tools/ToolVectorIcon';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const { locale, localizePath, localizeHref } = useLocale();
  const t = COMMON_TRANSLATIONS[locale];
  const [query, setQuery] = useState('');

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return toolRoutes.filter((r) => {
      const localized = getLocalizedRouteMeta(r.meta, locale);
      return (
        localized.shortName.toLowerCase().includes(q) ||
        localized.title.toLowerCase().includes(q) ||
        localized.description.toLowerCase().includes(q) ||
        r.meta.title.toLowerCase().includes(q) ||
        r.meta.description.toLowerCase().includes(q) ||
        r.path.toLowerCase().includes(q)
      );
    });
  }, [locale, query]);

  if (!open) return null;

  const imageTools = toolRoutes.filter((r) => detectToolCategory(r) === 'image');
  const pdfTools = toolRoutes.filter((r) => detectToolCategory(r) === 'pdf');
  const documentTools = toolRoutes.filter((r) => detectToolCategory(r) === 'document');
  const utilityTools = toolRoutes.filter((r) => detectToolCategory(r) === 'utility');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-lg px-3 py-2.5 text-sm font-medium ${
      isActive
        ? 'bg-brand-50 text-brand-700'
        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
    }`;

  return (
    <nav
      id="mobile-menu"
      aria-label={t.mobileNav.ariaLabel}
      className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
    >
      <div className="mb-3">
        <label htmlFor="mobile-tool-search" className="sr-only">
          {t.mobileNav.findInMenuLabel}
        </label>
        <input
          id="mobile-tool-search"
          type="search"
          value={query}
          aria-label={t.mobileNav.findInMenuLabel}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.mobileNav.searchPlaceholder}
          className="w-full rounded-lg border border-slate-300 bg-[#faf8f5] px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-brand-600 focus:bg-white focus:outline-none"
        />
        {query.trim().length > 0 && (
          <div className="mt-2 rounded-lg border border-slate-200 bg-white p-1.5">
            {filteredTools.length === 0 ? (
              <p className="px-2 py-1.5 text-xs text-slate-600">
                {t.header.noToolsMatchedPrefix}
                {query.trim()}
                {t.header.noToolsMatchedSuffix}
              </p>
            ) : (
              <div className="flex flex-col gap-1">
                {filteredTools.map((route) => (
                  <Link
                    key={route.path}
                    to={localizePath(route.path)}
                    onClick={() => {
                      setQuery('');
                      onClose();
                    }}
                    className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm font-medium text-slate-800 hover:bg-brand-50 hover:text-brand-700"
                  >
                    <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                    <span>{getLocalizedRouteMeta(route.meta, locale).shortName}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <NavLink to={localizePath('/')} end className={navLinkClass} onClick={onClose}>
          {t.header.home}
        </NavLink>
        <a
          href={localizeHref('/#tools')}
          onClick={onClose}
          className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
        >
          {t.header.allTools}
        </a>
        <NavLink to={localizePath('/guides/')} className={navLinkClass} onClick={onClose}>
          {t.header.guides}
        </NavLink>
        <NavLink to={localizePath('/about/')} className={navLinkClass} onClick={onClose}>
          {t.header.about}
        </NavLink>
        <NavLink to={localizePath('/contact/')} className={navLinkClass} onClick={onClose}>
          {t.header.contact}
        </NavLink>
      </div>

      {imageTools.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <p className="px-2 text-xs font-semibold text-slate-600">
            {t.mobileNav.imageToolsHeading}
          </p>
          <div className="mt-2 flex flex-col gap-1">
            {imageTools.map((route) => (
              <Link
                key={route.path}
                to={localizePath(route.path)}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-600"
              >
                <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                <span>{getLocalizedRouteMeta(route.meta, locale).shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {pdfTools.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <p className="px-2 text-xs font-semibold text-slate-600">{t.mobileNav.pdfToolsHeading}</p>
          <div className="mt-2 flex flex-col gap-1">
            {pdfTools.map((route) => (
              <Link
                key={route.path}
                to={localizePath(route.path)}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-600"
              >
                <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                <span>{getLocalizedRouteMeta(route.meta, locale).shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
      {documentTools.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <p className="px-2 text-xs font-semibold text-slate-600">
            {t.mobileNav.cvDocumentsHeading}
          </p>
          <div className="mt-2 flex flex-col gap-1">
            {documentTools.map((route) => (
              <Link
                key={route.path}
                to={localizePath(route.path)}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-600"
              >
                <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                <span>{getLocalizedRouteMeta(route.meta, locale).shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {utilityTools.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <p className="px-2 text-xs font-semibold text-slate-600">
            {t.mobileNav.utilityToolsHeading}
          </p>
          <div className="mt-2 flex flex-col gap-1">
            {utilityTools.map((route) => (
              <Link
                key={route.path}
                to={localizePath(route.path)}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-600"
              >
                <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                <span>{getLocalizedRouteMeta(route.meta, locale).shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
