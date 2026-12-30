/**
 * Content constants for the Image Resizer tool. All claims must be
 * verifiable from the engine code or network behavior.
 */

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContentSection {
  heading: string;
  paragraphs: readonly string[];
  list?: readonly string[];
}

export interface FormatInfo {
  name: string;
  mime: string;
  lossy: boolean;
  transparency: boolean;
  note: string;
}

export interface UseCase {
  title: string;
  body: string;
}

export interface Reference {
  label: string;
  url: string;
  note: string;
}

export interface InternalLink {
  label: string;
  path: string;
}

export const HERO = {
  h1: 'Image Resizer',
  tagline:
    'Resize JPG, PNG, WebP, GIF and AVIF images to exact pixel dimensions, percentages, or presets in a fullscreen batch studio.',
  subtitle:
    'No account required. Files are processed in browser memory and never transmitted to a server.',
  trustSignals: ['Runs in your browser', 'Batch ZIP ready', 'No file upload'],
} as const;

export const DIRECT_ANSWER =
  'Image Resizer is a free browser-based batch studio that changes the pixel dimensions of JPG, PNG, WebP, GIF and AVIF images with aspect-ratio lock, social media presets, live before-and-after compare, per-photo overrides, and ZIP export. Files stay in local browser memory with no account or upload required.';

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'What this tool does',
    paragraphs: [
      'This fullscreen batch image resizer changes the width and height of one or multiple photos in pixels, by percentage, or using curated social media and ID presets like 1080×1080 for Instagram, 1280×720 for YouTube thumbnails, or 300×300 for passport avatars. Every resize runs inside your browser using the Canvas API and a Web Worker.',
      'Use the Aspect Ratio Lock to resize mixed portrait, square, and landscape photos without stretching faces or logos. You can switch between All Photos and This Photo to assign custom dimensions to a single image, inspect results with the live Original vs Resized split slider, and download every resized file together as one ZIP archive.',
    ],
    list: [
      'Input formats: JPG, PNG, WebP, GIF, AVIF (up to 25 MB each)',
      'Output formats: JPEG, WebP, PNG with live quality control',
      'Fullscreen batch studio with filmstrip and minimizable Queue panel',
      'Exact pixel dimensions, percentage scaling, and social media presets',
      'Aspect ratio lock plus Keep Ratio / Exact Box preset modes',
      'Per-photo custom overrides (All Photos vs This Photo)',
      'Live split Compare slider, pinch-to-zoom, and instant ZIP download',
    ],
  },
  {
    heading: 'How resizing works',
    paragraphs: [
      'When you add a file, the browser reads it into memory as a Blob and passes it to a Web Worker. The worker decodes the image, draws it onto an offscreen canvas at the target dimensions, and re-encodes it at the chosen quality. The result is passed back to the page as a downloadable Blob.',
      'The Canvas API uses high-quality interpolation (browser-dependent) to resample pixels. Downscaling by large factors can lose fine detail because information is discarded. Upscaling by large factors can produce blur because no new information is created.',
      'If you resize the same image several times in a row, each resize works from the previous output. Start from the original file when possible to avoid cumulative quality loss.',
    ],
  },
  {
    heading: 'When to use which size',
    paragraphs: ['The right size depends on where the image will be displayed.'],
    list: [
      'Website hero image: 1920 to 2560 px wide. Keep under 500 KB.',
      'Blog inline image: 800 to 1200 px wide. 60 to 150 KB.',
      'Thumbnail: 150 to 300 px wide. Under 30 KB.',
      'Instagram square: 1080 x 1080 px. Under 1 MB.',
      'Instagram portrait: 1080 x 1350 px.',
      'Instagram story / Reel: 1080 x 1920 px.',
      'Twitter post: 1200 x 675 px.',
      'YouTube thumbnail: 1280 x 720 px.',
      'Facebook cover: 820 x 312 px.',
    ],
  },
  {
    heading: 'File size vs image dimensions',
    paragraphs: [
      'File size and pixel dimensions are different. Dimensions control how many pixels the image contains; file size is how many bytes those pixels take up. Reducing dimensions usually reduces file size, but not always proportionally.',
      'For example, a 4000x3000 JPEG at quality 85 might be 2 MB. Resizing it to 2000x1500 (half the width and height) gives roughly one quarter the pixel count and a correspondingly smaller file, often 400 to 700 KB. Re-encoding at a different quality can change this further.',
      'If file size is your primary concern, use the Image Compressor tool instead. If dimensions are your primary concern, this is the right tool. If both matter, resize first, then compress the result.',
    ],
  },
  {
    heading: 'Privacy and data handling',
    paragraphs: [
      'Your image is decoded and resampled inside browser memory on your own device without uploading the file to any server. Closing or reloading the tab immediately clears the temporary image buffers.',
      'Only the static page assets—markup, client script bundle, stylesheets, and interface graphics—are fetched over HTTPS when you open the page. Your source photos and resized outputs stay inside local memory.',
      'Optional usage metrics remain turned off until you explicitly accept analytics in the privacy banner. Even when enabled, only high-level interaction events and coarse file-size ranges are logged—never pixel dimensions, filenames, or image bytes.',
    ],
  },
  {
    heading: 'Limitations',
    paragraphs: [
      'Downscaling discards information permanently. If you might need the original later, keep a copy.',
      'Upscaling cannot create detail that was not in the original. A blurry upscaled image is still blurry.',
      'The maximum input size is 25 MB per image, and the maximum decoded pixel count is 25 megapixels. Files above these limits fail before processing begins.',
      'The output format defaults to the input format. GIF animation is not preserved; only the first frame is used.',
    ],
  },
  {
    heading: 'Troubleshooting common resizing issues',
    paragraphs: [
      'Most unexpected resize results come from upscaling low-resolution originals, mismatching aspect ratios when unlocking width and height, or losing PNG alpha channels by exporting to JPEG.',
      'Checking your target dimensions against the original image ratio and matching the output format to the platform requirement usually fixes the problem in one pass.',
    ],
    list: [
      'Result looks blurry or pixelated: avoid enlarging images past 100% of their original width; canvas interpolation cannot invent new sharp edges.',
      'Subject looks stretched or squashed: enable "Maintain aspect ratio" so height scales automatically from width, or crop before resizing.',
      'Transparent background turned white: switch output format from JPEG to WebP or PNG to preserve alpha transparency.',
      'File rejected before resizing: stay under 25 MB per file and 25 megapixels decoded, or trim oversized exports one image at a time.',
    ],
  },
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Add images',
    body: 'Drag one or more images into the drop zone, or click to open your file browser.',
  },
  {
    step: 2,
    title: 'Choose dimensions',
    body: 'Enter exact pixel dimensions, pick a preset, or scale by percentage. Lock the aspect ratio to keep proportions.',
  },
  {
    step: 3,
    title: 'Download',
    body: 'The browser resizes each file locally. Download the result when complete.',
  },
] as const;

