import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SUPPORTED_LOCALES } from '../../../i18n/config';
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
import { CV_GUIDE_STEP_ASSETS } from '../data/guide-steps';
import { DIRECT_ANSWER as GEO_DIRECT, ENTITIES, FACTS } from '../geo';
import { manifest } from '../manifest';
import { metadata as toolMetadata } from '../metadata';
import { buildSchema } from '../schema';
import { metadata as seoMetadata } from '../seo';
import { CV_MAKER_TRANSLATIONS } from '../translations';

describe('cv-maker manifest and metadata', () => {
  it('has valid slug, trailing-slash path, and live status', () => {
    expect(manifest.slug).toBe('cv-maker');
    expect(manifest.path).toBe('/cv-maker/');
    expect(manifest.status).toBe('live');
    expect(manifest.indexable).toBe(true);
    expect(manifest.sitemap).toBe(true);
    expect(toolMetadata.canonical).toBe('https://ahadex.online/cv-maker/');
  });

  it('keeps manifest and SEO title/description within search bounds', () => {
    expect(manifest.title.length).toBeGreaterThanOrEqual(50);
    expect(manifest.title.length).toBeLessThanOrEqual(70);
    expect(manifest.description.length).toBeGreaterThanOrEqual(120);
    expect(manifest.description.length).toBeLessThanOrEqual(160);
    expect(seoMetadata.title.length).toBeGreaterThanOrEqual(50);
    expect(seoMetadata.title.length).toBeLessThanOrEqual(65);
    expect(seoMetadata.description.length).toBeGreaterThanOrEqual(125);
    expect(seoMetadata.description.length).toBeLessThanOrEqual(160);
  });
});

describe('cv-maker content quality and schema', () => {
  it('exceeds 800 words of substantive documentation', () => {
    const text = [
      HERO.tagline,
      HERO.subtitle,
      DIRECT_ANSWER,
      ...SECTIONS.flatMap((s) => [
        s.heading,
        ...s.paragraphs,
        ...('list' in s && s.list ? s.list : []),
      ]),
      ...FAQ.flatMap((f) => [f.question, f.answer]),
    ].join(' ');
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    expect(wordCount).toBeGreaterThan(800);
  });

  it('includes complete supporting sections and internal links', () => {
    expect(SECTIONS.length).toBeGreaterThanOrEqual(6);
    expect(FAQ.length).toBeGreaterThanOrEqual(8);
    expect(HOW_IT_WORKS.length).toBeGreaterThanOrEqual(3);
    expect(LIMITATIONS.list.length).toBeGreaterThanOrEqual(3);
    expect(PRIVACY.paragraphs.length).toBeGreaterThanOrEqual(2);
    expect(REFERENCES.length).toBeGreaterThanOrEqual(2);
    expect(INTERNAL_LINKS.length).toBeGreaterThanOrEqual(3);
    expect(GEO_DIRECT.length).toBeGreaterThan(50);
    expect(FACTS.length).toBeGreaterThanOrEqual(4);
    expect(ENTITIES.some((e) => e.name === 'CV Maker')).toBe(true);
  });

  it('generates valid JSON-LD graph with trailing-slash canonical URLs and 8-step HowTo schema', () => {
    const schema = buildSchema('https://ahadex.online');
    expect(schema['@context']).toBe('https://schema.org');
    const faq = schema['@graph'].find((n) => n['@type'] === 'FAQPage') as {
      mainEntity?: unknown[];
    };
    expect(faq?.mainEntity?.length).toBe(FAQ.length);

    const howTo = schema['@graph'].find((n) => n['@type'] === 'HowTo') as {
      step?: Array<{
        '@type': string;
        position: number;
        url: string;
        image?: { url?: string; width?: number; height?: number };
      }>;
    };
    expect(howTo).toBeDefined();
    expect(howTo.step?.length).toBe(8);
    for (const step of howTo.step ?? []) {
      expect(step['@type']).toBe('HowToStep');
      expect(step.url).toMatch(/^https:\/\/ahadex\.online\/cv-maker\/#cv-guide-step-\d+$/);
      expect(step.image?.url).toMatch(/^https:\/\/ahadex\.online\/guide\/cv-maker\/.*\.webp$/);
      expect(step.image?.width).toBe(960);
      expect(step.image?.height).toBe(560);
    }
  });

  it('ships lightweight local WebP step screenshots and full EN/BN/AR visualGuide annotations', () => {
    expect(CV_GUIDE_STEP_ASSETS).toHaveLength(8);
    const repoRoot = path.resolve(import.meta.dirname, '../../../..');

    for (const asset of CV_GUIDE_STEP_ASSETS) {
      const filename = path.basename(asset.imagePath);
      const srcImg = path.join(repoRoot, 'src/tools/cv-maker/assets/guide', filename);
      const publicImg = path.join(repoRoot, 'public/guide/cv-maker', filename);
      expect(fs.existsSync(srcImg)).toBe(true);
      expect(fs.existsSync(publicImg)).toBe(true);
      expect(fs.statSync(srcImg).size).toBeLessThanOrEqual(180 * 1024);
    }

    for (const locale of SUPPORTED_LOCALES) {
      const vg = CV_MAKER_TRANSLATIONS[locale].visualGuide;
      expect(vg.heading.length).toBeGreaterThan(10);
      expect(vg.steps).toHaveLength(8);
      for (const asset of CV_GUIDE_STEP_ASSETS) {
        const copy = vg.steps.find((s) => s.stepNumber === asset.stepNumber);
        expect(copy).toBeDefined();
        expect(copy?.callouts.length).toBe(asset.callouts.length);
      }
    }
  });
});
