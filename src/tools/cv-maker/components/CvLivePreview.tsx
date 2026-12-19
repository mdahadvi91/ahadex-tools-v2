/**
 * Live interactive HTML resume preview styled faithfully to the selected CvTemplate,
 * active CV Output Language (English LTR, Bengali LTR, Arabic RTL), and Page Size (A4, Letter, Legal).
 * Renders complete local demo or user-uploaded portrait images with zero external URLs
 * and resilient SVG initials fallback.
 */

import { useState } from 'react';
import type { AppLocale } from '../../../i18n/config';
import { getProfessionPresetById } from '../data/professions';
import { extractInitials } from '../engine/validation';
import { CV_MAKER_TRANSLATIONS } from '../translations';
import type { CvFormData, CvPageSize, CvTemplate } from '../types';
import { getPortraitTransformStyle, resolvePortraitDisplaySrc } from './demo-portraits';

interface CvLivePreviewProps {
  readonly data: CvFormData;
  readonly template: CvTemplate;
  readonly pageSize?: CvPageSize;
  readonly maxWidthClass?: string;
}

const PAGE_RATIO_CLASS: Record<CvPageSize, string> = {
  A4: 'cv-maker-paper-a4',
  Letter: 'cv-maker-paper-letter',
  Legal: 'cv-maker-paper-legal',
};

function SectionHeading({
  title,
  template,
  inverted = false,
}: {
  title: string;
  template: CvTemplate;
  inverted?: boolean;
}) {
  const color = inverted ? template.sidebarTextColor : template.primaryColor;
  const accent = template.accentColor;

  if (template.sectionStyle === 'pill') {
    return (
      <h3
        className="mb-2 inline-block rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
        style={{
          backgroundColor: inverted ? 'rgba(255,255,255,0.16)' : `${accent}1a`,
          color: inverted ? template.sidebarTextColor : template.primaryColor,
        }}
      >
        {title}
      </h3>
    );
  }

  if (template.sectionStyle === 'bar') {
    return (
      <h3
        className="mb-2 flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-wider"
        style={{ color }}
      >
        <span className="h-3 w-1 rounded-full" style={{ backgroundColor: accent }} />
        <span>{title}</span>
      </h3>
    );
  }

  if (template.sectionStyle === 'dot') {
    return (
      <h3
        className="mb-2 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider"
        style={{ color }}
      >
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
        <span>{title}</span>
      </h3>
    );
  }

  return (
    <h3
      className="mb-2 border-b pb-1 text-[10.5px] font-bold uppercase tracking-wider"
      style={{
        color,
        borderColor: inverted ? 'rgba(255,255,255,0.28)' : `${accent}66`,
      }}
    >
      {title}
    </h3>
  );
}

