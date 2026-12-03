import { afterEach, describe, expect, it } from 'vitest';
import { resetEnvironmentCacheForTesting } from '../../config/environment';
import { applyRouteSeo } from './index';

describe('applyRouteSeo document head synchronization', () => {
  const originalSiteUrl = process.env.VITE_SITE_URL;

  afterEach(() => {
    document.head
      .querySelectorAll('meta[name="description"], link[rel="canonical"]')
      .forEach((el) => el.remove());
    document.title = '';
    if (originalSiteUrl === undefined) delete process.env.VITE_SITE_URL;
    else process.env.VITE_SITE_URL = originalSiteUrl;
    resetEnvironmentCacheForTesting();
  });

  it('creates missing meta description and canonical link elements with normalized trailing slash', () => {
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
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'Split PDF documents locally in your browser.',
    );
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://ahadex.online/split-pdf/',
    );
  });

  it('updates existing meta description and handles root homepage canonical URL cleanly', () => {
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
      path: '/',
      title: 'AHADEX Tools Home',
      description: 'Updated home description.',
      indexable: true,
      sitemap: true,
    });

    expect(document.querySelectorAll('meta[name="description"]').length).toBe(1);
    expect(meta.getAttribute('content')).toBe('Updated home description.');
    expect(canonical.getAttribute('href')).toBe('https://ahadex.online/');
  });
});
