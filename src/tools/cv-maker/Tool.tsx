/**
 * Interactive 4-Stage Free CV Builder Studio (English, বাংলা, العربية RTL).
 * - Stage 1 (gallery): 20 distinct template cards displaying full localized demo CVs + Recent Use drafts.
 * - Stage 2 (template-preview): Enlarged selected template demo + Back & Use This Template buttons.
 * - Stage 3 (editor): Responsive split workspace (Mobile: Preview Top / Editor Bottom;
 *   Desktop: Preview Left / Editor Right) with sequential 8-step wizard and Back/Next navigation.
 * - Stage 4 (export): Final CV Preview + Page Format (A4/Letter/Legal), Filename, Print, Download & Back.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AppLocale } from '../../i18n/config';
import { useLocale } from '../../i18n/context';
import { triggerBlobDownload } from '../../lib/download-blob';
import { formatBytes } from '../../lib/format-bytes';
import { validateSingleFile } from '../../platform/security/file-policy';
import CvEditorPanel from './components/CvEditorPanel';
import CvLivePreview from './components/CvLivePreview';
import RecentDraftsPanel from './components/RecentDraftsPanel';
import TemplateThumbnail, {
  type TemplateThumbnailDemoPerson,
} from './components/TemplateThumbnail';
import { cropPortraitToJpegBytes, resolvePortraitDisplaySrc } from './components/demo-portraits';
import {
  BLANK_PROFESSION_PRESET,
  createCvFormFromPreset,
  getLocalizedProfessionPresets,
  getProfessionPresetById,
} from './data/professions';
import { CV_TEMPLATES, getTemplateById } from './data/templates';
import {
  MAX_EDUCATION_ITEMS,
  MAX_EXPERIENCE_ITEMS,
  MAX_HOBBIES_COUNT,
  MAX_SKILLS_COUNT,
  buildSafePdfFilename,
  sanitizeCustomPdfFilename,
  validateCvFormData,
  validateProfilePhotoFile,
} from './engine/validation';
import {
  type RecentCvDraft,
  clearAllRecentCvDrafts,
  createCvDraftId,
  dataUrlToImageBytes,
  loadRecentCvDrafts,
  removeRecentCvDraft,
  upsertRecentCvDraft,
} from './storage';
import { CV_MAKER_TRANSLATIONS } from './translations';
import type {
  CvEditorSectionId,
  CvEducationItem,
  CvExperienceItem,
  CvFormData,
  CvPageSize,
  CvPhotoPlacement,
  CvWorkspaceView,
} from './types';

const PAGE_SIZE_ORDER: readonly CvPageSize[] = ['A4', 'Letter', 'Legal'];

type SaveStatusKey = 'default' | 'restored' | 'saved' | 'reset';

async function normalizePhotoToJpeg(file: File): Promise<{
  bytes: Uint8Array;
  dataUrl: string;
}> {
  const bitmap = await createImageBitmap(file);
  let canvas: HTMLCanvasElement | null = null;
  try {
    const maxDim = 480;
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(64, Math.round(bitmap.width * scale));
    const height = Math.max(64, Math.round(bitmap.height * scale));
    canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize canvas context for portrait photo.');
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas!.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Could not encode portrait photo.'))),
        'image/jpeg',
        0.9,
      );
    });
    const buffer = await blob.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    return { bytes, dataUrl };
  } finally {
    bitmap.close();
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }
}

export default function Tool() {
  const { locale } = useLocale();
  const t = CV_MAKER_TRANSLATIONS[locale];

  const [view, setView] = useState<CvWorkspaceView>('gallery');
  const [activeDraftId, setActiveDraftId] = useState<string | null>(null);
  const [recentDrafts, setRecentDrafts] = useState<RecentCvDraft[]>([]);
  const [templateConfirmed, setTemplateConfirmed] = useState(false);
  const [activeSection, setActiveSection] = useState<CvEditorSectionId>('setup');
  const [pageSize, setPageSize] = useState<CvPageSize>('A4');
  const [hasCustomTemplateChoice, setHasCustomTemplateChoice] = useState(false);
  const [photoAdjustUnlocked, setPhotoAdjustUnlocked] = useState(false);
  const [formData, setFormData] = useState<CvFormData>(() =>
    createCvFormFromPreset('electrician', 'obsidian-rail', locale),
  );
  const [photoBytes, setPhotoBytes] = useState<Uint8Array | undefined>(undefined);
  const [customFilename, setCustomFilename] = useState<string>('');
  const [newSkill, setNewSkill] = useState('');
  const [newHobby, setNewHobby] = useState('');
  const [newLanguage, setNewLanguage] = useState('');
  const [newCertification, setNewCertification] = useState('');
  const [previewExpanded, setPreviewExpanded] = useState(false);
  const [draftHydrated, setDraftHydrated] = useState(false);
  const [saveStatusKey, setSaveStatusKey] = useState<SaveStatusKey>('default');
  const [isExporting, setIsExporting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [exportStatus, setExportStatus] = useState<{
    fileName: string;
    pageCount: number;
    pageSize: CvPageSize;
    outputSize: number;
    durationMs: number;
  } | null>(null);

  const photoInputRef = useRef<HTMLInputElement>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setRecentDrafts(loadRecentCvDrafts());

      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        if (params.get('autostart') === '1') {
          setView('editor');
          setActiveSection('setup');
          setTemplateConfirmed(true);
          setHasCustomTemplateChoice(true);
        }
      }

      setDraftHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (activeDraftId || view !== 'gallery' || hasCustomTemplateChoice) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        setFormData(createCvFormFromPreset('electrician', 'obsidian-rail', locale));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeDraftId, hasCustomTemplateChoice, locale, view]);

  useEffect(() => {
    if (!draftHydrated || !activeDraftId) return;
    if (!templateConfirmed && view !== 'editor' && view !== 'export') return;
    const { ok, drafts } = upsertRecentCvDraft({
      id: activeDraftId,
      view,
      templateConfirmed,
      activeSection,
      pageSize,
      hasCustomTemplateChoice,
      customFilename,
      formData,
    });
    if (!ok) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        setRecentDrafts(drafts);
        setSaveStatusKey('saved');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [
    activeDraftId,
    activeSection,
    customFilename,
    draftHydrated,
    formData,
    hasCustomTemplateChoice,
    pageSize,
    templateConfirmed,
    view,
  ]);

  const activeCvLanguage: AppLocale = formData.cvLanguage ?? locale;
  const activeTemplate = useMemo(() => getTemplateById(formData.templateId), [formData.templateId]);
  const templateSupportsPhotoSlot = activeTemplate.supportsPhotoSlot !== false;
  const activeTemplateMeta = t.templates[activeTemplate.id] ?? {
    name: activeTemplate.name,
    badge: activeTemplate.badge,
    tagline: activeTemplate.tagline,
  };
  const activePresetInCvLang = useMemo(
    () => getProfessionPresetById(formData.professionId, activeCvLanguage),
    [activeCvLanguage, formData.professionId],
  );
  const professionOptions = useMemo(() => {
    const baseList = getLocalizedProfessionPresets(locale);
    const blankPreset = getProfessionPresetById(BLANK_PROFESSION_PRESET.id, locale);
    return [...baseList, blankPreset];
  }, [locale]);

  const saveNotice =
    saveStatusKey === 'restored'
      ? t.tool.saveNoticeRestored
      : saveStatusKey === 'saved'
        ? t.tool.saveNoticeSaved
        : saveStatusKey === 'reset'
          ? t.tool.saveNoticeReset
          : t.tool.saveNoticeDefault;

  const galleryDemoPerson = useMemo<TemplateThumbnailDemoPerson>(() => {
    const elec = getProfessionPresetById('electrician', locale);
    const firstExp = elec.experiences[0];
    return {
      name: elec.demoName,
      role: elec.headline,
      email: elec.demoEmail,
      phone: elec.demoPhone,
      location: elec.demoLocation,
      summary: elec.summary,
      work: `${firstExp?.company ?? ''} · ${firstExp?.startDate ?? ''}`.trim(),
      school: elec.educations[0]?.degree ?? '',
      skills: elec.skills.slice(0, 3),
      hobbies: elec.hobbies.slice(0, 3),
      portraitKey: elec.demoPortraitKey,
    };
  }, [locale]);

  const currentPortraitSrc = resolvePortraitDisplaySrc(
    formData.personal.photoDataUrl,
    activePresetInCvLang.demoPortraitKey,
  );

  const scrollToWorkspaceTop = useCallback(() => {
    if (typeof window !== 'undefined' && workspaceRef.current) {
      workspaceRef.current.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  const handleGalleryCardSelect = useCallback(
    (templateId: string) => {
      setFormData((prev) => {
        const nextLang = prev.cvLanguage ?? locale;
        const base =
          hasCustomTemplateChoice && activeDraftId
            ? prev
            : createCvFormFromPreset('electrician', templateId, locale);
        return {
          ...base,
          templateId,
          cvLanguage: activeDraftId ? nextLang : locale,
        };
      });
      setHasCustomTemplateChoice(true);
      setTemplateConfirmed(false);
      setPhotoAdjustUnlocked(false);
      setExportStatus(null);
      setErrorMessage(null);
      setView('template-preview');
      scrollToWorkspaceTop();
    },
    [activeDraftId, hasCustomTemplateChoice, locale, scrollToWorkspaceTop],
  );

  const handleStartNewCv = useCallback(() => {
    setView('gallery');
    setActiveDraftId(null);
    setTemplateConfirmed(false);
    setHasCustomTemplateChoice(false);
    setPhotoAdjustUnlocked(false);
    setActiveSection('setup');
    setPageSize('A4');
    setCustomFilename('');
    setPhotoBytes(undefined);
    setExportStatus(null);
    setErrorMessage(null);
    setFormData(createCvFormFromPreset('electrician', 'obsidian-rail', locale));
    setRecentDrafts(loadRecentCvDrafts());
    setSaveStatusKey('default');
    scrollToWorkspaceTop();
  }, [locale, scrollToWorkspaceTop]);

  const handleUseThisTemplate = useCallback(() => {
    setErrorMessage(null);
    setActiveDraftId((prev) => prev ?? createCvDraftId());
    setTemplateConfirmed(true);
    setHasCustomTemplateChoice(true);
    setPhotoAdjustUnlocked(Boolean(formData.personal.photoDataUrl?.startsWith('data:image/')));
    setActiveSection('setup');
    setView('editor');
    scrollToWorkspaceTop();
  }, [formData.personal.photoDataUrl, scrollToWorkspaceTop]);

  const handleResumeRecentDraft = useCallback(
    (draft: RecentCvDraft) => {
      setActiveDraftId(draft.id);
      setFormData({
        ...draft.formData,
        cvLanguage: draft.formData.cvLanguage ?? locale,
      });
      setView(draft.view === 'gallery' ? 'editor' : draft.view);
      setTemplateConfirmed(
        draft.templateConfirmed || draft.view === 'editor' || draft.view === 'export',
      );
      setActiveSection(draft.activeSection);
      setPageSize(draft.pageSize);
      setHasCustomTemplateChoice(true);
      setCustomFilename(draft.customFilename);
      const hasUploaded = Boolean(draft.formData.personal.photoDataUrl?.startsWith('data:image/'));
      setPhotoAdjustUnlocked(hasUploaded);
      const recoveredPhoto = dataUrlToImageBytes(draft.formData.personal.photoDataUrl);
      setPhotoBytes(recoveredPhoto ? recoveredPhoto.bytes : undefined);
      setExportStatus(null);
      setErrorMessage(null);
      setSaveStatusKey('restored');
      scrollToWorkspaceTop();
    },
    [locale, scrollToWorkspaceTop],
  );

  const handleRemoveRecentDraft = useCallback((draftId: string) => {
    setRecentDrafts(removeRecentCvDraft(draftId));
  }, []);

  const handleClearAllRecentDrafts = useCallback(() => {
    clearAllRecentCvDrafts();
    setRecentDrafts([]);
  }, []);

  const openEditorView = useCallback(
    (section?: CvEditorSectionId) => {
      setErrorMessage(null);
      setActiveDraftId((prev) => prev ?? createCvDraftId());
      setTemplateConfirmed(true);
      setHasCustomTemplateChoice(true);
      if (section) {
        setActiveSection(section);
      }
      setView('editor');
      scrollToWorkspaceTop();
    },
    [scrollToWorkspaceTop],
  );

  const openExportView = useCallback(() => {
    setErrorMessage(null);
    setActiveDraftId((prev) => prev ?? createCvDraftId());
    setView('export');
    scrollToWorkspaceTop();
  }, [scrollToWorkspaceTop]);

  const selectCvLanguage = useCallback(
    (nextLang: AppLocale) => {
      setFormData((prev) => {
        const prevLang: AppLocale = prev.cvLanguage ?? locale;
        if (prevLang === nextLang) return prev;

        const prevPreset = getProfessionPresetById(prev.professionId, prevLang);
        const fresh = createCvFormFromPreset(prev.professionId, prev.templateId, nextLang);
        const isUploadedPhoto = Boolean(prev.personal.photoDataUrl?.startsWith('data:image/'));

        const matchesPrevExp =
          prev.experiences.length === prevPreset.experiences.length &&
          prev.experiences.every((e, i) => e.role === prevPreset.experiences[i]?.role);
        const matchesPrevEdu =
          prev.educations.length === prevPreset.educations.length &&
          prev.educations.every((e, i) => e.degree === prevPreset.educations[i]?.degree);
        const matchesPrevSkills =
          prev.skills.length === prevPreset.skills.length &&
          prev.skills.every((s, i) => s === prevPreset.skills[i]);
        const matchesPrevHobbies =
          prev.hobbies.length === prevPreset.hobbies.length &&
          prev.hobbies.every((h, i) => h === prevPreset.hobbies[i]);
        const matchesPrevLanguages =
          prev.languages.length === prevPreset.languages.length &&
          prev.languages.every((l, i) => l === prevPreset.languages[i]);
        const matchesPrevCerts =
          prev.certifications.length === prevPreset.certifications.length &&
          prev.certifications.every((c, i) => c === prevPreset.certifications[i]);

        return {
          ...prev,
          cvLanguage: nextLang,
          personal: {
            ...prev.personal,
            fullName:
              !prev.personal.fullName.trim() || prev.personal.fullName === prevPreset.demoName
                ? fresh.personal.fullName
                : prev.personal.fullName,
            headline:
              !prev.personal.headline.trim() || prev.personal.headline === prevPreset.headline
                ? fresh.personal.headline
                : prev.personal.headline,
            location:
              !prev.personal.location.trim() || prev.personal.location === prevPreset.demoLocation
                ? fresh.personal.location
                : prev.personal.location,
            photoDataUrl: isUploadedPhoto
              ? prev.personal.photoDataUrl
              : fresh.personal.photoDataUrl,
          },
          summary:
            !prev.summary.trim() || prev.summary === prevPreset.summary
              ? fresh.summary
              : prev.summary,
          experiences: matchesPrevExp ? fresh.experiences : prev.experiences,
          educations: matchesPrevEdu ? fresh.educations : prev.educations,
          skills: matchesPrevSkills ? fresh.skills : prev.skills,
          hobbies: matchesPrevHobbies ? fresh.hobbies : prev.hobbies,
          languages: matchesPrevLanguages ? fresh.languages : prev.languages,
          certifications: matchesPrevCerts ? fresh.certifications : prev.certifications,
        };
      });
      setExportStatus(null);
      setErrorMessage(null);
    },
    [locale],
  );

  const selectProfession = useCallback(
    (professionId: string) => {
      setFormData((prev) => {
        const cvLang = prev.cvLanguage ?? locale;
        const fresh = createCvFormFromPreset(professionId, prev.templateId, cvLang);
        const currentPreset = getProfessionPresetById(prev.professionId, cvLang);
        const isDefaultName =
          !prev.personal.fullName.trim() || prev.personal.fullName === currentPreset.demoName;
        const isDefaultEmail =
          !prev.personal.email.trim() || prev.personal.email === currentPreset.demoEmail;
        const isDefaultPhone =
          !prev.personal.phone.trim() || prev.personal.phone === currentPreset.demoPhone;
        const isDefaultWebsite =
          !prev.personal.website.trim() || prev.personal.website === currentPreset.demoWebsite;
        const isUploadedPhoto = Boolean(prev.personal.photoDataUrl?.startsWith('data:image/'));

        return {
          ...fresh,
          templateId: prev.templateId,
          cvLanguage: cvLang,
          personal: {
            ...fresh.personal,
            fullName: isDefaultName ? fresh.personal.fullName : prev.personal.fullName,
            email: isDefaultEmail ? fresh.personal.email : prev.personal.email,
            phone: isDefaultPhone ? fresh.personal.phone : prev.personal.phone,
            website: isDefaultWebsite ? fresh.personal.website : prev.personal.website,
            photoDataUrl: isUploadedPhoto
              ? prev.personal.photoDataUrl
              : fresh.personal.photoDataUrl,
            ...(isUploadedPhoto
              ? {
                  photoOffsetX: prev.personal.photoOffsetX,
                  photoOffsetY: prev.personal.photoOffsetY,
                  photoZoom: prev.personal.photoZoom,
                  photoPlacement: prev.personal.photoPlacement,
                  photoPageX: prev.personal.photoPageX,
                  photoPageY: prev.personal.photoPageY,
                }
              : {}),
          },
        };
      });
      setExportStatus(null);
      setErrorMessage(null);
    },
    [locale],
  );

  const handlePhotoUpload = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const file = files[0];
      const policyCheck = validateSingleFile(file, 'image');
      if (!policyCheck.ok) {
        setErrorMessage(policyCheck.violations[0]?.message ?? t.tool.invalidPhotoFallback);
        return;
      }
      const check = validateProfilePhotoFile(file);
      if (!check.valid) {
        setErrorMessage(check.reason ?? t.tool.invalidPhotoFallback);
        return;
      }
      try {
        setErrorMessage(null);
        const { bytes, dataUrl } = await normalizePhotoToJpeg(file);
        setPhotoBytes(bytes);
        setPhotoAdjustUnlocked(true);
        setFormData((prev) => {
          const tpl = getTemplateById(prev.templateId);
          const supportsSlot = tpl.supportsPhotoSlot !== false;
          const cvDir = (prev.cvLanguage ?? locale) === 'ar' ? 'rtl' : 'ltr';
          return {
            ...prev,
            personal: {
              ...prev.personal,
              photoDataUrl: dataUrl,
              photoOffsetX: 0,
              photoOffsetY: 0,
              photoZoom: 1,
              photoPlacement: supportsSlot ? 'slot' : 'custom',
              photoPageX: prev.personal.photoPageX ?? (cvDir === 'rtl' ? 4 : 78),
              photoPageY: prev.personal.photoPageY ?? 4,
            },
          };
        });
      } catch (err) {
        setErrorMessage(err instanceof Error ? err.message : t.tool.invalidPhotoFallback);
      }
    },
    [locale, t.tool.invalidPhotoFallback],
  );

  const removePhoto = useCallback(() => {
    setPhotoBytes(undefined);
    setPhotoAdjustUnlocked(false);
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        photoDataUrl: null,
        photoOffsetX: 0,
        photoOffsetY: 0,
        photoZoom: 1,
        photoPlacement: undefined,
      },
    }));
    if (photoInputRef.current) {
      photoInputRef.current.value = '';
    }
  }, []);

  const handlePhotoNudge = useCallback(
    (dx: number, dy: number) => {
      setFormData((prev) => {
        const tpl = getTemplateById(prev.templateId);
        const placement =
          prev.personal.photoPlacement ?? (tpl.supportsPhotoSlot !== false ? 'slot' : 'custom');
        const cvDir = (prev.cvLanguage ?? locale) === 'ar' ? 'rtl' : 'ltr';

        if (placement === 'custom') {
          const nextPageX = Math.max(
            2,
            Math.min(86, (prev.personal.photoPageX ?? (cvDir === 'rtl' ? 4 : 78)) + dx * 4),
          );
          const nextPageY = Math.max(2, Math.min(82, (prev.personal.photoPageY ?? 4) + dy * 4));
          return {
            ...prev,
            personal: {
              ...prev.personal,
              photoPlacement: 'custom',
              photoPageX: nextPageX,
              photoPageY: nextPageY,
            },
          };
        }

        const nextOffsetX = Math.max(-35, Math.min(35, (prev.personal.photoOffsetX ?? 0) + dx * 7));
        const nextOffsetY = Math.max(-35, Math.min(35, (prev.personal.photoOffsetY ?? 0) + dy * 7));
        return {
          ...prev,
          personal: {
            ...prev.personal,
            photoOffsetX: nextOffsetX,
            photoOffsetY: nextOffsetY,
          },
        };
      });
    },
    [locale],
  );

  const handlePhotoZoomChange = useCallback((delta: number) => {
    setFormData((prev) => {
      const currentZoom = prev.personal.photoZoom ?? 1;
      const nextZoom = Math.max(1, Math.min(2, Math.round((currentZoom + delta) * 100) / 100));
      return {
        ...prev,
        personal: {
          ...prev.personal,
          photoZoom: nextZoom,
        },
      };
    });
  }, []);

  const handlePhotoPlacementChange = useCallback(
    (mode: CvPhotoPlacement) => {
      setFormData((prev) => {
        const cvDir = (prev.cvLanguage ?? locale) === 'ar' ? 'rtl' : 'ltr';
        return {
          ...prev,
          personal: {
            ...prev.personal,
            photoPlacement: mode,
            photoPageX: prev.personal.photoPageX ?? (cvDir === 'rtl' ? 4 : 78),
            photoPageY: prev.personal.photoPageY ?? 4,
          },
        };
      });
    },
    [locale],
  );

  const handlePhotoResetPosition = useCallback(() => {
    setFormData((prev) => {
      const tpl = getTemplateById(prev.templateId);
      const supportsSlot = tpl.supportsPhotoSlot !== false;
      const cvDir = (prev.cvLanguage ?? locale) === 'ar' ? 'rtl' : 'ltr';
      return {
        ...prev,
        personal: {
          ...prev.personal,
          photoOffsetX: 0,
          photoOffsetY: 0,
          photoZoom: 1,
          photoPlacement: supportsSlot ? 'slot' : 'custom',
          photoPageX: cvDir === 'rtl' ? 4 : 78,
          photoPageY: 4,
        },
      };
    });
  }, [locale]);

  const handlePersonalFieldChange = useCallback(
    (
      field: 'fullName' | 'headline' | 'email' | 'phone' | 'location' | 'website',
      value: string,
    ) => {
      setFormData((prev) => ({
        ...prev,
        personal: { ...prev.personal, [field]: value },
      }));
    },
    [],
  );

  const handleSummaryChange = useCallback((summary: string) => {
    setFormData((prev) => ({ ...prev, summary }));
  }, []);

  const updateExperience = useCallback((id: string, patch: Partial<CvExperienceItem>) => {
    setFormData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) => (exp.id === id ? { ...exp, ...patch } : exp)),
    }));
  }, []);

  const addExperience = useCallback(() => {
    setFormData((prev) => {
      if (prev.experiences.length >= MAX_EXPERIENCE_ITEMS) return prev;
      const nextItem: CvExperienceItem = {
        id: `exp-custom-${Date.now()}-${prev.experiences.length + 1}`,
        role: '',
        company: '',
        location: '',
        startDate: '',
        endDate: t.editor.endDatePlaceholder,
        highlights: [''],
      };
      return { ...prev, experiences: [...prev.experiences, nextItem] };
    });
  }, [t.editor.endDatePlaceholder]);

  const removeExperience = useCallback((id: string) => {
    setFormData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  }, []);

  const updateExperienceBullet = useCallback((expId: string, bulletIndex: number, text: string) => {
    setFormData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) => {
        if (exp.id !== expId) return exp;
        const nextHighlights = [...exp.highlights];
        nextHighlights[bulletIndex] = text;
        return { ...exp, highlights: nextHighlights };
      }),
    }));
  }, []);

  const addExperienceBullet = useCallback((expId: string) => {
    setFormData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === expId ? { ...exp, highlights: [...exp.highlights, ''] } : exp,
      ),
    }));
  }, []);

  const removeExperienceBullet = useCallback((expId: string, bulletIndex: number) => {
    setFormData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === expId
          ? { ...exp, highlights: exp.highlights.filter((_, i) => i !== bulletIndex) }
          : exp,
      ),
    }));
  }, []);

  const updateEducation = useCallback((id: string, patch: Partial<CvEducationItem>) => {
    setFormData((prev) => ({
      ...prev,
      educations: prev.educations.map((edu) => (edu.id === id ? { ...edu, ...patch } : edu)),
    }));
  }, []);

  const addEducation = useCallback(() => {
    setFormData((prev) => {
      if (prev.educations.length >= MAX_EDUCATION_ITEMS) return prev;
      const nextEdu: CvEducationItem = {
        id: `edu-custom-${Date.now()}-${prev.educations.length + 1}`,
        degree: '',
        school: '',
        location: '',
        graduationYear: '',
        details: '',
      };
      return { ...prev, educations: [...prev.educations, nextEdu] };
    });
  }, []);

  const removeEducation = useCallback((id: string) => {
    setFormData((prev) => ({
      ...prev,
      educations: prev.educations.filter((edu) => edu.id !== id),
    }));
  }, []);

  const handleAddSkill = useCallback(() => {
    const clean = newSkill.trim();
    if (!clean) return;
    setFormData((prev) => {
      if (prev.skills.length >= MAX_SKILLS_COUNT) return prev;
      if (prev.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) return prev;
      return { ...prev, skills: [...prev.skills, clean] };
    });
    setNewSkill('');
  }, [newSkill]);

  const handleRemoveSkill = useCallback((skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  }, []);

  const handleAddHobby = useCallback(
    (customHobby?: string) => {
      const clean = (customHobby ?? newHobby).trim();
      if (!clean) return;
      setFormData((prev) => {
        if (prev.hobbies.length >= MAX_HOBBIES_COUNT) return prev;
        if (prev.hobbies.some((h) => h.toLowerCase() === clean.toLowerCase())) return prev;
        return { ...prev, hobbies: [...prev.hobbies, clean] };
      });
      if (!customHobby) {
        setNewHobby('');
      }
    },
    [newHobby],
  );

  const handleRemoveHobby = useCallback((hobby: string) => {
    setFormData((prev) => ({
      ...prev,
      hobbies: prev.hobbies.filter((h) => h !== hobby),
    }));
  }, []);

  const handleAddLanguage = useCallback(() => {
    const clean = newLanguage.trim();
    if (!clean) return;
    setFormData((prev) => {
      if (prev.languages.includes(clean)) return prev;
      return { ...prev, languages: [...prev.languages, clean] };
    });
    setNewLanguage('');
  }, [newLanguage]);

  const handleRemoveLanguage = useCallback((lang: string) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.filter((l) => l !== lang),
    }));
  }, []);

  const handleAddCertification = useCallback(() => {
    const clean = newCertification.trim();
    if (!clean) return;
    setFormData((prev) => {
      if (prev.certifications.includes(clean)) return prev;
      return { ...prev, certifications: [...prev.certifications, clean] };
    });
    setNewCertification('');
  }, [newCertification]);

  const handleRemoveCertification = useCallback((cert: string) => {
    setFormData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c !== cert),
    }));
  }, []);

  const handleDownloadPdf = useCallback(async () => {
    const validation = validateCvFormData(formData);
    if (!validation.valid) {
      setErrorMessage(t.tool.checkDetailsFallback);
      return;
    }

    setIsExporting(true);
    setErrorMessage(null);

    try {
      const { generateCvPdf } = await import('./engine/pdf-generator');

      let resolvedPhotoBytes: Uint8Array | undefined;
      let resolvedPhotoMime: 'image/jpeg' | 'image/png' | undefined;

      const portraitSrc = resolvePortraitDisplaySrc(
        formData.personal.photoDataUrl,
        activePresetInCvLang.demoPortraitKey,
      );

      if (portraitSrc) {
        const cropped = await cropPortraitToJpegBytes(portraitSrc, {
          offsetX: formData.personal.photoOffsetX,
          offsetY: formData.personal.photoOffsetY,
          zoom: formData.personal.photoZoom,
        });
        if (cropped) {
          resolvedPhotoBytes = cropped.bytes;
          resolvedPhotoMime = cropped.mime;
        } else if (photoBytes) {
          resolvedPhotoBytes = photoBytes;
          resolvedPhotoMime = 'image/jpeg';
        } else {
          const fallbackData = dataUrlToImageBytes(formData.personal.photoDataUrl);
          if (fallbackData) {
            resolvedPhotoBytes = fallbackData.bytes;
            resolvedPhotoMime = fallbackData.mime;
          }
        }
      }

      const result = await generateCvPdf({
        data: formData,
        template: activeTemplate,
        pageSize,
        cvLanguage: activeCvLanguage,
        photoBytes: resolvedPhotoBytes,
        photoMime: resolvedPhotoMime,
      });

      const resolvedName = sanitizeCustomPdfFilename(customFilename, formData.personal.fullName);
      const blob = new Blob([new Uint8Array(result.bytes)], { type: 'application/pdf' });
      triggerBlobDownload(blob, resolvedName);
      setExportStatus({
        fileName: resolvedName,
        pageCount: result.pageCount,
        pageSize,
        outputSize: result.outputSize,
        durationMs: result.durationMs,
      });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : t.tool.pdfFailedFallback);
    } finally {
      setIsExporting(false);
    }
  }, [
    activeCvLanguage,
    activePresetInCvLang.demoPortraitKey,
    activeTemplate,
    customFilename,
    formData,
    pageSize,
    photoBytes,
    t.tool.checkDetailsFallback,
    t.tool.pdfFailedFallback,
  ]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (view === 'export') {
      document.body.classList.add('cv-maker-export-active');
      return () => {
        document.body.classList.remove('cv-maker-export-active');
      };
    }
    document.body.classList.remove('cv-maker-export-active');
  }, [view]);

  const handlePrintSearchablePdf = useCallback(() => {
    if (typeof window === 'undefined' || typeof window.print !== 'function') return;
    window.print();
  }, []);

  return (
    <div
      ref={workspaceRef}
      data-cv-workspace-root="true"
      data-clarity-mask="true"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-6 sm:px-6 lg:py-8"
    >
      {errorMessage && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      )}

      {/* STAGE 1: 20 READY-MADE TEMPLATES GALLERY + OPTIONAL RECENT USE DRAFTS */}
      {view === 'gallery' && (
        <div className="cv-maker-panel-enter space-y-6 rounded-2xl border border-[#e6e2d8] bg-gradient-to-b from-[#fbfaf7] to-[#f4f1ea] p-4 shadow-sm sm:p-6 lg:p-7">
          <RecentDraftsPanel
            drafts={recentDrafts}
            locale={locale}
            t={t}
            onResume={handleResumeRecentDraft}
            onRemove={handleRemoveRecentDraft}
            onClearAll={handleClearAllRecentDrafts}
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                {t.tool.galleryTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{t.tool.gallerySubtitle}</p>
            </div>
            <span className="shrink-0 text-xs font-medium text-slate-600">{saveNotice}</span>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4">
            {CV_TEMPLATES.map((template) => {
              const isSelected = hasCustomTemplateChoice && template.id === formData.templateId;
              const tplMeta = t.templates[template.id] ?? {
                name: template.name,
                badge: template.badge,
                tagline: template.tagline,
              };
              return (
                <button
                  key={template.id}
                  type="button"
                  data-testid="cv-template-card"
                  aria-pressed={isSelected}
                  onClick={() => handleGalleryCardSelect(template.id)}
                  className={`cv-maker-template-card group flex flex-col rounded-xl border bg-white p-2.5 text-start sm:p-3 ${
                    isSelected
                      ? 'border-brand-600 ring-2 ring-brand-600/20 shadow-sm'
                      : 'border-[#e6e2d8] hover:border-slate-300'
                  }`}
                >
                  <TemplateThumbnail
                    template={template}
                    demoPerson={galleryDemoPerson}
                    labels={t.cvSheet}
                    dir={locale === 'ar' ? 'rtl' : 'ltr'}
                  />
                  <div className="mt-2.5 w-full min-w-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                        {tplMeta.name}
                      </span>
                      <span className="shrink-0 text-[11px] font-semibold text-brand-700">
                        {t.tool.previewCardCta}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-slate-600">
                      {tplMeta.badge} <span aria-hidden="true">·</span> {tplMeta.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STAGE 2: FULL READY-MADE TEMPLATE DEMO + BACK & USE THIS TEMPLATE */}
      {view === 'template-preview' && (
        <div
          data-testid="cv-template-preview-stage"
          className="cv-maker-panel-enter scroll-mt-24 space-y-6 rounded-2xl border border-[#e6e2d8] bg-gradient-to-b from-[#fbfaf7] to-[#f4f1ea] p-4 shadow-sm sm:p-6"
        >
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-lg font-bold text-slate-900 sm:text-2xl">
              {activeTemplateMeta.name}
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              {activeTemplateMeta.badge} <span aria-hidden="true">·</span>{' '}
              {activeTemplateMeta.tagline}
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <CvLivePreview
              data={formData}
              template={activeTemplate}
              pageSize={pageSize}
              maxWidthClass="max-w-[740px]"
            />
          </div>

          <div className="mx-auto flex max-w-[740px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6e2d8] bg-white p-4 shadow-xs sm:p-5">
            <button
              type="button"
              onClick={handleStartNewCv}
              className="min-h-[48px] flex-1 rounded-xl border border-[#e6e2d8] bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap sm:flex-initial"
            >
              {t.tool.backToGallery}
            </button>
            <button
              type="button"
              onClick={handleUseThisTemplate}
              className="min-h-[48px] flex-1 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 whitespace-nowrap sm:flex-initial"
            >
              {t.tool.useThisTemplate}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: RESPONSIVE SPLIT STUDIO (Mobile: Top Preview / Bottom Editor; Desktop: Left Preview / Right Editor) */}
      {view === 'editor' && (
        <div
          dir="ltr"
          className="cv-maker-panel-enter grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
        >
          {/* LIVE CV PREVIEW (Top on Mobile, Left on Desktop) */}
          <section
            data-testid="cv-preview-pane"
            aria-label={t.tool.livePreviewTitle}
            className="min-w-0 max-w-full scroll-mt-24 rounded-2xl border border-[#e6e2d8] bg-white p-3.5 shadow-sm sm:p-5 lg:sticky lg:top-24"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                  {t.tool.livePreviewTitle}
                </h2>
                <p className="text-xs text-slate-600">{activeTemplateMeta.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewExpanded((prev) => !prev)}
                className="min-h-[40px] rounded-xl border border-slate-200 bg-[#faf8f5] px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-slate-300"
              >
                {previewExpanded ? t.tool.compactPreview : t.tool.expandPreview}
              </button>
            </div>

            <div
              className={
                previewExpanded
                  ? 'mx-auto max-w-3xl'
                  : 'mx-auto max-h-[380px] max-w-3xl overflow-y-auto lg:max-h-[calc(100vh-12rem)]'
              }
            >
              <CvLivePreview data={formData} template={activeTemplate} pageSize={pageSize} />
            </div>
          </section>

          {/* SEQUENTIAL EDITING PANEL (Bottom on Mobile, Right on Desktop) */}
          <CvEditorPanel
            activeSection={activeSection}
            onSelectSection={setActiveSection}
            onBackToPreview={() => {
              setView('template-preview');
              setTemplateConfirmed(false);
              scrollToWorkspaceTop();
            }}
            formData={formData}
            activePreset={activePresetInCvLang}
            professionOptions={professionOptions}
            activeCvLanguage={activeCvLanguage}
            onSelectProfession={selectProfession}
            onSelectCvLanguage={selectCvLanguage}
            templateSupportsPhotoSlot={templateSupportsPhotoSlot}
            photoAdjustUnlocked={photoAdjustUnlocked}
            currentPortraitSrc={currentPortraitSrc}
            photoInputRef={photoInputRef}
            newSkill={newSkill}
            onNewSkillChange={setNewSkill}
            onAddSkill={handleAddSkill}
            onRemoveSkill={handleRemoveSkill}
            newHobby={newHobby}
            onNewHobbyChange={setNewHobby}
            onAddHobby={handleAddHobby}
            onRemoveHobby={handleRemoveHobby}
            newLanguage={newLanguage}
            onNewLanguageChange={setNewLanguage}
            onAddLanguage={handleAddLanguage}
            onRemoveLanguage={handleRemoveLanguage}
            newCertification={newCertification}
            onNewCertificationChange={setNewCertification}
            onAddCertification={handleAddCertification}
            onRemoveCertification={handleRemoveCertification}
            onPersonalFieldChange={handlePersonalFieldChange}
            onSummaryChange={handleSummaryChange}
            onPhotoUpload={handlePhotoUpload}
            onRemovePhoto={removePhoto}
            onPhotoNudge={handlePhotoNudge}
            onPhotoZoomChange={handlePhotoZoomChange}
            onPhotoPlacementChange={handlePhotoPlacementChange}
            onPhotoResetPosition={handlePhotoResetPosition}
            onAddExperience={addExperience}
            onUpdateExperience={updateExperience}
            onRemoveExperience={removeExperience}
            onAddExperienceBullet={addExperienceBullet}
            onUpdateExperienceBullet={updateExperienceBullet}
            onRemoveExperienceBullet={removeExperienceBullet}
            onAddEducation={addEducation}
            onUpdateEducation={updateEducation}
            onRemoveEducation={removeEducation}
            onExploreCv={openExportView}
          />
        </div>
      )}

      {/* STAGE 4: FINAL EXPORT & PAGE FORMAT / FILENAME / PRINT / DOWNLOAD */}
      {view === 'export' && (
        <div
          dir="ltr"
          data-testid="cv-export-stage"
          className="cv-maker-panel-enter scroll-mt-24 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]"
        >
          <div
            data-cv-print-sheet="true"
            className="min-w-0 rounded-2xl border border-[#e6e2d8] bg-[#f4f1ea] p-4 shadow-inner sm:p-6"
          >
            <CvLivePreview
              data={formData}
              template={activeTemplate}
              pageSize={pageSize}
              maxWidthClass="max-w-[740px]"
            />
          </div>

          <section
            dir={locale === 'ar' ? 'rtl' : 'ltr'}
            data-cv-no-print="true"
            className="cv-maker-glass min-w-0 rounded-2xl border border-[#e6e2d8] p-5 shadow-sm sm:p-6"
          >
            <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              {t.tool.exportStageTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">{t.tool.exportStageSubtitle}</p>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {t.tool.pageFormatLabel}
              </p>
              <div
                role="group"
                aria-label={t.tool.pageFormatLabel}
                className="mt-2 grid grid-cols-3 gap-2.5"
              >
                {PAGE_SIZE_ORDER.map((sizeId) => {
                  const opt = t.tool.pageSizes[sizeId];
                  const isSelected = pageSize === sizeId;
                  return (
                    <button
                      key={sizeId}
                      type="button"
                      data-testid="cv-page-size-option"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setPageSize(sizeId);
                        setExportStatus(null);
                      }}
                      className={`flex min-h-[52px] flex-col items-center justify-center rounded-xl border px-2 py-2 text-center ${
                        isSelected
                          ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                          : 'border-slate-300 bg-white text-slate-800 hover:border-brand-500'
                      }`}
                    >
                      <span className="text-sm font-bold">{opt.label}</span>
                      <span
                        className={`text-[11px] tabular-nums ${isSelected ? 'text-white/90' : 'text-slate-600'}`}
                      >
                        {opt.dimensions}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="cv-output-filename"
                className="block text-xs font-semibold text-slate-700"
              >
                {t.tool.filenameLabel}
              </label>
              <input
                id="cv-output-filename"
                type="text"
                value={customFilename}
                onChange={(e) => setCustomFilename(e.target.value)}
                placeholder={buildSafePdfFilename(formData.personal.fullName)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>

            <button
              type="button"
              data-testid="cv-download-pdf-btn"
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="mt-5 min-h-[52px] w-full rounded-xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60"
            >
              {isExporting ? t.tool.generatingPdf : t.tool.downloadBtn}
            </button>

            <button
              type="button"
              data-testid="cv-print-searchable-pdf"
              onClick={handlePrintSearchablePdf}
              className="mt-2.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-50"
            >
              {t.tool.printSearchablePdf}
            </button>

            {activeCvLanguage === 'bn' || activeCvLanguage === 'ar' ? (
              <div
                role="note"
                data-testid="cv-raster-pdf-notice"
                className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950"
              >
                {t.tool.rasterPdfNotice}
              </div>
            ) : (
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                {t.tool.vectorPdfNote}
              </p>
            )}

            {exportStatus && (
              <div
                role="status"
                className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-3.5 text-xs text-teal-900"
              >
                <p className="font-bold">
                  {t.tool.downloadedPrefix}
                  {exportStatus.fileName}
                </p>
                <p className="mt-0.5 tabular-nums">
                  {exportStatus.pageSize} <span aria-hidden="true">·</span> {exportStatus.pageCount}{' '}
                  {exportStatus.pageCount === 1 ? t.tool.pageSingular : t.tool.pagePlural}{' '}
                  <span aria-hidden="true">·</span> {formatBytes(exportStatus.outputSize)}
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                data-testid="cv-export-back-btn"
                onClick={() => openEditorView('hobbies')}
                className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 sm:flex-initial"
              >
                {t.editor.backBtn}
              </button>
              <button
                type="button"
                onClick={handleStartNewCv}
                className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400 hover:bg-slate-50 sm:flex-initial"
              >
                {t.tool.startNewCv}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
