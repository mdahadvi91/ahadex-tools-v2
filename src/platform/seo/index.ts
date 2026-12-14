/**
 * Document head metadata synchronization helper.
 */

import { getEnvironment } from '../../config/environment';
import {
  buildAlternateUrls,
  extractLocaleFromPath,
  getLocaleDescriptor,
  normalizeCanonicalPath,
} from '../../i18n/config';
import type { RouteMeta } from '../../router/route-types';

function upsertMetaTag(attrName: 'name' | 'property', key: string, content: string): void {
  const selector = `meta[${attrName}="${key}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertHreflangLink(hreflang: string, href: string): void {
  const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
  let link = document.head.querySelector(selector);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyRouteSeo(meta: RouteMeta): void {
  if (typeof document === 'undefined') {
    return;
  }

  const rawPath = meta.path || '/';
  const { locale, basePath } = extractLocaleFromPath(rawPath);
  const descriptor = getLocaleDescriptor(locale);

  document.documentElement.lang = descriptor.htmlLang;
  document.documentElement.dir = descriptor.dir;
  document.title = meta.title;

  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag(
    'name',
    'robots',
    meta.indexable
      ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      : 'noindex, follow',
  );
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:locale', descriptor.ogLocale);
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);

  const env = getEnvironment();
  if (env.siteUrl) {
    const cleanOrigin = env.siteUrl.replace(/\/+$/, '');
    const normalizedPath = normalizeCanonicalPath(rawPath);
    const canonicalUrl = `${cleanOrigin}${normalizedPath}`;
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    upsertMetaTag('property', 'og:url', canonicalUrl);

    const alternates = buildAlternateUrls(basePath, cleanOrigin);
    for (const alt of alternates) {
      upsertHreflangLink(alt.hreflang, alt.href);
    }
  }
}
