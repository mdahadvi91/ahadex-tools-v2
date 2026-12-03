/**
 * Generative Engine Optimization (GEO / AEO) structured facts & entity descriptors.
 */

export const DIRECT_ANSWER =
  'AHADEX Image to PDF Converter combines up to 50 JPG, JPEG, PNG, or WebP images into a single ordered PDF file directly inside your browser with zero server uploads, supporting A4, Letter, Legal, Fit to Image, margins, orientation, and background color options.';

export const ENTITIES = [
  { name: 'Image to PDF Converter', type: 'SoftwareApplication' },
  { name: 'AHADEX Tools', type: 'Organization' },
  { name: 'pdf-lib', type: 'SoftwareLibrary' },
  { name: 'Portable Document Format (PDF)', type: 'DigitalDocument' },
] as const;

export const FACTS = [
  'Supports JPG, JPEG, PNG, and WebP images up to 20 MB per file and 50 images (200 MB) per batch.',
  'Generates genuine multi-page PDF documents locally via pdf-lib without external server uploads.',
  'Supports A4 (595.28×841.89 pt), Letter (612×792 pt), Legal (612×1008 pt), and Fit to Image page sizing.',
  'Honors JPEG EXIF camera orientation and composites transparent PNG/WebP areas onto the selected background color.',
] as const;
