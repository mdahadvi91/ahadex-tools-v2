import { useEffect, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
import { STATIC_PAGE_ROUTES } from '../config/static-routes';
import MainLayout from '../components/layout/MainLayout';
import About from '../pages/About';
import Contact from '../pages/Contact';
import CookiePolicy from '../pages/CookiePolicy';
import Disclaimer from '../pages/Disclaimer';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import Terms from '../pages/Terms';
import { applyRouteSeo } from '../platform/seo';
import { toolRoutes } from '../router/route-registry';

function isHomePathname(path: string): boolean {
  return path === '/' || path === '';
}

function getRecordState(raw: unknown): Record<string, unknown> {
  return raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
}

function RouteHeadSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
    const matchedTool = toolRoutes.find((r) => r.path === normalized);
    if (matchedTool) {
      applyRouteSeo(matchedTool.meta);
      return;
    }

    const matchedStatic = STATIC_PAGE_ROUTES.find((r) => r.path === normalized);
    if (matchedStatic) {
      applyRouteSeo({
        path: matchedStatic.path,
        title: matchedStatic.title,
        description: matchedStatic.description,
        indexable: matchedStatic.indexable,
        sitemap: matchedStatic.sitemap,
      });
    }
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

export function App() {
  return (
    <MainLayout>
      <RouteHeadSync />
      <ScrollAndBackGuard />
      <Routes>
        <Route path="/" element={<Home />} />
        {toolRoutes.flatMap((route) => {
          const Component = route.Component;
          const withoutTrailing = route.path.replace(/\/$/, '');
          const slug = withoutTrailing.replace(/^\//, '');
          const routes = [<Route key={route.path} path={route.path} element={<Component />} />];
          if (withoutTrailing && withoutTrailing !== route.path) {
            routes.push(
              <Route key={withoutTrailing} path={withoutTrailing} element={<Component />} />,
            );
          }
          if (slug) {
            routes.push(
              <Route
                key={`legacy-tool-${slug}`}
                path={`/tool/${slug}`}
                element={<Navigate to={route.path} replace />}
              />,
              <Route
                key={`legacy-tool-${slug}-slash`}
                path={`/tool/${slug}/`}
                element={<Navigate to={route.path} replace />}
              />,
            );
          }
          return routes;
        })}
        <Route path="/about" element={<About />} />
        <Route path="/about/" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact/" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/privacy-policy/" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/terms/" element={<Terms />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/disclaimer/" element={<Disclaimer />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/cookie-policy/" element={<CookiePolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MainLayout>
  );
}

export default App;
