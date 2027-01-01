// @vitest-environment node
/**
 * Regression test suite verifying all code-level fixes from the
 * AHADEX Tools Developer Bug & Security Fix Report (Findings #1–#17).
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildSitemapXml, resolveGitLastmodDate } from '../../scripts/sitemap/generate-sitemap';
import { inspectDistPerformanceBudgets } from '../../scripts/tasks/performance';
import {
  buildClarityConsentV2Payload,
  resolveEffectiveClarityConsent,
  revokeClarityConsent,
  updateClarityConsentV2,
} from '../../src/platform/analytics/clarity-loader';
import type { ExternalTcfCmpStatus } from '../../src/platform/consent';
import { compressImage } from '../../src/tools/image-compressor/engine/compressor';
import {
  MAX_PDF_PAGES,
  validatePdfPageCount,
} from '../../src/tools/pdf-compressor/engine/validation';
import {
  MAX_PDF_TO_JPG_PAGES,
  validatePdfToJpgPageCount,
} from '../../src/tools/pdf-to-jpg/engine/renderer';
import { VISUAL_GUIDE_TRANSLATIONS } from '../../src/tools/pdf-to-jpg/visual-guide';
import { FAQ as REMOVE_BG_EN_FAQ } from '../../src/tools/remove-background/content';
import { REMOVE_BACKGROUND_TRANSLATIONS } from '../../src/tools/remove-background/translations';
import type { DiscoveredRoute } from '../../scripts/utils/route-discovery';

const SAMPLE_ROUTE: DiscoveredRoute = {
  kind: 'tool',
  slug: 'pdf-to-jpg',
  locale: 'en',
  basePath: '/pdf-to-jpg/',
  path: '/pdf-to-jpg/',
  canonicalUrl: 'https://ahadex.online/pdf-to-jpg/',
  title: 'PDF to JPG',
  description: 'Convert PDF pages to JPG or PNG images.',
  indexable: true,
  sitemap: true,
  priority: '0.8',
};

describe('Developer Bug & Security Fix regressions', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('#1: vite.config.ts does not enable allowedHosts: true', () => {
    const content = fs.readFileSync(path.resolve('vite.config.ts'), 'utf8');
    expect(content).not.toMatch(/allowedHosts\s*:\s*true/);
  });

  it('#2: public/_headers enforces baseline CSP and includes Report-Only policy with Fonts and Cloudflare Insights', () => {
    const headers = fs.readFileSync(path.resolve('public/_headers'), 'utf8');
    const enforcedLine = headers
      .split(/\r?\n/)
      .find((line) => line.trim().startsWith('Content-Security-Policy:'));
    expect(enforcedLine).toBeDefined();
    expect(enforcedLine).toContain("object-src 'none'");
    expect(enforcedLine).toContain("base-uri 'self'");
    expect(enforcedLine).toContain("frame-ancestors 'none'");
    expect(enforcedLine).toContain("form-action 'self'");

    const reportOnlyLine = headers
      .split(/\r?\n/)
      .find((line) => line.trim().startsWith('Content-Security-Policy-Report-Only:'));
    expect(reportOnlyLine).toBeDefined();
    expect(reportOnlyLine).toContain("object-src 'none'");
    expect(reportOnlyLine).toContain("frame-ancestors 'none'");
    expect(reportOnlyLine).toMatch(/style-src[^;]*https:\/\/fonts\.googleapis\.com/);
    expect(reportOnlyLine).toMatch(/script-src[^;]*https:\/\/static\.cloudflareinsights\.com/);
    expect(reportOnlyLine).toMatch(/connect-src[^;]*https:\/\/cloudflareinsights\.com/);
  });

  it('#3: sitemap omits <lastmod> when git history is unavailable and uses real git date when available', () => {
    const xmlWithoutLastmod = buildSitemapXml([SAMPLE_ROUTE], null);
    expect(xmlWithoutLastmod).not.toContain('<lastmod>');

    const xmlWithDate = buildSitemapXml([SAMPLE_ROUTE], '2026-10-15');
    expect(xmlWithDate).toContain('<lastmod>2026-10-15</lastmod>');

    const tempRepo = fs.mkdtempSync(path.join(os.tmpdir(), 'ahadex-sitemap-git-'));
    try {
      const sampleFile = path.join(tempRepo, 'page.ts');
      fs.writeFileSync(sampleFile, 'export const ok = true;\n');

      // Non-git directory returns null (never build date)
      expect(resolveGitLastmodDate([sampleFile], tempRepo)).toBeNull();

      // Temp git repo returns real commit date
      execFileSync('git', ['init'], { cwd: tempRepo, stdio: 'ignore' });
      execFileSync('git', ['config', 'user.email', 'test@example.com'], {
        cwd: tempRepo,
        stdio: 'ignore',
      });
      execFileSync('git', ['config', 'user.name', 'Test User'], { cwd: tempRepo, stdio: 'ignore' });
      execFileSync('git', ['add', 'page.ts'], { cwd: tempRepo, stdio: 'ignore' });
      execFileSync('git', ['commit', '-m', 'init'], {
        cwd: tempRepo,
        stdio: 'ignore',
        env: {
          ...process.env,
          GIT_AUTHOR_DATE: '2025-07-14T12:00:00Z',
          GIT_COMMITTER_DATE: '2025-07-14T12:00:00Z',
        },
      });
      expect(resolveGitLastmodDate([sampleFile], tempRepo)).toBe('2025-07-14');
    } finally {
      fs.rmSync(tempRepo, { recursive: true, force: true });
    }
  });

  it('#5: remove-background EN/BN/AR FAQ does not guarantee commercial ownership', () => {
    const enCommercial = REMOVE_BG_EN_FAQ[REMOVE_BG_EN_FAQ.length - 1].answer;
    const bnCommercial = REMOVE_BACKGROUND_TRANSLATIONS.bn.content.faq.at(-1)?.answer ?? '';
    const arCommercial = REMOVE_BACKGROUND_TRANSLATIONS.ar.content.faq.at(-1)?.answer ?? '';

    expect(enCommercial).not.toMatch(/belong entirely to you/i);
    expect(enCommercial).toMatch(/source image/i);
    expect(bnCommercial).not.toMatch(/সম্পূর্ণ আপনার/);
    expect(bnCommercial).toMatch(/মূল ছবির/);
    expect(arCommercial).not.toMatch(/ملكك بالكامل/);
    expect(arCommercial).toMatch(/صورتك الأصلية/);
  });

  it('#8: pdf-to-jpg enforces MAX_PDF_TO_JPG_PAGES safety limit', () => {
    expect(() => validatePdfToJpgPageCount(0)).toThrow(/zero readable pages/i);
    expect(() => validatePdfToJpgPageCount(MAX_PDF_TO_JPG_PAGES)).not.toThrow();
    expect(() => validatePdfToJpgPageCount(MAX_PDF_TO_JPG_PAGES + 1)).toThrow(/exceeds/i);
  });

  it('#9: pdf-compressor enforces MAX_PDF_PAGES safety limit', () => {
    expect(validatePdfPageCount(0, 'empty.pdf').valid).toBe(false);
    expect(validatePdfPageCount(MAX_PDF_PAGES, 'ok.pdf').valid).toBe(true);
    expect(validatePdfPageCount(MAX_PDF_PAGES + 1, 'huge.pdf').valid).toBe(false);
  });

  it('#10: image-compressor closes decoded ImageBitmap even when canvas is unavailable', async () => {
    const closeSpy = vi.fn();
    vi.stubGlobal('OffscreenCanvas', undefined);
    vi.stubGlobal('document', undefined);
    vi.stubGlobal(
      'createImageBitmap',
      vi.fn(async () => ({ width: 100, height: 100, close: closeSpy })),
    );

    await expect(
      compressImage({
        bytes: new ArrayBuffer(16),
        inputMime: 'image/png',
        fileName: 'x.png',
        options: { format: 'webp', quality: 0.8, resizeToMaxDimension: null },
      }),
    ).rejects.toThrow(/canvas/i);
    expect(closeSpy).toHaveBeenCalledTimes(1);
  });

  it('#12: pdf-to-jpg EN/BN/AR visual guide contains no inaccurate WebP claims', () => {
    for (const locale of ['en', 'bn', 'ar'] as const) {
      const serialized = JSON.stringify(VISUAL_GUIDE_TRANSLATIONS[locale]);
      expect(serialized).not.toMatch(/webp/i);
    }
  });

  it('#13: CV Maker root and CvLivePreview declare data-clarity-mask="true"', () => {
    const toolSrc = fs.readFileSync(path.resolve('src/tools/cv-maker/Tool.tsx'), 'utf8');
    const previewSrc = fs.readFileSync(
      path.resolve('src/tools/cv-maker/components/CvLivePreview.tsx'),
      'utf8',
    );
    expect(toolSrc).toContain('data-clarity-mask="true"');
    expect(previewSrc).toContain('data-clarity-mask="true"');
  });

  it('#14 & #15: Clarity Consent API V2 separates signals and obeys external TCF CMP precedence', () => {
    expect(buildClarityConsentV2Payload({ analytics: false, ads: false })).toEqual({
      ad_Storage: 'denied',
      analytics_Storage: 'denied',
    });
    expect(buildClarityConsentV2Payload({ analytics: true, ads: false })).toEqual({
      ad_Storage: 'denied',
      analytics_Storage: 'granted',
    });

    const claritySpy = vi.fn();
    vi.stubGlobal('window', { clarity: claritySpy });
    updateClarityConsentV2({ analytics: true, ads: false });
    expect(claritySpy).toHaveBeenLastCalledWith('consentv2', {
      ad_Storage: 'denied',
      analytics_Storage: 'granted',
    });
    revokeClarityConsent();
    expect(claritySpy).toHaveBeenLastCalledWith('consentv2', {
      ad_Storage: 'denied',
      analytics_Storage: 'denied',
    });

    const gdprDenied: ExternalTcfCmpStatus = {
      verified: true,
      state: 'ready',
      adsConsentGranted: false,
      adsConsentDenied: true,
      cmpId: 300,
      gdprApplies: true,
      hasTcString: false,
      tcString: null,
    };
    // Stale localStorage analytics=true & ads=true MUST NOT override GDPR rejection.
    expect(resolveEffectiveClarityConsent({ analytics: true, ads: true }, gdprDenied)).toEqual({
      analytics: false,
      ads: false,
    });

    const gdprGranted: ExternalTcfCmpStatus = {
      ...gdprDenied,
      adsConsentGranted: true,
      adsConsentDenied: false,
      hasTcString: true,
      tcString: 'CPXxRfAPXxRfAAfKABENB-CgAAAAAAAAAAYgAAAAAAAA',
    };
    expect(resolveEffectiveClarityConsent({ analytics: false, ads: false }, gdprGranted)).toEqual({
      analytics: false,
      ads: true,
    });
    expect(resolveEffectiveClarityConsent({ analytics: true, ads: false }, gdprGranted)).toEqual({
      analytics: true,
      ads: true,
    });

    const missingCmp: ExternalTcfCmpStatus = {
      verified: false,
      state: 'missing',
      adsConsentGranted: false,
      adsConsentDenied: false,
      cmpId: null,
      gdprApplies: null,
      hasTcString: false,
      tcString: null,
    };
    // Unverified CMP must fail closed for ad_Storage and pause analytics while actively loading.
    expect(
      resolveEffectiveClarityConsent({ analytics: true, ads: true }, missingCmp, true),
    ).toEqual({
      analytics: false,
      ads: false,
    });
    expect(
      resolveEffectiveClarityConsent({ analytics: true, ads: true }, missingCmp, false),
    ).toEqual({
      analytics: true,
      ads: false,
    });
  });

  it('#16: performance budget auditor catches oversized binaries and eager homepage preloads', () => {
    const tempDist = fs.mkdtempSync(path.join(os.tmpdir(), 'ahadex-perf-test-'));
    try {
      fs.mkdirSync(path.join(tempDist, 'assets'), { recursive: true });
      fs.mkdirSync(path.join(tempDist, 'models'), { recursive: true });
      fs.writeFileSync(
        path.join(tempDist, 'index.html'),
        '<html><head><link rel="preload" href="/models/u2netp.onnx"></head></html>',
      );
      fs.writeFileSync(path.join(tempDist, 'assets', 'app.js'), 'console.log(1);');
      // 11 MB dummy ONNX exceeds 10 MB critical ceiling
      fs.writeFileSync(path.join(tempDist, 'models', 'huge.onnx'), Buffer.alloc(11 * 1024 * 1024));

      const report = inspectDistPerformanceBudgets(tempDist);
      const codes = report.issues.map((i) => i.code);
      expect(codes).toContain('PERF_EAGER_BINARY_PRELOAD');
      expect(codes).toContain('PERF_ONNX_OVER_CRITICAL_BUDGET');
    } finally {
      fs.rmSync(tempDist, { recursive: true, force: true });
    }
  });

  it('#17: CI, Dependabot, dependency-review, and audit:deps script are present', () => {
    const pkg = JSON.parse(fs.readFileSync(path.resolve('package.json'), 'utf8')) as {
      scripts: Record<string, string>;
    };
    expect(pkg.scripts['audit:deps']).toBe('npm audit --audit-level=high');
    expect(fs.readFileSync(path.resolve('.github/workflows/ci.yml'), 'utf8')).toContain(
      'npm run audit:deps',
    );
    expect(fs.existsSync(path.resolve('.github/dependabot.yml'))).toBe(true);
    expect(fs.existsSync(path.resolve('.github/workflows/dependency-review.yml'))).toBe(true);
  });
});
