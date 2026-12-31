import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  detectImageMagicFormat,
  generateFaviconPackFromFile,
  sanitizeHexColor,
  validateAndSanitizeSvgText,
  validateDecodedDimensions,
  validateFaviconBytes,
} from '../engine';
import {
  FaviconEngineError,
  MAX_FAVICON_DIMENSION,
  MAX_FAVICON_FILE_BYTES,
  MAX_SVG_FILE_BYTES,
} from '../types';

const VALID_PNG = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13]);
const VALID_JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);

describe('Favicon Generator Security & Input Validation', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('verifies PNG, JPEG, and clean SVG magic bytes while rejecting spoofed headers and oversized files', () => {
    expect(detectImageMagicFormat(VALID_PNG)).toBe('png');
    expect(detectImageMagicFormat(VALID_JPEG)).toBe('jpeg');
    expect(
      detectImageMagicFormat(new TextEncoder().encode('<svg viewBox="0 0 64 64"><rect /></svg>')),
    ).toBe('svg');

    const fakePngBytes = new TextEncoder().encode(
      'MZ\x90\x00<html><script>alert(1)</script></html>',
    );
    expect(() => validateFaviconBytes(fakePngBytes, 'fake.png', 'image/png')).toThrowError(
      FaviconEngineError,
    );
    try {
      validateFaviconBytes(fakePngBytes, 'fake.png', 'image/png');
    } catch (err) {
      expect((err as FaviconEngineError).code).toBe('INVALID_IMAGE_HEADER');
    }

    expect(() => validateFaviconBytes(new Uint8Array(0), 'empty.png', 'image/png')).toThrowError(
      FaviconEngineError,
    );

    const hugeBytes = new Uint8Array(MAX_FAVICON_FILE_BYTES + 16);
    hugeBytes.set(VALID_PNG, 0);
    try {
      validateFaviconBytes(hugeBytes, 'huge.png', 'image/png');
      expect.unreachable('Expected FILE_TOO_LARGE');
    } catch (err) {
      expect((err as FaviconEngineError).code).toBe('FILE_TOO_LARGE');
    }
  });

  it('blocks malicious SVG payloads (<script>, event handlers, foreignObject, entity bombs, external URLs)', () => {
    const vectors = [
      '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" onload="fetch(\'https://evil.test\')"><circle r="10"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><body><iframe src="x"/></body></foreignObject></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><a xlink:href="javascript:alert(1)"><rect width="10" height="10"/></a></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><image href="https://tracker.invalid/p.png" /></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><style>@import url("https://evil.css");</style></svg>',
      '<!DOCTYPE svg [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><svg>&xxe;</svg>',
      '<?xml-stylesheet type="text/xsl" href="evil.xsl"?><svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><use href="other.svg#icon"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><use xlink:href="../evil.svg#icon"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10" fill="url(other.svg#grad)"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10" style="fill:url(//evil.test/g.svg#a)"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10" style="background:url(relative.png)"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><animate attributeName="x" from="0" to="10"/></svg>',
      '<svg xmlns="http://www.w3.org/2000/svg"><set attributeName="fill" to="red"/></svg>',
    ];

    for (const badSvg of vectors) {
      try {
        validateAndSanitizeSvgText(badSvg);
        expect.unreachable(`Expected UNSAFE_SVG for payload: ${badSvg.slice(0, 60)}`);
      } catch (err) {
        expect(err).toBeInstanceOf(FaviconEngineError);
        expect((err as FaviconEngineError).code).toBe('UNSAFE_SVG');
      }
    }

    const oversizedSvg = `<svg viewBox="0 0 100 100"><!-- ${'x'.repeat(MAX_SVG_FILE_BYTES + 32)} --></svg>`;
    try {
      validateAndSanitizeSvgText(oversizedSvg);
      expect.unreachable('Expected FILE_TOO_LARGE for SVG');
    } catch (err) {
      expect((err as FaviconEngineError).code).toBe('FILE_TOO_LARGE');
    }
  });

  it('injects xmlns safely onto valid clean SVG markup and permits local fragment references', () => {
    const clean = validateAndSanitizeSvgText(
      '<svg viewBox="0 0 120 80"><defs><linearGradient id="g"><stop offset="0%" stop-color="#0d9488"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="120" height="80" fill="url(#g)"/></svg>',
    );
    expect(clean.width).toBe(120);
    expect(clean.height).toBe(80);
    expect(clean.cleanSvg).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(clean.cleanSvg).toContain('fill="url(#g)"');
  });

  it('rejects extreme dimensions exceeding MAX_FAVICON_DIMENSION or 25 MP pixel safety cap', () => {
    expect(() => validateDecodedDimensions(MAX_FAVICON_DIMENSION + 1, 512)).toThrowError(
      FaviconEngineError,
    );
    expect(() => validateDecodedDimensions(6000, 6000)).toThrowError(FaviconEngineError);
    expect(() => validateDecodedDimensions(0, 100)).toThrowError(FaviconEngineError);
  });

  it('sanitizes invalid hex background colors back to a safe fallback', () => {
    expect(sanitizeHexColor('#0F172A')).toBe('#0f172a');
    expect(sanitizeHexColor('javascript:alert(1)', '#ffffff')).toBe('#ffffff');
    expect(sanitizeHexColor('#12345', '#ffffff')).toBe('#ffffff');
  });

  it('revokes already-created preview Object URLs when mid-render encoding fails', async () => {
    let urlCounter = 0;
    const revokedUrls: string[] = [];
    vi.spyOn(URL, 'createObjectURL').mockImplementation(() => `blob:fail-${++urlCounter}`);
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation((url: string) => {
      revokedUrls.push(url);
    });

    class MockImage {
      naturalWidth = 256;
      naturalHeight = 256;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_value: string) {
        queueMicrotask(() => this.onload?.());
      }
    }
    vi.stubGlobal('Image', MockImage);

    let toBlobCalls = 0;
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
            imageSmoothingEnabled: true,
            imageSmoothingQuality: 'high',
          } as unknown as CanvasRenderingContext2D;
        }) as unknown as typeof canvas.getContext);
        vi.spyOn(canvas, 'toBlob').mockImplementation((cb) => {
          toBlobCalls++;
          if (toBlobCalls === 3) {
            cb(null);
            return;
          }
          cb(new Blob([VALID_PNG], { type: 'image/png' }));
        });
      }
      return el;
    }) as typeof document.createElement);

    const file = new File([VALID_PNG], 'logo.png', { type: 'image/png' });
    await expect(generateFaviconPackFromFile(file)).rejects.toThrowError(FaviconEngineError);
    // 1 source image URL + 2 partially created preview URLs must all be revoked
    expect(revokedUrls).toEqual(['blob:fail-2', 'blob:fail-3', 'blob:fail-1']);
  });
});