function AvatarBox({
  data,
  template,
  darkBg = false,
  portraitAltSuffix,
  isCustomFloating = false,
}: {
  data: CvFormData;
  template: CvTemplate;
  darkBg?: boolean;
  portraitAltSuffix: string;
  isCustomFloating?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const cvLang: AppLocale = data.cvLanguage ?? 'en';
  const preset = getProfessionPresetById(data.professionId, cvLang);
  const portraitSrc = resolvePortraitDisplaySrc(data.personal.photoDataUrl, preset.demoPortraitKey);
  const imgError = portraitSrc !== null && failedSrc === portraitSrc;
  const isCustomPlacement = data.personal.photoPlacement === 'custom';
  const slotAllowsPhoto = template.supportsPhotoSlot !== false;

  const radius =
    template.photoShape === 'circle'
      ? 'rounded-full'
      : template.photoShape === 'rounded'
        ? 'rounded-xl'
        : 'rounded-sm';

  const shouldRenderImage =
    portraitSrc &&
    !imgError &&
    ((isCustomFloating && isCustomPlacement) ||
      (!isCustomFloating && !isCustomPlacement && slotAllowsPhoto));

  if (shouldRenderImage) {
    const { transform } = getPortraitTransformStyle({
      offsetX: data.personal.photoOffsetX,
      offsetY: data.personal.photoOffsetY,
      zoom: data.personal.photoZoom,
    });
    return (
      <div
        className={`h-14 w-14 flex-none overflow-hidden border-2 sm:h-16 sm:w-16 ${radius}`}
        style={{
          borderColor: darkBg ? 'rgba(255,255,255,0.65)' : template.accentColor,
          backgroundColor: '#ffffff',
        }}
      >
        <img
          src={portraitSrc}
          alt={`${data.personal.fullName || 'Applicant'} ${portraitAltSuffix}`}
          referrerPolicy="no-referrer"
          onError={() => setFailedSrc(portraitSrc)}
          className="h-full w-full object-cover transition-transform duration-150"
          style={transform ? { transform } : undefined}
        />
      </div>
    );
  }

  if (!isCustomFloating && template.layout === 'monogram-corner') {
    return (
      <div
        className={`flex h-12 w-12 flex-none items-center justify-center font-display text-base font-extrabold text-white sm:h-14 sm:w-14 sm:text-lg ${radius}`}
        style={{ backgroundColor: template.primaryColor }}
      >
        {extractInitials(data.personal.fullName)}
      </div>
    );
  }

  if (!isCustomFloating && darkBg && slotAllowsPhoto) {
    return (
      <div
        className={`flex h-12 w-12 flex-none items-center justify-center border font-display text-sm font-bold sm:h-14 sm:w-14 sm:text-base ${radius}`}
        style={{
          borderColor: 'rgba(255,255,255,0.38)',
          backgroundColor: 'rgba(255,255,255,0.12)',
          color: '#ffffff',
        }}
      >
        {extractInitials(data.personal.fullName)}
      </div>
    );
  }

  return null;
}

export default function CvLivePreview({
  data,
  template,
  pageSize = 'A4',
  maxWidthClass = 'max-w-[680px]',
}: CvLivePreviewProps) {
  const cvLang: AppLocale = data.cvLanguage ?? 'en';
  const cvDir = cvLang === 'ar' ? 'rtl' : 'ltr';
  const labels = CV_MAKER_TRANSLATIONS[cvLang].cvSheet;
  const fontClass = template.fontStyle === 'serif' ? 'font-serif' : 'font-sans';

  const contactEntries = [
    { key: 'email', value: data.personal.email.trim(), isLtr: true },
    { key: 'phone', value: data.personal.phone.trim(), isLtr: true },
    { key: 'location', value: data.personal.location.trim(), isLtr: false },
    { key: 'website', value: data.personal.website.trim(), isLtr: true },
  ].filter((entry) => Boolean(entry.value));

  const isSidebarLayout = template.layout === 'left-sidebar' || template.layout === 'right-sidebar';
  const sidebarIsDark =
    template.sidebarTextColor.toLowerCase().startsWith('#f') ||
    template.sidebarTextColor.toLowerCase().startsWith('#e');

  const preset = getProfessionPresetById(data.professionId, cvLang);
  const resolvedPortrait = resolvePortraitDisplaySrc(
    data.personal.photoDataUrl,
    preset.demoPortraitKey,
  );
  const isCustomFloatingPhoto =
    data.personal.photoPlacement === 'custom' && resolvedPortrait !== null;
  const customPageX = Math.max(
    2,
    Math.min(86, data.personal.photoPageX ?? (cvDir === 'rtl' ? 4 : 78)),
  );
  const customPageY = Math.max(2, Math.min(82, data.personal.photoPageY ?? 4));

  const sidebarContent = (
    <aside
      className="flex min-w-0 flex-col gap-3 p-3.5 sm:gap-4 sm:p-5"
      style={{ backgroundColor: template.sidebarColor, color: template.sidebarTextColor }}
    >
      <div className="flex flex-col items-start gap-2.5 sm:gap-3">
        <AvatarBox
          data={data}
          template={template}
          darkBg={sidebarIsDark}
          portraitAltSuffix={labels.portraitAltSuffix}
        />
        <div className="min-w-0 w-full">
          <p className="break-words text-sm font-extrabold leading-tight sm:text-base">
            {data.personal.fullName || labels.yourFullNameFallback}
          </p>
          {data.personal.headline && (
            <p className="mt-1 break-words text-[10px] font-medium opacity-90 sm:text-[11px]">
              {data.personal.headline}
            </p>
          )}
        </div>
      </div>

      {contactEntries.length > 0 && (
        <div>
          <SectionHeading title={labels.contact} template={template} inverted={sidebarIsDark} />
          <ul className="space-y-1 text-[9.5px] opacity-90 sm:text-[10.5px]">
            {contactEntries.map((item) => (
              <li key={item.key} className="[overflow-wrap:anywhere]">
                {item.isLtr ? (
                  <span dir="ltr" className="inline-block max-w-full">
                    {item.value}
                  </span>
                ) : (
                  item.value
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {data.skills.length > 0 && (
        <div>
          <SectionHeading title={labels.skills} template={template} inverted={sidebarIsDark} />
          <div className="flex flex-wrap gap-1">
            {data.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-sm px-1.5 py-0.5 text-[9px] font-medium sm:px-2 sm:text-[10px]"
                style={{
                  backgroundColor: sidebarIsDark ? 'rgba(255,255,255,0.14)' : '#ffffff',
                  color: template.sidebarTextColor,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {data.hobbies.length > 0 && (
        <div>
          <SectionHeading title={labels.hobbies} template={template} inverted={sidebarIsDark} />
          <div className="flex flex-wrap gap-1">
            {data.hobbies.map((hobby) => (
              <span
                key={hobby}
                className="rounded-sm px-1.5 py-0.5 text-[9px] font-medium sm:px-2 sm:text-[10px]"
                style={{
                  backgroundColor: sidebarIsDark ? 'rgba(255,255,255,0.12)' : '#ffffff',
                  color: template.sidebarTextColor,
                }}
              >
                {hobby}
              </span>
            ))}
          </div>
        </div>
      )}

      {data.languages.length > 0 && (
        <div>
          <SectionHeading title={labels.languages} template={template} inverted={sidebarIsDark} />
          <ul className="space-y-1 text-[9.5px] opacity-90 sm:text-[10.5px]">
            {data.languages.map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>
        </div>
      )}

      {data.certifications.length > 0 && (
        <div>
          <SectionHeading
            title={labels.certifications}
            template={template}
            inverted={sidebarIsDark}
          />
          <ul className="space-y-1 text-[9.5px] opacity-90 sm:text-[10.5px]">
            {data.certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );

  const mainSections = (
    <div className="min-w-0 space-y-3.5 sm:space-y-4">
      {data.summary.trim() && (
        <section>
          <SectionHeading title={labels.summary} template={template} />
          <p className="text-[10.5px] leading-relaxed text-slate-700 sm:text-[11px]">
            {data.summary}
          </p>
        </section>
      )}

      {data.experiences.length > 0 && (
        <section>
          <SectionHeading title={labels.workExperience} template={template} />
          <div
            className={
              template.layout === 'timeline'
                ? 'relative space-y-3 border-s-2 ps-3.5 sm:space-y-3.5 sm:ps-4'
                : 'space-y-3 sm:space-y-3.5'
            }
            style={
              template.layout === 'timeline'
                ? { borderColor: `${template.accentColor}55` }
                : undefined
            }
          >
            {data.experiences.map((exp) => (
              <div key={exp.id} className="relative">
                {template.layout === 'timeline' && (
                  <span
                    className="absolute -start-[19px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white sm:-start-[21px]"
                    style={{ backgroundColor: template.accentColor }}
                  />
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-1.5 sm:gap-2">
                  <p className="text-[11px] font-bold text-slate-900 sm:text-[11.5px]">
                    {exp.role || labels.roleTitleFallback}
                    {exp.company ? ` — ${exp.company}` : ''}
                  </p>
                  <span className="text-[9.5px] font-medium text-slate-600 tabular-nums sm:text-[10px]">
                    {[exp.startDate, exp.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                {exp.location && (
                  <p className="text-[9.5px] text-slate-600 sm:text-[10px]">{exp.location}</p>
                )}
                {exp.highlights.filter((h) => h.trim()).length > 0 && (
                  <ul className="mt-1 list-disc space-y-0.5 ps-4 text-[10px] leading-snug text-slate-700 sm:text-[10.5px]">
                    {exp.highlights
                      .filter((h) => h.trim())
                      .map((bullet, idx) => (
                        <li key={`${exp.id}-b-${idx}`}>{bullet}</li>
                      ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.educations.length > 0 && (
        <section>
          <SectionHeading title={labels.educationAndTraining} template={template} />
          <div className="space-y-2 sm:space-y-2.5">
            {data.educations.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-1.5 sm:gap-2">
                  <p className="text-[11px] font-bold text-slate-900 sm:text-[11.5px]">
                    {edu.degree || labels.degreeFallback}
                    {edu.school ? ` · ${edu.school}` : ''}
                  </p>
                  <span className="text-[9.5px] font-medium text-slate-600 tabular-nums sm:text-[10px]">
                    {edu.graduationYear}
                  </span>
                </div>
                {(edu.location || edu.details) && (
                  <p className="text-[10px] text-slate-700 sm:text-[10.5px]">
                    {[edu.location, edu.details].filter(Boolean).join(' — ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {!isSidebarLayout && data.skills.length > 0 && (
        <section>
          <SectionHeading title={labels.coreSkills} template={template} />
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-sm border px-2 py-0.5 text-[9.5px] font-medium sm:text-[10px]"
                style={{
                  borderColor: `${template.accentColor}44`,
                  backgroundColor: `${template.accentColor}10`,
                  color: template.primaryColor,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {!isSidebarLayout && data.hobbies.length > 0 && (
        <section>
          <SectionHeading title={labels.hobbiesAndInterests} template={template} />
          <div className="flex flex-wrap gap-1.5">
            {data.hobbies.map((hobby) => (
              <span
                key={hobby}
                className="rounded-sm border px-2 py-0.5 text-[9.5px] font-medium sm:text-[10px]"
                style={{
                  borderColor: `${template.primaryColor}2e`,
                  backgroundColor: '#f8fafc',
                  color: '#334155',
                }}
              >
                {hobby}
              </span>
            ))}
          </div>
        </section>
      )}

      {!isSidebarLayout && (data.languages.length > 0 || data.certifications.length > 0) && (
        <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
          {data.languages.length > 0 && (
            <section>
              <SectionHeading title={labels.languages} template={template} />
              <p className="text-[10px] text-slate-700 sm:text-[10.5px]">
                {data.languages.join(' · ')}
              </p>
            </section>
          )}
          {data.certifications.length > 0 && (
            <section>
              <SectionHeading title={labels.certificationsAndLicenses} template={template} />
              <p className="text-[10px] text-slate-700 sm:text-[10.5px]">
                {data.certifications.join(' · ')}
              </p>
            </section>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div
      data-testid="cv-live-preview"
      data-clarity-mask="true"
      data-page-size={pageSize}
      data-cv-lang={cvLang}
      dir={cvDir}
      lang={cvLang}
      className={`cv-maker-paper ${PAGE_RATIO_CLASS[pageSize]} relative mx-auto w-full ${maxWidthClass} overflow-hidden rounded-xl border border-slate-300 text-start shadow-sm ${fontClass}`}
      style={{ backgroundColor: template.surfaceColor }}
    >
      {isCustomFloatingPhoto && (
        <div
          data-testid="cv-custom-floating-photo"
          className="pointer-events-none absolute z-10 shadow-md"
          style={{
            left: `${customPageX}%`,
            top: `${customPageY}%`,
          }}
        >
          <AvatarBox
            data={data}
            template={template}
            portraitAltSuffix={labels.portraitAltSuffix}
            isCustomFloating
          />
        </div>
      )}
      {template.layout === 'left-sidebar' && (
        <div className="grid min-h-full grid-cols-[34%_66%]">
          {sidebarContent}
          <div className="min-w-0 p-4 sm:p-6">{mainSections}</div>
        </div>
      )}

      {template.layout === 'right-sidebar' && (
        <div className="grid min-h-full grid-cols-[66%_34%]">
          <div className="min-w-0 p-4 sm:p-6">{mainSections}</div>
          {sidebarContent}
        </div>
      )}

      {template.layout === 'split-banner' && (
        <div className="flex min-h-full flex-col">
          <header
            className="flex items-center justify-between gap-3 px-4 py-4 text-white sm:gap-4 sm:px-6 sm:py-5"
            style={{ backgroundColor: template.primaryColor }}
          >
            <div className="min-w-0">
              <p className="truncate text-lg font-extrabold tracking-tight sm:text-xl">
                {data.personal.fullName || labels.yourFullNameFallback}
              </p>
              {data.personal.headline && (
                <p className="mt-1 text-[11px] font-medium opacity-95 sm:text-xs">
                  {data.personal.headline}
                </p>
              )}
              {contactEntries.length > 0 && (
                <p className="mt-1.5 text-[9.5px] opacity-90 sm:mt-2 sm:text-[10.5px]">
                  {contactEntries.map((item, idx) => (
                    <span key={item.key}>
                      {idx > 0 && ' | '}
                      <span dir={item.isLtr ? 'ltr' : undefined} className="inline-block">
                        {item.value}
                      </span>
                    </span>
                  ))}
                </p>
              )}
            </div>
            <AvatarBox
              data={data}
              template={template}
              darkBg
              portraitAltSuffix={labels.portraitAltSuffix}
            />
          </header>
          <div className="p-4 sm:p-6">{mainSections}</div>
        </div>
      )}

      {!isSidebarLayout && template.layout !== 'split-banner' && (
        <div className="p-4 sm:p-6">
          <header
            className={`mb-4 flex items-center justify-between gap-3 pb-3.5 sm:mb-5 sm:gap-4 sm:pb-4 ${
              template.layout === 'editorial-serif' ? 'flex-col text-center' : ''
            }`}
            style={{
              borderBottom: `2px solid ${template.primaryColor}`,
            }}
          >
            <div
              className={
                template.layout === 'monogram-corner'
                  ? 'flex min-w-0 items-center gap-3'
                  : 'min-w-0'
              }
            >
              {template.layout === 'monogram-corner' && (
                <AvatarBox
                  data={data}
                  template={template}
                  portraitAltSuffix={labels.portraitAltSuffix}
                />
              )}
              <div className="min-w-0">
                <p
                  className="break-words text-lg font-extrabold tracking-tight sm:text-xl"
                  style={{ color: template.primaryColor }}
                >
                  {data.personal.fullName || labels.yourFullNameFallback}
                </p>
                {data.personal.headline && (
                  <p
                    className="mt-0.5 break-words text-[11px] font-semibold sm:text-xs"
                    style={{ color: template.accentColor }}
                  >
                    {data.personal.headline}
                  </p>
                )}
                {contactEntries.length > 0 && (
                  <p className="mt-1.5 break-words text-[9.5px] text-slate-600 sm:text-[10.5px]">
                    {contactEntries.map((item, idx) => (
                      <span key={item.key}>
                        {idx > 0 && ' · '}
                        <span dir={item.isLtr ? 'ltr' : undefined} className="inline-block">
                          {item.value}
                        </span>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </div>
            {template.layout !== 'monogram-corner' &&
              resolvedPortrait &&
              template.supportsPhotoSlot !== false && (
                <AvatarBox
                  data={data}
                  template={template}
                  portraitAltSuffix={labels.portraitAltSuffix}
                />
              )}
          </header>
          {mainSections}
        </div>
      )}
    </div>
  );
}
