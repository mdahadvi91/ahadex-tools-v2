/**
 * Safely serializes structured data for inline `<script type="application/ld+json">` tags
 * by escaping `<` characters so text cannot break out of the script element (`</script>`).
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
