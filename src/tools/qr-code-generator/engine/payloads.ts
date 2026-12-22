/**
 * Pure standards-compliant payload builders & validators for all 12 QR code types.
 * Zero DOM dependencies — 100% unit-testable in Node/Vitest.
 */

import type { AllPayloadState, PayloadBuildResult, QrPayloadType, SocialPlatform } from '../types';

export const QR_MAX_BYTES = 2200;

export const SOCIAL_PLATFORM_BASES: Record<
  SocialPlatform,
  { label: string; prefix: string; placeholder: string }
> = {
  facebook: { label: 'Facebook', prefix: 'https://facebook.com/', placeholder: 'yourpage' },
  instagram: { label: 'Instagram', prefix: 'https://instagram.com/', placeholder: 'username' },
  youtube: { label: 'YouTube', prefix: 'https://youtube.com/@', placeholder: 'channelname' },
  tiktok: { label: 'TikTok', prefix: 'https://tiktok.com/@', placeholder: 'username' },
  linkedin: { label: 'LinkedIn', prefix: 'https://linkedin.com/in/', placeholder: 'your-profile' },
  x: { label: 'X (Twitter)', prefix: 'https://x.com/', placeholder: 'username' },
  telegram: { label: 'Telegram', prefix: 'https://t.me/', placeholder: 'username' },
  snapchat: { label: 'Snapchat', prefix: 'https://snapchat.com/add/', placeholder: 'username' },
};

export function createInitialPayloadState(): AllPayloadState {
  return {
    url: { url: '' },
    phone: { phone: '' },
    whatsapp: { phone: '', message: '' },
    text: { text: '' },
    email: { to: '', subject: '', body: '' },
    sms: { phone: '', message: '' },
    wifi: { ssid: '', password: '', encryption: 'WPA', hidden: false },
    vcard: {
      fullName: '',
      organization: '',
      jobTitle: '',
      phone: '',
      email: '',
      website: '',
      address: '',
    },
    location: { latitude: '', longitude: '', label: '' },
    event: { title: '', start: '', end: '', location: '', description: '' },
    social: { platform: 'instagram', handle: '' },
    upi: { upiId: '', payeeName: '', amount: '', note: '' },
  };
}

function escapeWifiField(raw: string): string {
  return raw
    .replaceAll('\\', '\\\\')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,')
    .replaceAll(':', '\\:')
    .replaceAll('"', '\\"');
}

function escapeVCardField(raw: string): string {
  return raw
    .replaceAll('\\', '\\\\')
    .replaceAll('\r\n', '\\n')
    .replaceAll('\n', '\\n')
    .replaceAll(';', '\\;')
    .replaceAll(',', '\\,');
}

function normalizeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname || !parsed.hostname.includes('.')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function sanitizePhoneKeepPlus(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D+/g, '');
  if (digits.length < 4 || digits.length > 16) return '';
  return hasPlus ? `+${digits}` : digits;
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

function formatIcsTimestamp(localInput: string): string | null {
  const trimmed = localInput.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!match) return null;
  const [, yyyy, mm, dd, hh, min] = match;
  return `${yyyy}${mm}${dd}T${hh}${min}00`;
}

function enforceByteBudget(value: string): PayloadBuildResult {
  const byteLen = new TextEncoder().encode(value).length;
  if (byteLen > QR_MAX_BYTES) {
    return { valid: false, value: '', errorKey: 'tooLong' };
  }
  return { valid: true, value };
}

