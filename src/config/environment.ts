export interface AdSenseSlotEnv {
  readonly homeMid: string | null;
  readonly toolBelowWorkspace: string | null;
}

export type CmpProviderMode = 'google' | 'external' | 'none';

export interface Environment {
  readonly siteUrl: string;
  readonly isProduction: boolean;
  readonly isDevelopment: boolean;
  readonly gaMeasurementId: string | null;
  readonly adsensePublisherId: string | null;
  readonly adsenseSlots: AdSenseSlotEnv;
  readonly adsenseCmpManaged: boolean;
  readonly cmpProvider: CmpProviderMode;
  readonly cmpScriptUrl: string | null;
  readonly googleCertifiedCmpIds: readonly number[];
  readonly clarityProjectId: string | null;
}

const PROD_FALLBACK_SITE_URL = 'https://ahadex.online';
const DEV_FALLBACK_SITE_URL = 'http://localhost:3000';
const DEFAULT_CLARITY_PROJECT_ID = 'zkc26mkuvb';
const ADSENSE_ID_PATTERN = /^ca-pub-\d{16}$/;
const ADSENSE_SLOT_PATTERN = /^\d{6,16}$/;
const GA_ID_PATTERN = /^G-[A-Z0-9]{6,}$/;
const CLARITY_ID_PATTERN = /^[a-z0-9]{6,24}$/i;

function isValidHttpsUrl(value: string): boolean {
  if (!value.startsWith('https://')) return false;
  if (value.endsWith('/')) return false;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.pathname !== '/' && parsed.pathname !== '') return false;
    if (parsed.search !== '' || parsed.hash !== '') return false;
    return true;
  } catch {
    return false;
  }
}

function isValidHttpsScriptUrl(value: string): boolean {
  if (!value.startsWith('https://')) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}

function readOptionalId(raw: string | undefined): string | null {
  if (raw === undefined) return null;
  const trimmed = raw.trim();
  return trimmed === '' ? null : trimmed;
}

function resolveClarityId(raw: string | undefined): string | null {
  if (raw === undefined) return DEFAULT_CLARITY_PROJECT_ID;
  const trimmed = raw.trim();
  if (trimmed === '') return DEFAULT_CLARITY_PROJECT_ID;
  if (/^(?:off|none|false|disabled)$/i.test(trimmed)) return null;
  return trimmed;
}

// Vite exposes PROD/DEV as booleans, other runtimes may pass strings.
function isFlagSet(value: unknown): boolean {
  return value === true || value === 'true';
}

function parseCertifiedCmpIds(raw: string | undefined): readonly number[] {
  if (!raw || raw.trim() === '') return Object.freeze([]);
  const parsed: number[] = [];
  for (const token of raw.split(',')) {
    const trimmed = token.trim();
    if (!trimmed) continue;
    if (/^\d+$/.test(trimmed)) {
      const id = Number(trimmed);
      if (Number.isSafeInteger(id) && id > 0) {
        parsed.push(id);
      }
    }
  }
  return Object.freeze(Array.from(new Set(parsed)));
}

function resolveCmpProvider(
  rawProvider: string | undefined,
  adsensePublisherId: string | null,
  cmpScriptUrl: string | null,
  adsenseCmpManaged: boolean,
): CmpProviderMode {
  const normalized = rawProvider?.trim().toLowerCase();
  if (normalized === 'google' || normalized === 'external' || normalized === 'none') {
    return normalized;
  }
  if (cmpScriptUrl || adsenseCmpManaged) {
    return 'external';
  }
  if (adsensePublisherId) {
    return 'google';
  }
  return 'none';
}

