/**
 * Type definitions for AHADEX QR Code Generator (standalone & photo-badge modes).
 */

export type QrPayloadType =
  | 'url'
  | 'phone'
  | 'whatsapp'
  | 'text'
  | 'email'
  | 'sms'
  | 'wifi'
  | 'vcard'
  | 'location'
  | 'event'
  | 'social'
  | 'upi';

export type SocialPlatform =
  'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'linkedin' | 'x' | 'telegram' | 'snapchat';

export type WifiEncryption = 'WPA' | 'WEP' | 'nopass';

export type QrErrorCorrection = 'L' | 'M' | 'Q' | 'H';

export type BadgePreset =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'middle-left'
  | 'center'
  | 'middle-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type BadgeCardStyle = 'solid-white' | 'soft-glass' | 'minimal';

export type ExportFormat = 'png' | 'jpg' | 'webp' | 'svg';

export interface UrlPayload {
  url: string;
}

export interface PhonePayload {
  phone: string;
}

export interface WhatsappPayload {
  phone: string;
  message: string;
}

export interface TextPayload {
  text: string;
}

export interface EmailPayload {
  to: string;
  subject: string;
  body: string;
}

export interface SmsPayload {
  phone: string;
  message: string;
}

export interface WifiPayload {
  ssid: string;
  password: string;
  encryption: WifiEncryption;
  hidden: boolean;
}

export interface VCardPayload {
  fullName: string;
  organization: string;
  jobTitle: string;
  phone: string;
  email: string;
  website: string;
  address: string;
}

export interface LocationPayload {
  latitude: string;
  longitude: string;
  label: string;
}

export interface EventPayload {
  title: string;
  start: string;
  end: string;
  location: string;
  description: string;
}

export interface SocialPayload {
  platform: SocialPlatform;
  handle: string;
}

export interface UpiPayload {
  upiId: string;
  payeeName: string;
  amount: string;
  note: string;
}

export interface AllPayloadState {
  url: UrlPayload;
  phone: PhonePayload;
  whatsapp: WhatsappPayload;
  text: TextPayload;
  email: EmailPayload;
  sms: SmsPayload;
  wifi: WifiPayload;
  vcard: VCardPayload;
  location: LocationPayload;
  event: EventPayload;
  social: SocialPayload;
  upi: UpiPayload;
}

export interface QrStyleOptions {
  foreground: string;
  background: string;
  margin: number;
  errorCorrection: QrErrorCorrection;
  exportSize: number;
}

export interface BadgePlacement {
  /** Normalized 0..1 position of badge anchor inside available photo area. */
  x: number;
  y: number;
  /** Badge QR width as a fraction of the photo's shorter side (0.16..0.52). */
  sizeRatio: number;
  /** Margin from photo edges as a fraction of the shorter side (0..0.12). */
  edgePaddingRatio: number;
  /** Rounded corners in logical pixels (relative to 600px preview base). */
  cornerRadius: number;
  /** Visual card treatment behind the QR badge. */
  cardStyle: BadgeCardStyle;
  /** Optional short label beneath the QR inside the badge card. */
  caption: string;
}

export interface PhotoSource {
  fileName: string;
  dataUrl: string;
  width: number;
  height: number;
  fileSize: number;
}

export interface PayloadBuildResult {
  valid: boolean;
  value: string;
  errorKey?:
    | 'required'
    | 'invalidUrl'
    | 'invalidPhone'
    | 'invalidEmail'
    | 'invalidWifi'
    | 'invalidLocation'
    | 'invalidEvent'
    | 'invalidUpi'
    | 'tooLong';
}

export interface BadgeRect {
  cardX: number;
  cardY: number;
  cardW: number;
  cardH: number;
  qrX: number;
  qrY: number;
  qrSize: number;
  padding: number;
  captionHeight: number;
  radius: number;
}
