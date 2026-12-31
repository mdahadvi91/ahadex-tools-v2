/**
 * Helpful, original, AdSense-ready editorial content, steps, technical limits,
 * and FAQ for AI Image Background Remover. Written strictly for humans with
 * verifiable claims matching the U^2-Netp WASM engine implementation.
 */

export const HERO = {
  h1: 'Free AI Image Background Remover',
  tagline: 'Cut out subjects and export genuine transparent PNG files locally in your browser.',
  trustSignals: [
    'Client-side U²-Netp AI model',
    'Zero image server uploads',
    'True RGBA transparent PNG output',
    'No account or watermark',
  ],
} as const;

export const DIRECT_ANSWER =
  'Remove image backgrounds directly in your browser using AI. No account, no paid API, and no image uploads to our processing servers.';

export const SUPPORTED_FORMATS_TABLE = [
  {
    name: 'JPEG (.jpg, .jpeg)',
    mime: 'image/jpeg',
    transparency: 'Input opaque -> Transparent PNG out',
    note: 'Respects EXIF camera rotation automatically',
  },
  {
    name: 'PNG (.png)',
    mime: 'image/png',
    transparency: 'Preserves existing + cuts background',
    note: 'Supports lossless photographs and graphics',
  },
  {
    name: 'WebP (.webp)',
    mime: 'image/webp',
    transparency: 'Input alpha + AI subject mask',
    note: 'Modern web images converted to transparent PNG',
  },
] as const;

