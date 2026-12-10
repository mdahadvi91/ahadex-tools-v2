import { createElement, Fragment } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AdSenseManager from '../../components/monetization/AdSenseManager';
import AdSlot from '../../components/monetization/AdSlot';
import { resetEnvironmentCacheForTesting } from '../../config/environment';
import { resetConsentState, writeConsentState } from '../consent';
import { getAdSlotEligibility } from './index';
import { ensureAdSenseScriptLoaded, pushAdSenseSlot } from './adsense-loader';

describe('Google AdSense consent, publisher, and manual Ad Unit ID gates', () => {
  let root: Root | null = null;
  let container: HTMLDivElement | null = null;
  const originalPublisher = process.env.VITE_ADSENSE_PUBLISHER_ID;
  const originalHomeSlot = process.env.VITE_ADSENSE_SLOT_HOME_MID;
  const originalToolSlot = process.env.VITE_ADSENSE_SLOT_TOOL_BELOW;
  const originalCmpManaged = process.env.VITE_ADSENSE_CMP_MANAGED;

  beforeEach(() => {
    window.localStorage.clear();
    resetConsentState();
    delete process.env.VITE_ADSENSE_PUBLISHER_ID;
    delete process.env.VITE_ADSENSE_SLOT_HOME_MID;
    delete process.env.VITE_ADSENSE_SLOT_TOOL_BELOW;
    delete process.env.VITE_ADSENSE_CMP_MANAGED;
    resetEnvironmentCacheForTesting();
    document.querySelectorAll('script[data-ahadex-adsense]').forEach((el) => el.remove());
    delete window.adsbygoogle;
    delete (window as Window & { __tcfapi?: unknown }).__tcfapi;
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
    delete window.adsbygoogle;
    delete (window as Window & { __tcfapi?: unknown }).__tcfapi;
  });

  it('keeps AdSense disabled by default when publisher ID is unset', () => {
    const eligibility = getAdSlotEligibility({ slot: 'home-mid' });
    expect(eligibility).toEqual({
      enabled: false,
      publisherId: null,
      adUnitId: null,
      cmpManaged: false,
      reason: 'missing_publisher_id',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);
    expect(document.querySelector('script[data-ahadex-adsense]')).toBeNull();
  });

  it('blocks AdSense script and slots until advertising consent is explicitly granted', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '9876543210';
    resetEnvironmentCacheForTesting();

    writeConsentState({ analytics: true, ads: false });
    const blocked = getAdSlotEligibility({ slot: 'home-mid' });
    expect(blocked).toEqual({
      enabled: false,
      publisherId: 'ca-pub-1234567890123456',
      adUnitId: '9876543210',
      cmpManaged: false,
      reason: 'consent_not_granted',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);
  });

  it('does NOT allow AdSense when VITE_ADSENSE_CMP_MANAGED=true without a live verified TCF CMP', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '9876543210';
    process.env.VITE_ADSENSE_CMP_MANAGED = 'true';
    resetEnvironmentCacheForTesting();

    const unverifiedEligibility = getAdSlotEligibility({ slot: 'home-mid' });
    expect(unverifiedEligibility).toEqual({
      enabled: false,
      publisherId: 'ca-pub-1234567890123456',
      adUnitId: '9876543210',
      cmpManaged: false,
      reason: 'consent_not_granted',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);
  });

  it('allows AdSense only when a Google-certified external TCF CMP grants consent via addEventListener or explicit local opt-in occurs outside GDPR', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '9876543210';
    resetEnvironmentCacheForTesting();

    // Uncertified CMP ID (999999) is never trusted -> remains blocked with cmpManaged=false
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
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      }
    };
    expect(getAdSlotEligibility({ slot: 'home-mid' })).toEqual({
      enabled: false,
      publisherId: 'ca-pub-1234567890123456',
      adUnitId: '9876543210',
      cmpManaged: false,
      reason: 'consent_not_granted',
    });

    // Certified CMP (300) where visitor rejected Purpose 1 / Google vendor 755 -> remains blocked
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
            eventStatus: 'useractioncomplete',
            gdprApplies: true,
            purpose: { consents: { '1': false } },
            vendor: { consents: { '755': false } },
          },
          true,
        );
      }
    };

    const deniedByCmp = getAdSlotEligibility({ slot: 'home-mid' });
    expect(deniedByCmp).toEqual({
      enabled: false,
      publisherId: 'ca-pub-1234567890123456',
      adUnitId: '9876543210',
      cmpManaged: true,
      reason: 'consent_not_granted',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);

    // Certified CMP (300) with gdprApplies=false and no explicit consent -> stays blocked until explicit opt-in
    resetConsentState();
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 300, gdprApplies: false }, true);
      } else if (command === 'addEventListener' && cb) {
        cb({ cmpId: 300, eventStatus: 'tcloaded', gdprApplies: false }, true);
      }
    };
    expect(getAdSlotEligibility({ slot: 'home-mid' }).enabled).toBe(false);
    writeConsentState({ analytics: false, ads: true });
    expect(getAdSlotEligibility({ slot: 'home-mid' }).enabled).toBe(true);

    // Visitor grants Purpose 1 and Google Vendor 755 via verified CMP (134 Cookiebot) -> allowed without local fallback
    resetConsentState();
    window.localStorage.clear();
    (window as Window & { __tcfapi?: (...args: unknown[]) => void }).__tcfapi = (
      ...args: unknown[]
    ) => {
      const command = args[0] as string;
      const cb = args[2] as ((res: unknown, ok?: boolean) => void) | undefined;
      if (command === 'ping' && cb) {
        cb({ cmpLoaded: true, cmpStatus: 'loaded', cmpId: 134, gdprApplies: true }, true);
      } else if (command === 'addEventListener' && cb) {
        cb(
          {
            cmpId: 134,
            eventStatus: 'tcloaded',
            gdprApplies: true,
            purpose: { consents: { '1': true } },
            vendor: { consents: { '755': true } },
          },
          true,
        );
      }
    };

    const cmpEligibility = getAdSlotEligibility({ slot: 'home-mid' });
    expect(cmpEligibility).toEqual({
      enabled: true,
      publisherId: 'ca-pub-1234567890123456',
      adUnitId: '9876543210',
      cmpManaged: true,
      reason: 'ready',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(true);
  });

  it('allows Auto Ads head script via AdSenseManager without rendering incomplete manual <ins> slots when slot IDs are blank', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    resetEnvironmentCacheForTesting();
    writeConsentState({ analytics: false, ads: true });

    const eligibility = getAdSlotEligibility({ slot: 'home-mid' });
    expect(eligibility.enabled).toBe(true);
    expect(eligibility.adUnitId).toBeNull();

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

    // Head script injected once for Auto Ads, zero incomplete <ins> boxes without data-ad-slot
    const script = document.querySelector('script[data-ahadex-adsense="ca-pub-1234567890123456"]');
    expect(script).not.toBeNull();
    expect(container.querySelector('ins.adsbygoogle')).toBeNull();
    expect(ensureAdSenseScriptLoaded()).toBe(true);
  });

  it('renders manual <ins> slot with data-ad-client and numeric data-ad-slot when configured and consented', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_TOOL_BELOW = '1122334455';
    resetEnvironmentCacheForTesting();
    writeConsentState({ analytics: false, ads: true });

    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    flushSync(() => {
      root?.render(createElement(AdSlot, { slot: 'tool-below-workspace' }));
    });

    const ins = container.querySelector('ins.adsbygoogle');
    expect(ins).not.toBeNull();
    expect(ins?.getAttribute('data-ad-client')).toBe('ca-pub-1234567890123456');
    expect(ins?.getAttribute('data-ad-slot')).toBe('1122334455');
    expect(window.adsbygoogle?.length).toBeGreaterThanOrEqual(1);

    pushAdSenseSlot();
    expect(window.adsbygoogle?.length).toBeGreaterThanOrEqual(2);
  });

  it('re-initializes the AdSense slot when advertising consent is revoked and later re-granted', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    process.env.VITE_ADSENSE_SLOT_HOME_MID = '5566778899';
    resetEnvironmentCacheForTesting();
    writeConsentState({ analytics: false, ads: true });

    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    flushSync(() => {
      root?.render(createElement(AdSlot, { slot: 'home-mid' }));
    });

    expect(container.querySelector('ins.adsbygoogle')).not.toBeNull();
    expect(window.adsbygoogle?.length).toBe(1);

    // Revoke consent -> unmounts slot cleanly without altering adsbygoogle queue length
    flushSync(() => {
      writeConsentState({ analytics: false, ads: false });
    });
    expect(container.querySelector('ins.adsbygoogle')).toBeNull();
    expect(window.adsbygoogle?.length).toBe(1);

    // Re-grant consent -> remounts fresh <ins> and pushes slot initialization again
    flushSync(() => {
      writeConsentState({ analytics: false, ads: true });
    });
    expect(container.querySelector('ins.adsbygoogle')).not.toBeNull();
    expect(window.adsbygoogle?.length).toBe(2);
  });

  it('ignores malformed manual adUnitId strings cleanly', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    resetEnvironmentCacheForTesting();
    writeConsentState({ analytics: false, ads: true });

    const invalid = getAdSlotEligibility({ slot: 'home-mid', adUnitId: 'not-a-slot-id' });
    expect(invalid.adUnitId).toBeNull();
  });
});
