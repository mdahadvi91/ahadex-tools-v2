/**
 * SEO metadata module for QR Code Generator.
 */

import type { PageMetadata } from '../../platform/seo/metadata';

export const metadata: PageMetadata = {
  title: 'QR Code Generator – Free Photo Badge QR Maker | AHADEX',
  description:
    'Create scannable QR codes for links, phone, WhatsApp, Wi-Fi, vCard, SMS, email, maps, events & UPI—standalone or overlaid as a badge on any photo.',
  path: '/qr-code-generator/',
  canonicalPath: '/qr-code-generator/',
  ogImage: 'https://ahadex.online/og/qr-code-generator.png',
  image: '/og/qr-code-generator.png',
  type: 'website',
  indexable: true,
  noIndex: false,
};

export const ogImageAlt =
  'AHADEX QR Code Generator showing a live scannable QR code badge placed on a photo with 12 payload options';

export default metadata;
