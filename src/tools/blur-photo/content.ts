/**
 * Editorial content, technical redaction guide, honest limitations,
 * references, and FAQ for Privacy Photo Blur & Redact.
 */

import { DIRECT_ANSWER } from './geo';

export { DIRECT_ANSWER };

export const HERO = {
  eyebrow: ['Smart AI Face & Object Click', 'Mobile Touch Loupe', 'No Server Uploads'] as const,
  h1: 'Free Privacy Photo Blur & Redact Tool',
  tagline:
    'Tap any detected face (excluding hair) or object to mask it cleanly—or draw with Photoshop-grade zoom and precision loupe.',
  subtitle:
    'Local 2.8 MB ONNX AI identifies faces and isolates tapped license plates, IDs, or private text, while Manual Draw adds 2x zoom and a floating magnifier loupe inside your browser.',
  trustSignals: [
    'Local AI face contour & click isolation',
    'Manual Zoom, Loupe & Mask Inspector',
    'No server file uploads',
  ] as const,
};

export const SECTIONS = [
  {
    heading: 'Why Irreversible Pixel Redaction Matters More Than Quick Stickers or Light Blur',
    paragraphs: [
      'Many people hide bank numbers, national ID fields, or private chat usernames using a translucent highlighter brush or a mild single-pass blur in phone gallery apps. Those quick edits often leave enough luminance and edge contrast behind that determined viewers or basic contrast sharpening can still guess digits and letter shapes.',
      'True visual redaction physically replaces underlying pixel values before saving a flattened image. When you export a photo from AHADEX Privacy Photo Blur & Redact, our browser Canvas engine computes multi-pass averaged blur values, large mosaic color blocks, or solid opaque RGB fills directly inside the pixel buffer—discarding the original RGB data before encoding the new file.',
    ],
  },
  {
    heading: 'Comparing Blur, Pixelate Mosaic, and Solid Black Redaction',
    paragraphs: [
      'Choosing the right redaction method depends on what you are hiding and whether aesthetics or strict security comes first:',
    ],
    list: [
      'Gaussian-style Multi-Pass Blur: Best for background bystanders, children’s faces in event photos, and home interiors where you want a soft, natural look without harsh black bars.',
      'Pixelate (Mosaic Blocks): Combines pixels into coarse solid tiles, making it effective for vehicle license plates, street signs, logos, and quick social media privacy.',
      'Solid Opaque Redact Box: The safest option for passwords, API keys, QR codes, government ID numbers, phone numbers, and salary slips. Solid redaction sets every pixel in the selection to a uniform color with zero recoverable luminance pattern.',
    ],
  },
  {
    heading: 'Common Mistakes That Leak Sensitive Data in Screenshots and Photos',
    paragraphs: [
      'Academic security studies have repeatedly shown that weak swirling or shallow mosaic filters over short text strings can sometimes be partially guessed when font sizes and character spacing are predictable. That is why high-strength solid redaction is always recommended for confidential text, banking cards, and QR barcodes.',
      'In addition to visible pixels, smartphones embed hidden EXIF headers containing exact GPS coordinates and camera serial numbers. After visually redacting your image here, pairing it with our Image Metadata & EXIF Remover or re-encoding via Canvas ensures neither visible details nor invisible metadata slip through.',
    ],
  },
  {
    heading: 'Real-World Uses: From Marketplace Listings to Journalism and HR Teams',
    paragraphs: [
      'Car and motorcycle sellers routinely blur registration plates and driveway house numbers before posting photos on classifieds. Teachers, parents, and community organizers mask faces of minors or spectators who did not consent to online publication.',
      'Software engineers, support agents, and HR professionals redact email addresses, invoice totals, token strings, and customer names in bug reports or training documentation—without uploading internal screenshots to cloud editing servers.',
    ],
  },
  {
    heading: 'How Our Local Smart AI Click & Hair-Excluding Face Mesh Engine Works',
    paragraphs: [
      'When you load a JPG, PNG, or WebP photo, the editor stays entirely inside device memory and runs two compact, SHA-256 verified Apache-2.0 ONNX models via browser WebAssembly: BlazeFace (460 KB) locates faces across portrait angles, and MediaPipe Face Mesh (2.35 MB) maps a tight 36-vertex jawline-to-forehead polygon so hair, hats, ears, and background remain sharp.',
      'For non-face targets—such as vehicle license plates, badge numbers, payment cards, or phone screens—tapping the item in Smart AI Click mode runs edge-aware geodesic segmentation bounded by local contrast gradients instead of stamping clumsy blind dots. Switching to Manual Draw unlocks Photoshop-style Box, Oval, and Freehand Brush tools with 100%/150%/200% zoom, accidental-tap guards, and a live 2.4x floating Touch Magnifier Loupe.',
    ],
  },
  {
    heading: 'Troubleshooting Blurry Edges, Orientation, and File Size After Export',
    paragraphs: [
      'Because solid redaction and lossless PNG encoding keep adjacent crisp typography sharp, PNG export works best for UI screenshots and documents. For outdoor photographs, choosing JPEG (92% quality) or WebP reduces file size while keeping unmasked details sharp.',
      'After creating any mask—whether from Smart AI Click or Manual Draw—click that region in the list or canvas to switch between Blur, Pixelate, or Solid Redact, tighten or expand coverage (- / +), or nudge its coordinates pixel by pixel on both mobile touchscreens and desktop keyboards.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Analyze Photo Locally',
    body: 'Drop any JPG, PNG, or WebP image (up to 25 MB). Local BlazeFace + Face Mesh models outline faces and prepare click-to-segment isolation in browser memory.',
  },
  {
    step: 2,
    title: 'Tap Faces / Objects or Draw Manually',
    body: 'Tap any highlighted face (hair stays clean) or sensitive object in Smart AI Click mode—or switch to Manual Draw with 2x Zoom and a 2.4x Precision Loupe.',
  },
  {
    step: 3,
    title: 'Fine-Tune & Download Flattened Output',
    body: 'Adjust style (Blur, Pixelate, Solid Redact), resize or nudge individual masks, and export a clean flattened PNG, JPG, or WebP file.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Blur Faces in Public & Family Photos',
    body: 'Soften bystanders’ or children’s faces with oval multi-pass blur masks before sharing street or event photos online.',
  },
  {
    title: 'Hide Vehicle License Plates',
    body: 'Pixelate or block out car and motorbike registration numbers before publishing marketplace or classifieds listings.',
  },
  {
    title: 'Redact IDs, Invoices & Chat Screenshots',
    body: 'Use solid opaque black or slate boxes to permanently cover phone numbers, NID digits, bank details, and private messages.',
  },
  {
    title: 'Support & Engineering Bug Reports',
    body: 'Scrub API keys, internal hostnames, and customer emails from bug screenshots without sending internal screens to external cloud editors.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'JPEG / JPG',
    mime: 'image/jpeg',
    handling: 'Full Pixel Redact & Export',
    note: 'Supports high-resolution camera photos; Canvas export flattens redactions cleanly.',
  },
  {
    name: 'PNG',
    mime: 'image/png',
    handling: 'Lossless Screenshot Redact',
    note: 'Recommended for crisp UI screenshots, invoices, and text redaction.',
  },
  {
    name: 'WebP',
    mime: 'image/webp',
    handling: 'Compact Web Redact & Export',
    note: 'Fast browser encoding for web-ready blurred photos.',
  },
] as const;

export const PRIVACY = {
  heading: 'Local Browser Privacy — Images Never Touch Any Server',
  paragraphs: [
    'Pictures you censor—such as identity cards, family faces, bank slips, or internal chat screenshots—are among the most sensitive files you handle. AHADEX Privacy Photo Blur & Redact runs pixel transformations inside your browser memory using JavaScript and HTML5 Canvas.',
    'Because no image bytes are transmitted over the network, you can verify zero outbound image requests in your browser Developer Tools Network tab. Exporting through a fresh Canvas also discards original JPEG EXIF camera and GPS header segments.',
  ],
};

export const LIMITATIONS = {
  heading: 'Honest Limitations & Best Practices',
  list: [
    'Text Security Caution: For small sharp text (passwords, credit card digits, OTP codes), always choose Solid Redact instead of light Blur or fine Pixelate.',
    'Browser Memory Ceiling: Single files are capped at 25 MB and 36 megapixels to avoid tab crashes on mobile browsers.',
    'Compact Local AI Scope: First-time Smart AI analysis downloads ~2.8 MB of Apache-2.0 ONNX models directly from AHADEX static storage (and caches them locally) so detection works across browsers without external server uploads. Extremely small, heavily occluded, or extreme profile faces may still need Manual Draw refinement.',
    'Format Support: Accepts static JPG, PNG, and WebP photos. Animated GIF/WebP frames are flattened to a single static image on Canvas.',
  ],
};

export const FAQ = [
  {
    question: 'Can someone undo or unblur a photo edited with this tool?',
    answer:
      'Because this tool rewrites the underlying RGBA pixel buffer and exports a flattened Canvas image, there are no hidden layers or original pixels saved inside the file. Solid black redaction leaves zero recoverable data; for text and digits, always choose Solid Redact or high-strength Pixelate rather than light Blur.',
  },
  {
    question: 'Are my sensitive screenshots or ID photos uploaded to any server for AI detection?',
    answer:
      'No. Both the 460 KB BlazeFace face locator and 2.35 MB Face Mesh contour model execute completely inside your browser via WebAssembly after caching locally. No image file or pixel buffer is ever sent to AHADEX or third-party APIs.',
  },
  {
    question: 'How does Smart AI avoid blurring hair, hats, or background behind faces?',
    answer:
      'Instead of stamping oversized boxes or circles, the second-stage 468-point MediaPipe Face Mesh extracts the exact 36-vertex jawline-to-forehead contour ring (`FACEMESH_FACE_OVAL`), tightening the mask right along facial features so surrounding hair and scenery stay sharp.',
  },
  {
    question: 'What happens when I click a license plate, card, or object instead of a face?',
    answer:
      'In Smart AI Click mode, tapping any non-face item triggers local Sobel edge-aware geodesic segmentation starting from your tap color and stopping at high-contrast borders—isolating only the clicked plate, card, or patch without smudging blank canvas taps.',
  },
  {
    question: 'How do mobile touchscreen users get Photoshop-level precision?',
    answer:
      'Switch to Manual Draw for 100%/150%/200% Canvas Zoom, an accidental-tap guard that ignores tiny touches on blank background, a Selected Mask quick inspector (-/+ resize, arrows, style toggle), and a live 2.4x floating Touch Magnifier Loupe positioned opposite your finger.',
  },
  {
    question: 'Does exporting a blurred image also strip hidden GPS or EXIF metadata?',
    answer:
      'Yes—browser Canvas re-encoding writes fresh pixel streams without camera EXIF, GPS, or XMP header blocks. For direct lossless header inspection, you can also run your output through our Image Metadata & EXIF Remover.',
  },
  {
    question: 'Which mode is safest for hiding bank numbers, NID cards, or QR codes?',
    answer:
      'Solid Redact (opaque solid black or dark slate) is the safest choice for text, digits, barcodes, and QR codes because it completely replaces underlying pixel brightness values.',
  },
  {
    question: 'Which export format should I pick: PNG, JPG, or WebP?',
    answer:
      'Choose PNG for crisp text screenshots, documents, and solid black redactions. Choose JPG or WebP for camera photographs to keep file sizes small.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Remove EXIF & GPS Metadata', path: '/image-metadata-remover/' },
  { label: 'Compress Redacted Image', path: '/image-compressor/' },
  { label: 'Resize Image Dimensions', path: '/image-resizer/' },
  { label: 'Convert Images to PDF', path: '/image-to-pdf/' },
] as const;

export const REFERENCES = [
  {
    label: 'HTML Canvas 2D Context Specification (WHATWG)',
    url: 'https://html.spec.whatwg.org/multipage/canvas.html',
    note: 'Standard defining client-side ImageData manipulation and flattened Blob image encoding.',
  },
  {
    label: 'W3C Pointer Events Level 3',
    url: 'https://www.w3.org/TR/pointerevents3/',
    note: 'Unified touch, pen, and mouse input standard powering precise canvas mask drawing.',
  },
] as const;
