/**
 * Shared TypeScript types, safety limits, and filename helpers for Privacy Photo Blur & Redact.
 */

export type RedactionEffect = 'blur' | 'pixelate' | 'solid';

export type RedactionShape = 'rect' | 'ellipse' | 'brush' | 'polygon' | 'bitmap';

export type InteractionMode = 'smart-click' | 'manual';

export type BlurExportFormat = 'image/png' | 'image/jpeg' | 'image/webp';

export interface BrushPoint {
  readonly x: number;
  readonly y: number;
}

export interface RegionAlphaMask {
  readonly width: number;
  readonly height: number;
  /** Row-major 0..255 opacity mask covering (x..x+width, y..y+height). */
  readonly data: Uint8Array;
}

export interface RedactionRegion {
  readonly id: string;
  readonly label: string;
  readonly shape: RedactionShape;
  readonly effect: RedactionEffect;
  /** Intensity 1..100 controlling blur radius or mosaic block size. */
  readonly strength: number;
  readonly solidColor: string;
  /** Normalized image coordinates in pixels. */
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** Freehand brush path or closed polygon perimeter points in image pixels. */
  readonly points?: readonly BrushPoint[];
  readonly brushRadius?: number;
  /** Local pixel mask (used when shape === 'bitmap' from Smart Click object isolation). */
  readonly maskBitmap?: RegionAlphaMask;
  /** Optional target identifier when generated from a detected face target. */
  readonly sourceTargetId?: string;
}

export interface DetectedTarget {
  readonly id: string;
  readonly kind: 'face' | 'subject';
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly confidence: number;
  /** Tight facial oval polygon excluding hair & background (when Face Mesh succeeds). */
  readonly faceOval?: readonly BrushPoint[];
  readonly keypoints?: readonly BrushPoint[];
}

export interface PhotoAnalysisSummary {
  readonly status: 'idle' | 'analyzing' | 'ready' | 'fallback';
  readonly category: 'portrait-faces' | 'mixed-scene' | 'general-object';
  readonly faceCount: number;
  readonly targets: readonly DetectedTarget[];
  readonly usedAiModel: boolean;
  readonly progressPercent?: number;
  readonly note?: string;
}

export interface BlurExportResult {
  readonly blob: Blob;
  readonly fileName: string;
  readonly mime: BlurExportFormat;
  readonly width: number;
  readonly height: number;
  readonly inputBytes: number;
  readonly outputBytes: number;
  readonly regionCount: number;
}

export const MAX_IMAGE_BYTES = 25 * 1024 * 1024; // 25 MB browser safety limit
export const MAX_CANVAS_PIXELS = 36_000_000; // Guard against decompression bombs

export class BlurPhotoError extends Error {
  readonly code: 'EMPTY_FILE' | 'FILE_TOO_LARGE' | 'UNSUPPORTED_FORMAT' | 'CANVAS_LIMIT';

  constructor(
    code: 'EMPTY_FILE' | 'FILE_TOO_LARGE' | 'UNSUPPORTED_FORMAT' | 'CANVAS_LIMIT',
    message: string,
  ) {
    super(message);
    this.name = 'BlurPhotoError';
    this.code = code;
  }
}

export function formatFileBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function buildRedactedFileName(originalName: string, mime: BlurExportFormat): string {
  const leaf = originalName.split(/[/\\]/).pop() ?? 'photo';
  const safeLeaf = leaf.replace(/^\.+/, '');
  const base = safeLeaf.replace(/\.[^.]+$/, '') || 'photo';
  const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
  return `${base}-redacted.${ext}`;
}
