/**
 * Authoritative configuration for core informational & legal routes.
 * Shared cleanly between the React app (browser/SSR) and Node build/SEO scripts.
 */

export interface StaticPageRouteConfig {
  readonly slug: string;
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly indexable: boolean;
  readonly sitemap: boolean;
  readonly priority: string;
}

export const STATIC_PAGE_ROUTES: readonly StaticPageRouteConfig[] = [
  {
    slug: 'home',
    path: '/',
    title: 'AHADEX Tools – Free Image, PDF & CV Tools (No Upload)',
    description:
      'Compress images, optimize PDFs, remove backgrounds & build CVs locally in your browser. Free, no signup, no watermarks—English, Bengali & Arabic (RTL).',
    indexable: true,
    sitemap: true,
    priority: '1.0',
  },
  {
    slug: 'about',
    path: '/about/',
    title: 'About AHADEX Tools - Privacy-First Browser Utilities',
    description:
      'Learn how AHADEX Tools processes images and documents locally in your browser without uploading files to external servers.',
    indexable: true,
    sitemap: true,
    priority: '0.5',
  },
  {
    slug: 'contact',
    path: '/contact/',
    title: 'Contact AHADEX Tools - Feedback & Support',
    description:
      'Get in touch with the AHADEX Tools team for bug reports, feature suggestions, privacy questions, or general inquiries.',
    indexable: true,
    sitemap: true,
    priority: '0.4',
  },
  {
    slug: 'privacy-policy',
    path: '/privacy-policy/',
    title: 'Privacy Policy - Local Browser File Processing | AHADEX Tools',
    description:
      'Read the AHADEX Tools privacy policy explaining local browser-based file processing, analytics consent, cookies, and strict data handling.',
    indexable: true,
    sitemap: true,
    priority: '0.4',
  },
  {
    slug: 'terms',
    path: '/terms/',
    title: 'Terms of Service - Browser File Utilities | AHADEX Tools',
    description:
      'Review the terms of service governing the free client-side image and PDF utilities provided on AHADEX Tools, including acceptable use limits.',
    indexable: true,
    sitemap: true,
    priority: '0.4',
  },
  {
    slug: 'disclaimer',
    path: '/disclaimer/',
    title: 'Disclaimer - Browser File Processing & Limits | AHADEX Tools',
    description:
      'Important disclaimers regarding client-side file processing, output verification, and service availability across AHADEX Tools.',
    indexable: true,
    sitemap: true,
    priority: '0.3',
  },
  {
    slug: 'cookie-policy',
    path: '/cookie-policy/',
    title: 'Cookie Policy - Consent Storage & Preferences | AHADEX Tools',
    description:
      'Details on how AHADEX Tools uses essential browser storage, consent preferences, and optional analytics cookies cleanly and transparently.',
    indexable: true,
    sitemap: true,
    priority: '0.3',
  },
  {
    slug: 'guides',
    path: '/guides/',
    title: 'Practical Guides – Image, PDF & CV Tips | AHADEX Tools',
    description:
      'Step-by-step browser guides to compress images under 100 KB, remove GPS EXIF data, shrink PDFs for email, and build ATS-friendly CVs with zero uploads.',
    indexable: true,
    sitemap: true,
    priority: '0.7',
  },
  {
    slug: 'guides/compress-image-under-100kb',
    path: '/guides/compress-image-under-100kb/',
    title: 'Compress an Image Under 100 KB or 200 KB Free | AHADEX',
    description:
      'Step-by-step guide to shrinking JPG, PNG & WebP photos under 100 KB or 200 KB for visa, passport & job portals locally with zero server uploads.',
    indexable: true,
    sitemap: true,
    priority: '0.7',
  },
  {
    slug: 'guides/remove-gps-exif-before-sharing',
    path: '/guides/remove-gps-exif-before-sharing/',
    title: 'Remove GPS Location & EXIF Data from Photos | AHADEX',
    description:
      'Learn what hidden GPS, camera & timestamp tags live inside iPhone and Android photos and how to strip EXIF metadata locally before sharing online.',
    indexable: true,
    sitemap: true,
    priority: '0.7',
  },
  {
    slug: 'guides/shrink-pdf-for-email',
    path: '/guides/shrink-pdf-for-email/',
    title: 'Shrink a PDF for Email Without Blurry Text | AHADEX',
    description:
      'Learn when lossless PDF object-stream optimization shrinks documents instantly and how to handle bulky scanned PDFs safely inside your browser.',
    indexable: true,
    sitemap: true,
    priority: '0.7',
  },
  {
    slug: 'guides/build-ats-friendly-cv-pdf',
    path: '/guides/build-ats-friendly-cv-pdf/',
    title: 'Build an ATS-Friendly CV in EN, BN & Arabic | AHADEX',
    description:
      'Practical guide to choosing clean single-column CV templates, handling Bengali & Arabic RTL PDF text, and exporting job-ready resumes locally for free.',
    indexable: true,
    sitemap: true,
    priority: '0.7',
  },
  {
    slug: 'guides/create-photo-badge-qr-code',
    path: '/guides/create-photo-badge-qr-code/',
    title: 'Create a Scannable QR Code on Any Photo Badge | AHADEX',
    description:
      'Learn how to add scannable URL, phone, WhatsApp, Wi-Fi & vCard QR badges onto posters, menus & photos without cropping or blur—100% locally in your browser.',
    indexable: true,
    sitemap: true,
    priority: '0.7',
  },
  {
    slug: 'guides/pick-hex-colors-wcag-contrast',
    path: '/guides/pick-hex-colors-wcag-contrast/',
    title: 'Pick Exact HEX Colors from Photos & Pass WCAG 2.2 | AHADEX',
    description:
      'Use zoom and a pixel loupe to sample exact HEX, RGB & HSL codes from any photo, build balanced color palettes, and verify WCAG 2.2 AA/AAA text contrast.',
    indexable: true,
    sitemap: true,
    priority: '0.7',
  },
] as const;
