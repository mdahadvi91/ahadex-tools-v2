/**
 * Functional Playwright E2E tests for AHADEX Tools (Phase 9).
 *
 * Verifies real browser rendering, search filtering, mobile layout hygiene,
 * local browser file processing across all 5 live tools (Image Compressor,
 * Image Resizer, PDF Compressor, Merge PDF, Split PDF), valid output file
 * downloads, and zero external upload requests during processing.
 */

import fs from 'node:fs';
import zlib from 'node:zlib';
import { expect, test, type Download } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';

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

function makePngChunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function createSamplePngBuffer(width = 64, height = 64): Buffer {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = 1 + width * 4;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0;
    for (let x = 0; x < width; x++) {
      const px = rowStart + 1 + x * 4;
      raw[px] = (x * 4) % 256;
      raw[px + 1] = (y * 4) % 256;
      raw[px + 2] = 210;
      raw[px + 3] = 255;
    }
  }

  return Buffer.concat([
    signature,
    makePngChunk('IHDR', ihdr),
    makePngChunk('IDAT', zlib.deflateSync(raw)),
    makePngChunk('IEND', Buffer.alloc(0)),
  ]);
}

async function createSamplePdfBuffer(pagesCount: number): Promise<Buffer> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pagesCount; i++) {
    const page = doc.addPage([300, 400]);
    page.drawText(`AHADEX E2E Page ${i + 1}`, { x: 40, y: 340, size: 16 });
  }
  const saved = await doc.save({ useObjectStreams: false });
  return Buffer.from(saved);
}

async function readDownloadBuffer(download: Download): Promise<Buffer> {
  const filePath = await download.path();
  if (!filePath) {
    throw new Error('Playwright download path was null.');
  }
  return fs.readFileSync(filePath);
}

test.describe('Homepage, search, and mobile responsiveness', () => {
  test('renders homepage, filters tools via search, and navigates cleanly', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Fast, Privacy-First Online File Tools');

    const searchInput = page.getByLabel('Search tools', { exact: true });
    await searchInput.fill('split');
    await expect(page.getByRole('link', { name: /Split PDF/i }).first()).toBeVisible();
    await expect(page.locator('#tools a', { hasText: 'Image Compressor' })).toHaveCount(0);

    await page
      .getByRole('link', { name: /Split PDF/i })
      .first()
      .click();
    await expect(page).toHaveURL(/\/split-pdf\/?$/);
    await expect(page.locator('h1')).toContainText('Split PDF');

    // Header real-time quick search dropdown filters and navigates cleanly
    const headerSearch = page.getByLabel('Find a tool', { exact: true });
    await headerSearch.fill('cv');
    const dropdown = page.locator('#header-search-results');
    await expect(dropdown).toBeVisible();
    await expect(dropdown).toContainText('CV Maker');
    await dropdown.getByRole('button', { name: /CV Maker/i }).click();
    await expect(page).toHaveURL(/\/cv-maker\/?$/);
    await expect(page.locator('h1')).toContainText('CV Maker');

    expect(pageErrors).toEqual([]);
  });

  test('pins favourite tools to position #1, persists in localStorage, resets scroll on navigation, and guards home back button', async ({
    page,
  }) => {
    await page.goto('/');

    const gridCards = page.locator('#tools [data-testid="tool-card"]');
    const initialFirstPath = await gridCards.first().getAttribute('data-tool-path');
    expect(initialFirstPath).not.toBe('/split-pdf/');

    const splitCard = page.locator('#tools [data-tool-path="/split-pdf/"]');
    await splitCard.getByTestId('tool-favorite-btn').click();
    await expect(gridCards.first()).toHaveAttribute('data-tool-path', '/split-pdf/');

    // Persists across reload
    await page.reload();
    await expect(page.locator('#tools [data-testid="tool-card"]').first()).toHaveAttribute(
      'data-tool-path',
      '/split-pdf/',
    );

    // Unpinning restores original first position
    await page
      .locator('#tools [data-tool-path="/split-pdf/"]')
      .getByTestId('tool-favorite-btn')
      .click();
    await expect(page.locator('#tools [data-testid="tool-card"]').first()).toHaveAttribute(
      'data-tool-path',
      initialFirstPath ?? '',
    );

    // Scroll down on home, click a tool, verify scroll resets to top (0)
    await page.evaluate(() => window.scrollTo(0, 500));
    await page
      .locator('#tools [data-tool-path="/split-pdf/"]')
      .getByRole('link', { name: /Split PDF/i })
      .click();
    await expect(page).toHaveURL(/\/split-pdf\/?$/);
    await expect(page.locator('h1')).toContainText('Split PDF');
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    // Back button returns cleanly from subpage to Home, then stays on Home when pressed again
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await page.waitForTimeout(100);
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
  });

  test('has zero horizontal overflow on mobile viewport and toggles mobile drawer', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    const menuButton = page.getByRole('button', { name: /Toggle navigation menu/i });
    await expect(menuButton).toBeVisible();
    await menuButton.click();
    await expect(page.locator('#mobile-menu')).toBeVisible();
    await expect(page.locator('#mobile-menu a', { hasText: 'About' })).toBeVisible();
  });

  test('privacy consent banner customizes preferences, persists across reload, and reopens from footer', async ({
    page,
  }) => {
    await page.goto('/');

    const consentRegion = page.getByRole('region', { name: 'Privacy and cookie preferences' });
    await expect(consentRegion).toBeVisible();
    await expect(page.locator('script[data-ahadex-clarity]')).toHaveCount(0);

    // Clicking Customize reveals toggles without dismissing or writing preferences
    await consentRegion.getByRole('button', { name: 'Customize' }).click();
    const analyticsToggle = consentRegion.getByLabel(/Optional Analytics/i);
    const adsToggle = consentRegion.getByLabel(/Optional Advertising/i);

    await expect(analyticsToggle).not.toBeChecked();
    await expect(adsToggle).not.toBeChecked();

    await analyticsToggle.check();
    await consentRegion.getByRole('button', { name: 'Save Preferences' }).click();
    await expect(consentRegion).toBeHidden();
    await expect(page.locator('script[data-ahadex-clarity="zkc26mkuvb"]')).toHaveCount(1);
    await expect(page.locator('script[data-ahadex-clarity="zkc26mkuvb"]')).toHaveAttribute(
      'src',
      'https://www.clarity.ms/tag/zkc26mkuvb',
    );

    // Persists after reload
    await page.reload();
    await expect(consentRegion).toBeHidden();
    await expect(page.locator('script[data-ahadex-clarity="zkc26mkuvb"]')).toHaveCount(1);

    // Footer button reopens customize panel with saved values intact
    await page.getByRole('button', { name: 'Privacy & Cookie Settings' }).click();
    await expect(consentRegion).toBeVisible();
    await expect(consentRegion.getByLabel(/Optional Analytics/i)).toBeChecked();
    await expect(consentRegion.getByLabel(/Optional Advertising/i)).not.toBeChecked();

    await consentRegion.getByRole('button', { name: 'Reject All' }).click();
    await expect(consentRegion).toBeHidden();
  });
});