function buildEnvironment(): Environment {
  const glob = globalThis as unknown as { process?: { env?: Record<string, string | undefined> } };
  const nodeEnv = glob.process?.env || {};

  const viteProd = typeof import.meta !== 'undefined' && isFlagSet(import.meta.env?.PROD);
  const viteDev = typeof import.meta !== 'undefined' && isFlagSet(import.meta.env?.DEV);

  const isProduction = viteProd || nodeEnv.NODE_ENV === 'production';
  const isDevelopment =
    !isProduction &&
    (viteDev || nodeEnv.NODE_ENV === 'development' || nodeEnv.NODE_ENV === undefined);

  const viteSiteUrl =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL : undefined;
  const rawSiteUrl = String(viteSiteUrl ?? nodeEnv.VITE_SITE_URL ?? '')
    .trim()
    .replace(/^(https?:\/\/)www\.(ahadex\.online)/i, '$1$2');
  const siteUrl =
    rawSiteUrl === ''
      ? isProduction
        ? PROD_FALLBACK_SITE_URL
        : DEV_FALLBACK_SITE_URL
      : rawSiteUrl;

  const viteGaId =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_GA_MEASUREMENT_ID : undefined;
  const viteAdsenseId =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_ADSENSE_PUBLISHER_ID : undefined;
  const viteSlotHomeMid =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_ADSENSE_SLOT_HOME_MID : undefined;
  const viteSlotToolBelow =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_ADSENSE_SLOT_TOOL_BELOW : undefined;
  const viteCmpManaged =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_ADSENSE_CMP_MANAGED : undefined;
  const viteCmpProvider =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_CMP_PROVIDER : undefined;
  const viteCmpScriptUrl =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_CMP_SCRIPT_URL : undefined;
  const viteCertifiedCmpIds =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_GOOGLE_CERTIFIED_CMP_IDS : undefined;
  const viteClarityId =
    typeof import.meta !== 'undefined' ? import.meta.env?.VITE_CLARITY_PROJECT_ID : undefined;

  const gaMeasurementId = readOptionalId(viteGaId ?? nodeEnv.VITE_GA_MEASUREMENT_ID);
  const adsensePublisherId = readOptionalId(viteAdsenseId ?? nodeEnv.VITE_ADSENSE_PUBLISHER_ID);
  const adsenseSlots = Object.freeze({
    homeMid: readOptionalId(viteSlotHomeMid ?? nodeEnv.VITE_ADSENSE_SLOT_HOME_MID),
    toolBelowWorkspace: readOptionalId(viteSlotToolBelow ?? nodeEnv.VITE_ADSENSE_SLOT_TOOL_BELOW),
  });
  const adsenseCmpManaged = isFlagSet(viteCmpManaged ?? nodeEnv.VITE_ADSENSE_CMP_MANAGED);
  const cmpScriptUrl = readOptionalId(viteCmpScriptUrl ?? nodeEnv.VITE_CMP_SCRIPT_URL);
  const cmpProvider = resolveCmpProvider(
    viteCmpProvider ?? nodeEnv.VITE_CMP_PROVIDER,
    adsensePublisherId,
    cmpScriptUrl,
    adsenseCmpManaged,
  );
  const googleCertifiedCmpIds = parseCertifiedCmpIds(
    viteCertifiedCmpIds ?? nodeEnv.VITE_GOOGLE_CERTIFIED_CMP_IDS,
  );
  const clarityProjectId = resolveClarityId(viteClarityId ?? nodeEnv.VITE_CLARITY_PROJECT_ID);

  return Object.freeze({
    siteUrl,
    isProduction,
    isDevelopment,
    gaMeasurementId,
    adsensePublisherId,
    adsenseSlots,
    adsenseCmpManaged,
    cmpProvider,
    cmpScriptUrl,
    googleCertifiedCmpIds,
    clarityProjectId,
  });
}

let cached: Environment | null = null;

export function resetEnvironmentCacheForTesting(): void {
  cached = null;
}

export function getEnvironment(): Environment {
  if (cached === null) {
    cached = buildEnvironment();
  }
  return cached;
}

export function assertValidEnvironment(): void {
  const env = getEnvironment();

  if (env.isProduction) {
    if (env.siteUrl === '') {
      throw new Error('VITE_SITE_URL is required in production builds.');
    }
    if (!isValidHttpsUrl(env.siteUrl)) {
      throw new Error(
        `VITE_SITE_URL must be an https URL without trailing slash. Received: "${env.siteUrl}".`,
      );
    }
  }
  if (env.gaMeasurementId !== null && !GA_ID_PATTERN.test(env.gaMeasurementId)) {
    throw new Error(`VITE_GA_MEASUREMENT_ID is malformed: "${env.gaMeasurementId}".`);
  }
  if (env.adsensePublisherId !== null && !ADSENSE_ID_PATTERN.test(env.adsensePublisherId)) {
    throw new Error(`VITE_ADSENSE_PUBLISHER_ID is malformed: "${env.adsensePublisherId}".`);
  }
  if (env.adsenseSlots.homeMid !== null && !ADSENSE_SLOT_PATTERN.test(env.adsenseSlots.homeMid)) {
    throw new Error(`VITE_ADSENSE_SLOT_HOME_MID is malformed: "${env.adsenseSlots.homeMid}".`);
  }
  if (
    env.adsenseSlots.toolBelowWorkspace !== null &&
    !ADSENSE_SLOT_PATTERN.test(env.adsenseSlots.toolBelowWorkspace)
  ) {
    throw new Error(
      `VITE_ADSENSE_SLOT_TOOL_BELOW is malformed: "${env.adsenseSlots.toolBelowWorkspace}".`,
    );
  }
  if (env.cmpScriptUrl !== null && !isValidHttpsScriptUrl(env.cmpScriptUrl)) {
    throw new Error(
      `VITE_CMP_SCRIPT_URL must be a valid https:// URL. Received: "${env.cmpScriptUrl}".`,
    );
  }
  if (env.clarityProjectId !== null && !CLARITY_ID_PATTERN.test(env.clarityProjectId)) {
    throw new Error(`VITE_CLARITY_PROJECT_ID is malformed: "${env.clarityProjectId}".`);
  }
  const glob = globalThis as unknown as { process?: { env?: Record<string, string | undefined> } };
  const rawCmpIds = (
    (typeof import.meta !== 'undefined'
      ? import.meta.env?.VITE_GOOGLE_CERTIFIED_CMP_IDS
      : undefined) ??
    glob.process?.env?.VITE_GOOGLE_CERTIFIED_CMP_IDS ??
    ''
  ).trim();
  if (rawCmpIds !== '') {
    for (const token of rawCmpIds.split(',')) {
      const trimmed = token.trim();
      if (!trimmed) continue;
      const numeric = Number(trimmed);
      if (!/^\d+$/.test(trimmed) || !Number.isSafeInteger(numeric) || numeric <= 0) {
        throw new Error(`VITE_GOOGLE_CERTIFIED_CMP_IDS contains invalid CMP ID: "${trimmed}".`);
      }
    }
  }
}
