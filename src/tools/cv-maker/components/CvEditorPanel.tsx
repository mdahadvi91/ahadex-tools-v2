/**
 * Bottom Live Edit Panel for AHADEX CV Builder (Stage 3).
 * Provides touch-friendly structured step-by-step editing for Name & Contact, Photo, Summary,
 * Work Experience, Education, Skills/Licenses, and Hobbies, ending with "Export CV".
 */

import type { ChangeEvent, RefObject } from 'react';
import { useLocale } from '../../../i18n/context';
import {
  MAX_EDUCATION_ITEMS,
  MAX_EXPERIENCE_ITEMS,
  MAX_HOBBIES_COUNT,
  MAX_SKILLS_COUNT,
} from '../engine/validation';
import { CV_MAKER_TRANSLATIONS } from '../translations';
import type {
  CvEditorSectionId,
  CvEducationItem,
  CvExperienceItem,
  CvFormData,
  ProfessionPreset,
} from '../types';

export interface EditorSectionMeta {
  readonly id: CvEditorSectionId;
  readonly label: string;
  readonly shortLabel: string;
}

export const EDITOR_SECTIONS: readonly EditorSectionMeta[] = [
  { id: 'personal', label: '1. Name & Photo', shortLabel: 'Name & Photo' },
  { id: 'summary', label: '2. Summary', shortLabel: 'Summary' },
  { id: 'experience', label: '3. Experience', shortLabel: 'Experience' },
  { id: 'education', label: '4. Education', shortLabel: 'Education' },
  { id: 'skills', label: '5. Skills', shortLabel: 'Skills' },
  { id: 'hobbies', label: '6. Hobby', shortLabel: 'Hobby' },
];

const SECTION_ORDER: readonly CvEditorSectionId[] = [
  'personal',
  'summary',
  'experience',
  'education',
  'skills',
  'hobbies',
];

function formatText(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}

interface CvEditorPanelProps {
  readonly activeSection: CvEditorSectionId;
  readonly onSelectSection: (section: CvEditorSectionId) => void;
  readonly formData: CvFormData;
  readonly activePreset: ProfessionPreset;
  readonly currentPortraitSrc: string | null;
  readonly photoInputRef: RefObject<HTMLInputElement | null>;
  readonly newSkill: string;
  readonly onNewSkillChange: (val: string) => void;
  readonly onAddSkill: () => void;
  readonly onRemoveSkill: (skill: string) => void;
  readonly newHobby: string;
  readonly onNewHobbyChange: (val: string) => void;
  readonly onAddHobby: (customHobby?: string) => void;
  readonly onRemoveHobby: (hobby: string) => void;
  readonly newLanguage: string;
  readonly onNewLanguageChange: (val: string) => void;
  readonly onAddLanguage: () => void;
  readonly onRemoveLanguage: (lang: string) => void;
  readonly newCertification: string;
  readonly onNewCertificationChange: (val: string) => void;
  readonly onAddCertification: () => void;
  readonly onRemoveCertification: (cert: string) => void;
  readonly onPersonalFieldChange: (
    field: 'fullName' | 'headline' | 'email' | 'phone' | 'location' | 'website',
    value: string,
  ) => void;
  readonly onSummaryChange: (summary: string) => void;
  readonly onPhotoUpload: (files: FileList | null) => void;
  readonly onRemovePhoto: () => void;
  readonly onRestoreDemoPhoto: () => void;
  readonly onAddExperience: () => void;
  readonly onUpdateExperience: (id: string, patch: Partial<CvExperienceItem>) => void;
  readonly onRemoveExperience: (id: string) => void;
  readonly onAddExperienceBullet: (expId: string) => void;
  readonly onUpdateExperienceBullet: (expId: string, bulletIdx: number, text: string) => void;
  readonly onRemoveExperienceBullet: (expId: string, bulletIdx: number) => void;
  readonly onAddEducation: () => void;
  readonly onUpdateEducation: (id: string, patch: Partial<CvEducationItem>) => void;
  readonly onRemoveEducation: (id: string) => void;
  readonly onExploreCv: () => void;
}

