/**
 * Authoritative English editorial content, FAQ, and references for Color Picker.
 * Exported at module scope for SSG rendering and content validation (>=600 words).
 */

import { DIRECT_ANSWER } from './geo';

export const HERO = {
  h1: 'Hex Color Picker & Contrast Checker',
  tagline:
    'Pick colors, extract palettes from photos, check WCAG 2.2 contrast, and export clean CSS or PNG.',
  subtitle: DIRECT_ANSWER,
};

export { DIRECT_ANSWER };

export const SECTIONS = [
  {
    heading: 'Accurate Hex Color Picker and Multi-Format Converter',
    paragraphs: [
      'A reliable hex colour picker sits at the center of almost every web design, branding, and UI engineering workflow. Designers think in hue and lightness, developers paste hexadecimal color selector codes into CSS and Tailwind configs, and print teams ask for CMYK ink percentages.',
      'In Step 1, selecting a shade on the visual color picker, dragging the red/green/blue or hue/saturation/lightness sliders, typing a 3-digit or 6-digit hex code, or sampling an image keeps every single model synchronized in real time. Copy-ready HEX, RGB, HSL, HSV, and CMYK values eliminate rounding mistakes when handing colors between design files, stylesheets, and print proofs.',
    ],
  },
  {
    heading: 'Understanding HEX, RGB, HSL, HSV, and CMYK Color Models',
    paragraphs: [
      'Each color notation describes the same visible swatch from a different practical angle. Knowing when to use each format keeps stylesheets readable and prevents unexpected shifts between screens and paper.',
    ],
    list: [
      'HEX (#1D4ED8): compact six-character base-16 code used across HTML, CSS, SVG, and design tokens. Shorthand 3-digit codes like #F60 expand cleanly to #FF6600.',
      'RGB (29, 78, 216): additive screen model combining red, green, and blue intensity from 0 to 255. Essential for Canvas graphics, shadows, and alpha transparency.',
      'HSL (224°, 76%, 48%): hue angle, saturation, and lightness percentages. Ideal when building hover states, subtle borders, or accessible dark-mode palettes.',
      'HSV / HSB (224°, 87%, 85%): hue, saturation, and brightness value commonly used in photo editors and digital painting tools.',
      'CMYK (87%, 64%, 0%, 15%): subtractive ink estimate (cyan, magenta, yellow, key black) useful for quick print planning before soft-proofing with your printer’s ICC profile.',
    ],
  },
  {
    heading: 'Pick Dominant Hex Colors Directly From Any Photo',
    paragraphs: [
      'Need to match a brand banner, product photo, or interior design mood board? Upload a PNG, JPG, or WebP image directly inside Step 1—processing runs inside your browser with zero uploads to external servers. Click anywhere on the rendered photo canvas to sample the exact pixel color beneath your cursor.',
      'At the same time, our quantized bucket analyzer extracts the six most dominant distinct hex colors from your photo so you can build an immediate palette in seconds. On browsers that support the native EyeDropper API, a one-click Screen Eyedropper button lets you inspect any pixel visible on your display.',
    ],
  },
  {
    heading: 'Color Harmonies and 9-Step Tint-to-Shade Scales',
    paragraphs: [
      'In Step 2, your chosen color automatically expands into five classic color-theory relationships calculated across the HSL hue wheel. Complementary pairs deliver maximum focal contrast for call-to-action buttons, analogous trios keep editorial layouts calm and cohesive, triadic sets energize illustrations, split-complementary schemes stay balanced without visual vibration, and tetradic groups support complex dashboards and charts.',
      'Below the harmonies, a 9-step tint-to-shade scale (tokens 50 through 900) helps you generate light backgrounds, hover surfaces, muted borders, and high-contrast headings from one brand hue without guessing arbitrary hex values.',
    ],
  },
  {
    heading: 'Why WCAG 2.2 Contrast Checking Matters for Every Interface',
    paragraphs: [
      'Even a visually striking color palette fails real users when body text blends into its background. The W3C Web Content Accessibility Guidelines (WCAG 2.1 and 2.2) measure relative luminance ratio between foreground text and background color on a scale from 1:1 (identical) to 21:1 (pure black on pure white).',
      'Step 2 tests your selected color against pure white, deep slate, and any custom background or foreground color you choose. It flags pass or fail clearly for AA Normal Text (4.5:1), AA Large Text (3:1, 18pt+ or 14pt bold), AAA Normal Text (7:1), and AAA Large Text (4.5:1), with live sample typography so you can judge legibility immediately.',
    ],
  },
  {
    heading: 'Clean Developer Exports on the Final Step',
    paragraphs: [
      'Rather than cluttering the first screen with download clutter, every export lives neatly in Step 3 once your color, harmonies, and contrast pass review. Copy production-ready CSS custom properties (:root), Tailwind v4 @theme tokens, structured JSON, or download crisp SVG and PNG swatch cards formatted for brand guidelines and client handoffs.',
      'Every token keeps consistent naming from 50 to 900 and preserves accessible text contrast labels on the generated swatch card so teammates can read each hexadecimal value effortlessly.',
    ],
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: 'Pick or Sample a Color',
    body: 'Choose a color using the color picker, type a HEX/RGB/HSL value, use the Screen Eyedropper, or upload a photo to click any pixel and view its 6 dominant colors.',
  },
  {
    step: 2,
    title: 'Explore Harmonies & Check Contrast',
    body: 'Inspect five color harmonies, a 9-step tint-to-shade scale, and live W3C WCAG 2.2 AA/AAA contrast ratings against white, dark slate, or any custom pairing.',
  },
  {
    step: 3,
    title: 'Export Code & Download Swatch Card',
    body: 'Copy CSS variables, Tailwind v4 @theme tokens, or JSON—and download your finished palette card in vector SVG or PNG on the final step.',
  },
] as const;

