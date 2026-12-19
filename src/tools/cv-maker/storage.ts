/**
 * Client-side LocalStorage draft persistence and portrait byte recovery
 * for AHADEX CV Builder. Stores all edits strictly inside the user's browser.
 */

import type { AppLocale } from '../../i18n/config';
import type { CvEditorSectionId, CvFormData, CvPageSize, CvWorkspaceView } from './types';

export const CV_DRAFT_STORAGE_KEY = 'ahadex.cv-maker.draft.v2';
export const CV_RECENT_DRAFTS_STORAGE_KEY = 'ahadex.cv-maker.recent.v3';
export const MAX_RECENT_CV_DRAFTS = 3;

export interface SavedCvDraft {
  readonly version: 2;
  readonly updatedAt: string;
  readonly view: CvWorkspaceView;
  readonly templateConfirmed: boolean;
  readonly activeSection: CvEditorSectionId;
  readonly pageSize: CvPageSize;
  readonly hasCustomTemplateChoice: boolean;
  readonly customFilename: string;
  readonly formData: CvFormData;
}

export interface RecentCvDraft {
  readonly id: string;
  readonly updatedAt: string;
  readonly view: CvWorkspaceView;
  readonly templateConfirmed: boolean;
  readonly activeSection: CvEditorSectionId;
  readonly pageSize: CvPageSize;
  readonly hasCustomTemplateChoice: boolean;
  readonly customFilename: string;
  readonly formData: CvFormData;
}

export interface RecentCvDraftInput {
  readonly id: string;
  readonly view: CvWorkspaceView;
  readonly templateConfirmed: boolean;
  readonly activeSection: CvEditorSectionId;
  readonly pageSize: CvPageSize;
  readonly hasCustomTemplateChoice: boolean;
  readonly customFilename: string;
  readonly formData: CvFormData;
}

interface RecentCvStorePayload {
  readonly version: 3;
  readonly drafts: readonly RecentCvDraft[];
}

const VALID_VIEWS = new Set<CvWorkspaceView>(['gallery', 'template-preview', 'editor', 'export']);
const VALID_PAGE_SIZES = new Set<CvPageSize>(['A4', 'Letter', 'Legal']);
const VALID_CV_LANGUAGES = new Set<AppLocale>(['en', 'bn', 'ar']);
const VALID_SECTIONS = new Set<CvEditorSectionId>([
  'setup',
  'photo',
  'personal',
  'summary',
  'experience',
  'education',
  'skills',
  'hobbies',
]);
const LEGACY_V2_MIGRATED_ID = 'legacy-v2-draft';

function clampNumber(value: unknown, min: number, max: number): number | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
  return Math.min(max, Math.max(min, Math.round(value * 100) / 100));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asStringArray(value: unknown, maxItems = 40): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.slice(0, 280))
    .slice(0, maxItems);
}

