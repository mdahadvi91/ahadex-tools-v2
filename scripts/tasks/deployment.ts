/**
 * Cloudflare Pages Deployment Configurator & Validator (Phase 11).
 *
 * Generates canonical trailing-slash 301 redirects in `public/_redirects` from
 * filesystem route discovery (plus apex `www.` normalization), copies `_headers`
 * and `_redirects` into `dist/`, and validates deployment readiness without
 * soft-404 catch-all anti-patterns.
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_CONFIG } from '../../config/site.config';
import type { ValidationIssue, ValidationReport } from '../../src/types/tool';
import { fileExists, readTextFile, resolveFromRoot, writeTextFile } from '../utils/file-utils';
import { discoverPublishedRoutes } from '../utils/route-discovery';
import { assertReportPassed, createValidationReport } from '../utils/validation-utils';

export const CLOUDFLARE_MAX_STATIC_REDIRECTS = 2000;
export const WILDCARD_LEGACY_TOOL_REDIRECTS = [
  '/tool/:slug /:slug/ 301',
  '/tool/:slug/ /:slug/ 301',
  '/tools/:slug /:slug/ 301',
  '/tools/:slug/ /:slug/ 301',
  '/bn/tools/:slug /bn/:slug/ 301',
  '/bn/tools/:slug/ /bn/:slug/ 301',
  '/ar/tools/:slug /ar/:slug/ 301',
  '/ar/tools/:slug/ /ar/:slug/ 301',
] as const;

export function buildCloudflareRedirectsContent(routePaths: readonly string[]): string {
  const canonicalDomain = SITE_CONFIG.domain;
  const nonTrailingRedirects = Array.from(
    new Set(
      routePaths
        .filter((p) => p !== '/' && p.endsWith('/'))
        .map((p) => `${p.replace(/\/+$/, '')} ${p} 301`),
    ),
  ).sort();

  const toolsDirectoryRedirects = [
    '/tools / 301',
    '/tools/ / 301',
    '/bn/tools /bn/ 301',
    '/bn/tools/ /bn/ 301',
    '/ar/tools /ar/ 301',
    '/ar/tools/ /ar/ 301',
  ];

  return [
    '# Canonical host redirect (www -> apex)',
    `https://www.${canonicalDomain}/* ${SITE_CONFIG.origin}/:splat 301`,
    '',
    '# Legacy /tool/* and /tools/* wildcard redirects -> canonical URLs (301)',
    '# Constant 14 rules total regardless of tool count (supports 100+ tools under CF Pages 2,000-rule limit).',
    ...toolsDirectoryRedirects,
    ...WILDCARD_LEGACY_TOOL_REDIRECTS,
    '',
    '# Canonical trailing-slash redirects for static & tool routes',
    ...nonTrailingRedirects,
    '',
  ].join('\n');
}

export async function generateDeploymentArtifacts(
  options: {
    publicDir?: string;
    distDir?: string;
    toolsRoot?: string;
  } = {},
): Promise<{ redirectsPath: string; distSynced: string[] }> {
  const publicDir = options.publicDir ?? resolveFromRoot('public');
  const distDir = options.distDir ?? resolveFromRoot('dist');
  const routes = await discoverPublishedRoutes(options.toolsRoot);
  const redirectsContent = buildCloudflareRedirectsContent(routes.map((r) => r.path));

  const redirectsPath = path.join(publicDir, '_redirects');
  writeTextFile(redirectsPath, redirectsContent);

  const distSynced: string[] = [];
  if (fileExists(distDir)) {
    const distRedirects = path.join(distDir, '_redirects');
    writeTextFile(distRedirects, redirectsContent);
    distSynced.push(path.relative(process.cwd(), distRedirects));

    const publicHeaders = path.join(publicDir, '_headers');
    if (fileExists(publicHeaders)) {
      const distHeaders = path.join(distDir, '_headers');
      writeTextFile(distHeaders, readTextFile(publicHeaders));
      distSynced.push(path.relative(process.cwd(), distHeaders));
    }

    const rootBingAuth = resolveFromRoot('BingSiteAuth.xml');
    const publicBingAuth = path.join(publicDir, 'BingSiteAuth.xml');
    const bingSource = fileExists(rootBingAuth)
      ? rootBingAuth
      : fileExists(publicBingAuth)
        ? publicBingAuth
        : null;
    if (bingSource) {
      const bingXml = readTextFile(bingSource);
      if (bingSource === rootBingAuth) {
        writeTextFile(publicBingAuth, bingXml);
      }
      const distBingAuth = path.join(distDir, 'BingSiteAuth.xml');
      writeTextFile(distBingAuth, bingXml);
      distSynced.push(path.relative(process.cwd(), distBingAuth));
    }
  }

  return { redirectsPath, distSynced };
}

export async function runDeploymentValidation(
  options: {
    distDir?: string;
    publicDir?: string;
    toolsRoot?: string;
  } = {},
): Promise<ValidationReport> {
  const distDir = options.distDir ?? resolveFromRoot('dist');
  const publicDir = options.publicDir ?? resolveFromRoot('public');
  const issues: ValidationIssue[] = [];
  let checkedCount = 0;

  const targetDir = fileExists(path.join(distDir, 'index.html')) ? distDir : publicDir;

  // 1. Validate _headers
  const headersPath = path.join(targetDir, '_headers');
  checkedCount++;
  if (!fileExists(headersPath)) {
    issues.push({
      code: 'DEPLOY_HEADERS_MISSING',
      severity: 'critical',
      target: headersPath,
      message: 'Cloudflare Pages _headers file is missing.',
    });
  } else {
    const headers = readTextFile(headersPath);
    if (!headers.includes('X-Content-Type-Options: nosniff')) {
      issues.push({
        code: 'DEPLOY_MISSING_NOSNIFF',
        severity: 'critical',
        target: headersPath,
        message: '_headers must set X-Content-Type-Options: nosniff.',
      });
    }
    if (
      !headers.includes('X-Frame-Options: DENY') &&
      !headers.includes('X-Frame-Options: SAMEORIGIN')
    ) {
      issues.push({
        code: 'DEPLOY_MISSING_FRAME_OPTIONS',
        severity: 'critical',
        target: headersPath,
        message: '_headers must set X-Frame-Options.',
      });
    }
    if (!headers.includes('Cache-Control: public, max-age=31536000, immutable')) {
      issues.push({
        code: 'DEPLOY_MISSING_IMMUTABLE_ASSETS',
        severity: 'warning',
        target: headersPath,
        message: '_headers should configure immutable long-lived caching for /assets/*.',
      });
    }
    if (!/\/404\.html[\s\S]*X-Robots-Tag:\s*noindex/i.test(headers)) {
      issues.push({
        code: 'DEPLOY_404_MISSING_NOINDEX_HEADER',
        severity: 'warning',
        target: headersPath,
        message: '_headers should set X-Robots-Tag: noindex, nofollow on /404.html.',
      });
    }
  }

  // 2. Validate _redirects
  const redirectsPath = path.join(targetDir, '_redirects');
  checkedCount++;
  if (!fileExists(redirectsPath)) {
    issues.push({
      code: 'DEPLOY_REDIRECTS_MISSING',
      severity: 'critical',
      target: redirectsPath,
      message: 'Cloudflare Pages _redirects file is missing.',
    });
  } else {
    const redirects = readTextFile(redirectsPath);
    if (/^\s*\/\*\s+\/index\.html\s+200\b/im.test(redirects)) {
      issues.push({
        code: 'DEPLOY_SPA_CATCHALL_SOFT404',
        severity: 'critical',
        target: redirectsPath,
        message:
          '_redirects contains "/* /index.html 200", which hijacks prerendered routes and causes soft-404s on Cloudflare Pages.',
      });
    }
    if (/https?:\/\/(?:localhost|127\.0\.0\.1)/i.test(redirects)) {
      issues.push({
        code: 'DEPLOY_REDIRECT_LOCALHOST_LEAK',
        severity: 'critical',
        target: redirectsPath,
        message: '_redirects contains a localhost URL.',
      });
    }

    const ruleLines = redirects
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith('#'));
    checkedCount++;
    if (ruleLines.length >= CLOUDFLARE_MAX_STATIC_REDIRECTS) {
      issues.push({
        code: 'DEPLOY_REDIRECTS_OVER_CF_LIMIT',
        severity: 'critical',
        target: redirectsPath,
        message: `_redirects has ${ruleLines.length} rules (>= Cloudflare Pages ${CLOUDFLARE_MAX_STATIC_REDIRECTS} limit).`,
      });
    } else if (ruleLines.length >= 1500) {
      issues.push({
        code: 'DEPLOY_REDIRECTS_APPROACHING_CF_LIMIT',
        severity: 'warning',
        target: redirectsPath,
        message: `_redirects has ${ruleLines.length} rules (approaching Cloudflare Pages ${CLOUDFLARE_MAX_STATIC_REDIRECTS} limit).`,
      });
    }

    for (const requiredToolsRule of [
      '/tools / 301',
      '/tools/ / 301',
      '/bn/tools /bn/ 301',
      '/bn/tools/ /bn/ 301',
      '/ar/tools /ar/ 301',
      '/ar/tools/ /ar/ 301',
    ]) {
      checkedCount++;
      if (!redirects.includes(requiredToolsRule)) {
        issues.push({
          code: 'DEPLOY_MISSING_TOOLS_DIR_REDIRECT',
          severity: 'critical',
          target: requiredToolsRule,
          message: `_redirects is missing /tools/ directory redirect "${requiredToolsRule}".`,
        });
      }
    }

    for (const wildcardRule of WILDCARD_LEGACY_TOOL_REDIRECTS) {
      checkedCount++;
      if (!redirects.includes(wildcardRule)) {
        issues.push({
          code: 'DEPLOY_MISSING_LEGACY_TOOL_REDIRECT',
          severity: 'critical',
          target: wildcardRule,
          message: `_redirects is missing wildcard legacy redirect "${wildcardRule}".`,
        });
      }
    }

    const routes = await discoverPublishedRoutes(options.toolsRoot);
    for (const route of routes) {
      if (route.path === '/') continue;
      checkedCount++;
      const nonTrailing = route.path.replace(/\/+$/, '');
      const expectedRule = `${nonTrailing} ${route.path} 301`;
      if (!redirects.includes(expectedRule)) {
        issues.push({
          code: 'DEPLOY_MISSING_TRAILING_REDIRECT',
          severity: 'warning',
          target: route.path,
          message: `_redirects is missing canonical redirect "${expectedRule}".`,
        });
      }
    }
  }

  // 3. Validate essential static root deliverables in dist/ when present.
  if (fileExists(path.join(distDir, 'index.html'))) {
    for (const requiredFile of [
      '404.html',
      'ads.txt',
      'robots.txt',
      'sitemap.xml',
      'llms.txt',
      'llms-full.txt',
    ]) {
      checkedCount++;
      const p = path.join(distDir, requiredFile);
      if (!fileExists(p)) {
        issues.push({
          code: 'DEPLOY_DIST_FILE_MISSING',
          severity: 'critical',
          target: `dist/${requiredFile}`,
          message: `Required deployment deliverable dist/${requiredFile} is missing.`,
        });
      }
    }
  }

  return createValidationReport('deployment:cloudflare-pages', checkedCount, issues);
}

const isDirectExecution =
  Boolean(process.argv[1]) && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const shouldGenerate = process.argv.includes('--generate');
  const strict = process.argv.includes('--strict');
  if (shouldGenerate) {
    const generated = await generateDeploymentArtifacts();
    console.log(
      `[PASS] deployment:generate — wrote ${path.relative(process.cwd(), generated.redirectsPath)}` +
        (generated.distSynced.length > 0 ? ` and synced ${generated.distSynced.join(', ')}` : ''),
    );
  }
  const report = await runDeploymentValidation();
  assertReportPassed(report, strict);
}
