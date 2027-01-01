/**
 * Unified Image Metadata & EXIF inspection and removal engine.
 * Works purely client-side on binary ArrayBuffers/Uint8Arrays.
 */

import {
  buildCleanFileName,
  type CanvasOrientationBaker,
  type CleanedImageResult,
  type MetadataInspectionReport,
  type PrivacyRiskLevel,
  type RemovalOptions,
} from '../types';
import { inspectJpeg, stripJpegLossless } from './jpeg';
import { detectImageSignature } from './magic';
import { inspectPng, stripPngLossless } from './png';
import { inspectWebp, stripWebpLossless } from './webp';

function deriveRiskLevel(params: {
  hasGps: boolean;
  tags: readonly { sensitive: boolean; category: string }[];
}): PrivacyRiskLevel {
  if (params.hasGps) return 'high-gps';
  if (params.tags.some((t) => t.sensitive || t.category !== 'color-profile')) {
    return 'medium-exif';
  }
  if (params.tags.some((t) => t.category === 'color-profile')) {
    return 'low-color-only';
  }
  return 'clean';
}

function inspectImageMetadataInternal(
  bytes: Uint8Array,
  fileName = 'image',
  options?: { readonly skipJpegScanValidation?: boolean },
): MetadataInspectionReport {
  const sig = detectImageSignature(bytes);

  if (sig.format === 'jpeg') {
    const info = inspectJpeg(bytes, { skipScanValidation: options?.skipJpegScanValidation });
    return {
      fileName,
      format: 'jpeg',
      mime: 'image/jpeg',
      fileSize: bytes.length,
      width: info.width,
      height: info.height,
      orientation: info.orientation,
      hasGps: info.hasGps,
      hasExif: info.hasExif,
      hasXmp: info.hasXmp,
      hasIptc: info.hasIptc,
      hasIccProfile: info.hasIccProfile,
      hasThumbnail: info.hasThumbnail,
      hasComments: info.hasComments,
      riskLevel: deriveRiskLevel({ hasGps: info.hasGps, tags: info.tags }),
      gps: info.gps,
      tags: info.tags,
      rawSegments: info.rawSegments,
    };
  }

  if (sig.format === 'png') {
    const info = inspectPng(bytes);
    return {
      fileName,
      format: 'png',
      mime: 'image/png',
      fileSize: bytes.length,
      width: info.width,
      height: info.height,
      hasGps: info.hasGps,
      hasExif: info.hasExif,
      hasXmp: info.hasXmp,
      hasIptc: info.hasIptc,
      hasIccProfile: info.hasIccProfile,
      hasThumbnail: false,
      hasComments: info.hasComments,
      riskLevel: deriveRiskLevel({ hasGps: info.hasGps, tags: info.tags }),
      gps: info.gps,
      tags: info.tags,
      rawSegments: info.rawSegments,
    };
  }

  const info = inspectWebp(bytes);
  return {
    fileName,
    format: 'webp',
    mime: 'image/webp',
    fileSize: bytes.length,
    width: info.width,
    height: info.height,
    hasGps: info.hasGps,
    hasExif: info.hasExif,
    hasXmp: info.hasXmp,
    hasIptc: false,
    hasIccProfile: info.hasIccProfile,
    hasThumbnail: false,
    hasComments: false,
    riskLevel: deriveRiskLevel({ hasGps: info.hasGps, tags: info.tags }),
    gps: info.gps,
    tags: info.tags,
    rawSegments: info.rawSegments,
  };
}

export function inspectImageMetadata(
  bytes: Uint8Array,
  fileName = 'image',
): MetadataInspectionReport {
  return inspectImageMetadataInternal(bytes, fileName);
}

export async function stripImageMetadata(
  bytes: Uint8Array,
  fileName: string,
  options: RemovalOptions,
  canvasBaker?: CanvasOrientationBaker,
): Promise<CleanedImageResult> {
  const beforeReport = inspectImageMetadata(bytes, fileName);
  const outputName = buildCleanFileName(fileName, beforeReport.format);

  let cleanedBytes: Uint8Array;
  let orientationBaked = false;

  if (
    beforeReport.format === 'jpeg' &&
    options.autoBakeOrientation &&
    beforeReport.orientation !== undefined &&
    beforeReport.orientation > 1 &&
    canvasBaker
  ) {
    cleanedBytes = await canvasBaker(bytes, 'image/jpeg', beforeReport.orientation);
    // Run lossless strip on canvas output as well to ensure zero browser-injected segments remain
    cleanedBytes = stripJpegLossless(cleanedBytes, options.preserveColorProfile);
    orientationBaked = true;
  } else if (beforeReport.format === 'jpeg') {
    // `bytes` was already validated end-to-end by `beforeReport = inspectImageMetadata(...)`.
    cleanedBytes = stripJpegLossless(bytes, options.preserveColorProfile, {
      skipScanValidation: true,
    });
  } else if (beforeReport.format === 'png') {
    cleanedBytes = stripPngLossless(bytes, options.preserveColorProfile);
  } else {
    cleanedBytes = stripWebpLossless(bytes, options.preserveColorProfile);
  }

  const afterReport = inspectImageMetadataInternal(cleanedBytes, outputName, {
    skipJpegScanValidation: beforeReport.format === 'jpeg',
  });
  const beforeSensitive = beforeReport.tags.filter((t) => t.sensitive).length;
  const afterSensitive = afterReport.tags.filter((t) => t.sensitive).length;

  return {
    bytes: cleanedBytes,
    outputMime: beforeReport.mime,
    outputName,
    inputSize: bytes.length,
    outputSize: cleanedBytes.length,
    removedTagCount: Math.max(0, beforeReport.tags.length - afterReport.tags.length),
    sensitiveRemovedCount: Math.max(0, beforeSensitive - afterSensitive),
    preservedColorProfile: options.preserveColorProfile && afterReport.hasIccProfile,
    orientationBaked,
    beforeReport,
    afterReport,
  };
}

/**
 * Browser Canvas helper that bakes EXIF orientation into upright pixels
 * when a portrait smartphone photo carries EXIF Orientation 2..8.
 */
export async function browserBakeJpegOrientation(
  bytes: Uint8Array,
  mime: 'image/jpeg',
): Promise<Uint8Array> {
  if (typeof document === 'undefined' || typeof createImageBitmap === 'undefined') {
    return bytes;
  }
  const copied = new Uint8Array(bytes.byteLength);
  copied.set(bytes);
  const blob = new Blob([copied.buffer], { type: mime });
  const bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
  let canvas: HTMLCanvasElement | null = null;
  try {
    canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return bytes;
    ctx.drawImage(bitmap, 0, 0);
    const outBlob = await new Promise<Blob | null>((resolve) =>
      canvas!.toBlob((result) => resolve(result), 'image/jpeg', 0.94),
    );
    if (!outBlob) return bytes;
    return new Uint8Array(await outBlob.arrayBuffer());
  } finally {
    bitmap.close();
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }
}
