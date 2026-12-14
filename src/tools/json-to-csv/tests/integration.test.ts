/**
 * Integration tests for JSON to CSV Converter.
 * Verifies manifest, SEO metadata, multilingual content parity, schema,
 * and end-to-end JSON-to-CSV conversion workflows.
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
import { JSON_TO_CSV_TRANSLATIONS } from '../translations';
import { convertJsonToCsv, convertJsonToCsvAsync } from '../engine';

describe('json-to-csv manifest', () => {
  it('has correct slug, trailing-slash path, and launchOrder', () => {
    expect(manifest.slug).toBe('json-to-csv');
    expect(manifest.path).toBe('/json-to-csv/');
    expect(manifest.launchOrder).toBe(11);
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

describe('json-to-csv content quality & localized parity', () => {
  it('has non-empty H1 and formats in direct answer', () => {
    expect(HERO.h1).toBe('Free JSON to CSV Converter');
    expect(DIRECT_ANSWER).toContain('JSON');
    expect(DIRECT_ANSWER).toContain('CSV');
    expect(DIRECT_ANSWER).toContain('RFC 4180');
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
    const en = JSON_TO_CSV_TRANSLATIONS.en;
    const bn = JSON_TO_CSV_TRANSLATIONS.bn;
    const ar = JSON_TO_CSV_TRANSLATIONS.ar;

    expect(bn.content.sections.length).toBe(en.content.sections.length);
    expect(ar.content.sections.length).toBe(en.content.sections.length);
    expect(bn.content.faq.length).toBe(en.content.faq.length);
    expect(ar.content.faq.length).toBe(en.content.faq.length);
    expect(bn.wizard.steps.length).toBe(en.wizard.steps.length);
    expect(ar.wizard.steps.length).toBe(en.wizard.steps.length);
  });
});

describe('json-to-csv SEO, GEO & JSON-LD schema', () => {
  it('has aligned SEO metadata', () => {
    expect(metadata.path).toBe(manifest.path);
    expect(metadata.canonicalPath).toBe('/json-to-csv/');
    expect(metadata.noIndex).toBe(false);
    expect(metadata.title.length).toBeGreaterThanOrEqual(50);
    expect(metadata.description.length).toBeGreaterThanOrEqual(120);
  });

  it('declares GEO facts and entities', () => {
    expect(GEO_DIRECT.length).toBeGreaterThan(50);
    expect(FACTS.length).toBeGreaterThanOrEqual(4);
    expect(ENTITIES.includes('AHADEX JSON to CSV Converter')).toBe(true);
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

describe('json-to-csv end-to-end engine integration', () => {
  it('flattens nested objects, aligns missing keys, escapes RFC 4180, and guards formulas', async () => {
    const payload = JSON.stringify([
      {
        id: 1,
        customer: { name: 'Rafi', city: 'Dhaka' },
        note: 'Call "ASAP", urgent',
        promo: '=CMD()',
      },
      {
        id: 2,
        customer: { name: 'তাসনিম' },
        total: -120,
      },
    ]);

    const progressUpdates: number[] = [];
    const syncRes = convertJsonToCsv(payload);
    const asyncRes = await convertJsonToCsvAsync(payload, {}, (pct) => {
      progressUpdates.push(pct);
    });

    expect(asyncRes.csv).toBe(syncRes.csv);
    expect(progressUpdates.at(-1)).toBe(100);
    expect(syncRes.headers).toEqual([
      'id',
      'customer.name',
      'customer.city',
      'note',
      'promo',
      'total',
    ]);
    expect(syncRes.stats.rowCount).toBe(2);
    expect(syncRes.stats.columnCount).toBe(6);
    expect(syncRes.stats.sanitizedFormulaCells).toBe(1);
    expect(syncRes.csv.startsWith('\uFEFF')).toBe(true);
    expect(syncRes.csv).toContain('"Call ""ASAP"", urgent"');
    expect(syncRes.csv).toContain("'=CMD()");
    expect(syncRes.csv).toContain('তাসনিম');
    expect(syncRes.csv).toContain(',-120');
  });
});
