import { afterEach, describe, expect, it, vi } from 'vitest';
import { createZipArchiveBytes } from '../../../lib/zip-store';
import {
  buildFaviconHtmlSnippet,
  buildSiteWebManifestJson,
  computeContainRect,
  encodeIcoFromPngEntries,
  generateFaviconPackFromFile,
  inspectIcoBinary,
  revokeFaviconAssetUrls,
} from '../engine';
import { manifest } from '../manifest';
import { buildSchema } from '../schema';
import { FAVICON_FILE_SPECS, FAVICON_SIZES } from '../types';

const SAMPLE_PNG_HEADER = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13]);

describe('Favicon Generator Engine', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('computes proportional containment rectangles without stretching wide or tall logos', () => {
    const landscape = computeContainRect(1600, 800, 64, 0);
    expect(landscape.width).toBe(64);
    expect(landscape.height).toBe(32);
    expect(landscape.x).toBe(0);
    expect(landscape.y).toBe(16);

    const portrait = computeContainRect(400, 1000, 100, 10);
    // 10% padding on each side => usable box = 80x80
    expect(portrait.height).toBe(80);
    expect(portrait.width).toBe(32);
    expect(portrait.x).toBe(34);
    expect(portrait.y).toBe(10);
  });

  it('encodes multi-size 16/32/48 PNG payloads into a valid binary ICONDIR archive', () => {
    const p16 = new Uint8Array([...SAMPLE_PNG_HEADER, 16, 16]);
    const p32 = new Uint8Array([...SAMPLE_PNG_HEADER, 32, 32, 1]);
    const p48 = new Uint8Array([...SAMPLE_PNG_HEADER, 48, 48, 2, 3]);

    const ico = encodeIcoFromPngEntries([
      { size: 16, pngBytes: p16 },
      { size: 32, pngBytes: p32 },
      { size: 48, pngBytes: p48 },
    ]);

    const inspected = inspectIcoBinary(ico);
    expect(inspected.validHeader).toBe(true);
    expect(inspected.imageCount).toBe(3);
    expect(inspected.entries.map((e) => e.width)).toEqual([16, 32, 48]);
    expect(inspected.entries.map((e) => e.height)).toEqual([16, 32, 48]);
    expect(inspected.entries.every((e) => e.isPngPayload)).toBe(true);
  });

  it('generates valid HTML snippet, site.webmanifest JSON, and PKZIP bytes', () => {
    const html = buildFaviconHtmlSnippet();
    expect(html).toContain('/favicon.ico');
    expect(html).toContain('16x16');
    expect(html).toContain('32x32');
    expect(html).toContain('48x48');
    expect(html).toContain('apple-touch-icon.png');
    expect(html).toContain('site.webmanifest');

    const parsedManifest = JSON.parse(buildSiteWebManifestJson('AHADEX')) as {
      name: string;
      icons: Array<{ sizes: string; src: string }>;
    };
    expect(parsedManifest.name).toBe('AHADEX');
    expect(parsedManifest.icons.map((i) => i.sizes)).toEqual(['192x192', '512x512']);

    const zipBytes = createZipArchiveBytes([
      { fileName: 'favicon.ico', bytes: new Uint8Array([0, 0, 1, 0]) },
      { fileName: 'favicon-16x16.png', bytes: SAMPLE_PNG_HEADER },
    ]);
    // Verify PKZIP local file header signature (PK\x03\x04)
    expect(Array.from(zipBytes.subarray(0, 4))).toEqual([0x50, 0x4b, 0x03, 0x04]);
  });

  it('generates all 6 icon dimensions, ICO, ZIP, and cleans up Object URLs accurately', async () => {
    const renderedSizes: number[] = [];
    const fillColors: string[] = [];
    const createdUrls: string[] = [];
    const revokedUrls: string[] = [];

    let urlCounter = 0;
    vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
      const next = `blob:favicon-test-${++urlCounter}`;
      createdUrls.push(next);
      return next;
    });
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation((url: string) => {
      revokedUrls.push(url);
    });

    class MockImage {
      naturalWidth = 800;
      naturalHeight = 400;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_value: string) {
        queueMicrotask(() => this.onload?.());
      }
    }
    vi.stubGlobal('Image', MockImage);

    const origCreateElement = document.createElement.bind(document);
    vi.spyOn(document, 'createElement').mockImplementation(((tagName: string) => {
      const el = origCreateElement(tagName);
      if (tagName.toLowerCase() === 'canvas') {
        const canvas = el as HTMLCanvasElement;
        vi.spyOn(canvas, 'getContext').mockImplementation((() => {
          return {
            clearRect: vi.fn(),
            fillRect: vi.fn(),
            drawImage: vi.fn(),
            set fillStyle(val: string) {
              fillColors.push(val);
            },
            imageSmoothingEnabled: true,
            imageSmoothingQuality: 'high',
          } as unknown as CanvasRenderingContext2D;
        }) as unknown as typeof canvas.getContext);
        vi.spyOn(canvas, 'toBlob').mockImplementation((cb) => {
          renderedSizes.push(canvas.width);
          const pngBlob = new Blob([SAMPLE_PNG_HEADER, new Uint8Array([canvas.width & 0xff])], {
            type: 'image/png',
          });
          cb(pngBlob);
        });
      }
      return el;
    }) as typeof document.createElement);

    const file = new File([SAMPLE_PNG_HEADER], 'logo.png', { type: 'image/png' });
    const progressMarks: number[] = [];
    const pack = await generateFaviconPackFromFile(
      file,
      { backgroundMode: 'solid', backgroundColor: '#1e293b', paddingPercent: 10 },
      (p) => progressMarks.push(p),
    );

    expect(renderedSizes).toEqual([...FAVICON_SIZES]);
    expect(pack.pngAssets.map((a) => a.size)).toEqual([...FAVICON_SIZES]);
    expect(pack.pngAssets.map((a) => a.fileName)).toEqual(
      FAVICON_FILE_SPECS.map((s) => s.fileName),
    );
    expect(fillColors.length).toBe(FAVICON_SIZES.length);
    expect(fillColors.every((c) => c === '#1e293b')).toBe(true);
    expect(inspectIcoBinary(pack.icoBytes).entries.map((e) => e.width)).toEqual([16, 32, 48]);
    expect(progressMarks.at(-1)).toBe(100);

    // Source decode URL should already be revoked; preview URLs stay live until explicit cleanup
    expect(revokedUrls).toEqual([createdUrls[0]]);
    revokeFaviconAssetUrls(pack.pngAssets.map((a) => a.previewUrl));
    expect(revokedUrls.length).toBe(createdUrls.length);
  });

  it('exposes valid manifest and localized schema output', () => {
    expect(manifest.slug).toBe('favicon-generator');
    expect(manifest.path).toBe('/favicon-generator/');
    const schema = buildSchema('https://ahadex.online', 'ar');
    expect(schema['@graph'].length).toBe(4);
  });
});
