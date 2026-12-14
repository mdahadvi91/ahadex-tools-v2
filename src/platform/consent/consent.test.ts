import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetEnvironmentCacheForTesting } from '../../config/environment';
import {
  CMP_SCRIPT_ATTR,
  buildGooglePrivacyMessagingUrl,
  ensureCmpScriptLoaded,
  hasCmpScriptFailed,
  resetCmpLoaderForTesting,
} from './cmp-loader';
import {
  CONSENT_CHANGE_EVENT,
  EXTERNAL_TCF_CHANGE_EVENT,
  OPEN_CONSENT_EVENT,
  buildGoogleConsentModePayload,
  hasAdsConsent,
  hasAnalyticsConsent,
  hasExternalTcfAdsConsent,
  hasExternalTcfCmp,
  inspectExternalTcfCmp,
  isValidTcfString,
  openConsentPreferences,
  readConsentState,
  resetConsentState,
  writeConsentState,
} from './index';

const VALID_SAMPLE_TC_STRING = 'CPXxRfAPXxRfAAfKABENB-CgAAAAAAAAAAYgAAAAAAAA';

describe('consent storage, Google Privacy & Messaging CMP loader, and strict TCF verification', () => {
  const originalPublisher = process.env.VITE_ADSENSE_PUBLISHER_ID;
  const originalCmpUrl = process.env.VITE_CMP_SCRIPT_URL;
  const originalCmpProvider = process.env.VITE_CMP_PROVIDER;

  afterEach(() => {
    window.localStorage.clear();
    resetCmpLoaderForTesting();
    resetConsentState();
    delete process.env.VITE_GOOGLE_CERTIFIED_CMP_IDS;
    if (originalPublisher === undefined) delete process.env.VITE_ADSENSE_PUBLISHER_ID;
    else process.env.VITE_ADSENSE_PUBLISHER_ID = originalPublisher;
    if (originalCmpUrl === undefined) delete process.env.VITE_CMP_SCRIPT_URL;
    else process.env.VITE_CMP_SCRIPT_URL = originalCmpUrl;
    if (originalCmpProvider === undefined) delete process.env.VITE_CMP_PROVIDER;
    else process.env.VITE_CMP_PROVIDER = originalCmpProvider;
    resetEnvironmentCacheForTesting();
    document.querySelectorAll(`script[${CMP_SCRIPT_ATTR}]`).forEach((el) => el.remove());
    delete (window as Window & { __tcfapi?: unknown }).__tcfapi;
    delete (window as Window & { googlefc?: unknown }).googlefc;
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

  it('persists granular analytics choices and NEVER signals ad personalization granted without verified CMP', () => {
    const listener = vi.fn();
    window.addEventListener(CONSENT_CHANGE_EVENT, listener);

    const saved = writeConsentState({ analytics: true, ads: true });
    expect(saved.analytics).toBe(true);
    expect(saved.ads).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);

    const dataLayer = (window as Window & { dataLayer?: unknown[][] }).dataLayer ?? [];
    const lastUpdate = [...dataLayer]
      .reverse()
      .find((entry) => entry[0] === 'consent' && entry[1] === 'update');
    // Without a verified TCF CMP, Google Consent Mode keeps ad signals denied (fail closed).
    expect(lastUpdate?.[2]).toEqual({
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });

    expect(buildGoogleConsentModePayload({ analytics: true, ads: false })).toEqual({
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });

    window.removeEventListener(CONSENT_CHANGE_EVENT, listener);
  });

  it('resets stored consent cleanly and dispatches OPEN_CONSENT_EVENT when no GDPR CMP controls UI', () => {
    writeConsentState({ analytics: true, ads: true });
    const reset = resetConsentState();
    expect(reset).toEqual({ analytics: false, ads: false, updatedAt: null });
    expect(window.localStorage.getItem('ahadex_consent_v1')).toBeNull();

    const openListener = vi.fn();
    window.addEventListener(OPEN_CONSENT_EVENT, openListener);
    openConsentPreferences();
    expect(openListener).toHaveBeenCalledTimes(1);
    window.removeEventListener(OPEN_CONSENT_EVENT, openListener);
  });

  it('validates TCF tcString syntax strictly and rejects empty, short, or malformed strings', () => {
    expect(isValidTcfString('')).toBe(false);
    expect(isValidTcfString('   ')).toBe(false);
    expect(isValidTcfString('abc')).toBe(false);
    expect(isValidTcfString('invalid spaces in string')).toBe(false);
    expect(isValidTcfString(VALID_SAMPLE_TC_STRING)).toBe(true);
    expect(isValidTcfString(`${VALID_SAMPLE_TC_STRING}.YAAAAAAAAA`)).toBe(true);
  });

  it('rejects uninitialized stubs, missing tcData, uncertified CMP IDs, and missing tcString under GDPR', () => {
    expect(inspectExternalTcfCmp().state).toBe('missing');
    expect(hasExternalTcfCmp()).toBe(false);

    // Unverified stub (cmpLoaded=false, cmpStatus='stub') -> loading, fail closed
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: false, cmpStatus: 'stub', cmpId: 0 });
      }
    };
    expect(inspectExternalTcfCmp().state).toBe('loading');
    expect(hasExternalTcfCmp()).toBe(false);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    // Ping says loaded, but addEventListener hasn't delivered tcData yet -> still loading (fail closed)
    resetConsentState();
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 300, gdprApplies: true }, true);
      }
    };
    expect(inspectExternalTcfCmp().state).toBe('loading');
    expect(hasExternalTcfCmp()).toBe(false);

    // Uncertified CMP ID (999999) -> invalid, fail closed
    resetConsentState();
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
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
            tcString: VALID_SAMPLE_TC_STRING,
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      }
    };
    expect(inspectExternalTcfCmp().state).toBe('invalid');
    expect(hasExternalTcfCmp()).toBe(false);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    // Google-certified CMP (300) under GDPR WITH Purpose 1 + Vendor 755 but MISSING tcString -> fail closed
    resetConsentState();
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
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
            tcString: '',
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      }
    };
    const noTcString = inspectExternalTcfCmp();
    expect(noTcString.verified).toBe(true);
    expect(noTcString.hasTcString).toBe(false);
    expect(noTcString.adsConsentGranted).toBe(false);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    // Certified CMP (300) with tcloaded + valid tcString + Purpose 1 + Google Vendor 755 -> granted & delegates UI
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
            tcString: VALID_SAMPLE_TC_STRING,
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      } else if (command === 'displayConsentUi' && cb) {
        cb(true);
      }
    });
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = verifiedTcf;
    const verifiedStatus = inspectExternalTcfCmp();
    expect(verifiedStatus.verified).toBe(true);
    expect(verifiedStatus.hasTcString).toBe(true);
    expect(verifiedStatus.adsConsentGranted).toBe(true);
    expect(hasExternalTcfAdsConsent()).toBe(true);

    const tcfOpenListener = vi.fn();
    window.addEventListener(OPEN_CONSENT_EVENT, tcfOpenListener);
    openConsentPreferences();
    expect(verifiedTcf).toHaveBeenCalledWith('displayConsentUi', 2, expect.any(Function));
    expect(tcfOpenListener).not.toHaveBeenCalled();

    // When displayConsentUi reports false and googlefc.showRevocationMessage is absent,
    // fall back to OPEN_CONSENT_EVENT rather than dropping the user click silently.
    resetConsentState();
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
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
            tcString: VALID_SAMPLE_TC_STRING,
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      } else if (command === 'displayConsentUi' && cb) {
        cb(false);
      }
    };
    openConsentPreferences();
    expect(tcfOpenListener).toHaveBeenCalledTimes(1);
    window.removeEventListener(OPEN_CONSENT_EVENT, tcfOpenListener);
  });

  it('blocks during cmpuishown, unlocks on useractioncomplete with tcString, and revokes on subsequent user denial', () => {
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
            purpose: { consents: { '1': false } },
            vendor: { consents: { '755': false } },
          },
          true,
        );
      }
    };

    expect(hasExternalTcfCmp()).toBe(true);
    expect(hasExternalTcfAdsConsent()).toBe(false);

    const tcfChangeListener = vi.fn();
    window.addEventListener(EXTERNAL_TCF_CHANGE_EVENT, tcfChangeListener);

    registeredCb!(
      {
        cmpId: 345,
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        tcString: VALID_SAMPLE_TC_STRING,
        purpose: { consents: { '1': true } },
        vendor: { consents: { '755': true } },
      },
      true,
    );
    expect(hasExternalTcfAdsConsent()).toBe(true);
    expect(tcfChangeListener).toHaveBeenCalledTimes(1);

    // Subsequent revocation flips adsConsentGranted back to false and emits Consent Mode update=denied
    registeredCb!(
      {
        cmpId: 345,
        eventStatus: 'useractioncomplete',
        gdprApplies: true,
        tcString: '',
        purpose: { consents: { '1': false } },
        vendor: { consents: { '755': false } },
      },
      true,
    );
    expect(hasExternalTcfAdsConsent()).toBe(false);
    expect(tcfChangeListener).toHaveBeenCalledTimes(2);

    const dataLayer = (window as Window & { dataLayer?: unknown[][] }).dataLayer ?? [];
    const lastUpdate = [...dataLayer]
      .reverse()
      .find((entry) => entry[0] === 'consent' && entry[1] === 'update');
    expect(lastUpdate?.[2]).toEqual({
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
    });

    window.removeEventListener(EXTERNAL_TCF_CHANGE_EVENT, tcfChangeListener);
  });

  it('loads Google Privacy & Messaging CMP script from publisher ID and registers googlefc callbackQueue', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    resetEnvironmentCacheForTesting();

    expect(buildGooglePrivacyMessagingUrl('ca-pub-1234567890123456')).toBe(
      'https://fundingchoicesmessages.google.com/i/pub-1234567890123456?ers=3',
    );

    const injected = ensureCmpScriptLoaded();
    expect(injected).toBe(true);

    const cmpScript = document.querySelector<HTMLScriptElement>(`script[${CMP_SCRIPT_ATTR}]`);
    expect(cmpScript).not.toBeNull();
    expect(cmpScript?.src).toBe(
      'https://fundingchoicesmessages.google.com/i/pub-1234567890123456?ers=3',
    );
    expect(
      (window as Window & { googlefc?: { callbackQueue?: unknown[] } }).googlefc?.callbackQueue
        ?.length,
    ).toBeGreaterThanOrEqual(1);

    // Simulate network failure on CMP script -> fail closed
    cmpScript?.dispatchEvent(new Event('error'));
    expect(hasCmpScriptFailed()).toBe(true);
    expect(hasExternalTcfAdsConsent()).toBe(false);
  });
});
