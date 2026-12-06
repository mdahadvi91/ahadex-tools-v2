import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CONSENT_CHANGE_EVENT,
  OPEN_CONSENT_EVENT,
  buildGoogleConsentModePayload,
  hasAdsConsent,
  hasAnalyticsConsent,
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

  it('detects external __tcfapi CMP and delegates displayConsentUi cleanly', () => {
    expect(hasExternalTcfCmp()).toBe(false);

    const tcfSpy = vi.fn();
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = tcfSpy;
    expect(hasExternalTcfCmp()).toBe(true);

    const openListener = vi.fn();
    window.addEventListener(OPEN_CONSENT_EVENT, openListener);
    openConsentPreferences();
    expect(tcfSpy).toHaveBeenCalledWith('displayConsentUi', 2, expect.any(Function));
    expect(openListener).not.toHaveBeenCalled();
    window.removeEventListener(OPEN_CONSENT_EVENT, openListener);
  });
});
