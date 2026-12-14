/**
 * Client-side consent storage, Google Consent Mode v2 signal emission,
 * and strict IAB TCF v2.2/v2.3 verification against Google's certified CMP list.
 *
 * Compliance invariants:
 *   1. Personal/site localStorage consent NEVER substitutes for a Google-certified TCF CMP
 *      when GDPR/UK/Switzerland rules apply or when CMP status is missing/loading/invalid.
 *   2. Personalized AdSense requests require a loaded, certified CMP (`cmpLoaded === true`,
 *      `cmpStatus === 'loaded'`), `addEventListener` delivery (`tcloaded` or `useractioncomplete`),
 *      a valid non-empty `tcString`, Purpose 1 consent, and Google Advertising Products (755) consent.
 *   3. If a valid CMP signal is unavailable, advertising fails closed.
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

export type TcfCmpLifecycleState = 'missing' | 'loading' | 'invalid' | 'ready';

const STORAGE_KEY = 'ahadex_consent_v1';
export const CONSENT_CHANGE_EVENT = 'ahadex:consent-change';
export const OPEN_CONSENT_EVENT = 'ahadex:open-consent';
export const EXTERNAL_TCF_CHANGE_EVENT = 'ahadex:external-tcf-change';
export const GOOGLE_ADVERTISING_PRODUCTS_VENDOR_ID = '755';
export const GOOGLE_PRIVACY_MESSAGING_CMP_ID = 300;

/**
 * Verified IAB TCF CMP IDs published on Google's certified CMP list
 * (https://support.google.com/adsense/answer/13554116):
 *   5   = Usercentrics
 *   7   = Didomi
 *   10  = InMobi / Quantcast Choice
 *   28  = OneTrust
 *   134 = Cookiebot (Usercentrics)
 *   300 = Google LLC (Privacy & Messaging / Funding Choices)
 * Additional certified CMP IDs can be configured via `VITE_GOOGLE_CERTIFIED_CMP_IDS`.
 */
const BUILTIN_GOOGLE_CERTIFIED_CMP_IDS: ReadonlySet<number> = new Set([5, 7, 10, 28, 134, 300]);

const DEFAULT_CONSENT: ConsentState = Object.freeze({
  analytics: false,
  ads: false,
  updatedAt: null,
});

export interface ExternalTcfCmpStatus {
  readonly verified: boolean;
  readonly state: TcfCmpLifecycleState;
  readonly adsConsentGranted: boolean;
  readonly adsConsentDenied: boolean;
  readonly cmpId: number | null;
  readonly gdprApplies: boolean | null;
  readonly hasTcString: boolean;
  readonly tcString: string | null;
}

const MISSING_TCF_STATUS: ExternalTcfCmpStatus = Object.freeze({
  verified: false,
  state: 'missing',
  adsConsentGranted: false,
  adsConsentDenied: false,
  cmpId: null,
  gdprApplies: null,
  hasTcString: false,
  tcString: null,
});

const LOADING_TCF_STATUS: ExternalTcfCmpStatus = Object.freeze({
  verified: false,
  state: 'loading',
  adsConsentGranted: false,
  adsConsentDenied: false,
  cmpId: null,
  gdprApplies: null,
  hasTcString: false,
  tcString: null,
});

const INVALID_TCF_STATUS: ExternalTcfCmpStatus = Object.freeze({
  verified: false,
  state: 'invalid',
  adsConsentGranted: false,
  adsConsentDenied: false,
  cmpId: null,
  gdprApplies: null,
  hasTcString: false,
  tcString: null,
});

const VALID_TC_STRING_PATTERN = /^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_.-]+)*$/;
const VALID_ACTIVE_EVENT_STATUSES = new Set(['tcloaded', 'useractioncomplete', 'cmpuishown']);

