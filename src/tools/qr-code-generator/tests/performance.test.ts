import { describe, expect, it } from 'vitest';
import { buildQrPayload, createInitialPayloadState, renderQrToSvg } from '../engine';

describe('QR Code Generator performance', () => {
  it('generates valid SVG QR payloads well within interactive budget', async () => {
    const state = createInitialPayloadState();
    state.url.url = 'https://ahadex.online/qr-code-generator/';
    const payload = buildQrPayload('url', state);
    expect(payload.valid).toBe(true);

    const start = performance.now();
    const svg = await renderQrToSvg(payload.value, {
      foreground: '#0f172a',
      background: '#ffffff',
      margin: 2,
      errorCorrection: 'M',
      exportSize: 512,
    });
    const elapsedMs = performance.now() - start;

    expect(svg).toContain('<svg');
    expect(elapsedMs).toBeLessThan(1500);
  });
});
