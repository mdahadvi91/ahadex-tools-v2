/**
 * Domain types for AHADEX Image Metadata & EXIF Remover.
 */

export type SupportedImageFormat = 'jpeg' | 'png' | 'webp';

export type MetadataCategory =
  'gps' | 'camera' | 'datetime' | 'software' | 'xmp-iptc' | 'color-profile' | 'comment' | 'other';

export type MetadataSource =
  'EXIF' | 'GPS' | 'XMP' | 'IPTC' | 'ICC' | 'PNG-Chunk' | 'WebP-Chunk' | 'Comment';

export type PrivacyRiskLevel = 'high-gps' | 'medium-exif' | 'low-color-only' | 'clean';

export interface ExtractedMetadataTag {
  readonly id: string;
  readonly category: MetadataCategory;
  readonly source: MetadataSource;
  readonly key: string;
  readonly value: string;
  readonly sensitive: boolean;
}

export interface GpsSummary {
  readonly latitude: number;
  readonly longitude: number;
  readonly altitude?: number;
  readonly formatted: string;
}

export interface MetadataInspectionReport {
  readonly fileName: string;
  readonly format: SupportedImageFormat;
  readonly mime: 'image/jpeg' | 'image/png' | 'image/webp';
  readonly fileSize: number;
  readonly width?: number;
  readonly height?: number;
  readonly orientation?: number;
  readonly hasGps: boolean;
  readonly hasExif: boolean;
  readonly hasXmp: boolean;
  readonly hasIptc: boolean;
  readonly hasIccProfile: boolean;
  readonly hasThumbnail: boolean;
  readonly hasComments: boolean;
  readonly riskLevel: PrivacyRiskLevel;
  readonly gps: GpsSummary | null;
  readonly tags: readonly ExtractedMetadataTag[];
  readonly rawSegments: readonly string[];
}

export interface RemovalOptions {
  readonly preserveColorProfile: boolean;
  readonly autoBakeOrientation: boolean;
}

export type MetadataErrorCode =
  'EMPTY_FILE' | 'FILE_TOO_LARGE' | 'SVG_REJECTED' | 'UNSUPPORTED_FORMAT' | 'CORRUPT_HEADER';

export class MetadataEngineError extends Error {
  readonly code: MetadataErrorCode;

  constructor(code: MetadataErrorCode, message: string) {
    super(message);
    this.name = 'MetadataEngineError';
    this.code = code;
  }
}

export type CanvasOrientationBaker = (
  bytes: Uint8Array,
  mime: 'image/jpeg',
  orientation: number,
) => Promise<Uint8Array>;

export interface CleanedImageResult {
  readonly bytes: Uint8Array;
  readonly outputMime: 'image/jpeg' | 'image/png' | 'image/webp';
  readonly outputName: string;
  readonly inputSize: number;
  readonly outputSize: number;
  readonly removedTagCount: number;
  readonly sensitiveRemovedCount: number;
  readonly preservedColorProfile: boolean;
  readonly orientationBaked: boolean;
  readonly beforeReport: MetadataInspectionReport;
  readonly afterReport: MetadataInspectionReport;
}

export const MAX_IMAGE_BYTES = 25 * 1024 * 1024; // 25 MB per file
export const MAX_BATCH_IMAGES = 30;
export const MAX_BATCH_BYTES = 150 * 1024 * 1024; // 150 MB total

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function buildCleanFileName(fileName: string, format: SupportedImageFormat): string {
  const leaf = (fileName.split(/[/\\]/).pop() ?? '').replace(/^\.+/, '');
  const sanitized = leaf.replace(/[:*?"<>|]/g, '_').trim() || 'image';
  const base = sanitized.replace(/\.[^.]+$/, '') || 'image';
  const ext = format === 'jpeg' ? 'jpg' : format;
  return `${base}-clean.${ext}`;
}
