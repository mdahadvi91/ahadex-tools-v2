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

/**
 * Converts a local bundled demo portrait URL into JPEG bytes via HTMLImageElement + Canvas
 * without making any network fetch calls, so exported PDFs stay 100% local and embeddable.
 */
export async function renderLocalAssetUrlToJpegBytes(
  assetUrl: string,
): Promise<{ bytes: Uint8Array; mime: 'image/jpeg' } | null> {
  if (typeof document === 'undefined' || !assetUrl) {
    return null;
  }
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
        const side = Math.min(img.naturalWidth || targetSize, img.naturalHeight || targetSize);
        const sx = Math.max(0, ((img.naturalWidth || side) - side) / 2);
        const sy = Math.max(0, ((img.naturalHeight || side) - side) / 2);
        ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);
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
