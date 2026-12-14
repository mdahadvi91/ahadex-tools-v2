/**
 * Pure aspect-ratio-preserving geometry, Canvas resizing, HTML/manifest generators,
 * ZIP bundling (via shared zero-dep zip-store), and Object URL lifecycle helpers.
 */

import { buildZipBlob } from '../../../lib/zip-store';
import {
  DEFAULT_FAVICON_OPTIONS,
  FAVICON_FILE_SPECS,
  FaviconEngineError,
  ICO_EMBEDDED_SIZES,
  MAX_PADDING_PERCENT,
  type FaviconGeneratorOptions,
  type GeneratedFaviconPack,
  type GeneratedPngAsset,
  type ValidatedSourceImage,
} from '../types';
import { encodeIcoFromPngEntries } from './ico-encoder';
import { validateAndSanitizeSvgText } from './svg-sanitizer';
import { sanitizeHexColor, validateDecodedDimensions, validateFaviconBytes } from './validation';

export interface ContainRect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/**
 * Computes centered containment rectangle inside a square targetSize × targetSize
 * canvas while strictly preserving source aspect ratio and optional padding.
 */
export function computeContainRect(
  srcWidth: number,
  srcHeight: number,
  targetSize: number,
  paddingPercent = 0,
): ContainRect {
  const clampedPadding = Math.max(0, Math.min(MAX_PADDING_PERCENT, paddingPercent));
  const usableSize = Math.max(1, targetSize * (1 - (clampedPadding * 2) / 100));
  const scale = Math.min(usableSize / srcWidth, usableSize / srcHeight);
  const width = srcWidth * scale;
  const height = srcHeight * scale;
  const x = (targetSize - width) / 2;
  const y = (targetSize - height) / 2;
  return { x, y, width, height };
}

export function buildFaviconHtmlSnippet(): string {
  return [
    '<link rel="icon" href="/favicon.ico" sizes="any" />',
    '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />',
    '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />',
    '<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />',
    '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />',
    '<link rel="manifest" href="/site.webmanifest" />',
  ].join('\n');
}

export function buildSiteWebManifestJson(appName = 'Website'): string {
  return JSON.stringify(
    {
      name: appName,
      short_name: appName,
      icons: [
        {
          src: '/android-chrome-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: '/android-chrome-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
      ],
      theme_color: '#ffffff',
      background_color: '#ffffff',
      display: 'standalone',
    },
    null,
    2,
  );
}

export function revokeFaviconAssetUrls(urls: ReadonlyArray<string | undefined | null>): void {
  for (const url of urls) {
    if (url && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(url);
    }
  }
}

async function loadImageFromValidatedSource(
  source: ValidatedSourceImage,
): Promise<{ image: HTMLImageElement; width: number; height: number; cleanup: () => void }> {
  let blob: Blob;
  let intrinsicW = 0;
  let intrinsicH = 0;

  if (source.format === 'svg') {
    const svgInfo = validateAndSanitizeSvgText(
      source.sanitizedSvg ?? new TextDecoder().decode(source.bytes),
    );
    intrinsicW = svgInfo.width;
    intrinsicH = svgInfo.height;
    blob = new Blob([svgInfo.cleanSvg], { type: 'image/svg+xml' });
  } else {
    const copied = new Uint8Array(source.bytes.byteLength);
    copied.set(source.bytes);
    blob = new Blob([copied.buffer], { type: source.mime });
  }

  const objectUrl = URL.createObjectURL(blob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth || intrinsicW || 512;
      const h = img.naturalHeight || intrinsicH || 512;
      try {
        validateDecodedDimensions(w, h);
        resolve({
          image: img,
          width: w,
          height: h,
          cleanup: () => URL.revokeObjectURL(objectUrl),
        });
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(
        new FaviconEngineError(
          'DECODE_FAILED',
          'Browser could not decode the uploaded image file. The file may be corrupted.',
        ),
      );
    };
    img.src = objectUrl;
  });
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new FaviconEngineError('DECODE_FAILED', 'Canvas failed to encode PNG output.'));
        return;
      }
      resolve(blob);
    }, 'image/png');
  });
}

/**
 * Progressive step-down canvas renderer preserves crisp edges on 16x16 and 32x32 icons
 * while keeping transparent alpha channels intact when backgroundMode is 'transparent'.
 */
