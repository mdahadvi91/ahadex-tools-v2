import { expect, test } from '@playwright/test';

const TINY_PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mP8z8BQz0AEYBxVSF+FAP5FDvcfRYWgAAAAAElFTkSuQmCC';

test.describe('QR Code Generator (4-step wizard + visual guide)', () => {
  test('walks all 4 steps cleanly: Photo-only Step 1, dynamic payloads on Step 2, Style on Step 3, Downloads ONLY on Step 4', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/qr-code-generator/', { waitUntil: 'load' });
    await expect(page.getByRole('heading', { level: 1, name: 'QR Code Generator' })).toBeVisible();
    await expect(page.locator('#how-to-use-visual-guide')).toBeVisible();

    const workspace = page.locator('main section[aria-label]').first();

    // Step 1 shows ONLY photo select & Skip/Next — NO payload inputs, NO download buttons.
    await expect(workspace.locator('#qr-url-input')).toHaveCount(0);
    await expect(workspace.getByRole('button', { name: 'Download PNG' })).toHaveCount(0);
    await expect(workspace.getByRole('button', { name: 'Skip Photo & Continue →' })).toBeVisible();

    // Advance to Step 2 (Payload + live preview, NO download buttons).
    await workspace.getByRole('button', { name: 'Skip Photo & Continue →' }).click();
    await expect(workspace.getByText('Standalone QR Mode', { exact: true })).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download PNG' })).toHaveCount(0);

    await workspace.getByRole('button', { name: 'Phone Number' }).click();
    const phoneInput = workspace.locator('#qr-phone-input');
    await expect(phoneInput).toBeVisible();
    await expect(workspace.locator('#qr-url-input')).toHaveCount(0);
    await phoneInput.fill('+971507975837');
    await expect(workspace.locator('img[alt*="Standalone QR Mode — Phone Number"]')).toBeVisible();

    await workspace.getByText('Encoded payload preview', { exact: true }).click();
    await expect(workspace.locator('pre')).toContainText('tel:+971507975837');

    // Advance to Step 3 (Style, NO download buttons).
    await workspace.getByRole('button', { name: 'Next: Style & Position →' }).click();
    await expect(workspace.locator('#qr-ec-level')).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download PNG' })).toHaveCount(0);

    // Advance to Step 4 (Downloads ONLY appear here).
    await workspace.getByRole('button', { name: 'Next: Review & Download →' }).click();
    await expect(workspace.getByRole('button', { name: 'Download PNG' })).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download JPG' })).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download WebP' })).toBeVisible();
    await expect(workspace.getByRole('button', { name: 'Download SVG' })).toBeVisible();

    // Verify Desktop Preview LEFT / Editor RIGHT layout on Step 2.
    await workspace.locator('nav ol li').nth(1).locator('button').click();
    await page.setViewportSize({ width: 1280, height: 800 });
    const dPreview = await workspace.getByTestId('qr-preview-pane').boundingBox();
    const dEditor = await workspace.getByTestId('qr-editor-pane').boundingBox();
    expect(dPreview && dEditor && dPreview.x < dEditor.x).toBe(true);

    // Verify Mobile Preview TOP / Editor BOTTOM layout on Step 2.
    await page.setViewportSize({ width: 390, height: 844 });
    const mPreview = await workspace.getByTestId('qr-preview-pane').boundingBox();
    const mEditor = await workspace.getByTestId('qr-editor-pane').boundingBox();
    expect(mPreview && mEditor && mPreview.y < mEditor.y).toBe(true);

    expect(errors).toEqual([]);
  });

  test('uploads photo on Step 1, configures 9-side badge on Step 3, and exposes downloads on Step 4', async ({
    page,
  }) => {
    await page.goto('/qr-code-generator/', { waitUntil: 'load' });
    const workspace = page.locator('main section[aria-label]').first();

    await workspace.locator('input[type="file"]').setInputFiles({
      name: 'poster.png',
      mimeType: 'image/png',
      buffer: Buffer.from(TINY_PNG_BASE64, 'base64'),
    });

    await expect(workspace.getByText('poster.png', { exact: true })).toBeVisible();
    await workspace.getByRole('button', { name: 'Next: Choose Payload →' }).click();
    await expect(workspace.getByText('Photo Badge Mode', { exact: true })).toBeVisible();

    await workspace.getByRole('button', { name: 'Next: Style & Position →' }).click();
    const topLeftBtn = workspace.getByRole('button', { name: 'Top Left' });
    await topLeftBtn.click();
    await expect(topLeftBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(workspace.getByRole('button', { name: 'Download PNG' })).toHaveCount(0);

    await workspace.getByRole('button', { name: 'Next: Review & Download →' }).click();
    await expect(workspace.getByRole('button', { name: 'Download PNG' })).toBeVisible();
    await expect(workspace.getByText('Photo Badge Mode', { exact: true })).toBeVisible();
  });

  test('renders localized EN, BN, and AR RTL pages with canonicals and HowTo/FAQPage/WebApplication schema', async ({
    page,
  }) => {
    for (const check of [
      {
        path: '/qr-code-generator/',
        lang: 'en',
        dir: 'ltr',
        canonical: 'https://ahadex.online/qr-code-generator/',
      },
      {
        path: '/bn/qr-code-generator/',
        lang: 'bn',
        dir: 'ltr',
        canonical: 'https://ahadex.online/bn/qr-code-generator/',
      },
      {
        path: '/ar/qr-code-generator/',
        lang: 'ar',
        dir: 'rtl',
        canonical: 'https://ahadex.online/ar/qr-code-generator/',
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
