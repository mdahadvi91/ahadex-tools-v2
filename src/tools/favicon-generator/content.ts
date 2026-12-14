/**
 * Tool-local editorial documentation and SEO/GEO/AdSense helpful content
 * for AHADEX Favicon Generator.
 */

import { DIRECT_ANSWER } from './geo';

export { DIRECT_ANSWER };

export interface ContentSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly list?: readonly string[];
}

export interface FAQItem {
  readonly question: string;
  readonly answer: string;
}

export const HERO = {
  h1: 'Free Favicon Generator',
  tagline:
    'Create crisp 16x16 to 512x512 PNG app icons, Apple Touch Icons, and a multi-resolution favicon.ico bundle locally in your browser.',
  directAnswer: DIRECT_ANSWER,
  trustSignals: [
    '100% browser-based rendering',
    'Preserves transparency & ratio',
    'Complete ICO + ZIP export',
  ] as const,
} as const;

export const SECTIONS: readonly ContentSection[] = [
  {
    heading: 'Why Websites Need Multiple Favicon Sizes and ICO Assets',
    paragraphs: [
      'Modern browsers, mobile home screens, search engine result pages, and Progressive Web App installers no longer rely on a single 16x16 icon file. Desktop browser tabs typically pull 16x16 or 32x32 assets, high-DPI Retina displays and Windows shortcuts request 32x32 or 48x48 frames, iOS Safari pins 180x180 Apple Touch Icons, and Android home screens or Google Search results read 192x192 and 512x512 PNG entries referenced inside site.webmanifest.',
      'Supplying only one tiny 16x16 graphic causes blurry upscaling on bookmarks and mobile launchers, whereas serving a single uncompressed 512x512 image for every context wastes bandwidth and slows initial tab rendering. AHADEX Favicon Generator builds every recommended dimension in one local pass so your site looks sharp across desktop, mobile, and installable web apps.',
    ],
    list: [
      'favicon.ico (embedded 16x16, 32x32, and 48x48 frames) for legacy browsers, desktop shortcuts, and standard crawler fallback paths.',
      'favicon-16x16.png, favicon-32x32.png, and favicon-48x48.png for browser tabs, bookmarks bars, and search engine favicon crawlers.',
      'apple-touch-icon.png (180x180) for iPhone and iPad Safari home-screen pins and Share Sheet previews.',
      'android-chrome-192x192.png and android-chrome-512x512.png bundled with a ready site.webmanifest configuration for Android and PWA installs.',
    ],
  },
  {
    heading: 'Transparent Backgrounds, Aspect Ratio Preservation, and Padding',
    paragraphs: [
      'A frequent mistake when generating favicons from wide horizontal wordmarks or tall vertical emblems is stretching the artwork forcibly into a square box. Instead of distorting your brand mark, our canvas engine uses centered containment geometry: it computes the largest proportional scale that fits inside the square target canvas while centering the image horizontally and vertically.',
      'By default, transparent alpha channels from PNG and SVG logos stay completely intact so your icon blends seamlessly on both light and dark browser toolbars. If your source artwork is dark monochrome ink or a square JPEG photo that needs clean breathing room on iOS and Android launchers, switch Background Mode to Solid Color, pick a hex tint such as #ffffff or #0f172a, and add 8% to 15% inner padding.',
    ],
  },
  {
    heading: 'Progressive Downscaling & Multi-Frame Binary ICO Encoding',
    paragraphs: [
      'Shrinking a crisp 1024x1024 logo or SVG vector down to 16x16 pixels in a single nearest-step draw often creates jagged edges and muddy thin strokes. When your source graphic is larger than twice the target size, AHADEX performs progressive high-quality canvas downscaling through an intermediate surface before sampling the final icon pixels.',
      'For the classic favicon.ico file, our built-in pure TypeScript binary encoder packs the generated 16x16, 32x32, and 48x48 PNG payloads directly into a standard ICONDIR + ICONDIRENTRY container. That keeps file sizes compact, preserves full 32-bit RGBA alpha transparency, and avoids the color-banding artifacts common with legacy 256-color BMP-in-ICO exports.',
    ],
  },
  {
    heading: 'Strict SVG Sanitization & Binary Magic-Byte Validation',
    paragraphs: [
      'SVG logos are ideal for crisp multi-scale icon rendering, yet raw untrusted SVG XML can carry embedded scripts, inline onload handlers, HTML foreignObject nodes, external network URLs, or XML entity declarations. Before any SVG touches your browser canvas, AHADEX runs a dedicated static security validator that rejects active scripts, event attributes, and remote network references, then renders the cleaned SVG strictly inside an isolated image Blob URL drawn onto an HTML5 Canvas.',
      'Raster PNG and JPEG uploads also go through binary magic-byte header verification rather than trusting file extensions alone, rejecting spoofed files, empty payloads, or oversized canvases exceeding 8192px per side or 25 megapixels.',
    ],
  },
  {
    heading: 'How to Add Your Generated Favicon Pack to Any Website',
    paragraphs: [
      'After downloading the ZIP package, extract all files (favicon.ico, the six PNG icons, and site.webmanifest) into the root public directory of your website or framework project (for example, /public in Vite, Next.js, or Cloudflare Pages, or public_html on Apache and cPanel).',
      'Next, copy the HTML <link> tags shown in the workspace and paste them inside the <head> element of your base HTML layout. Keeping /favicon.ico at your domain root ensures both modern HTML5 link discovery and legacy root-path browser requests locate your site icon automatically.',
    ],
  },
  {
    heading: 'Troubleshooting Blurry Icons and Browser Cache Delays',
    paragraphs: [
      'Browsers cache favicons aggressively across sessions, so replacing favicon files on a server may not immediately change the icon visible in an open tab. If your updated icon does not appear right away after deploying, follow these checks:',
    ],
    list: [
      'Hard refresh or open a private incognito window after deploying your updated favicon files to bypass local browser icon caches.',
      'Avoid using tiny multi-word full brand names inside 16x16 tabs; upload a simplified monogram, emblem, or square mark for crisp recognition at small sizes.',
      'Check dark-mode browser tab contrast using the Dark preview toggle in the workspace; add subtle padding with a light solid background if black strokes disappear against dark browser chrome.',
      'Verify that the <link rel="manifest" href="/site.webmanifest" /> path returns HTTP 200 with valid JSON so PWA icon checks pass without errors.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Upload Your Logo or Square Emblem',
    body: 'Drop a high-resolution PNG, JPG/JPEG, or clean SVG logo (512x512 or larger recommended) up to 10 MB directly from your device.',
  },
  {
    step: 2,
    title: 'Choose Transparency, Solid Fill & Padding',
    body: 'Keep transparent alpha channels for clean tab integration or add a solid background hex color and optional padding (0-25%).',
  },
  {
    step: 3,
    title: 'Preview & Download Full Favicon ZIP',
    body: 'Inspect all 6 rendered PNG sizes across light, dark, and checkerboard previews, copy the <head> tags, and download individual files or the full ZIP pack.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'New Web Apps, SaaS Dashboards & Portfolios',
    body: 'Generate every required desktop tab icon, bookmark badge, and mobile launcher asset for React, Vite, Next.js, Astro, or static HTML sites in seconds.',
  },
  {
    title: 'Progressive Web Apps (PWA) & Web Manifests',
    body: 'Export exact 192x192 and 512x512 PNG icons paired with a preconfigured site.webmanifest ready for Chrome and Android installation prompts.',
  },
  {
    title: 'Google Search & Bookmark Bar Branding',
    body: 'Provide crisp 48x48 and 180x180 PNG icons aligned to search crawler and Apple Safari specifications without distorted cropping.',
  },
  {
    title: 'Pre-Launch Brand & Confidentiality Protection',
    body: 'Convert unreleased startup logos and client emblems locally inside browser memory without sending unpublished artwork to external icon servers.',
  },
] as const;

export const SUPPORTED_FORMATS = [
  {
    name: 'PNG Logo (RGBA)',
    mime: 'image/png',
    handling: 'Preserves full alpha transparency with proportional containment',
    note: 'Recommended input when you need transparent browser tab icons.',
  },
  {
    name: 'SVG Vector Emblem',
    mime: 'image/svg+xml',
    handling: 'Sanitized SVG policy check + sharp vector-to-canvas rasterization',
    note: 'Max 2 MB; active scripts, external URLs, and foreignObject are blocked.',
  },
  {
    name: 'JPEG / JPG Image',
    mime: 'image/jpeg',
    handling: 'Aspect-preserving containment with optional padding & color mat',
    note: 'Great for square photos or solid brand tiles exported as PNG & ICO.',
  },
  {
    name: 'Multi-Frame ICO Output',
    mime: 'image/x-icon',
    handling: 'Encodes 16x16, 32x32, and 48x48 PNG payloads in one binary file',
    note: 'Included in the ZIP archive and downloadable separately.',
  },
] as const;

export const PRIVACY = {
  heading: 'Zero-Upload Local Rendering for Brand Artwork',
  paragraphs: [
    'Client logos, unreleased product marks, and domain configurations are proprietary assets. AHADEX Favicon Generator validates headers, sanitizes SVG text, renders every icon dimension on local HTML5 Canvas elements, encodes the binary ICO container, and packages your ZIP bundle entirely inside your browser tab.',
    'Zero image bytes are sent over the network, stored on external servers, or shared with third-party APIs. Clearing the workspace revokes all generated in-memory preview URLs immediately.',
  ],
} as const;

export const LIMITATIONS = {
  heading: 'Honest Technical Boundaries & Resource Limits',
  list: [
    'Maximum upload size is 10 MB for raster PNG/JPEG files and 2 MB for SVG documents, with decoded source dimensions capped at 8192x8192 pixels (25 MP) to keep browser rendering responsive.',
    'Because SVG sanitization blocks remote font links, external image URLs, and active scripts for security, convert embedded web fonts inside SVG logos to vector outlines before uploading.',
    'Single-icon packs cannot automatically substitute different artwork per breakpoint; if your 16x16 tab needs a simpler glyph than your 512x512 splash icon, run the generator once for each variant.',
    'Dark-mode and mask-icon SVG adaptive CSS styling inside ICO files are not generated automatically; edit downloaded icons manually if your brand needs monochrome macOS pinned-tab SVGs.',
  ],
} as const;

export const FAQ: readonly FAQItem[] = [
  {
    question: 'Which favicon sizes does this generator create?',
    answer:
      'Every run generates six PNG icon sizes (16x16, 32x32, 48x48, 180x180 Apple Touch Icon, 192x192 Android Chrome, and 512x512 PWA icon) plus a multi-resolution favicon.ico containing 16x16, 32x32, and 48x48 frames.',
  },
  {
    question: 'Does the favicon generator upload my logo to a remote server?',
    answer:
      'No. All image decoding, canvas scaling, ICO binary encoding, and ZIP compression execute locally inside your browser memory. Zero files leave your device.',
  },
  {
    question: 'How does transparent background handling work?',
    answer:
      'Transparent mode stays selected by default, preserving alpha transparency from PNG and SVG logos across every generated PNG icon and inside favicon.ico. You can switch to a solid hex background color at any time.',
  },
  {
    question: 'Will a rectangular logo get stretched into a distorted square?',
    answer:
      'No. The engine calculates proportional containment dimensions so wide or tall logos fit neatly inside each square canvas while preserving their original aspect ratio.',
  },
  {
    question: 'Why are SVG scripts or external href attributes blocked?',
    answer:
      'Allowing <script>, inline onload handlers, foreignObject HTML, or external network links inside uploaded SVG files introduces XSS and tracking risks. Stripping and blocking unsafe SVG constructs keeps icon conversion safe in your browser.',
  },
  {
    question: 'How do I install the generated files on my website?',
    answer:
      'Download the ZIP bundle, extract favicon.ico, the PNG icons, and site.webmanifest into your site root or public/ folder, and paste the provided <link> HTML snippet into your document <head>.',
  },
  {
    question: 'Can I download only favicon.ico or one individual PNG size?',
    answer:
      'Yes. In addition to the complete ZIP download, you can click Download favicon.ico directly or download any individual 16x16, 32x32, 48x48, 180x180, 192x192, or 512x512 PNG asset separately.',
  },
  {
    question: 'What source image dimensions give the cleanest favicon results?',
    answer:
      'A crisp square PNG or clean vector SVG of at least 512x512 pixels produces the sharpest scaling across both tiny 16x16 browser tabs and 512x512 PWA install icons.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'Image Resizer', path: '/image-resizer/' },
  { label: 'Image Compressor', path: '/image-compressor/' },
  { label: 'JSON to CSV Converter', path: '/json-to-csv/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
] as const;

export const REFERENCES = [
  {
    label: 'MDN Web Docs – Defining Web App Icons and Favicons',
    url: 'https://developer.mozilla.org/en-US/docs/Web/Manifest/icons',
    note: 'Standard reference for 192x192, 512x512 manifest icons and HTML link integration.',
  },
  {
    label: 'Google Search Central – Define a Favicon to Show in Search Results',
    url: 'https://developers.google.com/search/docs/appearance/favicon-in-search',
    note: 'Official search guidelines recommending multiples of 48px square icons.',
  },
  {
    label: 'W3C Scalable Vector Graphics (SVG) 2 Specification',
    url: 'https://www.w3.org/TR/SVG2/',
    note: 'Core standard defining vector viewport boxes and coordinate scaling.',
  },
] as const;
