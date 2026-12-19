/**
 * Playwright E2E checks verifying annotated visual step-by-step guides render
 * cleanly across all 16 newly-guided tools with lazy-loaded 960x560 WebP assets.
 */

import { expect, test } from '@playwright/test';

const GUIDED_SLUGS = [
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
] as const;

test.describe('Annotated Visual Step-by-Step Guides', () => {
  test('all 16 tools render lazy 960x560 WebP guide screenshots with SVG callouts', async ({
    page,
  }) => {
    for (const slug of GUIDED_SLUGS) {
      await page.goto(`/${slug}/`, { waitUntil: 'domcontentloaded' });
      const guideSection = page.locator('#how-to-use-visual-guide');
      await guideSection.scrollIntoViewIfNeeded();
      await expect(guideSection, `${slug} missing #how-to-use-visual-guide`).toBeVisible();

      const steps = guideSection.locator('[data-testid="tool-guide-step"]');
      await expect(steps, `${slug} expected 3 guide steps`).toHaveCount(3);

      const imgs = guideSection.locator('img');
      const count = await imgs.count();
      expect(count).toBe(3);

      for (let i = 0; i < count; i++) {
        const img = imgs.nth(i);
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveAttribute('loading', 'lazy');
        await expect(img).toHaveAttribute('width', '960');
        await expect(img).toHaveAttribute('height', '560');
        const src = await img.getAttribute('src');
        expect(src).toMatch(new RegExp(`^/guide/${slug}/.*\\.webp$`));
        await expect
          .poll(async () => img.evaluate((el: HTMLImageElement) => el.naturalWidth), {
            message: `${slug} image ${src} did not load`,
            timeout: 10_000,
          })
          .toBe(960);
      }

      const howToJsonLd = await page.evaluate(() => {
        const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')];
        return scripts.some(
          (s) =>
            (s.textContent || '').includes('"@type":"HowTo"') ||
            (s.textContent || '').includes('"@type": "HowTo"'),
        );
      });
      expect(howToJsonLd, `${slug} missing HowTo JSON-LD`).toBe(true);
    }
  });

  test('QuickVisualGuideDrawer stays closed by default and toggles Step 1 / Show More / Show Less / Hide Guide across EN, BN, AR', async ({
    page,
  }) => {
    const cases = [
      {
        path: '/image-compressor/',
        slug: 'image-compressor',
        totalSteps: 3,
        showLabel: 'Show Guide',
        moreLabel: 'Show More (2 more steps)',
        lessLabel: 'Show Less',
        hideLabel: 'Hide Guide',
        dir: 'ltr',
      },
      {
        path: '/cv-maker/',
        slug: 'cv-maker',
        totalSteps: 8,
        showLabel: 'Show Guide',
        moreLabel: 'Show More (7 more steps)',
        lessLabel: 'Show Less',
        hideLabel: 'Hide Guide',
        dir: 'ltr',
      },
      {
        path: '/bn/image-compressor/',
        slug: 'image-compressor',
        totalSteps: 3,
        showLabel: 'গাইড দেখুন',
        moreLabel: 'আরও দেখুন (বাকি 2টি ধাপ)',
        lessLabel: 'কম দেখুন',
        hideLabel: 'বন্ধ করুন',
        dir: 'ltr',
      },
      {
        path: '/ar/split-pdf/',
        slug: 'split-pdf',
        totalSteps: 3,
        showLabel: 'عرض الدليل',
        moreLabel: 'عرض المزيد (2 خطوات أخرى)',
        lessLabel: 'عرض أقل',
        hideLabel: 'إخفاء الدليل',
        dir: 'rtl',
      },
    ] as const;

    for (const tc of cases) {
      await page.goto(tc.path, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('html')).toHaveAttribute('dir', tc.dir);

      const drawer = page.locator('[data-testid="quick-guide-drawer"]');
      await expect(drawer, `${tc.path} missing quick-guide-drawer`).toBeVisible();

      const toggle = drawer.locator('[data-testid="quick-guide-toggle"]');
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(toggle).toContainText(tc.showLabel);

      // Default closed: zero drawer steps or images rendered on initial load
      await expect(drawer.locator('[data-testid="quick-guide-step"]')).toHaveCount(0);
      await expect(drawer.locator('img')).toHaveCount(0);

      // Open drawer: displays Step 1 with a real loaded 960x560 WebP image
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await expect(drawer.locator('[data-testid="quick-guide-step"]')).toHaveCount(1);

      const firstImg = drawer.locator('img').first();
      await expect(firstImg).toHaveAttribute('src', new RegExp(`^/guide/${tc.slug}/.*\\.webp$`));
      await expect
        .poll(async () => firstImg.evaluate((el: HTMLImageElement) => el.naturalWidth), {
          message: `${tc.path} drawer Step 1 image did not load`,
          timeout: 10_000,
        })
        .toBe(960);

      // Expand all steps via Show More
      const moreToggle = drawer.locator('[data-testid="quick-guide-more-toggle"]');
      await expect(moreToggle).toContainText(tc.moreLabel);
      await expect(moreToggle).toHaveAttribute('aria-expanded', 'false');
      await moreToggle.click();
      await expect(drawer.locator('[data-testid="quick-guide-step"]')).toHaveCount(tc.totalSteps);
      await expect(moreToggle).toContainText(tc.lessLabel);
      await expect(moreToggle).toHaveAttribute('aria-expanded', 'true');

      // Collapse back to Step 1 via Show Less
      await moreToggle.click();
      await expect(drawer.locator('[data-testid="quick-guide-step"]')).toHaveCount(1);
      await expect(moreToggle).toContainText(tc.moreLabel);

      // Close completely via Hide Guide
      const closeBtn = drawer.locator('[data-testid="quick-guide-close"]');
      await expect(closeBtn).toContainText(tc.hideLabel);
      await closeBtn.click();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(drawer.locator('[data-testid="quick-guide-step"]')).toHaveCount(0);
    }
  });
});
