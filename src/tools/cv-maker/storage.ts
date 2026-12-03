/**
 * Client-side LocalStorage draft persistence and portrait byte recovery
 * for AHADEX CV Builder. Stores all edits strictly inside the user's browser.
 */

import type { CvEditorSectionId, CvFormData, CvPageSize, CvWorkspaceView } from './types';

export const CV_DRAFT_STORAGE_KEY = 'ahadex.cv-maker.draft.v2';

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

const VALID_VIEWS = new Set<CvWorkspaceView>(['gallery', 'template-preview', 'editor', 'export']);
const VALID_PAGE_SIZES = new Set<CvPageSize>(['A4', 'Letter', 'Legal']);
const VALID_SECTIONS = new Set<CvEditorSectionId>([
  'personal',
  'summary',
  'experience',
  'education',
  'skills',
  'hobbies',
]);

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

  return {
    templateId: asString(raw.templateId, 'obsidian-rail'),
    professionId: asString(raw.professionId, 'electrician'),
    personal: {
      fullName: asString(personal.fullName),
      headline: asString(personal.headline),
      email: asString(personal.email),
      phone: asString(personal.phone),
      location: asString(personal.location),
      website: asString(personal.website),
      photoDataUrl: safePhoto,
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
