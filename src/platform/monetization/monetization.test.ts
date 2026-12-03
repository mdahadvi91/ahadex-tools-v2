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

  beforeEach(() => {
    window.localStorage.clear();
    resetConsentState();
    delete process.env.VITE_ADSENSE_PUBLISHER_ID;
    delete process.env.VITE_ADSENSE_SLOT_HOME_MID;
    delete process.env.VITE_ADSENSE_SLOT_TOOL_BELOW;
    resetEnvironmentCacheForTesting();
    document.querySelectorAll('script[data-ahadex-adsense]').forEach((el) => el.remove());
    delete window.adsbygoogle;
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
    resetEnvironmentCacheForTesting();
    document.querySelectorAll('script[data-ahadex-adsense]').forEach((el) => el.remove());
    delete window.adsbygoogle;
  });

  it('keeps AdSense disabled by default when publisher ID is unset', () => {
    const eligibility = getAdSlotEligibility({ slot: 'home-mid' });
    expect(eligibility).toEqual({
      enabled: false,
      publisherId: null,
      adUnitId: null,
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
      reason: 'consent_not_granted',
    });
    expect(ensureAdSenseScriptLoaded()).toBe(false);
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

  it('ignores malformed manual adUnitId strings cleanly', () => {
    process.env.VITE_ADSENSE_PUBLISHER_ID = 'ca-pub-1234567890123456';
    resetEnvironmentCacheForTesting();
    writeConsentState({ analytics: false, ads: true });

    const invalid = getAdSlotEligibility({ slot: 'home-mid', adUnitId: 'not-a-slot-id' });
    expect(invalid.adUnitId).toBeNull();
  });
});
