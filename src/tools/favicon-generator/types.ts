/**
 * Shared types, target icon sizes, and safety boundaries for AHADEX Favicon Generator.
 */

export const FAVICON_SIZES = [16, 32, 48, 180, 192, 512] as const;
export type FaviconSize = (typeof FAVICON_SIZES)[number];

export const ICO_EMBEDDED_SIZES = [16, 32, 48] as const;

export const FAVICON_FILE_SPECS: ReadonlyArray<{
  readonly size: FaviconSize;
  readonly fileName: string;
  readonly role: 'browser' | 'apple' | 'pwa';
}> = [
  { size: 16, fileName: 'favicon-16x16.png', role: 'browser' },
  { size: 32, fileName: 'favicon-32x32.png', role: 'browser' },
  { size: 48, fileName: 'favicon-48x48.png', role: 'browser' },
  { size: 180, fileName: 'apple-touch-icon.png', role: 'apple' },
  { size: 192, fileName: 'android-chrome-192x192.png', role: 'pwa' },
  { size: 512, fileName: 'android-chrome-512x512.png', role: 'pwa' },
];

export type BackgroundMode = 'transparent' | 'solid';

export interface FaviconGeneratorOptions {
  readonly backgroundMode: BackgroundMode;
  readonly backgroundColor: string;
  readonly paddingPercent: number;
}

export const DEFAULT_FAVICON_OPTIONS: FaviconGeneratorOptions = {
  backgroundMode: 'transparent',
  backgroundColor: '#ffffff',
  paddingPercent: 0,
};

export type SupportedSourceFormat = 'png' | 'jpeg' | 'svg';

export interface ValidatedSourceImage {
  readonly format: SupportedSourceFormat;
  readonly mime: string;
  readonly bytes: Uint8Array;
  readonly sanitizedSvg?: string;
}

export interface GeneratedPngAsset {
  readonly size: FaviconSize;
  readonly fileName: string;
  readonly role: 'browser' | 'apple' | 'pwa';
  readonly bytes: Uint8Array;
  readonly blob: Blob;
  readonly previewUrl: string;
}

export interface GeneratedFaviconPack {
  readonly sourceWidth: number;
  readonly sourceHeight: number;
  readonly sourceFormat: SupportedSourceFormat;
  readonly pngAssets: readonly GeneratedPngAsset[];
  readonly icoBytes: Uint8Array;
  readonly icoBlob: Blob;
  readonly htmlSnippet: string;
  readonly webManifestText: string;
  readonly zipBlob: Blob;
}

export type FaviconErrorCode =
  | 'EMPTY_FILE'
  | 'FILE_TOO_LARGE'
  | 'UNSUPPORTED_FORMAT'
  | 'INVALID_IMAGE_HEADER'
  | 'UNSAFE_SVG'
  | 'DIMENSIONS_TOO_LARGE'
  | 'DECODE_FAILED';

export class FaviconEngineError extends Error {
  readonly code: FaviconErrorCode;

  constructor(code: FaviconErrorCode, message: string) {
    super(message);
    this.name = 'FaviconEngineError';
    this.code = code;
  }
}

export const MAX_FAVICON_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_SVG_FILE_BYTES = 2 * 1024 * 1024;
export const MAX_FAVICON_DIMENSION = 8192;
export const MAX_FAVICON_PIXELS = 25_000_000;
export const MAX_PADDING_PERCENT = 25;

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
