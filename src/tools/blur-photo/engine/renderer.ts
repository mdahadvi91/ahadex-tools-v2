/**
 * Browser Canvas compositor, interactive overlay guide renderer (AI target ovals,
 * active mask boundaries, and Photoshop-style mobile touch magnifier loupe),
 * and full-resolution flattened export.
 */

import {
  buildRedactedFileName,
  BlurPhotoError,
  MAX_CANVAS_PIXELS,
  MAX_IMAGE_BYTES,
  type BlurExportFormat,
  type BlurExportResult,
  type DetectedTarget,
  type RedactionRegion,
} from '../types';
import { applyRedactionsToPixels } from './effects';
import { computeRegionBounds, polygonBoundingBox } from './geometry';

const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

export function validateImageMagicBytes(bytes: Uint8Array): void {
  if (!bytes || bytes.length === 0) {
    throw new BlurPhotoError('EMPTY_FILE', 'The selected file is empty (0 bytes).');
  }
  if (bytes.length > MAX_IMAGE_BYTES) {
    throw new BlurPhotoError(
      'FILE_TOO_LARGE',
      'Image exceeds the 25 MB per-file local processing limit.',
    );
  }

  const isJpeg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng = bytes.length >= 8 && PNG_SIG.every((b, idx) => bytes[idx] === b);
  const isWebp =
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50;

  if (!isJpeg && !isPng && !isWebp) {
    throw new BlurPhotoError(
      'UNSUPPORTED_FORMAT',
      'Unsupported file header. Please upload a valid JPEG, PNG, or WebP photo.',
    );
  }
}

export function drawRedactedImageToCanvas(
  canvas: HTMLCanvasElement,
  sourceImage: HTMLImageElement | ImageBitmap,
  regions: readonly RedactionRegion[],
  selectedRegionId: string | null,
  drawSelectionGuides: boolean,
  detectedTargets: readonly DetectedTarget[] = [],
  faceTagLabel = 'Face',
  seamlessMode = false,
): void {
  const width =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalWidth : sourceImage.width;
  const height =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalHeight : sourceImage.height;

  if (width <= 0 || height <= 0 || width * height > MAX_CANVAS_PIXELS) {
    throw new BlurPhotoError('CANVAS_LIMIT', 'Image dimensions exceed safe browser memory limits.');
  }

  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(sourceImage, 0, 0, width, height);

  if (regions.length > 0) {
    const imageData = ctx.getImageData(0, 0, width, height);
    applyRedactionsToPixels(imageData.data, width, height, regions);
    ctx.putImageData(imageData, 0, 0);
  }

  if (!drawSelectionGuides) return;

  const strokeScale = Math.max(1, Math.round(Math.max(width, height) / 480));

  // 1. Draw interactive AI suggestion outlines ONLY for faces not yet masked
  if (detectedTargets.length > 0) {
    const coveredIds = new Set(regions.map((r) => r.sourceTargetId).filter(Boolean));
    for (let i = 0; i < detectedTargets.length; i++) {
      const target = detectedTargets[i];
      if (coveredIds.has(target.id)) continue;

      ctx.save();
      ctx.lineWidth = 2 * strokeScale;
      ctx.strokeStyle = '#0284c7';
      ctx.fillStyle = 'rgba(14, 165, 233, 0.08)';
      ctx.setLineDash([6 * strokeScale, 4 * strokeScale]);

      if (target.faceOval && target.faceOval.length >= 3) {
        ctx.beginPath();
        ctx.moveTo(target.faceOval[0].x, target.faceOval[0].y);
        for (let k = 1; k < target.faceOval.length; k++) {
          ctx.lineTo(target.faceOval[k].x, target.faceOval[k].y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const box = polygonBoundingBox(target.faceOval, width, height);
        const pillH = 20 * strokeScale;
        const label = `${faceTagLabel} #${i + 1}`;
        ctx.setLineDash([]);
        ctx.font = `bold ${11 * strokeScale}px sans-serif`;
        const textW = ctx.measureText(label).width + 12 * strokeScale;
        const pillY = Math.max(2, box.y - pillH - 4 * strokeScale);
        ctx.fillStyle = 'rgba(2, 132, 199, 0.92)';
        ctx.fillRect(box.x, pillY, textW, pillH);
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, box.x + 6 * strokeScale, pillY + pillH / 2);
      } else {
        ctx.strokeRect(target.x, target.y, target.width, target.height);
        ctx.fillRect(target.x, target.y, target.width, target.height);
      }

      ctx.restore();
    }
  }

  // 2. Draw active redaction region frames & index badges
  for (let i = 0; i < regions.length; i++) {
    const region = regions[i];
    const isSelected = region.id === selectedRegionId;
    if (seamlessMode && !isSelected) continue;
    if (seamlessMode && region.shape !== 'rect' && region.shape !== 'ellipse') continue;
    const bounds = computeRegionBounds(region, width, height);

    ctx.save();
    if (seamlessMode) {
      // Hairline Photoshop selection guide (corner resize handles rendered cleanly as crisp DOM overlay)
      ctx.lineWidth = Math.max(1.5, 1.5 * strokeScale);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.92)';
      ctx.setLineDash([5 * strokeScale, 4 * strokeScale]);
      if (region.shape === 'ellipse') {
        ctx.beginPath();
        ctx.ellipse(
          region.x + region.width / 2,
          region.y + region.height / 2,
          region.width / 2,
          region.height / 2,
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      } else {
        ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
      }
      ctx.restore();
      continue;
    }

    ctx.lineWidth = (isSelected ? 3 : 2) * strokeScale;
    ctx.strokeStyle = isSelected ? '#d97706' : 'rgba(255, 255, 255, 0.92)';
    if (!isSelected) {
      ctx.setLineDash([6 * strokeScale, 4 * strokeScale]);
    }

    if (region.shape === 'ellipse') {
      ctx.beginPath();
      ctx.ellipse(
        region.x + region.width / 2,
        region.y + region.height / 2,
        region.width / 2,
        region.height / 2,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    } else if (region.shape === 'polygon' && region.points && region.points.length >= 3) {
      ctx.beginPath();
      ctx.moveTo(region.points[0].x, region.points[0].y);
      for (let k = 1; k < region.points.length; k++) {
        ctx.lineTo(region.points[k].x, region.points[k].y);
      }
      ctx.closePath();
      ctx.stroke();
    } else {
      ctx.strokeRect(bounds.x, bounds.y, bounds.width, bounds.height);
    }

    const tagSize = 18 * strokeScale;
    ctx.fillStyle = isSelected ? '#d97706' : '#0f172a';
    ctx.fillRect(bounds.x, bounds.y, tagSize, tagSize);
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${11 * strokeScale}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(i + 1), bounds.x + tagSize / 2, bounds.y + tagSize / 2);
    ctx.restore();
  }
}

/**
 * Draws a Photoshop-style magnified circular loupe preview showing the exact cursor pixel area
 * while dragging with mouse or finger on mobile.
 */
export function drawMagnifierLoupe(
  loupeCanvas: HTMLCanvasElement,
  mainCanvas: HTMLCanvasElement,
  focusX: number,
  focusY: number,
  zoomFactor = 2.4,
): void {
  const ctx = loupeCanvas.getContext('2d');
  if (!ctx || mainCanvas.width <= 0 || mainCanvas.height <= 0) return;

  const size = loupeCanvas.width;
  const sampleSpan = Math.max(
    24,
    Math.min(mainCanvas.width, mainCanvas.height) / (2.5 * zoomFactor),
  );
  const sx = Math.max(0, Math.min(mainCanvas.width - sampleSpan, focusX - sampleSpan / 2));
  const sy = Math.max(0, Math.min(mainCanvas.height - sampleSpan, focusY - sampleSpan / 2));

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(mainCanvas, sx, sy, sampleSpan, sampleSpan, 0, 0, size, size);

  // Subtle Photoshop-style center crosshair
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.9)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(size / 2 - 10, size / 2);
  ctx.lineTo(size / 2 + 10, size / 2);
  ctx.moveTo(size / 2, size / 2 - 10);
  ctx.lineTo(size / 2, size / 2 + 10);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 1.5, 0, Math.PI * 2);
  ctx.stroke();
}