export const USE_CASES: readonly UseCase[] = [
  {
    title: 'Preparing social media posts',
    body: 'Use presets for Instagram, Twitter and YouTube thumbnail sizes. No need to remember the pixel dimensions.',
  },
  {
    title: 'Website image optimization',
    body: 'Downscale large photos to the size they will appear on the page. Smaller files load faster.',
  },
  {
    title: 'Fitting email attachments',
    body: 'Some email providers block very large attachments. Resizing to 800 px wide keeps the file small.',
  },
  {
    title: 'Thumbnail generation',
    body: 'Generate thumbnails at 150 or 300 px for galleries and cards.',
  },
];

export const SUPPORTED_INPUT_FORMATS: readonly FormatInfo[] = [
  {
    name: 'JPEG',
    mime: 'image/jpeg',
    lossy: true,
    transparency: false,
    note: 'Standard for photos.',
  },
  {
    name: 'PNG',
    mime: 'image/png',
    lossy: false,
    transparency: true,
    note: 'Lossless, supports alpha.',
  },
  {
    name: 'WebP',
    mime: 'image/webp',
    lossy: true,
    transparency: true,
    note: 'Modern format, small files.',
  },
  {
    name: 'GIF',
    mime: 'image/gif',
    lossy: false,
    transparency: true,
    note: 'Single-frame output only.',
  },
  {
    name: 'AVIF',
    mime: 'image/avif',
    lossy: true,
    transparency: true,
    note: 'Input only; output pending.',
  },
];

