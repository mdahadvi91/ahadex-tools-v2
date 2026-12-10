import { useEffect, useSyncExternalStore } from 'react';
import {
  getExternalTcfServerSnapshot,
  getServerConsentSnapshot,
  inspectExternalTcfCmp,
  readConsentState,
  subscribeConsent,
  subscribeExternalTcfCmp,
} from '../../platform/consent';
import { getAdSlotEligibility } from '../../platform/monetization';
import { ensureAdSenseScriptLoaded } from '../../platform/monetization/adsense-loader';

/**
 * Watches local consent and verified external TCF CMP state, initializing Google AdSense
 * only when both a valid `VITE_ADSENSE_PUBLISHER_ID` and advertising consent are active.
 */
export default function AdSenseManager() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsentState,
    getServerConsentSnapshot,
  );
  const externalTcf = useSyncExternalStore(
    subscribeExternalTcfCmp,
    inspectExternalTcfCmp,
    getExternalTcfServerSnapshot,
  );

  useEffect(() => {
    const eligibility = getAdSlotEligibility();
    if (eligibility.enabled) {
      ensureAdSenseScriptLoaded();
    }
  }, [consent.ads, externalTcf.verified, externalTcf.adsConsentGranted]);

  return null;
}
