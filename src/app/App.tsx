import { useEffect, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
import { STATIC_PAGE_ROUTES } from '../config/static-routes';
import { LocaleProvider } from '../i18n/context';
import { extractLocaleFromPath, localizePath, SUPPORTED_LOCALES } from '../i18n/config';
import { getLocalizedStaticMeta, type StaticRouteSlug } from '../i18n/translations/home';
import MainLayout from '../components/layout/MainLayout';
import About from '../pages/About';
import Contact from '../pages/Contact';
import CookiePolicy from '../pages/CookiePolicy';
import Disclaimer from '../pages/Disclaimer';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import Terms from '../pages/Terms';
import { getLocalizedRouteMeta } from '../lib/tool-display';
import { applyRouteSeo } from '../platform/seo';
import { toolRoutes } from '../router/route-registry';

function isHomePathname(path: string): boolean {
  const { basePath } = extractLocaleFromPath(path);
  return basePath === '/';
}

function getRecordState(raw: unknown): Record<string, unknown> {
  return raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
}

function RouteHeadSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { locale, basePath } = extractLocaleFromPath(pathname);
    const localizedRoutePath = localizePath(basePath, locale);

    const matchedTool = toolRoutes.find((r) => r.path === basePath);
    if (matchedTool) {
      const localizedToolMeta = getLocalizedRouteMeta(matchedTool.meta, locale);
      applyRouteSeo({
        ...matchedTool.meta,
        title: localizedToolMeta.title,
        description: localizedToolMeta.description,
        path: localizedRoutePath,
      });
      return;
    }

    const matchedStatic = STATIC_PAGE_ROUTES.find((r) => r.path === basePath);
    if (matchedStatic) {
      const localizedMeta = getLocalizedStaticMeta(matchedStatic.slug as StaticRouteSlug, locale);
      applyRouteSeo({
        path: localizedRoutePath,
        title: localizedMeta.title,
        description: localizedMeta.description,
        indexable: matchedStatic.indexable,
        sitemap: matchedStatic.sitemap,
      });
      return;
    }

    const notFoundMeta = getLocalizedStaticMeta('not-found', locale);
    applyRouteSeo({
      path: localizedRoutePath,
      title: notFoundMeta.title,
      description: notFoundMeta.description,
      indexable: false,
      sitemap: false,
    });
  }, [pathname]);

  return null;
}

function ScrollAndBackGuard() {
  const { pathname, hash } = useLocation();

  // Disable browser scroll restoration so page transitions and Back navigation start cleanly at top
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Reset scroll position to top on every pathname change (or jump cleanly to hash section)
  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    if (hash) {
      const targetId = hash.slice(1);
      window.requestAnimationFrame(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      });
      return;
    }
    const resetToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    resetToTop();
    const rafId = window.requestAnimationFrame(resetToTop);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, hash]);

  // Keep desktop and mobile Back button working cleanly across subpages,
  // while blocking Back exit when already on the homepage (disabled guard state).
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ensureHomeGuardPushed = () => {
      if (!isHomePathname(window.location.pathname) || window.location.hash) {
        return;
      }
      const currentState = getRecordState(window.history.state);
      if (currentState.ahadexHomeGuard === true) {
        return;
      }
      window.history.replaceState(
        { ...currentState, ahadexHomeBase: true },
        '',
        window.location.href,
      );
      const nextIdx = typeof currentState.idx === 'number' ? currentState.idx : 0;
      window.history.pushState(
        { ...currentState, idx: nextIdx, ahadexHomeGuard: true },
        '',
        window.location.href,
      );
    };

    if (isHomePathname(pathname) && !hash) {
      ensureHomeGuardPushed();
    }

    const handlePopState = (event: PopStateEvent) => {
      if (!isHomePathname(window.location.pathname)) {
        return;
      }
      const poppedState = getRecordState(event.state);
      if (poppedState.ahadexHomeBase === true) {
        event.stopImmediatePropagation();
        const guardIdx = typeof poppedState.idx === 'number' ? poppedState.idx : 0;
        window.history.pushState(
          { ...poppedState, ahadexHomeBase: false, idx: guardIdx, ahadexHomeGuard: true },
          '',
          window.location.href,
        );
      }
    };

    window.addEventListener('popstate', handlePopState, true);
    return () => {
      window.removeEventListener('popstate', handlePopState, true);
    };
  }, [pathname, hash]);

  return null;
}

const STATIC_COMPONENTS = [
  { slug: 'about', element: <About /> },
  { slug: 'contact', element: <Contact /> },
  { slug: 'privacy-policy', element: <PrivacyPolicy /> },
  { slug: 'terms', element: <Terms /> },
  { slug: 'disclaimer', element: <Disclaimer /> },
  { slug: 'cookie-policy', element: <CookiePolicy /> },
] as const;

export function App() {
  return (
    <LocaleProvider>
      <MainLayout>
        <RouteHeadSync />
        <ScrollAndBackGuard />
        <Routes>
          {SUPPORTED_LOCALES.flatMap((locale) => {
            const prefix = locale === 'en' ? '' : `/${locale}`;
            const homeRoutes =
              locale === 'en'
                ? [<Route key={`${locale}-home`} path="/" element={<Home />} />]
                : [
                    <Route key={`${locale}-home-noslash`} path={prefix} element={<Home />} />,
                    <Route key={`${locale}-home-slash`} path={`${prefix}/`} element={<Home />} />,
                  ];

            const toolElements = toolRoutes.flatMap((route) => {
              const Component = route.Component;
              const localizedFull = localizePath(route.path, locale);
              const withoutTrailing = localizedFull.replace(/\/$/, '');
              const baseSlug = route.path.replace(/^\/+|\/+$/g, '');
              const items = [
                <Route
                  key={`${locale}-${route.path}`}
                  path={localizedFull}
                  element={<Component />}
                />,
              ];
              if (withoutTrailing && withoutTrailing !== localizedFull) {
                items.push(
                  <Route
                    key={`${locale}-${withoutTrailing}`}
                    path={withoutTrailing}
                    element={<Component />}
                  />,
                );
              }
              if (locale === 'en' && baseSlug) {
                items.push(
                  <Route
                    key={`legacy-tool-${baseSlug}`}
                    path={`/tool/${baseSlug}`}
                    element={<Navigate to={route.path} replace />}
                  />,
                  <Route
                    key={`legacy-tool-${baseSlug}-slash`}
                    path={`/tool/${baseSlug}/`}
                    element={<Navigate to={route.path} replace />}
                  />,
                );
              }
              return items;
            });

            const staticElements = STATIC_COMPONENTS.flatMap((item) => [
              <Route
                key={`${locale}-${item.slug}-noslash`}
                path={`${prefix}/${item.slug}`}
                element={item.element}
              />,
              <Route
                key={`${locale}-${item.slug}-slash`}
                path={`${prefix}/${item.slug}/`}
                element={item.element}
              />,
            ]);

            return [...homeRoutes, ...toolElements, ...staticElements];
          })}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </LocaleProvider>
  );
}

export default App;
