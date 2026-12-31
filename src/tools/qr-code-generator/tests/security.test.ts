import { describe, expect, it } from 'vitest';
import {
  buildQrPayload,
  createInitialPayloadState,
  MAX_PHOTO_DIMENSION_PX,
  readPhotoHeaderDimensions,
  validatePhotoDimensions,
} from '../engine';

describe('QR Code Generator security', () => {
  it('escapes Wi-Fi special delimiter characters safely', () => {
    const state = createInitialPayloadState();
    state.wifi.ssid = 'Cafe;Name';
    state.wifi.password = 'my:pass\\word,1';
    state.wifi.encryption = 'WPA';
    const res = buildQrPayload('wifi', state);
    expect(res.valid).toBe(true);
    expect(res.value).toContain('S:Cafe\\;Name;');
    expect(res.value).toContain('P:my\\:pass\\\\word\\,1;');
  });

  it('rejects javascript: and data: URLs instead of encoding executable schemes', () => {
    const jsState = createInitialPayloadState();
    jsState.url.url = 'javascript:alert(1)';
    expect(buildQrPayload('url', jsState).valid).toBe(false);

    const dataState = createInitialPayloadState();
    dataState.url.url = 'data:text/html,<script>alert(1)</script>';
    expect(buildQrPayload('url', dataState).valid).toBe(false);
  });

  it('reads PNG header dimensions before decode and rejects oversized or spoofed images', () => {
    // Minimal PNG IHDR with 10000 x 10000 dimensions (exceeds 8192 px / 25 MP cap)
    const bombPng = new Uint8Array([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44,
      0x52, 0x00, 0x00, 0x27, 0x10, 0x00, 0x00, 0x27, 0x10,
    ]);
    const header = readPhotoHeaderDimensions(bombPng);
    expect(header).toEqual({ width: 10000, height: 10000, format: 'png' });
    expect(validatePhotoDimensions(header!.width, header!.height)).toBe(false);

    // Valid 1080 x 1080 dimensions pass
    expect(validatePhotoDimensions(1080, 1080)).toBe(true);
    expect(validatePhotoDimensions(MAX_PHOTO_DIMENSION_PX + 1, 100)).toBe(false);
    expect(validatePhotoDimensions(6000, 6000)).toBe(false); // 36 MP > 25 MP
    expect(validatePhotoDimensions(0, 100)).toBe(false);

    // Spoofed HTML bytes renamed to .png return null
    expect(readPhotoHeaderDimensions(new TextEncoder().encode('<html>bad</html>'))).toBeNull();
  });
});
