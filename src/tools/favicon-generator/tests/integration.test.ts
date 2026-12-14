/**
 * Integration tests for Favicon Generator.
 * Verifies manifest, SEO metadata, multilingual parity, schema, SVG security policy,
 * ICO binary encoding, and web manifest/HTML snippet generation.
 */

import { describe, it, expect } from 'vitest';
import { manifest } from '../manifest';
import {
  HERO,
  DIRECT_ANSWER,
  SECTIONS,
  FAQ,
  HOW_IT_WORKS,
  SUPPORTED_FORMATS,
  LIMITATIONS,
  PRIVACY,
  REFERENCES,
  INTERNAL_LINKS,
} from '../content';
import { metadata } from '../seo';
import { buildSchema } from '../schema';
import { DIRECT_ANSWER as GEO_DIRECT, FACTS, ENTITIES } from '../geo';
import { FAVICON_GENERATOR_TRANSLATIONS } from '../translations';
import {
  buildFaviconHtmlSnippet,
  buildSiteWebManifestJson,
  computeContainRect,
  encodeIcoFromPngEntries,
  inspectIcoBinary,
  validateAndSanitizeSvgText,
  validateFaviconBytes,
} from '../engine';
import { FAVICON_SIZES, ICO_EMBEDDED_SIZES } from '../types';

const MINIMAL_PNG = new Uint8Array([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0,
  0, 31, 21, 196, 137, 0, 0, 0, 10, 73, 68, 65, 84, 120, 156, 99, 0, 1, 0, 0, 5, 0, 1, 13, 10, 45,
  180, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130,
]);

describe('favicon-generator manifest', () => {
  it('has correct slug, trailing-slash path, and launchOrder', () => {
    expect(manifest.slug).toBe('favicon-generator');
    expect(manifest.path).toBe('/favicon-generator/');
    expect(manifest.launchOrder).toBe(12);
  });

  it('is live and indexable', () => {
    expect(manifest.status).toBe('live');
    expect(manifest.indexable).toBe(true);
    expect(manifest.sitemap).toBe(true);
  });

  it('title is 50-70 chars and description is 120-160 chars', () => {
    expect(manifest.title.length).toBeGreaterThanOrEqual(50);
    expect(manifest.title.length).toBeLessThanOrEqual(70);
    expect(manifest.description.length).toBeGreaterThanOrEqual(120);
    expect(manifest.description.length).toBeLessThanOrEqual(160);
  });
});

describe('favicon-generator content quality & localized parity', () => {
  it('has non-empty H1 and mentions key output sizes', () => {
    expect(HERO.h1).toBe('Free Favicon Generator');
    expect(DIRECT_ANSWER).toContain('16x16');
    expect(DIRECT_ANSWER).toContain('512x512');
    expect(DIRECT_ANSWER).toContain('favicon.ico');
  });

  it('total English content exceeds 800 words', () => {
    const allText = [
      HERO.tagline,
      DIRECT_ANSWER,
      ...SECTIONS.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]),
      ...FAQ.flatMap((f) => [f.question, f.answer]),
    ].join(' ');
    const words = allText.split(/\s+/).filter((w) => w.length > 0).length;
    expect(words).toBeGreaterThan(800);
  });

  it('has complete sections, FAQs, steps, formats, limits, privacy, links, and references', () => {
    expect(SECTIONS.length).toBeGreaterThanOrEqual(4);
    expect(FAQ.length).toBeGreaterThanOrEqual(8);
    expect(HOW_IT_WORKS.length).toBeGreaterThanOrEqual(3);
    expect(SUPPORTED_FORMATS.length).toBeGreaterThanOrEqual(3);
    expect(LIMITATIONS.list.length).toBeGreaterThan(0);
    expect(PRIVACY.paragraphs.length).toBeGreaterThan(0);
    expect(INTERNAL_LINKS.length).toBeGreaterThanOrEqual(3);
    expect(REFERENCES.length).toBeGreaterThanOrEqual(2);
    for (const ref of REFERENCES) {
      expect(ref.url).toMatch(/^https:\/\//);
    }
  });

  it('keeps en, bn, and ar dictionaries aligned on sections, steps, and FAQs', () => {
    const en = FAVICON_GENERATOR_TRANSLATIONS.en;
    const bn = FAVICON_GENERATOR_TRANSLATIONS.bn;
    const ar = FAVICON_GENERATOR_TRANSLATIONS.ar;

    expect(bn.content.sections.length).toBe(en.content.sections.length);
    expect(ar.content.sections.length).toBe(en.content.sections.length);
    expect(bn.content.faq.length).toBe(en.content.faq.length);
    expect(ar.content.faq.length).toBe(en.content.faq.length);
    expect(bn.wizard.steps.length).toBe(en.wizard.steps.length);
    expect(ar.wizard.steps.length).toBe(en.wizard.steps.length);
  });
});

