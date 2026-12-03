/**
 * Bottom Live Edit Panel for AHADEX CV Builder (Page 3).
 * Provides touch-friendly structured editing for Name & Contact, Photo, Summary,
 * Work Experience, Education, Skills/Licenses, and Hobbies, ending with "Explore CV".
 */

import type { ChangeEvent, RefObject } from 'react';
import {
  MAX_EDUCATION_ITEMS,
  MAX_EXPERIENCE_ITEMS,
  MAX_HOBBIES_COUNT,
  MAX_SKILLS_COUNT,
} from '../engine/validation';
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
  const currentSectionIndex = EDITOR_SECTIONS.findIndex((s) => s.id === activeSection);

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
        aria-label="CV editor sections"
      >
        {EDITOR_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectSection(sec.id)}
              className={`min-h-[44px] shrink-0 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? 'border-brand-600 bg-brand-600 text-white shadow-xs'
                  : 'border-[#e6e2d8] bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              <span className="sm:hidden">{sec.shortLabel}</span>
              <span className="hidden sm:inline">{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: NAME, CONTACT & PHOTO */}
      {activeSection === 'personal' && (
        <div className="space-y-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              Name, Contact &amp; Portrait Photo
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Update your name, job title, contact details, or portrait photo and watch the CV
              preview above change instantly.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="cv-full-name" className="block text-sm font-semibold text-slate-800">
                Full Name
              </label>
              <input
                id="cv-full-name"
                type="text"
                value={formData.personal.fullName}
                onChange={(e) => onPersonalFieldChange('fullName', e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                placeholder="Alex Morgan"
              />
            </div>
            <div>
              <label htmlFor="cv-headline" className="block text-sm font-semibold text-slate-800">
                Professional Headline
              </label>
              <input
                id="cv-headline"
                type="text"
                value={formData.personal.headline}
                onChange={(e) => onPersonalFieldChange('headline', e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900"
                placeholder="Licensed Electrician"
              />
            </div>
            <div>
              <label htmlFor="cv-email" className="block text-sm font-semibold text-slate-800">
                Email Address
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
                Phone Number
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
                City &amp; Country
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
                LinkedIn or Portfolio URL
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
            <p className="text-sm font-bold text-slate-900">Portrait Photo (Optional)</p>
            <p className="mt-1 text-xs text-slate-600">
              Processed locally in your browser (JPG, PNG, or WebP up to 10 MB). Never uploaded.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {currentPortraitSrc ? (
                <img
                  src={currentPortraitSrc}
                  alt={`${formData.personal.fullName || 'Applicant'} portrait preview`}
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 rounded-full border-2 border-brand-600 object-cover"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-slate-300 bg-slate-50 text-xs font-medium text-slate-600">
                  No photo
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2.5">
                <label
                  htmlFor="cv-photo-input"
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Upload Portrait Photo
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
                    Remove photo
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onRestoreDemoPhoto}
                    className="min-h-[44px] rounded-xl border border-slate-200 bg-[#faf8f5] px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Use Demo Avatar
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
                Professional Summary
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Starter summary tailored for <strong>{activePreset.title}</strong>. Edit freely or
                tap an achievement idea below to append.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSummaryChange(activePreset.summary)}
              className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Restore {activePreset.title} Starter
            </button>
          </div>

          <div>
            <label
              htmlFor="cv-summary-textarea"
              className="block text-sm font-semibold text-slate-800"
            >
              Summary Statement
            </label>
            <textarea
              id="cv-summary-textarea"
              rows={5}
              value={formData.summary}
              onChange={(e) => onSummaryChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900"
              placeholder="Summarize your core experience, licenses, and key achievements..."
            />
          </div>

          {activePreset.summarySnippets.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-600">
                Quick achievement ideas (tap to append)
              </p>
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
                    className="min-h-[44px] rounded-xl border border-[#e6e2d8] bg-white px-3.5 py-2 text-left text-xs text-slate-700 hover:border-brand-600 hover:text-brand-700"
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
                Work Experience
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Edit positions, contracts, or freelance gigs, or add more employers.
              </p>
            </div>
            <button
              type="button"
              onClick={onAddExperience}
              disabled={formData.experiences.length >= MAX_EXPERIENCE_ITEMS}
              className="min-h-[44px] rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
            >
              + Add Work Experience
            </button>
          </div>

          {formData.experiences.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
              No work experience added yet. Tap &ldquo;+ Add Work Experience&rdquo; above.
            </div>
          ) : (
            <div className="space-y-4">
              {formData.experiences.map((exp, index) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-[#e6e2d8] bg-white p-4 shadow-xs sm:p-5"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-600">Position #{index + 1}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveExperience(exp.id)}
                      className="min-h-[44px] rounded-lg px-2.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Delete role
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`exp-role-${exp.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Job Title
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
                        Company / Organization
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
                        Location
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
                          Start Date
                        </label>
                        <input
                          id={`exp-start-${exp.id}`}
                          type="text"
                          value={exp.startDate}
                          onChange={(e) =>
                            onUpdateExperience(exp.id, { startDate: e.target.value })
                          }
                          className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                          placeholder="Jan 2022"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={`exp-end-${exp.id}`}
                          className="block text-xs font-semibold text-slate-700"
                        >
                          End Date
                        </label>
                        <input
                          id={`exp-end-${exp.id}`}
                          type="text"
                          value={exp.endDate}
                          onChange={(e) => onUpdateExperience(exp.id, { endDate: e.target.value })}
                          className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                          placeholder="Present"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">
                        Key Duties &amp; Results
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddExperienceBullet(exp.id)}
                        className="min-h-[44px] rounded-lg px-2.5 text-xs font-semibold text-brand-700 hover:bg-brand-50"
                      >
                        + Add bullet
                      </button>
                    </div>
                    {exp.highlights.map((bullet, bIdx) => (
                      <div key={`${exp.id}-bullet-${bIdx}`} className="flex items-center gap-2">
                        <label htmlFor={`exp-b-${exp.id}-${bIdx}`} className="sr-only">
                          Achievement bullet {bIdx + 1}
                        </label>
                        <input
                          id={`exp-b-${exp.id}-${bIdx}`}
                          type="text"
                          value={bullet}
                          onChange={(e) => onUpdateExperienceBullet(exp.id, bIdx, e.target.value)}
                          className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                          placeholder="Describe measurable responsibility or result..."
                        />
                        <button
                          type="button"
                          onClick={() => onRemoveExperienceBullet(exp.id, bIdx)}
                          aria-label={`Remove bullet ${bIdx + 1}`}
                          className="min-h-[44px] rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700"
                        >
                          Remove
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
                Education, Schools &amp; Trade Training
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Add degrees, vocational certificates, apprenticeships, or training programs.
              </p>
            </div>
            <button
              type="button"
              onClick={onAddEducation}
              disabled={formData.educations.length >= MAX_EDUCATION_ITEMS}
              className="min-h-[44px] rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
            >
              + Add School / Degree
            </button>
          </div>

          {formData.educations.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
              No education added yet. Tap &ldquo;+ Add School / Degree&rdquo; above.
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
                      Qualification #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveEducation(edu.id)}
                      className="min-h-[44px] rounded-lg px-2.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Delete school
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`edu-degree-${edu.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Degree / Certificate / Diploma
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
                        School / Institute Name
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
                        Location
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
                        Graduation / Completion Year
                      </label>
                      <input
                        id={`edu-year-${edu.id}`}
                        type="text"
                        value={edu.graduationYear}
                        onChange={(e) =>
                          onUpdateEducation(edu.id, { graduationYear: e.target.value })
                        }
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                        placeholder="2024"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor={`edu-details-${edu.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Honors, Apprenticeship, or Details (Optional)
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
              Skills, Languages &amp; Trade Licenses
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Customize key strengths, spoken languages, and verified certifications.
            </p>
          </div>

          <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 sm:p-5">
            <label htmlFor="cv-new-skill" className="block text-sm font-semibold text-slate-900">
              Core Skills ({formData.skills.length}/{MAX_SKILLS_COUNT})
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
                placeholder="e.g., Three-Phase Wiring, HVLP Spraying, Forklift Operation"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={onAddSkill}
                className="min-h-[44px] rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 whitespace-nowrap"
              >
                Add Skill
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {formData.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => onRemoveSkill(skill)}
                  aria-label={`Remove skill ${skill}`}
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
                Languages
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
                  placeholder="e.g., English (Fluent)"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
                <button
                  type="button"
                  onClick={onAddLanguage}
                  className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Add
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {formData.languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onRemoveLanguage(lang)}
                    aria-label={`Remove language ${lang}`}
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
                Certifications &amp; Trade Licenses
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
                  placeholder="e.g., OSHA 30, CSCS Card, PMP"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
                />
                <button
                  type="button"
                  onClick={onAddCertification}
                  className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Add
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {formData.certifications.map((cert) => (
                  <button
                    key={cert}
                    type="button"
                    onClick={() => onRemoveCertification(cert)}
                    aria-label={`Remove certification ${cert}`}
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
              Hobbies &amp; Personal Interests
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Add hobbies or volunteer interests that showcase teamwork, focus, and personality.
            </p>
          </div>

          <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 sm:p-5">
            <label htmlFor="cv-new-hobby" className="block text-sm font-semibold text-slate-900">
              Hobby / Interest ({formData.hobbies.length}/{MAX_HOBBIES_COUNT})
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
                placeholder="e.g., Woodworking, Cycling, Community Volunteering"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
              <button
                type="button"
                onClick={() => onAddHobby()}
                className="min-h-[44px] rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 whitespace-nowrap"
              >
                Add Hobby
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {formData.hobbies.map((hobby) => (
                <button
                  key={hobby}
                  type="button"
                  onClick={() => onRemoveHobby(hobby)}
                  aria-label={`Remove hobby ${hobby}`}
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
                  Suggested for {activePreset.title}:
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

      {/* Bottom Section Navigation + Prominent "Explore CV" CTA at the End of Editor */}
      <div className="mt-6 space-y-4 border-t border-[#e6e2d8] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentSectionIndex <= 0}
            onClick={() => {
              const prev = EDITOR_SECTIONS[currentSectionIndex - 1];
              if (prev) onSelectSection(prev.id);
            }}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
          >
            ← Previous
          </button>

          <span className="text-xs font-medium text-slate-600 tabular-nums">
            Section {currentSectionIndex + 1} of {EDITOR_SECTIONS.length}
          </span>

          <button
            type="button"
            disabled={currentSectionIndex >= EDITOR_SECTIONS.length - 1}
            onClick={() => {
              const next = EDITOR_SECTIONS[currentSectionIndex + 1];
              if (next) onSelectSection(next.id);
            }}
            className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
          >
            {currentSectionIndex < EDITOR_SECTIONS.length - 1
              ? `Next: ${EDITOR_SECTIONS[currentSectionIndex + 1].shortLabel} →`
              : 'All Sections Ready'}
          </button>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-brand-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-slate-900">Ready to inspect your finished CV?</p>
            <p className="text-xs text-slate-600">
              Preview your completed CV full-screen, pick A4 / Letter / Legal, and download PDF.
            </p>
          </div>
          <button
            type="button"
            data-testid="cv-explore-btn"
            onClick={onExploreCv}
            className="min-h-[48px] rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-700 whitespace-nowrap"
          >
            Explore CV →
          </button>
        </div>
      </div>
    </div>
  );
}
