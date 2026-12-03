/**
 * Performance & size-budget tests for Image to PDF Converter.
 */

import zlib from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { HERO, FAQ, SECTIONS } from '../content';
import { generatePdfFromImages, resolveImagePlacement, resolvePageDimensions } from '../engine';
import { buildSchema } from '../schema';

function createTinyPng(width = 32, height = 32): Uint8Array {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc((1 + width * 4) * height);
  const crc = (buf: Buffer) => {
    let c = 0xffffffff;
    for (const b of buf) {
      c ^= b;
      for (let i = 0; i < 8; i++) c = (c & 1) !== 0 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
    }
    return (c ^ 0xffffffff) >>> 0;
  };
  const chunk = (t: string, d: Buffer) => {
    const tb = Buffer.from(t, 'ascii');
    const lb = Buffer.alloc(4);
    lb.writeUInt32BE(d.length, 0);
    const cb = Buffer.alloc(4);
    cb.writeUInt32BE(crc(Buffer.concat([tb, d])), 0);
    return Buffer.concat([lb, tb, d, cb]);
  };
  return new Uint8Array(
    Buffer.concat([
      sig,
      chunk('IHDR', ihdr),
      chunk('IDAT', zlib.deflateSync(raw)),
      chunk('IEND', Buffer.alloc(0)),
    ]),
  );
}

describe('image-to-pdf performance & budgets', () => {
  it('computes 1,000 layout geometries in well under 25ms', () => {
    const start = performance.now();
    for (let i = 0; i < 1000; i++) {
      const dims = resolvePageDimensions('a4', 'auto', 1920, 1080 + (i % 900));
      resolveImagePlacement(dims.widthPt, dims.heightPt, 18, 1920, 1080, 'fill');
    }
    expect(performance.now() - start).toBeLessThan(25);
  });

  it('generates a 10-page PDF under 2000ms', async () => {
    const tiny = createTinyPng();
    const items = Array.from({ length: 10 }, (_, idx) => ({
      name: `page-${idx + 1}.png`,
      mime: 'image/png' as const,
      width: 32,
      height: 32,
      readBytes: async () => tiny.slice().buffer,
    }));

    const start = performance.now();
    const result = await generatePdfFromImages(
      items,
      {
        pageSize: 'a4',
        orientation: 'auto',
        margin: 'small',
        fitMode: 'fit',
        backgroundHex: '#ffffff',
      },
      {
        outputName: 'batch-10.pdf',
        customImagePreparer: async ({ bytes }) => ({
          format: 'png',
          bytes: new Uint8Array(bytes),
        }),
      },
    );

    expect(result.pageCount).toBe(10);
    expect(performance.now() - start).toBeLessThan(2000);
  });

  it('keeps structured JSON-LD and content within lightweight payload budgets', () => {
    const schemaBytes = Buffer.byteLength(
      JSON.stringify(buildSchema('https://ahadex.online')),
      'utf8',
    );
    const contentBytes = Buffer.byteLength(JSON.stringify({ HERO, SECTIONS, FAQ }), 'utf8');
    expect(schemaBytes).toBeLessThan(12_000);
    expect(contentBytes).toBeLessThan(32_000);
  });
});
