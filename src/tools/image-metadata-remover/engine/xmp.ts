/**
 * Shared text sanitization helpers for XMP packets and Photoshop IPTC resource blocks.
 */

import type { ExtractedMetadataTag } from '../types';

const utf8Decoder = new TextDecoder('utf-8', { fatal: false });

interface XmpAttrSpec {
  readonly attr: string;
  readonly label: string;
  readonly category: ExtractedMetadataTag['category'];
  readonly sensitive: boolean;
  readonly attrRe: RegExp;
  readonly elemRe: RegExp;
}

function buildXmpSpec(
  attr: string,
  label: string,
  category: ExtractedMetadataTag['category'],
  sensitive: boolean,
): XmpAttrSpec {
  const attrEsc = attr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return {
    attr,
    label,
    category,
    sensitive,
    attrRe: new RegExp(`${attrEsc}\\s*=\\s*["']([^"']{1,160})["']`, 'i'),
    elemRe: new RegExp(`<${attrEsc}[^>]*>\\s*(?:<rdf:[^>]+>\\s*<rdf:li[^>]*>)?([^<]{1,160})`, 'i'),
  };
}

const XMP_ATTR_SPECS: readonly XmpAttrSpec[] = [
  buildXmpSpec('xmp:CreatorTool', 'Creator Tool (XMP)', 'software', true),
  buildXmpSpec('xmp:CreateDate', 'Create Date (XMP)', 'datetime', true),
  buildXmpSpec('xmp:ModifyDate', 'Modify Date (XMP)', 'datetime', true),
  buildXmpSpec('photoshop:City', 'City (XMP)', 'gps', true),
  buildXmpSpec('photoshop:Country', 'Country (XMP)', 'gps', true),
  buildXmpSpec('exif:GPSLatitude', 'GPS Latitude (XMP)', 'gps', true),
  buildXmpSpec('exif:GPSLongitude', 'GPS Longitude (XMP)', 'gps', true),
  buildXmpSpec('aux:Lens', 'Lens (XMP)', 'camera', true),
  buildXmpSpec('tiff:Make', 'Camera Make (XMP)', 'camera', true),
  buildXmpSpec('tiff:Model', 'Camera Model (XMP)', 'camera', true),
  buildXmpSpec('dc:creator', 'Author / Creator (XMP)', 'software', true),
  buildXmpSpec('dc:rights', 'Copyright / Rights (XMP)', 'software', true),
];

export function extractXmpTags(xmlBytes: Uint8Array, idPrefix: string): ExtractedMetadataTag[] {
  const raw = utf8Decoder.decode(xmlBytes);
  const tags: ExtractedMetadataTag[] = [];

  for (const spec of XMP_ATTR_SPECS) {
    const elemMatch = raw.match(spec.attrRe) ?? raw.match(spec.elemRe);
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
      return utf8Decoder.decode(bytes.subarray(0, maxLen)).replace(/\0.*$/s, '').trim();
    }
  }
  return out.trim();
}
