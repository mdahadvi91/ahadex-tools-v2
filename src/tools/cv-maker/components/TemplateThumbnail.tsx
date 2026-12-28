/**
 * Miniature architectural preview card for each of the 20 CV templates.
 * Renders complete realistic demo CV data (bundled studio portrait, name, role,
 * contact details, summary, work experience, education, skills, and hobbies)
 * inside every template in English, Bengali, or Arabic RTL with zero empty gaps.
 */

import { useState } from 'react';
import { extractInitials } from '../engine/validation';
import { CV_MAKER_TRANSLATIONS, type CvSheetLabels } from '../translations';
import type { CvDemoPortraitKey, CvTemplate } from '../types';
import { DEMO_PORTRAITS } from './demo-portraits';

export interface TemplateThumbnailDemoPerson {
  readonly name: string;
  readonly role: string;
  readonly email: string;
  readonly phone: string;
  readonly location: string;
  readonly summary: string;
  readonly work: string;
  readonly school: string;
  readonly skills: readonly string[];
  readonly hobbies: readonly string[];
  readonly portraitKey: CvDemoPortraitKey;
}

interface TemplateThumbnailProps {
  readonly template: CvTemplate;
  readonly demoPerson?: TemplateThumbnailDemoPerson;
  readonly labels?: CvSheetLabels;
  readonly dir?: 'ltr' | 'rtl';
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => `${c}${c}`)
          .join('')
      : clean.slice(0, 6);
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return [15, 23, 42];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const linear = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(a: [number, number, number], b: [number, number, number]): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}

function ensureAccessibleColor(fgHex: string, bgHex = '#ffffff', minRatio = 5.0): string {
  const fg = parseHexRgb(fgHex);
  const bg = parseHexRgb(bgHex);
  if (contrastRatio(fg, bg) >= minRatio) {
    return fgHex;
  }
  const bgLum = relativeLuminance(bg);
  const target: [number, number, number] = bgLum > 0.2 ? [15, 23, 42] : [255, 255, 255];
  for (let step = 1; step <= 20; step++) {
    const t = step / 20;
    const blended: [number, number, number] = [
      Math.round(fg[0] + (target[0] - fg[0]) * t),
      Math.round(fg[1] + (target[1] - fg[1]) * t),
      Math.round(fg[2] + (target[2] - fg[2]) * t),
    ];
    if (contrastRatio(blended, bg) >= minRatio) {
      return `rgb(${blended[0]}, ${blended[1]}, ${blended[2]})`;
    }
  }
  return `rgb(${target[0]}, ${target[1]}, ${target[2]})`;
}

