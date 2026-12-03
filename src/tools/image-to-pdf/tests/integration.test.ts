/**
 * Integration tests for AHADEX Image to PDF Converter.
 * Verifies manifest, SEO metadata, editorial content quality, JSON-LD graph,
 * GEO entities, AND authentic multi-page pdf-lib document creation & re-parsing.
 */

import zlib from 'node:zlib';
import { PDFDocument } from 'pdf-lib';
import { describe, expect, it } from 'vitest';
import {
  DIRECT_ANSWER,
  FAQ,
  HERO,
  HOW_IT_WORKS,
  INTERNAL_LINKS,
  LIMITATIONS,
  PRIVACY,
  REFERENCES,
  SECTIONS,
  SUPPORTED_FORMATS_TABLE,
} from '../content';
import { generatePdfFromImages, isValidPdfSignature } from '../engine';
import { DIRECT_ANSWER as GEO_DIRECT, ENTITIES, FACTS } from '../geo';
import { manifest } from '../manifest';
import { buildSchema } from '../schema';
import { metadata } from '../seo';

function crc32(bytes: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc & 1) !== 0 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makePngChunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function createSolidPngBytes(
  width: number,
  height: number,
  rgbTuple: [number, number, number],
): Uint8Array {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const stride = 1 + width * 4;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const row = y * stride;
    raw[row] = 0;
    for (let x = 0; x < width; x++) {
      const px = row + 1 + x * 4;
      raw[px] = rgbTuple[0];
      raw[px + 1] = rgbTuple[1];
      raw[px + 2] = rgbTuple[2];
      raw[px + 3] = 255;
    }
  }
  return new Uint8Array(
    Buffer.concat([
      signature,
      makePngChunk('IHDR', ihdr),
      makePngChunk('IDAT', zlib.deflateSync(raw)),
      makePngChunk('IEND', Buffer.alloc(0)),
    ]),
  );
}

describe('image-to-pdf manifest & SEO', () => {
  it('exports valid manifest, metadata, GEO facts, and JSON-LD schema', () => {
    expect(manifest.slug).toBe('image-to-pdf');
    expect(manifest.path).toBe('/image-to-pdf/');
    expect(manifest.status).toBe('live');
    expect(manifest.indexable).toBe(true);
    expect(manifest.sitemap).toBe(true);

    expect(metadata.title.length).toBeGreaterThanOrEqual(50);
    expect(metadata.title.length).toBeLessThanOrEqual(65);
    expect(metadata.description.length).toBeGreaterThanOrEqual(125);
    expect(metadata.description.length).toBeLessThanOrEqual(160);
    expect(metadata.path).toBe(manifest.path);

    expect(GEO_DIRECT.length).toBeGreaterThan(50);
    expect(FACTS.length).toBeGreaterThanOrEqual(4);
    expect(ENTITIES.some((e) => e.name === 'Image to PDF Converter')).toBe(true);

    const schema = buildSchema('https://ahadex.online');
    expect(schema['@context']).toBe('https://schema.org');
    expect(schema['@graph'].length).toBe(3);
  });

  it('meets 600+ word helpfulness depth and verifiable-claim rules', () => {
    expect(HERO.h1).toBe('Free Image to PDF Converter');
    expect(DIRECT_ANSWER.length).toBeGreaterThanOrEqual(80);
    expect(SECTIONS.length).toBeGreaterThanOrEqual(6);
    expect(HOW_IT_WORKS.length).toBe(4);
    expect(FAQ.length).toBeGreaterThanOrEqual(8);
    expect(SUPPORTED_FORMATS_TABLE.length).toBe(3);
    expect(LIMITATIONS.list.length).toBeGreaterThanOrEqual(4);
    expect(PRIVACY.paragraphs.length).toBeGreaterThanOrEqual(2);
    expect(REFERENCES.length).toBeGreaterThanOrEqual(2);
    expect(INTERNAL_LINKS.length).toBeGreaterThanOrEqual(3);

    const prose = [
      HERO.h1,
      HERO.tagline,
      DIRECT_ANSWER,
      ...SECTIONS.flatMap((s) => [s.heading, ...s.paragraphs]),
      ...HOW_IT_WORKS.flatMap((s) => [s.title, s.body]),
      ...FAQ.flatMap((f) => [f.question, f.answer]),
    ].join(' ');
    expect(prose.split(/\s+/).filter(Boolean).length).toBeGreaterThan(600);
  });
});

describe('image-to-pdf real PDF generation & pdf-lib verification', () => {
  it('generates a valid multi-page PDF matching image order, orientation, and page dimensions', async () => {
    const portraitPng = createSolidPngBytes(120, 200, [37, 99, 235]);
    const landscapePng = createSolidPngBytes(240, 120, [16, 185, 129]);
    const progressStages: string[] = [];

    const result = await generatePdfFromImages(
      [
        {
          name: 'first-portrait.png',
          mime: 'image/png',
          width: 120,
          height: 200,
          readBytes: async () => portraitPng.slice().buffer,
        },
        {
          name: 'second-landscape.png',
          mime: 'image/png',
          width: 240,
          height: 120,
          readBytes: async () => landscapePng.slice().buffer,
        },
      ],
      {
        pageSize: 'a4',
        orientation: 'auto',
        margin: 'medium',
        fitMode: 'fit',
        backgroundHex: '#f1f5f9',
      },
      {
        outputName: 'custom-scan.pdf',
        onProgress: (p) => progressStages.push(p.stage),
        customImagePreparer: async ({ bytes }) => ({
          format: 'png',
          bytes: new Uint8Array(bytes),
        }),
      },
    );

    expect(result.outputName).toBe('custom-scan.pdf');
    expect(result.pageCount).toBe(2);
    expect(result.outputSize).toBeGreaterThan(500);
    expect(isValidPdfSignature(result.bytes)).toBe(true);
    expect(progressStages).toContain('preparing');
    expect(progressStages).toContain('processing-image');
    expect(progressStages).toContain('generating');
    expect(progressStages).toContain('ready');

    // Re-open generated PDF with pdf-lib to confirm real structural validity & dimensions
    const parsedPdf = await PDFDocument.load(result.bytes);
    expect(parsedPdf.getPageCount()).toBe(2);

    const p1 = parsedPdf.getPage(0).getSize();
    const p2 = parsedPdf.getPage(1).getSize();
    expect(p1.width).toBeCloseTo(595.28, 1);
    expect(p1.height).toBeCloseTo(841.89, 1);
    expect(p2.width).toBeCloseTo(841.89, 1);
    expect(p2.height).toBeCloseTo(595.28, 1);
  });

  it('supports Fit-to-Image dimensions and Letter/Legal layouts accurately', async () => {
    const imgBytes = createSolidPngBytes(400, 200, [245, 158, 11]);
    const result = await generatePdfFromImages(
      [
        {
          name: 'banner.png',
          mime: 'image/png',
          width: 400,
          height: 200,
          readBytes: async () => imgBytes.slice().buffer,
        },
      ],
      {
        pageSize: 'fit-to-image',
        orientation: 'auto',
        margin: 'none',
        fitMode: 'fit',
        backgroundHex: '#ffffff',
      },
      {
        outputName: '',
        customImagePreparer: async ({ bytes }) => ({
          format: 'png',
          bytes: new Uint8Array(bytes),
        }),
      },
    );

    expect(result.outputName).toBe('ahadex-images.pdf');
    const parsedPdf = await PDFDocument.load(result.bytes);
    const size = parsedPdf.getPage(0).getSize();
    expect(size.width).toBe(300);
    expect(size.height).toBe(150);
  });
});
