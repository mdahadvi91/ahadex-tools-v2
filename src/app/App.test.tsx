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

  it('renders the 404 NotFound view for unknown paths', () => {
    const html = render('/does-not-exist/');
    expect(html).toContain('404');
    expect(html).toContain('Page Not Found');
    expect(html).toContain('Back to Home');
  });
});