describe('favicon-generator SEO, GEO & JSON-LD schema', () => {
  it('has aligned SEO metadata', () => {
    expect(metadata.path).toBe(manifest.path);
    expect(metadata.canonicalPath).toBe('/favicon-generator/');
    expect(metadata.noIndex).toBe(false);
    expect(metadata.title.length).toBeGreaterThanOrEqual(50);
    expect(metadata.description.length).toBeGreaterThanOrEqual(120);
  });

  it('declares GEO facts and entities', () => {
    expect(GEO_DIRECT.length).toBeGreaterThan(50);
    expect(FACTS.length).toBeGreaterThanOrEqual(4);
    expect(ENTITIES.includes('AHADEX Favicon Generator')).toBe(true);
  });

  it('builds valid schema graph per locale', () => {
    for (const locale of ['en', 'bn', 'ar'] as const) {
      const schema = buildSchema('https://ahadex.online', locale);
      expect(schema['@context']).toBe('https://schema.org');
      const webApp = schema['@graph'].find((n) => n['@type'] === 'WebApplication');
      const faqPage = schema['@graph'].find((n) => n['@type'] === 'FAQPage');
      const crumb = schema['@graph'].find((n) => n['@type'] === 'BreadcrumbList');
      expect(webApp).toBeDefined();
      expect(faqPage).toBeDefined();
      expect((crumb?.itemListElement as unknown[] | undefined)?.length).toBe(2);
    }
  });
});

describe('favicon-generator engine pipeline integration', () => {
  it('validates PNG magic bytes, builds multi-frame ICO, HTML tags, and site.webmanifest', () => {
    expect(FAVICON_SIZES).toEqual([16, 32, 48, 180, 192, 512]);
    const validated = validateFaviconBytes(MINIMAL_PNG, 'logo.png', 'image/png');
    expect(validated.format).toBe('png');

    const icoBytes = encodeIcoFromPngEntries(
      ICO_EMBEDDED_SIZES.map((size) => ({ size, pngBytes: MINIMAL_PNG })),
    );
    const inspected = inspectIcoBinary(icoBytes);
    expect(inspected.validHeader).toBe(true);
    expect(inspected.imageCount).toBe(3);
    expect(inspected.entries.map((e) => e.width)).toEqual([16, 32, 48]);
    expect(inspected.entries.every((e) => e.isPngPayload)).toBe(true);

    const html = buildFaviconHtmlSnippet();
    expect(html).toContain('rel="icon"');
    expect(html).toContain('apple-touch-icon.png');
    expect(html).toContain('site.webmanifest');

    const parsedManifest = JSON.parse(buildSiteWebManifestJson('AHADEX'));
    expect(parsedManifest.icons.map((i: { sizes: string }) => i.sizes)).toEqual([
      '192x192',
      '512x512',
    ]);
  });

  it('sanitizes clean SVG with viewBox and preserves aspect ratio in computeContainRect', () => {
    const svg = '<svg viewBox="0 0 200 100"><rect width="200" height="100" fill="#0d9488"/></svg>';
    const clean = validateAndSanitizeSvgText(svg);
    expect(clean.width).toBe(200);
    expect(clean.height).toBe(100);
    expect(clean.cleanSvg).toContain('xmlns="http://www.w3.org/2000/svg"');

    const rect = computeContainRect(clean.width, clean.height, 64, 0);
    expect(rect.width).toBe(64);
    expect(rect.height).toBe(32);
    expect(rect.x).toBe(0);
    expect(rect.y).toBe(16);
  });
});
