/**
 * Framework-agnostic i18n configuration and URL localization helpers.
 * Safe for both browser runtime and Node.js SSG/SEO scripts.
 */

export const SUPPORTED_LOCALES = ['en', 'bn', 'ar'] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export type TextDirection = 'ltr' | 'rtl';

export const DEFAULT_LOCALE: AppLocale = 'en';

export const LOCALE_STORAGE_KEY = 'ahadex_preferred_locale';

export interface LocaleDescriptor {
  readonly code: AppLocale;
  readonly dir: TextDirection;
  readonly htmlLang: string;
  readonly hreflang: string;
  readonly ogLocale: string;
  readonly nativeName: string;
  readonly englishName: string;
  readonly shortLabel: string;
  readonly fontStylesheetHref?: string;
  readonly fontFamilyStack: string;
}

export const LOCALE_DESCRIPTORS: Record<AppLocale, LocaleDescriptor> = {
  en: {
    code: 'en',
    dir: 'ltr',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    nativeName: 'English',
    englishName: 'English',
    shortLabel: 'EN',
    fontFamilyStack: "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif",
  },
  bn: {
    code: 'bn',
    dir: 'ltr',
    htmlLang: 'bn',
    hreflang: 'bn',
    ogLocale: 'bn_BD',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    shortLabel: 'বাং',
    fontStylesheetHref:
      'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap',
    fontFamilyStack:
      "'Hind Siliguri', 'Noto Sans Bengali', 'Inter', ui-sans-serif, system-ui, sans-serif",
  },
  ar: {
    code: 'ar',
    dir: 'rtl',
    htmlLang: 'ar',
    hreflang: 'ar',
    ogLocale: 'ar_AR',
    nativeName: 'العربية',
    englishName: 'Arabic',
    shortLabel: 'عربي',
    fontStylesheetHref:
      'https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap',
    fontFamilyStack: "'Cairo', 'Noto Sans Arabic', 'Inter', ui-sans-serif, system-ui, sans-serif",
  },
};

export interface AlternateLink {
  readonly hreflang: string;
  readonly href: string;
}

export function isSupportedLocale(value: string | null | undefined): value is AppLocale {
  return value === 'en' || value === 'bn' || value === 'ar';
}

export function getLocaleDescriptor(locale: AppLocale): LocaleDescriptor {
  return LOCALE_DESCRIPTORS[locale] ?? LOCALE_DESCRIPTORS[DEFAULT_LOCALE];
}

/**
 * Normalizes a route pathname with leading and trailing slashes ("/" remains "/").
 */
export function normalizeCanonicalPath(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0]?.trim() ?? '/';
  if (clean === '' || clean === '/') {
    return '/';
  }
  const stripped = clean.replace(/^\/+|\/+$/g, '');
  if (!stripped) {
    return '/';
  }
  return `/${stripped}/`;
}

/**
 * Extracts the active locale and underlying locale-neutral basePath from any pathname.
 * Examples:
 * - "/" -> { locale: 'en', basePath: '/' }
 * - "/merge-pdf/" -> { locale: 'en', basePath: '/merge-pdf/' }
 * - "/bn" | "/bn/" -> { locale: 'bn', basePath: '/' }
 * - "/ar/merge-pdf" -> { locale: 'ar', basePath: '/merge-pdf/' }
 */
export function extractLocaleFromPath(pathname: string): {
  locale: AppLocale;
  basePath: string;
} {
  const clean = (pathname.split(/[?#]/)[0] ?? '/').trim();
  const segments = clean
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .filter(Boolean);

  if (segments.length > 0 && isSupportedLocale(segments[0]) && segments[0] !== DEFAULT_LOCALE) {
    const locale = segments[0];
    const rest = segments.slice(1).join('/');
    return {
      locale,
      basePath: rest ? `/${rest}/` : '/',
    };
  }

  // Strip explicit "/en/" prefix back to canonical root-based default locale
  if (segments[0] === DEFAULT_LOCALE) {
    const rest = segments.slice(1).join('/');
    return {
      locale: DEFAULT_LOCALE,
      basePath: rest ? `/${rest}/` : '/',
    };
  }

  return {
    locale: DEFAULT_LOCALE,
    basePath: normalizeCanonicalPath(clean),
  };
}

/**
 * Converts any route path (localized or unlocalized) to the canonical path for targetLocale.
 */
export function localizePath(rawPath: string, targetLocale: AppLocale): string {
  const { basePath } = extractLocaleFromPath(rawPath);
  if (targetLocale === DEFAULT_LOCALE) {
    return basePath;
  }
  if (basePath === '/') {
    return `/${targetLocale}/`;
  }
  return `/${targetLocale}${basePath}`;
}

/**
 * Localizes a link target while preserving query strings and hash fragments (e.g., "/#tools").
 */
export function localizeHref(rawHref: string, targetLocale: AppLocale): string {
  if (!rawHref) return localizePath('/', targetLocale);
  if (
    rawHref.startsWith('http://') ||
    rawHref.startsWith('https://') ||
    rawHref.startsWith('mailto:') ||
    rawHref.startsWith('tel:')
  ) {
    return rawHref;
  }
  if (rawHref.startsWith('#')) {
    return rawHref;
  }

  const hashIdx = rawHref.indexOf('#');
  const queryIdx = rawHref.indexOf('?');
  const splitIdx =
    hashIdx !== -1 && queryIdx !== -1 ? Math.min(hashIdx, queryIdx) : Math.max(hashIdx, queryIdx);

  const pathPart = splitIdx === -1 ? rawHref : rawHref.slice(0, splitIdx);
  const suffix = splitIdx === -1 ? '' : rawHref.slice(splitIdx);
  return `${localizePath(pathPart || '/', targetLocale)}${suffix}`;
}

/**
 * Builds canonical hreflang alternate links (en, bn, ar, plus x-default) for SEO & AI crawlers.
 */
export function buildAlternateUrls(
  rawPath: string,
  origin: string = 'https://ahadex.online',
): AlternateLink[] {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const { basePath } = extractLocaleFromPath(rawPath);

  const alternates: AlternateLink[] = SUPPORTED_LOCALES.map((locale) => ({
    hreflang: LOCALE_DESCRIPTORS[locale].hreflang,
    href: `${cleanOrigin}${localizePath(basePath, locale)}`,
  }));

  alternates.push({
    hreflang: 'x-default',
    href: `${cleanOrigin}${localizePath(basePath, DEFAULT_LOCALE)}`,
  });

  return alternates;
}
