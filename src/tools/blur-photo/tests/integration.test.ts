/**
 * Integration tests covering manifest, SEO metadata, localized JSON-LD, and SSR HTML rendering.
 */

import { describe, expect, it } from 'vitest';
import { render } from '../../../app/entry-server';
import { manifest } from '../manifest';
import { buildSchema } from '../schema';
import { metadata as seo } from '../seo';

describe('blur-photo manifest, SEO, schema, and SSR HTML', () => {
  it('declares consistent slug, canonical path, and multilingual metadata', () => {
    expect(manifest.slug).toBe('blur-photo');
    expect(manifest.path).toBe('/blur-photo/');
    expect(manifest.launchOrder).toBe(10);
    expect(seo.canonicalPath).toBe('/blur-photo/');
    expect(seo.indexable).toBe(true);
    expect(seo.title.toLowerCase()).toContain('blur photo online');

    const schemaEn = buildSchema('https://ahadex.online', 'en');
    expect(schemaEn['@graph']).toHaveLength(3);
    expect((schemaEn['@graph'][0] as { url: string }).url).toBe(
      'https://ahadex.online/blur-photo/',
    );
  });

  it('renders complete SSR HTML across EN, BN, and AR routes with H1, FAQ, and schema', () => {
    const enHtml = render('/blur-photo/');
    expect(enHtml).toContain('Free Privacy Photo Blur &amp; Redact Tool');
    expect(enHtml).toContain('Frequently Asked Questions');
    expect(enHtml).toContain('"@type":"FAQPage"');

    const bnHtml = render('/bn/blur-photo/');
    expect(bnHtml).toContain('dir="ltr"');
    expect(bnHtml).toContain('ফ্রি ছবি ব্লার ও প্রাইভেসি সেন্সর টুল');
    expect(bnHtml).toContain('"inLanguage":"bn"');

    const arHtml = render('/ar/blur-photo/');
    expect(arHtml).toContain('dir="rtl"');
    expect(arHtml).toContain('أداة تمويه الصور وإخفاء البيانات الحساسة مجاناً');
    expect(arHtml).toContain('"inLanguage":"ar"');
  });
});
