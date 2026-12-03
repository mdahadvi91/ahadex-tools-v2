/**
 * Public engine entry point for AHADEX Image to PDF Converter.
 */

export {
  DEFAULT_CONVERSION_CONFIG,
  getMarginPoints,
  normalizeBackgroundHex,
  pixelsToPdfPoints,
  resolveImagePlacement,
  resolvePageDimensions,
} from './layout';
export {
  generatePdfFromImages,
  isValidPdfSignature,
  type PdfGenerationOptions,
  type PdfImageSourceItem,
} from './pdf-generator';
export { prepareImageForPdf, probeImageDimensions, readJpegExifOrientation } from './rasterize';
export {
  ALLOWED_MIME_TYPES,
  MAX_DIMENSION_PX,
  MAX_FILES_PER_BATCH,
  MAX_IMAGE_BYTES,
  MAX_PIXEL_COUNT,
  MAX_TOTAL_BATCH_BYTES,
  detectImageMagicMime,
  extractFileExtension,
  isDuplicateImageMeta,
  isSupportedMime,
  sanitizePdfFilename,
  validateBatchCapacity,
  validateImageBuffer,
  validateImageDimensions,
  validateImageFileMeta,
} from './validation';
