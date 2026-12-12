import { useEffect, useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { getEnvironment } from '../../config/environment';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import {
  ensureGoogleConsentDefaultInitialized,
  getExternalTcfServerSnapshot,
  getServerConsentSnapshot,
  inspectExternalTcfCmp,
  OPEN_CONSENT_EVENT,
  readConsentState,
  subscribeConsent,
  subscribeExternalTcfCmp,
  writeConsentState,
} from '../../platform/consent';
import {
  getCmpScriptFailedSnapshot,
  resolveCmpScriptConfig,
  subscribeCmpScriptFailed,
} from '../../platform/consent/cmp-loader';

const subscribeNoop = () => () => {};
const CMP_AUTO_BANNER_WAIT_MS = 1500;

export default function CookieConsentBanner() {
  const { locale, localizePath } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].consent;
  const env = getEnvironment();

  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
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

  const [manualOpen, setManualOpen] = useState(false);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const [draftAds, setDraftAds] = useState(false);
  const [cmpWaitElapsed, setCmpWaitElapsed] = useState(false);

  const cmpScriptConfig = resolveCmpScriptConfig();
  const cmpScriptActivelyLoading = cmpScriptConfig.scriptUrl !== null && !cmpScriptFailed;
  const waitingForCmpToSettle =
    externalTcf.state === 'loading' ||
    (cmpScriptActivelyLoading && !externalTcf.verified && !cmpWaitElapsed);

  useEffect(() => {
    ensureGoogleConsentDefaultInitialized();

    const handleOpenPreferences = () => {
      const current = readConsentState();
      setDraftAnalytics(current.analytics);
      setDraftAds(current.ads);
      setIsCustomizing(true);
      setManualOpen(true);
    };

    window.addEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, handleOpenPreferences);
    };
  }, []);

  useEffect(() => {
    if (!cmpScriptActivelyLoading || externalTcf.verified) {
      return;
    }
    const timer = window.setTimeout(() => {
      setCmpWaitElapsed(true);
    }, CMP_AUTO_BANNER_WAIT_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [cmpScriptActivelyLoading, externalTcf.verified]);

  // Suppress local auto-banner in EEA/UK/CH when a certified TCF CMP is active for GDPR.
  const cmpManagedExternally =
    isHydrated && externalTcf.verified && externalTcf.gdprApplies === true;
  const hasSavedChoice = consent.updatedAt !== null;
  const visible =
    isHydrated &&
    ((!cmpManagedExternally && !waitingForCmpToSettle && !hasSavedChoice) || manualOpen);

  // Local ad toggle only applies when a verified CMP confirms Non-EEA (`gdprApplies === false`)
  // or when AdSense is unconfigured on the deployment. Never substitute localStorage for GDPR TCF.
  const canControlLocalAds =
    !env.adsensePublisherId || (externalTcf.verified && externalTcf.gdprApplies === false);

  const saveAndClose = (next: { analytics: boolean; ads: boolean }) => {
    writeConsentState({
      analytics: next.analytics,
      ads: canControlLocalAds ? next.ads : false,
    });
    setIsCustomizing(false);
    setManualOpen(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t.regionAria}
      className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto border-t border-slate-300 bg-white px-4 py-4 shadow-xl sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-slate-900">{t.heading}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              {t.bodyPrefix}{' '}
              <Link
                to={localizePath('/cookie-policy/')}
                className="font-medium text-slate-900 underline"
              >
                {t.cookiePolicyLink}
              </Link>
              .
            </p>
          </div>

          {!isCustomizing && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveAndClose({ analytics: false, ads: false })}
                className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
              >
                {t.rejectAll}
              </button>
              <button
                type="button"
                aria-expanded={isCustomizing}
                aria-controls="consent-preferences-panel"
                onClick={() => {
                  setDraftAnalytics(consent.analytics);
                  setDraftAds(canControlLocalAds ? consent.ads : false);
                  setIsCustomizing(true);
                }}
                className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
              >
                {t.customize}
              </button>
              <button
                type="button"
                onClick={() => saveAndClose({ analytics: true, ads: canControlLocalAds })}
                className="rounded-md bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {t.acceptAll}
              </button>
            </div>
          )}
        </div>

        {isCustomizing && (
          <div
            id="consent-preferences-panel"
            className="mt-4 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-md border border-slate-200 bg-white p-3">
                <label
                  htmlFor="consent-essential"
                  className="flex cursor-not-allowed items-start gap-2.5"
                >
                  <input
                    id="consent-essential"
                    type="checkbox"
                    checked
                    disabled
                    readOnly
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-slate-900"
                  />
                  <span>
                    <span className="block text-xs font-semibold text-slate-900">
                      {t.essentialTitle}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-700">
                      {t.essentialDesc}
                    </span>
                  </span>
                </label>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-3">
                <label
                  htmlFor="consent-analytics"
                  className="flex cursor-pointer items-start gap-2.5"
                >
                  <input
                    id="consent-analytics"
                    type="checkbox"
                    checked={draftAnalytics}
                    onChange={(e) => setDraftAnalytics(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-slate-900"
                  />
                  <span>
                    <span className="block text-xs font-semibold text-slate-900">
                      {t.analyticsTitle}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-700">
                      {t.analyticsDesc}
                    </span>
                  </span>
                </label>
              </div>

              <div className="rounded-md border border-slate-200 bg-white p-3">
                <label
                  htmlFor="consent-ads"
                  className={`flex items-start gap-2.5 ${
                    canControlLocalAds ? 'cursor-pointer' : 'cursor-not-allowed opacity-80'
                  }`}
                >
                  <input
                    id="consent-ads"
                    type="checkbox"
                    checked={canControlLocalAds ? draftAds : false}
                    disabled={!canControlLocalAds}
                    onChange={(e) => setDraftAds(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-slate-900"
                  />
                  <span>
                    <span className="block text-xs font-semibold text-slate-900">{t.adsTitle}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-700">
                      {canControlLocalAds ? t.adsDesc : t.adsRequiresCmpDesc}
                    </span>
                  </span>
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              {hasSavedChoice && (
                <button
                  type="button"
                  onClick={() => {
                    setIsCustomizing(false);
                    setManualOpen(false);
                  }}
                  className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
                >
                  {t.cancel}
                </button>
              )}
              <button
                type="button"
                onClick={() => saveAndClose({ analytics: false, ads: false })}
                className="rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-100"
              >
                {t.rejectAll}
              </button>
              <button
                type="button"
                onClick={() => saveAndClose({ analytics: draftAnalytics, ads: draftAds })}
                className="rounded-md border border-slate-900 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100"
              >
                {t.savePreferences}
              </button>
              <button
                type="button"
                onClick={() => saveAndClose({ analytics: true, ads: canControlLocalAds })}
                className="rounded-md bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {t.acceptAll}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
