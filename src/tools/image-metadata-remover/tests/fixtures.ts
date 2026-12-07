/**
 * Standards-compliant binary test builders for JPEG (Sequential + Progressive w/ FF 00 stuffing),
 * PNG (genuine IEEE CRC-32 + RFC 1950 zlib IDAT pixels + alpha), WebP (Alpha ALPH + Animated ANIM/ANMF),
 * and helpers to inject EXIF/GPS/XMP/ICC segments into real Chromium-encoded JPEG/WebP buffers.
 */

import { computePngCrc32 } from '../engine/png';

function pushU16BE(arr: number[], val: number): void {
  arr.push((val >> 8) & 0xff, val & 0xff);
}

function pushU32BE(arr: number[], val: number): void {
  arr.push((val >>> 24) & 0xff, (val >>> 16) & 0xff, (val >>> 8) & 0xff, val & 0xff);
}

function pushU16LE(arr: number[], val: number): void {
  arr.push(val & 0xff, (val >> 8) & 0xff);
}

function pushU32LE(arr: number[], val: number): void {
  arr.push(val & 0xff, (val >>> 8) & 0xff, (val >>> 16) & 0xff, (val >>> 24) & 0xff);
}

function asciiBytes(str: string): number[] {
  return Array.from(str, (ch) => ch.charCodeAt(0));
}

function adler32(data: Uint8Array): number {
  let a = 1;
  let b = 0;
  for (let i = 0; i < data.length; i++) {
    a = (a + data[i]) % 65521;
    b = (b + a) % 65521;
  }
  return ((b << 16) | a) >>> 0;
}

/** Encodes raw RGBA scanlines inside a valid RFC 1950 zlib stored stream for decodable PNGs. */
function buildStoredZlibRgba(width: number, height: number): Uint8Array {
  const rowBytes = 1 + width * 4;
  const raw = new Uint8Array(rowBytes * height);
  for (let y = 0; y < height; y++) {
    const rowOff = y * rowBytes;
    raw[rowOff] = 0; // filter None
    for (let x = 0; x < width; x++) {
      const px = rowOff + 1 + x * 4;
      raw[px] = x < width / 2 ? 220 : 20;
      raw[px + 1] = 80;
      raw[px + 2] = y < height / 2 ? 40 : 230;
      raw[px + 3] = 200; // non-opaque alpha channel preserved cleanly
    }
  }
  const len = raw.length;
  const nlen = ~len & 0xffff;
  const out = new Uint8Array(2 + 5 + len + 4);
  out[0] = 0x78;
  out[1] = 0x01;
  out[2] = 0x01; // BFINAL=1, BTYPE=00 (stored)
  out[3] = len & 0xff;
  out[4] = (len >> 8) & 0xff;
  out[5] = nlen & 0xff;
  out[6] = (nlen >> 8) & 0xff;
  out.set(raw, 7);
  const sum = adler32(raw);
  const sumOff = 7 + len;
  out[sumOff] = (sum >>> 24) & 0xff;
  out[sumOff + 1] = (sum >>> 16) & 0xff;
  out[sumOff + 2] = (sum >>> 8) & 0xff;
  out[sumOff + 3] = sum & 0xff;
  return out;
}

