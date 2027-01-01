import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { inspectImageMetadata } from '../../src/tools/image-metadata-remover/engine';
import { injectMetadataIntoRealJpeg } from '../../src/tools/image-metadata-remover/tests/fixtures';

test.describe('Privacy Photo Blur & Redact E2E', () => {
  test('analyzes photo locally, isolates clicked object in Smart AI Click without stacking duplicates, supports Manual Draw loupe & zoom, verifies pixel redaction + zero EXIF + zero outbound uploads', async ({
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

    await page.goto('/blur-photo/', { waitUntil: 'load' });
    await expect(
      page.getByRole('heading', { level: 1, name: /Privacy Photo Blur & Redact/i }),
    ).toBeVisible();

    const rejectBtn = page.getByRole('button', { name: 'Reject All' });
    if (await rejectBtn.isVisible().catch(() => false)) {
      await rejectBtn.click();
    }

    // Generate REAL 320x200 JPEG in Chromium: blue background (#1d4ed8), red corner band, and contrasting orange plate badge at (120..200, 75..125) + GPS EXIF
    const canvasJpegBase64 = await page.evaluate(async () => {
      const c = document.createElement('canvas');
      c.width = 320;
      c.height = 200;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(0, 0, 240, 200);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(240, 0, 80, 200);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(116, 71, 88, 58);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(120, 75, 80, 50);
      const blob = await new Promise<Blob>((r) => c.toBlob((b) => r(b!), 'image/jpeg', 0.95));
      const arr = new Uint8Array(await blob.arrayBuffer());
      let bin = '';
      for (const b of arr) bin += String.fromCharCode(b);
      return btoa(bin);
    });
    const rawJpg = new Uint8Array(Buffer.from(canvasJpegBase64, 'base64'));
    const photoWithGps = injectMetadataIntoRealJpeg(rawJpg, { withGps: true, orientation: 1 });

    await page.locator('input[type="file"]').setInputFiles({
      name: 'sensitive-doc.jpg',
      mimeType: 'image/jpeg',
      buffer: Buffer.from(photoWithGps),
    });

    await expect(page.getByTestId('blur-fullscreen-studio')).toBeVisible();
    const canvas = page.getByTestId('blur-photo-canvas');
    await expect(canvas).toBeVisible();

    // Wait for local BlazeFace WASM analysis to finish
    await expect(page.getByText(/Analyzing photo locally/i)).toBeHidden({ timeout: 20000 });

    const historyBadge = page.getByTestId('floating-history-badge');
    await expect(historyBadge).toContainText('History 1');

    // 1. Default Smart AI Click mode: tap the orange badge center (x=0.50, y=0.50) -> isolates ONLY that plate bitmap
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.click(box!.x + box!.width * 0.5, box!.y + box!.height * 0.5);
    await expect(historyBadge).toContainText('History 2');

    // Clicking the already-masked badge again selects it rather than stacking a duplicate blur
    await page.mouse.click(box!.x + box!.width * 0.5, box!.y + box!.height * 0.5);
    await expect(historyBadge).toContainText('History 2');

    // Convert active layer effect to Solid Redact
    const solidBtn = page.getByRole('button', { name: 'Solid Redact', exact: true });
    await solidBtn.click();
    await expect(solidBtn).toHaveAttribute('aria-pressed', 'true');
    const historyAfterSolid = await historyBadge.textContent();

    // 2. Switch to Box tool: verify accidental micro-click does NOT create junk masks
    await page.getByTestId('studio-tool-box').click();
    const manualBox = await canvas.boundingBox();
    expect(manualBox).not.toBeNull();

    await page.mouse.click(
      manualBox!.x + manualBox!.width * 0.1,
      manualBox!.y + manualBox!.height * 0.1,
    );
    await expect(historyBadge).toHaveText(historyAfterSolid ?? '');

    // Drag a real manual box + check loupe activates while dragging
    await page.mouse.move(
      manualBox!.x + manualBox!.width * 0.08,
      manualBox!.y + manualBox!.height * 0.12,
    );
    await page.mouse.down();
    await page.mouse.move(
      manualBox!.x + manualBox!.width * 0.28,
      manualBox!.y + manualBox!.height * 0.35,
      { steps: 6 },
    );
    await expect(page.getByTestId('blur-loupe-overlay')).toHaveAttribute(
      'data-loupe-active',
      'true',
    );
    await page.mouse.up();
    await expect(page.getByTestId('blur-loupe-overlay')).toHaveAttribute(
      'data-loupe-active',
      'false',
    );
    await expect(historyBadge).not.toHaveText(historyAfterSolid ?? '');

    // Test 150% Zoom step and Undo Last back to Smart Object mask
    await page.getByRole('button', { name: 'Zoom in' }).click();
    await page.getByRole('button', { name: 'Zoom in' }).click();
    await expect(page.getByRole('button', { name: '150%', exact: true })).toBeVisible();

    await page.getByTestId('studio-undo-btn').click();
    await expect(historyBadge).toHaveText(historyAfterSolid ?? '');

    // 3. Export lossless PNG -> verify Solid Redact inside clicked orange badge, crisp untouched background, zero EXIF
    await page.getByLabel('Export Format').selectOption('image/png');
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('blur-export-btn').click(),
    ]);

    if (
      await page
        .getByTestId('blur-fullscreen-close')
        .isVisible()
        .catch(() => false)
    ) {
      await page.getByTestId('blur-fullscreen-close').click();
    }
    await expect(page.getByTestId('blur-export-result')).toBeVisible();
    await expect(page.getByRole('link', { name: /Verify or Strip EXIF Metadata/i })).toBeVisible();

    const outPath = path.join(testInfo.outputDir, 'sensitive-doc-redacted.png');
    await download.saveAs(outPath);
    const outBytes = new Uint8Array(fs.readFileSync(outPath));

    const metaReport = inspectImageMetadata(outBytes, 'sensitive-doc-redacted.png');
    expect(metaReport.width).toBe(320);
    expect(metaReport.height).toBe(200);
    expect(metaReport.hasGps).toBe(false);
    expect(metaReport.hasExif).toBe(false);

    // Sample downloaded PNG: badge center (160, 100) must be #0f172a; outside corner (30, 30) still untouched blue; right (280, 100) still red
    const sampledPixels = await page.evaluate(async (b64) => {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], { type: 'image/png' });
      const bmp = await createImageBitmap(blob);
      const c = document.createElement('canvas');
      c.width = bmp.width;
      c.height = bmp.height;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(bmp, 0, 0);
      const badgeCenter = Array.from(ctx.getImageData(160, 100, 1, 1).data);
      const untouchedBlue = Array.from(ctx.getImageData(30, 30, 1, 1).data);
      const untouchedRightRed = Array.from(ctx.getImageData(280, 100, 1, 1).data);
      bmp.close();
      return { badgeCenter, untouchedBlue, untouchedRightRed };
    }, Buffer.from(outBytes).toString('base64'));

    expect(sampledPixels.badgeCenter).toEqual([15, 23, 42, 255]);
    expect(sampledPixels.untouchedBlue[2]).toBeGreaterThan(170);
    expect(sampledPixels.untouchedRightRed[0]).toBeGreaterThan(180);

    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('renders EN, BN, and AR routes with authentic copy, canonical, hreflang, and zero mobile horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    await page.goto('/blur-photo/', { waitUntil: 'load' });
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/blur-photo/',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="bn"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/bn/blur-photo/',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/ar/blur-photo/',
    );

    await page.goto('/bn/blur-photo/', { waitUntil: 'load' });
    await expect(page.locator('h1')).toContainText('ছবি ব্লার');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/bn/blur-photo/',
    );
    const bnOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(bnOverflow).toBe(false);

    await page.goto('/ar/blur-photo/', { waitUntil: 'load' });
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1')).toContainText('أداة تمويه وتغبيش الصور وطمس الوجوه مجاناً');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/ar/blur-photo/',
    );
    const arOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(arOverflow).toBe(false);
  });
});
