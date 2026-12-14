import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

test.describe('JSON to CSV Converter E2E', () => {
  test('converts nested & Bengali JSON locally, guards formulas, previews table/raw output, downloads .csv, uploads .json file, handles errors, and preserves zero outbound requests', async ({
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

    await page.goto('/json-to-csv/', { waitUntil: 'load' });
    await expect(
      page.getByRole('heading', { level: 1, name: /Free JSON to CSV Converter/i }),
    ).toBeVisible();

    const rejectBtn = page.getByRole('button', { name: 'Reject All' });
    if (await rejectBtn.isVisible().catch(() => false)) {
      await rejectBtn.click();
    }

    // 1. Invalid JSON shows clear error alert without crashing
    const inputArea = page.locator('#jtc-json-input');
    await inputArea.fill('[{"name": "Broken",]');
    await page.getByRole('button', { name: 'Convert JSON to CSV', exact: true }).click();
    await expect(page.getByRole('alert')).toBeVisible();

    // 2. Nested JSON + Bengali text + missing key + commas/quotes + formula payload
    const samplePayload = JSON.stringify([
      {
        id: 1,
        user: { name: 'তাসনিম, "VIP"', city: 'ঢাকা' },
        formulaTest: '=SUM(A1:A2)',
      },
      {
        id: 2,
        user: { name: 'Rafi' },
      },
    ]);
    await inputArea.fill(samplePayload);
    await page.getByRole('button', { name: 'Convert JSON to CSV', exact: true }).click();

    await expect(page.locator('table th', { hasText: 'user.city' })).toBeVisible();
    await expect(page.locator('table td', { hasText: "'=SUM(A1:A2)" })).toBeVisible();

    // Switch to Raw CSV preview tab
    await page.getByRole('tab', { name: 'Raw CSV Text' }).click();
    const rawCsvText = await page.locator('#jtc-raw-csv').inputValue();
    expect(rawCsvText).toContain('user.name,user.city,formulaTest');
    expect(rawCsvText).toContain('তাসনিম');

    // Download CSV file and inspect bytes
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download CSV File', exact: true }).click(),
    ]);
    const csvPath = path.join(testInfo.outputDir, 'converted-output.csv');
    await download.saveAs(csvPath);
    const savedCsv = fs.readFileSync(csvPath, 'utf8');
    expect(savedCsv.startsWith('\uFEFF')).toBe(true);
    expect(savedCsv).toContain('ঢাকা');
    expect(savedCsv).toContain("'=SUM(A1:A2)");

    // Clear and test .json file upload
    await page.getByRole('button', { name: 'Clear All', exact: true }).click();
    await expect(inputArea).toHaveValue('');

    await page.locator('input[type="file"]').setInputFiles({
      name: 'records.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify([{ code: 'A1', amount: 42 }]), 'utf8'),
    });
    await expect(page.locator('table td', { hasText: 'A1' })).toBeVisible();

    expect(unexpectedRequests).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('renders EN, BN, and AR routes on mobile cleanly with zero horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const check of [
      {
        path: '/json-to-csv/',
        canonical: 'https://ahadex.online/json-to-csv/',
        dir: 'ltr',
        h1: /Free JSON to CSV Converter/i,
      },
      {
        path: '/bn/json-to-csv/',
        canonical: 'https://ahadex.online/bn/json-to-csv/',
        dir: 'ltr',
        h1: /JSON থেকে CSV/,
      },
      {
        path: '/ar/json-to-csv/',
        canonical: 'https://ahadex.online/ar/json-to-csv/',
        dir: 'rtl',
        h1: /محول JSON إلى CSV/,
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