export function buildLittleEndianTiffWithExifAndGps(options?: {
  make?: string;
  model?: string;
  orientation?: number;
  withGps?: boolean;
}): Uint8Array {
  const make = `${options?.make ?? 'AHADEX Cam'}\0`;
  const model = `${options?.model ?? 'Model X100'}\0`;
  const software = 'AHADEX Studio 2.1\0';
  const dateOriginal = '2026:12:07 14:30:00\0';

  const buf: number[] = [];
  buf.push(0x49, 0x49);
  pushU16LE(buf, 42);
  pushU32LE(buf, 8);

  const ifd0Count = options?.withGps ? 6 : 5;
  const ifd0Start = 8;
  const ifd0Size = 2 + ifd0Count * 12 + 4;
  const ifd1Start = ifd0Start + ifd0Size;
  const ifd1Size = 2 + 12 + 4;
  const exifIfdStart = ifd1Start + ifd1Size;
  const exifCount = 2;
  const exifSize = 2 + exifCount * 12 + 4;
  const gpsIfdStart = exifIfdStart + exifSize;
  const gpsCount = options?.withGps ? 4 : 0;
  const gpsSize = options?.withGps ? 2 + gpsCount * 12 + 4 : 0;

  let dataCursor = gpsIfdStart + gpsSize;
  const dataArea: number[] = [];

  function allocData(bytes: number[]): number {
    const off = dataCursor;
    dataArea.push(...bytes);
    dataCursor += bytes.length;
    return off;
  }

  function allocRationalTriplet(a: number, b: number, c: number): number {
    const raw: number[] = [];
    for (const n of [a, b, c]) {
      pushU32LE(raw, Math.round(n * 100));
      pushU32LE(raw, 100);
    }
    return allocData(raw);
  }

  const makeOff = allocData(asciiBytes(make));
  const modelOff = allocData(asciiBytes(model));
  const swOff = allocData(asciiBytes(software));
  const dtOff = allocData(asciiBytes(dateOriginal));

  const latOff = options?.withGps ? allocRationalTriplet(23, 48, 37.08) : 0;
  const lonOff = options?.withGps ? allocRationalTriplet(90, 24, 45.0) : 0;

  pushU16LE(buf, ifd0Count);
  pushU16LE(buf, 0x010f);
  pushU16LE(buf, 2);
  pushU32LE(buf, make.length);
  pushU32LE(buf, makeOff);
  pushU16LE(buf, 0x0110);
  pushU16LE(buf, 2);
  pushU32LE(buf, model.length);
  pushU32LE(buf, modelOff);
  pushU16LE(buf, 0x0112);
  pushU16LE(buf, 3);
  pushU32LE(buf, 1);
  pushU16LE(buf, options?.orientation ?? 1);
  pushU16LE(buf, 0);
  pushU16LE(buf, 0x0131);
  pushU16LE(buf, 2);
  pushU32LE(buf, software.length);
  pushU32LE(buf, swOff);
  pushU16LE(buf, 0x8769);
  pushU16LE(buf, 4);
  pushU32LE(buf, 1);
  pushU32LE(buf, exifIfdStart);
  if (options?.withGps) {
    pushU16LE(buf, 0x8825);
    pushU16LE(buf, 4);
    pushU32LE(buf, 1);
    pushU32LE(buf, gpsIfdStart);
  }
  pushU32LE(buf, ifd1Start);

  pushU16LE(buf, 1);
  pushU16LE(buf, 0x0103);
  pushU16LE(buf, 3);
  pushU32LE(buf, 1);
  pushU32LE(buf, 6);
  pushU32LE(buf, 0);

  pushU16LE(buf, exifCount);
  pushU16LE(buf, 0x9003);
  pushU16LE(buf, 2);
  pushU32LE(buf, dateOriginal.length);
  pushU32LE(buf, dtOff);
  pushU16LE(buf, 0x8827);
  pushU16LE(buf, 3);
  pushU32LE(buf, 1);
  pushU16LE(buf, 400);
  pushU16LE(buf, 0);
  pushU32LE(buf, 0);

  if (options?.withGps) {
    pushU16LE(buf, gpsCount);
    pushU16LE(buf, 1);
    pushU16LE(buf, 2);
    pushU32LE(buf, 2);
    buf.push(0x4e, 0x00, 0x00, 0x00);
    pushU16LE(buf, 2);
    pushU16LE(buf, 5);
    pushU32LE(buf, 3);
    pushU32LE(buf, latOff);
    pushU16LE(buf, 3);
    pushU16LE(buf, 2);
    pushU32LE(buf, 2);
    buf.push(0x45, 0x00, 0x00, 0x00);
    pushU16LE(buf, 4);
    pushU16LE(buf, 5);
    pushU32LE(buf, 3);
    pushU32LE(buf, lonOff);
    pushU32LE(buf, 0);
  }

  buf.push(...dataArea);
  return new Uint8Array(buf);
}

export function buildTestJpeg(options?: {
  withGps?: boolean;
  withXmp?: boolean;
  withIcc?: boolean;
  withComment?: boolean;
  orientation?: number;
}): Uint8Array {
  const out: number[] = [0xff, 0xd8];

  const jfif = [...asciiBytes('JFIF\0'), 1, 1, 0, 0, 1, 0, 1, 0, 0];
  out.push(0xff, 0xe0);
  pushU16BE(out, jfif.length + 2);
  out.push(...jfif);

  const tiff = buildLittleEndianTiffWithExifAndGps({
    withGps: options?.withGps ?? true,
    orientation: options?.orientation ?? 1,
  });
  const app1Exif = [...asciiBytes('Exif\0\0'), ...tiff];
  out.push(0xff, 0xe1);
  pushU16BE(out, app1Exif.length + 2);
  out.push(...app1Exif);

  if (options?.withXmp ?? true) {
    const xmpXml =
      '<x:xmpmeta xmp:CreatorTool="Lightroom Mobile" dc:creator="Test Author"></x:xmpmeta>';
    const app1Xmp = [...asciiBytes('http://ns.adobe.com/xap/1.0/\0'), ...asciiBytes(xmpXml)];
    out.push(0xff, 0xe1);
    pushU16BE(out, app1Xmp.length + 2);
    out.push(...app1Xmp);
  }

  if (options?.withIcc ?? true) {
    const app2 = [...asciiBytes('ICC_PROFILE\0'), 1, 1, ...asciiBytes('sRGB IEC61966-2.1')];
    out.push(0xff, 0xe2);
    pushU16BE(out, app2.length + 2);
    out.push(...app2);
  }

  if (options?.withComment ?? true) {
    const com = asciiBytes('Secret camera note');
    out.push(0xff, 0xfe);
    pushU16BE(out, com.length + 2);
    out.push(...com);
  }

  out.push(0xff, 0xc0);
  pushU16BE(out, 11);
  out.push(8, 0, 48, 0, 64, 1, 1, 0x11, 0);

  out.push(0xff, 0xda, 0x00, 0x08, 0x01, 0x01, 0x00, 0x00, 0x3f, 0x00, 0xab, 0xcd, 0xff, 0xd9);
  return new Uint8Array(out);
}

