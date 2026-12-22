import { describe, expect, it } from 'vitest';
import { buildQrPayload, createInitialPayloadState } from '../engine';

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
});
