/**
 * Authoritative English editorial content, FAQ, limitations, and references
 * for AHADEX PDF to JPG Converter.
 */

import { DIRECT_ANSWER } from './geo';

export { DIRECT_ANSWER };

export const HERO = {
  eyebrow: ['PDF & Image Engine', '100% Client-Side', 'Up to 300 DPI + ZIP'],
  h1: 'Free PDF to JPG Converter',
  tagline:
    'Turn PDF pages into sharp JPG or PNG images directly in your browser with live page thumbnails, DPI control, and instant ZIP download.',
  directAnswer: DIRECT_ANSWER,
  trustSignals: [
    'Zero server uploads',
    'Live thumbnail page selector',
    '72 to 300 DPI + batch ZIP',
  ] as const,
};

export interface ContentSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly list?: readonly string[];
}

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'Why Convert PDF Pages to JPG Directly Inside Your Browser?',
    paragraphs: [
      'PDF files often contain contracts, identity scans, invoices, university transcripts, or confidential slide decks that should never be uploaded to third-party servers just to extract a picture of a page. Cloud converters introduce upload queues, file limits, and third-party retention risks.',
      'AHADEX PDF to JPG Converter runs PDF.js rendering locally inside your device memory using a self-hosted WebAssembly-ready worker. Your PDF bytes stay on your machine from thumbnail preview through final JPG or PNG download.',
    ],
    list: [
      'Render individual PDF pages cleanly at 72 DPI (web), 150 DPI (standard), 200 DPI (sharp), or 300 DPI (print-ready).',
      'Preview every page thumbnail before exporting and select All, Odd, Even, or custom page ranges such as 1, 3-5.',
      'Choose compressed JPG with adjustable quality (60–95%) or lossless PNG for diagrams and crisp typography.',
      'Download individual pages with one click or bundle every converted image into a single ZIP archive.',
    ],
  },
  {
    heading: 'Choosing the Right DPI and Format (JPG vs. PNG)',
    paragraphs: [
      'Selecting output resolution depends on where the extracted page images will be used. Screen previews, chat attachments, and quick email thumbnails load most quickly at 72 DPI or 150 DPI, keeping file size compact.',
      'When exporting resumes, certificates, architectural schematics, or printed handouts, 200 DPI or 300 DPI preserves small serif fonts and fine vector strokes. Choosing PNG avoids JPEG compression halos around sharp black text on white paper.',
    ],
  },
  {
    heading: 'Automatic Canvas Memory Safety and Background Fill',
    paragraphs: [
      'Many PDF files define pages with transparent backgrounds rather than an explicit white rectangle. Naive converters write black pixels behind dark text when exporting to JPEG because JPEG has no alpha channel.',
      'Our renderer paints an opaque white paper backdrop beneath every page prior to rasterization, caps extreme canvas dimensions to stay safely within browser GPU memory limits, and explicitly releases intermediate canvas buffers after each page.',
    ],
  },
  {
    heading: 'Batch Page Selection and Store-Mode ZIP Packaging',
    paragraphs: [
      'Multi-page reports rarely require exporting every single sheet. After loading your document, click thumbnail cards directly or type ranges like 2-4, 7 into the selection field to rasterize only the pages you need.',
      'Once conversion completes, click Download All as ZIP to pack already-compressed JPG or PNG frames instantaneously via CRC-32 store-mode packaging—requiring zero cloud round-trips.',
    ],
  },
  {
    heading: 'Honest Handling of Protected or Malformed PDFs',
    paragraphs: [
      'We inspect the %PDF- binary header locally before initializing the decoder so renamed non-PDF files fail cleanly with a clear explanation rather than hanging.',
      'Encrypted PDFs requiring an open password cannot be decrypted automatically without user authorization, and our converter surfaces an immediate actionable message rather than producing blank pages.',
    ],
  },
  {
    heading: 'Practical Workflows After Extracting PDF Pages',
    paragraphs: [
      'Converting PDF sheets into standalone images unlocks sharing on social platforms, embedding slides into blog posts, and masking sensitive lines before distribution.',
    ],
    list: [
      'Redact addresses, signatures, or ID numbers on converted page JPGs using AHADEX Blur Photo.',
      'Shrink heavy 300 DPI page exports for portal upload caps with Image Compressor.',
      'Remove embedded camera or software metadata tags before sharing online.',
    ],
  },
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Select or Drop a PDF File',
    body: 'Drop any PDF up to 50 MB into the converter. Page thumbnails render locally in seconds without uploading bytes.',
  },
  {
    step: 2,
    title: 'Pick Pages, Format & DPI',
    body: 'Select specific pages or ranges, toggle JPG or PNG output, and choose 72–300 DPI and JPEG quality.',
  },
  {
    step: 3,
    title: 'Convert & Download JPG or ZIP',
    body: 'Click Convert to render pages sequentially with live progress, then save individual images or a single ZIP archive.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'University Forms & Certificates',
    body: 'Convert scanned diplomas, transcripts, and admission slips to JPG images accepted by application portals.',
  },
  {
    title: 'Presentation Slides to Social Graphics',
    body: 'Turn individual PDF deck slides into sharp 150–300 DPI PNG or JPG visuals for articles and posts.',
  },
  {
    title: 'Invoice & Contract Snapshots',
    body: 'Extract single pages from confidential agreements without sending financial records to external websites.',
  },
  {
    title: 'Selective Page Proofing',
    body: 'Export odd, even, or custom page ranges for design reviews and quick messaging previews.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'PDF Input',
    mime: 'application/pdf (.pdf)',
    handling: 'Local PDF.js parser + %PDF- signature check',
    note: 'Multi-page documents up to 50 MB processed in-browser.',
  },
  {
    name: 'JPG Output',
    mime: 'image/jpeg (.jpg)',
    handling: 'White paper backdrop + quality slider (60–95%)',
    note: 'Compact, universally accepted image format.',
  },
  {
    name: 'PNG Output',
    mime: 'image/png (.png)',
    handling: 'Lossless raster encode for crisp text & charts',
    note: 'Zero compression artifacts around fine lines.',
  },
  {
    name: 'ZIP Bundle',
    mime: 'application/zip (.zip)',
    handling: 'Zero-dependency PKZIP CRC-32 store archive',
    note: 'Downloads all converted pages in one click.',
  },
] as const;