let cachedRaw: string | null | undefined;
let cachedSnapshot: ConsentState = DEFAULT_CONSENT;
let consentDefaultInitialized = false;
let registeredTcfApiRef: ((...args: unknown[]) => void) | null = null;
let listenerAttachedWhileLoaded = false;
let latestExternalTcData: TcfTcDataPayload | null = null;
let latestExternalTcError = false;
let lastExternalTcfSnapshot: ExternalTcfCmpStatus = MISSING_TCF_STATUS;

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
  tcfPolicyVersion?: unknown;
  tcString?: unknown;
  purpose?: {
    consents?: Record<string, unknown>;
  };
  vendor?: {
    consents?: Record<string, unknown>;
  };
}

export interface GoogleFcApi {
  callbackQueue?: Array<Record<string, () => void> | (() => void)>;
  showRevocationMessage?: () => void;
}

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __tcfapi?: (...args: unknown[]) => void;
  __ahadexConsentDefaultInitialized?: boolean;
  googlefc?: GoogleFcApi;
};

export function isGoogleCertifiedCmpId(cmpId: number): boolean {
  if (!Number.isSafeInteger(cmpId) || cmpId <= 0) return false;
  if (BUILTIN_GOOGLE_CERTIFIED_CMP_IDS.has(cmpId)) return true;
  return getEnvironment().googleCertifiedCmpIds.includes(cmpId);
}

export function isValidTcfString(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (trimmed.length < 10) return false;
  return VALID_TC_STRING_PATTERN.test(trimmed);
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
  if (!win) return;
  if (win.__ahadexConsentDefaultInitialized) {
    consentDefaultInitialized = true;
    return;
  }
  if (consentDefaultInitialized) return;
  consentDefaultInitialized = true;
  win.__ahadexConsentDefaultInitialized = true;
  const gtag = ensureGtagQueue(win);
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500,
  });
}

function resolveEffectiveAdsConsentForMode(
  localState: Pick<ConsentState, 'ads'>,
  tcfStatus: ExternalTcfCmpStatus,
): boolean {
  if (!tcfStatus.verified) {
    return false;
  }
  if (tcfStatus.gdprApplies === false) {
    return tcfStatus.adsConsentGranted || (!tcfStatus.adsConsentDenied && localState.ads);
  }
  return tcfStatus.adsConsentGranted;
}

export function syncGoogleConsentMode(
  state: Pick<ConsentState, 'analytics' | 'ads'>,
  tcfOverride?: ExternalTcfCmpStatus,
): void {
  const win = getConsentWindow();
  if (!win) return;
  ensureGoogleConsentDefaultInitialized();
  const gtag = ensureGtagQueue(win);
  const tcfStatus = tcfOverride ?? inspectExternalTcfCmp();
  const effectiveAds = resolveEffectiveAdsConsentForMode(state, tcfStatus);
  gtag(
    'consent',
    'update',
    buildGoogleConsentModePayload({
      analytics: state.analytics,
      ads: effectiveAds,
    }),
  );
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function parsePositiveCmpId(raw: unknown): number | null {
  return typeof raw === 'number' && Number.isSafeInteger(raw) && raw > 0 ? raw : null;
}

export function emitExternalTcfChange(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(EXTERNAL_TCF_CHANGE_EVENT));
  } catch {
    // Ignore event dispatch errors in restricted environments
  }
}

function readStoredConsentRawWithoutSync(): ConsentState {
  const storage = getStorage();
  if (!storage) return DEFAULT_CONSENT;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    if (!raw) {
      return DEFAULT_CONSENT;
    }
    const parsedRaw: unknown = JSON.parse(raw);
    if (!isPlainObject(parsedRaw)) {
      return DEFAULT_CONSENT;
    }
    return Object.freeze({
      analytics: parsedRaw.analytics === true,
      ads: parsedRaw.ads === true,
      updatedAt: typeof parsedRaw.updatedAt === 'string' ? parsedRaw.updatedAt : null,
    });
  } catch {
    return DEFAULT_CONSENT;
  }
}

