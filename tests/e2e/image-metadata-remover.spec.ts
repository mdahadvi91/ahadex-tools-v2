import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { inspectImageMetadata } from '../../src/tools/image-metadata-remover/engine';
import {
  buildTestPng,
  buildTestWebp,
  injectMetadataIntoRealJpeg,
} from '../../src/tools/image-metadata-remover/tests/fixtures';

test.describe('Image Metadata & EXIF Remover E2E', () => {
  test('inspects real Chromium-encoded JPEG/PNG/WebP metadata, tests auto-bake Orientation=6 & ICC toggle, verifies ZIP extraction via unzip/python3, and confirms zero outbound uploads', async ({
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

    await page.goto('/image-metadata-remover/', { waitUntil: 'load' });
    await expect(
      page.getByRole('heading', { level: 1, name: /Image Metadata & EXIF Remover/i }),
    ).toBeVisible();

    // Generate REAL Chromium Canvas-encoded 80x40 JPEG so pixel decoding & Orientation=6 baking test genuine pixels
    const canvasJpegBase64 = await page.evaluate(async () => {
      const canvas = document.createElement('canvas');
      canvas.width = 80;
      canvas.height = 40;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, 0, 40, 40);
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(40, 0, 40, 40);
      const blob = await new Promise<Blob>((r) => canvas.toBlob((b) => r(b!), 'image/jpeg', 0.92));
      const arr = new Uint8Array(await blob.arrayBuffer());
      let bin = '';
      for (const b of arr) bin += String.fromCharCode(b);
      return btoa(bin);
    });
    const rawCanvasJpeg = new Uint8Array(Buffer.from(canvasJpegBase64, 'base64'));
    const realRotatedJpg = injectMetadataIntoRealJpeg(rawCanvasJpeg, {
      orientation: 6,
      withGps: true,
      withXmp: true,
      withIcc: true,
    });
    const realPng = buildTestPng({ withExif: true, withIcc: true });
    const realWebp = buildTestWebp({ withAlpha: true });

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles([
      { name: 'real-rotated.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(realRotatedJpg) },
      { name: 'real-alpha.png', mimeType: 'image/png', buffer: Buffer.from(realPng) },
      { name: 'real-alpha.webp', mimeType: 'image/webp', buffer: Buffer.from(realWebp) },
    ]);

    await expect(page.getByText('Queued Images (3)')).toBeVisible();
    await expect(page.getByText('GPS Coordinates Found').first()).toBeVisible();
    await expect(page.getByText('AHADEX Cam')).toBeVisible();

    // Verify Preserve ICC option keeps ICC profile on strip when enabled
    await page.getByLabel('Preserve ICC color profile').check();
    await page.getByRole('button', { name: /Remove Metadata \(3 Images\)/i }).click();
    await expect(page.getByText('Verified Cleaned Files')).toBeVisible();
    await expect(page.getByText('ICC Color Only').first()).toBeVisible();

    // Uncheck Preserve ICC & keep Auto-fix rotated orientation ON -> clean again, download baked portrait JPG (should flip 80x40 -> 40x80) and ZIP
    await page.getByLabel('Preserve ICC color profile').uncheck();
    await page.getByRole('button', { name: /Remove Metadata \(3 Images\)/i }).click();

    await expect(page.getByText('Orientation baked upright')).toBeVisible();
    await expect(page.getByText('No EXIF / GPS Detected').first()).toBeVisible();

    // Download cleaned real-rotated.jpg and verify upright dimensions 40x80 + 0 EXIF/GPS/XMP/ICC tags
    const [jpgDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download Clean' }).first().click(),
    ]);
    const jpgPath = path.join(testInfo.outputDir, 'real-rotated-clean.jpg');
    await jpgDownload.saveAs(jpgPath);
    const cleanedJpgBytes = new Uint8Array(fs.readFileSync(jpgPath));
    const cleanedJpgReport = inspectImageMetadata(cleanedJpgBytes, 'real-rotated-clean.jpg');
    expect(cleanedJpgReport.width).toBe(40);
    expect(cleanedJpgReport.height).toBe(80);
    expect(cleanedJpgReport.tags.length).toBe(0);

    // Download ZIP and extract all 3 files using Python zipfile testzip() to verify real ZIP integrity + CRC-32!
    const [zipDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Download ZIP \(3\)/i }).click(),
    ]);
    const zipPath = path.join(testInfo.outputDir, 'cleaned.zip');
    await zipDownload.saveAs(zipPath);

    const extractOut = execSync(
      `python3 -c "import zipfile, json; z=zipfile.ZipFile('${zipPath.replace(/'/g, "\\'")}'); bad=z.testzip(); print(json.dumps({'bad': bad, 'names': z.namelist(), 'sizes': {n: len(z.read(n)) for n in z.namelist()}}))"`,
      { encoding: 'utf8' },
    );
    const zipParsed = JSON.parse(extractOut) as {
      bad: string | null;
      names: string[];
      sizes: Record<string, number>;
    };
    expect(zipParsed.bad).toBeNull();
    expect(zipParsed.names).toEqual([
      'real-rotated-clean.jpg',
      'real-alpha-clean.png',
      'real-alpha-clean.webp',
    ]);
    expect(zipParsed.sizes['real-rotated-clean.jpg']).toBe(cleanedJpgBytes.length);

    // Confirm zero external requests during upload/inspect/clean/download
    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('renders EN, BN, and AR routes with authentic copy, canonical, hreflang, and zero mobile horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    await page.goto('/image-metadata-remover/', { waitUntil: 'load' });
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/image-metadata-remover/',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="bn"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/bn/image-metadata-remover/',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/ar/image-metadata-remover/',
    );

    await page.goto('/bn/image-metadata-remover/', { waitUntil: 'load' });
    await expect(page.locator('h1')).toContainText('EXIF রিমুভার');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/bn/image-metadata-remover/',
    );
    const bnOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(bnOverflow).toBe(false);

    await page.goto('/ar/image-metadata-remover/', { waitUntil: 'load' });
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1')).toContainText('إزالة بيانات الصور و EXIF');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/ar/image-metadata-remover/',
    );
    const arOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(arOverflow).toBe(false);
  });
});