export function buildQrPayload(type: QrPayloadType, state: AllPayloadState): PayloadBuildResult {
  switch (type) {
    case 'url': {
      const normalized = normalizeUrl(state.url.url);
      if (!state.url.url.trim()) return { valid: false, value: '', errorKey: 'required' };
      if (!normalized) return { valid: false, value: '', errorKey: 'invalidUrl' };
      return enforceByteBudget(normalized);
    }

    case 'phone': {
      const raw = state.phone.phone.trim();
      if (!raw) return { valid: false, value: '', errorKey: 'required' };
      const clean = sanitizePhoneKeepPlus(raw);
      if (!clean) return { valid: false, value: '', errorKey: 'invalidPhone' };
      return enforceByteBudget(`tel:${clean}`);
    }

    case 'whatsapp': {
      const raw = state.whatsapp.phone.trim();
      if (!raw) return { valid: false, value: '', errorKey: 'required' };
      const digits = raw.replace(/\D+/g, '');
      if (digits.length < 6 || digits.length > 16) {
        return { valid: false, value: '', errorKey: 'invalidPhone' };
      }
      const message = state.whatsapp.message.trim();
      const query = message ? `?text=${encodeURIComponent(message)}` : '';
      return enforceByteBudget(`https://wa.me/${digits}${query}`);
    }

    case 'text': {
      const text = state.text.text.trim();
      if (!text) return { valid: false, value: '', errorKey: 'required' };
      return enforceByteBudget(text);
    }

    case 'email': {
      const to = state.email.to.trim();
      if (!to) return { valid: false, value: '', errorKey: 'required' };
      if (!isValidEmail(to)) return { valid: false, value: '', errorKey: 'invalidEmail' };
      const params = new URLSearchParams();
      if (state.email.subject.trim()) params.set('subject', state.email.subject.trim());
      if (state.email.body.trim()) params.set('body', state.email.body.trim());
      const query = params.toString();
      return enforceByteBudget(`mailto:${to}${query ? `?${query}` : ''}`);
    }

    case 'sms': {
      const raw = state.sms.phone.trim();
      if (!raw) return { valid: false, value: '', errorKey: 'required' };
      const clean = sanitizePhoneKeepPlus(raw);
      if (!clean) return { valid: false, value: '', errorKey: 'invalidPhone' };
      const msg = state.sms.message.trim();
      return enforceByteBudget(`SMSTO:${clean}:${msg}`);
    }

    case 'wifi': {
      const ssid = state.wifi.ssid.trim();
      if (!ssid) return { valid: false, value: '', errorKey: 'required' };
      const enc = state.wifi.encryption;
      const pwd = state.wifi.password;
      if (enc !== 'nopass' && !pwd) {
        return { valid: false, value: '', errorKey: 'invalidWifi' };
      }
      const parts = [`T:${enc}`, `S:${escapeWifiField(ssid)}`];
      if (enc !== 'nopass') parts.push(`P:${escapeWifiField(pwd)}`);
      if (state.wifi.hidden) parts.push('H:true');
      return enforceByteBudget(`WIFI:${parts.join(';')};;`);
    }

    case 'vcard': {
      const v = state.vcard;
      const name = v.fullName.trim();
      if (!name) return { valid: false, value: '', errorKey: 'required' };
      const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeVCardField(name)}`];
      const nameTokens = name.split(/\s+/);
      const last = nameTokens.length > 1 ? nameTokens.slice(-1).join(' ') : '';
      const first = nameTokens.length > 1 ? nameTokens.slice(0, -1).join(' ') : name;
      lines.push(`N:${escapeVCardField(last)};${escapeVCardField(first)};;;`);
      if (v.organization.trim()) lines.push(`ORG:${escapeVCardField(v.organization.trim())}`);
      if (v.jobTitle.trim()) lines.push(`TITLE:${escapeVCardField(v.jobTitle.trim())}`);
      if (v.phone.trim()) {
        const clean = sanitizePhoneKeepPlus(v.phone);
        if (!clean) return { valid: false, value: '', errorKey: 'invalidPhone' };
        lines.push(`TEL;TYPE=CELL:${clean}`);
      }
      if (v.email.trim()) {
        if (!isValidEmail(v.email)) return { valid: false, value: '', errorKey: 'invalidEmail' };
        lines.push(`EMAIL:${v.email.trim()}`);
      }
      if (v.website.trim()) {
        const site = normalizeUrl(v.website);
        if (!site) return { valid: false, value: '', errorKey: 'invalidUrl' };
        lines.push(`URL:${site}`);
      }
      if (v.address.trim()) {
        lines.push(`ADR:;;${escapeVCardField(v.address.trim())};;;;`);
      }
      lines.push('END:VCARD');
      return enforceByteBudget(lines.join('\n'));
    }

    case 'location': {
      const latRaw = state.location.latitude.trim();
      const lngRaw = state.location.longitude.trim();
      if (!latRaw || !lngRaw) return { valid: false, value: '', errorKey: 'required' };
      const lat = Number(latRaw);
      const lng = Number(lngRaw);
      if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        lat < -90 ||
        lat > 90 ||
        lng < -180 ||
        lng > 180
      ) {
        return { valid: false, value: '', errorKey: 'invalidLocation' };
      }
      const label = state.location.label.trim();
      const base = `geo:${lat.toFixed(6)},${lng.toFixed(6)}`;
      return enforceByteBudget(
        label
          ? `${base}?q=${lat.toFixed(6)},${lng.toFixed(6)}(${encodeURIComponent(label)})`
          : base,
      );
    }

    case 'event': {
      const title = state.event.title.trim();
      const start = formatIcsTimestamp(state.event.start);
      if (!title || !start) return { valid: false, value: '', errorKey: 'required' };
      const end = state.event.end.trim() ? formatIcsTimestamp(state.event.end) : null;
      if (state.event.end.trim() && !end) {
        return { valid: false, value: '', errorKey: 'invalidEvent' };
      }
      const lines = [
        'BEGIN:VEVENT',
        `SUMMARY:${escapeVCardField(title)}`,
        `DTSTART:${start}`,
        ...(end ? [`DTEND:${end}`] : []),
        ...(state.event.location.trim()
          ? [`LOCATION:${escapeVCardField(state.event.location.trim())}`]
          : []),
        ...(state.event.description.trim()
          ? [`DESCRIPTION:${escapeVCardField(state.event.description.trim())}`]
          : []),
        'END:VEVENT',
      ];
      return enforceByteBudget(lines.join('\n'));
    }

    case 'social': {
      const raw = state.social.handle.trim();
      if (!raw) return { valid: false, value: '', errorKey: 'required' };
      if (/^https?:\/\//i.test(raw)) {
        const direct = normalizeUrl(raw);
        if (!direct) return { valid: false, value: '', errorKey: 'invalidUrl' };
        return enforceByteBudget(direct);
      }
      const cleanHandle = raw.replace(/^@+/, '').replace(/\s+/g, '');
      if (!cleanHandle) return { valid: false, value: '', errorKey: 'invalidUrl' };
      const base = SOCIAL_PLATFORM_BASES[state.social.platform].prefix;
      return enforceByteBudget(`${base}${encodeURIComponent(cleanHandle)}`);
    }

    case 'upi': {
      const upiId = state.upi.upiId.trim();
      const payeeName = state.upi.payeeName.trim();
      if (!upiId) return { valid: false, value: '', errorKey: 'required' };
      if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9.-]{2,}$/.test(upiId)) {
        return { valid: false, value: '', errorKey: 'invalidUpi' };
      }
      const params = new URLSearchParams();
      params.set('pa', upiId);
      if (payeeName) params.set('pn', payeeName);
      const amountRaw = state.upi.amount.trim();
      if (amountRaw) {
        const amt = Number(amountRaw);
        if (!Number.isFinite(amt) || amt <= 0) {
          return { valid: false, value: '', errorKey: 'invalidUpi' };
        }
        params.set('am', amt.toFixed(2));
        params.set('cu', 'INR');
      }
      if (state.upi.note.trim()) params.set('tn', state.upi.note.trim());
      return enforceByteBudget(`upi://pay?${params.toString()}`);
    }
  }
}

export function getPayloadByteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}
