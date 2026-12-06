import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LOCALE_DESCRIPTORS,
  SUPPORTED_LOCALES,
  localizePath,
  type AppLocale,
} from '../../i18n/config';
import { persistPreferredLocale, useLocale } from '../../i18n/context';
import { HEADER_SWITCHER_LABELS } from '../../i18n/ui/header-switcher';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export default function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { locale, basePath, descriptor } = useLocale();
  const { search, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const labels = HEADER_SWITCHER_LABELS[locale];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' && !open) {
      event.preventDefault();
      setOpen(true);
    }
  };

  const handleChooseLocale = (targetLocale: AppLocale) => {
    persistPreferredLocale(targetLocale);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0" data-testid="language-switcher">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={`${descriptor.shortLabel} — ${labels.buttonAriaLabel}: ${descriptor.nativeName}`}
        title={labels.switchHint}
        className={`inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#dfd9cc] bg-white/90 text-xs font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-brand-600/50 hover:bg-white hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
          compact ? 'px-2.5' : 'px-3'
        }`}
      >
        <svg
          className="h-4 w-4 shrink-0 text-brand-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.85}
            d="M12 21a9 9 0 100-18 9 9 0 000 18z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.85}
            d="M3.6 9h16.8M3.6 15h16.8M12 3a14.2 14.2 0 010 18M12 3a14.2 14.2 0 000 18"
          />
        </svg>
        <span className="whitespace-nowrap">{descriptor.shortLabel}</span>
        <svg
          className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={labels.menuAriaLabel}
          className="ahadex-dropdown absolute end-0 z-50 mt-2 w-48 overflow-hidden rounded-xl border border-[#e6e2d8] bg-white/95 p-1.5 shadow-lg backdrop-blur-md"
        >
          <p className="px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
            {labels.activeHeading}
          </p>
          <ul className="mt-0.5 space-y-0.5">
            {SUPPORTED_LOCALES.map((code) => {
              const item = LOCALE_DESCRIPTORS[code];
              const isCurrent = code === locale;
              const targetHref = `${localizePath(basePath, code)}${search}${hash}`;
              return (
                <li key={code} role="option" aria-selected={isCurrent}>
                  <Link
                    to={targetHref}
                    hrefLang={item.hreflang}
                    onClick={() => handleChooseLocale(code)}
                    className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-medium no-underline transition-colors ${
                      isCurrent
                        ? 'bg-brand-50 font-semibold text-brand-700'
                        : 'text-slate-800 hover:bg-slate-50 hover:text-brand-700'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="inline-flex min-w-8 justify-center rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                        {item.shortLabel}
                      </span>
                      <span lang={item.htmlLang} dir={item.dir}>
                        {item.nativeName}
                      </span>
                    </span>
                    {isCurrent && (
                      <span
                        className="text-[10px] font-semibold text-brand-600"
                        aria-label={labels.currentBadge}
                      >
                        ✓
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
