/**
 * Monetization / ad eligibility helper gated by publisher config and ad consent.
 */

import { getEnvironment } from '../../config/environment';
import { hasAdsConsent, inspectExternalTcfCmp } from '../consent';

export type AdSlotPosition = 'home-mid' | 'tool-below-workspace';

export interface AdSlotEligibility {
  readonly enabled: boolean;
  readonly publisherId: string | null;
  readonly adUnitId: string | null;
  readonly reason: 'ready' | 'missing_publisher_id' | 'consent_not_granted';
  readonly cmpManaged: boolean;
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
  const consentGranted = cmpManaged
    ? tcfStatus.adsConsentGranted ||
      (tcfStatus.gdprApplies === false && !tcfStatus.adsConsentDenied && hasAdsConsent())
    : hasAdsConsent();

  if (!env.adsensePublisherId) {
    return {
      enabled: false,
      publisherId: null,
      adUnitId: null,
      reason: 'missing_publisher_id',
      cmpManaged,
    };
  }

  if (!consentGranted) {
    return {
      enabled: false,
      publisherId: env.adsensePublisherId,
      adUnitId,
      reason: 'consent_not_granted',
      cmpManaged,
    };
  }

  return {
    enabled: true,
    publisherId: env.adsensePublisherId,
    adUnitId,
    reason: 'ready',
    cmpManaged,
  };
}
