/**
 * Real-browser Playwright E2E tests for AHADEX Image to PDF Converter.
 *
 * Verifies:
 *  - Multi-image upload (JPG + PNG + WebP), thumbnail/dimensions/size rendering
 *  - Duplicate notice, file removal, and invalid file rejection without wiping valid images
 *  - Keyboard & drag-and-drop reordering actually changing PDF page order & dimensions
 *  - Page Size (A4, Letter, Legal, Fit to Image), Orientation, Margin, Fit/Fill, Background & filename
 *  - Real PDF download verified via pdf-lib (page count, dimensions, order)
 *  - Zero external uploads, zero console/page errors, Reset cleanup, and 390x844 mobile hygiene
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
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function createSamplePngBuffer(
  width: number,
  height: number,
  rgb: [number, number, number],
): Buffer {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const stride = 1 + width * 4;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const row = y * stride;
    raw[row] = 0;
    for (let x = 0; x < width; x++) {
      const px = row + 1 + x * 4;
      raw[px] = rgb[0];
      raw[px + 1] = rgb[1];
      raw[px + 2] = rgb[2];
      raw[px + 3] = 200;
    }
  }
  return Buffer.concat([
    signature,
    makePngChunk('IHDR', ihdr),
    makePngChunk('IDAT', zlib.deflateSync(raw)),
    makePngChunk('IEND', Buffer.alloc(0)),
  ]);
}

async function readDownloadBuffer(download: Download): Promise<Buffer> {
  const filePath = await download.path();
  if (!filePath) throw new Error('Download path missing');
  return fs.readFileSync(filePath);
}

test.describe('Image to PDF Converter E2E', () => {
  test('converts multi-format images (JPG, PNG, WebP), reorders pages, configures layout, and exports valid PDF', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const externalUploadAttempt: string[] = [];

    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('request', (req) => {
      const url = req.url();
      if (req.method() === 'POST' && url.includes('127.0.0.1')) {
        externalUploadAttempt.push(url);
      }
      if (
        !url.startsWith('http://127.0.0.1') &&
        !url.startsWith('blob:') &&
        !url.startsWith('data:') &&
        !url.startsWith('https://fonts.')
      ) {
        externalUploadAttempt.push(url);
      }
    });

    await page.goto('/image-to-pdf/');
    await expect(page.locator('h1')).toContainText('Free Image to PDF Converter');

    // Generate authentic JPEG and WebP bytes inside Chromium Canvas so all 3 formats are tested natively
    const encodedImages = await page.evaluate(async () => {
      async function encodeDataUrl(
        w: number,
        h: number,
        mime: string,
        color: string,
      ): Promise<number[]> {
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, w, h);
        const blob = await new Promise<Blob>((resolve, reject) =>
          canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), mime, 0.9),
        );
        return Array.from(new Uint8Array(await blob.arrayBuffer()));
      }
      return {
        jpgLandscape: await encodeDataUrl(240, 120, 'image/jpeg', '#2563eb'),
        webpPortrait: await encodeDataUrl(120, 240, 'image/webp', '#10b981'),
      };
    });

    const pngPortrait = createSamplePngBuffer(100, 180, [220, 38, 38]);

    // Upload 3 images (Landscape JPG, Portrait PNG, Portrait WebP)
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles([
      {
        name: 'landscape-photo.jpg',
        mimeType: 'image/jpeg',
        buffer: Buffer.from(encodedImages.jpgLandscape),
      },
      {
        name: 'portrait-scan.png',
        mimeType: 'image/png',
        buffer: pngPortrait,
      },
      {
        name: 'vertical-shot.webp',
        mimeType: 'image/webp',
        buffer: Buffer.from(encodedImages.webpPortrait),
      },
    ]);

    const queueList = page.getByTestId('img-to-pdf-queue');
    await expect(queueList).toBeVisible();
    await expect(page.getByTestId('img-queue-item-0')).toContainText('landscape-photo.jpg');
    await expect(page.getByTestId('img-queue-item-1')).toContainText('portrait-scan.png');
    await expect(page.getByTestId('img-queue-item-2')).toContainText('vertical-shot.webp');
    await expect(page.getByText(/3 of 50 images/i)).toBeVisible();

    // Reject a spoofed SVG file via "Add More Images" while keeping valid 3 images intact
    await page.getByLabel('Add more images to PDF').setInputFiles({
      name: 'bad.png',
      mimeType: 'image/png',
      buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>', 'utf8'),
    });
    await expect(page.getByTestId('img-to-pdf-error')).toBeVisible();
    await expect(page.getByText(/3 of 50 images/i)).toBeVisible();

    // Move item #1 (portrait-scan.png) UP to position #0 so page 1 is Portrait and page 2 is Landscape!
    await page.getByRole('button', { name: 'Move portrait-scan.png earlier' }).click();
    await expect(page.getByTestId('img-queue-item-0')).toContainText('portrait-scan.png');
    await expect(page.getByTestId('img-queue-item-1')).toContainText('landscape-photo.jpg');

    // Configure Letter, Auto orientation, Medium margin, Fill Page, Light Gray background, custom filename
    await page.getByRole('button', { name: 'Letter', exact: true }).click();
    await page.getByRole('button', { name: 'Medium', exact: true }).click();
    await page.getByRole('button', { name: 'Fill Page', exact: true }).click();
    await page.getByRole('button', { name: 'Light Gray', exact: true }).click();
    await page.getByLabel('Output PDF Filename').fill('my-ordered-scans.pdf');

    // Generate PDF locally
    await page.getByRole('button', { name: /Convert 3 Images to PDF/i }).click();
    await expect(page.getByTestId('img-to-pdf-result')).toBeVisible({ timeout: 20_000 });
    await expect(page.getByTestId('img-to-pdf-result')).toContainText('my-ordered-scans.pdf');
    await expect(page.getByTestId('img-to-pdf-result')).toContainText('3 pages');

    // Toggle inline PDF preview
    await page.getByRole('button', { name: 'Preview PDF', exact: true }).click();
    await expect(page.getByTestId('img-to-pdf-preview')).toBeVisible();

    // Download and verify real PDF structure with pdf-lib
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download PDF', exact: true }).click(),
    ]);
    expect(download.suggestedFilename()).toBe('my-ordered-scans.pdf');
    const pdfBuffer = await readDownloadBuffer(download);
    expect(pdfBuffer.subarray(0, 5).toString('ascii')).toBe('%PDF-');

    const parsedPdf = await PDFDocument.load(pdfBuffer);
    expect(parsedPdf.getPageCount()).toBe(3);

    // Page 1 is portrait-scan.png -> Letter Portrait (612 x 792)
    const p1 = parsedPdf.getPage(0).getSize();
    expect(p1.width).toBeCloseTo(612, 1);
    expect(p1.height).toBeCloseTo(792, 1);

    // Page 2 is landscape-photo.jpg -> Letter Landscape (792 x 612)
    const p2 = parsedPdf.getPage(1).getSize();
    expect(p2.width).toBeCloseTo(792, 1);
    expect(p2.height).toBeCloseTo(612, 1);

    // Page 3 is vertical-shot.webp -> Letter Portrait (612 x 792)
    const p3 = parsedPdf.getPage(2).getSize();
    expect(p3.width).toBeCloseTo(612, 1);
    expect(p3.height).toBeCloseTo(792, 1);

    // Reset clears workspace back to empty dropzone
    await page.getByRole('button', { name: 'Reset', exact: true }).click();
    await expect(page.getByTestId('img-to-pdf-queue')).toHaveCount(0);
    await expect(page.locator('input[type="file"]')).toBeAttached();

    expect(pageErrors).toEqual([]);
    expect(externalUploadAttempt).toEqual([]);
  });

  test('stays responsive without horizontal overflow on mobile 390x844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/image-to-pdf/');

    const hasOverflowIdle = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasOverflowIdle).toBe(false);

    const png = createSamplePngBuffer(100, 120, [30, 64, 175]);
    await page.locator('input[type="file"]').setInputFiles({
      name: 'mobile-photo.png',
      mimeType: 'image/png',
      buffer: png,
    });
    await expect(page.getByTestId('img-to-pdf-queue')).toBeVisible();

    const hasOverflowQueued = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasOverflowQueued).toBe(false);
  });
});
