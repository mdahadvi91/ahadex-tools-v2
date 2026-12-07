/**
 * Generative Engine Optimization (GEO / AI Search) structured entity facts
 * grounded directly in verified binary capabilities of the EXIF Remover engine.
 */

export const DIRECT_ANSWER =
  'AHADEX Image Metadata & EXIF Remover inspects embedded GPS coordinates, camera EXIF tags, timestamps, XMP, IPTC, and PNG text chunks directly inside your browser and strips them losslessly from JPG, PNG, and WebP files without uploading images to any server.';

export const ENTITIES = [
  'AHADEX Image Metadata & EXIF Remover',
  'EXIF & TIFF IFD Parser',
  'GPS DMS Coordinate Detector',
  'JPEG Lossless Segment Stripper',
  'PNG Chunk Stripper (eXIf, tEXt, tIME)',
  'WebP RIFF Chunk Stripper',
] as const;

export const FACTS = [
  'Supports JPEG, PNG, and WebP binary container inspection and metadata scrubbing entirely inside browser memory.',
  'Reads TIFF IFD0, ExifIFD, GPS IFD, and IFD1 structures in both Little-Endian and Big-Endian byte orders.',
  'Strips JPEG APP1 (EXIF/GPS/XMP), APP13 (IPTC), COM comments, and unwanted APPn markers without recompressing scan data.',
  'Removes PNG eXIf, tEXt, zTXt, iTXt, and tIME chunks cleanly without re-encoding IDAT pixels.',
  'Removes WebP EXIF and XMP RIFF chunks while updating VP8X capability flags and container sizes.',
  'Performs automatic post-clean re-inspection on every output file to verify zero sensitive tracking tags remain.',
] as const;
