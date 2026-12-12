/**
 * Monetization / ad eligibility helper strictly gated by publisher config,
 * a verified Google-certified IAB TCF CMP signal (`window.__tcfapi`),
 * and valid consent (TCF consent + tcString in GDPR regions; explicit local consent when gdprApplies=false).
 *
 * Fail-closed guarantee: `localStorage` consent NEVER replaces a missing, loading,
 * uncertified, or invalid TCF CMP signal.
 */

import { getEnvironment } from '../../config/environment';
import { hasAdsConsent, inspectExternalTcfCmp, type TcfCmpLifecycleState } from '../consent';

export type AdSlotPosition = 'home-mid' | 'tool-below-workspace';

export type AdEligibilityReason =
  | 'ready'
  | 'missing_publisher_id'
  | 'cmp_unavailable'
  | 'cmp_loading'
  | 'cmp_invalid'
  | 'consent_not_granted';

export interface AdSlotEligibility {
  readonly enabled: boolean;
  readonly publisherId: string | null;
  readonly adUnitId: string | null;
  readonly reason: AdEligibilityReason;
  readonly cmpManaged: boolean;
  readonly cmpState: TcfCmpLifecycleState;
  readonly gdprApplies: boolean | null;
  readonly tcfStringAvailable: boolean;
}

const VALID_SLOT_ID_PATTERN = /^\d{6,16}$/;

function resolveManualAdUnitId(
  slot: AdSlotPosition | undefined,
  explicitAdUnitId: string | undefined,
): string | null {
  const env = getEnvironment();
  const candidate =
    explicitAdUnitId?.trim() ||
    (slot === 'home-mid'
      ? env.adsenseSlots.homeMid
      : slot === 'tool-below-workspace'
        ? env.adsenseSlots.toolBelowWorkspace
        : null);
  if (!candidate || !VALID_SLOT_ID_PATTERN.test(candidate)) {
    return null;
  }
  return candidate;
}

export function getAdSlotEligibility(options?: {
  slot?: AdSlotPosition;
  adUnitId?: string;
}): AdSlotEligibility {
  const env = getEnvironment();
  const adUnitId = resolveManualAdUnitId(options?.slot, options?.adUnitId);
  const tcfStatus = inspectExternalTcfCmp();
  const cmpManaged = tcfStatus.verified;

  if (!env.adsensePublisherId) {
    return {
      enabled: false,
      publisherId: null,
      adUnitId: null,
      reason: 'missing_publisher_id',
      cmpManaged,
      cmpState: tcfStatus.state,
      gdprApplies: tcfStatus.gdprApplies,
      tcfStringAvailable: tcfStatus.hasTcString,
    };
  }

  // Fail closed whenever no verified Google-certified CMP signal is active.
  if (!tcfStatus.verified || tcfStatus.gdprApplies === null) {
    const reason: AdEligibilityReason =
      tcfStatus.state === 'loading'
        ? 'cmp_loading'
        : tcfStatus.state === 'invalid'
          ? 'cmp_invalid'
          : 'cmp_unavailable';

    return {
      enabled: false,
      publisherId: env.adsensePublisherId,
      adUnitId,
      reason,
      cmpManaged: false,
      cmpState: tcfStatus.state,
      gdprApplies: tcfStatus.gdprApplies,
      tcfStringAvailable: false,
    };
  }

  // EEA, UK, and Switzerland: ONLY verified TCF consent + valid tcString permits AdSense.
  // localStorage consent is never consulted when gdprApplies is true.
  const consentGranted =
    tcfStatus.gdprApplies === true
      ? tcfStatus.adsConsentGranted && tcfStatus.hasTcString && !tcfStatus.adsConsentDenied
      : tcfStatus.adsConsentGranted || (!tcfStatus.adsConsentDenied && hasAdsConsent());

  if (!consentGranted) {
    return {
      enabled: false,
      publisherId: env.adsensePublisherId,
      adUnitId,
      reason: 'consent_not_granted',
      cmpManaged: true,
      cmpState: tcfStatus.state,
      gdprApplies: tcfStatus.gdprApplies,
      tcfStringAvailable: tcfStatus.hasTcString,
    };
  }

  return {
    enabled: true,
    publisherId: env.adsensePublisherId,
    adUnitId,
    reason: 'ready',
    cmpManaged: true,
    cmpState: tcfStatus.state,
    gdprApplies: tcfStatus.gdprApplies,
    tcfStringAvailable: tcfStatus.hasTcString,
  };
}
