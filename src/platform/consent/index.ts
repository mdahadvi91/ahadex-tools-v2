/**
 * Client-side consent storage, Google Consent Mode v2 signal emission,
 * and external IAB TCF CMP detection (`window.__tcfapi`).
 */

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

const DEFAULT_CONSENT: ConsentState = Object.freeze({
  analytics: false,
  ads: false,
  updatedAt: null,
});

let cachedRaw: string | null | undefined;
let cachedSnapshot: ConsentState = DEFAULT_CONSENT;
let consentDefaultInitialized = false;

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __tcfapi?: (...args: unknown[]) => void;
};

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

export function hasExternalTcfCmp(): boolean {
  const win = getConsentWindow();
  return Boolean(win && typeof win.__tcfapi === 'function');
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
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    const next = Object.freeze({
      analytics: Boolean(parsed.analytics),
      ads: Boolean(parsed.ads),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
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
    analytics: Boolean(next.analytics),
    ads: Boolean(next.ads),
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
    if (win && typeof win.__tcfapi === 'function') {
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
