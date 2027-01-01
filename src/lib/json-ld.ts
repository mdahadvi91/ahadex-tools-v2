/**
 * Safely serializes structured data for inline `<script type="application/ld+json">` tags
 * by escaping `<`, `>`, `&`, and line separators so text cannot break out of the script
 * element or trigger legacy parser edge cases.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
