/**
 * Client-side consent storage, Google Consent Mode v2 signal emission,
 * and external IAB TCF CMP detection (`window.__tcfapi`).
 */

import { getEnvironment } from '../../config/environment';

export interface ConsentState {
  readonly analytics: boolean;
  readonly ads: boolean;
  readonly updatedAt: string | null;
}

export interface GoogleConsentModePayload {
  readonly ad_storage: 'granted' | 'denied';
  readonly ad_user_data: 'granted' | 'denied';
  readonly ad_personalization: 'granted' | 'denied';
  readonly analytics_storage: 'granted' | 'denied';
  readonly wait_for_update?: number;
}

const STORAGE_KEY = 'ahadex_consent_v1';
export const CONSENT_CHANGE_EVENT = 'ahadex:consent-change';
export const OPEN_CONSENT_EVENT = 'ahadex:open-consent';
export const EXTERNAL_TCF_CHANGE_EVENT = 'ahadex:external-tcf-change';
const GOOGLE_ADVERTISING_PRODUCTS_VENDOR_ID = '755';

/**
 * Official IAB TCF CMP IDs for major Google-certified CMP providers:
 * 5 = Usercentrics, 7 = Didomi, 10 = Quantcast/InMobi, 28 = OneTrust,
 * 134 = Cookiebot, 300 = Google Funding Choices / Privacy & Messaging.
 * Additional Google-certified IDs can be configured via `VITE_GOOGLE_CERTIFIED_CMP_IDS`.
 */
const BUILTIN_GOOGLE_CERTIFIED_CMP_IDS: ReadonlySet<number> = new Set([5, 7, 10, 28, 134, 300]);

const DEFAULT_CONSENT: ConsentState = Object.freeze({
  analytics: false,
  ads: false,
  updatedAt: null,
});

export interface ExternalTcfCmpStatus {
  readonly verified: boolean;
  readonly adsConsentGranted: boolean;
  readonly adsConsentDenied: boolean;
  readonly cmpId: number | null;
  readonly gdprApplies: boolean | null;
}

const UNVERIFIED_TCF_STATUS: ExternalTcfCmpStatus = Object.freeze({
  verified: false,
  adsConsentGranted: false,
  adsConsentDenied: false,
  cmpId: null,
  gdprApplies: null,
});

let cachedRaw: string | null | undefined;
let cachedSnapshot: ConsentState = DEFAULT_CONSENT;
let consentDefaultInitialized = false;
let registeredTcfApiRef: ((...args: unknown[]) => void) | null = null;
let latestExternalTcData: TcfTcDataPayload | null = null;
let lastExternalTcfSnapshot: ExternalTcfCmpStatus = UNVERIFIED_TCF_STATUS;

interface TcfPingPayload {
  cmpLoaded?: unknown;
  cmpStatus?: unknown;
  cmpId?: unknown;
  gdprApplies?: unknown;
}

interface TcfTcDataPayload {
  cmpId?: unknown;
  gdprApplies?: unknown;
  cmpStatus?: unknown;
  eventStatus?: unknown;
  purpose?: {
    consents?: Record<string, unknown>;
  };
  vendor?: {
    consents?: Record<string, unknown>;
  };
}

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __tcfapi?: (...args: unknown[]) => void;
};

export function isGoogleCertifiedCmpId(cmpId: number): boolean {
  if (!Number.isSafeInteger(cmpId) || cmpId <= 0) return false;
  if (BUILTIN_GOOGLE_CERTIFIED_CMP_IDS.has(cmpId)) return true;
  return getEnvironment().googleCertifiedCmpIds.includes(cmpId);
}

