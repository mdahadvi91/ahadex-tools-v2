/**
 * Gated real-environment staging smoke test for Google Privacy & Messaging (CMP)
 * and AdSense script reachability (Finding #11).
 *
 * Intentionally skipped during local/CI offline builds to avoid fake impressions
 * or artificial ad interactions. Run explicitly against a real staging URL:
 *   RUN_REAL_CMP_STAGING_TEST=1 STAGING_BASE_URL=https://staging.example.com npx playwright test tests/e2e/adsense-cmp-staging.spec.ts
 */

import { expect, test } from '@playwright/test';

const SHOULD_RUN = process.env.RUN_REAL_CMP_STAGING_TEST === '1';
const STAGING_BASE_URL = process.env.STAGING_BASE_URL?.trim() ?? '';

test.describe('Real Google CMP & AdSense staging smoke check', () => {
  test.beforeEach(() => {
    test.skip(
      !SHOULD_RUN || !STAGING_BASE_URL,
      'Set RUN_REAL_CMP_STAGING_TEST=1 and STAGING_BASE_URL to run real CMP staging verification.',
    );
  });

  test('verifies CMP presence, Consent Mode defaults, and zero console errors without clicking ads', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const seenUrls: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('request', (req) => {
      const url = req.url();
      if (
        url.includes('fundingchoicesmessages.google.com') ||
        url.includes('pagead2.googlesyndication.com')
      ) {
        seenUrls.push(url);
      }
    });

    await page.goto(STAGING_BASE_URL, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const consentDefaults = await page.evaluate(() => {
      const win = window as Window & {
        dataLayer?: unknown[][];
        __tcfapi?: (...args: unknown[]) => void;
      };
      const dl = win.dataLayer ?? [];
      const hasDefaultDenied = dl.some(
        (entry) =>
          entry[0] === 'consent' &&
          entry[1] === 'default' &&
          (entry[2] as { ad_storage?: string })?.ad_storage === 'denied',
      );
      return {
        hasDefaultDenied,
        hasTcfApi: typeof win.__tcfapi === 'function',
      };
    });

    expect(consentDefaults.hasDefaultDenied).toBe(true);
    expect(consentDefaults.hasTcfApi).toBe(true);
    expect(seenUrls.some((u) => u.includes('fundingchoicesmessages.google.com'))).toBe(true);
    expect(consoleErrors).toEqual([]);
  });
});