test.describe('Local browser-only tool workflows', () => {
  test('Image Compressor compresses an uploaded PNG locally and downloads valid output', async ({
    page,
  }) => {
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (
        !url.startsWith('http://127.0.0.1') &&
        !url.startsWith('blob:') &&
        !url.startsWith('data:')
      ) {
        if (!url.startsWith('https://fonts.')) {
          externalRequests.push(url);
        }
      }
    });

    await page.goto('/image-compressor/');
    const fileInput = page.locator('input[type="file"]');

    // Verify invalid file is rejected without opening the studio
    await fileInput.setInputFiles({
      name: 'not-an-image.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('plain text payload', 'utf8'),
    });
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByTestId('ic-primary-download')).toHaveCount(0);

    const pngBuffer = createSamplePngBuffer(80, 80);
    await fileInput.setInputFiles({
      name: 'sample-e2e.png',
      mimeType: 'image/png',
      buffer: pngBuffer,
    });

    await expect(page.getByRole('button', { name: /Queue 1/i })).toBeVisible();
    await expect(page.getByText('sample-e2e.png').first()).toBeVisible();

    const downloadBtn = page.getByTestId('ic-primary-download');
    await expect(downloadBtn).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await downloadBtn.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('sample-e2e.webp');
    const outputBytes = await readDownloadBuffer(download);
    expect(outputBytes.byteLength).toBeGreaterThan(20);

    // Verify multi-file upload appends cleanly to Queue 2
    await fileInput.setInputFiles({
      name: 'sample-e2e-2.png',
      mimeType: 'image/png',
      buffer: createSamplePngBuffer(64, 64),
    });
    await expect(page.getByRole('button', { name: /Queue 2/i })).toBeVisible();
    expect(externalRequests).toEqual([]);
  });

  test('Image Resizer resizes dimensions locally and downloads valid output', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/image-resizer/');
    const pngBuffer = createSamplePngBuffer(64, 64);

    await page.locator('input[type="file"]').setInputFiles({
      name: 'square-e2e.png',
      mimeType: 'image/png',
      buffer: pngBuffer,
    });

    await expect(page.getByTestId('resize-fullscreen-studio')).toBeVisible();
    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(mobileOverflow).toBe(false);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.getByTestId('studio-width-input').fill('32');
    await expect(page.getByTestId('studio-height-input')).toHaveValue('32');

    const downloadBtn = page.getByTestId('studio-download-single-btn');
    await expect(downloadBtn).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await downloadBtn.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('square-e2e');
    expect(download.suggestedFilename()).toMatch(/32x32.*\.webp$/);

    const outputBytes = await readDownloadBuffer(download);
    expect(outputBytes.byteLength).toBeGreaterThan(20);
    const dims = await page.evaluate(async (b64) => {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/webp' }));
      const result = { width: bmp.width, height: bmp.height };
      bmp.close();
      return result;
    }, outputBytes.toString('base64'));
    expect(dims).toEqual({ width: 32, height: 32 });
  });

  test('Image Resizer handles aspect-ratio lock/unlock and preset dimensions accurately', async ({
    page,
  }) => {
    const decodeDims = async (download: Download) => {
      const outputBytes = await readDownloadBuffer(download);
      return page.evaluate(async (b64) => {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/webp' }));
        const result = { width: bmp.width, height: bmp.height };
        bmp.close();
        return result;
      }, outputBytes.toString('base64'));
    };

    await page.goto('/image-resizer/');
    const rectPng = createSamplePngBuffer(120, 60);

    await page.locator('input[type="file"]').setInputFiles({
      name: 'wide-e2e.png',
      mimeType: 'image/png',
      buffer: rectPng,
    });

    await expect(page.getByTestId('resize-fullscreen-studio')).toBeVisible();

    // 1) Aspect ratio locked (2:1 input -> width 60 synchronizes height to 30)
    const lockBtn = page.getByTestId('studio-aspect-lock-btn');
    await expect(lockBtn).toHaveAttribute('aria-pressed', 'true');
    await page.getByTestId('studio-width-input').fill('60');
    await expect(page.getByTestId('studio-height-input')).toHaveValue('30');
    await expect(page.getByTestId('studio-download-single-btn')).toBeVisible();
    const [lockedDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('studio-download-single-btn').click(),
    ]);
    expect(await decodeDims(lockedDownload)).toEqual({ width: 60, height: 30 });

    // 2) Preset mode defaults to Keep Ratio (fits 2:1 inside 1280x720 -> 1280x640),
    //    and toggling to Exact Box outputs exact 1280x720 dimensions
    await page.getByTestId('mode-btn-presets').click();
    await page.getByTestId('preset-btn-yt-thumb').click();
    const presetFitBtn = page.getByRole('button', { name: 'Keep Ratio' });
    await expect(presetFitBtn).toBeVisible();
    await expect(page.getByTestId('studio-download-single-btn')).toBeVisible();
    const [fitPresetDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('studio-download-single-btn').click(),
    ]);
    expect(await decodeDims(fitPresetDownload)).toEqual({ width: 1280, height: 640 });

    await presetFitBtn.click();
    await expect(page.getByRole('button', { name: 'Exact Box' })).toBeVisible();
    const [exactPresetDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('studio-download-single-btn').click(),
    ]);
    expect(await decodeDims(exactPresetDownload)).toEqual({ width: 1280, height: 720 });

    // 3) Aspect ratio unlocked allows independent width & height (80x50)
    await page.getByTestId('mode-btn-pixels').click();
    await lockBtn.click();
    await expect(lockBtn).toHaveAttribute('aria-pressed', 'false');
    await page.getByTestId('studio-width-input').fill('80');
    await page.getByTestId('studio-height-input').fill('50');
    await expect(page.getByTestId('studio-download-single-btn')).toBeVisible();
    const [unlockedDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('studio-download-single-btn').click(),
    ]);
    expect(await decodeDims(unlockedDownload)).toEqual({ width: 80, height: 50 });
  });

  test('PDF Compressor optimizes a multi-page PDF locally with zero outbound uploads', async ({
    page,
  }) => {
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (
        !url.startsWith('http://127.0.0.1') &&
        !url.startsWith('blob:') &&
        !url.startsWith('data:')
      ) {
        if (!url.startsWith('https://fonts.')) {
          externalRequests.push(url);
        }
      }
    });

    await page.goto('/pdf-compressor/');
    const pdfBuffer = await createSamplePdfBuffer(2);

    await page.locator('input[type="file"]').setInputFiles({
      name: 'contract-e2e.pdf',
      mimeType: 'application/pdf',
      buffer: pdfBuffer,
    });

    await page.getByRole('button', { name: 'Compress 1 PDF' }).click();
    await expect(page.getByRole('heading', { name: 'Optimized PDFs' })).toBeVisible();
    await expect(page.getByText('contract-e2e-optimized.pdf')).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download', exact: true }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('contract-e2e-optimized.pdf');

    const outputBytes = await readDownloadBuffer(download);
    expect(outputBytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    const loaded = await PDFDocument.load(outputBytes);
    expect(loaded.getPageCount()).toBe(2);
    expect(externalRequests).toEqual([]);
  });

  test('Merge PDF combines two PDFs locally in custom filename order', async ({ page }) => {
    await page.goto('/merge-pdf/');
    const pdfA = await createSamplePdfBuffer(1);
    const pdfB = await createSamplePdfBuffer(2);

    await page.locator('input[type="file"]').setInputFiles([
      { name: 'part-one.pdf', mimeType: 'application/pdf', buffer: pdfA },
      { name: 'part-two.pdf', mimeType: 'application/pdf', buffer: pdfB },
    ]);

    await expect(page.getByText('Merge order (2 files)')).toBeVisible();
    await page.getByLabel('Output filename').fill('combined-e2e.pdf');
    await page.getByRole('button', { name: 'Merge 2 PDFs' }).click();

    await expect(page.getByText(/3 pages from 2 documents/i)).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download Merged PDF' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('combined-e2e.pdf');

    const outputBytes = await readDownloadBuffer(download);
    const loaded = await PDFDocument.load(outputBytes);
    expect(loaded.getPageCount()).toBe(3);
  });

  test('Split PDF inspects 3 pages and extracts custom range 1-2 cleanly', async ({ page }) => {
    await page.goto('/split-pdf/');
    const pdf3 = await createSamplePdfBuffer(3);

    await page.locator('input[type="file"]').setInputFiles({
      name: 'manual-e2e.pdf',
      mimeType: 'application/pdf',
      buffer: pdf3,
    });

    await expect(page.getByText(/3 pages ·/i)).toBeVisible();
    await page.getByRole('button', { name: 'Extract Selected Pages' }).click();

    await expect(page.getByRole('heading', { name: 'Output files (1)' })).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download', exact: true }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('manual-e2e');

    const outputBytes = await readDownloadBuffer(download);
    const loaded = await PDFDocument.load(outputBytes);
    expect(loaded.getPageCount()).toBe(2);
  });

  test('Merge PDF shows page totals and rejects combined PDFs over 200 pages upfront', async ({
    page,
  }) => {
    await page.goto('/merge-pdf/');
    const pdf110 = await createSamplePdfBuffer(110);
    const pdf95 = await createSamplePdfBuffer(95);

    await page.locator('input[type="file"]').setInputFiles([
      { name: 'chunk-a.pdf', mimeType: 'application/pdf', buffer: pdf110 },
      { name: 'chunk-b.pdf', mimeType: 'application/pdf', buffer: pdf95 },
    ]);

    await expect(
      page.getByText(/Combined total of 205 pages exceeds the 200-page limit/i),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Download Merged PDF' })).toHaveCount(0);
  });

  test('Split PDF enforces every-page 50-page limit, source 200-page limit, and exports valid ZIP', async ({
    page,
  }) => {
    await page.goto('/split-pdf/');

    const pdf201 = await createSamplePdfBuffer(201);
    await page.locator('input[type="file"]').setInputFiles({
      name: 'too-many.pdf',
      mimeType: 'application/pdf',
      buffer: pdf201,
    });
    await expect(page.getByText(/201 pages, which exceeds the 200-page limit/i)).toBeVisible();

    const pdf55 = await createSamplePdfBuffer(55);
    await page.locator('input[type="file"]').setInputFiles({
      name: 'burst-55.pdf',
      mimeType: 'application/pdf',
      buffer: pdf55,
    });
    await expect(page.getByText(/55 pages ·/i)).toBeVisible();

    await page.getByRole('button', { name: /Split every page/i }).click();
    await page.getByRole('button', { name: /Split Into 55 PDFs/i }).click();
    await expect(page.getByText(/Split every page supports up to 50 pages at once/i)).toBeVisible();
    await expect(page.getByRole('heading', { name: /Output files/i })).toHaveCount(0);

    const pdf3 = await createSamplePdfBuffer(3);
    await page.locator('input[type="file"]').setInputFiles({
      name: 'burst-ok.pdf',
      mimeType: 'application/pdf',
      buffer: pdf3,
    });
    await page.getByRole('button', { name: /Split every page/i }).click();
    await page.getByRole('button', { name: /Split Into 3 PDFs/i }).click();
    await expect(page.getByRole('heading', { name: 'Output files (3)' })).toBeVisible();

    const zipPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: /Download ZIP \(3\)/i }).click();
    const zipDownload = await zipPromise;
    expect(zipDownload.suggestedFilename()).toBe('ahadex-split-pdfs.zip');
    const zipBytes = await readDownloadBuffer(zipDownload);
    expect(zipBytes.subarray(0, 2).toString('ascii')).toBe('PK');
  });

  test('CV Maker executes 4-stage sequential wizard: 20 cards -> Ready Preview -> Left-Preview/Right-Editor (Profession, Photo Select+Adjust, Hobby) -> Format & Filename Export', async ({
    page,
  }) => {
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (
        !url.startsWith('http://127.0.0.1') &&
        !url.startsWith('blob:') &&
        !url.startsWith('data:')
      ) {
        if (!url.startsWith('https://fonts.')) {
          externalRequests.push(url);
        }
      }
    });

    // STAGE 1: 20-Template Gallery with full demo CVs and NO profession dropdown
    await page.goto('/cv-maker/');
    await expect(page.locator('h1')).toContainText('CV Maker');
    await expect(page.getByTestId('cv-template-card')).toHaveCount(20);
    await expect(page.locator('#cv-profession-select')).toHaveCount(0);

    // STAGE 2: Click Zurich Timeline -> Enlarged Ready-Made Preview + Back / Use This Template
    await page.getByTestId('cv-template-card').filter({ hasText: 'Zurich Timeline' }).click();
    await expect(page.getByTestId('cv-template-preview-stage')).toBeVisible();
    await expect(page.getByTestId('cv-live-preview')).toContainText('Sarah Jenkins');

    // STAGE 3: Click Use This Template -> Left Live Preview / Right Sequential Editing Panel (NO tab strip)
    await page
      .getByTestId('cv-template-preview-stage')
      .getByRole('button', { name: 'Use This Template' })
      .click();
    const previewPane = page.getByTestId('cv-preview-pane');
    const editorPanel = page.getByTestId('cv-editor-panel');
    await expect(previewPane).toBeVisible();
    await expect(editorPanel).toBeVisible();
    await expect(editorPanel.getByRole('tab')).toHaveCount(0);

    const previewBox = await previewPane.boundingBox();
    const editorBox = await editorPanel.boundingBox();
    expect(previewBox).not.toBeNull();
    expect(editorBox).not.toBeNull();
    if (previewBox && editorBox) {
      expect(previewBox.x).toBeLessThan(editorBox.x);
    }

    // Step 1: Profession & CV Language
    const professionSelect = page.locator('#cv-profession-select');
    await expect(professionSelect).toBeVisible();
    await expect(page.locator('#cv-language-select')).toBeVisible();
    await professionSelect.selectOption('painter');

    await expect(page.getByTestId('cv-live-preview')).toContainText('Daniela Morales');
    await expect(page.getByTestId('cv-live-preview')).toContainText('Architectural Sketching');

    // Next -> Step 2: Profile Photo (Adjust controls MUST be hidden until user selects a photo)
    await page.getByTestId('cv-step-next-btn').click();
    await expect(page.locator('#cv-photo-input')).toBeAttached();
    await expect(page.getByTestId('cv-photo-adjust-controls')).toHaveCount(0);

    await page.locator('#cv-photo-input').setInputFiles({
      name: 'avatar.png',
      mimeType: 'image/png',
      buffer: createSamplePngBuffer(64, 64),
    });
    const adjustControls = page.getByTestId('cv-photo-adjust-controls');
    await expect(adjustControls).toBeVisible();

    await adjustControls.getByRole('button', { name: 'Move Anywhere on CV' }).click();
    await adjustControls.getByRole('button', { name: /Right/i }).click();
    await adjustControls.getByRole('button', { name: /Down/i }).click();
    await expect(page.getByTestId('cv-custom-floating-photo')).toBeVisible();

    // Next -> Step 3: Personal Information
    await page.getByTestId('cv-step-next-btn').click();
    await page.locator('#cv-full-name').fill('Samir Hasan');
    await expect(page.getByTestId('cv-live-preview')).toContainText('Samir Hasan');

    // Walk Next through Summary -> Experience -> Education -> Skills -> Step 8 Hobbies
    await page.getByTestId('cv-step-next-btn').click(); // summary
    await page.getByTestId('cv-step-next-btn').click(); // experience
    await page.getByTestId('cv-step-next-btn').click(); // education
    await page.getByTestId('cv-step-next-btn').click(); // skills
    await page.getByTestId('cv-step-next-btn').click(); // hobbies

    await page.getByLabel(/Hobby \/ Interest/i).fill('Watercolor Painting');
    await page.getByRole('button', { name: 'Add Hobby' }).click();
    await expect(page.getByTestId('cv-live-preview')).toContainText('Watercolor Painting');

    // Reload page and verify CV Builder starts FRESH at Stage 1 while preserving
    // the saved draft in Recent Use for 1-click resumption.
    await page.reload();
    await expect(page.getByTestId('cv-template-card')).toHaveCount(20);
    await expect(page.getByTestId('cv-editor-panel')).toHaveCount(0);

    const recentPanel = page.getByTestId('cv-recent-use-panel');
    await expect(recentPanel).toBeVisible();
    await expect(recentPanel).toContainText('Samir Hasan');
    await expect(recentPanel).toContainText('Zurich Timeline');

    await recentPanel.getByRole('button', { name: /Resume saved CV for Samir Hasan/i }).click();
    await expect(page.getByTestId('cv-editor-panel')).toBeVisible();
    await expect(page.getByTestId('cv-live-preview')).toContainText('Samir Hasan');
    await expect(page.getByTestId('cv-live-preview')).toContainText('Watercolor Painting');
    await expect(page.getByTestId('cv-preview-pane')).toContainText('Zurich Timeline');

    // STAGE 4: Click "Export Your CV" -> Page Format, Filename, Print, Download
    await page.getByTestId('cv-explore-btn').click();
    await expect(page.getByTestId('cv-export-stage')).toBeVisible();
    await expect(page.getByTestId('cv-editor-panel')).toHaveCount(0);
    await expect(page.getByTestId('cv-page-size-option')).toHaveCount(3);
    await expect(page.locator('#cv-output-filename')).toBeVisible();
    await expect(page.getByTestId('cv-print-searchable-pdf')).toBeVisible();

    await page.getByTestId('cv-page-size-option').filter({ hasText: 'Letter' }).click();
    await expect(page.getByTestId('cv-live-preview')).toHaveAttribute('data-page-size', 'Letter');
    await page.locator('#cv-output-filename').fill('samir-painter-cv');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('cv-download-pdf-btn').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('samir-painter-cv.pdf');

    const outputBytes = await readDownloadBuffer(download);
    expect(outputBytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    const loaded = await PDFDocument.load(outputBytes);
    expect(loaded.getPageCount()).toBeGreaterThanOrEqual(1);
    expect(Math.round(loaded.getPage(0).getSize().width)).toBe(612);
    expect(Math.round(loaded.getPage(0).getSize().height)).toBe(792);
    expect(externalRequests).toEqual([]);

    // New CV returns to 20 templates, keeps Samir Hasan in Recent Use,
    // preview->back does NOT pollute Recent Use, creating a 2nd CV preserves both, and Remove cleans up.
    await page.getByRole('button', { name: /New CV \(20 Templates\)/i }).click();
    await expect(page.getByTestId('cv-template-card')).toHaveCount(20);
    await expect(page.getByTestId('cv-recent-use-card')).toHaveCount(1);

    await page.getByTestId('cv-template-card').filter({ hasText: 'Manhattan ATS' }).click();
    await page.getByRole('button', { name: /Back to 20 Templates/i }).click();
    await expect(page.getByTestId('cv-recent-use-card')).toHaveCount(1);

    await page.getByTestId('cv-template-card').filter({ hasText: 'Manhattan ATS' }).click();
    await page
      .getByTestId('cv-template-preview-stage')
      .getByRole('button', { name: 'Use This Template' })
      .click();
    await page.getByTestId('cv-step-next-btn').click(); // -> photo
    await page.getByTestId('cv-step-next-btn').click(); // -> personal
    await page.locator('#cv-full-name').fill('Nadia Karim');
    await page.getByTestId('cv-step-next-btn').click(); // -> summary
    await page.getByTestId('cv-step-next-btn').click(); // -> experience
    await page.getByTestId('cv-step-next-btn').click(); // -> education
    await page.getByTestId('cv-step-next-btn').click(); // -> skills
    await page.getByTestId('cv-step-next-btn').click(); // -> hobbies
    await page.getByTestId('cv-explore-btn').click(); // -> export
    await page.getByRole('button', { name: /New CV \(20 Templates\)/i }).click();

    await expect(page.getByTestId('cv-recent-use-card')).toHaveCount(2);
    await expect(page.getByTestId('cv-recent-use-panel')).toContainText('Nadia Karim');
    await expect(page.getByTestId('cv-recent-use-panel')).toContainText('Samir Hasan');

    await page.getByRole('button', { name: /Remove saved CV for Nadia Karim/i }).click();
    await expect(page.getByTestId('cv-recent-use-card')).toHaveCount(1);
    await page.getByRole('button', { name: /Remove saved CV for Samir Hasan/i }).click();
    await expect(page.getByTestId('cv-recent-use-panel')).toHaveCount(0);
  });

  test('CV Maker renders cleanly across all 4 stages on mobile viewport (Top Preview / Bottom Editor) with zero horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/cv-maker/');

    const galleryOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(galleryOverflow).toBe(false);

    // Stage 2: Preview (Manhattan ATS photo-optional clean template)
    await page.getByTestId('cv-template-card').filter({ hasText: 'Manhattan ATS' }).click();
    await expect(page.getByTestId('cv-template-preview-stage')).toBeVisible();
    const previewStageOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(previewStageOverflow).toBe(false);

    // Stage 3: Mobile split (Live Preview strictly ABOVE Editing Panel)
    await page
      .getByTestId('cv-template-preview-stage')
      .getByRole('button', { name: 'Use This Template' })
      .click();
    const previewPane = page.getByTestId('cv-preview-pane');
    const editorPanel = page.getByTestId('cv-editor-panel');
    await expect(previewPane).toBeVisible();
    await expect(editorPanel).toBeVisible();

    const previewBox = await previewPane.boundingBox();
    const editorBox = await editorPanel.boundingBox();
    expect(previewBox).not.toBeNull();
    expect(editorBox).not.toBeNull();
    if (previewBox && editorBox) {
      expect(previewBox.y).toBeLessThan(editorBox.y);
    }

    const editorOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(editorOverflow).toBe(false);

    // Step through to final step Hobbies -> Export Your CV
    for (let i = 0; i < 7; i += 1) {
      await page.getByTestId('cv-step-next-btn').click();
    }
    await page.getByTestId('cv-explore-btn').click();
    await expect(page.getByTestId('cv-export-stage')).toBeVisible();
    const exportOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(exportOverflow).toBe(false);
  });

  test('CV Maker supports Bengali gallery, independent Arabic RTL CV output language switch, and Unicode Canvas PDF export without network calls', async ({
    page,
  }) => {
    const externalRequests: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (
        !url.startsWith('http://127.0.0.1') &&
        !url.startsWith('blob:') &&
        !url.startsWith('data:')
      ) {
        if (!url.startsWith('https://fonts.')) {
          externalRequests.push(url);
        }
      }
    });

    await page.goto('/bn/cv-maker/');
    await expect(page.locator('h1')).toContainText('CV মেকার');
    await expect(page.getByTestId('cv-template-card')).toHaveCount(20);
    await expect(page.locator('#cv-profession-select')).toHaveCount(0);
    await expect(page.getByTestId('cv-template-card').first()).toContainText('সজল আহমেদ');

    await page.getByTestId('cv-template-card').first().click();
    await expect(page.getByTestId('cv-template-preview-stage')).toBeVisible();
    await page
      .getByTestId('cv-template-preview-stage')
      .getByRole('button', { name: 'এই টেমপ্লেট ব্যবহার করুন' })
      .click();

    // Step 1 inside Editor: Select Arabic CV output language while website remains Bengali
    const cvLangSelect = page.locator('#cv-language-select');
    await expect(cvLangSelect).toBeVisible();
    await cvLangSelect.selectOption('ar');

    await expect(page).toHaveURL(/\/bn\/cv-maker\/$/);
    await expect(page.getByTestId('cv-live-preview')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByTestId('cv-live-preview')).toHaveAttribute('data-cv-lang', 'ar');

    await page.getByTestId('cv-step-next-btn').click(); // -> photo
    await page.getByTestId('cv-step-next-btn').click(); // -> personal
    await page.locator('#cv-full-name').fill('أحمد العتيبي');
    await expect(page.getByTestId('cv-live-preview')).toContainText('أحمد العتيبي');

    for (let i = 0; i < 5; i += 1) {
      await page.getByTestId('cv-step-next-btn').click();
    }
    await page.getByTestId('cv-explore-btn').click();
    await expect(page.getByTestId('cv-export-stage')).toBeVisible();
    await expect(page.getByTestId('cv-live-preview')).toHaveAttribute('dir', 'rtl');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('cv-download-pdf-btn').click();
    const download = await downloadPromise;

    const outputBytes = await readDownloadBuffer(download);
    expect(outputBytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    const loaded = await PDFDocument.load(outputBytes);
    expect(loaded.getPageCount()).toBeGreaterThanOrEqual(1);
    expect(Math.round(loaded.getPage(0).getSize().width)).toBe(595);
    expect(externalRequests).toEqual([]);
  });

  test('CV Maker visual step-by-step guide renders 8 lazy-loaded 960x560 WebP figures across EN, BN, and AR RTL', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    for (const route of ['/cv-maker/', '/bn/cv-maker/', '/ar/cv-maker/']) {
      await page.goto(route);
      const steps = page.locator('#how-to-use-visual-guide [data-testid="tool-guide-step"]');
      await expect(steps).toHaveCount(8);

      const count = await steps.count();
      for (let i = 0; i < count; i += 1) {
        const img = steps.nth(i).locator('img');
        await expect(img).toHaveAttribute('loading', 'lazy');
        await expect(img).toHaveAttribute('width', '960');
        await expect(img).toHaveAttribute('height', '560');
        await img.scrollIntoViewIfNeeded();
        await expect
          .poll(async () => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
          .toBe(960);
      }
    }

    expect(pageErrors).toEqual([]);
  });
});

