import { lazy, type ComponentType } from 'react';
import { extractLocaleFromPath } from '../i18n/config';
import { toolRoutes } from './route-registry';

export interface StaticLazyEntry {
  readonly slug: string;
  readonly load: () => Promise<{ default: ComponentType }>;
  readonly LazyComponent: ComponentType;
}

const STATIC_LOADERS: ReadonlyArray<{
  readonly slug: string;
  readonly load: () => Promise<{ default: ComponentType }>;
}> = [
  { slug: 'about', load: () => import('../pages/About') },
  { slug: 'contact', load: () => import('../pages/Contact') },
  { slug: 'privacy-policy', load: () => import('../pages/PrivacyPolicy') },
  { slug: 'terms', load: () => import('../pages/Terms') },
  { slug: 'disclaimer', load: () => import('../pages/Disclaimer') },
  { slug: 'cookie-policy', load: () => import('../pages/CookiePolicy') },
  { slug: 'guides', load: () => import('../pages/Guides') },
  {
    slug: 'guides/compress-image-under-100kb',
    load: () => import('../pages/guides/CompressImageUnder100Kb'),
  },
  {
    slug: 'guides/remove-gps-exif-before-sharing',
    load: () => import('../pages/guides/RemoveGpsExifBeforeSharing'),
  },
  {
    slug: 'guides/shrink-pdf-for-email',
    load: () => import('../pages/guides/ShrinkPdfForEmail'),
  },
  {
    slug: 'guides/build-ats-friendly-cv-pdf',
    load: () => import('../pages/guides/BuildAtsFriendlyCvPdf'),
  },
  {
    slug: 'guides/create-photo-badge-qr-code',
    load: () => import('../pages/guides/CreatePhotoBadgeQrCode'),
  },
  {
    slug: 'guides/pick-hex-colors-wcag-contrast',
    load: () => import('../pages/guides/PickHexColorsWcagContrast'),
  },
];

export const STATIC_LAZY_ROUTES: readonly StaticLazyEntry[] = STATIC_LOADERS.map((entry) => ({
  ...entry,
  LazyComponent: lazy(entry.load),
}));

const lazyToolCache = new Map<string, ComponentType>();

export function getLazyToolComponent(
  path: string,
  load: () => Promise<{ default: ComponentType }>,
): ComponentType {
  const cached = lazyToolCache.get(path);
  if (cached) return cached;
  const LazyComp = lazy(load);
  lazyToolCache.set(path, LazyComp);
  return LazyComp;
}

function normalizeBasePath(path: string): string {
  if (path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

/**
 * Resolves the active initial route chunk before React hydration so prerendered
 * HTML hydrates synchronously with zero Suspense fallback flash or mismatch.
 */
export async function preloadInitialRoute(pathname: string): Promise<{
  tools: Record<string, ComponentType>;
  staticPages: Record<string, ComponentType>;
}> {
  const tools: Record<string, ComponentType> = {};
  const staticPages: Record<string, ComponentType> = {};

  try {
    const { basePath } = extractLocaleFromPath(pathname);
    const normalized = normalizeBasePath(basePath);

    const matchedTool = toolRoutes.find((r) => r.path === normalized);
    if (matchedTool) {
      const mod = await matchedTool.load();
      tools[matchedTool.path] = mod.default;
      return { tools, staticPages };
    }

    const staticSlug = normalized.replace(/^\/+|\/+$/g, '');
    const matchedStatic = STATIC_LOADERS.find((s) => s.slug === staticSlug);
    if (matchedStatic) {
      const mod = await matchedStatic.load();
      staticPages[matchedStatic.slug] = mod.default;
    }
  } catch {
    // Allow client router Suspense fallback to retry if preload fails
  }

  return { tools, staticPages };
}
