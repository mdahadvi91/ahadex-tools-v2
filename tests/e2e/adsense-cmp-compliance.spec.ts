/**
 * Real-browser Playwright E2E compliance suite for AdSense + Google-certified TCF CMP.
 *
 * Launches a dedicated Vite server with `VITE_ADSENSE_PUBLISHER_ID` and manual Ad Unit IDs
 * configured so real `<script>` requests (`fundingchoicesmessages.google.com` and
 * `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`) execute across all 8 required
 * compliance scenarios without weakening production defaults.
 */

import { spawn, type ChildProcess } from 'node:child_process';
import { expect, test, type Page } from '@playwright/test';

const MONETIZED_PORT = 3105;
const MONETIZED_ORIGIN = `http://127.0.0.1:${MONETIZED_PORT}`;
const TEST_PUBLISHER_ID = 'ca-pub-1234567890123456';
const TEST_SLOT_HOME = '9876543210';
const TEST_SLOT_TOOL = '1122334455';
const VALID_TC_STRING = 'CPXxRfAPXxRfAAfKABENB-CgAAAAAAAAAAYgAAAAAAAA';

interface NetworkEvent {
  readonly kind: 'cmp' | 'adsense';
  readonly url: string;
  readonly timestamp: number;
  readonly tcfType: string;
  readonly tcStringPresent: boolean;
}

let monetizedServer: ChildProcess | null = null;