export const USE_CASES = [
  {
    title: 'Brand Identity & Design Systems',
    body: 'Turn a single logo hex code into a balanced 50–900 tonal scale with automatic accessible text recommendations for buttons, badges, and alerts.',
  },
  {
    title: 'Web Accessibility Audits',
    body: 'Verify WCAG 2.2 AA and AAA contrast ratios before shipping landing pages, pricing tables, or mobile navigation bars.',
  },
  {
    title: 'Matching Photography & Social Graphics',
    body: 'Drop a hero photo or product image, extract its dominant hex codes locally, and build matching overlays and banners.',
  },
  {
    title: 'Frontend Development & Print Handoffs',
    body: 'Copy clean Tailwind v4 @theme blocks, CSS custom properties, JSON bundles, or approximate CMYK ink ratios in seconds.',
  },
] as const;

export const PRIVACY = {
  heading: 'Private Browser-Based Processing With Zero Uploads',
  paragraphs: [
    'Every hex conversion, color harmony calculation, WCAG luminance check, image pixel sample, and swatch card export executes inside your browser memory using standard HTML5 Canvas and JavaScript. No uploaded photos, brand palettes, or design tokens ever leave your device.',
    'Because no account or cloud database is required, you can inspect unreleased brand assets, client mockups, or confidential marketing photos with complete confidentiality.',
  ],
};

export const LIMITATIONS = {
  heading: 'Known Limitations & Practical Color Notes',
  list: [
    'CMYK values shown are mathematical sRGB-to-CMYK estimates. Always soft-proof with your commercial printer’s ICC color profile for offset or packaging print runs.',
    'The native Screen EyeDropper button depends on browser support (available in Chromium-based desktop browsers); on other browsers, upload a photo to sample pixels directly on the canvas.',
    'Very large photos are scaled down internally when extracting dominant color buckets so mobile browsers stay responsive.',
    'WCAG 2.2 contrast formulas evaluate solid sRGB opaque colors; translucent overlays or gradients should be tested using their effective blended colors.',
  ],
};

export const FAQ = [
  {
    question:
      'What is the difference between a hex colour picker and a hexadecimal color selector?',
    answer:
      'They refer to the exact same tool: a visual selector that outputs a six-character hexadecimal code (#RRGGBB) representing red, green, and blue intensity for web design, CSS, and graphics.',
  },
  {
    question: 'Are photos I upload to extract colors sent to any server?',
    answer:
      'No. Uploaded images are decoded locally inside your browser using FileReader and HTML5 Canvas. Pixel sampling and dominant palette extraction run strictly in memory on your device.',
  },
  {
    question: 'Can I enter 3-digit shorthand hex codes like #f60 or #0af?',
    answer:
      'Yes. Entering either 3-digit shorthand (#F60) or full 6-digit hex codes (#FF6600)—with or without the leading # symbol—automatically normalizes and updates RGB, HSL, HSV, and CMYK values.',
  },
  {
    question: 'What contrast ratio do I need to pass WCAG 2.2 AA and AAA?',
    answer:
      'WCAG 2.2 requires at least 4.5:1 for AA normal body text, 3:1 for AA large text (18pt+ or 14pt bold), 7:1 for AAA normal text, and 4.5:1 for AAA large text.',
  },
  {
    question: 'Why does the Screen Eyedropper button not appear in every browser?',
    answer:
      'The native EyeDropper API is currently supported in Chromium-based desktop browsers such as Chrome and Edge. On mobile browsers or Safari/Firefox, upload any photo in Step 1 and click directly on the canvas to sample pixels.',
  },
  {
    question: 'Are the CMYK values exact enough for professional offset printing?',
    answer:
      'The displayed CMYK percentages are fast mathematical conversions from sRGB. Because real paper stocks and inks vary, always confirm critical brand colors with your print shop using an ICC profile or physical swatch book.',
  },
  {
    question: 'Which export formats are included on the final step?',
    answer:
      'Step 3 provides one-click copy and download for CSS custom properties (:root), Tailwind v4 @theme blocks, structured JSON, vector SVG swatch cards, and high-resolution PNG palette cards.',
  },
  {
    question: 'Do I have to create an account or pay to export palettes?',
    answer:
      'Never. AHADEX Color Picker is completely free with zero sign-ups, zero watermarks, and unlimited palette exports.',
  },
] as const;

export const INTERNAL_LINKS = [
  { label: 'QR Code Generator', path: '/qr-code-generator/' },
  { label: 'Favicon Generator', path: '/favicon-generator/' },
  { label: 'Image Compressor', path: '/image-compressor/' },
  { label: 'Image Resizer', path: '/image-resizer/' },
  { label: 'Remove Background', path: '/remove-background/' },
] as const;

export const REFERENCES = [
  {
    label: 'W3C WCAG 2.2 — Contrast (Minimum) 1.4.3',
    url: 'https://www.w3.org/TR/WCAG22/#contrast-minimum',
    note: 'Official accessibility standard defining 4.5:1 and 3:1 luminance contrast thresholds.',
  },
  {
    label: 'CSS Color Module Level 4 — W3C',
    url: 'https://www.w3.org/TR/css-color-4/',
    note: 'Specification for hexadecimal, RGB, and HSL notation in modern browsers.',
  },
  {
    label: 'MDN Web Docs — EyeDropper API',
    url: 'https://developer.mozilla.org/en-US/docs/Web/API/EyeDropper_API',
    note: 'Browser capability reference for sampling on-screen pixels.',
  },
] as const;