/**
 * Progressive JPEG (SOF2) with multi-SOS scans, FF 00 entropy byte stuffing,
 * RST0 restart marker, APP1 EXIF/GPS, and APP1 XMP.
 */
export function buildProgressiveJpegWithByteStuffing(): {
  bytes: Uint8Array;
  scanPayloadFromFirstSos: Uint8Array;
} {
  const preSos: number[] = [0xff, 0xd8];

  const tiff = buildLittleEndianTiffWithExifAndGps({ withGps: true, orientation: 1 });
  const app1 = [...asciiBytes('Exif\0\0'), ...tiff];
  preSos.push(0xff, 0xe1);
  pushU16BE(preSos, app1.length + 2);
  preSos.push(...app1);

  const com = asciiBytes('Progressive EXIF note');
  preSos.push(0xff, 0xfe);
  pushU16BE(preSos, com.length + 2);
  preSos.push(...com);

  // SOF2 Progressive frame: 120x90
  preSos.push(0xff, 0xc2);
  pushU16BE(preSos, 11);
  preSos.push(8, 0, 90, 0, 120, 1, 1, 0x11, 0);

  // Multi-scan payload starting at first SOS (FF DA): includes FF 00 stuffing + false EOI-like 0xFF,0x00,0xD9 + RST0 (FF D0) + 2nd SOS + real EOI (FF D9)
  const scanBytes = new Uint8Array([
    0xff,
    0xda,
    0x00,
    0x08,
    0x01,
    0x01,
    0x00,
    0x00,
    0x00,
    0x00, // SOS #1 (DC scan)
    0x12,
    0xff,
    0x00,
    0xd9,
    0x34, // Entropy byte stuffing FF 00 before D9 byte!
    0xff,
    0xd0, // RST0 restart marker inside scan
    0x56,
    0xff,
    0x00,
    0xda, // Entropy byte stuffing FF 00 before DA byte!
    0xff,
    0xda,
    0x00,
    0x08,
    0x01,
    0x01,
    0x00,
    0x01,
    0x3f,
    0x00, // SOS #2 (AC progressive scan)
    0x9a,
    0xff,
    0x00,
    0xbc,
    0xff,
    0xd9, // True EOI
  ]);

  const combined = new Uint8Array(preSos.length + scanBytes.length);
  combined.set(preSos, 0);
  combined.set(scanBytes, preSos.length);
  return { bytes: combined, scanPayloadFromFirstSos: scanBytes };
}

/**
 * Injects APP1 EXIF, optional XMP, optional ICC into a real Chromium Canvas-encoded JPEG right after SOI.
 */
export function injectMetadataIntoRealJpeg(
  realJpegBytes: Uint8Array,
  options?: { orientation?: number; withGps?: boolean; withXmp?: boolean; withIcc?: boolean },
): Uint8Array {
  if (realJpegBytes[0] !== 0xff || realJpegBytes[1] !== 0xd8) {
    throw new Error('Expected valid JPEG starting with FF D8');
  }
  const injected: number[] = [0xff, 0xd8];

  const tiff = buildLittleEndianTiffWithExifAndGps({
    withGps: options?.withGps ?? true,
    orientation: options?.orientation ?? 1,
  });
  const app1Exif = [...asciiBytes('Exif\0\0'), ...tiff];
  injected.push(0xff, 0xe1);
  pushU16BE(injected, app1Exif.length + 2);
  injected.push(...app1Exif);

  if (options?.withXmp ?? true) {
    const xmp = '<x:xmpmeta xmp:CreatorTool="RealCanvasTest"></x:xmpmeta>';
    const app1Xmp = [...asciiBytes('http://ns.adobe.com/xap/1.0/\0'), ...asciiBytes(xmp)];
    injected.push(0xff, 0xe1);
    pushU16BE(injected, app1Xmp.length + 2);
    injected.push(...app1Xmp);
  }

  if (options?.withIcc ?? true) {
    const icc = [...asciiBytes('ICC_PROFILE\0'), 1, 1, ...asciiBytes('Display P3')];
    injected.push(0xff, 0xe2);
    pushU16BE(injected, icc.length + 2);
    injected.push(...icc);
  }

  const tail = realJpegBytes.subarray(2);
  const out = new Uint8Array(injected.length + tail.length);
  out.set(injected, 0);
  out.set(tail, injected.length);
  return out;
}

