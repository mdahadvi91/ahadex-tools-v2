import { createElement, Fragment } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AdSenseManager from '../../components/monetization/AdSenseManager';
import AdSlot from '../../components/monetization/AdSlot';
import { resetEnvironmentCacheForTesting } from '../../config/environment';
import { CMP_SCRIPT_ATTR, resetCmpLoaderForTesting } from '../consent/cmp-loader';
import { resetConsentState, writeConsentState } from '../consent';
import { getAdSlotEligibility } from './index';
import { ensureAdSenseScriptLoaded, pushAdSenseSlot } from './adsense-loader';

const VALID_TC_STRING = 'CPXxRfAPXxRfAAfKABENB-CgAAAAAAAAAAYgAAAAAAAA';

function installTcfMock(config: {
  cmpId?: number;
  cmpLoaded?: boolean;
  cmpStatus?: string;
  gdprApplies?: boolean;
  eventStatus?: string;
  tcString?: string;
  purposeOne?: boolean;
  vendor755?: boolean;
}) {
  let listenerCb: ((tcData: unknown, success: boolean) => void) | null = null;
  const mockApi = (...args: unknown[]) => {
    const command = args[0] as string;
    const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
    if (command === 'ping' && cb) {
      cb(
        {
          cmpLoaded: config.cmpLoaded ?? true,
          cmpStatus: config.cmpStatus ?? 'loaded',
          cmpId: config.cmpId ?? 300,
          gdprApplies: config.gdprApplies ?? true,
        },
        true,
      );
    } else if (command === 'addEventListener' && cb) {
      listenerCb = cb as (tcData: unknown, success: boolean) => void;
      cb(
        {
          cmpId: config.cmpId ?? 300,
          cmpStatus: config.cmpStatus ?? 'loaded',
          eventStatus: config.eventStatus ?? 'tcloaded',
          gdprApplies: config.gdprApplies ?? true,
          tcString: config.tcString ?? VALID_TC_STRING,
          purpose: { consents: { '1': config.purposeOne ?? true } },
          vendor: { consents: { '755': config.vendor755 ?? true } },
        },
        true,
      );
    }
  };
  (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = mockApi;
  return {
    updateConsent(next: {
      eventStatus?: string;
      tcString?: string;
      purposeOne: boolean;
      vendor755: boolean;
      gdprApplies?: boolean;
    }) {
      listenerCb?.(
        {
          cmpId: config.cmpId ?? 300,
          cmpStatus: 'loaded',
          eventStatus: next.eventStatus ?? 'useractioncomplete',
          gdprApplies: next.gdprApplies ?? config.gdprApplies ?? true,
          tcString: next.tcString ?? (next.purposeOne && next.vendor755 ? VALID_TC_STRING : ''),
          purpose: { consents: { '1': next.purposeOne } },
          vendor: { consents: { '755': next.vendor755 } },
        },
        true,
      );
    },
  };
}

describe('Google AdSense CMP compliance, publisher, and manual Ad Unit ID gates', () => {
  let root: Root | null = null;
  let container: HTMLDivElement | null = null;
  const originalPublisher = process.env.VITE_ADSENSE_PUBLISHER_ID;
  const originalHomeSlot = process.env.VITE_ADSENSE_SLOT_HOME_MID;
  const originalToolSlot = process.env.VITE_ADSENSE_SLOT_TOOL_BELOW;
  const originalCmpManaged = process.env.VITE_ADSENSE_CMP_MANAGED;

  beforeEach(() => {
    window.localStorage.clear();
    resetCmpLoaderForTesting();
    resetConsentState();
    delete process.env.VITE_ADSENSE_PUBLISHER_ID;
    delete process.env.VITE_ADSENSE_SLOT_HOME_MID;
    delete process.env.VITE_ADSENSE_SLOT_TOOL_BELOW;
    delete process.env.VITE_ADSENSE_CMP_MANAGED;
    resetEnvironmentCacheForTesting();
    document.querySelectorAll('script[data-ahadex-adsense]').forEach((el) => el.remove());
    document.querySelectorAll(`script[${CMP_SCRIPT_ATTR}]`).forEach((el) => el.remove());
    delete window.adsbygoogle;
    delete (window as Window & { __tcfapi?: unknown }).__tcfapi;
    delete (window as Window & { googlefc?: unknown }).googlefc;
  });

  afterEach(() => {
    if (root) {
      flushSync(() => {
        root?.unmount();
      });
      root = null;
    }
    container?.remove();
    container = null;
    vi.restoreAllMocks();
    window.localStorage.clear();
    resetCmpLoaderForTesting();
    resetConsentState();
    if (originalPublisher === undefined) delete process.env.VITE_ADSENSE_PUBLISHER_ID;
    else process.env.VITE_ADSENSE_PUBLISHER_ID = originalPublisher;
    if (originalHomeSlot === undefined) delete process.env.VITE_ADSENSE_SLOT_HOME_MID;
    else process.env.VITE_ADSENSE_SLOT_HOME_MID = originalHomeSlot;
    if (originalToolSlot === undefined) delete process.env.VITE_ADSENSE_SLOT_TOOL_BELOW;
    else process.env.VITE_ADSENSE_SLOT_TOOL_BELOW = originalToolSlot;
    if (originalCmpManaged === undefined) delete process.env.VITE_ADSENSE_CMP_MANAGED;
    else process.env.VITE_ADSENSE_CMP_MANAGED = originalCmpManaged;
    resetEnvironmentCacheForTesting();
    document.querySelectorAll('script[data-ahadex-adsense]').forEach((el) => el.remove());
    document.querySelectorAll(`script[${CMP_SCRIPT_ATTR}]`).forEach((el) => el.remove());
    delete window.adsbygoogle;
    delete (window as Window & { __tcfapi?: unknown }).__tcfapi;
    delete (window as Window & { googlefc?: unknown }).googlefc;
  });

  it('keeps AdSense disabled by default when publisher ID is unset', () => {
    const eligibility = getAdSlotEligibility({ slot: 'home-mid' });
    expect(eligibility).toEqual({
      enabled: false,
      publisherId: null,
      adUnitId: null,
      cmpManaged: false,
      cmpState: 'missing',
      gdprApplies: null,
      tcfStringAvailable: false,
      reason: 'missing_publisher_id',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);
    expect(pushAdSenseSlot()).toBe(false);
    expect(document.querySelector('script[data-ahadex-adsense]')).toBeNull();
  });

  it('FAILS CLOSED: never treats localStorage ads=true as a valid replacement when no verified CMP exists', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '9876543210';
    resetEnvironmentCacheForTesting();

    // Even if localStorage has ads=true, AdSense MUST remain blocked without a verified CMP!
    writeConsentState({ analytics: true, ads: true });
    const blocked = getAdSlotEligibility({ slot: 'home-mid' });
    expect(blocked).toEqual({
      enabled: false,
      publisherId: 'ca-pub-1234567890123456',
      adUnitId: '9876543210',
      cmpManaged: false,
      cmpState: 'missing',
      gdprApplies: null,
      tcfStringAvailable: false,
      reason: 'cmp_unavailable',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);
    expect(pushAdSenseSlot()).toBe(false);
    expect(document.querySelector('script[data-ahadex-adsense]')).toBeNull();
  });

  it('FAILS CLOSED when CMP is loading/stub, VITE_ADSENSE_CMP_MANAGED=true without live CMP, or tcString is missing', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '9876543210';
    process.env.VITE_ADSENSE_CMP_MANAGED = 'true';
    resetEnvironmentCacheForTesting();
    writeConsentState({ analytics: false, ads: true });

    expect(getAdSlotEligibility({ slot: 'home-mid' }).reason).toBe('cmp_unavailable');
    expect(ensureAdSenseScriptLoaded()).toBe(false);

    // Stub / loading state
    installTcfMock({ cmpId: 300, cmpLoaded: false, cmpStatus: 'stub' });
    expect(getAdSlotEligibility({ slot: 'home-mid' })).toMatchObject({
      enabled: false,
      cmpManaged: false,
      cmpState: 'loading',
      reason: 'cmp_loading',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);

    // GDPR active with Purpose 1 + Vendor 755 but empty tcString -> fail closed!
    resetConsentState();
    writeConsentState({ analytics: false, ads: true });
    installTcfMock({
      cmpId: 300,
      gdprApplies: true,
      eventStatus: 'tcloaded',
      tcString: '',
      purposeOne: true,
      vendor755: true,
    });
    expect(getAdSlotEligibility({ slot: 'home-mid' })).toMatchObject({
      enabled: false,
      cmpManaged: true,
      gdprApplies: true,
      tcfStringAvailable: false,
      reason: 'consent_not_granted',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);
  });

  it('rejects uncertified CMPs and GDPR rejections, even if localStorage ads=true exists', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '9876543210';
    resetEnvironmentCacheForTesting();
    writeConsentState({ analytics: false, ads: true });

    // Uncertified CMP ID (999999)
    installTcfMock({ cmpId: 999999, gdprApplies: true });
    expect(getAdSlotEligibility({ slot: 'home-mid' })).toMatchObject({
      enabled: false,
      cmpManaged: false,
      cmpState: 'invalid',
      reason: 'cmp_invalid',
    });

    // Certified CMP (300) where EEA visitor rejected Purpose 1 / Vendor 755
    resetConsentState();
    writeConsentState({ analytics: false, ads: true });
    installTcfMock({
      cmpId: 300,
      gdprApplies: true,
      eventStatus: 'useractioncomplete',
      tcString: '',
      purposeOne: false,
      vendor755: false,
    });
    expect(getAdSlotEligibility({ slot: 'home-mid' })).toMatchObject({
      enabled: false,
      cmpManaged: true,
      gdprApplies: true,
      reason: 'consent_not_granted',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);
  });

  it('enables AdSense ONLY when verified CMP grants Purpose 1 + Vendor 755 + tcString (EEA) OR confirms Non-EEA with opt-in', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '9876543210';
    resetEnvironmentCacheForTesting();

    // 1. Non-EEA (gdprApplies: false): stays blocked until local opt-in occurs
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 300, gdprApplies: false }, true);
      } else if (command === 'addEventListener' && cb) {
        cb({ cmpId: 300, cmpStatus: 'loaded', eventStatus: 'tcloaded', gdprApplies: false }, true);
      }
    };
    expect(getAdSlotEligibility({ slot: 'home-mid' }).enabled).toBe(false);
    writeConsentState({ analytics: false, ads: true });
    expect(getAdSlotEligibility({ slot: 'home-mid' })).toMatchObject({
      enabled: true,
      cmpManaged: true,
      gdprApplies: false,
      reason: 'ready',
    });

    // 2. EEA (gdprApplies: true) with Google-certified CMP (134 Cookiebot) + valid tcString -> enabled WITHOUT localStorage!
    resetConsentState();
    window.localStorage.clear();
    installTcfMock({
      cmpId: 134,
      gdprApplies: true,
      eventStatus: 'tcloaded',
      tcString: VALID_TC_STRING,
      purposeOne: true,
      vendor755: true,
    });
    expect(getAdSlotEligibility({ slot: 'home-mid' })).toEqual({
      enabled: true,
      publisherId: 'ca-pub-1234567890123456',
      adUnitId: '9876543210',
      cmpManaged: true,
      cmpState: 'ready',
      gdprApplies: true,
      tcfStringAvailable: true,
      reason: 'ready',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(true);
  });

  it('initializes Google Privacy & Messaging CMP script before AdSense script for Auto Ads', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    resetEnvironmentCacheForTesting();
    installTcfMock({ cmpId: 300, gdprApplies: true, tcString: VALID_TC_STRING });

    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    flushSync(() => {
      root?.render(
        createElement(
          Fragment,
          null,
          createElement(AdSenseManager),
          createElement(AdSlot, { slot: 'home-mid' }),
        ),
      );
    });

    const headScripts = Array.from(document.head.querySelectorAll('script')).map((s) => s.src);
    const cmpIdx = headScripts.findIndex((s) => s.includes('fundingchoicesmessages.google.com'));
    const adsIdx = headScripts.findIndex((s) => s.includes('pagead2.googlesyndication.com'));
    expect(cmpIdx).toBeGreaterThanOrEqual(0);
    expect(adsIdx).toBeGreaterThan(cmpIdx);
    expect(container.querySelector('ins.adsbygoogle')).toBeNull();
  });

  it('pauses ad requests, unmounts slots on TCF or local consent revocation, and cleanly re-initializes if re-granted', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '5566778899';
    resetEnvironmentCacheForTesting();
    const cmp = installTcfMock({
      cmpId: 300,
      gdprApplies: true,
      eventStatus: 'tcloaded',
      tcString: VALID_TC_STRING,
      purposeOne: true,
      vendor755: true,
    });

    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    flushSync(() => {
      root?.render(
        createElement(
          Fragment,
          null,
          createElement(AdSenseManager),
          createElement(AdSlot, { slot: 'home-mid' }),
        ),
      );
    });

    expect(container.querySelector('ins.adsbygoogle')).not.toBeNull();
    expect(window.adsbygoogle?.length).toBe(1);
    expect(window.adsbygoogle?.pauseAdRequests).toBe(0);

    // Revoke TCF consent -> unmounts slot, sets pauseAdRequests=1, blocks pushAdSenseSlot()
    flushSync(() => {
      cmp.updateConsent({
        eventStatus: 'useractioncomplete',
        purposeOne: false,
        vendor755: false,
      });
    });
    expect(container.querySelector('ins.adsbygoogle')).toBeNull();
    expect(window.adsbygoogle?.pauseAdRequests).toBe(1);
    expect(pushAdSenseSlot()).toBe(false);
    expect(window.adsbygoogle?.length).toBe(1);

    // Re-grant TCF consent -> clears pauseAdRequests=0 and remounts fresh <ins>
    flushSync(() => {
      cmp.updateConsent({
        eventStatus: 'useractioncomplete',
        purposeOne: true,
        vendor755: true,
      });
    });
    expect(container.querySelector('ins.adsbygoogle')).not.toBeNull();
    expect(window.adsbygoogle?.pauseAdRequests).toBe(0);
    expect(window.adsbygoogle?.length).toBe(2);
  });

  it('ignores malformed manual adUnitId strings cleanly', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    resetEnvironmentCacheForTesting();
    installTcfMock({ cmpId: 300, gdprApplies: true, tcString: VALID_TC_STRING });

    const invalid = getAdSlotEligibility({ slot: 'home-mid', adUnitId: 'not-a-slot-id' });
    expect(invalid.adUnitId).toBeNull();
  });
});