function renderSquarePngCanvas(
  sourceImage: CanvasImageSource,
  srcWidth: number,
  srcHeight: number,
  targetSize: number,
  options: FaviconGeneratorOptions,
): HTMLCanvasElement {
  // For SVG sources or large (>2x) raster downscaling, step down through an intermediate
  // 2x-4x canvas first so tiny 16px/32px favicons avoid harsh aliasing artifacts.
  const rect = computeContainRect(srcWidth, srcHeight, targetSize, options.paddingPercent);

  const canvas = document.createElement('canvas');
  canvas.width = targetSize;
  canvas.height = targetSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new FaviconEngineError(
      'DECODE_FAILED',
      '2D Canvas context is unavailable in this browser.',
    );
  }

  ctx.clearRect(0, 0, targetSize, targetSize);

  if (options.backgroundMode === 'solid') {
    ctx.fillStyle = sanitizeHexColor(options.backgroundColor, '#ffffff');
    ctx.fillRect(0, 0, targetSize, targetSize);
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (srcWidth > targetSize * 2 || srcHeight > targetSize * 2) {
    const intermediateSize = Math.min(1024, Math.max(targetSize * 2, 128));
    const midRect = computeContainRect(
      srcWidth,
      srcHeight,
      intermediateSize,
      options.paddingPercent,
    );
    const midCanvas = document.createElement('canvas');
    midCanvas.width = intermediateSize;
    midCanvas.height = intermediateSize;
    const midCtx = midCanvas.getContext('2d');
    if (midCtx) {
      midCtx.imageSmoothingEnabled = true;
      midCtx.imageSmoothingQuality = 'high';
      midCtx.drawImage(sourceImage, midRect.x, midRect.y, midRect.width, midRect.height);
      ctx.drawImage(
        midCanvas,
        0,
        0,
        intermediateSize,
        intermediateSize,
        0,
        0,
        targetSize,
        targetSize,
      );
      return canvas;
    }
  }

  ctx.drawImage(sourceImage, rect.x, rect.y, rect.width, rect.height);
  return canvas;
}

export async function generateFaviconPackFromFile(
  file: File,
  partialOptions: Partial<FaviconGeneratorOptions> = {},
  onProgress?: (percent: number) => void,
): Promise<GeneratedFaviconPack> {
  const options: FaviconGeneratorOptions = {
    ...DEFAULT_FAVICON_OPTIONS,
    ...partialOptions,
  };

  onProgress?.(5);
  const bytes = new Uint8Array(await file.arrayBuffer());
  const validated = validateFaviconBytes(bytes, file.name, file.type);

  onProgress?.(15);
  const loaded = await loadImageFromValidatedSource(validated);

  const createdPreviewUrls: string[] = [];
  try {
    const pngAssets: GeneratedPngAsset[] = [];

    for (let i = 0; i < FAVICON_FILE_SPECS.length; i++) {
      const spec = FAVICON_FILE_SPECS[i];
      const canvas = renderSquarePngCanvas(
        loaded.image,
        loaded.width,
        loaded.height,
        spec.size,
        options,
      );
      const blob = await canvasToPngBlob(canvas);
      const pngBytes = new Uint8Array(await blob.arrayBuffer());
      const previewUrl = URL.createObjectURL(blob);
      createdPreviewUrls.push(previewUrl);

      pngAssets.push({
        size: spec.size,
        fileName: spec.fileName,
        role: spec.role,
        bytes: pngBytes,
        blob,
        previewUrl,
      });

      onProgress?.(20 + Math.round(((i + 1) / FAVICON_FILE_SPECS.length) * 60));
    }

    const icoEntries = ICO_EMBEDDED_SIZES.map((targetSize) => {
      const asset = pngAssets.find((a) => a.size === targetSize);
      if (!asset) {
        throw new FaviconEngineError(
          'DECODE_FAILED',
          `Missing ${targetSize}x${targetSize} PNG for ICO.`,
        );
      }
      return { size: targetSize, pngBytes: asset.bytes };
    });

    const icoBytes = encodeIcoFromPngEntries(icoEntries);
    const icoCopy = new Uint8Array(icoBytes.byteLength);
    icoCopy.set(icoBytes);
    const icoBlob = new Blob([icoCopy.buffer], { type: 'image/x-icon' });

    const htmlSnippet = buildFaviconHtmlSnippet();
    const webManifestText = buildSiteWebManifestJson();

    onProgress?.(90);
    const zipEntries = [
      { fileName: 'favicon.ico', bytes: icoBytes },
      ...pngAssets.map((a) => ({ fileName: a.fileName, bytes: a.bytes })),
      { fileName: 'site.webmanifest', bytes: new TextEncoder().encode(webManifestText) },
      { fileName: 'favicon-tags.html', bytes: new TextEncoder().encode(`${htmlSnippet}\n`) },
    ];
    const zipBlob = buildZipBlob(zipEntries);
    onProgress?.(100);

    return {
      sourceWidth: loaded.width,
      sourceHeight: loaded.height,
      sourceFormat: validated.format,
      pngAssets,
      icoBytes,
      icoBlob,
      htmlSnippet,
      webManifestText,
      zipBlob,
    };
  } catch (err) {
    revokeFaviconAssetUrls(createdPreviewUrls);
    throw err;
  } finally {
    loaded.cleanup();
  }
}
