import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import {
  detectToolCategory,
  detectToolVisualKind,
  getCategoryLabel,
  getLocalizedRouteMeta,
} from '../../lib/tool-display';
import { toolRoutes } from '../../router/route-registry';
import ToolVectorIcon from '../tools/ToolVectorIcon';
import LanguageSwitcher from './LanguageSwitcher';
import MobileNavigation from './MobileNavigation';

export default function Header() {
  const { locale, localizePath, localizeHref } = useLocale();
  const t = COMMON_TRANSLATIONS[locale];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return toolRoutes.filter((route) => {
      const localized = getLocalizedRouteMeta(route.meta, locale);
      const cat = getCategoryLabel(detectToolCategory(route), locale).toLowerCase();
      return (
        localized.shortName.toLowerCase().includes(q) ||
        localized.title.toLowerCase().includes(q) ||
        localized.description.toLowerCase().includes(q) ||
        route.meta.title.toLowerCase().includes(q) ||
        route.meta.description.toLowerCase().includes(q) ||
        route.path.toLowerCase().includes(q) ||
        cat.includes(q)
      );
    });
  }, [locale, searchQuery]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const handleSelectTool = (path: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    setActiveIndex(0);
    navigate(localizePath(path));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setSearchOpen(false);
      return;
    }
    if (matches.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % matches.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + matches.length) % matches.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = matches[activeIndex] ?? matches[0];
      if (chosen) handleSelectTool(chosen.path);
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] transition-colors ${
      isActive
        ? 'text-brand-600 underline decoration-2 underline-offset-8'
        : 'text-slate-700 hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-8'
    }`;

  return (
    <header className="ahadex-glass sticky top-0 z-40 border-b border-white/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-3 xl:gap-6">
        <Link
          to={localizePath('/')}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-slate-900 no-underline"
        >
          <span className="ahadex-orbit-ring inline-flex rounded-full">
            <img
              src="/brand-logo.png"
              alt={t.brand.logoAlt}
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full object-cover shadow-xs ring-1 ring-slate-900/10 transition-transform duration-200 group-hover:scale-105 group-hover:rotate-6"
            />
          </span>
          <span className="font-display text-lg font-extrabold tracking-[-0.02em] text-slate-900 sm:text-[19px]">
            {t.brand.primary}{' '}
            <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-sky-600 bg-clip-text font-bold text-transparent">
              {t.brand.secondary}
            </span>
          </span>
        </Link>

        <nav
          aria-label={t.header.primaryNavAria}
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          <NavLink to={localizePath('/')} end className={navLinkClass}>
            {t.header.home}
          </NavLink>
          <a
            href={localizeHref('/#tools')}
            className="whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] text-slate-700 transition-colors hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-8"
          >
            {t.header.allTools}
          </a>
          <a
            href={localizeHref('/#categories')}
            className="whitespace-nowrap shrink-0 text-[13.5px] font-medium tracking-[-0.01em] text-slate-700 transition-colors hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-8"
          >
            {t.header.categories}
          </a>
          <NavLink to={localizePath('/guides/')} className={navLinkClass}>
            {t.header.guides}
          </NavLink>
          <NavLink to={localizePath('/about/')} className={navLinkClass}>
            {t.header.about}
          </NavLink>
          <NavLink to={localizePath('/contact/')} className={navLinkClass}>
            {t.header.contact}
          </NavLink>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div ref={searchBoxRef} className="relative hidden md:block">
            <label htmlFor="header-tool-search" className="sr-only">
              {t.header.findToolLabel}
            </label>
            <div className="relative flex items-center">
              <svg
                className="pointer-events-none absolute start-3 z-10 h-4 w-4 text-slate-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                id="header-tool-search"
                type="search"
                role="combobox"
                aria-autocomplete="list"
                value={searchQuery}
                aria-label={t.header.findToolLabel}
                aria-expanded={searchOpen && searchQuery.trim().length > 0}
                aria-controls={
                  searchOpen && searchQuery.trim().length > 0 ? 'header-search-results' : undefined
                }
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.header.searchPlaceholder}
                className="h-9 w-44 rounded-xl border border-white/75 bg-white/50 ps-9 pe-3 text-xs font-medium text-slate-900 placeholder:text-slate-700 shadow-2xs transition-all duration-150 focus:w-56 focus:border-brand-600 focus:bg-white/92 focus:ring-2 focus:ring-brand-600/20 focus:outline-none lg:w-36 xl:w-52"
              />
            </div>

            {searchOpen && searchQuery.trim().length > 0 && (
              <div
                id="header-search-results"
                role="listbox"
                aria-label={t.header.matchingToolsAria}
                className="ahadex-dropdown absolute end-0 mt-2 w-80 overflow-hidden rounded-xl border border-white/80 bg-white/92 shadow-xl backdrop-blur-xl"
              >
                {matches.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-slate-600">
                    {t.header.noToolsMatchedPrefix}
                    {searchQuery.trim()}
                    {t.header.noToolsMatchedSuffix}
                  </p>
                ) : (
                  <ul className="max-h-72 divide-y divide-slate-100 overflow-y-auto py-1">
                    {matches.map((route, idx) => {
                      const isActive = idx === activeIndex;
                      const shortName = getLocalizedRouteMeta(route.meta, locale).shortName;
                      const category = getCategoryLabel(detectToolCategory(route), locale);
                      return (
                        <li key={route.path} role="option" aria-selected={isActive}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => handleSelectTool(route.path)}
                            className={`flex w-full items-center gap-3 px-3.5 py-2.5 text-start transition-colors ${
                              isActive ? 'bg-brand-50' : 'hover:bg-slate-50'
                            }`}
                          >
                            <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-display text-xs font-bold text-slate-900">
                                {shortName}
                              </p>
                              <p className="truncate text-[11px] text-slate-600">{category}</p>
                            </div>
                            <span
                              aria-hidden="true"
                              className="inline-block text-xs text-brand-600 rtl:rotate-180"
                            >
                              →
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          <LanguageSwitcher />

          <a
            href={localizeHref('/#tools')}
            className="ahadex-btn hidden whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-brand-600 to-sky-600 px-3.5 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-150 hover:from-brand-700 hover:to-sky-700 sm:inline-flex"
          >
            {t.header.browseToolsCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={t.header.toggleMenuAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
