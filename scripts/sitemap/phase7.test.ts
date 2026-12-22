import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { createBrandedOgPng } from '../images/generate-assets';
import { readPngDimensions, runAssetValidation } from '../images/validate-assets';
import { buildSitemapXml } from './generate-sitemap';
import { runRobotsAndLlmsValidation } from './validate-robots';
import { extractSitemapLocs, runSitemapValidation } from './validate-sitemap';
import { discoverPublishedRoutes } from '../utils/route-discovery';

describe('Phase 7 sitemap, robots, llms, and asset validators', () => {
  it('validates generated public/sitemap.xml, robots.txt, llms.txt, and asset integrity', async () => {
    const sitemapReport = await runSitemapValidation();
    expect(sitemapReport.status).toBe('PASS');

    const robotsReport = await runRobotsAndLlmsValidation();
    expect(robotsReport.status).toBe('PASS');

    const assetsReport = await runAssetValidation();
    expect(assetsReport.status).toBe('PASS');
  });

  it('generates valid 1200x630 RGB PNG buffers readable by PNG header parser', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ahadex-og-'));
    try {
      const target = path.join(tmpDir, 'test-og.png');
      fs.writeFileSync(target, createBrandedOgPng('pdf-compressor', 1200, 630));
      const dims = readPngDimensions(target);
      expect(dims).toEqual({ width: 1200, height: 630 });
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('generates multilingual xhtml:link hreflang alternates across EN, BN, and AR routes including all legal pages', async () => {
    const routes = await discoverPublishedRoutes();
    const xml = buildSitemapXml(routes, '2026-12-05');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(xml).toContain('<loc>https://ahadex.online/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/bn/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/ar/cv-maker/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/disclaimer/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/cookie-policy/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/guides/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/bn/guides/compress-image-under-100kb/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/qr-code-generator/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/color-picker/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/guides/create-photo-badge-qr-code/</loc>');
    expect(xml).toContain('<loc>https://ahadex.online/guides/pick-hex-colors-wcag-contrast/</loc>');
    expect(extractSitemapLocs(xml).length).toBe(99);
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="ar" href="https://ahadex.online/ar/cv-maker/" />',
    );
    expect(xml).toContain(
      '<xhtml:link rel="alternate" hreflang="x-default" href="https://ahadex.online/cv-maker/" />',
    );
  });

  it('extracts <loc> entries cleanly from XML', () => {
    const xml = `<urlset><url><loc>https://ahadex.online/</loc></url><url><loc>https://ahadex.online/merge-pdf/</loc></url></urlset>`;
    expect(extractSitemapLocs(xml)).toEqual([
      'https://ahadex.online/',
      'https://ahadex.online/merge-pdf/',
    ]);
  });

  it('rejects stale hardcoded tool counts in llms-full.txt', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ahadex-llms-'));
    try {
      const routes = await discoverPublishedRoutes();
      const liveToolUrls = routes
        .filter((r) => r.kind === 'tool' && r.indexable)
        .map((r) => r.canonicalUrl);
      const robotsPath = path.join(tmpDir, 'robots.txt');
      const llmsPath = path.join(tmpDir, 'llms.txt');
      const llmsFullPath = path.join(tmpDir, 'llms-full.txt');

      fs.writeFileSync(
        robotsPath,
        'User-agent: *\nAllow: /\nSitemap: https://ahadex.online/sitemap.xml\n',
      );
      fs.writeFileSync(llmsPath, liveToolUrls.join('\n'));
      fs.writeFileSync(
        llmsFullPath,
        `> Fast, Privacy-First Browser Utilities. All 8 utilities run strictly on-device.\n${liveToolUrls.join('\n')}`,
      );

      const report = await runRobotsAndLlmsValidation({ robotsPath, llmsPath });
      expect(report.status).toBe('FAIL');
      expect(report.issues.some((issue) => issue.code === 'LLMS_FULL_STALE_TOOL_COUNT')).toBe(true);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
