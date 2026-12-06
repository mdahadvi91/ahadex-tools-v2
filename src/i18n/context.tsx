import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  extractLocaleFromPath,
  getLocaleDescriptor,
  localizeHref as localizeHrefHelper,
  localizePath as localizePathHelper,
  type AppLocale,
} from './config';
import type { LocaleContextValue } from './types';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
const loadedLocaleSet = new Set<AppLocale>([DEFAULT_LOCALE]);

function createFallbackContextValue(): LocaleContextValue {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const { locale, basePath } = extractLocaleFromPath(pathname);
  const descriptor = getLocaleDescriptor(locale);

  return {
    locale,
    dir: descriptor.dir,
    descriptor,
    basePath,
    localizePath: (rawPath: string) => localizePathHelper(rawPath, locale),
    localizeHref: (rawHref: string) => localizeHrefHelper(rawHref, locale),
    switchLocale: () => {},
    isLocaleLoaded: (target: AppLocale) => target === DEFAULT_LOCALE || loadedLocaleSet.has(target),
  };
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function syncDocumentLocaleAttributes(locale: AppLocale): void {
  if (typeof document === 'undefined') {
    return;
  }

  const descriptor = getLocaleDescriptor(locale);
  const rootEl = document.documentElement;
  rootEl.lang = descriptor.htmlLang;
  rootEl.dir = descriptor.dir;
  rootEl.dataset.locale = locale;

  if (descriptor.fontStylesheetHref) {
    const existing = document.head.querySelector<HTMLLinkElement>(
      `link[data-ahadex-locale-font="${locale}"]`,
    );
    if (!existing) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = descriptor.fontStylesheetHref;
      link.setAttribute('data-ahadex-locale-font', locale);
      document.head.appendChild(link);
    }
  }
}

export function markLocaleLoaded(locale: AppLocale): void {
  loadedLocaleSet.add(locale);
}

export function persistPreferredLocale(locale: AppLocale): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [loadedRevision, setLoadedRevision] = useState(0);

  const { locale, basePath } = useMemo(() => extractLocaleFromPath(pathname), [pathname]);
  const descriptor = useMemo(() => getLocaleDescriptor(locale), [locale]);

  useIsomorphicLayoutEffect(() => {
    loadedLocaleSet.add(locale);
    syncDocumentLocaleAttributes(locale);
    queueMicrotask(() => setLoadedRevision((prev) => prev + 1));
  }, [locale]);

  const localizePath = useCallback(
    (rawPath: string) => localizePathHelper(rawPath, locale),
    [locale],
  );

  const localizeHref = useCallback(
    (rawHref: string) => localizeHrefHelper(rawHref, locale),
    [locale],
  );

  const switchLocale = useCallback(
    (nextLocale: AppLocale) => {
      persistPreferredLocale(nextLocale);
      loadedLocaleSet.add(nextLocale);
      const nextPath = localizePathHelper(basePath, nextLocale);
      navigate(`${nextPath}${search}${hash}`);
    },
    [basePath, hash, navigate, search],
  );

  const isLocaleLoaded = useCallback(
    (target: AppLocale) => {
      void loadedRevision;
      return loadedLocaleSet.has(target);
    },
    [loadedRevision],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir: descriptor.dir,
      descriptor,
      basePath,
      localizePath,
      localizeHref,
      switchLocale,
      isLocaleLoaded,
    }),
    [basePath, descriptor, isLocaleLoaded, locale, localizeHref, localizePath, switchLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (ctx) {
    return ctx;
  }
  return createFallbackContextValue();
}
