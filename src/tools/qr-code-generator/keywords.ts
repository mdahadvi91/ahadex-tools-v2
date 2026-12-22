/**
 * Keyword map for QR Code Generator (standalone & photo badge QR codes).
 */

export interface KeywordMap {
  primary: string;
  secondary: readonly string[];
  longTail: readonly string[];
  intents: readonly ('transactional' | 'informational' | 'comparison')[];
}

export const keywords: KeywordMap = {
  primary: 'qr code generator',
  secondary: [
    'qr photo',
    'add qr code to photo',
    'photo qr code badge maker',
    'whatsapp qr code generator',
    'wifi qr code generator',
    'phone number qr code maker',
    'vcard qr code generator',
    'upi qr code generator',
    'svg qr code generator free',
    'no upload qr code maker',
  ],
  longTail: [
    'how to add a scannable qr code badge on top of a photo',
    'create qr code for phone number whatsapp and wifi free',
    'free qr code generator with live preview and photo overlay',
    'download vector svg png webp qr code without signup',
    'generate vcard contact and calendar event qr code in browser',
    'drag qr code badge to any corner of an image',
  ],
  intents: ['transactional', 'informational'],
};

export default keywords;
