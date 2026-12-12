import { useEffect, useSyncExternalStore } from 'react';
import {
  getExternalTcfServerSnapshot,
  getServerConsentSnapshot,
  inspectExternalTcfCmp,
  readConsentState,
  subscribeConsent,
  subscribeExternalTcfCmp,
  syncGoogleConsentMode,
} from '../../platform/consent';
import { ensureCmpScriptLoaded } from '../../platform/consent/cmp-loader';
import { getAdSlotEligibility } from '../../platform/monetization';
import {
  ensureAdSenseScriptLoaded,
  pauseAdSenseRequests,
} from '../../platform/monetization/adsense-loader';

/**
 * Watches local consent and verified Google-certified TCF CMP state.
 * Initializes the configured CMP script first (Google Privacy & Messaging by default),
 * synchronizes Google Consent Mode v2, and loads Google AdSense ONLY when a verified CMP
 * signal confirms eligibility; pauses ad requests immediately if consent is missing or revoked.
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
    ensureCmpScriptLoaded();
  }, []);

  useEffect(() => {
    syncGoogleConsentMode(consent, externalTcf);
    const eligibility = getAdSlotEligibility();
    if (eligibility.enabled) {
      ensureAdSenseScriptLoaded();
    } else {
      pauseAdSenseRequests(true);
    }
  }, [
    consent,
    consent.ads,
    consent.analytics,
    externalTcf,
    externalTcf.verified,
    externalTcf.state,
    externalTcf.adsConsentGranted,
    externalTcf.adsConsentDenied,
    externalTcf.gdprApplies,
    externalTcf.hasTcString,
  ]);

  return null;
}
