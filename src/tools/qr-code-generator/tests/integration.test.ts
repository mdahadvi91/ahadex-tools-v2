import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../../../i18n/context';
import { manifest } from '../manifest';
import Page from '../Page';
import { buildSchema } from '../schema';

describe('QR Code Generator integration', () => {
  it('renders complete SSR page markup with H1, visual guide, and FAQ in EN, BN, and AR', () => {
    for (const locale of ['en', 'bn', 'ar'] as const) {
      const initialEntry = locale === 'en' ? manifest.path : `/${locale}${manifest.path}`;
      const html = renderToStaticMarkup(
        createElement(
          MemoryRouter,
          { initialEntries: [initialEntry] },
          createElement(LocaleProvider, null, createElement(Page)),
        ),
      );
      expect(html).toContain('<h1');
      expect(html).toContain('how-to-use-visual-guide');
      const graph = buildSchema('https://ahadex.online', locale)['@graph'] as ReadonlyArray<
        Record<string, unknown>
      >;
      expect(graph.some((n) => n['@type'] === 'WebApplication')).toBe(true);
      expect(graph.some((n) => n['@type'] === 'HowTo')).toBe(true);
      expect(graph.some((n) => n['@type'] === 'FAQPage')).toBe(true);
      expect(graph.some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
    }
  });
});