function getConsentWindow(): ConsentWindow | null {
  if (typeof window === 'undefined') return null;
  return window as ConsentWindow;
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function buildGoogleConsentModePayload(
  state: Pick<ConsentState, 'analytics' | 'ads'>,
): GoogleConsentModePayload {
  return {
    ad_storage: state.ads ? 'granted' : 'denied',
    ad_user_data: state.ads ? 'granted' : 'denied',
    ad_personalization: state.ads ? 'granted' : 'denied',
    analytics_storage: state.analytics ? 'granted' : 'denied',
  };
}

function ensureGtagQueue(win: ConsentWindow): (...args: unknown[]) => void {
  win.dataLayer = win.dataLayer || [];
  if (typeof win.gtag !== 'function') {
    win.gtag = function gtagProxy(...args: unknown[]) {
      win.dataLayer?.push(args);
    };
  }
  return win.gtag;
}

export function ensureGoogleConsentDefaultInitialized(): void {
  const win = getConsentWindow();
  if (!win || consentDefaultInitialized) return;
  consentDefaultInitialized = true;
  const gtag = ensureGtagQueue(win);
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500,
  });
}

export function syncGoogleConsentMode(state: Pick<ConsentState, 'analytics' | 'ads'>): void {
  const win = getConsentWindow();
  if (!win) return;
  ensureGoogleConsentDefaultInitialized();
  const gtag = ensureGtagQueue(win);
  gtag('consent', 'update', buildGoogleConsentModePayload(state));
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function parsePositiveCmpId(raw: unknown): number | null {
  return typeof raw === 'number' && Number.isSafeInteger(raw) && raw > 0 ? raw : null;
}

function evaluateTcfAdsConsent(
  tcData: TcfTcDataPayload | null,
  pingGdprApplies: boolean | null,
): {
  readonly granted: boolean;
  readonly denied: boolean;
  readonly gdprApplies: boolean | null;
} {
  if (!tcData || !isPlainObject(tcData)) {
    return { granted: false, denied: false, gdprApplies: pingGdprApplies };
  }

  const gdprApplies =
    typeof tcData.gdprApplies === 'boolean' ? tcData.gdprApplies : pingGdprApplies;

  const purposeConsents =
    isPlainObject(tcData.purpose) && isPlainObject(tcData.purpose.consents)
      ? tcData.purpose.consents
      : null;
  const vendorConsents =
    isPlainObject(tcData.vendor) && isPlainObject(tcData.vendor.consents)
      ? tcData.vendor.consents
      : null;

  const hasExplicitDenial =
    purposeConsents?.['1'] === false ||
    vendorConsents?.[GOOGLE_ADVERTISING_PRODUCTS_VENDOR_ID] === false;

  if (
    typeof tcData.eventStatus === 'string' &&
    tcData.eventStatus !== 'tcloaded' &&
    tcData.eventStatus !== 'useractioncomplete'
  ) {
    return { granted: false, denied: hasExplicitDenial, gdprApplies };
  }

  const hasPurposeOne = Boolean(purposeConsents && purposeConsents['1'] === true);
  const hasGoogleVendorConsent = Boolean(
    vendorConsents && vendorConsents[GOOGLE_ADVERTISING_PRODUCTS_VENDOR_ID] === true,
  );

  // Strict fail-closed check: never grant without affirmative Purpose 1 AND Google Vendor 755 consent.
  if (hasPurposeOne && hasGoogleVendorConsent) {
    return { granted: true, denied: false, gdprApplies };
  }

  return { granted: false, denied: hasExplicitDenial, gdprApplies };
}

function attachExternalTcfListener(win: ConsentWindow): void {
  const tcfApi = win.__tcfapi;
  if (typeof tcfApi !== 'function' || registeredTcfApiRef === tcfApi) {
    return;
  }
  registeredTcfApiRef = tcfApi;
  latestExternalTcData = null;

  let isInitialSyncCall = true;
  try {
    tcfApi('addEventListener', 2, (tcData: unknown, success: unknown) => {
      if (registeredTcfApiRef !== tcfApi) return;
      if (success !== false && isPlainObject(tcData)) {
        latestExternalTcData = tcData as TcfTcDataPayload;
      }
      if (!isInitialSyncCall) {
        try {
          window.dispatchEvent(new CustomEvent(EXTERNAL_TCF_CHANGE_EVENT));
        } catch {
          // Ignore event dispatch errors in restricted environments
        }
      }
    });
  } catch {
    // Ignore CMP listener registration errors cleanly
  } finally {
    isInitialSyncCall = false;
  }
}

export function inspectExternalTcfCmp(): ExternalTcfCmpStatus {
  const win = getConsentWindow();
  if (!win || typeof win.__tcfapi !== 'function') {
    registeredTcfApiRef = null;
    latestExternalTcData = null;
    lastExternalTcfSnapshot = UNVERIFIED_TCF_STATUS;
    return UNVERIFIED_TCF_STATUS;
  }

  let pingPayload: TcfPingPayload | null = null;
  try {
    win.__tcfapi('ping', 2, (res: unknown) => {
      if (isPlainObject(res)) {
        pingPayload = res as TcfPingPayload;
      }
    });
  } catch {
    lastExternalTcfSnapshot = UNVERIFIED_TCF_STATUS;
    return UNVERIFIED_TCF_STATUS;
  }

  const resolvedPing = pingPayload as TcfPingPayload | null;
  if (!resolvedPing) {
    lastExternalTcfSnapshot = UNVERIFIED_TCF_STATUS;
    return UNVERIFIED_TCF_STATUS;
  }

  const isLoaded = resolvedPing.cmpLoaded === true && resolvedPing.cmpStatus === 'loaded';
  if (!isLoaded) {
    lastExternalTcfSnapshot = UNVERIFIED_TCF_STATUS;
    return UNVERIFIED_TCF_STATUS;
  }

  const pingCmpId = parsePositiveCmpId(resolvedPing.cmpId);
  if (pingCmpId !== null && !isGoogleCertifiedCmpId(pingCmpId)) {
    lastExternalTcfSnapshot = UNVERIFIED_TCF_STATUS;
    return UNVERIFIED_TCF_STATUS;
  }

  attachExternalTcfListener(win);

  const tcData = latestExternalTcData;
  const resolvedCmpId = parsePositiveCmpId(tcData?.cmpId) ?? pingCmpId;
  if (resolvedCmpId === null || !isGoogleCertifiedCmpId(resolvedCmpId)) {
    lastExternalTcfSnapshot = UNVERIFIED_TCF_STATUS;
    return UNVERIFIED_TCF_STATUS;
  }

  const pingGdprApplies =
    typeof resolvedPing.gdprApplies === 'boolean' ? resolvedPing.gdprApplies : null;

  const evaluated = evaluateTcfAdsConsent(tcData, pingGdprApplies);
  if (
    lastExternalTcfSnapshot.verified === true &&
    lastExternalTcfSnapshot.adsConsentGranted === evaluated.granted &&
    lastExternalTcfSnapshot.adsConsentDenied === evaluated.denied &&
    lastExternalTcfSnapshot.cmpId === resolvedCmpId &&
    lastExternalTcfSnapshot.gdprApplies === evaluated.gdprApplies
  ) {
    return lastExternalTcfSnapshot;
  }

  lastExternalTcfSnapshot = Object.freeze({
    verified: true,
    adsConsentGranted: evaluated.granted,
    adsConsentDenied: evaluated.denied,
    cmpId: resolvedCmpId,
    gdprApplies: evaluated.gdprApplies,
  });
  return lastExternalTcfSnapshot;
}

export function hasExternalTcfCmp(): boolean {
  return inspectExternalTcfCmp().verified;
}

export function hasExternalTcfAdsConsent(): boolean {
  const status = inspectExternalTcfCmp();
  return status.verified && status.adsConsentGranted;
}

export function getExternalTcfServerSnapshot(): ExternalTcfCmpStatus {
  return UNVERIFIED_TCF_STATUS;
}

export function subscribeExternalTcfCmp(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const handleChange = () => onStoreChange();
  window.addEventListener(EXTERNAL_TCF_CHANGE_EVENT, handleChange);
  return () => {
    window.removeEventListener(EXTERNAL_TCF_CHANGE_EVENT, handleChange);
  };
}

function notifyConsentChange(state: ConsentState): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_CHANGE_EVENT, { detail: state }));
  } catch {
    // Ignore event dispatch errors in restricted environments
  }
}