export async function exportRedactedImage(params: {
  sourceImage: HTMLImageElement | ImageBitmap;
  regions: readonly RedactionRegion[];
  originalFileName: string;
  inputBytes: number;
  format: BlurExportFormat;
  quality: number;
}): Promise<BlurExportResult> {
  const { sourceImage, regions, originalFileName, inputBytes, format, quality } = params;
  const width =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalWidth : sourceImage.width;
  const height =
    sourceImage instanceof HTMLImageElement ? sourceImage.naturalHeight : sourceImage.height;

  const offscreen = document.createElement('canvas');
  try {
    drawRedactedImageToCanvas(offscreen, sourceImage, regions, null, false);

    const blob = await new Promise<Blob | null>((resolve) => {
      offscreen.toBlob((res) => resolve(res), format, quality);
    });

    if (!blob) {
      throw new BlurPhotoError('CANVAS_LIMIT', 'Could not encode cleaned image output.');
    }

    return {
      blob,
      fileName: buildRedactedFileName(originalFileName, format),
      mime: format,
      width,
      height,
      inputBytes,
      outputBytes: blob.size,
      regionCount: regions.length,
    };
  } finally {
    offscreen.width = 0;
    offscreen.height = 0;
  }
}

interface NativeFaceDetectorResult {
  boundingBox: { x: number; y: number; width: number; height: number };
}

interface WindowWithFaceDetector {
  FaceDetector?: new (opts?: { fastMode?: boolean; maxDetectedFaces?: number }) => {
    detect: (src: CanvasImageSource) => Promise<NativeFaceDetectorResult[]>;
  };
}

export function isNativeFaceDetectorSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof (window as unknown as WindowWithFaceDetector).FaceDetector === 'function'
  );
}

export async function detectNativeFaceBoxes(
  sourceImage: HTMLImageElement | ImageBitmap,
): Promise<Array<{ x: number; y: number; width: number; height: number }>> {
  if (!isNativeFaceDetectorSupported()) return [];
  try {
    const Detector = (window as unknown as WindowWithFaceDetector).FaceDetector!;
    const detector = new Detector({ fastMode: false, maxDetectedFaces: 24 });
    const detected = await detector.detect(sourceImage);
    return detected
      .filter((d) => d.boundingBox.width > 4 && d.boundingBox.height > 4)
      .map((d) => ({
        x: Math.round(d.boundingBox.x),
        y: Math.round(d.boundingBox.y),
        width: Math.round(d.boundingBox.width),
        height: Math.round(d.boundingBox.height),
      }));
  } catch {
    return [];
  }
}
