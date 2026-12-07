/**
 * Integration tests covering manifest, SEO metadata, localized JSON-LD,
 * SSR static rendering, multi-format cleaning + post-clean verification,
 * and genuine PKZIP archive creation + binary extraction CRC-32 integrity.
 */

import { describe, expect, it } from 'vitest';
import { render } from '../../../app/entry-server';
import { crc32, createZipArchiveBytes } from '../../../lib/zip-store';
import { inspectImageMetadata, stripImageMetadata } from '../engine';
import { manifest } from '../manifest';
import { buildSchema } from '../schema';
import { metadata as seo } from '../seo';
import { buildTestJpeg, buildTestPng, buildTestWebp } from './fixtures';

interface ExtractedZipFile {
  name: string;
  crc: number;
  bytes: Uint8Array;
}

function extractStoreZipAndVerifyCrcs(archive: Uint8Array): ExtractedZipFile[] {
  const dv = new DataView(archive.buffer, archive.byteOffset, archive.byteLength);
  let offset = 0;
  const files: ExtractedZipFile[] = [];

  while (offset + 30 <= archive.length) {
    const sig = dv.getUint32(offset, true);
    if (sig !== 0x04034b50) break;
    const expectedCrc = dv.getUint32(offset + 14, true);
    const compSize = dv.getUint32(offset + 18, true);
    const uncompSize = dv.getUint32(offset + 22, true);
    const nameLen = dv.getUint16(offset + 26, true);
    const extraLen = dv.getUint16(offset + 28, true);
    expect(compSize).toBe(uncompSize);

    const nameStart = offset + 30;
    const name = new TextDecoder().decode(archive.subarray(nameStart, nameStart + nameLen));
    const dataStart = nameStart + nameLen + extraLen;
    const data = archive.subarray(dataStart, dataStart + compSize);
    expect(crc32(data)).toBe(expectedCrc);

    files.push({ name, crc: expectedCrc, bytes: data });
    offset = dataStart + compSize;
  }

  return files;
}

describe('image-metadata-remover manifest, SEO, schema, SSR, and ZIP extraction integrity', () => {
  it('declares consistent slug, canonical path, and multilingual metadata', () => {
    expect(manifest.slug).toBe('image-metadata-remover');
    expect(manifest.path).toBe('/image-metadata-remover/');
    expect(manifest.launchOrder).toBe(9);
    expect(seo.canonicalPath).toBe('/image-metadata-remover/');
    expect(seo.indexable).toBe(true);
    expect(seo.title.toLowerCase()).toContain('image metadata remover');

    const schemaEn = buildSchema('https://ahadex.online', 'en');
    expect(schemaEn['@graph']).toHaveLength(3);
    expect((schemaEn['@graph'][0] as { url: string }).url).toBe(
      'https://ahadex.online/image-metadata-remover/',
    );
  });

  it('renders complete SSR HTML across EN, BN, and AR routes with H1, FAQ, and schema', () => {
    const enHtml = render('/image-metadata-remover/');
    expect(enHtml).toContain('Free Image Metadata &amp; EXIF Remover');
    expect(enHtml).toContain('Frequently Asked Questions');
    expect(enHtml).toContain('"@type":"FAQPage"');

    const bnHtml = render('/bn/image-metadata-remover/');
    expect(bnHtml).toContain('dir="ltr"');
    expect(bnHtml).toContain('ফ্রি ইমেজ মেটাডাটা ও EXIF রিমুভার');
    expect(bnHtml).toContain('"inLanguage":"bn"');

    const arHtml = render('/ar/image-metadata-remover/');
    expect(arHtml).toContain('dir="rtl"');
    expect(arHtml).toContain('أداة إزالة بيانات الصور و EXIF مجاناً');
    expect(arHtml).toContain('"inLanguage":"ar"');
  });

  it('cleans JPG, PNG, and WebP buffers, packs them into a ZIP, extracts each entry, verifies CRCs, and re-inspects', async () => {
    const inputs = [
      { name: 'gps.jpg', bytes: buildTestJpeg({ withGps: true, withXmp: true }) },
      { name: 'note.png', bytes: buildTestPng({ withExif: true, withIcc: false }) },
      { name: 'pic.webp', bytes: buildTestWebp({ withAlpha: true }) },
    ];

    const cleanedList = [];
    for (const entry of inputs) {
      const cleaned = await stripImageMetadata(entry.bytes, entry.name, {
        preserveColorProfile: false,
        autoBakeOrientation: false,
      });
      expect(cleaned.beforeReport.hasGps).toBe(true);
      expect(cleaned.afterReport.hasGps).toBe(false);
      expect(cleaned.afterReport.hasExif).toBe(false);
      expect(cleaned.afterReport.hasXmp).toBe(false);
      expect(cleaned.afterReport.tags.filter((t) => t.sensitive).length).toBe(0);
      cleanedList.push(cleaned);
    }

    const zipBytes = createZipArchiveBytes(
      cleanedList.map((c) => ({ fileName: c.outputName, bytes: c.bytes })),
    );
    const extracted = extractStoreZipAndVerifyCrcs(zipBytes);
    expect(extracted).toHaveLength(3);
    expect(extracted.map((e) => e.name)).toEqual([
      'gps-clean.jpg',
      'note-clean.png',
      'pic-clean.webp',
    ]);

    for (let i = 0; i < extracted.length; i++) {
      expect(extracted[i].bytes).toEqual(cleanedList[i].bytes);
      const reReport = inspectImageMetadata(extracted[i].bytes, extracted[i].name);
      expect(reReport.tags.length).toBe(0);
    }
  });
});
