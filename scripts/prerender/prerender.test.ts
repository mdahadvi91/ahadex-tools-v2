import { describe, expect, it } from 'vitest';
import { collectDiscoverySnapshot } from '../discovery/discover-tools';
import { injectPrerenderedDocument } from './generate-prerender';
import { routeToDistHtmlPath, runRouteValidation } from '../validation/validate-routes';

describe('Phase 6 discovery and route validation', () => {
  it('discovers all 19 live tools and 14 static pages across EN, BN, and AR (99 routes total)', async () => {
    const snapshot = await collectDiscoverySnapshot();
    expect(snapshot.liveToolsCount).toBe(19);
    expect(snapshot.routesCount).toBe(99);
    expect(snapshot.routes.map((r) => r.path)).toEqual(
      expect.arrayContaining([
        '/',
        '/bn/',
        '/ar/',
        '/about/',
        '/bn/about/',
        '/ar/about/',
        '/privacy-policy/',
        '/guides/',
        '/bn/guides/',
        '/ar/guides/',
        '/guides/compress-image-under-100kb/',
        '/guides/create-photo-badge-qr-code/',
        '/guides/pick-hex-colors-wcag-contrast/',
        '/image-compressor/',
        '/image-resizer/',
        '/pdf-compressor/',
        '/merge-pdf/',
        '/split-pdf/',
        '/cv-maker/',
        '/bn/cv-maker/',
        '/ar/cv-maker/',
        '/remove-background/',
        '/image-to-pdf/',
        '/image-metadata-remover/',
        '/bn/image-metadata-remover/',
        '/ar/image-metadata-remover/',
        '/blur-photo/',
        '/bn/blur-photo/',
        '/ar/blur-photo/',
        '/json-to-csv/',
        '/bn/json-to-csv/',
        '/ar/json-to-csv/',
        '/favicon-generator/',
        '/bn/favicon-generator/',
        '/ar/favicon-generator/',
        '/online-timer/',
        '/bn/online-timer/',
        '/ar/online-timer/',
        '/word-counter/',
        '/bn/word-counter/',
        '/ar/word-counter/',
        '/scientific-calculator/',
        '/bn/scientific-calculator/',
        '/ar/scientific-calculator/',
        '/pdf-to-jpg/',
        '/bn/pdf-to-jpg/',
        '/ar/pdf-to-jpg/',
        '/online-stopwatch/',
        '/bn/online-stopwatch/',
        '/ar/online-stopwatch/',
        '/qr-code-generator/',
        '/bn/qr-code-generator/',
        '/ar/qr-code-generator/',
        '/color-picker/',
        '/bn/color-picker/',
        '/ar/color-picker/',
      ]),
    );
  });

  it('passes pre-build route discovery validation without issues', async () => {
    const report = await runRouteValidation({ verifyDist: false });
    expect(report.status).toBe('PASS');
    expect(report.issues).toEqual([]);
  });

  it('maps root and subpath routes to trailing-slash folder index.html targets', () => {
    expect(routeToDistHtmlPath('/', '/tmp/dist')).toBe('/tmp/dist/index.html');
    expect(routeToDistHtmlPath('/pdf-compressor/', '/tmp/dist')).toBe(
      '/tmp/dist/pdf-compressor/index.html',
    );
  });
});

describe('Phase 6 static HTML injection', () => {
  it('injects SSR body HTML, flips data-prerender-ready="true", and replaces head metadata cleanly', () => {
    const template = `<!doctype html>
<html lang="en" data-prerender-ready="false">
  <head>
    <title>Default Title</title>
    <meta name="description" content="Default desc" />
    <meta property="og:title" content="Default OG" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

    const rendered = injectPrerenderedDocument(template, '<main><h1>Split PDF</h1></main>', {
      title: 'Split PDF & Extract Pages | AHADEX',
      description: 'Split PDFs locally in your browser.',
      canonicalUrl: 'https://ahadex.online/split-pdf/',
      robotsContent: 'index, follow',
      ogType: 'website',
      ogImage: 'https://ahadex.online/og/split-pdf.png',
      ogImageAlt: 'Split PDF preview',
    });

    expect(rendered).toContain('data-prerender-ready="true"');
    expect(rendered).not.toContain('data-prerender-ready="false"');
    expect(rendered).toContain('<title>Split PDF &amp; Extract Pages | AHADEX</title>');
    expect(rendered).toContain('<link rel="canonical" href="https://ahadex.online/split-pdf/" />');
    expect(rendered).toContain('<meta name="robots" content="index, follow" />');
    expect(rendered).toContain(
      '<meta name="google-adsense-account" content="ca-pub-4139889368032462" />',
    );
    expect(rendered).toContain('<div id="root"><main><h1>Split PDF</h1></main></div>');
    expect(rendered).not.toContain('Default Title');
    expect(rendered).not.toContain('Default desc');
  });

  it('sets Arabic RTL lang/dir, og:locale, alternates, and font link accurately during SSR head injection', () => {
    const template = `<!doctype html>
<html lang="en" dir="ltr" data-prerender-ready="false">
  <head>
    <title>Default Title</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`;

    const rendered = injectPrerenderedDocument(template, '<main><h1>دمج PDF</h1></main>', {
      htmlLang: 'ar',
      dir: 'rtl',
      title: 'دمج ملفات PDF مجاناً | AHADEX',
      description: 'دمج عدة ملفات PDF في مستند واحد داخل المتصفح.',
      canonicalUrl: 'https://ahadex.online/ar/merge-pdf/',
      robotsContent: 'index, follow',
      ogType: 'website',
      ogLocale: 'ar_AR',
      ogLocaleAlternates: ['en_US', 'bn_BD'],
      ogImage: 'https://ahadex.online/og/merge-pdf.png',
      ogImageAlt: 'دمج PDF',
      fontStylesheetHref:
        'https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap',
      alternates: [
        { hreflang: 'en', href: 'https://ahadex.online/merge-pdf/' },
        { hreflang: 'bn', href: 'https://ahadex.online/bn/merge-pdf/' },
        { hreflang: 'ar', href: 'https://ahadex.online/ar/merge-pdf/' },
        { hreflang: 'x-default', href: 'https://ahadex.online/merge-pdf/' },
      ],
    });

    expect(rendered).toContain('<html lang="ar" dir="rtl" data-prerender-ready="true">');
    expect(rendered).toContain('<meta property="og:locale" content="ar_AR" />');
    expect(rendered).toContain('<meta property="og:locale:alternate" content="bn_BD" />');
    expect(rendered).toContain(
      '<link rel="alternate" hreflang="ar" href="https://ahadex.online/ar/merge-pdf/" />',
    );
    expect(rendered).toContain(
      '<link rel="alternate" hreflang="x-default" href="https://ahadex.online/merge-pdf/" />',
    );
    expect(rendered).toContain('family=Cairo');
  });
});