export function readConsentState(): ConsentState {
  const storage = getStorage();
  if (!storage) return DEFAULT_CONSENT;

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    if (!raw) {
      cachedRaw = raw;
      cachedSnapshot = DEFAULT_CONSENT;
      ensureGoogleConsentDefaultInitialized();
      return DEFAULT_CONSENT;
    }
    const parsedRaw: unknown = JSON.parse(raw);
    if (!isPlainObject(parsedRaw)) {
      cachedRaw = raw;
      cachedSnapshot = DEFAULT_CONSENT;
      ensureGoogleConsentDefaultInitialized();
      return DEFAULT_CONSENT;
    }
    const next = Object.freeze({
      analytics: parsedRaw.analytics === true,
      ads: parsedRaw.ads === true,
      updatedAt: typeof parsedRaw.updatedAt === 'string' ? parsedRaw.updatedAt : null,
    });
    cachedRaw = raw;
    cachedSnapshot = next;
    syncGoogleConsentMode(next);
    return next;
  } catch {
    return DEFAULT_CONSENT;
  }
}

export function getServerConsentSnapshot(): ConsentState {
  return DEFAULT_CONSENT;
}

export function subscribeConsent(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const handleChange = () => onStoreChange();
  window.addEventListener(CONSENT_CHANGE_EVENT, handleChange);
  window.addEventListener('storage', handleChange);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, handleChange);
    window.removeEventListener('storage', handleChange);
  };
}

