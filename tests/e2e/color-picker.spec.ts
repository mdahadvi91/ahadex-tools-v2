import zlib from 'node:zlib';
import { expect, test } from '@playwright/test';

function crc32(bytes: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc & 1) !== 0 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const t = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

function makeSampleMultiColorPng(): Buffer {
  const w = 40;
  const h = 40;
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const stride = 1 + w * 4;
  const raw = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    const row = y * stride;
    raw[row] = 0;
    for (let x = 0; x < w; x++) {
      const px = row + 1 + x * 4;
      raw[px] = x < 20 ? 29 : 220;
      raw[px + 1] = y < 20 ? 78 : 180;
      raw[px + 2] = x < 20 ? 216 : 60;
      raw[px + 3] = 255;
    }
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw)),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

test.describe('Color Picker (3-step wizard + WCAG 2.2 + visual guide)', () => {
  test('syncs HEX input, shows harmonies & WCAG contrast on Step 2, and reveals downloads ONLY on Step 3', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/color-picker/', { waitUntil: 'load' });
    await expect(
      page.getByRole('heading', { level: 1, name: 'Hex Color Picker & Contrast Checker' }),
    ).toBeVisible();
    await expect(page.locator('#how-to-use-visual-guide')).toBeVisible();

    const workspace = page.locator('main section[aria-label]').first();

    // NO download buttons on Step 1.
    await expect(workspace.getByRole('button', { name: 'Download PNG Card' })).toHaveCount(0);

    // HEX input updates RGB live.
    const hexInput = workspace.locator('#cp-hex-input');
    await hexInput.fill('#059669');
    await expect(workspace.getByText('rgb(5, 150, 105)', { exact: true })).toBeVisible();

    // Verify Desktop Preview LEFT / Editor RIGHT on Step 1.
    await page.setViewportSize({ width: 1280, height: 800 });
    const dPreview1 = await workspace.getByTestId('cp-preview-pane').boundingBox();
    const dEditor1 = await workspace.getByTestId('cp-editor-pane').boundingBox();
    expect(dPreview1 && dEditor1 && dPreview1.x < dEditor1.x).toBe(true);

    // Verify Mobile Preview TOP / Editor BOTTOM on Step 1.
    await page.setViewportSize({ width: 390, height: 844 });
    const mPreview1 = await workspace.getByTestId('cp-preview-pane').boundingBox();
    const mEditor1 = await workspace.getByTestId('cp-editor-pane').boundingBox();
    expect(mPreview1 && mEditor1 && mPreview1.y < mEditor1.y).toBe(true);
    await page.setViewportSize({ width: 1280, height: 800 });

    // Upload a real valid multi-color PNG to verify zoom-in, pixel loupe & dominant palette extraction locally.
    await workspace.locator('input[type="file"]').setInputFiles({
      name: 'swatch.png',
      mimeType: 'image/png',
      buffer: makeSampleMultiColorPng(),
    });
    await expect(workspace.getByText('6 Dominant Colors', { exact: true })).toBeVisible();
    await expect(workspace.getByTestId('cp-zoom-value')).toHaveText('1×');
    await workspace.getByTestId('cp-zoom-in').click();
    await workspace.getByTestId('cp-zoom-in').click();
    await expect(workspace.getByTestId('cp-zoom-value')).toHaveText('2×');
    await expect(workspace.getByTestId('cp-pixel-loupe')).toBeVisible();
    await workspace.getByTestId('cp-zoom-reset').click();
    await expect(workspace.getByTestId('cp-zoom-value')).toHaveText('1×');

    // Advance to Step 2 — WCAG Preview LEFT/TOP + Harmonies RIGHT/BOTTOM (NO downloads).
    await workspace.getByRole('button', { name: 'Next: Harmonies & Contrast →' }).click();
    await expect(workspace.getByText('Complementary', { exact: true })).toBeVisible();
    await expect(workspace.getByText('WCAG 2.2 Contrast Checker', { exact: true })).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download PNG Card' })).toHaveCount(0);
    const dPreview2 = await workspace.getByTestId('cp-wcag-preview-pane').boundingBox();
    const dEditor2 = await workspace.getByTestId('cp-harmonies-editor-pane').boundingBox();
    expect(dPreview2 && dEditor2 && dPreview2.x < dEditor2.x).toBe(true);

    // Advance to Step 3 — Export & Download ONLY appear here.
    await workspace.getByRole('button', { name: 'Next: Export & Download →' }).click();
    await expect(workspace.getByRole('button', { name: 'Download PNG Card' })).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download SVG Card' })).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download .css' })).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download .json' })).toBeVisible();

    // Switch to Tailwind v4 @theme tab and confirm token output.
    await workspace.getByRole('tab', { name: 'Tailwind v4 @theme' }).click();
    await expect(workspace.locator('pre')).toContainText('@theme {');

    expect(errors).toEqual([]);
  });

  test('renders localized EN, BN, and AR RTL pages with canonicals and HowTo/FAQPage/WebApplication schema', async ({
    page,
  }) => {
    for (const check of [
      {
        path: '/color-picker/',
        lang: 'en',
        dir: 'ltr',
        canonical: 'https://ahadex.online/color-picker/',
      },
      {
        path: '/bn/color-picker/',
        lang: 'bn',
        dir: 'ltr',
        canonical: 'https://ahadex.online/bn/color-picker/',
      },
      {
        path: '/ar/color-picker/',
        lang: 'ar',
        dir: 'rtl',
        canonical: 'https://ahadex.online/ar/color-picker/',
      },
    ]) {
      await page.goto(check.path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('html')).toHaveAttribute('lang', check.lang);
      await expect(page.locator('html')).toHaveAttribute('dir', check.dir);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', check.canonical);
      const schemaText = await page
        .locator('script[type="application/ld+json"]')
        .first()
        .textContent();
      expect(schemaText).toContain('"WebApplication"');
      expect(schemaText).toContain('"HowTo"');
      expect(schemaText).toContain('"FAQPage"');
    }
  });
});
