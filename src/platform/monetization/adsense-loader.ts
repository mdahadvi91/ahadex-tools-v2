/**
 * Client-side Google AdSense loader.
 *
 * Strictly gated by `getAdSlotEligibility()` so `adsbygoogle.js` is injected and slot
 * requests are pushed ONLY after:
 *   1. A valid `VITE_ADSENSE_PUBLISHER_ID` is configured,
 *   2. A Google-certified CMP (`window.__tcfapi`) has initialized (`cmpManaged === true`), and
 *   3. Valid consent is confirmed (including valid non-empty `tcString` when `gdprApplies === true`).
 *
 * On consent revocation, ad requests are paused via `window.adsbygoogle.pauseAdRequests = 1`
 * and subsequent slot pushes fail closed.
 */

import { getAdSlotEligibility } from './index';

export interface AdsByGoogleQueue extends Array<Record<string, unknown>> {
  pauseAdRequests?: number;
}

declare global {
  interface Window {
    adsbygoogle?: AdsByGoogleQueue;
  }
}

export const ADSENSE_SCRIPT_ATTR = 'data-ahadex-adsense';

export function pauseAdSenseRequests(paused: boolean): void {
  if (typeof window === 'undefined') return;
  if (paused && !window.adsbygoogle && !document.querySelector(`script[${ADSENSE_SCRIPT_ATTR}]`)) {
    return;
  }
  const queue: AdsByGoogleQueue = window.adsbygoogle || [];
  queue.pauseAdRequests = paused ? 1 : 0;
  window.adsbygoogle = queue;
}

export function ensureAdSenseScriptLoaded(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  const eligibility = getAdSlotEligibility();
  if (!eligibility.enabled || !eligibility.publisherId || !eligibility.cmpManaged) {
    pauseAdSenseRequests(true);
    return false;
  }

  if (eligibility.gdprApplies !== false && !eligibility.tcfStringAvailable) {
    pauseAdSenseRequests(true);
    return false;
  }

  const tcfApi = (window as Window & { __tcfapi?: unknown }).__tcfapi;
  if (typeof tcfApi !== 'function') {
    pauseAdSenseRequests(true);
    return false;
  }

  pauseAdSenseRequests(false);

  const existing = document.querySelector(`script[${ADSENSE_SCRIPT_ATTR}]`);
  if (existing) {
    return true;
  }

  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    eligibility.publisherId,
  )}`;
  script.setAttribute(ADSENSE_SCRIPT_ATTR, eligibility.publisherId);
  document.head.appendChild(script);
  return true;
}

export function pushAdSenseSlot(): boolean {
  if (typeof window === 'undefined') return false;
  const eligibility = getAdSlotEligibility();
  if (!eligibility.enabled || !eligibility.cmpManaged) {
    pauseAdSenseRequests(true);
    return false;
  }
  if (eligibility.gdprApplies !== false && !eligibility.tcfStringAvailable) {
    pauseAdSenseRequests(true);
    return false;
  }
  try {
    pauseAdSenseRequests(false);
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
    return true;
  } catch {
    return false;
  }
}
