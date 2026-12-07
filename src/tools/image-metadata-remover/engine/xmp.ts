/**
 * Shared text sanitization helpers for XMP packets and Photoshop IPTC resource blocks.
 */

import type { ExtractedMetadataTag } from '../types';

export function extractXmpTags(xmlBytes: Uint8Array, idPrefix: string): ExtractedMetadataTag[] {
  const decoder = new TextDecoder('utf-8', { fatal: false });
  const raw = decoder.decode(xmlBytes);
  const tags: ExtractedMetadataTag[] = [];

  const interestingAttrs: ReadonlyArray<{
    attr: string;
    label: string;
    category: ExtractedMetadataTag['category'];
    sensitive: boolean;
  }> = [
    { attr: 'xmp:CreatorTool', label: 'Creator Tool (XMP)', category: 'software', sensitive: true },
    { attr: 'xmp:CreateDate', label: 'Create Date (XMP)', category: 'datetime', sensitive: true },
    { attr: 'xmp:ModifyDate', label: 'Modify Date (XMP)', category: 'datetime', sensitive: true },
    { attr: 'photoshop:City', label: 'City (XMP)', category: 'gps', sensitive: true },
    { attr: 'photoshop:Country', label: 'Country (XMP)', category: 'gps', sensitive: true },
    { attr: 'exif:GPSLatitude', label: 'GPS Latitude (XMP)', category: 'gps', sensitive: true },
    { attr: 'exif:GPSLongitude', label: 'GPS Longitude (XMP)', category: 'gps', sensitive: true },
    { attr: 'aux:Lens', label: 'Lens (XMP)', category: 'camera', sensitive: true },
    { attr: 'tiff:Make', label: 'Camera Make (XMP)', category: 'camera', sensitive: true },
    { attr: 'tiff:Model', label: 'Camera Model (XMP)', category: 'camera', sensitive: true },
    { attr: 'dc:creator', label: 'Author / Creator (XMP)', category: 'software', sensitive: true },
    { attr: 'dc:rights', label: 'Copyright / Rights (XMP)', category: 'software', sensitive: true },
  ];

  for (const spec of interestingAttrs) {
    const attrEsc = spec.attr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const attrMatch = raw.match(new RegExp(`${attrEsc}\\s*=\\s*["']([^"']{1,160})["']`, 'i'));
    const elemMatch =
      attrMatch ??
      raw.match(
        new RegExp(`<${attrEsc}[^>]*>\\s*(?:<rdf:[^>]+>\\s*<rdf:li[^>]*>)?([^<]{1,160})`, 'i'),
      );
    const val = elemMatch?.[1]?.trim();
    if (val) {
      tags.push({
        id: `${idPrefix}-${spec.attr}`,
        category: spec.category,
        source: 'XMP',
        key: spec.label,
        value: val,
        sensitive: spec.sensitive,
      });
    }
  }

  if (tags.length === 0 && raw.includes('xpacket')) {
    tags.push({
      id: `${idPrefix}-packet`,
      category: 'xmp-iptc',
      source: 'XMP',
      key: 'Adobe XMP Metadata Packet',
      value: `${xmlBytes.length} bytes`,
      sensitive: true,
    });
  }

  return tags;
}

export function decodeSafeAscii(bytes: Uint8Array, maxLen = 160): string {
  const len = Math.min(bytes.length, maxLen);
  let out = '';
  for (let i = 0; i < len; i++) {
    const code = bytes[i];
    if (code === 0) break;
    if (code >= 32 && code <= 126) {
      out += String.fromCharCode(code);
    } else if (code >= 128) {
      return new TextDecoder('utf-8', { fatal: false })
        .decode(bytes.subarray(0, maxLen))
        .replace(/\0.*$/s, '')
        .trim();
    }
  }
  return out.trim();
}
