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
} from '../content';
import { DIRECT_ANSWER as GEO_DIRECT } from '../geo';
import { manifest } from '../manifest';
import { buildSchema } from '../schema';
import { metadata } from '../seo';
import { ONLINE_STOPWATCH_TRANSLATIONS } from '../translations';

describe('online-stopwatch manifest & metadata integration', () => {
  it('defines canonical metadata and live launchOrder 17', () => {
    expect(manifest.slug).toBe('online-stopwatch');
    expect(manifest.path).toBe('/online-stopwatch/');
    expect(manifest.launchOrder).toBe(17);
    expect(manifest.status).toBe('live');
    expect(manifest.indexable).toBe(true);
    expect(metadata.canonicalPath).toBe('/online-stopwatch/');
    expect(metadata.noIndex).toBe(false);
  });

  it('maintains >=600 English editorial words and aligned EN/BN/AR translations', () => {
    const words = [
      HERO.tagline,
      DIRECT_ANSWER,
      ...SECTIONS.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]),
      ...FAQ.flatMap((f) => [f.question, f.answer]),
    ]
      .join(' ')
      .split(/\s+/)
      .filter(Boolean).length;
    expect(words).toBeGreaterThanOrEqual(600);
    expect(HOW_IT_WORKS.length).toBeGreaterThanOrEqual(3);
    expect(LIMITATIONS.list.length).toBeGreaterThanOrEqual(2);
    expect(PRIVACY.paragraphs.length).toBeGreaterThan(0);
    expect(INTERNAL_LINKS.length).toBeGreaterThanOrEqual(3);
    expect(REFERENCES.length).toBeGreaterThanOrEqual(2);

    const en = ONLINE_STOPWATCH_TRANSLATIONS.en;
    const bn = ONLINE_STOPWATCH_TRANSLATIONS.bn;
    const ar = ONLINE_STOPWATCH_TRANSLATIONS.ar;
    expect(bn.content.sections.length).toBe(en.content.sections.length);
    expect(ar.content.sections.length).toBe(en.content.sections.length);
    expect(bn.content.faq.length).toBe(en.content.faq.length);
    expect(ar.content.faq.length).toBe(en.content.faq.length);
  });

  it('builds complete GEO direct answer and localized JSON-LD graphs', () => {
    expect(GEO_DIRECT.length).toBeGreaterThan(80);

    for (const locale of ['en', 'bn', 'ar'] as const) {
      const schema = buildSchema('https://ahadex.online', locale);
      expect(schema['@graph'].some((n) => n['@type'] === 'WebApplication')).toBe(true);
      expect(schema['@graph'].some((n) => n['@type'] === 'FAQPage')).toBe(true);
      expect(schema['@graph'].some((n) => n['@type'] === 'BreadcrumbList')).toBe(true);
    }
  });
});