export function createCvDraftId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `cv-${crypto.randomUUID()}`;
  }
  return `cv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function sanitizeSavedFormData(raw: unknown): CvFormData | null {
  if (!isRecord(raw) || !isRecord(raw.personal)) {
    return null;
  }

  const personal = raw.personal;
  const rawPhoto = personal.photoDataUrl;
  const safePhoto =
    typeof rawPhoto === 'string' &&
    (rawPhoto.startsWith('data:image/jpeg;base64,') ||
      rawPhoto.startsWith('data:image/png;base64,') ||
      rawPhoto.startsWith('demo:'))
      ? rawPhoto
      : null;

  const rawLang = raw.cvLanguage as AppLocale | undefined;
  const safeLang: AppLocale | undefined =
    typeof rawLang === 'string' && VALID_CV_LANGUAGES.has(rawLang) ? rawLang : undefined;

  const experiences = Array.isArray(raw.experiences)
    ? raw.experiences.slice(0, 15).map((exp, idx) => {
        const rec = isRecord(exp) ? exp : {};
        return {
          id: asString(rec.id, `exp-restored-${idx + 1}`),
          role: asString(rec.role),
          company: asString(rec.company),
          location: asString(rec.location),
          startDate: asString(rec.startDate),
          endDate: asString(rec.endDate),
          highlights: asStringArray(rec.highlights, 12),
        };
      })
    : [];

  const educations = Array.isArray(raw.educations)
    ? raw.educations.slice(0, 15).map((edu, idx) => {
        const rec = isRecord(edu) ? edu : {};
        return {
          id: asString(rec.id, `edu-restored-${idx + 1}`),
          degree: asString(rec.degree),
          school: asString(rec.school),
          location: asString(rec.location),
          graduationYear: asString(rec.graduationYear),
          details: asString(rec.details),
        };
      })
    : [];

  const photoOffsetX = clampNumber(personal.photoOffsetX, -50, 50);
  const photoOffsetY = clampNumber(personal.photoOffsetY, -50, 50);
  const photoZoom = clampNumber(personal.photoZoom, 1, 2);
  const photoPageX = clampNumber(personal.photoPageX, 2, 86);
  const photoPageY = clampNumber(personal.photoPageY, 2, 82);
  const photoPlacement =
    personal.photoPlacement === 'custom' || personal.photoPlacement === 'slot'
      ? personal.photoPlacement
      : undefined;

  return {
    templateId: asString(raw.templateId, 'obsidian-rail'),
    professionId: asString(raw.professionId, 'electrician'),
    ...(safeLang ? { cvLanguage: safeLang } : {}),
    personal: {
      fullName: asString(personal.fullName),
      headline: asString(personal.headline),
      email: asString(personal.email),
      phone: asString(personal.phone),
      location: asString(personal.location),
      website: asString(personal.website),
      photoDataUrl: safePhoto,
      ...(photoOffsetX !== undefined ? { photoOffsetX } : {}),
      ...(photoOffsetY !== undefined ? { photoOffsetY } : {}),
      ...(photoZoom !== undefined ? { photoZoom } : {}),
      ...(photoPlacement ? { photoPlacement } : {}),
      ...(photoPageX !== undefined ? { photoPageX } : {}),
      ...(photoPageY !== undefined ? { photoPageY } : {}),
    },
    summary: asString(raw.summary),
    experiences,
    educations,
    skills: asStringArray(raw.skills, 40),
    hobbies: asStringArray(raw.hobbies, 20),
    languages: asStringArray(raw.languages, 15),
    certifications: asStringArray(raw.certifications, 20),
  };
}

export function serializeCvDraft(draft: Omit<SavedCvDraft, 'version' | 'updatedAt'>): string {
  const payload: SavedCvDraft = {
    version: 2,
    updatedAt: new Date().toISOString(),
    view: draft.view,
    templateConfirmed: draft.templateConfirmed,
    activeSection: draft.activeSection,
    pageSize: draft.pageSize,
    hasCustomTemplateChoice: draft.hasCustomTemplateChoice,
    customFilename: draft.customFilename.slice(0, 120),
    formData: draft.formData,
  };
  return JSON.stringify(payload);
}

export function parseCvDraft(rawJson: string): SavedCvDraft | null {
  if (!rawJson || rawJson.length > 2_500_000) return null;
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!isRecord(parsed) || parsed.version !== 2) {
      return null;
    }
    const formData = sanitizeSavedFormData(parsed.formData);
    if (!formData) return null;

    const rawView = parsed.view as CvWorkspaceView;
    const rawSection = parsed.activeSection as CvEditorSectionId;
    const rawPageSize = parsed.pageSize as CvPageSize;

    return {
      version: 2,
      updatedAt: asString(parsed.updatedAt, new Date().toISOString()),
      view: VALID_VIEWS.has(rawView) ? rawView : 'gallery',
      templateConfirmed: Boolean(parsed.templateConfirmed),
      activeSection: VALID_SECTIONS.has(rawSection) ? rawSection : 'personal',
      pageSize: VALID_PAGE_SIZES.has(rawPageSize) ? rawPageSize : 'A4',
      hasCustomTemplateChoice: Boolean(parsed.hasCustomTemplateChoice),
      customFilename: asString(parsed.customFilename),
      formData,
    };
  } catch {
    return null;
  }
}

export function loadCvDraft(storage?: Pick<Storage, 'getItem'>): SavedCvDraft | null {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return null;
    const raw = store.getItem(CV_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    return parseCvDraft(raw);
  } catch {
    return null;
  }
}

export function saveCvDraft(
  draft: Omit<SavedCvDraft, 'version' | 'updatedAt'>,
  storage?: Pick<Storage, 'setItem'>,
): boolean {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return false;
    store.setItem(CV_DRAFT_STORAGE_KEY, serializeCvDraft(draft));
    return true;
  } catch {
    return false;
  }
}

export function clearCvDraft(storage?: Pick<Storage, 'removeItem'>): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    store?.removeItem(CV_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage quota / private mode restrictions safely.
  }
}

function sanitizeRecentDraftEntry(raw: unknown): RecentCvDraft | null {
  if (!isRecord(raw)) return null;
  const id = asString(raw.id).trim();
  if (!id || id.length > 80) return null;

  const formData = sanitizeSavedFormData(raw.formData);
  if (!formData) return null;

  const rawView = raw.view as CvWorkspaceView;
  const rawSection = raw.activeSection as CvEditorSectionId;
  const rawPageSize = raw.pageSize as CvPageSize;
  const parsedTime = Date.parse(asString(raw.updatedAt));
  const safeUpdatedAt = Number.isFinite(parsedTime)
    ? new Date(parsedTime).toISOString()
    : new Date().toISOString();

  return {
    id,
    updatedAt: safeUpdatedAt,
    view: VALID_VIEWS.has(rawView) ? rawView : 'editor',
    templateConfirmed: Boolean(raw.templateConfirmed),
    activeSection: VALID_SECTIONS.has(rawSection) ? rawSection : 'personal',
    pageSize: VALID_PAGE_SIZES.has(rawPageSize) ? rawPageSize : 'A4',
    hasCustomTemplateChoice: Boolean(raw.hasCustomTemplateChoice),
    customFilename: asString(raw.customFilename).slice(0, 120),
    formData,
  };
}

function sortAndCapRecentDrafts(drafts: readonly RecentCvDraft[]): RecentCvDraft[] {
  const deduped = new Map<string, RecentCvDraft>();
  for (const draft of drafts) {
    const existing = deduped.get(draft.id);
    if (!existing || Date.parse(draft.updatedAt) >= Date.parse(existing.updatedAt)) {
      deduped.set(draft.id, draft);
    }
  }
  return Array.from(deduped.values())
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    .slice(0, MAX_RECENT_CV_DRAFTS);
}

export function parseRecentCvDrafts(rawJson: string): RecentCvDraft[] {
  if (!rawJson || rawJson.length > 4_800_000) return [];
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!isRecord(parsed) || parsed.version !== 3 || !Array.isArray(parsed.drafts)) {
      return [];
    }
    const entries: RecentCvDraft[] = [];
    for (const item of parsed.drafts) {
      const sanitized = sanitizeRecentDraftEntry(item);
      if (sanitized) {
        entries.push(sanitized);
      }
    }
    return sortAndCapRecentDrafts(entries);
  } catch {
    return [];
  }
}

function writeRecentDraftsWithQuotaFallback(
  drafts: readonly RecentCvDraft[],
  store: Pick<Storage, 'setItem' | 'removeItem'>,
): boolean {
  const capped = sortAndCapRecentDrafts(drafts);
  if (capped.length === 0) {
    try {
      store.removeItem(CV_RECENT_DRAFTS_STORAGE_KEY);
      return true;
    } catch {
      return false;
    }
  }

  for (let count = capped.length; count >= 1; count--) {
    const payload: RecentCvStorePayload = {
      version: 3,
      drafts: capped.slice(0, count),
    };
    try {
      store.setItem(CV_RECENT_DRAFTS_STORAGE_KEY, JSON.stringify(payload));
      return true;
    } catch {
      // If storage quota is tight (e.g. large portrait photos across multiple drafts),
      // drop older entries and retry saving the newest active draft.
    }
  }
  return false;
}

export function loadRecentCvDrafts(
  storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>,
): RecentCvDraft[] {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return [];

    const rawV3 = store.getItem(CV_RECENT_DRAFTS_STORAGE_KEY);
    const v3Drafts = rawV3 ? parseRecentCvDrafts(rawV3) : [];

    // Seamless one-time migration for any meaningful legacy v2 draft so no previous work is lost.
    const legacy = loadCvDraft(store);
    if (
      legacy &&
      (legacy.templateConfirmed || legacy.view === 'editor' || legacy.view === 'export')
    ) {
      const alreadyMigrated = v3Drafts.some((d) => d.id === LEGACY_V2_MIGRATED_ID);
      if (!alreadyMigrated) {
        const migrated: RecentCvDraft = {
          id: LEGACY_V2_MIGRATED_ID,
          updatedAt: legacy.updatedAt,
          view: legacy.view === 'gallery' ? 'editor' : legacy.view,
          templateConfirmed: true,
          activeSection: legacy.activeSection,
          pageSize: legacy.pageSize,
          hasCustomTemplateChoice: true,
          customFilename: legacy.customFilename,
          formData: legacy.formData,
        };
        const merged = sortAndCapRecentDrafts([migrated, ...v3Drafts]);
        writeRecentDraftsWithQuotaFallback(merged, store);
        store.removeItem(CV_DRAFT_STORAGE_KEY);
        return merged;
      }
    }

    return v3Drafts;
  } catch {
    return [];
  }
}

export function upsertRecentCvDraft(
  draft: RecentCvDraftInput,
  storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>,
): { ok: boolean; drafts: RecentCvDraft[] } {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return { ok: false, drafts: [] };

    const existing = loadRecentCvDrafts(store);
    const nextEntry: RecentCvDraft = {
      id: draft.id,
      updatedAt: new Date().toISOString(),
      view: draft.view === 'gallery' ? 'editor' : draft.view,
      templateConfirmed: draft.templateConfirmed,
      activeSection: draft.activeSection,
      pageSize: draft.pageSize,
      hasCustomTemplateChoice: draft.hasCustomTemplateChoice,
      customFilename: draft.customFilename.slice(0, 120),
      formData: draft.formData,
    };

    const merged = sortAndCapRecentDrafts([
      nextEntry,
      ...existing.filter((item) => item.id !== draft.id),
    ]);
    const ok = writeRecentDraftsWithQuotaFallback(merged, store);
    return { ok, drafts: ok ? loadRecentCvDrafts(store) : existing };
  } catch {
    return { ok: false, drafts: [] };
  }
}

export function removeRecentCvDraft(
  id: string,
  storage?: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>,
): RecentCvDraft[] {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return [];
    const remaining = loadRecentCvDrafts(store).filter((draft) => draft.id !== id);
    writeRecentDraftsWithQuotaFallback(remaining, store);
    if (id === LEGACY_V2_MIGRATED_ID) {
      store.removeItem(CV_DRAFT_STORAGE_KEY);
    }
    return remaining;
  } catch {
    return [];
  }
}

export function clearAllRecentCvDrafts(storage?: Pick<Storage, 'removeItem'>): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    store?.removeItem(CV_RECENT_DRAFTS_STORAGE_KEY);
    store?.removeItem(CV_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage quota / private mode restrictions safely.
  }
}

/**
 * Reconstructs binary JPEG/PNG bytes from a locally persisted data URL
 * so PDF export preserves user-uploaded photos seamlessly after a page reload.
 */
export function dataUrlToImageBytes(
  dataUrl: string | null | undefined,
): { bytes: Uint8Array; mime: 'image/jpeg' | 'image/png' } | null {
  if (!dataUrl || !dataUrl.startsWith('data:image/')) {
    return null;
  }
  const match = dataUrl.match(/^data:(image\/(?:jpeg|png));base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return null;
  const mime = match[1] as 'image/jpeg' | 'image/png';
  const base64 = match[2];
  try {
    const binStr =
      typeof atob === 'function' ? atob(base64) : Buffer.from(base64, 'base64').toString('binary');
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) {
      bytes[i] = binStr.charCodeAt(i);
    }
    return bytes.byteLength > 0 ? { bytes, mime } : null;
  } catch {
    return null;
  }
}
