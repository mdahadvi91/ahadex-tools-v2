/**
 * Local bundled portrait assets for AHADEX CV Builder demo profiles & templates.
 * Zero external image URLs — all assets resolve from verified local Vite imports.
 */

import creativePortrait from '../../../assets/images/cv_portrait_creative_1796247038742.jpg';
import executivePortrait from '../../../assets/images/cv_portrait_executive_1796247040320.jpg';
import healthcarePortrait from '../../../assets/images/cv_portrait_healthcare_1796247039518.jpg';
import tradesPortrait from '../../../assets/images/cv_portrait_trades_1796247039118.jpg';
import type { CvDemoPortraitKey } from '../types';

export const DEMO_PORTRAITS: Record<CvDemoPortraitKey, string> = {
  trades: tradesPortrait,
  creative: creativePortrait,
  healthcare: healthcarePortrait,
  executive: executivePortrait,
};

export function resolvePortraitDisplaySrc(
  photoDataUrl: string | null | undefined,
  fallbackKey: CvDemoPortraitKey = 'executive',
): string | null {
  if (!photoDataUrl) {
    return null;
  }
  if (photoDataUrl.startsWith('data:image/')) {
    return photoDataUrl;
  }
  if (photoDataUrl.startsWith('demo:')) {
    const key = photoDataUrl.slice(5) as CvDemoPortraitKey;
    return DEMO_PORTRAITS[key] ?? DEMO_PORTRAITS[fallbackKey];
  }
  return null;
}

export interface PortraitCropOptions {
  readonly offsetX?: number;
  readonly offsetY?: number;
  readonly zoom?: number;
}

export function getPortraitTransformStyle(opts: PortraitCropOptions = {}): {
  transform: string | undefined;
} {
  const ox = Math.max(-50, Math.min(50, opts.offsetX ?? 0));
  const oy = Math.max(-50, Math.min(50, opts.offsetY ?? 0));
  const rawZoom = Math.max(1, Math.min(2, opts.zoom ?? 1));
  const effectiveScale = ox !== 0 || oy !== 0 ? Math.max(rawZoom, 1.25) : rawZoom;
  if (ox === 0 && oy === 0 && effectiveScale === 1) {
    return { transform: undefined };
  }
  return {
    transform: `translate(${ox * 0.5}%, ${oy * 0.5}%) scale(${effectiveScale})`,
  };
}

/**
 * Renders any local asset URL or base64 data URL into cropped/zoomed square JPEG bytes
 * inside HTML5 Canvas without network requests, preserving user photo adjustments in PDFs.
 */
export async function cropPortraitToJpegBytes(
  assetUrl: string,
  opts: PortraitCropOptions = {},
): Promise<{ bytes: Uint8Array; mime: 'image/jpeg' } | null> {
  if (typeof document === 'undefined' || !assetUrl) {
    return null;
  }
  const ox = Math.max(-50, Math.min(50, opts.offsetX ?? 0));
  const oy = Math.max(-50, Math.min(50, opts.offsetY ?? 0));
  const rawZoom = Math.max(1, Math.min(2, opts.zoom ?? 1));
  const effectiveScale = ox !== 0 || oy !== 0 ? Math.max(rawZoom, 1.25) : rawZoom;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let canvas: HTMLCanvasElement | null = null;
      const cleanupCanvas = () => {
        if (canvas) {
          canvas.width = 0;
          canvas.height = 0;
          canvas = null;
        }
      };
      try {
        const targetSize = 320;
        canvas = document.createElement('canvas');
        canvas.width = targetSize;
        canvas.height = targetSize;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          cleanupCanvas();
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetSize, targetSize);

        const natW = img.naturalWidth || targetSize;
        const natH = img.naturalHeight || targetSize;
        const ratio = natW / natH;
        const baseW = ratio >= 1 ? targetSize * ratio : targetSize;
        const baseH = ratio >= 1 ? targetSize : targetSize / ratio;

        ctx.save();
        ctx.translate(
          targetSize / 2 + (ox * 0.5 * targetSize) / 100,
          targetSize / 2 + (oy * 0.5 * targetSize) / 100,
        );
        ctx.scale(effectiveScale, effectiveScale);
        ctx.drawImage(img, -baseW / 2, -baseH / 2, baseW, baseH);
        ctx.restore();

        canvas.toBlob(
          async (blob) => {
            try {
              if (!blob) {
                resolve(null);
                return;
              }
              const buf = await blob.arrayBuffer();
              resolve({ bytes: new Uint8Array(buf), mime: 'image/jpeg' });
            } finally {
              cleanupCanvas();
            }
          },
          'image/jpeg',
          0.88,
        );
      } catch {
        cleanupCanvas();
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = assetUrl;
  });
}

/**
 * Converts a local bundled demo portrait URL into JPEG bytes via HTMLImageElement + Canvas
 * without making any network fetch calls, so exported PDFs stay 100% local and embeddable.
 */
export async function renderLocalAssetUrlToJpegBytes(
  assetUrl: string,
): Promise<{ bytes: Uint8Array; mime: 'image/jpeg' } | null> {
  return cropPortraitToJpegBytes(assetUrl);
}
