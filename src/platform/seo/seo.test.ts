import { afterEach, describe, expect, it } from 'vitest';
import { resetEnvironmentCacheForTesting } from '../../config/environment';
import { applyRouteSeo } from './index';

describe('applyRouteSeo document head synchronization', () => {
  const originalSiteUrl = process.env.VITE_SITE_URL;

  afterEach(() => {
    document.head
      .querySelectorAll(
        'meta[name="description"], meta[name="robots"], meta[property="og:title"], meta[property="og:description"], meta[property="og:locale"], meta[property="og:url"], meta[name="twitter:title"], meta[name="twitter:description"], link[rel="canonical"], link[rel="alternate"]',
      )
      .forEach((el) => el.remove());
    document.title = '';
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    if (originalSiteUrl === undefined) delete process.env.VITE_SITE_URL;
    else process.env.VITE_SITE_URL = originalSiteUrl;
    resetEnvironmentCacheForTesting();
  });

  it('creates missing meta description, hreflang alternates, and canonical link elements with normalized trailing slash', () => {
    process.env.VITE_SITE_URL = 'https://ahadex.online';
    resetEnvironmentCacheForTesting();

    applyRouteSeo({
      path: 'split-pdf',
      title: 'Split PDF | AHADEX Tools',
      description: 'Split PDF documents locally in your browser.',
      indexable: true,
      sitemap: true,
    });

    expect(document.title).toBe('Split PDF | AHADEX Tools');
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dir).toBe('ltr');
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'Split PDF documents locally in your browser.',
    );
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );
    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      'Split PDF | AHADEX Tools',
    );
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe(
      'Split PDF documents locally in your browser.',
    );
    expect(document.querySelector('meta[name="twitter:title"]')?.getAttribute('content')).toBe(
      'Split PDF | AHADEX Tools',
    );
    expect(
      document.querySelector('meta[name="twitter:description"]')?.getAttribute('content'),
    ).toBe('Split PDF documents locally in your browser.');
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://ahadex.online/split-pdf/',
    );
    expect(
      document.querySelector('link[rel="alternate"][hreflang="bn"]')?.getAttribute('href'),
    ).toBe('https://ahadex.online/bn/split-pdf/');
    expect(
      document.querySelector('link[rel="alternate"][hreflang="ar"]')?.getAttribute('href'),
    ).toBe('https://ahadex.online/ar/split-pdf/');
    expect(
      document.querySelector('link[rel="alternate"][hreflang="x-default"]')?.getAttribute('href'),
    ).toBe('https://ahadex.online/split-pdf/');
  });

  it('updates existing meta description and handles Arabic RTL + Bengali canonical URLs cleanly', () => {
    process.env.VITE_SITE_URL = 'https://ahadex.online';
    resetEnvironmentCacheForTesting();

    const meta = document.createElement('meta');
    meta.setAttribute('name', 'description');
    meta.setAttribute('content', 'Old description');
    document.head.appendChild(meta);

    const canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    canonical.setAttribute('href', 'https://ahadex.online/old/');
    document.head.appendChild(canonical);

    applyRouteSeo({
      path: '/ar/merge-pdf/',
      title: 'دمج ملفات PDF',
      description: 'ادمج ملفات PDF محلياً في متصفحك.',
      indexable: true,
      sitemap: true,
    });

    expect(document.querySelectorAll('meta[name="description"]').length).toBe(1);
    expect(meta.getAttribute('content')).toBe('ادمج ملفات PDF محلياً في متصفحك.');
    expect(canonical.getAttribute('href')).toBe('https://ahadex.online/ar/merge-pdf/');
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe(
      'ar_AR',
    );
  });

  it('sets robots to noindex, follow when route indexable is false', () => {
    applyRouteSeo({
      path: '/private-draft/',
      title: 'Private Draft',
      description: 'Not indexed.',
      indexable: false,
      sitemap: false,
    });
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, follow',
    );
  });
});
