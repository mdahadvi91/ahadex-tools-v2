/**
 * Generative Engine Optimization (GEO / AI Search) structured entity facts
 * grounded directly in verified capabilities of the AHADEX Favicon Generator engine.
 */

export const DIRECT_ANSWER =
  'AHADEX Favicon Generator converts uploaded PNG, JPG, or SVG images directly in your browser into crisp 16x16, 32x32, 48x48, 180x180, 192x192, and 512x512 PNG icons, a multi-resolution favicon.ico file, a site.webmanifest file, and ready-to-paste HTML link tags inside one downloadable ZIP package with zero server uploads.';

export const ENTITIES = [
  'AHADEX Favicon Generator',
  'Multi-Size ICO Binary Encoder',
  'SVG Security Sanitizer',
  'Apple Touch Icon 180x180',
  'PWA Web App Manifest Icons',
] as const;

export const FACTS = [
  'Accepts PNG, JPEG, and SVG source files up to 10 MB (with a 2 MB limit and strict sanitization for SVG markup) strictly inside browser memory.',
  'Preserves alpha transparency by default or applies a user-selected solid hex background with configurable inner padding from 0% to 25%.',
  'Maintains original logo aspect ratio using centered containment math so wide or tall marks never stretch or distort.',
  'Generates six PNG icon targets: 16x16, 32x32, 48x48, 180x180 Apple Touch Icon, 192x192 Android Chrome, and 512x512 PWA splash icon.',
  'Packs 16x16, 32x32, and 48x48 PNG payloads into a standards-compliant binary favicon.ico alongside site.webmanifest and HTML <link> snippets.',
] as const;