export function writeConsentState(next: Pick<ConsentState, 'analytics' | 'ads'>): ConsentState {
  const state: ConsentState = Object.freeze({
    analytics: next.analytics === true,
    ads: next.ads === true,
    updatedAt: new Date().toISOString(),
  });
  const serialized = JSON.stringify(state);
  cachedRaw = serialized;
  cachedSnapshot = state;

  const storage = getStorage();
  if (storage) {
    try {
      storage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota or private mode errors
    }
  }

  syncGoogleConsentMode(state);
  notifyConsentChange(state);
  return state;
}

export function resetConsentState(): ConsentState {
  cachedRaw = null;
  cachedSnapshot = DEFAULT_CONSENT;
  consentDefaultInitialized = false;
  registeredTcfApiRef = null;
  latestExternalTcData = null;
  lastExternalTcfSnapshot = UNVERIFIED_TCF_STATUS;
  const storage = getStorage();
  if (storage) {
    try {
      storage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  }

  syncGoogleConsentMode(DEFAULT_CONSENT);
  notifyConsentChange(DEFAULT_CONSENT);
  return DEFAULT_CONSENT;
}

export function openConsentPreferences(): void {
  if (typeof window === 'undefined') return;
  try {
    const win = getConsentWindow();
    const tcfStatus = inspectExternalTcfCmp();
    if (
      win &&
      typeof win.__tcfapi === 'function' &&
      tcfStatus.verified &&
      (tcfStatus.gdprApplies === true || tcfStatus.adsConsentGranted || tcfStatus.adsConsentDenied)
    ) {
      try {
        win.__tcfapi('displayConsentUi', 2, () => {});
        return;
      } catch {
        // Fall through to custom local consent preferences event
      }
    }
    window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
  } catch {
    // Ignore event dispatch errors
  }
}

export function hasAnalyticsConsent(): boolean {
  return readConsentState().analytics;
}

export function hasAdsConsent(): boolean {
  return readConsentState().ads;
}
