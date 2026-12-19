/**
 * Consent-gated Microsoft Clarity script loader & Consent API V2 signaling helper.
 *
 * Implements Microsoft Clarity Consent API V2 (`consentv2`) with separate
 * `analytics_Storage` and `ad_Storage` controls, defaulting to denied, and
 * enforces strict external IAB TCF CMP precedence over stale localStorage flags.
 */

import { getEnvironment } from '../../config/environment';
import {
  type ConsentState,
  type ExternalTcfCmpStatus,
  inspectExternalTcfCmp,
  readConsentState,
} from '../consent';

export type ClarityConsentSignal = 'granted' | 'denied';

export interface ClarityConsentV2Payload {
  readonly ad_Storage: ClarityConsentSignal;
  readonly analytics_Storage: ClarityConsentSignal;
}

export interface EffectiveClarityConsent {
  readonly analytics: boolean;
  readonly ads: boolean;
}

export type ClarityQueueFn = ((...args: unknown[]) => void) & {
  q?: unknown[][];
};

declare global {
  interface Window {
    clarity?: ClarityQueueFn;
  }
}

export const CLARITY_SCRIPT_ATTR = 'data-ahadex-clarity';

function ensureClarityQueue(): ClarityQueueFn | null {
  if (typeof window === 'undefined') return null;
  if (typeof window.clarity !== 'function') {
    const stub: ClarityQueueFn = (...args: unknown[]) => {
      stub.q = stub.q || [];
      stub.q.push(args);
    };
    window.clarity = stub;
  }
  return window.clarity;
}

export function buildClarityConsentV2Payload(
  consent: EffectiveClarityConsent,
): ClarityConsentV2Payload {
  return {
    ad_Storage: consent.ads ? 'granted' : 'denied',
    analytics_Storage: consent.analytics ? 'granted' : 'denied',
  };
}

/**
 * Resolves effective Microsoft Clarity consent while respecting external
 * Google-certified IAB TCF CMP decisions so stale localStorage choices never
 * override GDPR rejections or pending CMP states.
 */
export function resolveEffectiveClarityConsent(
  localConsent: Pick<ConsentState, 'analytics' | 'ads'>,
  externalTcf: ExternalTcfCmpStatus,
  cmpScriptActivelyLoading = false,
): EffectiveClarityConsent {
  if (externalTcf.verified && externalTcf.gdprApplies === true) {
    if (externalTcf.adsConsentDenied || !externalTcf.adsConsentGranted) {
      return { analytics: false, ads: false };
    }
    return {
      analytics: localConsent.analytics === true,
      ads: true,
    };
  }

  if (externalTcf.verified && externalTcf.gdprApplies === false) {
    return {
      analytics: localConsent.analytics === true,
      ads:
        externalTcf.adsConsentGranted ||
        (!externalTcf.adsConsentDenied && localConsent.ads === true),
    };
  }

  if (externalTcf.state === 'loading' || cmpScriptActivelyLoading) {
    return { analytics: false, ads: false };
  }

  return {
    analytics: localConsent.analytics === true,
    ads: false,
  };
}

export function updateClarityConsentV2(consent: EffectiveClarityConsent): void {
  if (typeof window === 'undefined') return;
  const hasClarity = typeof window.clarity === 'function';
  if (!hasClarity && !consent.analytics && !consent.ads) {
    return;
  }
  const clarity = ensureClarityQueue();
  clarity?.('consentv2', buildClarityConsentV2Payload(consent));
}

export function isClarityEligible(consentOverride?: EffectiveClarityConsent): {
  readonly enabled: boolean;
  readonly projectId: string | null;
  readonly consent: EffectiveClarityConsent;
} {
  const env = getEnvironment();
  const consent =
    consentOverride ?? resolveEffectiveClarityConsent(readConsentState(), inspectExternalTcfCmp());
  if (!env.clarityProjectId) {
    return { enabled: false, projectId: null, consent };
  }
  return {
    enabled: consent.analytics,
    projectId: env.clarityProjectId,
    consent,
  };
}

export function ensureClarityScriptLoaded(consentOverride?: EffectiveClarityConsent): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  const { enabled, projectId, consent } = isClarityEligible(consentOverride);
  if (!enabled || !projectId) {
    revokeClarityConsent();
    return false;
  }

  updateClarityConsentV2(consent);

  const existing = document.querySelector(`script[${CLARITY_SCRIPT_ATTR}]`);
  if (existing) {
    return true;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
  script.setAttribute(CLARITY_SCRIPT_ATTR, projectId);
  document.head.appendChild(script);
  return true;
}

export function revokeClarityConsent(): void {
  if (typeof window === 'undefined') return;
  if (typeof window.clarity === 'function') {
    window.clarity(
      'consentv2',
      buildClarityConsentV2Payload({
        analytics: false,
        ads: false,
      }),
    );
  }
}
