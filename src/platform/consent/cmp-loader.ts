/**
 * Google-certified CMP loader (Google Privacy & Messaging default + optional custom HTTPS CMP URL).
 *
 * Ensures Google Consent Mode v2 defaults and `window.googlefc.callbackQueue` initialize
 * BEFORE injecting the CMP script, and strictly BEFORE any AdSense script (`adsbygoogle.js`)
 * is ever requested. Watches delayed/async CMP transitions so React subscribers update cleanly.
 */

import { getEnvironment } from '../../config/environment';
import {
  emitExternalTcfChange,
  ensureGoogleConsentDefaultInitialized,
  inspectExternalTcfCmp,
  readConsentState,
  syncGoogleConsentMode,
  type GoogleFcApi,
} from './index';

export const CMP_SCRIPT_ATTR = 'data-ahadex-cmp';
const CMP_WATCHER_INTERVAL_MS = 50;
const CMP_WATCHER_MAX_MS = 8000;

type CmpWindow = Window & {
  googlefc?: GoogleFcApi;
  __tcfapi?: (...args: unknown[]) => void;
};

let watcherTimerId: ReturnType<typeof setInterval> | null = null;
let watcherStartedAt = 0;
let googleFcHookRegistered = false;
let cmpScriptFailed = false;
const cmpLoaderListeners = new Set<() => void>();

function emitCmpLoaderChange(): void {
  for (const listener of cmpLoaderListeners) {
    listener();
  }
}

export function buildGooglePrivacyMessagingUrl(publisherId: string): string {
  const pubToken = publisherId.trim().replace(/^ca-/, '');
  return `https://fundingchoicesmessages.google.com/i/${encodeURIComponent(pubToken)}?ers=3`;
}

export function resolveCmpScriptConfig(): {
  readonly shouldLoadCmp: boolean;
  readonly providerLabel: string | null;
  readonly scriptUrl: string | null;
} {
  const env = getEnvironment();
  if (env.cmpProvider === 'none') {
    return { shouldLoadCmp: false, providerLabel: null, scriptUrl: null };
  }
  if (env.cmpProvider === 'external') {
    if (env.cmpScriptUrl) {
      return {
        shouldLoadCmp: true,
        providerLabel: 'external-certified-cmp',
        scriptUrl: env.cmpScriptUrl,
      };
    }
    return {
      shouldLoadCmp: env.adsenseCmpManaged || env.adsensePublisherId !== null,
      providerLabel: 'external-certified-cmp',
      scriptUrl: null,
    };
  }
  if (env.adsensePublisherId) {
    return {
      shouldLoadCmp: true,
      providerLabel: 'google-privacy-messaging',
      scriptUrl: buildGooglePrivacyMessagingUrl(env.adsensePublisherId),
    };
  }
  return { shouldLoadCmp: false, providerLabel: null, scriptUrl: null };
}

export function hasCmpScriptFailed(): boolean {
  return cmpScriptFailed;
}

export function subscribeCmpScriptFailed(listener: () => void): () => void {
  cmpLoaderListeners.add(listener);
  return () => {
    cmpLoaderListeners.delete(listener);
  };
}

export function getCmpScriptFailedSnapshot(): boolean {
  return cmpScriptFailed;
}

export function resetCmpLoaderForTesting(): void {
  if (watcherTimerId !== null) {
    clearInterval(watcherTimerId);
    watcherTimerId = null;
  }
  watcherStartedAt = 0;
  googleFcHookRegistered = false;
  cmpScriptFailed = false;
  emitCmpLoaderChange();
}

function stopCmpReadinessWatcher(): void {
  if (watcherTimerId !== null) {
    clearInterval(watcherTimerId);
    watcherTimerId = null;
  }
}

function startCmpReadinessWatcher(): void {
  if (typeof window === 'undefined' || watcherTimerId !== null) return;
  watcherStartedAt = Date.now();
  let prevStatus = inspectExternalTcfCmp();

  watcherTimerId = setInterval(() => {
    const nextStatus = inspectExternalTcfCmp();
    const changed =
      nextStatus.verified !== prevStatus.verified ||
      nextStatus.state !== prevStatus.state ||
      nextStatus.adsConsentGranted !== prevStatus.adsConsentGranted ||
      nextStatus.adsConsentDenied !== prevStatus.adsConsentDenied ||
      nextStatus.gdprApplies !== prevStatus.gdprApplies ||
      nextStatus.hasTcString !== prevStatus.hasTcString;

    prevStatus = nextStatus;
    if (changed) {
      syncGoogleConsentMode(readConsentState(), nextStatus);
      emitExternalTcfChange();
    }

    if (
      cmpScriptFailed ||
      nextStatus.state === 'ready' ||
      nextStatus.state === 'invalid' ||
      Date.now() - watcherStartedAt >= CMP_WATCHER_MAX_MS
    ) {
      stopCmpReadinessWatcher();
    }
  }, CMP_WATCHER_INTERVAL_MS);
}

function ensureGoogleFcCallbackHook(win: CmpWindow): void {
  win.googlefc = win.googlefc || {};
  win.googlefc.callbackQueue = win.googlefc.callbackQueue || [];
  if (googleFcHookRegistered) return;
  googleFcHookRegistered = true;

  win.googlefc.callbackQueue.push({
    CONSENT_DATA_READY: () => {
      const status = inspectExternalTcfCmp();
      syncGoogleConsentMode(readConsentState(), status);
      emitExternalTcfChange();
    },
  });
}

export function ensureCmpScriptLoaded(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  ensureGoogleConsentDefaultInitialized();
  const win = window as CmpWindow;
  ensureGoogleFcCallbackHook(win);

  const config = resolveCmpScriptConfig();
  if (!config.shouldLoadCmp) {
    return false;
  }

  // If external CMP is injected externally without a URL (e.g. GTM or custom <head>), still watch readiness.
  if (!config.scriptUrl) {
    if (inspectExternalTcfCmp().state !== 'ready') {
      startCmpReadinessWatcher();
    }
    return typeof win.__tcfapi === 'function';
  }

  const existing = document.querySelector<HTMLScriptElement>(`script[${CMP_SCRIPT_ATTR}]`);
  if (existing) {
    if (inspectExternalTcfCmp().state !== 'ready' && !cmpScriptFailed) {
      startCmpReadinessWatcher();
    }
    return true;
  }

  cmpScriptFailed = false;
  const script = document.createElement('script');
  script.async = true;
  script.src = config.scriptUrl;
  script.setAttribute(CMP_SCRIPT_ATTR, config.providerLabel ?? 'cmp');
  script.addEventListener('load', () => {
    const status = inspectExternalTcfCmp();
    syncGoogleConsentMode(readConsentState(), status);
    emitExternalTcfChange();
    if (status.state !== 'ready' && status.state !== 'invalid') {
      startCmpReadinessWatcher();
    } else {
      stopCmpReadinessWatcher();
    }
  });
  script.addEventListener('error', () => {
    cmpScriptFailed = true;
    stopCmpReadinessWatcher();
    syncGoogleConsentMode(readConsentState());
    emitCmpLoaderChange();
    emitExternalTcfChange();
  });

  // Insert CMP before any script tags if present in <head> so CMP initializes first.
  const firstScript = document.head.querySelector('script');
  if (firstScript) {
    document.head.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }

  startCmpReadinessWatcher();
  return true;
}
