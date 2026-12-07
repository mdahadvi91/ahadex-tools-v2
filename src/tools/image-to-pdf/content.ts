/**
 * Helpful, original, verifiable editorial & GEO/AEO content for Image to PDF Converter.
 */

export const HERO = {
  h1: 'Free Image to PDF Converter',
  tagline: 'Turn JPG, PNG, and WebP images into an ordered multi-page PDF locally in your browser.',
  trustSignals: [
    'Client-side PDF generation',
    'Up to 50 images per batch',
    'A4, Letter, Legal & Fit to Image',
    'Zero server uploads or watermarks',
  ],
} as const;

export const DIRECT_ANSWER =
  'Combine one or more JPG, JPEG, PNG, or WebP images into a single downloadable PDF directly in your browser. Arrange page order, pick page size, orientation, margins, fit mode, and background color without uploading your photos to a remote server.';

export const SECTIONS = [
  {
    heading: 'What is Image to PDF conversion?',
    paragraphs: [
      'Image to PDF conversion packages one or more raster graphics files—such as scanned receipts, camera photos, product shots, or screenshots—into a standardized Portable Document Format (.pdf) file where each image occupies its own page. Unlike loose image folders, a PDF preserves page sequence, consistent paper proportions, and predictable print formatting across Windows, macOS, Linux, iOS, and Android viewers.',
      'AHADEX Image to PDF Converter performs the entire decoding, page geometry calculation, and PDF document construction locally inside your browser using native image APIs and pdf-lib. Your personal documents, ID scans, invoices, and design proofs stay on your own device from start to finish.',
    ],
  },
  {
    heading: 'How to arrange and combine multiple images into one PDF',
    paragraphs: [
      'Many real-world tasks—like submitting scanned application forms, bundling receipts for expense claims, or compiling multi-page assignment photos—require placing images in a specific order. You can drop or select up to 50 images in a single batch and add additional photos into the active queue anytime before exporting.',
      'Once uploaded, every image appears in an interactive page queue showing its thumbnail preview, natural pixel dimensions, file size, and page sequence number. Drag cards directly to reorder them, or use the keyboard-accessible Move Up and Move Down controls. The exported PDF places each image on its corresponding page in the exact sequence shown in your list.',
    ],
  },
  {
    heading: 'Choosing page size, orientation, and margins',
    paragraphs: [
      'Selecting the right PDF page geometry ensures your document prints cleanly and reads naturally on screen. You can choose standardized print sheets—A4 (595.28 × 841.89 pt), US Letter (612 × 792 pt), or Legal (612 × 1008 pt)—or select Fit to Image when you want each PDF page sized proportionally to that image’s own dimensions.',
      'Orientation can be locked to Portrait or Landscape across the entire file, or left on Auto so wide horizontal photos automatically receive landscape pages while vertical mobile shots receive portrait pages. Four margin presets (No Margin, Small, Medium, and Large) adjust the white space framing every page.',
    ],
    list: [
      'A4 (210 × 297 mm): Standard international print sheet for forms, reports, and CVs.',
      'Letter (8.5 × 11 in): Common North American office and academic document size.',
      'Legal (8.5 × 14 in): Taller print format suited for contracts and multi-section scans.',
      'Fit to Image: Sizes each page directly around the image dimensions without unnecessary letterboxing.',
    ],
  },
  {
    heading: 'Fit to Page vs. Fill Page image scaling',
    paragraphs: [
      'When an image’s aspect ratio differs from the chosen paper size—for example, placing a 16:9 screenshot onto an A4 sheet—two layout modes control how it scales inside the printable content box. Fit to Page preserves 100% of the image’s aspect ratio and centers it cleanly inside the selected margins so zero pixels are cropped.',
      'Fill Page expands the image proportionally until it completely fills the printable area inside the margins, trimming any overhanging left/right or top/bottom edges symmetrically. Fill Page is ideal for edge-to-edge photo albums or full-bleed covers, though part of the outer image border can be cropped to match the page ratio.',
    ],
  },
  {
    heading: 'Handling PNG transparency and page background colors',
    paragraphs: [
      'Unlike PNG and WebP files, PDF pages typically render best when transparent areas are composited against an explicit solid backdrop. By default, AHADEX fills transparent PNG and WebP regions with pure white (#FFFFFF) during Canvas preparation so logos, diagrams, and transparent UI cutouts look crisp across PDF readers.',
      'If you prefer dark slides or tinted frames, you can switch the Background Color setting to Light Gray, Black, or any custom hex color. Note that transparent images are composited onto your chosen background color rather than saved with an unbacked transparent PDF alpha mask, ensuring predictable visual appearance in viewers and printers.',
    ],
  },
  {
    heading: 'EXIF orientation, image quality, and browser memory limits',
    paragraphs: [
      'Smartphones frequently store upright portrait photos sideways in raw JPEG pixels and rely on an EXIF orientation tag to rotate them at display time. Our converter inspects EXIF orientation headers and honors browser orientation metadata so rotated mobile photos appear upright inside your PDF.',
      'Standard upright JPEGs in Fit mode are embedded directly without unnecessary JPEG re-encoding, preserving original compression quality. To prevent browser tabs from running out of memory on mobile devices, single files are capped at 20 MB, dimensions at 8192 × 8192 pixels (25 MP), and batches at 50 images (200 MB combined).',
    ],
  },
  {
    heading: 'Troubleshooting common conversion issues',
    paragraphs: [
      'Most PDF layout surprises come from smartphone EXIF orientation tags, transparent PNG backdrops, or oversized multi-megapixel batches exceeding browser memory caps.',
      'Checking each setting below resolves common conversion problems cleanly before rebuilding your PDF.',
    ],
    list: [
      'Photo rotated sideways in preview or output: keep Auto orientation enabled or ensure the source photo has valid EXIF orientation metadata before uploading.',
      'Transparent logo turned white or black: switch Page & Transparency Background from White to Light Gray, Black, or a Custom hex shade that fits your layout.',
      'Image rejected before queue starts: verify the file is authentic JPG, PNG, or WebP under 20 MB and within 8192 × 8192 px (25 MP), and keep batches at 50 images or fewer.',
      'Inline PDF preview appears blank in a restricted browser: click Download PDF directly to open the generated document in your system PDF viewer.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Upload JPG, PNG, or WebP images',
    body: 'Drag and drop files or browse from your device. Every file header and pixel dimension is verified locally inside your browser.',
  },
  {
    step: 2,
    title: 'Arrange page order',
    body: 'Drag thumbnails or use the accessible Up/Down buttons to set the exact page order, add more photos, or remove unwanted files.',
  },
  {
    step: 3,
    title: 'Configure PDF layout settings',
    body: 'Pick A4, Letter, Legal, or Fit to Image, choose Portrait/Landscape/Auto orientation, set margins, Fit or Fill mode, background color, and filename.',
  },
  {
    step: 4,
    title: 'Generate, preview & download PDF',
    body: 'Click Convert to PDF to assemble your multi-page PDF locally in seconds, inspect the output size and preview, and download immediately.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Receipts & expense reports',
    body: 'Combine multiple smartphone photos of paper receipts into a single ordered A4 or Letter PDF ready for accounting submission.',
  },
  {
    title: 'Scanned notes & homework',
    body: 'Turn lecture whiteboard shots or handwritten notebook pages into a clean multi-page PDF without installing mobile scanner apps.',
  },
  {
    title: 'Design mockups & portfolios',
    body: 'Compile crisp PNG or WebP interface screens into a landscape presentation deck using custom background colors and balanced margins.',
  },
  {
    title: 'Private ID & form bundles',
    body: 'Assemble sensitive passport, license, or signed form images into one PDF entirely offline-capable in-session without server storage.',
  },
] as const;

export const SUPPORTED_FORMATS_TABLE = [
  {
    name: 'JPEG (.jpg, .jpeg)',
    mime: 'image/jpeg',
    handling: 'Direct embed when upright & uncropped; EXIF-corrected on Canvas when rotated',
    note: 'Preserves original photo quality without unnecessary re-encoding',
  },
  {
    name: 'PNG (.png)',
    mime: 'image/png',
    handling: 'Lossless embed; transparent pixels composited onto selected background color',
    note: 'Ideal for screenshots, text scans, diagrams, and crisp graphics',
  },
  {
    name: 'WebP (.webp)',
    mime: 'image/webp',
    handling: 'Decoded natively via Canvas and composited onto selected background color',
    note: 'Converts modern WebP graphics into universally compatible PDF pages',
  },
] as const;

export const PRIVACY = {
  heading: 'Strict client-side privacy and local processing',
  paragraphs: [
    'Every step—from magic-byte file verification and thumbnail previewing to Canvas rasterization and PDF assembly via pdf-lib—runs strictly inside your browser tab memory. Zero image bytes are uploaded to any server, third-party API, or cloud queue.',
    'Because no user files leave your device, you can convert confidential documents, family photographs, and client work without signup, watermarks, or daily usage caps. All temporary Object URLs and decoded image bitmaps are released cleanly when you remove items or reset the workspace.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Important limits & practical notes',
  list: [
    'Batch & size caps: Up to 50 images per PDF, 20 MB per image, and 200 MB combined batch size to maintain stable browser performance.',
    'Pixel ceiling: Images exceeding 8192 px on any side or 25 megapixels are blocked before Canvas allocation to prevent tab crashes on mobile hardware.',
    'Supported formats only: Only authentic JPG/JPEG, PNG, and WebP files are accepted; animated GIFs, SVGs, and multi-frame images are rejected with a clear message.',
    'Transparency & cancellation: Transparent PNG/WebP areas are flattened onto your chosen background color in the exported PDF. Conversion can be cancelled between images, while the final PDF binary write completes as a single atomic step.',
  ],
} as const;

export const FAQ = [
  {
    question: 'Are my images uploaded to a server when converting to PDF?',
    answer:
      'No. All image validation, decoding, layout calculation, and PDF assembly run completely inside your browser using JavaScript, Canvas, and pdf-lib. Your photos never leave your device.',
  },
  {
    question: 'Which image formats can I convert to PDF?',
    answer:
      'You can convert JPG, JPEG, PNG, and WebP images. Files are verified by both container signature (magic bytes) and browser image decoding so corrupted or renamed non-image files are safely rejected.',
  },
  {
    question: 'How do I change the order of pages in the final PDF?',
    answer:
      'After uploading your images, drag and drop any image card into a new position or use the Move Up and Move Down buttons next to each thumbnail. The generated PDF follows that exact page sequence.',
  },
  {
    question: 'What is the difference between Fit to Page and Fill Page?',
    answer:
      'Fit to Page keeps the entire image visible inside your margins while preserving its original aspect ratio. Fill Page scales and center-crops overhanging edges so the image fills the full printable box without blank strips.',
  },
  {
    question: 'What does Auto orientation do?',
    answer:
      'When Page Orientation is set to Auto, the converter checks each image’s width and height individually—applying Landscape pages to wide photos and Portrait pages to tall photos within the same PDF.',
  },
  {
    question: 'How are transparent PNG or WebP backgrounds handled in the PDF?',
    answer:
      'Transparent regions are composited onto the Background Color you select in the PDF settings panel (White by default, or Light Gray, Black, or Custom). This avoids dark boxes or unpredictable rendering across PDF readers.',
  },
  {
    question: 'Can I convert a large batch of photos at once?',
    answer:
      'Yes. You can combine up to 50 images (20 MB each, 200 MB total) into one PDF. Images are processed one at a time in sequence to keep memory usage steady across desktop and mobile browsers.',
  },
  {
    question: 'Does this tool add watermarks or limit daily conversions?',
    answer:
      'No. AHADEX Image to PDF Converter is free to use without accounts, email gates, watermarks, or daily conversion limits.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Compress Images', path: '/image-compressor/' },
  { label: 'Resize Images', path: '/image-resizer/' },
  { label: 'Remove Background', path: '/remove-background/' },
  { label: 'Merge PDF', path: '/merge-pdf/' },
  { label: 'Split PDF', path: '/split-pdf/' },
  { label: 'Compress PDF', path: '/pdf-compressor/' },
] as const;

export const REFERENCES = [
  {
    label: 'pdf-lib — Create and Modify PDF Documents in JavaScript',
    url: 'https://pdf-lib.js.org/',
    note: 'Open-source MIT library powering client-side PDF creation and image embedding.',
  },
  {
    label: 'MDN: createImageBitmap() & EXIF Image Orientation',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/createImageBitmap',
    note: 'Browser API used to decode JPG, PNG, and WebP images while honoring camera orientation.',
  },
  {
    label: 'ISO 32000-1 / PDF 1.7 Standard Reference',
    url: 'https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf',
    note: 'Specification defining standard PDF point geometry (72 pt/in) and page boxes.',
  },
] as const;
