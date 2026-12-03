/**
 * Real client-side PDF generator built on pdf-lib.
 *
 * Processes images sequentially in user-selected order to minimize memory peaks,
 * reports genuine step-by-step progress (never fake percentages), honors cooperative
 * AbortSignal cancellation between images, and emits a verified %PDF- binary buffer.
 */

import { PDFDocument, rgb } from 'pdf-lib';
import {
  ImageToPdfError,
  type GeneratedPdfResult,
  type PdfConversionConfig,
  type PdfGenerationProgress,
  type PdfPageSummary,
  type SupportedImageMime,
} from '../types';
import {
  getMarginPoints,
  normalizeBackgroundHex,
  resolveImagePlacement,
  resolvePageDimensions,
} from './layout';
import { prepareImageForPdf, type PreparedPdfImage } from './rasterize';
import { sanitizePdfFilename, validateImageBuffer, validateImageDimensions } from './validation';

export interface PdfImageSourceItem {
  readonly name: string;
  readonly mime: SupportedImageMime;
  readonly width: number;
  readonly height: number;
  readonly readBytes: () => Promise<ArrayBuffer>;
}

export interface PdfGenerationOptions {
  readonly outputName: string;
  readonly onProgress?: (progress: PdfGenerationProgress) => void;
  readonly signal?: AbortSignal;
  /** Optional hook for unit/integration testing without browser Canvas. */
  readonly customImagePreparer?: (params: {
    bytes: ArrayBuffer;
    mime: SupportedImageMime;
    fileName: string;
    placement: ReturnType<typeof resolveImagePlacement>;
    backgroundHex: string;
  }) => Promise<PreparedPdfImage>;
}

function throwIfAborted(signal?: AbortSignal): void {
  if (signal?.aborted) {
    throw new ImageToPdfError('PDF generation was cancelled.', 'cancelled');
  }
}

function yieldToEventLoop(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

export function isValidPdfSignature(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 8) return false;
  return (
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d // -
  );
}