export default function CvEditorPanel({
  activeSection,
  onSelectSection,
  formData,
  activePreset,
  currentPortraitSrc,
  photoInputRef,
  newSkill,
  onNewSkillChange,
  onAddSkill,
  onRemoveSkill,
  newHobby,
  onNewHobbyChange,
  onAddHobby,
  onRemoveHobby,
  newLanguage,
  onNewLanguageChange,
  onAddLanguage,
  onRemoveLanguage,
  newCertification,
  onNewCertificationChange,
  onAddCertification,
  onRemoveCertification,
  onPersonalFieldChange,
  onSummaryChange,
  onPhotoUpload,
  onRemovePhoto,
  onRestoreDemoPhoto,
  onAddExperience,
  onUpdateExperience,
  onRemoveExperience,
  onAddExperienceBullet,
  onUpdateExperienceBullet,
  onRemoveExperienceBullet,
  onAddEducation,
  onUpdateEducation,
  onRemoveEducation,
  onExploreCv,
}: CvEditorPanelProps) {
  const { locale } = useLocale();
  const eT = CV_MAKER_TRANSLATIONS[locale].editor;
  const currentSectionIndex = SECTION_ORDER.indexOf(activeSection);
  const nextSectionId =
    currentSectionIndex >= 0 && currentSectionIndex < SECTION_ORDER.length - 1
      ? SECTION_ORDER[currentSectionIndex + 1]
      : null;

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    onPhotoUpload(e.target.files);
  };

  return (
    <div
      data-testid="cv-editor-panel"
      className="min-w-0 max-w-full rounded-2xl border border-[#e6e2d8] bg-[#faf8f5] p-4 shadow-sm sm:p-6"
    >
      {/* Section Switcher Tabs */}
      <div
        className="mb-5 flex gap-1.5 overflow-x-auto pb-1.5"
        role="tablist"
        aria-label={eT.tablistAria}
      >
        {SECTION_ORDER.map((sectionId) => {
          const isActive = activeSection === sectionId;
          const meta = eT.sections[sectionId];
          return (
            <button
              key={sectionId}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectSection(sectionId)}
              className={`min-h-[44px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                  : 'border-[#e6e2d8] bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              <span className="sm:hidden">{meta.shortLabel}</span>
              <span className="hidden sm:inline">{meta.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: NAME, CONTACT & PHOTO */}
      {activeSection === 'personal' && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              {eT.personalTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">{eT.personalSubtitle}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="cv-full-name" className="block text-sm font-semibold text-slate-800">
                {eT.fullNameLabel}
              </label>
              <input
                id="cv-full-name"
                type="text"
                value={formData.personal.fullName}
                onChange={(e) => onPersonalFieldChange('fullName', e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                placeholder={eT.fullNamePlaceholder}
              />
            </div>
            <div>
              <label htmlFor="cv-headline" className="block text-sm font-semibold text-slate-800">
                {eT.headlineLabel}
              </label>
              <input
                id="cv-headline"
                type="text"
                value={formData.personal.headline}
                onChange={(e) => onPersonalFieldChange('headline', e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                placeholder={eT.headlinePlaceholder}
              />
            </div>
            <div>
              <label htmlFor="cv-email" className="block text-sm font-semibold text-slate-800">
                {eT.emailLabel}
              </label>
              <input
                id="cv-email"
                type="email"
                value={formData.personal.email}
                onChange={(e) => onPersonalFieldChange('email', e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="cv-phone" className="block text-sm font-semibold text-slate-800">
                {eT.phoneLabel}
              </label>
              <input
                id="cv-phone"
                type="tel"
                value={formData.personal.phone}
                onChange={(e) => onPersonalFieldChange('phone', e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="cv-location" className="block text-sm font-semibold text-slate-800">
                {eT.locationLabel}
              </label>
              <input
                id="cv-location"
                type="text"
                value={formData.personal.location}
                onChange={(e) => onPersonalFieldChange('location', e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>
            <div>
              <label htmlFor="cv-website" className="block text-sm font-semibold text-slate-800">
                {eT.websiteLabel}
              </label>
              <input
                id="cv-website"
                type="text"
                value={formData.personal.website}
                onChange={(e) => onPersonalFieldChange('website', e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 sm:p-5">
            <p className="text-sm font-bold text-slate-900">{eT.photoTitle}</p>
            <p className="mt-1 text-xs text-slate-600">{eT.photoHelp}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {currentPortraitSrc ? (
                <img
                  src={currentPortraitSrc}
                  alt={formData.personal.fullName || eT.fullNamePlaceholder}
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 rounded-full border-2 border-brand-600 object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-slate-300 bg-slate-50 text-xs font-medium text-slate-600">
                  {eT.noPhoto}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                <label
                  htmlFor="cv-photo-input"
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {eT.uploadPhoto}
                </label>
                <input
                  id="cv-photo-input"
                  ref={photoInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  className="sr-only"
                />

                {currentPortraitSrc ? (
                  <button
                    type="button"
                    onClick={onRemovePhoto}
                    className="min-h-[44px] rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    {eT.removePhoto}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onRestoreDemoPhoto}
                    className="min-h-[44px] rounded-xl border border-slate-200 bg-[#faf8f5] px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    {eT.useDemoAvatar}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: SUMMARY */}
      {activeSection === 'summary' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                {eT.summaryTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {formatText(eT.summarySubtitleTemplate, { title: activePreset.title })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSummaryChange(activePreset.summary)}
              className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {formatText(eT.restoreStarterTemplate, { title: activePreset.title })}
            </button>
          </div>

          <div>
            <label
              htmlFor="cv-summary-textarea"
              className="block text-sm font-semibold text-slate-800"
            >
              {eT.summaryFieldLabel}
            </label>
            <textarea
              id="cv-summary-textarea"
              rows={5}
              value={formData.summary}
              onChange={(e) => onSummaryChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900"
              placeholder={eT.summaryPlaceholder}
            />
          </div>

          {activePreset.summarySnippets.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-600">{eT.quickIdeasLabel}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {activePreset.summarySnippets.map((snippet) => (
                  <button
                    key={snippet}
                    type="button"
                    onClick={() =>
                      onSummaryChange(
                        formData.summary.trim() ? `${formData.summary.trim()} ${snippet}` : snippet,
                      )
                    }
                    className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-3.5 py-2 text-start text-xs text-slate-700 hover:border-brand-600 hover:text-brand-700"
                  >
                    + {snippet}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: EXPERIENCE */}
      {activeSection === 'experience' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                {eT.experienceTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">{eT.experienceSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={onAddExperience}
              disabled={formData.experiences.length >= MAX_EXPERIENCE_ITEMS}
              className="min-h-[44px] rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
            >
              {eT.addExperienceBtn}
            </button>
          </div>

          {formData.experiences.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
              {eT.emptyExperience}
            </div>
          ) : (
            <div className="space-y-4">
              {formData.experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-[#e6e2d8] bg-white p-4 shadow-xs sm:p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-600">
                      {eT.positionPrefix}
                      {index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveExperience(exp.id)}
                      className="min-h-[44px] rounded-lg px-2.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      {eT.deleteRole}
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`exp-role-${exp.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {eT.jobTitleLabel}
                      </label>
                      <input
                        id={`exp-role-${exp.id}`}
                        type="text"
                        value={exp.role}
                        onChange={(e) => onUpdateExperience(exp.id, { role: e.target.value })}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`exp-company-${exp.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {eT.companyLabel}
                      </label>
                      <input
                        id={`exp-company-${exp.id}`}
                        type="text"
                        value={exp.company}
                        onChange={(e) => onUpdateExperience(exp.id, { company: e.target.value })}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`exp-location-${exp.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {eT.locationFieldLabel}
                      </label>
                      <input
                        id={`exp-location-${exp.id}`}
                        type="text"
                        value={exp.location}
                        onChange={(e) => onUpdateExperience(exp.id, { location: e.target.value })}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label
                          htmlFor={`exp-start-${exp.id}`}
                          className="block text-xs font-semibold text-slate-700"
                        >
                          {eT.startDateLabel}
                        </label>
                        <input
                          id={`exp-start-${exp.id}`}
                          type="text"
                          value={exp.startDate}
                          onChange={(e) =>
                            onUpdateExperience(exp.id, { startDate: e.target.value })
                          }
                          className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                          placeholder={eT.startDatePlaceholder}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`exp-end-${exp.id}`}
                          className="block text-xs font-semibold text-slate-700"
                        >
                          {eT.endDateLabel}
                        </label>
                        <input
                          id={`exp-end-${exp.id}`}
                          type="text"
                          value={exp.endDate}
                          onChange={(e) => onUpdateExperience(exp.id, { endDate: e.target.value })}
                          className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                          placeholder={eT.endDatePlaceholder}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">
                        {eT.keyDutiesLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddExperienceBullet(exp.id)}
                        className="min-h-[44px] rounded-lg px-2.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                      >
                        {eT.addBulletBtn}
                      </button>
                    </div>
                    {exp.highlights.map((bullet, bIdx) => (
                      <div key={`${exp.id}-bullet-${bIdx}`} className="flex items-center gap-2">
                        <label htmlFor={`exp-b-${exp.id}-${bIdx}`} className="sr-only">
                          {formatText(eT.bulletAriaTemplate, { index: bIdx + 1 })}
                        </label>
                        <input
                          id={`exp-b-${exp.id}-${bIdx}`}
                          type="text"
                          value={bullet}
                          onChange={(e) => onUpdateExperienceBullet(exp.id, bIdx, e.target.value)}
                          className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                          placeholder={eT.bulletPlaceholder}
                        />
                        <button
                          type="button"
                          onClick={() => onRemoveExperienceBullet(exp.id, bIdx)}
                          aria-label={formatText(eT.removeBulletAriaTemplate, { index: bIdx + 1 })}
                          className="min-h-[44px] rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700"
                        >
                          {eT.removeBtn}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: EDUCATION */}
      {activeSection === 'education' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                {eT.educationTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">{eT.educationSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={onAddEducation}
              disabled={formData.educations.length >= MAX_EDUCATION_ITEMS}
              className="min-h-[44px] rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
            >
              {eT.addEducationBtn}
            </button>
          </div>

          {formData.educations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
              {eT.emptyEducation}
            </div>
          ) : (
            <div className="space-y-4">
              {formData.educations.map((edu, index) => (
                <div
                  key={edu.id}
                  data-testid="cv-education-card"
                  className="rounded-xl border border-[#e6e2d8] bg-white p-4 shadow-xs sm:p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-600">
                      {eT.qualificationPrefix}
                      {index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveEducation(edu.id)}
                      className="min-h-[44px] rounded-lg px-2.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      {eT.deleteSchool}
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`edu-degree-${edu.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {eT.degreeLabel}
                      </label>
                      <input
                        id={`edu-degree-${edu.id}`}
                        type="text"
                        value={edu.degree}
                        onChange={(e) => onUpdateEducation(edu.id, { degree: e.target.value })}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`edu-school-${edu.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {eT.schoolLabel}
                      </label>
                      <input
                        id={`edu-school-${edu.id}`}
                        type="text"
                        value={edu.school}
                        onChange={(e) => onUpdateEducation(edu.id, { school: e.target.value })}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`edu-location-${edu.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {eT.locationFieldLabel}
                      </label>
                      <input
                        id={`edu-location-${edu.id}`}
                        type="text"
                        value={edu.location}
                        onChange={(e) => onUpdateEducation(edu.id, { location: e.target.value })}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`edu-year-${edu.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {eT.graduationYearLabel}
                      </label>
                      <input
                        id={`edu-year-${edu.id}`}
                        type="text"
                        value={edu.graduationYear}
                        onChange={(e) =>
                          onUpdateEducation(edu.id, { graduationYear: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                        placeholder={eT.graduationYearPlaceholder}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor={`edu-details-${edu.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {eT.eduDetailsLabel}
                      </label>
                      <input
                        id={`edu-details-${edu.id}`}
                        type="text"
                        value={edu.details}
                        onChange={(e) => onUpdateEducation(edu.id, { details: e.target.value })}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 5: SKILLS, LANGUAGES & CERTIFICATIONS */}
      {activeSection === 'skills' && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              {eT.skillsTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">{eT.skillsSubtitle}</p>
          </div>

          <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 sm:p-5">
            <label htmlFor="cv-new-skill" className="block text-sm font-semibold text-slate-900">
              {formatText(eT.coreSkillsLabel, {
                count: formData.skills.length,
                max: MAX_SKILLS_COUNT,
              })}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="cv-new-skill"
                type="text"
                value={newSkill}
                onChange={(e) => onNewSkillChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onAddSkill();
                  }
                }}
                placeholder={eT.newSkillPlaceholder}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={onAddSkill}
                className="min-h-[44px] rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 whitespace-nowrap"
              >
                {eT.addSkillBtn}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {formData.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => onRemoveSkill(skill)}
                  aria-label={formatText(eT.removeSkillAriaTemplate, { item: skill })}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-[#faf8f5] px-3 py-1 text-xs font-medium text-slate-800 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                >
                  <span>{skill}</span>
                  <span aria-hidden="true" className="font-bold">
                    ×
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 sm:p-5">
              <label
                htmlFor="cv-new-language"
                className="block text-sm font-semibold text-slate-900"
              >
                {eT.languagesLabel}
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="cv-new-language"
                  type="text"
                  value={newLanguage}
                  onChange={(e) => onNewLanguageChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onAddLanguage();
                    }
                  }}
                  placeholder={eT.newLanguagePlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
                <button
                  type="button"
                  onClick={onAddLanguage}
                  className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {eT.addBtn}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {formData.languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onRemoveLanguage(lang)}
                    aria-label={formatText(eT.removeLanguageAriaTemplate, { item: lang })}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-[#faf8f5] px-3 py-1 text-xs font-medium text-slate-800 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                  >
                    <span>{lang}</span>
                    <span aria-hidden="true" className="font-bold">
                      ×
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 sm:p-5">
              <label htmlFor="cv-new-cert" className="block text-sm font-semibold text-slate-900">
                {eT.certificationsLabel}
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="cv-new-cert"
                  type="text"
                  value={newCertification}
                  onChange={(e) => onNewCertificationChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onAddCertification();
                    }
                  }}
                  placeholder={eT.newCertPlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
                <button
                  type="button"
                  onClick={onAddCertification}
                  className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {eT.addBtn}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {formData.certifications.map((cert) => (
                  <button
                    key={cert}
                    type="button"
                    onClick={() => onRemoveCertification(cert)}
                    aria-label={formatText(eT.removeCertAriaTemplate, { item: cert })}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-[#faf8f5] px-3 py-1 text-xs font-medium text-slate-800 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                  >
                    <span>{cert}</span>
                    <span aria-hidden="true" className="font-bold">
                      ×
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 6: HOBBIES & INTERESTS */}
      {activeSection === 'hobbies' && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              {eT.hobbiesTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">{eT.hobbiesSubtitle}</p>
          </div>

          <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 sm:p-5">
            <label htmlFor="cv-new-hobby" className="block text-sm font-semibold text-slate-900">
              {formatText(eT.hobbyFieldLabel, {
                count: formData.hobbies.length,
                max: MAX_HOBBIES_COUNT,
              })}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="cv-new-hobby"
                type="text"
                value={newHobby}
                onChange={(e) => onNewHobbyChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onAddHobby();
                  }
                }}
                placeholder={eT.newHobbyPlaceholder}
                className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={() => onAddHobby()}
                className="min-h-[44px] rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 whitespace-nowrap"
              >
                {eT.addHobbyBtn}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {formData.hobbies.map((hobby) => (
                <button
                  key={hobby}
                  type="button"
                  onClick={() => onRemoveHobby(hobby)}
                  aria-label={formatText(eT.removeHobbyAriaTemplate, { item: hobby })}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-200 bg-[#faf8f5] px-3 py-1 text-xs font-medium text-slate-800 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                >
                  <span>{hobby}</span>
                  <span aria-hidden="true" className="font-bold">
                    ×
                  </span>
                </button>
              ))}
            </div>

            {activePreset.hobbies.length > 0 && (
              <div className="mt-4 border-t border-slate-100 pt-3">
                <p className="text-xs font-semibold text-slate-600">
                  {formatText(eT.suggestedForTemplate, { title: activePreset.title })}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activePreset.hobbies.map((suggested) => (
                    <button
                      key={suggested}
                      type="button"
                      onClick={() => onAddHobby(suggested)}
                      className="min-h-[40px] rounded-lg border border-[#e6e2d8] bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-brand-600 hover:text-brand-700"
                    >
                      + {suggested}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Step Navigation + Prominent "Export CV" CTA at the End of Editor */}
      <div className="mt-6 space-y-4 border-t border-[#e6e2d8] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentSectionIndex <= 0}
            onClick={() => {
              const prev = SECTION_ORDER[currentSectionIndex - 1];
              if (prev) onSelectSection(prev);
            }}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
          >
            {eT.previousStepBtn}
          </button>

          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {formatText(eT.stepProgressTemplate, {
              current: currentSectionIndex + 1,
              total: SECTION_ORDER.length,
            })}
          </span>

          <button
            type="button"
            disabled={!nextSectionId}
            onClick={() => {
              if (nextSectionId) onSelectSection(nextSectionId);
            }}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
          >
            {nextSectionId
              ? formatText(eT.nextStepTemplate, {
                  nextLabel: eT.sections[nextSectionId].shortLabel,
                })
              : eT.allStepsReady}
          </button>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-brand-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-slate-900">{eT.exportCardTitle}</p>
            <p className="text-xs text-slate-600">{eT.exportCardSubtitle}</p>
          </div>
          <button
            type="button"
            data-testid="cv-explore-btn"
            onClick={onExploreCv}
            className="min-h-[48px] rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 whitespace-nowrap"
          >
            {eT.exportCvBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
