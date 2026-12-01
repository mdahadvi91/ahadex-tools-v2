/**
 * Integration tests for the AI Image Background Remover tool.
 * Verifies manifest consistency, content quality, verifiable claims,
 * GEO facts, JSON-LD schema validity, and SEO metadata.
 */

import { describe, expect, it } from 'vitest';
import {
  DIRECT_ANSWER,
  FAQ,
  HERO,
  HOW_IT_WORKS,
  INTERNAL_LINKS,
  LIMITATIONS,
  PRIVACY,
  REFERENCES,
  SECTIONS,
  SUPPORTED_FORMATS_TABLE,
} from '../content';
import { DIRECT_ANSWER as GEO_DIRECT, ENTITIES, FACTS } from '../geo';
import { manifest } from '../manifest';
import { buildSchema } from '../schema';
import { metadata } from '../seo';

describe('remove-background manifest', () => {
  it('has correct slug and canonical trailing-slash path', () => {
    expect(manifest.slug).toBe('remove-background');
    expect(manifest.path).toBe('/remove-background/');
  });

  it('is live, indexable, and included in sitemap', () => {
    expect(manifest.status).toBe('live');
    expect(manifest.indexable).toBe(true);
    expect(manifest.sitemap).toBe(true);
  });

  it('has title and description within healthy SEO lengths', () => {
    expect(manifest.title.length).toBeGreaterThanOrEqual(50);
    expect(manifest.title.length).toBeLessThanOrEqual(70);
    expect(manifest.description.length).toBeGreaterThanOrEqual(120);
    expect(manifest.description.length).toBeLessThanOrEqual(160);
  });
});

describe('remove-background content quality & verifiable claims', () => {
  it('has an H1, direct answer, 6+ sections, 4 steps, and 8+ FAQs', () => {
    expect(HERO.h1).toBe('Free AI Image Background Remover');
    expect(DIRECT_ANSWER.length).toBeGreaterThanOrEqual(80);
    expect(SECTIONS.length).toBeGreaterThanOrEqual(6);
    expect(HOW_IT_WORKS.length).toBe(4);
    expect(FAQ.length).toBeGreaterThanOrEqual(8);
    expect(SUPPORTED_FORMATS_TABLE.length).toBe(3);
    expect(LIMITATIONS.list.length).toBeGreaterThanOrEqual(4);
    expect(PRIVACY.paragraphs.length).toBeGreaterThanOrEqual(2);
    expect(REFERENCES.length).toBeGreaterThanOrEqual(2);
    expect(INTERNAL_LINKS.length).toBeGreaterThanOrEqual(3);
  });

  it('exceeds 600 words of substantive helpful content', () => {
    const allText = [
      HERO.h1,
      HERO.tagline,
      DIRECT_ANSWER,
      ...SECTIONS.flatMap((s) => [s.heading, ...s.paragraphs]),
      ...HOW_IT_WORKS.flatMap((step) => [step.title, step.body]),
      ...LIMITATIONS.list,
      ...PRIVACY.paragraphs,
      ...FAQ.flatMap((f) => [f.question, f.answer]),
    ].join(' ');
    const words = allText.split(/\s+/).filter((w) => w.length > 0).length;
    expect(words).toBeGreaterThan(600);
  });

  it('contains no unverified superlatives or fake perfection guarantees', () => {
    const allText = JSON.stringify({
      HERO,
      DIRECT_ANSWER,
      SECTIONS,
      FAQ,
      LIMITATIONS,
    }).toLowerCase();
    expect(allText).not.toMatch(/\bfastest\b/);
    expect(allText).not.toMatch(/\brevolutionary\b/);
    expect(allText).not.toMatch(/\bworld'?s (?:best|leading|first)\b/);
    expect(allText).not.toMatch(/\b100%\s+(?:accurate|perfect|guaranteed)\b/);
    expect(allText).not.toMatch(/\bguaranteed\b/);
  });
});

describe('remove-background SEO, GEO, and JSON-LD schema', () => {
  it('has valid SEO metadata aligned with manifest path', () => {
    expect(metadata.title.length).toBeGreaterThanOrEqual(50);
    expect(metadata.title.length).toBeLessThanOrEqual(65);
    expect(metadata.description.length).toBeGreaterThanOrEqual(125);
    expect(metadata.description.length).toBeLessThanOrEqual(160);
    expect(metadata.path).toBe(manifest.path);
    expect(metadata.noIndex).toBeFalsy();
  });

  it('exports GEO direct answer, facts, and entities', () => {
    expect(GEO_DIRECT.length).toBeGreaterThan(50);
    expect(FACTS.length).toBeGreaterThanOrEqual(4);
    expect(ENTITIES.some((e) => e.name === 'AI Image Background Remover')).toBe(true);
  });

  it('builds valid WebApplication, FAQPage, and BreadcrumbList JSON-LD graph', () => {
    const schema = buildSchema('https://ahadex.online');
    expect(schema['@context']).toBe('https://schema.org');

    const webApp = schema['@graph'].find(
      (n) => (n as { '@type'?: string })['@type'] === 'WebApplication',
    ) as { name?: string; url?: string; offers?: { price?: string } } | undefined;
    expect(webApp?.name).toBe('AI Image Background Remover');
    expect(webApp?.url).toBe('https://ahadex.online/remove-background/');
    expect(webApp?.offers?.price).toBe('0');

    const faqPage = schema['@graph'].find(
      (n) => (n as { '@type'?: string })['@type'] === 'FAQPage',
    ) as { mainEntity?: unknown[] } | undefined;
    expect(faqPage?.mainEntity?.length).toBe(FAQ.length);

    const breadcrumb = schema['@graph'].find(
      (n) => (n as { '@type'?: string })['@type'] === 'BreadcrumbList',
    ) as { itemListElement?: unknown[] } | undefined;
    expect(breadcrumb?.itemListElement?.length).toBe(2);
  });
});