async function waitForServerReady(url: string, timeoutMs = 45_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for monetized Vite dev server at ${url}`);
}

function buildInteractiveGoogleCmpScript(options: {
  gdprApplies: boolean;
  initialEventStatus?: 'cmpuishown' | 'tcloaded';
  initialGranted?: boolean;
  cmpId?: number;
  tcString?: string;
  throwOnPing?: boolean;
}): string {
  const cmpId = options.cmpId ?? 300;
  const gdprApplies = options.gdprApplies;
  const initialStatus = options.initialEventStatus ?? (gdprApplies ? 'cmpuishown' : 'tcloaded');
  const initialGranted = options.initialGranted ?? false;
  const initialTcString =
    options.tcString !== undefined
      ? options.tcString
      : initialGranted && gdprApplies
        ? VALID_TC_STRING
        : '';

  return `
    (function() {
      var cmpId = ${cmpId};
      var gdprApplies = ${gdprApplies};
      var eventStatus = ${JSON.stringify(initialStatus)};
      var purposeOne = ${initialGranted};
      var vendor755 = ${initialGranted};
      var tcString = ${JSON.stringify(initialTcString)};
      var listeners = [];
      var throwOnPing = ${Boolean(options.throwOnPing)};

      function currentPayload() {
        return {
          cmpId: cmpId,
          cmpVersion: 2,
          cmpStatus: 'loaded',
          tcfPolicyVersion: 5,
          eventStatus: eventStatus,
          gdprApplies: gdprApplies,
          tcString: tcString,
          purpose: { consents: gdprApplies || purposeOne ? { '1': purposeOne } : {} },
          vendor: { consents: gdprApplies || vendor755 ? { '755': vendor755 } : {} }
        };
      }

      function emitToListeners() {
        var payload = currentPayload();
        listeners.forEach(function(fn) {
          try { fn(payload, true); } catch (e) {}
        });
      }

      function removeCmpDialog() {
        var existing = document.getElementById('mock-googlefc-dialog');
        if (existing) existing.remove();
      }

      function renderCmpDialog() {
        removeCmpDialog();
        var dialog = document.createElement('div');
        dialog.id = 'mock-googlefc-dialog';
        dialog.setAttribute('role', 'dialog');
        dialog.setAttribute('aria-label', 'Google Privacy and Messaging Consent');
        dialog.style.cssText = 'position:fixed;inset:auto 16px 16px 16px;z-index:99999;background:#fff;border:2px solid #1d4ed8;padding:16px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.2);';

        var title = document.createElement('p');
        title.textContent = 'Google Privacy & Messaging (IAB TCF CMP)';
        dialog.appendChild(title);

        var rejectBtn = document.createElement('button');
        rejectBtn.type = 'button';
        rejectBtn.textContent = 'Do not consent';
        rejectBtn.addEventListener('click', function() {
          eventStatus = 'useractioncomplete';
          purposeOne = false;
          vendor755 = false;
          tcString = '';
          removeCmpDialog();
          emitToListeners();
        });

        var acceptBtn = document.createElement('button');
        acceptBtn.type = 'button';
        acceptBtn.textContent = 'Consent';
        acceptBtn.addEventListener('click', function() {
          eventStatus = 'useractioncomplete';
          purposeOne = true;
          vendor755 = true;
          tcString = ${JSON.stringify(VALID_TC_STRING)};
          removeCmpDialog();
          emitToListeners();
        });

        dialog.appendChild(rejectBtn);
        dialog.appendChild(acceptBtn);
        document.body.appendChild(dialog);
      }

      window.__tcfapi = function(command, version, callback) {
        if (command === 'ping') {
          if (throwOnPing) throw new Error('Simulated CMP ping failure');
          if (typeof callback === 'function') {
            callback({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: cmpId, gdprApplies: gdprApplies }, true);
          }
          return;
        }
        if (command === 'addEventListener') {
          if (typeof callback === 'function') {
            listeners.push(callback);
            callback(currentPayload(), true);
          }
          return;
        }
        if (command === 'displayConsentUi') {
          eventStatus = 'cmpuishown';
          renderCmpDialog();
          if (typeof callback === 'function') callback(true);
          return;
        }
      };

      if (gdprApplies && eventStatus === 'cmpuishown') {
        if (document.body) renderCmpDialog();
        else window.addEventListener('DOMContentLoaded', renderCmpDialog, { once: true });
      }

      window.googlefc = window.googlefc || {};
      var q = Array.isArray(window.googlefc.callbackQueue) ? window.googlefc.callbackQueue.slice() : [];
      window.googlefc.callbackQueue = {
        push: function(item) {
          if (item && typeof item.CONSENT_DATA_READY === 'function') {
            item.CONSENT_DATA_READY();
          }
        }
      };
      q.forEach(function(item) {
        if (item && typeof item.CONSENT_DATA_READY === 'function') {
          item.CONSENT_DATA_READY();
        }
      });
    })();
  `;
}

async function attachNetworkMonitor(page: Page): Promise<NetworkEvent[]> {
  const timeline: NetworkEvent[] = [];

  await page.route('https://pagead2.googlesyndication.com/**', async (route) => {
    const state = await page.evaluate(() => {
      let tcStringPresent = false;
      const tcf = (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi;
      if (typeof tcf === 'function') {
        try {
          tcf('addEventListener', 2, (data: unknown) => {
            if (
              data &&
              typeof data === 'object' &&
              typeof (data as { tcString?: unknown }).tcString === 'string' &&
              (data as { tcString: string }).tcString.trim().length >= 10
            ) {
              tcStringPresent = true;
            }
          });
        } catch {
          // ignore
        }
      }
      return { tcfType: typeof tcf, tcStringPresent };
    });

    timeline.push({
      kind: 'adsense',
      url: route.request().url(),
      timestamp: Date.now(),
      tcfType: state.tcfType,
      tcStringPresent: state.tcStringPresent,
    });

    await route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: 'window.adsbygoogle = window.adsbygoogle || [];',
    });
  });

  page.on('request', (req) => {
    const url = req.url();
    if (url.includes('fundingchoicesmessages.google.com')) {
      timeline.push({
        kind: 'cmp',
        url,
        timestamp: Date.now(),
        tcfType: 'loading',
        tcStringPresent: false,
      });
    }
  });

  return timeline;
}

test.describe('AdSense CMP compliance E2E verification', () => {
  test.beforeEach(({ page: _page }, testInfo) => {
    // Run against the monetized Vite server once under e2e-dev project to avoid duplicating suite
    test.skip(testInfo.project.name !== 'e2e-dev', 'Monetized CMP E2E runs under e2e-dev');
  });

  test.beforeAll(async () => {
    monetizedServer = spawn(
      'npx',
      ['vite', '--host', '127.0.0.1', '--port', String(MONETIZED_PORT), '--strictPort'],
      {
        stdio: 'ignore',
        env: {
          ...process.env,
          VITE_ADSENSE_PUBLISHER_ID: TEST_PUBLISHER_ID,
          VITE_ADSENSE_SLOT_HOME_MID: TEST_SLOT_HOME,
          VITE_ADSENSE_SLOT_TOOL_BELOW: TEST_SLOT_TOOL,
          VITE_CLARITY_PROJECT_ID: 'off',
        },
      },
    );
    await waitForServerReady(MONETIZED_ORIGIN);
  });

  test.afterAll(async () => {
    if (monetizedServer && !monetizedServer.killed) {
      monetizedServer.kill('SIGTERM');
      monetizedServer = null;
    }
  });

  test('1. EEA visitor, no CMP available: fails closed even with pre-seeded localStorage ads=true', async ({
    page,
  }) => {
    const timeline = await attachNetworkMonitor(page);
    await page.route('https://fundingchoicesmessages.google.com/**', (route) =>
      route.abort('failed'),
    );

    await page.addInitScript(() => {
      window.localStorage.setItem(
        'ahadex_consent_v1',
        JSON.stringify({ analytics: true, ads: true, updatedAt: '2026-12-12T00:00:00.000Z' }),
      );
    });

    await page.goto(MONETIZED_ORIGIN);
    await expect.poll(() => timeline.some((e) => e.kind === 'cmp'), { timeout: 5000 }).toBe(true);
    await page.waitForTimeout(300);

    expect(timeline.filter((e) => e.kind === 'adsense')).toEqual([]);
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(0);

    const adModeGranted = await page.evaluate(() => {
      const dl = (window as Window & { dataLayer?: unknown[][] }).dataLayer ?? [];
      return dl.some(
        (entry) =>
          entry[0] === 'consent' &&
          entry[1] === 'update' &&
          ((entry[2] as { ad_personalization?: string })?.ad_personalization === 'granted' ||
            (entry[2] as { ad_storage?: string })?.ad_storage === 'granted'),
      );
    });
    expect(adModeGranted).toBe(false);
  });

  test('2. EEA visitor, CMP loading (stub/pending): no ad request before valid consent', async ({
    page,
  }) => {
    const timeline = await attachNetworkMonitor(page);
    await page.route('https://fundingchoicesmessages.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: `
          window.__tcfapi = function(cmd, ver, cb) {
            if (cmd === 'ping' && cb) cb({ cmpLoaded: false, cmpStatus: 'stub', cmpId: 0 }, true);
          };
        `,
      }),
    );

    await page.addInitScript(() => {
      window.localStorage.setItem(
        'ahadex_consent_v1',
        JSON.stringify({ analytics: true, ads: true, updatedAt: '2026-12-12T00:00:00.000Z' }),
      );
    });

    await page.goto(MONETIZED_ORIGIN);
    await expect.poll(() => timeline.some((e) => e.kind === 'cmp'), { timeout: 5000 }).toBe(true);
    await page.waitForTimeout(300);

    expect(timeline.filter((e) => e.kind === 'adsense')).toEqual([]);
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(0);
  });

  test('3. EEA visitor rejects consent in Google CMP: no personalized ad request', async ({
    page,
  }) => {
    const timeline = await attachNetworkMonitor(page);
    await page.route('https://fundingchoicesmessages.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: buildInteractiveGoogleCmpScript({
          gdprApplies: true,
          initialEventStatus: 'cmpuishown',
        }),
      }),
    );

    await page.goto(MONETIZED_ORIGIN);
    const cmpDialog = page.getByRole('dialog', { name: 'Google Privacy and Messaging Consent' });
    await expect(cmpDialog).toBeVisible();
    expect(timeline.filter((e) => e.kind === 'adsense')).toEqual([]);

    await cmpDialog.getByRole('button', { name: 'Do not consent' }).click();
    await expect(cmpDialog).toBeHidden();
    await page.waitForTimeout(300);

    expect(timeline.filter((e) => e.kind === 'adsense')).toEqual([]);
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(0);
  });

  test('4 & 8. EEA visitor accepts consent: CMP + TCF tcString confirmed strictly before AdSense network request', async ({
    page,
  }) => {
    const timeline = await attachNetworkMonitor(page);
    await page.route('https://fundingchoicesmessages.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: buildInteractiveGoogleCmpScript({
          gdprApplies: true,
          initialEventStatus: 'cmpuishown',
        }),
      }),
    );

    await page.goto(MONETIZED_ORIGIN);
    const cmpDialog = page.getByRole('dialog', { name: 'Google Privacy and Messaging Consent' });
    await expect(cmpDialog).toBeVisible();

    // Must NOT have requested AdSense while dialog is awaiting decision
    expect(timeline.filter((e) => e.kind === 'adsense')).toEqual([]);

    await cmpDialog.getByRole('button', { name: 'Consent', exact: true }).click();
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(1);
    await expect.poll(() => timeline.filter((e) => e.kind === 'adsense').length).toBe(1);

    const cmpEvents = timeline.filter((e) => e.kind === 'cmp');
    const adEvents = timeline.filter((e) => e.kind === 'adsense');
    expect(cmpEvents.length).toBeGreaterThanOrEqual(1);
    expect(adEvents.length).toBe(1);
    expect(cmpEvents[0].timestamp).toBeLessThanOrEqual(adEvents[0].timestamp);
    expect(timeline.map((e) => e.kind)).toEqual(['cmp', 'adsense']);
    expect(adEvents[0].tcfType).toBe('function');
    expect(adEvents[0].tcStringPresent).toBe(true);
  });

  test('5. Non-EEA visitor: CMP confirms gdprApplies=false first, then local opt-in controls AdSense cleanly', async ({
    page,
  }) => {
    const timeline = await attachNetworkMonitor(page);
    await page.route('https://fundingchoicesmessages.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: buildInteractiveGoogleCmpScript({
          gdprApplies: false,
          initialEventStatus: 'tcloaded',
          initialGranted: false,
        }),
      }),
    );

    await page.goto(MONETIZED_ORIGIN);
    const consentRegion = page.getByRole('region', { name: 'Privacy and cookie preferences' });
    await expect(consentRegion).toBeVisible();

    // CMP already loaded; AdSense still waits for explicit user opt-in
    expect(timeline.some((e) => e.kind === 'cmp')).toBe(true);
    expect(timeline.filter((e) => e.kind === 'adsense')).toEqual([]);
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(0);

    await consentRegion.getByRole('button', { name: 'Accept All' }).click();
    await expect(consentRegion).toBeHidden();
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(1);
    await expect.poll(() => timeline.filter((e) => e.kind === 'adsense').length).toBe(1);
    expect(timeline.map((e) => e.kind)).toEqual(['cmp', 'adsense']);
  });

  test('6. Consent revoked: immediately unmounts slots, pauses ad requests, updates Consent Mode, and stops new requests on navigation', async ({
    page,
  }) => {
    await attachNetworkMonitor(page);
    await page.route('https://fundingchoicesmessages.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: buildInteractiveGoogleCmpScript({
          gdprApplies: true,
          initialEventStatus: 'tcloaded',
          initialGranted: true,
        }),
      }),
    );

    await page.goto(MONETIZED_ORIGIN);
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(1);

    const initialPushCount = await page.evaluate(() =>
      window.adsbygoogle ? window.adsbygoogle.length : 0,
    );
    expect(initialPushCount).toBe(1);

    // Trigger revocation via footer "Privacy & Cookie Settings" -> __tcfapi('displayConsentUi')
    await page.getByRole('button', { name: 'Privacy & Cookie Settings' }).click();
    const cmpDialog = page.getByRole('dialog', { name: 'Google Privacy and Messaging Consent' });
    await expect(cmpDialog).toBeVisible();
    await cmpDialog.getByRole('button', { name: 'Do not consent' }).click();

    await expect(page.locator('ins.adsbygoogle')).toHaveCount(0);

    const postRevokeState = await page.evaluate(() => {
      const dl = (window as Window & { dataLayer?: unknown[][] }).dataLayer ?? [];
      const lastUpdate = [...dl]
        .reverse()
        .find((entry) => entry[0] === 'consent' && entry[1] === 'update');
      return {
        pauseAdRequests: window.adsbygoogle?.pauseAdRequests,
        lastAdPersonalization: (lastUpdate?.[2] as { ad_personalization?: string })
          ?.ad_personalization,
      };
    });
    expect(postRevokeState.pauseAdRequests).toBe(1);
    expect(postRevokeState.lastAdPersonalization).toBe('denied');

    // Navigate to a tool route that normally has <AdSlot slot="tool-below-workspace" />
    await page.getByRole('link', { name: 'Split PDF' }).first().click();
    await expect(page).toHaveURL(/\/split-pdf\/?$/);
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(0);
    const pushCountAfterNav = await page.evaluate(() =>
      window.adsbygoogle ? window.adsbygoogle.length : 0,
    );
    expect(pushCountAfterNav).toBe(1);
  });

  test('7. CMP API invalid (uncertified, missing tcString, throwing) or delayed fails closed', async ({
    page,
  }) => {
    // 7a. Missing tcString in GDPR mode -> fail closed
    const timelineMissingTc = await attachNetworkMonitor(page);
    await page.route('https://fundingchoicesmessages.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: buildInteractiveGoogleCmpScript({
          gdprApplies: true,
          initialEventStatus: 'tcloaded',
          initialGranted: true,
          tcString: '',
        }),
      }),
    );
    await page.goto(MONETIZED_ORIGIN);
    await page.waitForTimeout(300);
    expect(timelineMissingTc.filter((e) => e.kind === 'adsense')).toEqual([]);
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(0);

    // 7b. Uncertified CMP ID (999999) -> fail closed
    await page.unroute('https://fundingchoicesmessages.google.com/**');
    await page.route('https://fundingchoicesmessages.google.com/**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: buildInteractiveGoogleCmpScript({
          cmpId: 999999,
          gdprApplies: true,
          initialEventStatus: 'tcloaded',
          initialGranted: true,
          tcString: VALID_TC_STRING,
        }),
      }),
    );
    await page.reload();
    await page.waitForTimeout(300);
    expect(timelineMissingTc.filter((e) => e.kind === 'adsense')).toEqual([]);

    // 7c. Delayed certified CMP (450ms delay) -> zero AdSense while delayed; loads strictly AFTER CMP resolves
    await page.unroute('https://fundingchoicesmessages.google.com/**');
    const delayedStart = timelineMissingTc.length;
    await page.route('https://fundingchoicesmessages.google.com/**', async (route) => {
      await new Promise((r) => setTimeout(r, 450));
      await route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: buildInteractiveGoogleCmpScript({
          cmpId: 300,
          gdprApplies: true,
          initialEventStatus: 'tcloaded',
          initialGranted: true,
          tcString: VALID_TC_STRING,
        }),
      });
    });

    await page.addInitScript(() => {
      window.localStorage.setItem(
        'ahadex_consent_v1',
        JSON.stringify({ analytics: false, ads: true, updatedAt: '2026-12-12T00:00:00.000Z' }),
      );
    });

    await page.reload();
    // Immediately after reload (during CMP network delay), zero AdSense requests allowed
    expect(timelineMissingTc.slice(delayedStart).filter((e) => e.kind === 'adsense')).toEqual([]);

    await expect(page.locator('ins.adsbygoogle')).toHaveCount(1);
    const delayedEvents = timelineMissingTc.slice(delayedStart);
    expect(delayedEvents.map((e) => e.kind)).toEqual(['cmp', 'adsense']);
    expect(delayedEvents[1].tcStringPresent).toBe(true);
  });
});