function makePngChunkWithRealCrc(type: string, data: Uint8Array): number[] {
  const typeAndData = new Uint8Array(4 + data.length);
  typeAndData.set(asciiBytes(type), 0);
  typeAndData.set(data, 4);
  const crc = computePngCrc32(typeAndData);

  const res: number[] = [];
  pushU32BE(res, data.length);
  res.push(...typeAndData);
  pushU32BE(res, crc);
  return res;
}

export function buildTestPng(options?: { withExif?: boolean; withIcc?: boolean }): Uint8Array {
  const width = 16;
  const height = 12;
  const out: number[] = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

  const ihdr = new Uint8Array(13);
  const dv = new DataView(ihdr.buffer);
  dv.setUint32(0, width, false);
  dv.setUint32(4, height, false);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  out.push(...makePngChunkWithRealCrc('IHDR', ihdr));

  if (options?.withExif ?? true) {
    out.push(
      ...makePngChunkWithRealCrc(
        'eXIf',
        buildLittleEndianTiffWithExifAndGps({ withGps: true, orientation: 1 }),
      ),
    );
  }

  out.push(...makePngChunkWithRealCrc('tEXt', new Uint8Array(asciiBytes('Author\0Jane Doe'))));
  out.push(...makePngChunkWithRealCrc('tIME', new Uint8Array([0x07, 0xea, 12, 7, 14, 22, 10])));

  if (options?.withIcc ?? true) {
    out.push(
      ...makePngChunkWithRealCrc(
        'iCCP',
        new Uint8Array([
          ...asciiBytes('Display P3\0'),
          0,
          0x78,
          0x9c,
          0x03,
          0x00,
          0x00,
          0x00,
          0x00,
          0x01,
        ]),
      ),
    );
  }

  out.push(...makePngChunkWithRealCrc('IDAT', buildStoredZlibRgba(width, height)));
  out.push(...makePngChunkWithRealCrc('IEND', new Uint8Array(0)));
  return new Uint8Array(out);
}

function makeWebpChunk(fourcc: string, payload: Uint8Array): number[] {
  const out: number[] = [...asciiBytes(fourcc)];
  pushU32LE(out, payload.length);
  out.push(...payload);
  if ((payload.length & 1) === 1) out.push(0);
  return out;
}

export function buildTestWebp(options?: { withAlpha?: boolean; animated?: boolean }): Uint8Array {
  // VP8X flags: ICC(0x20) | Alpha(0x10) | EXIF(0x08) | XMP(0x04) | Anim(0x02)
  let flags = 0x20 | 0x08 | 0x04;
  if (options?.withAlpha) flags |= 0x10;
  if (options?.animated) flags |= 0x02;

  const vp8x = new Uint8Array(10);
  vp8x[0] = flags;
  vp8x[4] = 63; // width 64
  vp8x[7] = 47; // height 48

  const body: number[] = [...asciiBytes('WEBP'), ...makeWebpChunk('VP8X', vp8x)];

  body.push(...makeWebpChunk('ICCP', new Uint8Array(asciiBytes('sRGB-profile'))));

  if (options?.animated) {
    body.push(...makeWebpChunk('ANIM', new Uint8Array(6)));
    body.push(...makeWebpChunk('ANMF', new Uint8Array(24)));
    body.push(...makeWebpChunk('ANMF', new Uint8Array(24)));
  } else {
    if (options?.withAlpha) {
      body.push(...makeWebpChunk('ALPH', new Uint8Array([0x00, 0x11, 0x22, 0x33])));
    }
    body.push(...makeWebpChunk('VP8 ', new Uint8Array([0, 0, 0, 0x9d, 0x01, 0x2a, 64, 0, 48, 0])));
  }

  body.push(...makeWebpChunk('EXIF', buildLittleEndianTiffWithExifAndGps({ withGps: true })));
  body.push(
    ...makeWebpChunk(
      'XMP ',
      new Uint8Array(asciiBytes('<x:xmpmeta xmp:CreatorTool="WebP App"></x:xmpmeta>')),
    ),
  );

  const riff: number[] = [...asciiBytes('RIFF')];
  pushU32LE(riff, body.length);
  riff.push(...body);
  return new Uint8Array(riff);
}
