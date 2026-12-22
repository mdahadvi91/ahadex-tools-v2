import { Link, useLocation } from 'react-router-dom';
import { getEnvironment } from '../../config/environment';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import { serializeJsonLd } from '../../lib/json-ld';
import { getLocalizedRouteMeta } from '../../lib/tool-display';
import { toolRoutes } from '../../router/route-registry';

interface Crumb {
  label: string;
  to?: string;
}

export default function Breadcrumbs() {
  useLocation();
  const { basePath, locale, localizePath } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].breadcrumbs;
  const pathSegments = basePath.split('/').filter(Boolean);

  if (pathSegments.length === 0) return null;

  const crumbs: Crumb[] = [
    { label: t.home, to: localizePath('/') },
    ...pathSegments.map((segment, index) => {
      const candidateBasePath = `/${pathSegments.slice(0, index + 1).join('/')}/`;
      const to = localizePath(candidateBasePath);
      const staticMatch = Object.prototype.hasOwnProperty.call(t.staticSegments, segment)
        ? t.staticSegments[segment as keyof typeof t.staticSegments]
        : undefined;
      const toolMatch = toolRoutes.find((r) => r.path === candidateBasePath);
      const toolLabel = toolMatch
        ? getLocalizedRouteMeta(toolMatch.meta, locale).shortName
        : undefined;
      const label =
        staticMatch ??
        toolLabel ??
        segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      return index === pathSegments.length - 1 ? { label } : { label, to };
    }),
  ];

  const env = getEnvironment();
  const origin =
    env.siteUrl && env.siteUrl.startsWith('http')
      ? env.siteUrl.replace(/\/+$/, '')
      : typeof window !== 'undefined'
        ? window.location.origin
        : 'https://ahadex.online';

  // Tool routes already emit a canonical BreadcrumbList node inside their schema.ts @graph.
  const isToolRoute = toolRoutes.some((r) => r.path === basePath);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      ...(crumb.to && { item: `${origin}${crumb.to}` }),
    })),
  };

  return (
    <>
      {!isToolRoute && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
        />
      )}
      <nav aria-label={t.ariaLabel} className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
          {crumbs.map((crumb, index) => (
            <li key={`${index}-${crumb.label}`} className="flex items-center gap-1.5">
              {index > 0 && <span aria-hidden="true">/</span>}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-slate-900 hover:underline">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-slate-900" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