export const SECTIONS = [
  {
    heading: 'Why remove backgrounds locally inside your browser?',
    paragraphs: [
      'Most online background removers require uploading your personal portraits, ID photos, client product shots, or confidential design drafts to remote cloud servers before returning a cutout. AHADEX AI Image Background Remover takes a privacy-first approach: instead of sending your image across the internet, your browser downloads a compact open-source AI model once and performs every pixel calculation directly on your own device.',
      'Because no image bytes ever leave your computer or phone, you avoid upload queues, third-party image retention policies, watermarks, and daily credit limits. Once the model weights are verified and stored in your browser cache, subsequent photos process even faster using local WebAssembly execution.',
    ],
  },
  {
    heading: 'How client-side AI background segmentation works',
    paragraphs: [
      'When you drop or select an image, the browser validates both the file header bytes and image decoding dimensions before any AI code runs. It decodes the photo natively while honoring EXIF orientation metadata so sideways mobile portraits are upright prior to segmentation.',
      'Next, a dedicated Web Worker prepares a normalized 320×320 RGB tensor and feeds it into the U²-Netp (Apache-2.0) deep salient object segmentation network running on ONNX Runtime Web via WebAssembly SIMD. The neural network predicts a per-pixel foreground probability map distinguishing the primary subject from the surrounding scene.',
      'Finally, the postprocessing stage bilinearly upsamples that probability mask back to your image’s original width and height, applies edge-preserving feather smoothing along transitions, clears background RGB values where alpha reaches zero, and writes a true 32-bit RGBA PNG file.',
    ],
  },
  {
    heading: 'Genuine transparent PNG output vs. optional backdrop export',
    paragraphs: [
      'A common frustration with web tools is downloading a file that looks transparent in a preview widget only to discover a baked-in white box or checkerboard pattern when opened in Photoshop, Figma, Canva, or a document editor. This tool combines your original image directly with the computed alpha channel on an HTML5 Canvas/OffscreenCanvas surface and encodes a genuine 32-bit RGBA PNG.',
      'Inside the fullscreen Cutout Studio, you can switch the preview backdrop between a classic checkerboard, pure white, obsidian black, passport blue, red, emerald, amber, or any custom hex color to inspect fine edges for halos. By default, switching backdrop colors only changes the stage behind your cutout so your downloaded PNG always remains fully transparent. If you need a solid white ecommerce photo or blue passport background, open the Backdrop tab in the History panel and enable Include selected backdrop color to export a composited PNG or JPG.',
    ],
  },
  {
    heading: 'Supported image formats, resolution, and safety limits',
    paragraphs: [
      'Version 1 accepts standard raster photographs and graphics in JPG, JPEG, PNG, and WebP formats up to 25 MB per file. To protect mobile devices and browser tabs from running out of memory during high-resolution RGBA canvas compositing, images are capped at 4096×4096 pixels per side and 16 megapixels total.',
      'Animated GIFs, SVGs, and multi-frame images are intentionally excluded because vector files and animation frames require separate editing workflows. If you need to shrink a large PNG or resize an oversized camera photo before cutting out the background, you can run it through our local Image Resizer or Image Compressor first.',
    ],
    list: [
      'Maximum file size: 25 MB per image.',
      'Maximum dimensions: 4096 px width or height (16 MP memory guard).',
      'Supported formats: JPG, JPEG, PNG, and WebP verified by magic-byte inspection.',
      'Output format: Uncompressed/lossless 32-bit RGBA PNG with real alpha transparency.',
    ],
  },
  {
    heading: 'Practical tips for cleaner cutouts with Erase & Restore brushes',
    paragraphs: [
      'Salient object segmentation performs best when there is clear visual contrast in brightness, focus, or color between the main subject and the backdrop. Product photographs shot on clean tabletops, studio headshots, pets against grass or walls, and clearly framed objects yield crisp results automatically.',
      'When a complex scene leaves a small patch of background or trims a strap, hair curl, or handle, switch directly to the Erase or Restore brush inside the fullscreen studio dock. Pick a soft or hard brush tip, adjust the brush size from 8 to 120 px, pinch-zoom with two fingers to inspect details, and use Undo/Redo or the minimizable History panel to roll back any stroke effortlessly. You can also soften transitions anytime with the Edge Feathering slider.',
    ],
  },
  {
    heading: 'Troubleshooting common background removal issues',
    paragraphs: [
      'If a complex scene contains multiple competing subjects or low-contrast shadows, the 320×320 segmentation pass may include part of a nearby object or trim very thin strands of flyaway hair. Cropping tightly around the main subject before uploading often improves subject isolation noticeably.',
      'On older phones or heavily loaded browser tabs, the first-time download of the ~4.4 MB AI model and WebAssembly runtime may take a few seconds depending on your connection. If a download stalls or fails on a flaky mobile network, click Retry to re-fetch and verify the SHA-256 checksum cleanly.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Choose a photo or try the sample',
    body: 'Select a JPG, JPEG, PNG, or WebP file up to 25 MB, or click Try Sample Photo to launch the fullscreen Cutout Studio immediately.',
  },
  {
    step: 2,
    title: 'Run local AI segmentation',
    body: 'The browser loads the verified U²-Netp model (cached after first use) and isolates the foreground subject inside a background Web Worker.',
  },
  {
    step: 3,
    title: 'Refine with Erase, Restore & Backdrop tools',
    body: 'Touch up edges using soft or hard brushes, undo/redo edits via the History panel, compare before/after splits, and preview white, blue, black, or custom backdrops.',
  },
  {
    step: 4,
    title: 'Download transparent PNG or backdrop file',
    body: 'Export a genuine 32-bit RGBA PNG with true alpha transparency—or enable Include selected backdrop color to save a ready-to-use PNG/JPG.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Ecommerce product listings',
    body: 'Isolate shoes, gadgets, bottles, or handmade crafts onto transparent or pure white backdrops without uploading supplier photos.',
  },
  {
    title: 'Profile & CV headshots',
    body: 'Cut out distractions behind a portrait before placing your photo onto a clean resume or professional LinkedIn banner.',
  },
  {
    title: 'Presentations & thumbnails',
    body: 'Extract people or objects cleanly to layer over slides, YouTube thumbnails, posters, and social graphics in any editor.',
  },
  {
    title: 'Private & sensitive photos',
    body: 'Process personal portraits, internal prototypes, or client assets in-browser with zero cloud storage exposure.',
  },
] as const;

export const PRIVACY = {
  heading: 'Strict client-side privacy & model integrity',
  paragraphs: [
    'Your uploaded image bytes never travel over the network. All validation, EXIF decoding, tensor preparation, ONNX WebAssembly inference, mask upscaling, and PNG encoding happen strictly inside your browser tab memory and Web Worker.',
    'The first time you use the tool, your browser fetches the static open-source U²-Netp model file (~4.4 MB) and WebAssembly runtime from AHADEX static hosting and verifies the model against a pinned SHA-256 cryptographic hash before execution. That cached model fetch contains zero user image data.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Known limitations to keep in mind',
  list: [
    'Accuracy on fine details: Because U²-Netp evaluates images at 320×320 resolution, very fine wispy hair, fur, semi-transparent glass, or subjects matching the background color may not cut out cleanly on every photo.',
    'Single salient subject focus: Crowded group scenes or busy backgrounds with multiple competing focal points can cause partial background retention or missed edge details.',
    'First-run asset download: The ~4.4 MB model weights and ~14 MB WebAssembly binary must download on first use before caching locally; internet access is required until cached.',
    'Memory & format limits: Files above 25 MB, dimensions above 4096×4096 px (16 MP), animated GIFs, and SVG vector graphics are intentionally blocked to protect browser stability.',
  ],
} as const;

export const FAQ = [
  {
    question: 'Are my photos uploaded to a server when I remove the background?',
    answer:
      'No. Your photo never leaves your device. Image decoding, AI segmentation, and transparent PNG creation run completely inside your browser via WebAssembly and Web Workers.',
  },
  {
    question: 'Is this AI background remover genuinely free with no API key?',
    answer:
      'Yes. There are no paid APIs, subscriptions, daily limits, or watermarks. The open-source U²-Netp neural network executes locally on your CPU using ONNX Runtime Web.',
  },
  {
    question: 'Does the downloaded file actually have a transparent background?',
    answer:
      'Yes. Unlike tools that fake transparency with a white box, this tool computes a per-pixel alpha channel mask and exports a true 32-bit RGBA PNG file. Opening it in Photoshop, Figma, Canva, or Windows/Mac previewers reveals real transparency.',
  },
  {
    question:
      'If I select a White, Black, or Custom preview background, will it change my download?',
    answer:
      'No—by default, backdrop swatches only change the preview stage behind your cutout so you can inspect edges for halos, and your downloaded PNG remains transparent. If you want that color baked in (for example, a pure white product shot or blue passport background), open the Backdrop tab inside the History panel and enable Include selected backdrop color.',
  },
  {
    question: 'Why does the first run take a few extra seconds to start?',
    answer:
      'On your very first run, the browser downloads the ~4.4 MB U²-Netp AI model and WebAssembly runtime, verifies the SHA-256 checksum, and caches them locally. Future runs skip the network download and start much faster.',
  },
  {
    question: 'Which image formats and resolutions are supported?',
    answer:
      'You can upload JPG, JPEG, PNG, and WebP images up to 25 MB and up to 4096×4096 pixels (16 megapixels). Animated GIFs and SVGs are not supported in this version.',
  },
  {
    question: 'Why are some thin hair strands or glass edges not perfect?',
    answer:
      'Client-side U²-Netp runs at a lightweight 320×320 inference grid so it works smoothly across laptops and phones without GPU servers. High-contrast portraits and products cut cleanly, whereas wispy hair or low-contrast scenes can leave slight edges. Try the Edge Feathering slider or crop closer to your subject.',
  },
  {
    question: 'Can I use the exported transparent PNG images for commercial work?',
    answer:
      'AHADEX adds no watermark or tool usage fee, and the U²-Netp model weights (Apache-2.0) and ONNX Runtime Web engine (MIT) cover the open-source software only. Whether you may use an exported PNG commercially depends on the copyright, license, and permissions of your original source image under applicable law.',
  },
] as const;

export const REFERENCES = [
  {
    label: 'U²-Net: Going Deeper with Nested U-Structure (Apache-2.0)',
    url: 'https://github.com/xuebinqin/U-2-Net',
    note: 'Open-source salient object detection architecture powering u2netp.onnx.',
  },
  {
    label: 'ONNX Runtime Web Documentation (MIT)',
    url: 'https://onnxruntime.ai/docs/tutorials/web/',
    note: 'Client-side WebAssembly neural network execution engine.',
  },
  {
    label: 'MDN: CanvasRenderingContext2D & ImageData Alpha Compositing',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/ImageData',
    note: 'Browser API used to assemble genuine 32-bit RGBA transparent PNG buffers.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Image Compressor', path: '/image-compressor/' },
  { label: 'Image Resizer', path: '/image-resizer/' },
  { label: 'CV Maker', path: '/cv-maker/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;
