/**
 * Authoritative English editorial content, FAQ, and references for QR Code Generator.
 * Exported at module scope for SSG rendering and content validation (>=600 words).
 */

import { DIRECT_ANSWER } from './geo';

export const HERO = {
  h1: 'QR Code Generator',
  tagline: 'Generate real QR codes for 12 everyday payloads—standalone or as a badge on any photo.',
  subtitle: DIRECT_ANSWER,
};

export { DIRECT_ANSWER };

export const SECTIONS = [
  {
    heading: 'One Workspace for Standalone QR Codes and Photo Badges',
    paragraphs: [
      'Most QR tools force you to choose between a plain black-and-white square or a bloated design app that requires creating an account and uploading your private images. AHADEX QR Code Generator keeps the workflow fast, focused, and strictly local inside your browser.',
      'Start by optionally selecting a photo—such as a product shot, event poster, flyer, restaurant menu card, or business portrait. As soon as a photo is loaded, your live QR code becomes a crisp, scannable badge resting on top of the image. You can drag the badge anywhere on the photo or click any of the nine side and corner positions (top, middle, bottom × left, center, right) to snap it cleanly into place. Skip the photo upload, and the generator outputs a sharp standalone QR code on its own.',
    ],
  },
  {
    heading: 'Twelve Real-World QR Payloads Built for Everyday Use',
    paragraphs: [
      'Rather than dumping twenty confusing boxes on the screen at once, selecting a payload type reveals only the exact fields required for that format. Every keystroke updates the live preview at the top with a real, standards-compliant QR code ready to scan on iOS and Android cameras.',
    ],
    list: [
      'Website Link (URL): automatically normalizes domains to https:// for brochures, packaging, and digital menus.',
      'Phone Number (tel:): launches the mobile dialer directly with a single scan—ideal for flyers, vehicle decals, and business posters.',
      'WhatsApp Chat (wa.me): opens a WhatsApp conversation with an optional pre-filled greeting message for instant customer inquiries.',
      'Plain Text: encodes short notes, serial numbers, coupon codes, or instructions directly inside the code.',
      'Email (mailto:): pre-fills the recipient address, subject line, and opening message.',
      'SMS Message (SMSTO:): opens the default messaging app addressed to your phone number with an optional draft text.',
      'Wi-Fi Login: lets guests join WPA, WEP, or open networks without typing long passwords, with proper special-character escaping and hidden-network support.',
      'Contact Card (vCard 3.0): saves your full name, company, job title, phone, email, website, and street address directly to a phone address book.',
      'Map Location (geo:): opens GPS coordinates with an optional place label for venues, delivery points, and event entrances.',
      'Calendar Event (VEVENT): encodes event title, start/end timestamps, location, and notes.',
      'Social Profile: builds verified profile links for Instagram, Facebook, YouTube, TikTok, LinkedIn, X, Telegram, or Snapchat.',
      'Payment / UPI (upi://pay): generates scannable UPI payment QR codes with payee VPA, display name, optional fixed amount, and invoice note.',
    ],
  },
  {
    heading: 'How to Position a QR Badge Over Any Photo',
    paragraphs: [
      'Great photo-badge QR codes never cover faces, product logos, or important headlines. After choosing an image in Step 1, use the live preview to drag the badge smoothly across the photo until it rests over calm, low-detail space.',
      'For exact alignment on posters, flyers, and social cards, click any of the nine preset positions—top, middle, or bottom across left, center, and right. Pair the Edge Margin slider with the Badge Size slider so the code stays large enough for quick scanning without touching the border of your artwork.',
    ],
  },
  {
    heading: 'Choosing the Right Error Correction Level and Format',
    paragraphs: [
      'QR codes include built-in Reed–Solomon error correction so scanners can still read them even if a small area is smudged, bent, or glared on by sunlight. Level M (15%) balances crisp spacing and reliability for screens and standard prints, while Level Q (25%) and Level H (30%) add extra resilience for outdoor stickers, packaging, or textured paper.',
      'For digital sharing and photo-badge exports, PNG preserves sharp module edges with zero compression blur, while WebP keeps file sizes compact for web pages. When exporting a standalone QR code without a photo for large-format banners or business cards, SVG keeps every edge infinitely sharp at any print size.',
    ],
  },
  {
    heading: 'Scannability Tips for Photo Badges and Print',
    paragraphs: [
      'A stylish QR code only works if phone cameras recognize it instantaneously in bright sunlight, dim cafés, or printed flyers. Always preserve a clean quiet zone (the solid white or light frame surrounding the code) and keep high luminance contrast between foreground modules and the background card.',
      'The live workspace automatically checks the contrast ratio between your chosen colors and displays a clear warning when contrast drops below 4:1. For posters placed outdoors or badges layered over busy photography, keep the Solid White card style enabled, pick error correction Q (25%) or H (30%), and test-scan the exported PNG, JPG, WebP, or SVG with at least two devices before printing.',
    ],
  },
  {
    heading: 'Static QR Codes vs. Dynamic Tracking Redirects',
    paragraphs: [
      'Commercial QR platforms often route your scans through a paid tracking link that stops working once a trial expires. Every QR code created here is a direct static code: the actual URL, phone number, Wi-Fi login, vCard, or UPI instruction lives permanently inside the grid itself.',
      'That means zero hidden fees, faster camera resolution with no extra redirect hops, and complete privacy for both creators and the people scanning your code.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Optionally Select a Photo',
    body: 'Upload a PNG, JPG, or WebP image to turn your QR code into a movable badge overlay. Leave this empty if you only want a standalone QR code.',
  },
  {
    step: 2,
    title: 'Choose a Payload & Fill Details',
    body: 'Pick one of the 12 payload types—such as Phone Number, WhatsApp, Link, Wi-Fi, vCard, or UPI—and type your details into the focused form below.',
  },
  {
    step: 3,
    title: 'Position, Style & Download',
    body: 'Drag the badge to any side of your photo or click a 9-point preset, adjust size and contrast-safe colors, then download crisp PNG, JPG, WebP, or SVG.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Product Posters & Store Flyers',
    body: 'Drop a promotional photo, place a WhatsApp or Website QR badge cleanly in a quiet corner, add a short “Scan Me” caption, and export at full print resolution.',
  },
  {
    title: 'Restaurant & Café Guest Wi-Fi',
    body: 'Generate an escaped Wi-Fi QR code with WPA/WPA2 encryption so customers connect in seconds without asking staff for the password.',
  },
  {
    title: 'Event Tickets & Social Cards',
    body: 'Overlay a Calendar Event, Map Location, or Instagram profile QR badge directly onto an invitation card or event banner.',
  },
  {
    title: 'Digital Business Cards & Payments',
    body: 'Share a complete vCard 3.0 contact card or a ready-to-pay UPI QR code without relying on expiring redirect links.',
  },
] as const;

export const PRIVACY = {
  heading: 'Zero Uploads, Static QR Codes That Never Expire',
  paragraphs: [
    'Every QR code generated by AHADEX Tools is a direct, static QR code created inside your browser memory using client-side JavaScript and HTML5 Canvas. No photos, phone numbers, Wi-Fi passwords, payment IDs, or personal contact cards are ever transmitted to a server or stored in a database.',
    'Because your real destination or data is encoded straight into the QR pattern without third-party URL shorteners, your generated codes remain permanent, free of tracking redirects, and directly readable by standard camera apps without redirect servers.',
  ],
};

export const LIMITATIONS = {
  heading: 'Known Limitations & Practical Notes',
  list: [
    'Static QR codes cannot be edited after printing; if a URL or phone number changes later, generate a fresh QR code.',
    'Very long payloads (above ~2,200 bytes) create overly dense grids that are hard for older cameras to focus on; keep URLs and messages concise.',
    'SVG exports embedding a raster photo keep the photo bitmap inside the SVG wrapper; for pure vector print graphics, export standalone QR codes as SVG.',
    'Local photo badge rendering scales very large source photos to a maximum of 2,400 px on the longest side to keep mobile browser memory safe.',
  ],
};

export const FAQ = [
  {
    question: 'Do my photos or QR details get uploaded to any server?',
    answer:
      'No. Both QR matrix generation and photo badge compositing run 100% locally in your browser using client-side JavaScript and Canvas. Your photos, Wi-Fi passwords, phone numbers, and vCard details never leave your device.',
  },
  {
    question: 'How do I place a QR code badge on top of a photo?',
    answer:
      'Select any PNG, JPG, or WebP photo in the first step. Your live QR code immediately appears as a scannable badge over the image. Drag the badge directly on the preview or click any of the 9 position buttons (top, middle, or bottom across left, center, or right) and adjust the size slider.',
  },
  {
    question: 'What happens if I do not select a photo?',
    answer:
      'If you leave the photo selector empty, the generator creates a clean standalone QR code only—ready to download in PNG, JPG, WebP, or crisp vector SVG.',
  },
  {
    question: 'Which QR code payloads are supported?',
    answer:
      'All 12 widely used formats are supported: Website Link (URL), Phone Number (tel:), WhatsApp chat, Plain Text, Email (mailto:), SMS, Wi-Fi network login, Contact vCard 3.0, GPS Map Location, Calendar Event (VEVENT), Social Profile links, and UPI Payment codes.',
  },
  {
    question: 'Do these QR codes expire or show ads when scanned?',
    answer:
      'Never. Every QR code encodes your exact payload directly with no redirect proxy, no scan limits, no watermarks, and no subscription required.',
  },
  {
    question: 'Why should I test-scan colored or photo-badge QR codes before printing?',
    answer:
      'Low contrast between foreground dots and the background card—or placing a badge too small on a busy photo—can slow camera detection. Keep the solid white badge card enabled, aim for a contrast ratio above 4:1, and test-scan on both Android and iPhone cameras before printing.',
  },
  {
    question: 'Can I create a Wi-Fi QR code with special characters in the password?',
    answer:
      'Yes. The encoder automatically escapes semicolons, commas, colons, quotes, and backslashes according to the standard WIFI: QR payload format so modern iPhone and Android cameras join the network accurately.',
  },
  {
    question: 'Which export format is best for printing versus social media?',
    answer:
      'Choose SVG for large-scale vector printing of standalone QR codes, PNG (1024 px or 2048 px) for crisp photo-badge posters and menus, JPG for compact printing workflows, and WebP for fast website embeds.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Image Compressor', path: '/image-compressor/' },
  { label: 'Image Resizer', path: '/image-resizer/' },
  { label: 'Image to PDF', path: '/image-to-pdf/' },
  { label: 'Remove Metadata (EXIF)', path: '/image-metadata-remover/' },
  { label: 'Favicon Generator', path: '/favicon-generator/' },
] as const;

export const REFERENCES = [
  {
    label: 'ISO/IEC 18004 — QR Code Symbology Standard',
    url: 'https://www.iso.org/standard/62021.html',
    note: 'Defines QR code error correction levels, quiet zones, and encoding modes.',
  },
  {
    label: 'node-qrcode (MIT Open Source Encoder)',
    url: 'https://github.com/soldair/node-qrcode',
    note: 'Client-side Canvas and SVG QR encoder powering live generation.',
  },
  {
    label: 'RFC 6350 — vCard Format Specification',
    url: 'https://www.rfc-editor.org/rfc/rfc6350',
    note: 'Reference structure for scannable contact card payloads.',
  },
] as const;