export async function generatePdfFromImages(
  items: readonly PdfImageSourceItem[],
  config: PdfConversionConfig,
  options: PdfGenerationOptions,
): Promise<GeneratedPdfResult> {
  if (items.length === 0) {
    throw new ImageToPdfError('Please add at least one image before creating a PDF.', 'no-images');
  }

  const startedAt = performance.now();
  const totalImages = items.length;
  const bg = normalizeBackgroundHex(config.backgroundHex);
  const marginPt = getMarginPoints(config.margin);
  const prepareImage = options.customImagePreparer ?? prepareImageForPdf;

  throwIfAborted(options.signal);
  options.onProgress?.({
    stage: 'preparing',
    message: `Preparing ${totalImages} image${totalImages === 1 ? '' : 's'}...`,
    totalImages,
    percent: 2,
    cancellable: true,
  });
  await yieldToEventLoop();

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(sanitizePdfFilename(options.outputName).replace(/\.pdf$/i, ''));
  pdfDoc.setCreator('AHADEX Tools');
  pdfDoc.setProducer('AHADEX Image to PDF Converter');

  const pageSummaries: PdfPageSummary[] = [];
  let inputTotalBytes = 0;

  for (let idx = 0; idx < totalImages; idx++) {
    throwIfAborted(options.signal);
    const item = items[idx];
    const currentNumber = idx + 1;

    options.onProgress?.({
      stage: 'validating',
      message: `Validating image ${currentNumber} of ${totalImages} (${item.name})...`,
      currentIndex: currentNumber,
      totalImages,
      percent: Math.round((idx / totalImages) * 80) + 3,
      cancellable: true,
    });

    const bytes = await item.readBytes();
    throwIfAborted(options.signal);
    inputTotalBytes += bytes.byteLength;

    const verifiedMime = validateImageBuffer(bytes, item.name);
    validateImageDimensions(item.width, item.height, item.name);

    options.onProgress?.({
      stage: 'processing-image',
      message: `Processing image ${currentNumber} of ${totalImages} (${item.name})...`,
      currentIndex: currentNumber,
      totalImages,
      percent: Math.round(((idx + 0.35) / totalImages) * 80) + 3,
      cancellable: true,
    });
    await yieldToEventLoop();
    throwIfAborted(options.signal);

    const pageDims = resolvePageDimensions(
      config.pageSize,
      config.orientation,
      item.width,
      item.height,
      config.margin,
    );
    const placement = resolveImagePlacement(
      pageDims.widthPt,
      pageDims.heightPt,
      marginPt,
      item.width,
      item.height,
      config.fitMode,
    );

    const prepared = await prepareImage({
      bytes,
      mime: verifiedMime,
      fileName: item.name,
      placement,
      backgroundHex: bg.hex,
    });
    throwIfAborted(options.signal);

    options.onProgress?.({
      stage: 'embedding',
      message: `Embedding image ${currentNumber} of ${totalImages} into PDF...`,
      currentIndex: currentNumber,
      totalImages,
      percent: Math.round(((idx + 0.75) / totalImages) * 80) + 3,
      cancellable: true,
    });

    let embeddedImage;
    try {
      embeddedImage =
        prepared.format === 'jpg'
          ? await pdfDoc.embedJpg(prepared.bytes)
          : await pdfDoc.embedPng(prepared.bytes);
    } catch (err) {
      throw new ImageToPdfError(
        `Could not embed "${item.name}" into the PDF document.`,
        'embedding-failed',
        { cause: err },
      );
    }

    const page = pdfDoc.addPage([pageDims.widthPt, pageDims.heightPt]);
    if (bg.hex !== '#ffffff') {
      page.drawRectangle({
        x: 0,
        y: 0,
        width: pageDims.widthPt,
        height: pageDims.heightPt,
        color: rgb(bg.r, bg.g, bg.b),
      });
    }

    page.drawImage(embeddedImage, {
      x: placement.xPt,
      y: placement.yPt,
      width: placement.drawWidthPt,
      height: placement.drawHeightPt,
    });

    pageSummaries.push({
      pageNumber: currentNumber,
      sourceName: item.name,
      widthPt: pageDims.widthPt,
      heightPt: pageDims.heightPt,
      orientation: pageDims.orientation,
    });
  }

  throwIfAborted(options.signal);
  // Final PDF binary serialization via pdf-lib is atomic and cannot report exact sub-percentages.
  options.onProgress?.({
    stage: 'generating',
    message: 'Generating PDF document...',
    totalImages,
    percent: null,
    cancellable: false,
  });
  await yieldToEventLoop();

  let pdfBytes: Uint8Array;
  try {
    pdfBytes = await pdfDoc.save({
      useObjectStreams: true,
      addDefaultPage: false,
      objectsPerTick: 50,
    });
  } catch (err) {
    throw new ImageToPdfError(
      'Failed while serializing the PDF file. Try reducing the batch size or image resolution.',
      'pdf-generation-failed',
      { cause: err },
    );
  }

  options.onProgress?.({
    stage: 'finalizing',
    message: 'Finalizing PDF and verifying structure...',
    totalImages,
    percent: null,
    cancellable: false,
  });

  if (!isValidPdfSignature(pdfBytes)) {
    throw new ImageToPdfError(
      'Generated PDF output failed header validation.',
      'pdf-generation-failed',
    );
  }

  options.onProgress?.({
    stage: 'ready',
    message: 'Preparing download...',
    totalImages,
    percent: 100,
    cancellable: false,
  });

  return {
    bytes: pdfBytes,
    outputName: sanitizePdfFilename(options.outputName),
    pageCount: pageSummaries.length,
    inputTotalBytes,
    outputSize: pdfBytes.byteLength,
    durationMs: Math.max(1, Math.round(performance.now() - startedAt)),
    pageSummaries,
  };
}