function attachExternalTcfListener(win: ConsentWindow): void {
  const tcfApi = win.__tcfapi;
  if (typeof tcfApi !== 'function') return;
  if (registeredTcfApiRef === tcfApi && listenerAttachedWhileLoaded) {
    return;
  }
  registeredTcfApiRef = tcfApi;
  listenerAttachedWhileLoaded = true;
  latestExternalTcData = null;
  latestExternalTcError = false;

  let isInitialSyncCall = true;
  try {
    tcfApi('addEventListener', 2, (tcData: unknown, success: unknown) => {
      if (registeredTcfApiRef !== tcfApi) return;
      if (success === false) {
        latestExternalTcError = true;
        latestExternalTcData = null;
      } else if (isPlainObject(tcData)) {
        latestExternalTcError = false;
        latestExternalTcData = tcData as TcfTcDataPayload;
      } else {
        latestExternalTcError = true;
        latestExternalTcData = null;
      }
      if (!isInitialSyncCall) {
        syncGoogleConsentMode(readStoredConsentRawWithoutSync());
        emitExternalTcfChange();
      }
    });
  } catch {
    latestExternalTcError = true;
  } finally {
    isInitialSyncCall = false;
  }
}

export function inspectExternalTcfCmp(): ExternalTcfCmpStatus {
  const win = getConsentWindow();
  if (!win || typeof win.__tcfapi !== 'function') {
    registeredTcfApiRef = null;
    listenerAttachedWhileLoaded = false;
    latestExternalTcData = null;
    latestExternalTcError = false;
    lastExternalTcfSnapshot = MISSING_TCF_STATUS;
    return MISSING_TCF_STATUS;
  }

  let pingPayload: TcfPingPayload | null = null;
  let pingSuccess = true;
  try {
    win.__tcfapi('ping', 2, (res: unknown, ok?: unknown) => {
      if (ok === false) {
        pingSuccess = false;
        return;
      }
      if (isPlainObject(res)) {
        pingPayload = res as TcfPingPayload;
      }
    });
  } catch {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  const resolvedPing = pingPayload as TcfPingPayload | null;
  if (!pingSuccess || !resolvedPing) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  if (resolvedPing.cmpStatus === 'stub' || resolvedPing.cmpStatus === 'loading') {
    lastExternalTcfSnapshot = LOADING_TCF_STATUS;
    return LOADING_TCF_STATUS;
  }

  if (resolvedPing.cmpStatus === 'error') {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  if (resolvedPing.cmpLoaded !== true) {
    lastExternalTcfSnapshot = LOADING_TCF_STATUS;
    return LOADING_TCF_STATUS;
  }

  if (resolvedPing.cmpStatus !== 'loaded') {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  const pingCmpId = parsePositiveCmpId(resolvedPing.cmpId);
  if (resolvedPing.cmpId !== undefined && pingCmpId === null) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }
  if (pingCmpId !== null && !isGoogleCertifiedCmpId(pingCmpId)) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  attachExternalTcfListener(win);

  if (latestExternalTcError) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  const tcData = latestExternalTcData;
  if (!tcData) {
    // Wait fail-closed until addEventListener delivers valid tcData.
    lastExternalTcfSnapshot = LOADING_TCF_STATUS;
    return LOADING_TCF_STATUS;
  }

  if (tcData.cmpStatus === 'stub' || tcData.cmpStatus === 'loading') {
    lastExternalTcfSnapshot = LOADING_TCF_STATUS;
    return LOADING_TCF_STATUS;
  }
  if (tcData.cmpStatus !== undefined && tcData.cmpStatus !== 'loaded') {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  const tcCmpId = parsePositiveCmpId(tcData.cmpId);
  if (pingCmpId !== null && tcCmpId !== null && pingCmpId !== tcCmpId) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  const resolvedCmpId = tcCmpId ?? pingCmpId;
  if (resolvedCmpId === null || !isGoogleCertifiedCmpId(resolvedCmpId)) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  if (
    tcData.tcfPolicyVersion !== undefined &&
    (typeof tcData.tcfPolicyVersion !== 'number' ||
      !Number.isFinite(tcData.tcfPolicyVersion) ||
      tcData.tcfPolicyVersion < 2)
  ) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  const pingGdprApplies =
    typeof resolvedPing.gdprApplies === 'boolean' ? resolvedPing.gdprApplies : null;
  const gdprApplies =
    typeof tcData.gdprApplies === 'boolean' ? tcData.gdprApplies : pingGdprApplies;
  if (gdprApplies === null) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  if (
    typeof tcData.eventStatus !== 'string' ||
    !VALID_ACTIVE_EVENT_STATUSES.has(tcData.eventStatus)
  ) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }

  const rawTcString = typeof tcData.tcString === 'string' ? tcData.tcString.trim() : '';
  if (rawTcString !== '' && !isValidTcfString(rawTcString)) {
    lastExternalTcfSnapshot = INVALID_TCF_STATUS;
    return INVALID_TCF_STATUS;
  }
  const hasTcString = isValidTcfString(rawTcString);
  const tcString = hasTcString ? rawTcString : null;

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

  const hasPurposeOne = Boolean(purposeConsents && purposeConsents['1'] === true);
  const hasGoogleVendorConsent = Boolean(
    vendorConsents && vendorConsents[GOOGLE_ADVERTISING_PRODUCTS_VENDOR_ID] === true,
  );

  let granted: boolean;
  let denied = hasExplicitDenial;

  if (tcData.eventStatus === 'cmpuishown') {
    granted = false;
  } else if (gdprApplies) {
    // EEA/UK/Switzerland strict gate: TCF API + non-empty tcString + Purpose 1 + Google Vendor 755
    if (hasTcString && hasPurposeOne && hasGoogleVendorConsent && !hasExplicitDenial) {
      granted = true;
      denied = false;
    } else {
      granted = false;
      denied = true;
    }
  } else {
    // Non-EEA confirmed by verified CMP (`gdprApplies === false`)
    granted = Boolean(hasTcString && hasPurposeOne && hasGoogleVendorConsent && !hasExplicitDenial);
  }

  if (
    lastExternalTcfSnapshot.verified === true &&
    lastExternalTcfSnapshot.state === 'ready' &&
    lastExternalTcfSnapshot.adsConsentGranted === granted &&
    lastExternalTcfSnapshot.adsConsentDenied === denied &&
    lastExternalTcfSnapshot.cmpId === resolvedCmpId &&
    lastExternalTcfSnapshot.gdprApplies === gdprApplies &&
    lastExternalTcfSnapshot.hasTcString === hasTcString &&
    lastExternalTcfSnapshot.tcString === tcString
  ) {
    return lastExternalTcfSnapshot;
  }

  lastExternalTcfSnapshot = Object.freeze({
    verified: true,
    state: 'ready',
    adsConsentGranted: granted,
    adsConsentDenied: denied,
    cmpId: resolvedCmpId,
    gdprApplies,
    hasTcString,
    tcString,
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
  return MISSING_TCF_STATUS;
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
  cachedRaw = undefined;
  cachedSnapshot = DEFAULT_CONSENT;
  consentDefaultInitialized = false;
  registeredTcfApiRef = null;
  listenerAttachedWhileLoaded = false;
  latestExternalTcData = null;
  latestExternalTcError = false;
  lastExternalTcfSnapshot = MISSING_TCF_STATUS;

  const win = getConsentWindow();
  if (win) {
    delete win.__ahadexConsentDefaultInitialized;
  }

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
      tcfStatus.gdprApplies === true
    ) {
      const triggerFallback = () => {
        if (
          tcfStatus.cmpId === GOOGLE_PRIVACY_MESSAGING_CMP_ID &&
          typeof win.googlefc?.showRevocationMessage === 'function'
        ) {
          win.googlefc.showRevocationMessage();
          return;
        }
        window.dispatchEvent(new CustomEvent(OPEN_CONSENT_EVENT));
      };

      try {
        let syncCompleted = false;
        let syncResult: boolean | null = null;
        win.__tcfapi('displayConsentUi', 2, (ok?: unknown) => {
          const accepted = ok !== false;
          syncResult = accepted;
          if (!accepted && syncCompleted) {
            triggerFallback();
          }
        });
        syncCompleted = true;

        if (syncResult === true) {
          return;
        }
        if (syncResult === false) {
          triggerFallback();
          return;
        }
        return;
      } catch {
        triggerFallback();
        return;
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
