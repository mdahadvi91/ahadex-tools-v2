import { describe, expect, it } from 'vitest';
import { toolRoutes } from '../router/route-registry';
import { render } from './entry-server';

describe('App SSR route rendering across all discovered tools and fallback routes', () => {
  it('renders every discovered live tool route with semantic H1, Hero, Content, FAQ, and JSON-LD', () => {
    expect(toolRoutes.length).toBeGreaterThanOrEqual(8);

    for (const route of toolRoutes) {
      const html = render(route.path);
      expect(html).toContain('<h1');
      expect(html).toContain('application/ld+json');
      expect(html).toContain('"@type":"FAQPage"');
      expect(html).toContain('aria-label="Breadcrumb"');
      expect(html).toContain(route.path);
    }
  });

  it('renders localized /bn/ and /ar/ routes via SSR with proper directionality', () => {
    const bnHome = render('/bn/');
    expect(bnHome).toContain('<h1');
    expect(bnHome).toContain('dir="ltr"');
    expect(bnHome).toContain('/bn/merge-pdf/');

    const arTool = render('/ar/merge-pdf/');
    expect(arTool).toContain('<h1');
    expect(arTool).toContain('dir="rtl"');
    expect(arTool).toContain('application/ld+json');
  });

  it('renders AboutPage and ContactPage Schema.org JSON-LD cleanly via SSR', () => {
    const aboutHtml = render('/about/');
    expect(aboutHtml).toContain('"@type":"AboutPage"');
    expect(aboutHtml).toContain('"@type":"BreadcrumbList"');

    const contactHtml = render('/contact/');
    expect(contactHtml).toContain('"@type":"ContactPage"');
    expect(contactHtml).toContain('mdahadvi99@gmail.com');
    expect(contactHtml).toContain('+971507975837');
  });

  it('routes /tools/ and /tools/<slug>/ through Navigate redirects without rendering 404 NotFound', () => {
    for (const legacyPath of ['/tools/', '/bn/tools/', '/ar/tools/', '/tools/cv-maker/']) {
      const html = render(legacyPath);
      expect(html).not.toContain('Page Not Found');
      expect(html).not.toContain('404');
    }
  });

  it('renders the 404 NotFound view for unknown paths', () => {
    const html = render('/does-not-exist/');
    expect(html).toContain('404');
    expect(html).toContain('Page Not Found');
    expect(html).toContain('Back to Home');
  });
});
