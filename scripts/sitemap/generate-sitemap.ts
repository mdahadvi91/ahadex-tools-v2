/**
 * XML Sitemap generator backed by filesystem route discovery.
 * Emits sitemap entries only for routes where both `indexable` and `sitemap`
 * are true, enforces canonical trailing-slash HTTPS URLs, and writes to
 * both `public/sitemap.xml` and `dist/sitemap.xml` (if built).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../../config/site.config';
import { SUPPORTED_LOCALES, buildAlternateUrls } from '../../src/i18n/config';
import { fileExists, resolveFromRoot, writeTextFile } from '../utils/file-utils';
import { discoverPublishedRoutes, type DiscoveredRoute } from '../utils/route-discovery';

export interface SitemapGenerationResult {
  readonly generatedAt: string;
  readonly urlCount: number;
  readonly urls: readonly string[];
  readonly writtenFiles: readonly string[];
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function buildSitemapXml(
  routes: readonly DiscoveredRoute[],
  lastmod: string | ((route: DiscoveredRoute) => string),
): string {
  const localeRank = new Map<string, number>(SUPPORTED_LOCALES.map((loc, idx) => [loc, idx]));
  const included = routes
    .filter((route) => route.indexable && route.sitemap)
    .sort(
      (a, b) =>
        Number(b.priority) - Number(a.priority) ||
        a.basePath.localeCompare(b.basePath) ||
        (localeRank.get(a.locale) ?? 0) - (localeRank.get(b.locale) ?? 0),
    );

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...included.map((route) => {
      const changefreq =
        route.basePath === '/' ? 'weekly' : route.kind === 'tool' ? 'weekly' : 'monthly';
      const alternates = buildAlternateUrls(route.basePath, SITE_CONFIG.origin);
      const resolvedLastmod = typeof lastmod === 'function' ? lastmod(route) : lastmod;
      return [
        '  <url>',
        `    <loc>${escapeXml(route.canonicalUrl)}</loc>`,
        ...alternates.map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
        ),
        `    <lastmod>${resolvedLastmod}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        '  </url>',
      ].join('\n');
    }),
    '</urlset>',
    '',
  ];

  return lines.join('\n');
}

function resolveRouteLastmod(route: DiscoveredRoute, fallbackDate: string): string {
  try {
    const candidateFiles: string[] = [];
    if (route.kind === 'tool') {
      const toolDir = resolveFromRoot('src', 'tools', route.slug);
      candidateFiles.push(
        path.join(toolDir, 'content.ts'),
        path.join(toolDir, 'translations.ts'),
        path.join(toolDir, 'Tool.tsx'),
      );
    } else if (route.basePath === '/') {
      candidateFiles.push(resolveFromRoot('src', 'pages', 'Home.tsx'));
    } else {
      const pageMap: Record<string, string> = {
        about: 'About.tsx',
        contact: 'Contact.tsx',
        'privacy-policy': 'PrivacyPolicy.tsx',
        terms: 'Terms.tsx',
        disclaimer: 'Disclaimer.tsx',
        'cookie-policy': 'CookiePolicy.tsx',
      };
      const fileName = pageMap[route.slug];
      if (fileName) {
        candidateFiles.push(resolveFromRoot('src', 'pages', fileName));
      }
    }
    let newestMs = 0;
    for (const filePath of candidateFiles) {
      if (fs.existsSync(filePath)) {
        const mtime = fs.statSync(filePath).mtimeMs;
        if (mtime > newestMs) newestMs = mtime;
      }
    }
    if (newestMs > 0) {
      return new Date(newestMs).toISOString().slice(0, 10);
    }
  } catch {
    // Fall back to build date cleanly.
  }
  return fallbackDate;
}

export async function generateSitemapFiles(
  options: {
    toolsRoot?: string;
    publicSitemapPath?: string;
    distDir?: string;
  } = {},
): Promise<SitemapGenerationResult> {
  const routes = await discoverPublishedRoutes(options.toolsRoot);
  const fallbackDate = new Date().toISOString().slice(0, 10);
  const xml = buildSitemapXml(routes, (route) => resolveRouteLastmod(route, fallbackDate));

  const includedUrls = routes.filter((r) => r.indexable && r.sitemap).map((r) => r.canonicalUrl);

  const publicOut = options.publicSitemapPath ?? resolveFromRoot('public', 'sitemap.xml');
  writeTextFile(publicOut, xml);
  const writtenFiles: string[] = [path.relative(process.cwd(), publicOut)];

  const distDir = options.distDir ?? resolveFromRoot('dist');
  if (fileExists(distDir)) {
    const distOut = path.join(distDir, 'sitemap.xml');
    writeTextFile(distOut, xml);
    writtenFiles.push(path.relative(process.cwd(), distOut));
  }

  // Ensure URLs strictly reference authoritative origin.
  for (const url of includedUrls) {
    if (!url.startsWith(SITE_CONFIG.origin)) {
      throw new Error(`Unexpected sitemap URL origin: ${url}`);
    }
  }

  return {
    generatedAt: new Date().toISOString(),
    urlCount: includedUrls.length,
    urls: includedUrls,
    writtenFiles,
  };
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const result = await generateSitemapFiles();
  console.log(
    `[PASS] sitemap:generate — wrote ${result.urlCount} URLs to ${result.writtenFiles.join(', ')}.`,
  );
}
