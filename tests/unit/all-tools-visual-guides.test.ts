/**
 * Unit integrity test covering visual step-by-step guides across all 19 live tools.
 * Verifies asset presence, WebP header & size budget (<= 180 KB), EN/BN/AR copy parity,
 * matching callout IDs, and valid Schema.org HowTo JSON-LD generation.
 */

import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { GuideStepAssetSpec, VisualGuideCopy } from '../../src/components/tools/ToolStepGuide';
import type { AppLocale } from '../../src/i18n/config';

const LOCALES: readonly AppLocale[] = ['en', 'bn', 'ar'];
const GUIDED_TOOL_SLUGS = [
  'split-pdf',
  'merge-pdf',
  'pdf-compressor',
  'pdf-to-jpg',
  'image-to-pdf',
  'image-compressor',
  'image-resizer',
  'blur-photo',
  'remove-background',
  'image-metadata-remover',
  'favicon-generator',
  'word-counter',
  'json-to-csv',
  'online-timer',
  'online-stopwatch',
  'scientific-calculator',
  'qr-code-generator',
  'color-picker',
  'cv-maker',
] as const;

const MAX_WEBP_BYTES = 180 * 1024;
const ORIGIN = 'https://ahadex.online';

function isValidWebp(buffer: Buffer): boolean {
  return (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buffer.subarray(8, 12).toString('ascii') === 'WEBP'
  );
}

describe('All tools visual step-by-step guides (19 tools)', () => {
  for (const slug of GUIDED_TOOL_SLUGS) {
    it(`${slug}: has valid WebP assets, synced callouts in EN/BN/AR, and HowTo schema`, async () => {
      const assetsMod = (await import(`../../src/tools/${slug}/data/guide-steps.ts`)) as {
        GUIDE_STEP_ASSETS: readonly GuideStepAssetSpec[];
      };
      const guideMod = (await import(`../../src/tools/${slug}/visual-guide.ts`)) as {
        VISUAL_GUIDE_TRANSLATIONS: Record<AppLocale, VisualGuideCopy>;
      };
      const schemaMod = (await import(`../../src/tools/${slug}/schema.ts`)) as {
        buildSchema: (
          siteUrl: string,
          locale: AppLocale,
        ) => {
          '@graph': ReadonlyArray<Record<string, unknown>>;
        };
      };

      const assets = assetsMod.GUIDE_STEP_ASSETS;
      expect(assets.length).toBeGreaterThanOrEqual(3);

      for (const asset of assets) {
        expect(asset.imagePath.startsWith(`/guide/${slug}/`)).toBe(true);
        expect(asset.imagePath.endsWith('.webp')).toBe(true);
        expect(asset.width).toBe(960);
        expect(asset.height).toBe(560);

        const fileName = path.basename(asset.imagePath);
        const srcWebp = path.resolve(process.cwd(), 'src/tools', slug, 'assets/guide', fileName);
        expect(fs.existsSync(srcWebp), `Missing source WebP: ${srcWebp}`).toBe(true);

        const buf = fs.readFileSync(srcWebp);
        expect(isValidWebp(buf), `Invalid RIFF/WEBP header: ${srcWebp}`).toBe(true);
        expect(buf.length, `Oversized WebP (${buf.length} bytes): ${srcWebp}`).toBeLessThanOrEqual(
          MAX_WEBP_BYTES,
        );

        for (const callout of asset.callouts) {
          expect(callout.targetBox.x).toBeGreaterThanOrEqual(0);
          expect(callout.targetBox.y).toBeGreaterThanOrEqual(0);
          expect(callout.targetBox.x + callout.targetBox.w).toBeLessThanOrEqual(100);
          expect(callout.targetBox.y + callout.targetBox.h).toBeLessThanOrEqual(100);
          expect(callout.arrowFrom.x).toBeGreaterThanOrEqual(0);
          expect(callout.arrowFrom.x).toBeLessThanOrEqual(100);
          expect(callout.arrowFrom.y).toBeGreaterThanOrEqual(0);
          expect(callout.arrowFrom.y).toBeLessThanOrEqual(100);
        }
      }

      for (const locale of LOCALES) {
        const guide = guideMod.VISUAL_GUIDE_TRANSLATIONS[locale];
        expect(guide.heading.length).toBeGreaterThan(5);
        expect(guide.intro.length).toBeGreaterThan(20);
        expect(guide.steps.length).toBe(assets.length);

        for (const asset of assets) {
          const stepCopy = guide.steps.find((s) => s.stepNumber === asset.stepNumber);
          expect(
            stepCopy,
            `Missing ${locale} copy for ${slug} step ${asset.stepNumber}`,
          ).toBeDefined();
          expect(stepCopy?.callouts.length).toBe(asset.callouts.length);
          const expectedIds = asset.callouts.map((c) => c.id);
          const actualIds = stepCopy?.callouts.map((c) => c.id) ?? [];
          expect(actualIds).toEqual(expectedIds);
        }

        const graph = schemaMod.buildSchema(ORIGIN, locale);
        const howTo = graph['@graph'].find((node) => node['@type'] === 'HowTo');
        expect(howTo, `Missing HowTo JSON-LD node for ${slug} (${locale})`).toBeDefined();
        const steps = (howTo?.step ?? []) as ReadonlyArray<Record<string, unknown>>;
        expect(steps.length).toBe(assets.length);
        for (const step of steps) {
          const img = step.image as Record<string, unknown> | undefined;
          expect(String(img?.url ?? '')).toMatch(
            new RegExp(`^https://ahadex\\.online/guide/${slug}/.*\\.webp$`),
          );
          expect(img?.width).toBe(960);
          expect(img?.height).toBe(560);
        }
      }
    });
  }
});
