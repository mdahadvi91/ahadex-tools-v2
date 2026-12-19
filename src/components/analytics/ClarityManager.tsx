import { useEffect, useSyncExternalStore } from 'react';
import { getEnvironment } from '../../config/environment';
import {
  ensureClarityScriptLoaded,
  resolveEffectiveClarityConsent,
  revokeClarityConsent,
} from '../../platform/analytics/clarity-loader';
import {
  getExternalTcfServerSnapshot,
  getServerConsentSnapshot,
  inspectExternalTcfCmp,
  readConsentState,
  subscribeConsent,
  subscribeExternalTcfCmp,
} from '../../platform/consent';
import {
  getCmpScriptFailedSnapshot,
  resolveCmpScriptConfig,
  subscribeCmpScriptFailed,
} from '../../platform/consent/cmp-loader';

/**
 * Watches both local visitor consent and external Google-certified IAB TCF CMP
 * state so Microsoft Clarity Consent API V2 stays synchronized and never tracks
 * when GDPR consent is pending, invalid, or denied.
 */
export default function ClarityManager() {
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
  const cmpScriptFailed = useSyncExternalStore(
    subscribeCmpScriptFailed,
    getCmpScriptFailedSnapshot,
    () => false,
  );

  const cmpScriptConfig = resolveCmpScriptConfig();
  const cmpScriptActivelyLoading =
    cmpScriptConfig.scriptUrl !== null && !cmpScriptFailed && !externalTcf.verified;

  useEffect(() => {
    const env = getEnvironment();
    if (!env.clarityProjectId) return;

    const effective = resolveEffectiveClarityConsent(
      consent,
      externalTcf,
      cmpScriptActivelyLoading,
    );

    if (effective.analytics) {
      ensureClarityScriptLoaded(effective);
    } else {
      revokeClarityConsent();
    }
  }, [consent, externalTcf, cmpScriptActivelyLoading]);

  return null;
}