function DemoPortrait({
  template,
  portraitKey = 'trades',
  darkBg = false,
  size = 'md',
}: {
  template: CvTemplate;
  portraitKey?: CvDemoPortraitKey;
  darkBg?: boolean;
  size?: 'sm' | 'md';
}) {
  const [imgFailed, setImgFailed] = useState(false);
  if (template.supportsPhotoSlot === false) {
    return null;
  }
  const radius =
    template.photoShape === 'circle'
      ? 'rounded-full'
      : template.photoShape === 'rounded'
        ? 'rounded-md'
        : 'rounded-xs';
  const dim = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7';
  const readableInk = ensureAccessibleColor(template.primaryColor, template.surfaceColor);
  const src = DEMO_PORTRAITS[portraitKey] ?? DEMO_PORTRAITS.trades;

  return (
    <div
      className={`flex ${dim} shrink-0 items-center justify-center overflow-hidden border ${radius}`}
      style={{
        borderColor: darkBg ? 'rgba(255,255,255,0.65)' : template.accentColor,
        backgroundColor: darkBg ? 'rgba(255,255,255,0.16)' : `${template.accentColor}1c`,
        color: darkBg ? '#ffffff' : readableInk,
      }}
      aria-hidden="true"
    >
      {!imgFailed ? (
        <img
          src={src}
          alt={`${template.name} sample portrait`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="8.5" r="3.6" />
          <path d="M5.5 19.2c.6-3.3 3.3-5.2 6.5-5.2s5.9 1.9 6.5 5.2H5.5z" />
        </svg>
      )}
    </div>
  );
}

function MiniChipRow({
  template,
  inverted = false,
  items,
  label,
}: {
  template: CvTemplate;
  inverted?: boolean;
  items: readonly string[];
  label?: string;
}) {
  const chipInk = inverted
    ? '#ffffff'
    : ensureAccessibleColor(template.primaryColor, template.surfaceColor);

  return (
    <div className="space-y-0.5">
      {label && (
        <p
          className="text-[4.8px] font-bold uppercase tracking-wider"
          style={{
            color: inverted
              ? ensureAccessibleColor(template.accentColor, template.sidebarColor)
              : ensureAccessibleColor(template.primaryColor, template.surfaceColor),
          }}
        >
          {label}
        </p>
      )}
      <div className="flex flex-wrap gap-0.5">
        {items.slice(0, 2).map((item) => (
          <span
            key={item}
            className="max-w-full truncate rounded-xs px-1 py-px text-[5px] font-semibold leading-tight"
            style={{
              backgroundColor: inverted ? 'rgba(255,255,255,0.18)' : `${template.accentColor}16`,
              color: chipInk,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TemplateThumbnail({
  template,
  demoPerson,
  labels = CV_MAKER_TRANSLATIONS.en.cvSheet,
  dir = 'ltr',
}: TemplateThumbnailProps) {
  const isSerif = template.fontStyle === 'serif';
  const headingFont = isSerif ? 'font-serif' : 'font-sans';
  const sidebarIsDark =
    template.sidebarTextColor.toLowerCase().startsWith('#f') ||
    template.sidebarTextColor.toLowerCase().startsWith('#e');

  const readablePrimary = ensureAccessibleColor(template.primaryColor, template.surfaceColor);
  const readableAccent = ensureAccessibleColor(template.accentColor, template.surfaceColor);
  const readableSidebarAccent = ensureAccessibleColor(template.accentColor, template.sidebarColor);
  const readableSidebarPrimary = ensureAccessibleColor(
    template.primaryColor,
    template.sidebarColor,
  );

  const personName = demoPerson?.name ?? 'Sarah Jenkins';
  const personRole = demoPerson?.role ?? 'Licensed Electrician';
  const personEmail = demoPerson?.email ?? 'sarah.jenkins@example.com';
  const personPhone = demoPerson?.phone ?? '+1 (555) 402-7719';
  const personLocation = demoPerson?.location ?? 'Manchester, UK';
  const personSummary =
    demoPerson?.summary ??
    '7+ yrs installing 3-phase distribution panels, EV chargers & fault diagnostics.';
  const personWork = demoPerson?.work ?? 'VoltCore Electrical · Jan 2021';
  const personSchool = demoPerson?.school ?? 'Level 3 Electrotechnical (AM2)';
  const personSkills = demoPerson?.skills ?? [
    'Three-Phase Wiring',
    'Panel Upgrades',
    'Circuit Diagnostics',
  ];
  const personHobbies = demoPerson?.hobbies ?? ['Smart Home DIY', 'Cycling', 'Woodworking'];
  const portraitKey: CvDemoPortraitKey = demoPerson?.portraitKey ?? 'trades';
  const contactCompact = `${personEmail} · ${personPhone}`;

  return (
    <div
      dir={dir}
      className="cv-maker-thumb-paper relative w-full overflow-hidden rounded-lg border border-slate-200 text-start shadow-xs transition-transform duration-200 group-hover:scale-[1.015]"
      style={{ backgroundColor: template.surfaceColor }}
      aria-hidden="true"
    >
      {template.layout === 'left-sidebar' && (
        <div className="grid h-full grid-cols-[37%_63%] text-[5.6px] leading-tight">
          <div
            className="flex flex-col gap-1 p-1.5"
            style={{ backgroundColor: template.sidebarColor, color: template.sidebarTextColor }}
          >
            <DemoPortrait template={template} portraitKey={portraitKey} darkBg={sidebarIsDark} />
            <div>
              <p className={`truncate text-[6.8px] font-extrabold leading-tight ${headingFont}`}>
                {personName}
              </p>
              <p className="mt-0.5 truncate text-[5px] opacity-95">{personRole}</p>
            </div>
            <div className="space-y-0.5 text-[4.6px] opacity-95">
              <p
                className="font-bold uppercase tracking-wider"
                style={{ color: readableSidebarAccent }}
              >
                {labels.contact}
              </p>
              <p className="truncate">{personEmail}</p>
              <p className="truncate">{personPhone}</p>
              <p className="truncate">{personLocation}</p>
            </div>
            <MiniChipRow
              template={template}
              inverted={sidebarIsDark}
              items={personSkills}
              label={labels.skills}
            />
            <div className="mt-auto">
              <MiniChipRow
                template={template}
                inverted={sidebarIsDark}
                items={personHobbies}
                label={labels.hobbies}
              />
            </div>
          </div>
          <div className="flex flex-col gap-1 p-1.5 text-slate-700">
            <div>
              <p
                className="text-[5.5px] font-bold uppercase tracking-wider"
                style={{ color: readablePrimary }}
              >
                {labels.summary}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[5px]">{personSummary}</p>
            </div>
            <div>
              <p
                className="text-[5.5px] font-bold uppercase tracking-wider"
                style={{ color: readablePrimary }}
              >
                {labels.workExperience}
              </p>
              <p className="mt-0.5 truncate font-bold text-slate-900">{personWork}</p>
              <p className="mt-0.5 line-clamp-2 text-[5px]">• {labels.demoBullet1}</p>
            </div>
            <div className="mt-auto">
              <p
                className="text-[5.5px] font-bold uppercase tracking-wider"
                style={{ color: readablePrimary }}
              >
                {labels.education}
              </p>
              <p className="mt-0.5 truncate font-bold text-slate-900">{personSchool}</p>
            </div>
          </div>
        </div>
      )}

      {template.layout === 'right-sidebar' && (
        <div className="grid h-full grid-cols-[63%_37%] text-[5.6px] leading-tight">
          <div className="flex flex-col gap-1 p-1.5 text-slate-700">
            <div>
              <p
                className={`truncate text-[7.5px] font-extrabold ${headingFont}`}
                style={{ color: readablePrimary }}
              >
                {personName}
              </p>
              <p className="truncate text-[5.2px] font-semibold" style={{ color: readableAccent }}>
                {personRole}
              </p>
            </div>
            <div>
              <p className="text-[5.4px] font-bold uppercase" style={{ color: readablePrimary }}>
                {labels.summary}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[5px]">{personSummary}</p>
            </div>
            <div>
              <p className="text-[5.4px] font-bold uppercase" style={{ color: readablePrimary }}>
                {labels.workExperience}
              </p>
              <p className="mt-0.5 truncate font-bold text-slate-900">{personWork}</p>
              <p className="mt-0.5 line-clamp-2 text-[5px]">• {labels.demoBullet2}</p>
            </div>
            <div className="mt-auto">
              <p className="text-[5.4px] font-bold uppercase" style={{ color: readablePrimary }}>
                {labels.education}
              </p>
              <p className="truncate font-bold text-slate-900">{personSchool}</p>
            </div>
          </div>
          <div
            className="flex flex-col gap-1 p-1.5"
            style={{ backgroundColor: template.sidebarColor, color: template.sidebarTextColor }}
          >
            <DemoPortrait template={template} portraitKey={portraitKey} darkBg={sidebarIsDark} />
            <div className="space-y-0.5 text-[4.6px]">
              <p className="font-bold uppercase" style={{ color: readableSidebarAccent }}>
                {labels.contact}
              </p>
              <p className="truncate">{personEmail}</p>
              <p className="truncate">{personPhone}</p>
              <p className="truncate">{personLocation}</p>
            </div>
            <MiniChipRow
              template={template}
              inverted={sidebarIsDark}
              items={personSkills}
              label={labels.skills}
            />
            <div className="mt-auto">
              <MiniChipRow
                template={template}
                inverted={sidebarIsDark}
                items={personHobbies}
                label={labels.hobbies}
              />
            </div>
          </div>
        </div>
      )}

      {template.layout === 'split-banner' && (
        <div className="flex h-full flex-col text-[5.6px] leading-tight">
          <div
            className="flex items-center justify-between gap-1.5 px-2 py-1.5 text-white"
            style={{ backgroundColor: template.primaryColor }}
          >
            <div className="min-w-0">
              <p className={`truncate text-[7.5px] font-extrabold ${headingFont}`}>{personName}</p>
              <p className="truncate text-[5.2px] opacity-95">{personRole}</p>
              <p className="mt-0.5 truncate text-[4.6px] opacity-95">{contactCompact}</p>
            </div>
            <DemoPortrait template={template} portraitKey={portraitKey} darkBg size="sm" />
          </div>
          <div className="flex flex-1 flex-col gap-1 p-1.5 text-slate-700">
            <div>
              <p className="font-bold uppercase" style={{ color: readablePrimary }}>
                {labels.summary}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[5px]">{personSummary}</p>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div className="min-w-0">
                <p className="font-bold uppercase" style={{ color: readableAccent }}>
                  {labels.workLabel}
                </p>
                <p className="mt-0.5 truncate font-bold text-slate-900">{personWork}</p>
              </div>
              <div className="min-w-0">
                <p className="font-bold uppercase" style={{ color: readableAccent }}>
                  {labels.education}
                </p>
                <p className="mt-0.5 truncate font-bold text-slate-900">{personSchool}</p>
              </div>
            </div>
            <div className="mt-auto space-y-1">
              <MiniChipRow template={template} items={personSkills} />
              <p className="truncate text-[4.8px] text-slate-600">
                <strong style={{ color: readablePrimary }}>{labels.hobbies}:</strong>{' '}
                {personHobbies.slice(0, 2).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {template.layout === 'timeline' && (
        <div className="flex h-full flex-col gap-1 p-1.5 text-[5.5px] leading-tight text-slate-700">
          <div
            className="flex items-center justify-between border-b pb-1"
            style={{ borderColor: `${template.accentColor}44` }}
          >
            <div className="min-w-0 pe-1">
              <p
                className={`truncate text-[7.5px] font-extrabold ${headingFont}`}
                style={{ color: readablePrimary }}
              >
                {personName}
              </p>
              <p className="truncate text-[5.2px] font-semibold" style={{ color: readableAccent }}>
                {personRole}
              </p>
              <p className="truncate text-[4.6px] text-slate-600">
                {personEmail} · {personLocation}
              </p>
            </div>
            <DemoPortrait template={template} portraitKey={portraitKey} size="sm" />
          </div>
          <div className="relative flex-1 space-y-1 ps-2.5">
            <div
              className="absolute bottom-1 start-0.5 top-1 w-0.5 rounded-full"
              style={{ backgroundColor: `${template.accentColor}55` }}
            />
            {[
              { title: personWork, sub: personSummary },
              { title: personSchool, sub: `${personPhone} · ${labels.verifiedCredentialLabel}` },
            ].map((node) => (
              <div key={node.title} className="relative">
                <span
                  className="absolute -start-[9px] top-0.5 h-1.5 w-1.5 rounded-full border border-white"
                  style={{ backgroundColor: template.accentColor }}
                />
                <p className="truncate font-bold text-slate-900">{node.title}</p>
                <p className="line-clamp-1 text-[4.9px] text-slate-600">{node.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-auto space-y-0.5">
            <MiniChipRow template={template} items={personSkills} />
            <p className="truncate text-[4.8px] text-slate-600">
              <strong style={{ color: readablePrimary }}>{labels.hobbies}:</strong>{' '}
              {personHobbies.slice(0, 2).join(' · ')}
            </p>
          </div>
        </div>
      )}

      {template.layout === 'minimal-swiss' && (
        <div className="flex h-full flex-col gap-1 p-1.5 text-[5.4px] leading-tight text-slate-700">
          <div className="border-t-4 pt-1" style={{ borderColor: template.primaryColor }}>
            <div className="flex items-center justify-between gap-1">
              <div className="min-w-0">
                <p
                  className={`truncate text-[7.5px] font-extrabold tracking-tight ${headingFont}`}
                  style={{ color: readablePrimary }}
                >
                  {personName}
                </p>
                <p
                  className="truncate text-[5.1px] font-semibold"
                  style={{ color: readableAccent }}
                >
                  {personRole}
                </p>
                <p className="truncate text-[4.5px] text-slate-600">{contactCompact}</p>
              </div>
              <DemoPortrait template={template} portraitKey={portraitKey} size="sm" />
            </div>
          </div>
          <div className="grid grid-cols-[32%_68%] gap-1">
            <p className="font-bold uppercase" style={{ color: readableAccent }}>
              {labels.summary}
            </p>
            <p className="line-clamp-2 text-[5px]">{personSummary}</p>
          </div>
          <div className="grid grid-cols-[32%_68%] gap-1">
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              {labels.workLabel}
            </p>
            <p className="truncate font-bold text-slate-900">{personWork}</p>
          </div>
          <div className="grid grid-cols-[32%_68%] gap-1">
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              {labels.education}
            </p>
            <p className="truncate font-bold text-slate-900">{personSchool}</p>
          </div>
          <div className="mt-auto space-y-0.5">
            <MiniChipRow template={template} items={personSkills} />
            <p className="truncate text-[4.7px] text-slate-600">
              <strong style={{ color: readablePrimary }}>{labels.hobbies}:</strong>{' '}
              {personHobbies.slice(0, 2).join(', ')}
            </p>
          </div>
        </div>
      )}

      {template.layout === 'boxed-grid' && (
        <div className="flex h-full flex-col gap-1 p-1.5 text-[5.4px] leading-tight text-slate-700">
          <div
            className="flex items-center justify-between rounded-md p-1"
            style={{ backgroundColor: template.sidebarColor }}
          >
            <div className="min-w-0 pe-1">
              <p
                className={`truncate text-[7.2px] font-extrabold ${headingFont}`}
                style={{ color: readableSidebarPrimary }}
              >
                {personName}
              </p>
              <p
                className="truncate text-[5px] font-semibold"
                style={{ color: readableSidebarAccent }}
              >
                {personRole}
              </p>
              <p className="truncate text-[4.5px] text-slate-600">{contactCompact}</p>
            </div>
            <DemoPortrait template={template} portraitKey={portraitKey} size="sm" />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-1">
            <div className="col-span-2 rounded-sm border border-slate-200 bg-white p-1">
              <p className="font-bold uppercase" style={{ color: readablePrimary }}>
                {labels.summary}
              </p>
              <p className="line-clamp-1 text-[4.9px]">{personSummary}</p>
            </div>
            <div className="min-w-0 rounded-sm border border-slate-200 bg-white p-1">
              <p className="font-bold uppercase" style={{ color: readablePrimary }}>
                {labels.workLabel}
              </p>
              <p className="mt-0.5 truncate font-semibold text-slate-900">{personWork}</p>
            </div>
            <div className="min-w-0 rounded-sm border border-slate-200 bg-white p-1">
              <p className="font-bold uppercase" style={{ color: readableAccent }}>
                {labels.education}
              </p>
              <p className="mt-0.5 truncate font-semibold text-slate-900">{personSchool}</p>
            </div>
            <div className="col-span-2 rounded-sm border border-slate-200 bg-white p-1">
              <MiniChipRow template={template} items={personSkills} />
              <p className="mt-0.5 truncate text-[4.6px] text-slate-600">
                <strong style={{ color: readablePrimary }}>{labels.hobbies}:</strong>{' '}
                {personHobbies.slice(0, 2).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}

      {template.layout === 'editorial-serif' && (
        <div className="flex h-full flex-col gap-1 p-1.5 text-center text-[5.4px] leading-tight text-slate-700">
          <div className="mx-auto flex flex-col items-center">
            <DemoPortrait template={template} portraitKey={portraitKey} size="sm" />
            <p
              className={`mt-0.5 truncate font-serif text-[7.5px] font-bold ${headingFont}`}
              style={{ color: readablePrimary }}
            >
              {personName}
            </p>
            <p className="truncate text-[5px] font-semibold" style={{ color: readableAccent }}>
              {personRole}
            </p>
            <p className="truncate text-[4.4px] text-slate-600">{contactCompact}</p>
          </div>
          <div className="space-y-0.5 text-start">
            <p
              className="border-b pb-0.5 text-[5px] font-bold uppercase tracking-wider"
              style={{ borderColor: template.primaryColor, color: readablePrimary }}
            >
              {labels.summary}
            </p>
            <p className="line-clamp-2 text-[4.9px]">{personSummary}</p>
            <p
              className="border-b pb-0.5 text-[5px] font-bold uppercase tracking-wider"
              style={{ borderColor: template.primaryColor, color: readablePrimary }}
            >
              {labels.workAndEducation}
            </p>
            <p className="truncate font-bold text-slate-900">{personWork}</p>
            <p className="truncate text-[4.8px] text-slate-700">{personSchool}</p>
          </div>
          <div className="mt-auto space-y-0.5 text-start">
            <MiniChipRow template={template} items={personSkills} />
            <p className="truncate text-[4.6px] text-slate-600">
              <strong style={{ color: readablePrimary }}>{labels.hobbies}:</strong>{' '}
              {personHobbies.slice(0, 2).join(', ')}
            </p>
          </div>
        </div>
      )}

      {template.layout === 'monogram-corner' && (
        <div className="flex h-full flex-col gap-1 p-1.5 text-[5.5px] leading-tight text-slate-700">
          <div className="flex items-center justify-between gap-1">
            <div className="flex min-w-0 items-center gap-1">
              <div
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-sm font-display text-[6.5px] font-extrabold text-white"
                style={{ backgroundColor: template.primaryColor }}
              >
                {extractInitials(personName)}
              </div>
              <div className="min-w-0">
                <p
                  className={`truncate text-[7.2px] font-extrabold ${headingFont}`}
                  style={{ color: readablePrimary }}
                >
                  {personName}
                </p>
                <p className="truncate text-[5px] font-semibold" style={{ color: readableAccent }}>
                  {personRole}
                </p>
                <p className="truncate text-[4.4px] text-slate-600">{contactCompact}</p>
              </div>
            </div>
            <DemoPortrait template={template} portraitKey={portraitKey} size="sm" />
          </div>
          <div className="h-0.5 w-full" style={{ backgroundColor: `${template.accentColor}44` }} />
          <p className="line-clamp-2 text-[5px]">{personSummary}</p>
          <div>
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              {labels.workAndEducation}
            </p>
            <p className="mt-0.5 truncate font-bold text-slate-900">{personWork}</p>
            <p className="truncate text-[4.9px] text-slate-600">{personSchool}</p>
          </div>
          <div className="mt-auto space-y-0.5">
            <MiniChipRow template={template} items={personSkills} />
            <p className="truncate text-[4.7px] text-slate-600">
              <strong style={{ color: readablePrimary }}>{labels.hobbies}:</strong>{' '}
              {personHobbies.slice(0, 2).join(', ')}
            </p>
          </div>
        </div>
      )}

      {template.layout === 'compact-dense' && (
        <div className="flex h-full flex-col gap-1 p-1.5 text-[5.5px] leading-tight text-slate-700">
          <div
            className="flex items-center justify-between border-b-2 pb-1"
            style={{ borderColor: template.primaryColor }}
          >
            <div className="min-w-0 pe-1">
              <p className="truncate text-[7.2px] font-bold" style={{ color: readablePrimary }}>
                {personName}
              </p>
              <p className="truncate text-[4.9px] text-slate-700">{personRole}</p>
              <p className="truncate text-[4.5px] text-slate-600">{contactCompact}</p>
            </div>
            <DemoPortrait template={template} portraitKey={portraitKey} size="sm" />
          </div>
          <p className="line-clamp-2 text-[5px]">{personSummary}</p>
          <div className="grid grid-cols-2 gap-1">
            <div className="min-w-0">
              <p className="truncate font-bold" style={{ color: readablePrimary }}>
                {personWork}
              </p>
              <p className="text-[4.6px] text-slate-600">{labels.workExperience}</p>
            </div>
            <div className="min-w-0">
              <p className="truncate font-bold" style={{ color: readableAccent }}>
                {personSchool}
              </p>
              <p className="text-[4.6px] text-slate-600">{labels.education}</p>
            </div>
          </div>
          <div className="mt-auto space-y-0.5">
            <MiniChipRow template={template} items={personSkills} />
            <p className="truncate text-[4.7px] text-slate-600">
              <strong style={{ color: readablePrimary }}>{labels.hobbies}:</strong>{' '}
              {personHobbies.slice(0, 2).join(', ')}
            </p>
          </div>
        </div>
      )}

      {template.layout === 'classic-top' && (
        <div className="flex h-full flex-col gap-1 p-1.5 text-[5.5px] leading-tight text-slate-700">
          <div
            className="flex items-center justify-between border-b pb-1"
            style={{ borderColor: template.primaryColor }}
          >
            <div className="min-w-0 pe-1">
              <p
                className={`truncate text-[7.5px] font-extrabold ${headingFont}`}
                style={{ color: readablePrimary }}
              >
                {personName}
              </p>
              <p className="truncate text-[5px] text-slate-700">{personRole}</p>
              <p className="truncate text-[4.5px] text-slate-600">{contactCompact}</p>
            </div>
            <DemoPortrait template={template} portraitKey={portraitKey} size="sm" />
          </div>
          <div>
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              {labels.summary}
            </p>
            <p className="mt-0.5 line-clamp-2 text-[5px]">{personSummary}</p>
          </div>
          <div>
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              {labels.workAndEducation}
            </p>
            <p className="truncate font-bold text-slate-900">{personWork}</p>
            <p className="truncate text-[4.8px] text-slate-600">{personSchool}</p>
          </div>
          <div className="mt-auto space-y-0.5">
            <MiniChipRow template={template} items={personSkills} />
            <p className="truncate text-[4.7px] text-slate-600">
              <strong style={{ color: readablePrimary }}>{labels.hobbies}:</strong>{' '}
              {personHobbies.slice(0, 2).join(', ')}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
