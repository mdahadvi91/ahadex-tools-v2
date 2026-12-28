/**
 * XML Sitemap generator backed by filesystem route discovery.
 * Emits sitemap entries only for routes where both `indexable` and `sitemap`
 * are true, enforces canonical trailing-slash HTTPS URLs, derives `<lastmod>`
 * strictly from real Git commit history (never filesystem mtime or build date),
 * and writes to both `public/sitemap.xml` and `dist/sitemap.xml` (if built).
 */

import { execFileSync } from 'node:child_process';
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

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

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
  lastmod: string | null | ((route: DiscoveredRoute) => string | null),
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
      const validLastmod =
        typeof resolvedLastmod === 'string' && ISO_DATE_PATTERN.test(resolvedLastmod)
          ? resolvedLastmod
          : null;
      return [
        '  <url>',
        `    <loc>${escapeXml(route.canonicalUrl)}</loc>`,
        ...alternates.map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
        ),
        ...(validLastmod ? [`    <lastmod>${validLastmod}</lastmod>`] : []),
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

export function getCandidateFilesForRoute(
  route: DiscoveredRoute,
  rootDir: string = process.cwd(),
): string[] {
  const candidateFiles: string[] = [];
  if (route.kind === 'tool') {
    const toolDir = path.join(rootDir, 'src', 'tools', route.slug);
    candidateFiles.push(
      path.join(toolDir, 'content.ts'),
      path.join(toolDir, 'translations.ts'),
      path.join(toolDir, 'visual-guide.ts'),
      path.join(toolDir, 'Tool.tsx'),
      path.join(rootDir, 'src', 'config', 'author.ts'),
      path.join(rootDir, 'src', 'components', 'sections', 'AuthorCard.tsx'),
    );
  } else if (route.basePath === '/') {
    candidateFiles.push(path.join(rootDir, 'src', 'pages', 'Home.tsx'));
  } else {
    const pageMap: Record<string, string> = {
      about: 'About.tsx',
      contact: 'Contact.tsx',
      'privacy-policy': 'PrivacyPolicy.tsx',
      terms: 'Terms.tsx',
      disclaimer: 'Disclaimer.tsx',
      'cookie-policy': 'CookiePolicy.tsx',
      guides: 'Guides.tsx',
      'guides/compress-image-under-100kb': 'guides/CompressImageUnder100Kb.tsx',
      'guides/remove-gps-exif-before-sharing': 'guides/RemoveGpsExifBeforeSharing.tsx',
      'guides/shrink-pdf-for-email': 'guides/ShrinkPdfForEmail.tsx',
      'guides/build-ats-friendly-cv-pdf': 'guides/BuildAtsFriendlyCvPdf.tsx',
      'guides/create-photo-badge-qr-code': 'guides/CreatePhotoBadgeQrCode.tsx',
      'guides/pick-hex-colors-wcag-contrast': 'guides/PickHexColorsWcagContrast.tsx',
    };
    const fileName = pageMap[route.slug];
    if (fileName) {
      candidateFiles.push(path.join(rootDir, 'src', 'pages', fileName));
    }
    if (route.slug === 'guides' || route.slug.startsWith('guides/')) {
      candidateFiles.push(
        path.join(rootDir, 'src', 'content', 'guides.ts'),
        path.join(rootDir, 'src', 'pages', 'GuideDetail.tsx'),
        path.join(rootDir, 'src', 'config', 'author.ts'),
      );
    }
    if (route.slug === 'about' || route.slug === 'contact') {
      candidateFiles.push(
        path.join(rootDir, 'src', 'config', 'author.ts'),
        path.join(rootDir, 'src', 'components', 'sections', 'AuthorCard.tsx'),
      );
    }
  }
  return candidateFiles.filter((filePath) => fs.existsSync(filePath));
}

export function resolveGitLastmodDate(
  candidateFiles: readonly string[],
  repoRoot: string = process.cwd(),
): string | null {
  if (candidateFiles.length === 0) return null;
  const relativeFiles = candidateFiles.map((filePath) =>
    path.isAbsolute(filePath) ? path.relative(repoRoot, filePath) : filePath,
  );
  try {
    const output = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...relativeFiles], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return ISO_DATE_PATTERN.test(output) ? output : null;
  } catch {
    return null;
  }
}

export function resolveRouteLastmod(
  route: DiscoveredRoute,
  repoRoot: string = process.cwd(),
): string | null {
  const candidateFiles = getCandidateFilesForRoute(route, repoRoot);
  return resolveGitLastmodDate(candidateFiles, repoRoot);
}

export async function generateSitemapFiles(
  options: {
    toolsRoot?: string;
    publicSitemapPath?: string;
    distDir?: string;
    repoRoot?: string;
  } = {},
): Promise<SitemapGenerationResult> {
  const routes = await discoverPublishedRoutes(options.toolsRoot);
  const repoRoot = options.repoRoot ?? process.cwd();
  const xml = buildSitemapXml(routes, (route) => resolveRouteLastmod(route, repoRoot));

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
