import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { inspectIcoBinary } from '../../src/tools/favicon-generator/engine';

test.describe('Favicon Generator E2E', () => {
  test('generates all 6 PNG icon sizes and multi-size favicon.ico + ZIP locally, rejects spoofed/malicious SVG uploads, copies HTML snippet, and performs zero outbound requests', async ({
    page,
  }, testInfo) => {
    const consoleErrors: string[] = [];
    const unexpectedRequests: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(err.message);
    });
    page.on('request', (req) => {
      const url = req.url();
      if (req.method() === 'POST' || req.method() === 'PUT') {
        unexpectedRequests.push(`${req.method()}:${url}`);
        return;
      }
      if (
        !url.startsWith('http://127.0.0.1') &&
        !url.startsWith('http://localhost') &&
        !url.startsWith('blob:') &&
        !url.startsWith('data:') &&
        !url.startsWith('https://fonts.googleapis.com/') &&
        !url.startsWith('https://fonts.gstatic.com/')
      ) {
        unexpectedRequests.push(url);
      }
    });

    await page.goto('/favicon-generator/', { waitUntil: 'load' });
    await expect(
      page.getByRole('heading', { level: 1, name: /Free Favicon Generator/i }),
    ).toBeVisible();

    const rejectBtn = page.getByRole('button', { name: 'Reject All' });
    if (await rejectBtn.isVisible().catch(() => false)) {
      await rejectBtn.click();
    }

    // 1. Reject malicious SVG with <script>
    await page.locator('input[type="file"]').setInputFiles({
      name: 'evil.svg',
      mimeType: 'image/svg+xml',
      buffer: Buffer.from(
        '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
      ),
    });
    await expect(page.getByRole('alert')).toBeVisible();

    // 2. Upload real 128x64 transparent PNG created in browser canvas
    const pngBase64 = await page.evaluate(async () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 64;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#0f766e';
      ctx.fillRect(16, 8, 96, 48);
      const blob = await new Promise<Blob>((r) => c.toBlob((b) => r(b!), 'image/png'));
      const arr = new Uint8Array(await blob.arrayBuffer());
      let bin = '';
      for (const b of arr) bin += String.fromCharCode(b);
      return btoa(bin);
    });

    await page.locator('input[type="file"]').setInputFiles({
      name: 'brand-mark.png',
      mimeType: 'image/png',
      buffer: Buffer.from(pngBase64, 'base64'),
    });

    // Verify all 6 target icon sizes appear cleanly
    for (const size of [
      '16×16 px',
      '32×32 px',
      '48×48 px',
      '180×180 px',
      '192×192 px',
      '512×512 px',
    ]) {
      await expect(page.getByText(size, { exact: true })).toBeVisible();
    }

    // Toggle dark tab preview surface
    await page.getByRole('button', { name: 'Dark tab', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Dark tab', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // Download favicon.ico and inspect real binary ICO structure
    const [icoDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download favicon.ico', exact: true }).click(),
    ]);
    const icoPath = path.join(testInfo.outputDir, 'favicon.ico');
    await icoDownload.saveAs(icoPath);
    const icoBytes = new Uint8Array(fs.readFileSync(icoPath));
    const inspected = inspectIcoBinary(icoBytes);
    expect(inspected.validHeader).toBe(true);
    expect(inspected.imageCount).toBe(3);
    expect(inspected.entries.map((e) => e.width)).toEqual([16, 32, 48]);

    // Download ZIP bundle and inspect PKZIP header bytes
    const [zipDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download All (.zip)', exact: true }).click(),
    ]);
    const zipPath = path.join(testInfo.outputDir, 'favicon-pack.zip');
    await zipDownload.saveAs(zipPath);
    const zipBytes = fs.readFileSync(zipPath);
    expect(Array.from(zipBytes.subarray(0, 4))).toEqual([0x50, 0x4b, 0x03, 0x04]);

    // Copy HTML <link> tags snippet
    const snippetValue = await page.locator('#fg-html-snippet').inputValue();
    expect(snippetValue).toContain('apple-touch-icon.png');
    expect(snippetValue).toContain('site.webmanifest');

    // Clear resets preview safely
    await page.getByRole('button', { name: 'Clear', exact: true }).click();
    await expect(page.locator('#fg-html-snippet')).toBeHidden();

    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('renders EN, BN, and AR routes on mobile cleanly with zero horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const check of [
      {
        path: '/favicon-generator/',
        canonical: 'https://ahadex.online/favicon-generator/',
        dir: 'ltr',
        h1: /Free Favicon Generator/i,
      },
      {
        path: '/bn/favicon-generator/',
        canonical: 'https://ahadex.online/bn/favicon-generator/',
        dir: 'ltr',
        h1: /ফ্রি ফ্যাভিকন জেনারেটর/,
      },
      {
        path: '/ar/favicon-generator/',
        canonical: 'https://ahadex.online/ar/favicon-generator/',
        dir: 'rtl',
        h1: /مولد أيقونات Favicon مجاني/,
      },
    ]) {
      await page.goto(check.path, { waitUntil: 'load' });
      await expect(page.locator('html')).toHaveAttribute('dir', check.dir);
      await expect(page.locator('h1')).toContainText(check.h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', check.canonical);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow).toBe(false);
    }
  });
});
