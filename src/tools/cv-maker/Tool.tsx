/**
 * Interactive 4-Stage Free CV Builder Studio.
 * - Page 1 (gallery): 20-template grid displaying full Electrician demo CVs (no profession dropdown)
 * - Page 2 (template-preview): Enlarged selected template + "Use This Template" + Profession dropdown
 * - Page 3 (editor): Top live CV preview + bottom structured Edit Panel ending with "Explore CV"
 * - Page 4 (export): Distraction-free final CV preview + A4/Letter/Legal selector + "Download PDF"
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { triggerBlobDownload } from '../../lib/download-blob';
import { formatBytes } from '../../lib/format-bytes';
import { validateSingleFile } from '../../platform/security/file-policy';
import CvEditorPanel from './components/CvEditorPanel';
import CvLivePreview from './components/CvLivePreview';
import TemplateThumbnail, {
  type TemplateThumbnailDemoPerson,
} from './components/TemplateThumbnail';
import {
  renderLocalAssetUrlToJpegBytes,
  resolvePortraitDisplaySrc,
} from './components/demo-portraits';
import {
  BLANK_PROFESSION_PRESET,
  PROFESSION_PRESETS,
  createCvFormFromPreset,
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
import { clearCvDraft, dataUrlToImageBytes, loadCvDraft, saveCvDraft } from './storage';
import type {
  CvEditorSectionId,
  CvEducationItem,
  CvExperienceItem,
  CvFormData,
  CvPageSize,
  CvTemplateCategory,
  CvWorkspaceView,
} from './types';

const TEMPLATE_CATEGORIES: readonly { id: CvTemplateCategory; label: string }[] = [
  { id: 'all', label: 'All (20)' },
  { id: 'ats', label: 'ATS & Classic' },
  { id: 'sidebar', label: 'Sidebar' },
  { id: 'creative', label: 'Creative' },
  { id: 'technical', label: 'Trades & Tech' },
  { id: 'minimal', label: 'Minimal' },
];

const PAGE_SIZE_OPTIONS: readonly { id: CvPageSize; label: string; dimensions: string }[] = [
  { id: 'A4', label: 'A4', dimensions: '210 × 297 mm' },
  { id: 'Letter', label: 'Letter', dimensions: '8.5 × 11 in' },
  { id: 'Legal', label: 'Legal', dimensions: '8.5 × 14 in' },
];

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
  const [view, setView] = useState<CvWorkspaceView>('gallery');
  const [templateConfirmed, setTemplateConfirmed] = useState(false);
  const [activeSection, setActiveSection] = useState<CvEditorSectionId>('personal');
  const [templateCategory, setTemplateCategory] = useState<CvTemplateCategory>('all');
  const [pageSize, setPageSize] = useState<CvPageSize>('A4');
  const [hasCustomTemplateChoice, setHasCustomTemplateChoice] = useState(false);
  const [formData, setFormData] = useState<CvFormData>(() =>
    createCvFormFromPreset('electrician', 'obsidian-rail'),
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
  const [saveNotice, setSaveNotice] = useState('Auto-saves locally in browser');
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

  // Restore saved LocalStorage draft after mount without hydration mismatch.
  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const saved = loadCvDraft();
      if (saved) {
        setFormData(saved.formData);
        setView(saved.view);
        setTemplateConfirmed(saved.templateConfirmed);
        setActiveSection(saved.activeSection);
        setPageSize(saved.pageSize);
        setHasCustomTemplateChoice(saved.hasCustomTemplateChoice);
        setCustomFilename(saved.customFilename);
        const recoveredPhoto = dataUrlToImageBytes(saved.formData.personal.photoDataUrl);
        if (recoveredPhoto) {
          setPhotoBytes(recoveredPhoto.bytes);
        }
        setSaveNotice('Restored saved draft');
      }

      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        if (params.get('autostart') === '1') {
          setView('editor');
          setTemplateConfirmed(true);
        }
      }

      setDraftHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist every edit smoothly to LocalStorage after initial hydration.
  useEffect(() => {
    if (!draftHydrated) return;
    const savedOk = saveCvDraft({
      view,
      templateConfirmed,
      activeSection,
      pageSize,
      hasCustomTemplateChoice,
      customFilename,
      formData,
    });
    if (!savedOk) return;
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        setSaveNotice('Saved locally');
      }
    });
    return () => {
      cancelled = true;
    };
  }, [
    activeSection,
    customFilename,
    draftHydrated,
    formData,
    hasCustomTemplateChoice,
    pageSize,
    templateConfirmed,
    view,
  ]);

  const activeTemplate = useMemo(() => getTemplateById(formData.templateId), [formData.templateId]);
  const activePreset = useMemo(
    () => getProfessionPresetById(formData.professionId),
    [formData.professionId],
  );

  // Page 1 gallery always renders complete Electrician demo CV inside all 20 templates.
  const galleryElectricianDemo = useMemo<TemplateThumbnailDemoPerson>(() => {
    const elec = getProfessionPresetById('electrician');
    return {
      name: elec.demoName,
      role: elec.headline,
      email: elec.demoEmail,
      phone: elec.demoPhone,
      location: elec.demoLocation,
      summary: elec.summary,
      work: `${elec.experiences[0]?.company ?? 'VoltCore Electrical'} · ${elec.experiences[0]?.startDate ?? 'Jan 2021'}`,
      school: elec.educations[0]?.degree ?? 'Level 3 Electrotechnical',
      skills: elec.skills.slice(0, 3),
      hobbies: elec.hobbies.slice(0, 3),
      portraitKey: elec.demoPortraitKey,
    };
  }, []);

  const filteredTemplates = useMemo(() => {
    return templateCategory === 'all'
      ? CV_TEMPLATES
      : CV_TEMPLATES.filter((t) => t.category === templateCategory);
  }, [templateCategory]);

  const currentPortraitSrc = resolvePortraitDisplaySrc(
    formData.personal.photoDataUrl,
    activePreset.demoPortraitKey,
  );

  const scrollToWorkspaceTop = useCallback(() => {
    if (typeof window !== 'undefined' && workspaceRef.current) {
      workspaceRef.current.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  const handleGalleryCardSelect = useCallback(
    (templateId: string) => {
      setFormData((prev) => ({ ...prev, templateId }));
      setHasCustomTemplateChoice(true);
      setTemplateConfirmed(false);
      setExportStatus(null);
      setErrorMessage(null);
      setView('template-preview');
      scrollToWorkspaceTop();
    },
    [scrollToWorkspaceTop],
  );

  const openEditorView = useCallback(
    (section?: CvEditorSectionId) => {
      setErrorMessage(null);
      setTemplateConfirmed(true);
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
    setView('export');
    scrollToWorkspaceTop();
  }, [scrollToWorkspaceTop]);

  const selectTemplate = useCallback((templateId: string) => {
    setFormData((prev) => ({ ...prev, templateId }));
    setHasCustomTemplateChoice(true);
    setExportStatus(null);
    setErrorMessage(null);
  }, []);

  const selectProfession = useCallback((professionId: string, replaceAllDemo = false) => {
    setFormData((prev) => {
      const fresh = createCvFormFromPreset(professionId, prev.templateId);
      if (replaceAllDemo) {
        return {
          ...fresh,
          templateId: prev.templateId,
        };
      }
      const currentPreset = getProfessionPresetById(prev.professionId);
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
        personal: {
          ...fresh.personal,
          fullName: isDefaultName ? fresh.personal.fullName : prev.personal.fullName,
          email: isDefaultEmail ? fresh.personal.email : prev.personal.email,
          phone: isDefaultPhone ? fresh.personal.phone : prev.personal.phone,
          website: isDefaultWebsite ? fresh.personal.website : prev.personal.website,
          photoDataUrl: isUploadedPhoto ? prev.personal.photoDataUrl : fresh.personal.photoDataUrl,
        },
      };
    });
    setExportStatus(null);
    setErrorMessage(null);
  }, []);

  const handleResetDraft = useCallback(() => {
    clearCvDraft();
    setPhotoBytes(undefined);
    setHasCustomTemplateChoice(false);
    setCustomFilename('');
    setExportStatus(null);
    setErrorMessage(null);
    setConfirmReset(false);
    setFormData((prev) => createCvFormFromPreset(prev.professionId, prev.templateId));
    setSaveNotice('Draft reset to role sample');
  }, []);

  const handlePhotoUpload = useCallback(async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const policyCheck = validateSingleFile(file, 'image');
    if (!policyCheck.ok) {
      setErrorMessage(policyCheck.violations[0]?.message ?? 'Invalid photo file.');
      return;
    }
    const check = validateProfilePhotoFile(file);
    if (!check.valid) {
      setErrorMessage(check.reason ?? 'Invalid photo file.');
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
      setErrorMessage(err instanceof Error ? err.message : 'Could not process portrait photo.');
    }
  }, []);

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
      personal: { ...prev.personal, photoDataUrl: `demo:${activePreset.demoPortraitKey}` },
    }));
  }, [activePreset.demoPortraitKey]);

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
        endDate: 'Present',
        highlights: [''],
      };
      return { ...prev, experiences: [...prev.experiences, nextItem] };
    });
  }, []);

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
      setErrorMessage(validation.reason ?? 'Please check your CV details before exporting.');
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
            activePreset.demoPortraitKey,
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
      setErrorMessage(err instanceof Error ? err.message : 'PDF generation failed unexpectedly.');
    } finally {
      setIsExporting(false);
    }
  }, [
    activePreset.demoPortraitKey,
    activeTemplate,
    customFilename,
    formData,
    pageSize,
    photoBytes,
  ]);

  return (
    <div ref={workspaceRef} className="mx-auto max-w-7xl scroll-mt-24 px-4 py-6 sm:px-6 lg:py-8">
      {errorMessage && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      )}

      {/* PAGE 1: 20-TEMPLATE GALLERY WITH FULL ELECTRICIAN DEMO DATA (NO PROFESSION DROPDOWN) */}
      {view === 'gallery' && (
        <div className="cv-maker-panel-enter space-y-6 rounded-2xl border border-[#e6e2d8] bg-gradient-to-b from-[#fbfaf7] to-[#f4f1ea] p-4 shadow-sm sm:p-6 lg:p-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                1. Browse 20 Ready-Made CV Templates
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Every template previews a complete Electrician demo CV with photo, contact info,
                summary, work experience, education, skills, and hobbies. Tap any template to view
                and customize.
              </p>
            </div>
            <span className="shrink-0 text-xs font-medium text-slate-600">{saveNotice}</span>
          </div>

          <div
            className="flex gap-1.5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Template style categories"
          >
            {TEMPLATE_CATEGORIES.map((cat) => {
              const isActive = templateCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTemplateCategory(cat.id)}
                  className={`min-h-[44px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-[#e6e2d8] bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4">
            {filteredTemplates.map((template) => {
              const isSelected = template.id === formData.templateId;
              return (
                <button
                  key={template.id}
                  type="button"
                  data-testid="cv-template-card"
                  aria-pressed={isSelected}
                  onClick={() => handleGalleryCardSelect(template.id)}
                  className={`cv-maker-template-card group flex flex-col rounded-xl border bg-white p-2.5 text-left sm:p-3 ${
                    isSelected
                      ? 'border-brand-600 ring-2 ring-brand-600/20 shadow-sm'
                      : 'border-[#e6e2d8] hover:border-slate-300'
                  }`}
                >
                  <TemplateThumbnail template={template} demoPerson={galleryElectricianDemo} />
                  <div className="mt-2.5 w-full min-w-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                        {template.name}
                      </span>
                      <span className="shrink-0 text-[11px] font-semibold text-brand-700">
                        Preview →
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-slate-600">
                      {template.badge} <span aria-hidden="true">·</span> {template.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* PAGE 2: ENLARGED TEMPLATE PREVIEW + "USE THIS TEMPLATE" + DYNAMIC PROFESSION DROPDOWN */}
      {view === 'template-preview' && (
        <div
          data-testid="cv-template-preview-stage"
          className="cv-maker-panel-enter scroll-mt-24 space-y-6 rounded-2xl border border-[#e6e2d8] bg-gradient-to-b from-[#fbfaf7] to-[#f4f1ea] p-4 shadow-sm sm:p-6"
        >
          <div className="cv-maker-glass rounded-2xl border border-[#e6e2d8] p-4 sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setView('gallery');
                    scrollToWorkspaceTop();
                  }}
                  className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap"
                >
                  ← Back to 20 Templates
                </button>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                    {activeTemplate.name}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {activeTemplate.badge} <span aria-hidden="true">·</span>{' '}
                    {activeTemplate.tagline}
                  </p>
                </div>
              </div>

              {!templateConfirmed ? (
                <button
                  type="button"
                  onClick={() => setTemplateConfirmed(true)}
                  className="min-h-[48px] rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 whitespace-nowrap"
                >
                  Use This Template
                </button>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <div className="min-w-0 sm:min-w-[260px]">
                    <label
                      htmlFor="cv-profession-select"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Profession
                    </label>
                    <select
                      id="cv-profession-select"
                      value={formData.professionId}
                      onChange={(e) => selectProfession(e.target.value, true)}
                      className="mt-1 min-h-[44px] w-full rounded-xl border border-brand-500 bg-white px-3.5 py-2 text-sm font-semibold text-slate-900 focus:border-brand-700 focus:outline-none"
                    >
                      {[...PROFESSION_PRESETS, BLANK_PROFESSION_PRESET].map((preset) => (
                        <option key={preset.id} value={preset.id}>
                          {preset.title} — {preset.categoryLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEditorView('personal')}
                    className="min-h-[48px] rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 whitespace-nowrap"
                  >
                    Start Editing CV →
                  </button>
                </div>
              )}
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
        </div>
      )}

      {/* PAGE 3: LIVE EDITOR (TOP = LIVE CV PREVIEW, BOTTOM = STRUCTURED EDIT PANEL + "EXPLORE CV") */}
      {view === 'editor' && (
        <div className="cv-maker-panel-enter space-y-6">
          {/* Compact Top Studio Controls */}
          <div className="cv-maker-glass rounded-2xl border border-[#e6e2d8] p-3.5 sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setView('template-preview');
                    scrollToWorkspaceTop();
                  }}
                  className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap"
                >
                  ← Change Template / Role
                </button>
                <span className="text-xs font-medium text-slate-600">{saveNotice}</span>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
                <div className="min-w-0">
                  <label htmlFor="cv-editor-profession-select" className="sr-only">
                    Profession
                  </label>
                  <select
                    id="cv-editor-profession-select"
                    value={formData.professionId}
                    onChange={(e) => selectProfession(e.target.value, false)}
                    className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-brand-600 focus:outline-none lg:w-auto"
                  >
                    {[...PROFESSION_PRESETS, BLANK_PROFESSION_PRESET].map((preset) => (
                      <option key={preset.id} value={preset.id}>
                        Profession: {preset.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label htmlFor="cv-editor-template-select" className="sr-only">
                    Active CV Template
                  </label>
                  <select
                    id="cv-editor-template-select"
                    value={formData.templateId}
                    onChange={(e) => selectTemplate(e.target.value)}
                    className="min-h-[44px] w-full max-w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-brand-600 focus:outline-none lg:w-auto"
                  >
                    {CV_TEMPLATES.map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        Template: {tpl.name} ({tpl.badge})
                      </option>
                    ))}
                  </select>
                </div>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Reset Draft
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleResetDraft}
                      className="min-h-[44px] rounded-xl bg-red-700 px-3 py-2 text-xs font-semibold text-white hover:bg-red-800 whitespace-nowrap"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* TOP: LIVE CV PREVIEW (updates live with every edit) */}
          <section
            data-testid="cv-preview-pane"
            aria-label="Live CV Preview"
            className="min-w-0 max-w-full scroll-mt-24 rounded-2xl border border-[#e6e2d8] bg-white p-3.5 shadow-sm sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900 sm:text-base">
                  Live CV Preview
                </h2>
                <p className="text-xs text-slate-600">
                  {activeTemplate.name} <span aria-hidden="true">·</span> {activePreset.title}{' '}
                  <span aria-hidden="true">·</span> Real-time sync
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewExpanded((prev) => !prev)}
                className="min-h-[44px] rounded-xl border border-slate-200 bg-[#faf8f5] px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-slate-300"
              >
                {previewExpanded ? 'Compact Preview Height' : 'Expand Full Sheet'}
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

          {/* BOTTOM: EDIT PANEL (Name, Photo, Summary, Experience, Education, Skills, Hobby + Explore CV) */}
          <CvEditorPanel
            activeSection={activeSection}
            onSelectSection={setActiveSection}
            formData={formData}
            activePreset={activePreset}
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

      {/* PAGE 4: DISTRACTION-FREE FINAL CV PREVIEW + PAGE SIZE SELECTOR (A4, LETTER, LEGAL) + DOWNLOAD PDF */}
      {view === 'export' && (
        <div data-testid="cv-export-stage" className="cv-maker-panel-enter scroll-mt-24 space-y-5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => openEditorView(activeSection)}
              className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50"
            >
              ← Back to Editor
            </button>
            <span className="text-xs font-medium text-slate-600">{saveNotice}</span>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            {/* Completed CV Preview Canvas */}
            <div className="min-w-0 rounded-2xl border border-[#e6e2d8] bg-[#f4f1ea] p-4 shadow-inner sm:p-8">
              <CvLivePreview
                data={formData}
                template={activeTemplate}
                pageSize={pageSize}
                maxWidthClass="max-w-[700px]"
              />
            </div>

            {/* Clean Export Dock (Page Size + Download PDF) */}
            <aside className="cv-maker-glass min-w-0 rounded-2xl border border-[#e6e2d8] p-5 lg:sticky lg:top-20">
              <h2 className="font-display text-lg font-bold text-slate-900">Ready to Download</h2>
              <p className="mt-1 text-xs text-slate-600">
                Select paper size and export your finished CV as a text-selectable PDF locally.
              </p>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Page Size
                </p>
                <div
                  role="group"
                  aria-label="PDF page size"
                  className="mt-2 grid grid-cols-3 gap-2"
                >
                  {PAGE_SIZE_OPTIONS.map((opt) => {
                    const isSelected = pageSize === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-testid="cv-page-size-option"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setPageSize(opt.id);
                          setExportStatus(null);
                        }}
                        className={`flex min-h-[48px] flex-col items-center justify-center rounded-xl border px-2 py-2 text-center ${
                          isSelected
                            ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                            : 'border-slate-300 bg-white text-slate-800 hover:border-brand-500'
                        }`}
                      >
                        <span className="text-xs font-bold">{opt.label}</span>
                        <span
                          className={`text-[10px] tabular-nums ${isSelected ? 'text-white/90' : 'text-slate-600'}`}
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
                  PDF Filename (Optional)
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
                className="mt-5 min-h-[48px] w-full rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60"
              >
                {isExporting ? 'Generating PDF...' : 'Download PDF'}
              </button>

              {exportStatus && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-3.5 text-xs text-teal-900"
                >
                  <p className="font-bold">Downloaded: {exportStatus.fileName}</p>
                  <p className="mt-0.5 tabular-nums">
                    {exportStatus.pageSize} <span aria-hidden="true">·</span>{' '}
                    {exportStatus.pageCount} {exportStatus.pageCount === 1 ? 'page' : 'pages'}{' '}
                    <span aria-hidden="true">·</span> {formatBytes(exportStatus.outputSize)}
                  </p>
                </div>
              )}
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}