export const PRIVACY = {
  heading: 'Privacy summary',
  paragraphs: [
    'Files are loaded into browser memory and processed by a Web Worker running on your device. The file is not sent to a server for resizing.',
    'Optional usage analytics are recorded only with your explicit consent and contain aggregate tool-level counts rather than filenames or image dimensions.',
    'Your preference is saved locally so you can update or withdraw consent anytime.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Limits to be aware of',
  list: [
    'Maximum input size: 25 MB per image.',
    'Maximum decoded pixels: 25 million.',
    'GIF output is not supported; only the first frame is used.',
    'AVIF output is not supported yet; use WebP or JPEG.',
    'Upscaling cannot add detail that was not in the original.',
    'Downscaling discards information permanently.',
    'PNG output is lossless and may produce larger files than JPEG or WebP.',
  ],
} as const;

export const FAQ: readonly FAQItem[] = [
  {
    question: 'Does resizing upload my photos to a remote server?',
    answer:
      'No. The file is read into browser memory and resized by code running locally in your browser. The file is not transmitted to a server for processing.',
  },
  {
    question: 'What file size can I resize?',
    answer:
      'Each input image may be up to 25 MB (and up to 25 megapixels decoded), preventing browser memory exhaustion during canvas resampling.',
  },
  {
    question: 'Which file formats can I resize and export?',
    answer:
      'The resizer reads JPG, JPEG, PNG, WebP, GIF, and AVIF files and exports resized images as JPEG, WebP, or PNG (GIF exports use the first frame).',
  },
  {
    question: 'Will resizing reduce image quality?',
    answer:
      'Downscaling discards information, so the result will have fewer pixels. Upscaling cannot add detail. Choose the exact size you need and keep the original file.',
  },
  {
    question: 'Can I maintain the aspect ratio?',
    answer:
      'Yes. When only one dimension is set, the other is calculated from the original aspect ratio. You can also enter both dimensions to stretch the image.',
  },
  {
    question: 'Can I resize multiple images at once?',
    answer:
      'Yes. Add multiple files into the fullscreen batch studio; resize every photo together with shared dimensions or give any single photo custom settings under This Photo, then download individually or all together in one ZIP archive.',
  },
  {
    question: 'Do resized downloads include a watermark or login step?',
    answer:
      'Every resized download is completely watermark-free and requires no account or registration.',
  },
  {
    question: 'What are common social media sizes?',
    answer:
      'Instagram square: 1080x1080. Instagram portrait: 1080x1350. Instagram story: 1080x1920. Twitter post: 1200x675. YouTube thumbnail: 1280x720. Facebook cover: 820x312.',
  },
  {
    question: 'Can I keep resizing if my connection drops?',
    answer:
      'Once loaded, resizing runs locally in your browser without server round-trips, though offline execution is not guaranteed because no service worker is registered.',
  },
  {
    question: 'Does resizing the same image twice reduce quality?',
    answer:
      'Yes, especially if the format is JPEG or WebP. Each re-encode loses some quality. Start from the original file whenever possible.',
  },
];

export const REFERENCES: readonly Reference[] = [
  {
    label: 'MDN: Using the Canvas API',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API',
    note: 'The browser API used for resizing.',
  },
  {
    label: 'MDN: Web Workers',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API',
    note: 'The mechanism that keeps processing off the main thread.',
  },
  {
    label: 'MDN: ImageBitmap',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/ImageBitmap',
    note: 'The decoded image format used by the resizer.',
  },
];

export const INTERNAL_LINKS: readonly InternalLink[] = [
  { label: 'Image Compressor', path: '/image-compressor/' },
  { label: 'Image to PDF', path: '/image-to-pdf/' },
  { label: 'Remove Background', path: '/remove-background/' },
  { label: 'About AHADEX Tools', path: '/about/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
];

/** Output format options for the UI select. */
export const OUTPUT_FORMATS = [
  { value: 'jpeg' as const, label: 'JPEG', note: 'Smaller, no transparency' },
  { value: 'webp' as const, label: 'WebP', note: 'Modern, smaller files' },
  { value: 'png' as const, label: 'PNG', note: 'Lossless, larger files' },
] as const;
