import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const CORE_ROUTES = [
  '/',
  '/about/',
  '/contact/',
  '/privacy-policy/',
  '/terms/',
  '/disclaimer/',
  '/cookie-policy/',
  '/guides/',
  '/guides/compress-image-under-100kb/',
  '/guides/remove-gps-exif-before-sharing/',
  '/guides/shrink-pdf-for-email/',
  '/guides/build-ats-friendly-cv-pdf/',
] as const;

const TOOL_SLUGS = [
  'blur-photo',
  'color-picker',
  'cv-maker',
  'favicon-generator',
  'image-compressor',
  'image-metadata-remover',
  'image-resizer',
  'image-to-pdf',
  'json-to-csv',
  'merge-pdf',
  'online-stopwatch',
  'online-timer',
  'pdf-compressor',
  'pdf-to-jpg',
  'qr-code-generator',
  'remove-background',
  'scientific-calculator',
  'split-pdf',
  'word-counter',
] as const;

interface RouteViolationReport {
  readonly route: string;
  readonly violations: readonly {
    readonly id: string;
    readonly impact: string | null | undefined;
    readonly description: string;
    readonly help: string;
    readonly nodes: readonly {
      readonly target: readonly unknown[];
      readonly failureSummary: string | undefined;
    }[];
  }[];
}

// Reusing one browser page per locale group keeps full 60-route WCAG 2.2 A/AA coverage
// without paying 56 redundant browser-context cold startups inside CI/build timeouts.
async function auditRouteGroup(page: Page, routes: readonly string[]): Promise<void> {
  const failures: RouteViolationReport[] = [];

  for (const route of routes) {
    const response = await page.goto(route, {
      waitUntil: 'domcontentloaded',
    });

    expect(response, `No response received for ${route}`).not.toBeNull();
    expect(response?.ok(), `Failed to load ${route}`).toBe(true);

    await expect(page.locator('main')).toHaveCount(1);
    await expect(page.locator('h1')).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
      .analyze();

    if (results.violations.length > 0) {
      failures.push({
        route,
        violations: results.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          description: violation.description,
          help: violation.help,
          nodes: violation.nodes.map((node) => ({
            target: node.target,
            failureSummary: node.failureSummary,
          })),
        })),
      });
    }
  }

  expect(
    failures,
    `Accessibility violations detected:\n${JSON.stringify(failures, null, 2)}`,
  ).toEqual([]);
}

test.describe('WCAG 2.2 A/AA accessibility (EN, BN, AR across all 19 tools)', () => {
  test.describe.configure({ mode: 'parallel' });
  test.setTimeout(120_000);

  test('EN core pages have no detectable accessibility violations', async ({ page }) => {
    await auditRouteGroup(page, CORE_ROUTES);
  });

  test('EN all 19 tools have no detectable accessibility violations', async ({ page }) => {
    await auditRouteGroup(
      page,
      TOOL_SLUGS.map((slug) => `/${slug}/`),
    );
  });

  test('BN home, guides, and all 19 tools have no detectable accessibility violations', async ({
    page,
  }) => {
    await auditRouteGroup(page, [
      '/bn/',
      '/bn/guides/',
      '/bn/guides/compress-image-under-100kb/',
      ...TOOL_SLUGS.map((slug) => `/bn/${slug}/`),
    ]);
  });

  test('AR home, guides, and all 19 tools have no detectable accessibility violations', async ({
    page,
  }) => {
    await auditRouteGroup(page, [
      '/ar/',
      '/ar/guides/',
      '/ar/guides/compress-image-under-100kb/',
      ...TOOL_SLUGS.map((slug) => `/ar/${slug}/`),
    ]);
  });
});