test.describe('Multilingual SEO, sitemaps, LLMs, AdSense & Trust Pages', () => {
  test('serves valid multilingual sitemap.xml, llms.txt, llms-full.txt, robots.txt, and ads.txt', async ({
    request,
  }) => {
    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(sitemapText).toContain('https://ahadex.online/bn/cv-maker/');
    expect(sitemapText).toContain('https://ahadex.online/ar/cv-maker/');
    expect(sitemapText).toContain('https://ahadex.online/disclaimer/');
    expect(sitemapText).toContain('https://ahadex.online/cookie-policy/');
    expect(sitemapText).toContain('https://ahadex.online/guides/');
    expect(sitemapText).toContain('https://ahadex.online/qr-code-generator/');
    expect(sitemapText).toContain('https://ahadex.online/color-picker/');
    expect(sitemapText).toContain('https://ahadex.online/guides/create-photo-badge-qr-code/');
    expect(sitemapText).toContain('https://ahadex.online/guides/pick-hex-colors-wcag-contrast/');
    expect(sitemapText).toContain('hreflang="x-default"');
    expect(sitemapText.match(/<loc>/g)?.length).toBe(99);

    const llmsRes = await request.get('/llms.txt');
    expect(llmsRes.status()).toBe(200);
    const llmsText = await llmsRes.text();
    expect(llmsText).toContain('AHADEX Tools');
    expect(llmsText).toContain('https://ahadex.online/guides/');
    expect(llmsText).toContain('https://ahadex.online/bn/merge-pdf/');
    expect(llmsText).toContain('https://ahadex.online/ar/cv-maker/');

    const llmsFullRes = await request.get('/llms-full.txt');
    expect(llmsFullRes.status()).toBe(200);
    const llmsFullText = await llmsFullRes.text();
    expect(llmsFullText).toContain('https://ahadex.online/privacy-policy/');
    expect(llmsFullText).toContain('https://ahadex.online/ar/image-compressor/');
    expect(llmsFullText).toContain('mdahadvi99@gmail.com');
    expect(llmsFullText).toContain('+971507975837');

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain('Mediapartners-Google');
    expect(robotsText).toContain('GPTBot');
    expect(robotsText).toContain('OAI-SearchBot');
    expect(robotsText).toContain('ClaudeBot');
    expect(robotsText).toContain('Perplexity-User');
    expect(robotsText).toContain('GoogleOther');
    expect(robotsText).toContain('Sitemap: https://ahadex.online/sitemap.xml');

    const adsRes = await request.get('/ads.txt');
    expect(adsRes.status()).toBe(200);
    const adsText = await adsRes.text();
    expect(adsText.trim()).toBe('google.com, pub-4139889368032462, DIRECT, f08c47fec0942fa0');
  });

  test('renders Bengali LTR (/bn/) and Arabic RTL (/ar/) homepages with proper lang, dir, hreflang, canonical, and mobile layout', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });

    await page.goto('/bn/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'bn');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/bn/',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/ar/',
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
    ).toBe(false);

    await page.goto('/ar/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/ar/',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
      'href',
      'https://ahadex.online/',
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
    ).toBe(false);
  });

  test('renders AdSense trust & policy pages cleanly across EN, BN, and AR', async ({ page }) => {
    for (const policyPath of [
      '/privacy-policy/',
      '/bn/cookie-policy/',
      '/ar/about/',
      '/contact/',
      '/bn/contact/',
      '/ar/contact/',
    ]) {
      const response = await page.goto(policyPath);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
    }

    for (const contactPath of ['/contact/', '/bn/contact/', '/ar/contact/']) {
      await page.goto(contactPath);
      await expect(page.locator('a[href="https://wa.me/971507975837"]').first()).toBeVisible();
      await expect(page.locator('a[href="mailto:mdahadvi99@gmail.com"]').first()).toBeVisible();
      const bodyText = await page.locator('main').innerText();
      expect(bodyText).toContain('+971507975837');
      expect(bodyText).toContain('mdahadvi99@gmail.com');
      expect(bodyText).not.toMatch(/(?:contact|business|privacy|legal)@ahadex\.online/i);
    }
  });

  test('renders rotating natural landscape backdrop on a 60-second schedule and supports manual preview', async ({
    page,
  }) => {
    await page.clock.install();
    await page.goto('/');

    const backdrop = page.getByTestId('ambient-nature-backdrop');
    await expect(backdrop).toBeVisible();
    await expect(backdrop).toHaveAttribute('data-scene-id', 'misty-mountains');

    await page.clock.runFor(60_500);
    await expect(backdrop).toHaveAttribute('data-scene-id', 'turquoise-coast');

    const rejectBtn = page.getByRole('button', { name: 'Reject All' });
    if (await rejectBtn.isVisible()) {
      await rejectBtn.click();
    }

    const cycleBtn = page.getByTestId('nature-scene-cycle-btn');
    await cycleBtn.scrollIntoViewIfNeeded();
    await cycleBtn.click();
    await expect(backdrop).toHaveAttribute('data-scene-id', 'alpine-lake');
    await expect(cycleBtn).toContainText('3/4');

    await cycleBtn.click();
    await expect(backdrop).toHaveAttribute('data-scene-id', 'forest-waterfall');
    await expect(cycleBtn).toContainText('4/4');
  });
});
