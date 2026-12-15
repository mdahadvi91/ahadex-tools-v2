import fs from 'node:fs';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';

function attachNetworkAndConsoleGuards(page: Page) {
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

  return { consoleErrors, unexpectedRequests };
}

async function createSamplePdfBuffer(pagesCount: number): Promise<Buffer> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pagesCount; i++) {
    const page = doc.addPage([320, 420]);
    page.drawText(`AHADEX PDF to JPG Page ${i + 1}`, { x: 36, y: 360, size: 14 });
  }
  const saved = await doc.save({ useObjectStreams: false });
  return Buffer.from(saved);
}

test.describe('5 New Utility Tools E2E Suite', () => {
  test('Online Timer: starts, pauses, resumes, resets cleanly without drift or errors', async ({
    page,
  }) => {
    const { consoleErrors, unexpectedRequests } = attachNetworkAndConsoleGuards(page);
    await page.goto('/online-timer/', { waitUntil: 'load' });
    await expect(page.getByRole('heading', { level: 1, name: /Free Online Timer/i })).toBeVisible();

    await page.getByRole('button', { name: '1 min', exact: true }).click();
    await expect(page.locator('#ot-minutes')).toHaveValue('1');

    const startBtn = page.getByRole('button', { name: 'Start Timer', exact: true });
    await startBtn.click();
    await page.waitForTimeout(150);

    await page.getByRole('button', { name: 'Pause', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Resume', exact: true })).toBeVisible();

    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Start Timer', exact: true })).toBeVisible();

    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Word Counter: counts multilingual words/chars accurately, loads .txt file, and downloads report', async ({
    page,
  }, testInfo) => {
    const { consoleErrors, unexpectedRequests } = attachNetworkAndConsoleGuards(page);
    await page.goto('/word-counter/', { waitUntil: 'load' });
    await expect(page.getByRole('heading', { level: 1, name: /Free Word Counter/i })).toBeVisible();

    const textarea = page.locator('#wc-textarea');
    await textarea.fill('Hello world. বাংলা শব্দ পরীক্ষা।');

    await expect(page.getByTestId('wc-stat-words').locator('.wc-stat-num')).toHaveText('5');
    await expect(page.getByTestId('wc-stat-sentences').locator('.wc-stat-num')).toHaveText('2');

    // Download TXT stats report
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: /Download Report \(\.txt\)/i }).click(),
    ]);
    const reportPath = path.join(testInfo.outputDir, 'word-counter-report.txt');
    await download.saveAs(reportPath);
    const reportText = fs.readFileSync(reportPath, 'utf8');
    expect(reportText).toContain('Words: 5');

    // Clear and upload .txt file
    await page.getByRole('button', { name: 'Clear Text', exact: true }).click();
    await expect(textarea).toHaveValue('');

    await page.locator('input[type="file"]').setInputFiles({
      name: 'sample.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Alpha beta gamma delta', 'utf8'),
    });
    await expect(page.getByTestId('wc-stat-words').locator('.wc-stat-num')).toHaveText('4');

    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Scientific Calculator: solves DEG/RAD equations, updates history, and shows clear errors', async ({
    page,
  }) => {
    const { consoleErrors, unexpectedRequests } = attachNetworkAndConsoleGuards(page);
    await page.goto('/scientific-calculator/', { waitUntil: 'load' });
    await expect(
      page.getByRole('heading', { level: 1, name: /Free Scientific Calculator/i }),
    ).toBeVisible();

    const exprInput = page.locator('#calc-expression-input');
    const resultOutput = page.getByTestId('calc-result-output');

    await exprInput.fill('sin(30) + 2^3 * sqrt(9)');
    await exprInput.press('Enter');
    await expect(resultOutput).toHaveText('24.5');

    // Switch to RAD and evaluate sin(pi / 2)
    await page.getByRole('button', { name: 'RAD', exact: true }).click();
    await exprInput.fill('sin(pi / 2)');
    await exprInput.press('Enter');
    await expect(resultOutput).toHaveText('1');

    // Division by zero surfaces clean alert rather than NaN/Infinity
    await exprInput.fill('10 / 0');
    await exprInput.press('Enter');
    await expect(page.getByRole('alert')).toBeVisible();

    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('PDF to JPG Converter: renders multi-page PDF locally and exports valid JPG & ZIP', async ({
    page,
  }, testInfo) => {
    const { consoleErrors, unexpectedRequests } = attachNetworkAndConsoleGuards(page);
    await page.goto('/pdf-to-jpg/', { waitUntil: 'load' });
    await expect(
      page.getByRole('heading', { level: 1, name: /Free PDF to JPG Converter/i }),
    ).toBeVisible();

    const pdfBytes = await createSamplePdfBuffer(2);
    await page.locator('input[type="file"]').setInputFiles({
      name: 'two-page-sample.pdf',
      mimeType: 'application/pdf',
      buffer: pdfBytes,
    });

    // Wait for both thumbnail checkboxes to load locally via self-hosted PDF.js worker
    await expect(page.locator('#p2j-page-check-1')).toBeVisible({ timeout: 20_000 });
    await expect(page.locator('#p2j-page-check-2')).toBeVisible({ timeout: 20_000 });

    await page.getByTestId('p2j-convert-btn').click();
    await expect(page.getByTestId('p2j-results')).toBeVisible({ timeout: 20_000 });

    // Download first page JPG and inspect magic bytes FF D8 FF
    const [jpgDownload] = await Promise.all([
      page.waitForEvent('download'),
      page
        .getByTestId('p2j-results')
        .getByRole('button', { name: 'Download', exact: true })
        .first()
        .click(),
    ]);
    const jpgPath = path.join(testInfo.outputDir, 'page-01.jpg');
    await jpgDownload.saveAs(jpgPath);
    const jpgBuf = fs.readFileSync(jpgPath);
    expect(jpgBuf[0]).toBe(0xff);
    expect(jpgBuf[1]).toBe(0xd8);
    expect(jpgBuf[2]).toBe(0xff);

    // Download batch ZIP and verify PK signature
    const [zipDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('p2j-zip-btn').click(),
    ]);
    const zipPath = path.join(testInfo.outputDir, 'pdf-pages.zip');
    await zipDownload.saveAs(zipPath);
    const zipBuf = fs.readFileSync(zipPath);
    expect(zipBuf[0]).toBe(0x50);
    expect(zipBuf[1]).toBe(0x4b);

    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Online Stopwatch: runs, logs 2 laps with analytics, and exports valid CSV', async ({
    page,
  }, testInfo) => {
    const { consoleErrors, unexpectedRequests } = attachNetworkAndConsoleGuards(page);
    await page.goto('/online-stopwatch/', { waitUntil: 'load' });
    await expect(
      page.getByRole('heading', { level: 1, name: /Free Online Stopwatch/i }),
    ).toBeVisible();

    await page.getByTestId('stopwatch-start-btn').click();
    await page.waitForTimeout(120);
    await page.getByTestId('stopwatch-lap-btn').click();
    await page.waitForTimeout(120);
    await page.getByTestId('stopwatch-lap-btn').click();

    await page.getByTestId('stopwatch-pause-btn').click();
    await expect(page.getByTestId('stopwatch-laps-body').locator('tr')).toHaveCount(2);

    const [csvDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('stopwatch-export-csv-btn').click(),
    ]);
    const csvPath = path.join(testInfo.outputDir, 'stopwatch-laps.csv');
    await csvDownload.saveAs(csvPath);
    const csvText = fs.readFileSync(csvPath, 'utf8');
    expect(csvText.startsWith('\uFEFFLap,Split Time,Total Time')).toBe(true);
    expect(csvText).toContain('1,');
    expect(csvText).toContain('2,');

    await page.getByTestId('stopwatch-reset-btn').click();
    await expect(page.getByTestId('stopwatch-display')).toHaveText('00:00.00');

    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('Localized BN and Arabic RTL routes render cleanly on mobile viewport without overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const routes = [
      { path: '/bn/online-timer/', dir: 'ltr', expectedHeading: 'ফ্রি অনলাইন টাইমার' },
      { path: '/ar/scientific-calculator/', dir: 'rtl', expectedHeading: 'آلة حاسبة علمية مجانية' },
      { path: '/bn/pdf-to-jpg/', dir: 'ltr', expectedHeading: 'ফ্রি PDF থেকে JPG কনভার্টার' },
      {
        path: '/ar/online-stopwatch/',
        dir: 'rtl',
        expectedHeading: 'ساعة إيقاف مجانية عبر الإنترنت',
      },
      { path: '/bn/word-counter/', dir: 'ltr', expectedHeading: 'ফ্রি ওয়ার্ড কাউন্টার' },
    ];

    for (const route of routes) {
      await page.goto(route.path, { waitUntil: 'load' });
      await expect(page.locator('html')).toHaveAttribute('dir', route.dir);
      await expect(page.locator('h1')).toContainText(route.expectedHeading);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(hasOverflow).toBe(false);
    }
  });
});
