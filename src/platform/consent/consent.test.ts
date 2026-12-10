import { afterEach, describe, expect, it, vi } from 'vitest';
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

  it('rejects uninitialized __tcfapi stubs and only delegates when ping confirms loaded certified CMP', () => {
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

    const fallbackOpenListener = vi.fn();
    window.addEventListener(OPEN_CONSENT_EVENT, fallbackOpenListener);
    openConsentPreferences();
    expect(fallbackOpenListener).toHaveBeenCalledTimes(1);
    window.removeEventListener(OPEN_CONSENT_EVENT, fallbackOpenListener);

    // Verified active CMP with Google Advertising Products (vendor 755) + Purpose 1 granted
    const verifiedTcf = vi.fn((...args: unknown[]) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 300, gdprApplies: true }, true);
      } else if (command === 'getTCData' && cb) {
        cb(
          {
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
});
