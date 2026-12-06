/**
 * Interactive 4-Stage Free CV Builder Studio (English, বাংলা, العربية RTL).
 * - Stage 1 (gallery): Only the 20 distinct template cards displaying full localized demo CVs
 *   (no profession dropdown or extra filter clutter).
 * - Stage 2 (template-preview): Enlarged selected template demo + Back & "Use This Template"
 *   buttons below the CV -> then Profession & CV Output Language selection + Next.
 * - Stage 3 (editor): Top live CV preview + bottom structured Step-by-Step Editor ending with Export CV.
 * - Stage 4 (export): Distraction-free completed CV preview + Page Setup (A4/Letter/Legal) & Download PDF below.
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
import {
  renderLocalAssetUrlToJpegBytes,
  resolvePortraitDisplaySrc,
} from './components/demo-portraits';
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
  CvWorkspaceView,
} from './types';

const PAGE_SIZE_ORDER: readonly CvPageSize[] = ['A4', 'Letter', 'Legal'];
const CV_OUTPUT_LOCALES: readonly AppLocale[] = ['en', 'bn', 'ar'];

type SaveStatusKey = 'default' | 'restored' | 'saved' | 'reset';

async function normalizePhotoToJpeg(file: File): Promise<{
  bytes: Uint8Array;
  dataUrl: string;
}> {
  const bitmap = await createImageBitmap(file);
  try {
    const maxDim = 360;
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(64, Math.round(bitmap.width * scale));
    const height = Math.max(64, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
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
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Could not encode portrait photo.'))),
        'image/jpeg',
        0.88,
      );
    });
    const buffer = await blob.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    return { bytes, dataUrl };
  } finally {
    bitmap.close();
  }
}

export default function Tool() {
  const { locale } = useLocale();
  const t = CV_MAKER_TRANSLATIONS[locale];

  const [view, setView] = useState<CvWorkspaceView>('gallery');
  const [activeDraftId, setActiveDraftId] = useState<string | null>(null);
  const [recentDrafts, setRecentDrafts] = useState<RecentCvDraft[]>([]);
  const [templateConfirmed, setTemplateConfirmed] = useState(false);
  const [activeSection, setActiveSection] = useState<CvEditorSectionId>('personal');
  const [pageSize, setPageSize] = useState<CvPageSize>('A4');
  const [hasCustomTemplateChoice, setHasCustomTemplateChoice] = useState(false);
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
  const [confirmReset, setConfirmReset] = useState(false);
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

  // On mount/entry, always open fresh at the 20-template gallery while surfacing saved drafts in Recent Use.
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setRecentDrafts(loadRecentCvDrafts());

      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        if (params.get('autostart') === '1') {
          setView('editor');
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

  // Re-sync untouched gallery demo data when route locale changes, without wiping an active edit.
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

  // Persist edits locally to Recent Use only after the user confirms a template or enters editor/export.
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
  const activeTemplateMeta = t.templates[activeTemplate.id] ?? {
    name: activeTemplate.name,
    badge: activeTemplate.badge,
    tagline: activeTemplate.tagline,
  };
  const activePresetInCvLang = useMemo(
    () => getProfessionPresetById(formData.professionId, activeCvLanguage),
    [activeCvLanguage, formData.professionId],
  );
  const activePresetInSiteLang = useMemo(
    () => getProfessionPresetById(formData.professionId, locale),
    [formData.professionId, locale],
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

  // Stage 1 gallery renders complete Electrician demo CV in the website's active locale.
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
    setActiveSection('personal');
    setPageSize('A4');
    setCustomFilename('');
    setPhotoBytes(undefined);
    setExportStatus(null);
    setErrorMessage(null);
    setConfirmReset(false);
    setFormData(createCvFormFromPreset('electrician', 'obsidian-rail', locale));
    setRecentDrafts(loadRecentCvDrafts());
    setSaveStatusKey('default');
    scrollToWorkspaceTop();
  }, [locale, scrollToWorkspaceTop]);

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
      const recoveredPhoto = dataUrlToImageBytes(draft.formData.personal.photoDataUrl);
      setPhotoBytes(recoveredPhoto ? recoveredPhoto.bytes : undefined);
      setExportStatus(null);
      setErrorMessage(null);
      setConfirmReset(false);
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

  const selectTemplate = useCallback((templateId: string) => {
    setFormData((prev) => ({ ...prev, templateId }));
    setHasCustomTemplateChoice(true);
    setExportStatus(null);
    setErrorMessage(null);
  }, []);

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
    (professionId: string, replaceAllDemo = false) => {
      setFormData((prev) => {
        const cvLang = prev.cvLanguage ?? locale;
        const fresh = createCvFormFromPreset(professionId, prev.templateId, cvLang);
        if (replaceAllDemo) {
          return {
            ...fresh,
            templateId: prev.templateId,
            cvLanguage: cvLang,
          };
        }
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
          },
        };
      });
      setExportStatus(null);
      setErrorMessage(null);
    },
    [locale],
  );

  const handleResetDraft = useCallback(() => {
    if (activeDraftId) {
      setRecentDrafts(removeRecentCvDraft(activeDraftId));
    }
    setActiveDraftId(createCvDraftId());
    setPhotoBytes(undefined);
    setCustomFilename('');
    setExportStatus(null);
    setErrorMessage(null);
    setConfirmReset(false);
    setFormData((prev) =>
      createCvFormFromPreset(prev.professionId, prev.templateId, prev.cvLanguage ?? locale),
    );
    setSaveStatusKey('reset');
  }, [activeDraftId, locale]);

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
        setFormData((prev) => ({
          ...prev,
          personal: { ...prev.personal, photoDataUrl: dataUrl },
        }));
      } catch (err) {
        setErrorMessage(err instanceof Error ? err.message : t.tool.invalidPhotoFallback);
      }
    },
    [t.tool.invalidPhotoFallback],
  );

  const removePhoto = useCallback(() => {
    setPhotoBytes(undefined);
    setFormData((prev) => ({
      ...prev,
      personal: { ...prev.personal, photoDataUrl: null },
    }));
    if (photoInputRef.current) {
      photoInputRef.current.value = '';
    }
  }, []);

  const restoreDemoPhoto = useCallback(() => {
    setPhotoBytes(undefined);
    setFormData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        photoDataUrl: `demo:${activePresetInCvLang.demoPortraitKey}`,
      },
    }));
  }, [activePresetInCvLang.demoPortraitKey]);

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

      let resolvedPhotoBytes = photoBytes;
      let resolvedPhotoMime: 'image/jpeg' | 'image/png' | undefined = photoBytes
        ? 'image/jpeg'
        : undefined;

      if (!resolvedPhotoBytes && formData.personal.photoDataUrl) {
        const fromDataUrl = dataUrlToImageBytes(formData.personal.photoDataUrl);
        if (fromDataUrl) {
          resolvedPhotoBytes = fromDataUrl.bytes;
          resolvedPhotoMime = fromDataUrl.mime;
        } else if (formData.personal.photoDataUrl.startsWith('demo:')) {
          const demoSrc = resolvePortraitDisplaySrc(
            formData.personal.photoDataUrl,
            activePresetInCvLang.demoPortraitKey,
          );
          if (demoSrc) {
            const converted = await renderLocalAssetUrlToJpegBytes(demoSrc);
            if (converted) {
              resolvedPhotoBytes = converted.bytes;
              resolvedPhotoMime = converted.mime;
            }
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

      const resolvedName = customFilename.trim()
        ? customFilename.trim().toLowerCase().endsWith('.pdf')
          ? customFilename.trim()
          : `${customFilename.trim()}.pdf`
        : buildSafePdfFilename(formData.personal.fullName);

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

      {/* STAGE 1: FRESH 20-TEMPLATE GALLERY + OPTIONAL RECENT USE RESUME PANEL */}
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

      {/* STAGE 2: FULL DEMO PREVIEW + BACK / USE THIS TEMPLATE -> PROFESSION & CV LANGUAGE SETUP */}
      {view === 'template-preview' && (
        <div
          data-testid="cv-template-preview-stage"
          className="cv-maker-panel-enter scroll-mt-24 space-y-6 rounded-2xl border border-[#e6e2d8] bg-gradient-to-b from-[#fbfaf7] to-[#f4f1ea] p-4 shadow-sm sm:p-6"
        >
          {!templateConfirmed ? (
            <>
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
                  onClick={() => {
                    setActiveDraftId((prev) => prev ?? createCvDraftId());
                    setHasCustomTemplateChoice(true);
                    setTemplateConfirmed(true);
                    scrollToWorkspaceTop();
                  }}
                  className="min-h-[48px] flex-1 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 whitespace-nowrap sm:flex-initial"
                >
                  {t.tool.useThisTemplate}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="mx-auto max-w-3xl rounded-2xl border border-[#e6e2d8] bg-white p-5 shadow-sm sm:p-6">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                    {t.tool.setupTitle}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm">{t.tool.setupSubtitle}</p>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="cv-profession-select"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      {t.tool.professionLabel}
                    </label>
                    <select
                      id="cv-profession-select"
                      value={formData.professionId}
                      onChange={(e) => selectProfession(e.target.value, true)}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-brand-500 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-brand-700 focus:outline-none"
                    >
                      {professionOptions.map((preset) => (
                        <option key={preset.id} value={preset.id}>
                          {preset.title} — {preset.categoryLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cv-language-select"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      {t.tool.cvLanguageLabel}
                    </label>
                    <select
                      id="cv-language-select"
                      value={activeCvLanguage}
                      onChange={(e) => selectCvLanguage(e.target.value as AppLocale)}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-brand-600 focus:outline-none"
                    >
                      {CV_OUTPUT_LOCALES.map((langCode) => (
                        <option key={langCode} value={langCode}>
                          {t.tool.cvLanguageOptions[langCode]}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1.5 text-xs text-slate-600">{t.tool.cvLanguageHint}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setTemplateConfirmed(false);
                      scrollToWorkspaceTop();
                    }}
                    className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap"
                  >
                    {t.tool.backToGallery}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditorView('personal')}
                    className="min-h-[48px] rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 whitespace-nowrap"
                  >
                    {t.tool.startEditingButton}
                  </button>
                </div>
              </div>

              <div className="mx-auto max-w-4xl">
                <CvLivePreview
                  data={formData}
                  template={activeTemplate}
                  pageSize={pageSize}
                  maxWidthClass="max-w-[740px]"
                />
              </div>
            </>
          )}
        </div>
      )}

      {/* STAGE 3: LIVE EDITOR (TOP = LIVE CV PREVIEW, BOTTOM = STEP-BY-STEP EDIT PANEL + EXPORT CV) */}
      {view === 'editor' && (
        <div className="cv-maker-panel-enter space-y-6">
          <div className="cv-maker-glass rounded-2xl border border-[#e6e2d8] p-3.5 sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleStartNewCv}
                  className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap"
                >
                  {t.tool.startNewCv}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setView('template-preview');
                    setTemplateConfirmed(true);
                    scrollToWorkspaceTop();
                  }}
                  className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap"
                >
                  {t.tool.changeTemplateOrRole}
                </button>
                <span className="text-xs font-medium text-slate-600">{saveNotice}</span>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
                <div className="min-w-0">
                  <label htmlFor="cv-editor-language-select" className="sr-only">
                    {t.tool.cvLanguageLabel}
                  </label>
                  <select
                    id="cv-editor-language-select"
                    value={activeCvLanguage}
                    onChange={(e) => selectCvLanguage(e.target.value as AppLocale)}
                    className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-brand-600 focus:outline-none lg:w-auto"
                  >
                    {CV_OUTPUT_LOCALES.map((langCode) => (
                      <option key={langCode} value={langCode}>
                        {t.tool.editorCvLanguagePrefix}
                        {t.tool.cvLanguageOptions[langCode]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="cv-editor-profession-select" className="sr-only">
                    {t.tool.professionLabel}
                  </label>
                  <select
                    id="cv-editor-profession-select"
                    value={formData.professionId}
                    onChange={(e) => selectProfession(e.target.value, false)}
                    className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-brand-600 focus:outline-none lg:w-auto"
                  >
                    {professionOptions.map((preset) => (
                      <option key={preset.id} value={preset.id}>
                        {t.tool.editorProfessionPrefix}
                        {preset.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="cv-editor-template-select" className="sr-only">
                    {t.tool.editorTemplatePrefix}
                  </label>
                  <select
                    id="cv-editor-template-select"
                    value={formData.templateId}
                    onChange={(e) => selectTemplate(e.target.value)}
                    className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-brand-600 focus:outline-none lg:w-auto"
                  >
                    {CV_TEMPLATES.map((tpl) => {
                      const tplMeta = t.templates[tpl.id] ?? tpl;
                      return (
                        <option key={tpl.id} value={tpl.id}>
                          {t.tool.editorTemplatePrefix}
                          {tplMeta.name} ({tplMeta.badge})
                        </option>
                      );
                    })}
                  </select>
                </div>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    {t.tool.resetDraft}
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleResetDraft}
                      className="min-h-[44px] rounded-xl bg-red-700 px-3 py-2 text-xs font-semibold text-white hover:bg-red-800 whitespace-nowrap"
                    >
                      {t.tool.confirmReset}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                    >
                      {t.tool.cancel}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* TOP: LIVE CV PREVIEW */}
          <section
            data-testid="cv-preview-pane"
            aria-label={t.tool.livePreviewTitle}
            className="min-w-0 max-w-full scroll-mt-24 rounded-2xl border border-[#e6e2d8] bg-white p-3.5 shadow-sm sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                  {t.tool.livePreviewTitle}
                </h2>
                <p className="text-xs text-slate-600">
                  {activeTemplateMeta.name} <span aria-hidden="true">·</span>{' '}
                  {activePresetInSiteLang.title} <span aria-hidden="true">·</span>{' '}
                  {t.tool.realTimeSyncLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewExpanded((prev) => !prev)}
                className="min-h-[44px] rounded-xl border border-slate-200 bg-[#faf8f5] px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-slate-300"
              >
                {previewExpanded ? t.tool.compactPreview : t.tool.expandPreview}
              </button>
            </div>

            <div
              className={
                previewExpanded
                  ? 'mx-auto max-w-3xl'
                  : 'mx-auto max-h-[380px] max-w-3xl overflow-y-auto sm:max-h-[480px]'
              }
            >
              <CvLivePreview data={formData} template={activeTemplate} pageSize={pageSize} />
            </div>
          </section>

          {/* BOTTOM: STEP-BY-STEP EDIT PANEL */}
          <CvEditorPanel
            activeSection={activeSection}
            onSelectSection={setActiveSection}
            formData={formData}
            activePreset={activePresetInCvLang}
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
            onRestoreDemoPhoto={restoreDemoPhoto}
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

      {/* STAGE 4: DISTRACTION-FREE COMPLETED CV PREVIEW + PAGE SETUP & DOWNLOAD PDF BELOW */}
      {view === 'export' && (
        <div data-testid="cv-export-stage" className="cv-maker-panel-enter scroll-mt-24 space-y-6">
          <div
            data-cv-no-print="true"
            className="flex flex-wrap items-center justify-between gap-2.5"
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openEditorView(activeSection)}
                className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50"
              >
                {t.tool.backToEditor}
              </button>
              <button
                type="button"
                onClick={handleStartNewCv}
                className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400 hover:bg-slate-50"
              >
                {t.tool.startNewCv}
              </button>
            </div>
            <span className="text-xs font-medium text-slate-600">{saveNotice}</span>
          </div>

          <div className="mx-auto max-w-4xl space-y-6">
            {/* Completed Full CV Preview Canvas */}
            <div
              data-cv-print-sheet="true"
              className="min-w-0 rounded-2xl border border-[#e6e2d8] bg-[#f4f1ea] p-4 shadow-inner sm:p-8"
            >
              <CvLivePreview
                data={formData}
                template={activeTemplate}
                pageSize={pageSize}
                maxWidthClass="max-w-[740px]"
              />
            </div>

            {/* Page Setup (A4 / Letter / Legal) & Download Button Below the Final CV */}
            <section
              data-cv-no-print="true"
              className="cv-maker-glass mx-auto max-w-[740px] rounded-2xl border border-[#e6e2d8] p-5 shadow-sm sm:p-6"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                {t.tool.exportStageTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">{t.tool.exportStageSubtitle}</p>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  {t.tool.pageSetupLabel}
                </p>
                <div
                  role="group"
                  aria-label={t.tool.pageSetupLabel}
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
                onClick={handleDownloadPdf}
                disabled={isExporting}
                className="mt-5 min-h-[52px] w-full rounded-xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60"
              >
                {isExporting ? t.tool.generatingPdf : t.tool.downloadPdf}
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
                    {exportStatus.pageSize} <span aria-hidden="true">·</span>{' '}
                    {exportStatus.pageCount}{' '}
                    {exportStatus.pageCount === 1 ? t.tool.pageSingular : t.tool.pagePlural}{' '}
                    <span aria-hidden="true">·</span> {formatBytes(exportStatus.outputSize)}
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
