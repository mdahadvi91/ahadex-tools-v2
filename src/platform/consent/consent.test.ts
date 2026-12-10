import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetEnvironmentCacheForTesting } from '../../config/environment';
import {
  CONSENT_CHANGE_EVENT,
  OPEN_CONSENT_EVENT,
  buildGoogleConsentModePayload,
  hasAdsConsent,
  hasAnalyticsConsent,
  hasExternalTcfAdsConsent,
  hasExternalTcfCmp,
  openConsentPreferences,
  readConsentState,
  resetConsentState,
  writeConsentState,
} from './index';

describe('consent storage module', () => {
  afterEach(() => {
    window.localStorage.clear();
    resetConsentState();
    delete process.env.VITE_GOOGLE_CERTIFIED_CMP_IDS;
    resetEnvironmentCacheForTesting();
    delete (window as Window & { __tcfapi?: unknown }).__tcfapi;
    delete (window as Window & { dataLayer?: unknown[] }).dataLayer;
    delete (window as Window & { gtag?: unknown }).gtag;
  });

  it('defaults to analytics=false, ads=false, updatedAt=null', () => {
    expect(readConsentState()).toEqual({
      analytics: false,
      ads: false,
      updatedAt: null,
    });
    expect(hasAnalyticsConsent()).toBe(false);
    expect(hasAdsConsent()).toBe(false);
  });

  it('fails closed on coerced/malformed localStorage strings such as "false", 1, or non-object JSON', () => {
    window.localStorage.setItem(
      'ahadex_consent_v1',
      JSON.stringify({ analytics: 'false', ads: 1, updatedAt: '2026-12-10T00:00:00.000Z' }),
    );
    expect(readConsentState()).toEqual({
      analytics: false,
      ads: false,
      updatedAt: '2026-12-10T00:00:00.000Z',
    });

    resetConsentState();
    window.localStorage.setItem('ahadex_consent_v1', '["ads"]');
    expect(readConsentState()).toEqual({
      analytics: false,
      ads: false,
      updatedAt: null,
    });
  });

  it('persists granular choices, emits CONSENT_CHANGE_EVENT, and updates Google Consent Mode v2', () => {
    const listener = vi.fn();
    window.addEventListener(CONSENT_CHANGE_EVENT, listener);

    const saved = writeConsentState({ analytics: true, ads: false });
    expect(saved.analytics).toBe(true);
    expect(saved.ads).toBe(false);
    expect(typeof saved.updatedAt).toBe('string');

    expect(hasAnalyticsConsent()).toBe(true);
    expect(hasAdsConsent()).toBe(false);
    expect(listener).toHaveBeenCalledTimes(1);

    expect(buildGoogleConsentModePayload(saved)).toEqual({
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });

    const dataLayer = (window as Window & { dataLayer?: unknown[][] }).dataLayer ?? [];
    const lastUpdate = [...dataLayer]
      .reverse()
      .find((entry) => entry[0] === 'consent' && entry[1] === 'update');
    expect(lastUpdate?.[2]).toEqual({
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });

    window.removeEventListener(CONSENT_CHANGE_EVENT, listener);
  });

  it('resets stored consent cleanly and dispatches OPEN_CONSENT_EVENT', () => {
    writeConsentState({ analytics: true, ads: true });
    expect(hasAdsConsent()).toBe(true);

    const reset = resetConsentState();
    expect(reset).toEqual({ analytics: false, ads: false, updatedAt: null });
    expect(window.localStorage.getItem('ahadex_consent_v1')).toBeNull();

    const openListener = vi.fn();
    window.addEventListener(OPEN_CONSENT_EVENT, openListener);
    openConsentPreferences();
    expect(openListener).toHaveBeenCalledTimes(1);
    window.removeEventListener(OPEN_CONSENT_EVENT, openListener);
  });

  it('rejects uninitialized stubs and uncertified CMP IDs, and evaluates TCF v2.2 addEventListener strictly fail-closed', () => {
    expect(hasExternalTcfCmp()).toBe(false);

    // Unverified stub (no cmpLoaded=true / cmpStatus='loaded' / cmpId>0)
    const stubTcf = vi.fn((...args: unknown[]) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: false, cmpStatus: 'stub', cmpId: 0 });
      }
    });
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = stubTcf;
    expect(hasExternalTcfCmp()).toBe(false);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    // Uncertified positive CMP ID (999999 not in Google-certified CMP allowlist) -> rejected
    const uncertifiedTcf = vi.fn((...args: unknown[]) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 999999, gdprApplies: true }, true);
      } else if (command === 'addEventListener' && cb) {
        cb(
          {
            cmpId: 999999,
            eventStatus: 'tcloaded',
            gdprApplies: true,
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      }
    });
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = uncertifiedTcf;
    expect(hasExternalTcfCmp()).toBe(false);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    const fallbackOpenListener = vi.fn();
    window.addEventListener(OPEN_CONSENT_EVENT, fallbackOpenListener);
    openConsentPreferences();
    expect(fallbackOpenListener).toHaveBeenCalledTimes(1);
    window.removeEventListener(OPEN_CONSENT_EVENT, fallbackOpenListener);

    // Google-certified CMP (300) with missing vendor consents -> fail-closed (denied)
    resetConsentState();
    const missingVendorTcf = vi.fn((...args: unknown[]) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 300, gdprApplies: true }, true);
      } else if (command === 'addEventListener' && cb) {
        cb(
          {
            cmpId: 300,
            eventStatus: 'tcloaded',
            gdprApplies: true,
            purpose: { consents: { '1': true } },
          },
          true,
        );
      }
    });
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = missingVendorTcf;
    expect(hasExternalTcfCmp()).toBe(true);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    // Google-certified CMP (300) with gdprApplies=false and no explicit consent -> fail-closed
    resetConsentState();
    const nonGdprUnconsentedTcf = vi.fn((...args: unknown[]) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 300, gdprApplies: false }, true);
      } else if (command === 'addEventListener' && cb) {
        cb({ cmpId: 300, eventStatus: 'tcloaded', gdprApplies: false }, true);
      }
    });
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi =
      nonGdprUnconsentedTcf;
    expect(hasExternalTcfCmp()).toBe(true);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    // Certified CMP (300) with tcloaded + Purpose 1 + Google Vendor 755 -> granted & delegates UI
    resetConsentState();
    const verifiedTcf = vi.fn((...args: unknown[]) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 300, gdprApplies: true }, true);
      } else if (command === 'addEventListener' && cb) {
        cb(
          {
            cmpId: 300,
            eventStatus: 'tcloaded',
            gdprApplies: true,
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      }
    });
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = verifiedTcf;
    expect(hasExternalTcfCmp()).toBe(true);
    expect(hasExternalTcfAdsConsent()).toBe(true);

    const tcfOpenListener = vi.fn();
    window.addEventListener(OPEN_CONSENT_EVENT, tcfOpenListener);
    openConsentPreferences();
    expect(verifiedTcf).toHaveBeenCalledWith('displayConsentUi', 2, expect.any(Function));
    expect(tcfOpenListener).not.toHaveBeenCalled();
    window.removeEventListener(OPEN_CONSENT_EVENT, tcfOpenListener);
  });

  it('supports extra certified CMP IDs via VITE_GOOGLE_CERTIFIED_CMP_IDS and blocks while eventStatus=cmpuishown', () => {
    process.env.VITE_GOOGLE_CERTIFIED_CMP_IDS = '345';
    resetEnvironmentCacheForTesting();

    let registeredCb: ((res: unknown, ok?: boolean) => void) | null = null;
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 345, gdprApplies: true }, true);
      } else if (command === 'addEventListener' && cb) {
        registeredCb = cb;
        cb(
          {
            cmpId: 345,
            eventStatus: 'cmpuishown',
            gdprApplies: true,
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      }
    };

    expect(hasExternalTcfCmp()).toBe(true);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    // Async useractioncomplete update from addEventListener flips ads consent to granted
    expect(registeredCb).not.toBeNull();
    registeredCb!(
      {
        cmpId: 345,
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        purpose: { consents: { '1': true } },
        vendor: { consents: { '755': true } },
      },
      true,
    );
    expect(hasExternalTcfAdsConsent()).toBe(true);
  });
});
