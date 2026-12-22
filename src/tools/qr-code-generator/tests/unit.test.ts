import { describe, expect, it } from 'vitest';
import {
  BADGE_PRESET_COORDS,
  DEFAULT_BADGE_PLACEMENT,
  buildQrPayload,
  computeBadgeRect,
  computeContrastRatio,
  createInitialPayloadState,
  formatExportFilename,
  isLowContrast,
  matchPreset,
  pointerToNormalizedPosition,
} from '../engine';
import { manifest } from '../manifest';

describe('qr-code-generator payload builders', () => {
  it('builds normalized website URLs and rejects invalid URLs', () => {
    const s = createInitialPayloadState();
    s.url.url = 'ahadex.online';
    expect(buildQrPayload('url', s)).toEqual({ valid: true, value: 'https://ahadex.online/' });

    s.url.url = 'javascript:alert(1)';
    expect(buildQrPayload('url', s).valid).toBe(false);
  });

  it('builds tel: URI for phone numbers', () => {
    const s = createInitialPayloadState();
    s.phone.phone = '+971 50 797 5837';
    expect(buildQrPayload('phone', s)).toEqual({ valid: true, value: 'tel:+971507975837' });
  });

  it('builds WhatsApp wa.me links with optional message', () => {
    const s = createInitialPayloadState();
    s.whatsapp.phone = '+971 50 797 5837';
    s.whatsapp.message = 'Hello AHADEX';
    expect(buildQrPayload('whatsapp', s)).toEqual({
      valid: true,
      value: 'https://wa.me/971507975837?text=Hello%20AHADEX',
    });
  });

  it('builds plain text, email mailto, and SMS payloads', () => {
    const s = createInitialPayloadState();
    s.text.text = 'Hello QR World';
    expect(buildQrPayload('text', s)).toEqual({ valid: true, value: 'Hello QR World' });

    s.email = { to: 'mdahadvi99@gmail.com', subject: 'Hi', body: 'Test' };
    const emailRes = buildQrPayload('email', s);
    expect(emailRes.valid).toBe(true);
    expect(emailRes.value).toContain('mailto:mdahadvi99@gmail.com?');
    expect(emailRes.value).toContain('subject=Hi');

    s.sms = { phone: '+971507975837', message: 'Call me' };
    expect(buildQrPayload('sms', s)).toEqual({
      valid: true,
      value: 'SMSTO:+971507975837:Call me',
    });
  });

  it('escapes Wi-Fi SSID/password and supports nopass + hidden networks', () => {
    const s = createInitialPayloadState();
    s.wifi = { ssid: 'Cafe;Guest', password: 'a:b\\c', encryption: 'WPA', hidden: true };
    expect(buildQrPayload('wifi', s)).toEqual({
      valid: true,
      value: 'WIFI:T:WPA;S:Cafe\\;Guest;P:a\\:b\\\\c;H:true;;',
    });

    s.wifi = { ssid: 'OpenLobby', password: '', encryption: 'nopass', hidden: false };
    expect(buildQrPayload('wifi', s)).toEqual({
      valid: true,
      value: 'WIFI:T:nopass;S:OpenLobby;;',
    });
  });

  it('builds standards-compliant vCard 3.0, geo location, calendar event, social, and UPI payloads', () => {
    const s = createInitialPayloadState();
    s.vcard = {
      fullName: 'Ahad Hossain',
      organization: 'AHADEX Tools',
      jobTitle: 'Founder',
      phone: '+971507975837',
      email: 'mdahadvi99@gmail.com',
      website: 'ahadex.online',
      address: 'Dubai, UAE',
    };
    const vcardRes = buildQrPayload('vcard', s);
    expect(vcardRes.valid).toBe(true);
    expect(vcardRes.value).toContain('BEGIN:VCARD');
    expect(vcardRes.value).toContain('VERSION:3.0');
    expect(vcardRes.value).toContain('FN:Ahad Hossain');
    expect(vcardRes.value).toContain('END:VCARD');

    s.location = { latitude: '25.2048', longitude: '55.2708', label: 'Dubai' };
    expect(buildQrPayload('location', s).value).toBe(
      'geo:25.204800,55.270800?q=25.204800,55.270800(Dubai)',
    );

    s.event = {
      title: 'Launch Day',
      start: '2026-12-25T10:30',
      end: '2026-12-25T11:30',
      location: 'Online',
      description: 'Live stream',
    };
    const evtRes = buildQrPayload('event', s);
    expect(evtRes.valid).toBe(true);
    expect(evtRes.value).toContain('DTSTART:20261225T103000');
    expect(evtRes.value).toContain('DTEND:20261225T113000');

    s.social = { platform: 'instagram', handle: '@ahadex.online' };
    expect(buildQrPayload('social', s)).toEqual({
      valid: true,
      value: 'https://instagram.com/ahadex.online',
    });

    s.upi = { upiId: 'shop@okaxis', payeeName: 'AHADEX Store', amount: '150', note: 'Order 42' };
    const upiRes = buildQrPayload('upi', s);
    expect(upiRes.valid).toBe(true);
    expect(upiRes.value).toContain('upi://pay?');
    expect(upiRes.value).toContain('pa=shop%40okaxis');
    expect(upiRes.value).toContain('am=150.00');
  });
});

describe('qr-code-generator badge placement & contrast math', () => {
  it('places badge cleanly on all 9 edges/corners within photo bounds', () => {
    for (const [preset, coords] of Object.entries(BADGE_PRESET_COORDS)) {
      const rect = computeBadgeRect(1200, 800, { ...DEFAULT_BADGE_PLACEMENT, ...coords });
      expect(rect.cardX).toBeGreaterThanOrEqual(0);
      expect(rect.cardY).toBeGreaterThanOrEqual(0);
      expect(rect.cardX + rect.cardW).toBeLessThanOrEqual(1200);
      expect(rect.cardY + rect.cardH).toBeLessThanOrEqual(800);
      expect(matchPreset(coords.x, coords.y)).toBe(preset);
    }
  });

  it('maps dragged pointer coordinates back into normalized 0..1 positions', () => {
    const pos = pointerToNormalizedPosition(0, 0, 1000, 1000, DEFAULT_BADGE_PLACEMENT);
    expect(pos).toEqual({ x: 0, y: 0 });
    const center = pointerToNormalizedPosition(500, 500, 1000, 1000, DEFAULT_BADGE_PLACEMENT);
    expect(Math.abs(center.x - 0.5)).toBeLessThan(0.05);
    expect(Math.abs(center.y - 0.5)).toBeLessThan(0.05);
  });

  it('detects high vs low foreground/background contrast accurately', () => {
    expect(computeContrastRatio('#0f172a', '#ffffff')).toBeGreaterThan(15);
    expect(isLowContrast('#0f172a', '#ffffff')).toBe(false);
    expect(isLowContrast('#fde047', '#ffffff')).toBe(true);
  });

  it('generates clean export filenames and matches manifest metadata', () => {
    expect(formatExportFilename('phone', false, 'png')).toBe('ahadex-phone-qr.png');
    expect(formatExportFilename('whatsapp', true, 'jpg')).toBe('ahadex-whatsapp-photo-badge.jpg');
    expect(manifest.slug).toBe('qr-code-generator');
    expect(manifest.path).toBe('/qr-code-generator/');
  });
});
