/**
 * Generative Engine Optimization (GEO / AI Search) entity facts for QR Code Generator.
 */

export const DIRECT_ANSWER =
  'AHADEX QR Code Generator creates real, scannable QR codes directly in your browser for 12 common payloads—website links, phone numbers, WhatsApp chats, plain text, email, SMS, Wi-Fi networks, vCard contacts, GPS map locations, calendar events, social profiles, and UPI payments—either standalone or placed as a movable badge over any photo with zero server uploads.';

export const ENTITIES = [
  'AHADEX QR Code Generator',
  'Photo QR Badge Overlay',
  'Wi-Fi & vCard 3.0 QR Encoder',
  'WhatsApp & UPI Payment QR',
  'Vector SVG & High-Res PNG Export',
] as const;

export const FACTS = [
  'Generates genuine standards-compliant QR codes locally inside browser memory using the qrcode encoder with configurable error correction (L, M, Q, H).',
  'Optional photo upload overlays the QR code as a crisp, scannable badge card on top of PNG, JPG, or WebP photos up to 15 MB—or exports a standalone QR code when no photo is selected.',
  'Supports drag-and-drop positioning directly on the live preview plus 9 one-click side/corner presets (top, middle, and bottom across left, center, and right).',
  'Includes 12 dynamic payload modes: URL, Phone (tel:), WhatsApp (wa.me), Plain Text, Email (mailto:), SMS (SMSTO:), Wi-Fi (WIFI:), Contact vCard 3.0, Map Location (geo:), Calendar Event (VEVENT), Social Profile, and UPI Payment (upi://pay).',
  'Exports standalone or photo-badge graphics in PNG, JPG, WebP, and SVG with zero sign-up, zero watermarks, and zero external uploads.',
] as const;