export const PRIVACY = {
  heading: 'Strict Local Processing Without Server Uploads',
  paragraphs: [
    'Every PDF parsed in AHADEX PDF to JPG Converter stays strictly inside your own browser tab. Our self-hosted PDF.js worker runs locally with zero telemetry or file-storage APIs.',
    'Closing or resetting the workspace revokes every temporary Object URL and frees decoded canvas memory immediately.',
  ],
};

export const LIMITATIONS = {
  heading: 'Technical Boundaries & Limitations',
  list: [
    'Single PDF files are capped at 50 MB to preserve smooth browser tab stability across mobile and desktop devices.',
    'Extremely large blueprint pages at 300 DPI are proportionally clamped within safe 8192 px / 24 MP canvas bounds to prevent browser memory crashes.',
    'Password-locked PDFs must be unlocked before conversion; automated password cracking is not performed.',
  ],
};

export const FAQ = [
  {
    question: 'Does AHADEX upload my PDF to convert it to JPG?',
    answer:
      'No. All PDF parsing, thumbnail rendering, and JPG/PNG encoding happen locally inside your browser using a self-hosted PDF.js worker.',
  },
  {
    question: 'What DPI should I choose for crisp readable text?',
    answer:
      'Choose 150 DPI for balanced everyday documents and web portals, or 200–300 DPI for print-quality text, resumes, and technical diagrams.',
  },
  {
    question: 'Can I convert only specific pages instead of the whole PDF?',
    answer:
      'Yes. Click individual thumbnail checkboxes, use All/Odd/Even buttons, or enter a custom range such as 1, 3-5, 8 before converting.',
  },
  {
    question: 'Can I save as PNG instead of JPG?',
    answer:
      'Yes. Use the output format selector to export lossless PNG files whenever sharp text or charts need zero JPEG compression artifacts.',
  },
  {
    question: 'Why do converted pages get a clean white background?',
    answer:
      'Many PDFs omit an opaque white page layer. Painting a solid white paper backdrop prevents transparent areas from turning black in JPG exports.',
  },
  {
    question: 'How do I download all converted pages at once?',
    answer:
      'After conversion completes, click Download All as ZIP to bundle every selected page image into one standard ZIP archive.',
  },
  {
    question: 'Can I stop a large conversion midway?',
    answer:
      'Yes. Press Cancel Conversion while pages are rendering to halt the queue cleanly without freezing your browser.',
  },
  {
    question: 'What happens if I upload a password-protected PDF?',
    answer:
      'The converter detects encryption immediately and shows a clear message explaining that locked PDFs cannot be decoded automatically.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Split PDF', path: '/split-pdf/' },
  { label: 'Merge PDF', path: '/merge-pdf/' },
  { label: 'Image to PDF', path: '/image-to-pdf/' },
  { label: 'Image Compressor', path: '/image-compressor/' },
  { label: 'Blur Photo', path: '/blur-photo/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;

export const REFERENCES = [
  {
    label: 'Mozilla PDF.js Documentation',
    url: 'https://mozilla.github.io/pdf.js/',
    note: 'Open-source client-side PDF rendering architecture powered by HTML5 Canvas.',
  },
  {
    label: 'MDN Web Docs – HTMLCanvasElement.toBlob()',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob',
    note: 'Standard browser API for encoding rasterized pages into JPG and PNG blobs.',
  },
] as const;
