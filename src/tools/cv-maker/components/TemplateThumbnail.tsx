/**
 * Miniature architectural preview card for each of the 30 CV templates.
 * Shows realistic miniature demo CV data (avatar, name, role, summary, work history,
 * education, and skills) styled uniquely to each template's layout and palette.
 */

import type { CvTemplate } from '../types';

interface TemplateThumbnailProps {
  readonly template: CvTemplate;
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

/**
 * Guarantees WCAG 2.2 AA (>= 5.0:1) contrast for miniature CV thumbnail ink
 * while preserving the hue character of each template's signature color.
 */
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
  darkBg = false,
  size = 'md',
}: {
  template: CvTemplate;
  darkBg?: boolean;
  size?: 'sm' | 'md';
}) {
  const radius =
    template.photoShape === 'circle'
      ? 'rounded-full'
      : template.photoShape === 'rounded'
        ? 'rounded-md'
        : 'rounded-xs';
  const dim = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7';
  const readableInk = ensureAccessibleColor(template.primaryColor, template.surfaceColor);

  return (
    <div
      className={`flex ${dim} shrink-0 items-center justify-center overflow-hidden border ${radius}`}
      style={{
        borderColor: darkBg ? 'rgba(255,255,255,0.55)' : template.accentColor,
        backgroundColor: darkBg ? 'rgba(255,255,255,0.16)' : `${template.accentColor}1c`,
        color: darkBg ? '#ffffff' : readableInk,
      }}
      aria-hidden="true"
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="8.5" r="3.6" />
        <path d="M5.5 19.2c.6-3.3 3.3-5.2 6.5-5.2s5.9 1.9 6.5 5.2H5.5z" />
      </svg>
    </div>
  );
}

function MiniSkillChips({
  template,
  inverted = false,
  skills = ['TypeScript', 'React', 'SQL'],
}: {
  template: CvTemplate;
  inverted?: boolean;
  skills?: readonly string[];
}) {
  const chipInk = inverted
    ? '#ffffff'
    : ensureAccessibleColor(template.primaryColor, template.surfaceColor);

  return (
    <div className="flex flex-wrap gap-0.5">
      {skills.map((skill) => (
        <span
          key={skill}
          className="rounded-xs px-1 py-px text-[5.5px] font-semibold leading-tight"
          style={{
            backgroundColor: inverted ? 'rgba(255,255,255,0.18)' : `${template.accentColor}16`,
            color: chipInk,
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}

export default function TemplateThumbnail({ template }: TemplateThumbnailProps) {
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

  return (
    <div
      className="cv-maker-thumb-paper relative w-full overflow-hidden rounded-lg border border-slate-200 shadow-xs transition-transform duration-200 group-hover:scale-[1.015]"
      style={{ backgroundColor: template.surfaceColor }}
      aria-hidden="true"
    >
      {template.layout === 'left-sidebar' && (
        <div className="grid h-full grid-cols-[36%_64%] text-[6px] leading-tight">
          <div
            className="flex flex-col gap-1.5 p-2"
            style={{ backgroundColor: template.sidebarColor, color: template.sidebarTextColor }}
          >
            <DemoPortrait template={template} darkBg={sidebarIsDark} />
            <div>
              <p className={`text-[7px] font-extrabold leading-tight ${headingFont}`}>
                Alex Morgan
              </p>
              <p className="mt-0.5 text-[5.5px] opacity-95">Lead Engineer</p>
            </div>
            <div className="space-y-0.5 text-[5px] opacity-95">
              <p
                className="font-bold uppercase tracking-wider"
                style={{ color: readableSidebarAccent }}
              >
                Contact
              </p>
              <p className="truncate">alex@mail.com</p>
              <p>London, UK</p>
            </div>
            <div className="mt-auto space-y-1">
              <p
                className="text-[5px] font-bold uppercase tracking-wider"
                style={{ color: readableSidebarAccent }}
              >
                Skills
              </p>
              <MiniSkillChips template={template} inverted={sidebarIsDark} />
            </div>
          </div>
          <div className="flex flex-col gap-1.5 p-2 text-slate-700">
            <div>
              <p
                className="text-[6px] font-bold uppercase tracking-wider"
                style={{ color: readablePrimary }}
              >
                Summary
              </p>
              <p className="mt-0.5 line-clamp-2 text-[5.5px]">
                5+ yrs building fast web apps, scalable APIs &amp; reliable cloud systems.
              </p>
            </div>
            <div>
              <p
                className="text-[6px] font-bold uppercase tracking-wider"
                style={{ color: readablePrimary }}
              >
                Experience
              </p>
              <p className="mt-0.5 font-bold text-slate-900">Senior Engineer · Northstar</p>
              <p className="text-[5px] text-slate-600">2023 – Present · London</p>
              <p className="mt-0.5 line-clamp-2 text-[5.5px]">
                • Scaled core apps to 1.4M monthly visits.
              </p>
            </div>
            <div className="mt-auto">
              <p
                className="text-[6px] font-bold uppercase tracking-wider"
                style={{ color: readablePrimary }}
              >
                Education
              </p>
              <p className="mt-0.5 font-bold text-slate-900">B.Sc. Computer Science</p>
              <p className="text-[5px] text-slate-600">Univ. of Leeds · 2020</p>
            </div>
          </div>
        </div>
      )}

      {template.layout === 'right-sidebar' && (
        <div className="grid h-full grid-cols-[64%_36%] text-[6px] leading-tight">
          <div className="flex flex-col gap-1.5 p-2 text-slate-700">
            <div>
              <p
                className={`text-[8px] font-extrabold ${headingFont}`}
                style={{ color: readablePrimary }}
              >
                Claire Vance
              </p>
              <p className="text-[5.5px] font-semibold" style={{ color: readableAccent }}>
                Product &amp; UI Designer
              </p>
            </div>
            <div>
              <p className="text-[6px] font-bold uppercase" style={{ color: readablePrimary }}>
                Profile
              </p>
              <p className="mt-0.5 line-clamp-2 text-[5.5px]">
                Human-centered designer crafting clean systems &amp; WCAG workflows.
              </p>
            </div>
            <div>
              <p className="text-[6px] font-bold uppercase" style={{ color: readablePrimary }}>
                Experience
              </p>
              <p className="mt-0.5 font-bold text-slate-900">Lead Designer · HarborPay</p>
              <p className="text-[5px] text-slate-600">2022 – Present</p>
              <p className="mt-0.5 line-clamp-2 text-[5.5px]">
                • Lifted onboarding completion by 27%.
              </p>
            </div>
            <div className="mt-auto">
              <p className="text-[6px] font-bold uppercase" style={{ color: readablePrimary }}>
                Education
              </p>
              <p className="font-bold text-slate-900">B.Des. Interaction Design</p>
            </div>
          </div>
          <div
            className="flex flex-col gap-1.5 p-2"
            style={{ backgroundColor: template.sidebarColor, color: template.sidebarTextColor }}
          >
            <DemoPortrait template={template} darkBg={sidebarIsDark} />
            <div className="space-y-0.5 text-[5px]">
              <p className="font-bold uppercase" style={{ color: readableSidebarAccent }}>
                Contact
              </p>
              <p className="truncate">claire@mail.com</p>
              <p>Toronto, CA</p>
            </div>
            <div className="mt-auto space-y-1">
              <p
                className="text-[5px] font-bold uppercase"
                style={{ color: readableSidebarAccent }}
              >
                Skills
              </p>
              <MiniSkillChips
                template={template}
                inverted={sidebarIsDark}
                skills={['Figma', 'UX', 'CSS']}
              />
            </div>
          </div>
        </div>
      )}

      {template.layout === 'split-banner' && (
        <div className="flex h-full flex-col text-[6px] leading-tight">
          <div
            className="flex items-center justify-between gap-1.5 px-2.5 py-2 text-white"
            style={{ backgroundColor: template.primaryColor }}
          >
            <div className="min-w-0">
              <p className={`truncate text-[8px] font-extrabold ${headingFont}`}>Jordan Reid</p>
              <p className="truncate text-[5.5px] opacity-95">Operations Manager</p>
              <p className="mt-0.5 truncate text-[5px] opacity-95">Seattle · +1 555 234 89</p>
            </div>
            <DemoPortrait template={template} darkBg size="sm" />
          </div>
          <div className="flex flex-1 flex-col gap-1.5 p-2 text-slate-700">
            <div>
              <p className="font-bold uppercase" style={{ color: readablePrimary }}>
                Summary
              </p>
              <p className="mt-0.5 line-clamp-2 text-[5.5px]">
                Delivered 14 enterprise rollouts on budget with 96% SLA adherence.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div>
                <p className="font-bold uppercase" style={{ color: readableAccent }}>
                  Experience
                </p>
                <p className="mt-0.5 font-bold text-slate-900">Vertex Cloud</p>
                <p className="text-[5px] text-slate-600">2021 – Present</p>
              </div>
              <div>
                <p className="font-bold uppercase" style={{ color: readableAccent }}>
                  Education
                </p>
                <p className="mt-0.5 font-bold text-slate-900">B.A. Business</p>
                <p className="text-[5px] text-slate-600">Univ. Washington</p>
              </div>
            </div>
            <div className="mt-auto">
              <MiniSkillChips template={template} skills={['Agile', 'PMP', 'Budgets']} />
            </div>
          </div>
        </div>
      )}

      {template.layout === 'timeline' && (
        <div className="flex h-full flex-col gap-1.5 p-2 text-[6px] leading-tight text-slate-700">
          <div
            className="flex items-center justify-between border-b pb-1.5"
            style={{ borderColor: `${template.accentColor}44` }}
          >
            <div>
              <p
                className={`text-[8px] font-extrabold ${headingFont}`}
                style={{ color: readablePrimary }}
              >
                Samir Hasan
              </p>
              <p className="text-[5.5px] font-semibold" style={{ color: readableAccent }}>
                Data &amp; BI Analyst · Chicago
              </p>
              <p className="text-[4.8px] text-slate-600">samir@mail.com</p>
            </div>
            <DemoPortrait template={template} size="sm" />
          </div>
          <div className="relative flex-1 space-y-1.5 pl-2.5">
            <div
              className="absolute bottom-1 left-0.5 top-1 w-0.5 rounded-full"
              style={{ backgroundColor: `${template.accentColor}55` }}
            />
            {[
              { title: 'Data Analyst · Clearview', sub: 'SQL & Power BI forecasting' },
              { title: 'B.S. Statistics · UIUC', sub: 'GPA 3.8 · Econometrics' },
            ].map((node) => (
              <div key={node.title} className="relative">
                <span
                  className="absolute -left-[9px] top-0.5 h-1.5 w-1.5 rounded-full border border-white"
                  style={{ backgroundColor: template.accentColor }}
                />
                <p className="font-bold text-slate-900">{node.title}</p>
                <p className="text-[5.2px] text-slate-600">{node.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-auto">
            <MiniSkillChips template={template} skills={['SQL', 'Python', 'Power BI']} />
          </div>
        </div>
      )}

      {template.layout === 'minimal-swiss' && (
        <div className="flex h-full flex-col gap-1.5 p-2 text-[6px] leading-tight text-slate-700">
          <div className="border-t-4 pt-1.5" style={{ borderColor: template.primaryColor }}>
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-[8px] font-extrabold tracking-tight ${headingFont}`}
                  style={{ color: readablePrimary }}
                >
                  Daniel Kim
                </p>
                <p className="text-[5.5px] font-semibold" style={{ color: readableAccent }}>
                  Civil Engineer · Malaysia
                </p>
              </div>
              <DemoPortrait template={template} size="sm" />
            </div>
          </div>
          <div className="grid grid-cols-[32%_68%] gap-1.5">
            <p className="font-bold uppercase" style={{ color: readableAccent }}>
              Profile
            </p>
            <p className="line-clamp-2 text-[5.5px]">
              Structural analysis, site QA/QC &amp; BOQ estimation.
            </p>
          </div>
          <div className="grid grid-cols-[32%_68%] gap-1.5">
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              Work
            </p>
            <div>
              <p className="font-bold text-slate-900">Bridgeway Ltd.</p>
              <p className="text-[5.2px] text-slate-600">2022 – Present</p>
            </div>
          </div>
          <div className="grid grid-cols-[32%_68%] gap-1.5">
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              Degree
            </p>
            <p className="font-bold text-slate-900">B.Eng. Civil Eng.</p>
          </div>
          <div className="mt-auto">
            <MiniSkillChips template={template} skills={['AutoCAD', 'ETABS', 'BOQ']} />
          </div>
        </div>
      )}

      {template.layout === 'boxed-grid' && (
        <div className="flex h-full flex-col gap-1.5 p-2 text-[6px] leading-tight text-slate-700">
          <div
            className="flex items-center justify-between rounded-md p-1.5"
            style={{ backgroundColor: template.sidebarColor }}
          >
            <div>
              <p
                className={`text-[7.5px] font-extrabold ${headingFont}`}
                style={{ color: readableSidebarPrimary }}
              >
                Maya Lin
              </p>
              <p className="text-[5.2px] font-semibold" style={{ color: readableSidebarAccent }}>
                Brand Designer
              </p>
            </div>
            <DemoPortrait template={template} size="sm" />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-1">
            <div className="rounded-sm border border-slate-200 bg-white p-1">
              <p className="font-bold uppercase" style={{ color: readablePrimary }}>
                Work
              </p>
              <p className="mt-0.5 font-semibold text-slate-900">Atelier Nine</p>
              <p className="text-[5px] text-slate-600">2021 – Now</p>
            </div>
            <div className="rounded-sm border border-slate-200 bg-white p-1">
              <p className="font-bold uppercase" style={{ color: readableAccent }}>
                School
              </p>
              <p className="mt-0.5 font-semibold text-slate-900">B.A. Design</p>
              <p className="text-[5px] text-slate-600">RMIT Univ.</p>
            </div>
            <div className="col-span-2 rounded-sm border border-slate-200 bg-white p-1">
              <p className="mb-0.5 font-bold uppercase" style={{ color: readablePrimary }}>
                Skills
              </p>
              <MiniSkillChips template={template} skills={['Illustrator', 'Identity', 'Print']} />
            </div>
          </div>
        </div>
      )}

      {template.layout === 'editorial-serif' && (
        <div className="flex h-full flex-col gap-1 p-2 text-center text-[6px] leading-tight text-slate-700">
          <div className="mx-auto flex flex-col items-center">
            <DemoPortrait template={template} size="sm" />
            <p
              className={`mt-1 font-serif text-[8px] font-bold ${headingFont}`}
              style={{ color: readablePrimary }}
            >
              Dr. Elena Rostova
            </p>
            <p className="text-[5.2px] font-semibold" style={{ color: readableAccent }}>
              Academic Lecturer · UK · elena@mail.com
            </p>
          </div>
          <div className="space-y-1 text-left">
            <p
              className="border-b pb-0.5 text-[5.5px] font-bold uppercase tracking-wider"
              style={{ borderColor: template.primaryColor, color: readablePrimary }}
            >
              Summary
            </p>
            <p className="line-clamp-2 text-[5.2px]">
              6+ yrs teaching STEM seminars &amp; peer-reviewed research.
            </p>
            <p
              className="border-b pb-0.5 text-[5.5px] font-bold uppercase tracking-wider"
              style={{ borderColor: template.primaryColor, color: readablePrimary }}
            >
              Experience
            </p>
            <p className="font-bold text-slate-900">Midlands Institute · 2021–Now</p>
            <p
              className="border-b pb-0.5 text-[5.5px] font-bold uppercase tracking-wider"
              style={{ borderColor: template.primaryColor, color: readablePrimary }}
            >
              Education
            </p>
            <p className="font-bold text-slate-900">M.Phil. Applied Sciences · Sheffield</p>
          </div>
          <div className="mt-auto">
            <MiniSkillChips template={template} skills={['Curriculum', 'Research', 'LaTeX']} />
          </div>
        </div>
      )}

      {template.layout === 'monogram-corner' && (
        <div className="flex h-full flex-col gap-1.5 p-2 text-[6px] leading-tight text-slate-700">
          <div className="flex items-center gap-1.5">
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-display text-[8px] font-extrabold text-white"
              style={{ backgroundColor: template.primaryColor }}
            >
              AM
            </div>
            <div className="min-w-0">
              <p
                className={`truncate text-[7.5px] font-extrabold ${headingFont}`}
                style={{ color: readablePrimary }}
              >
                Alex Morgan
              </p>
              <p className="truncate text-[5.2px] font-semibold" style={{ color: readableAccent }}>
                Senior Product Manager
              </p>
            </div>
          </div>
          <div className="h-0.5 w-full" style={{ backgroundColor: `${template.accentColor}44` }} />
          <p className="line-clamp-2 text-[5.5px]">
            Product strategy, agile delivery &amp; high-growth SaaS roadmaps.
          </p>
          <div>
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              Work &amp; Education
            </p>
            <p className="mt-0.5 font-bold text-slate-900">HarborPay Financial · 2021–Now</p>
            <p className="text-[5.2px] text-slate-600">B.Sc. Computer Science · Leeds</p>
          </div>
          <div className="mt-auto">
            <MiniSkillChips template={template} skills={['Strategy', 'Agile', 'Analytics']} />
          </div>
        </div>
      )}

      {template.layout === 'compact-dense' && (
        <div className="flex h-full flex-col gap-1 p-2 text-[6px] leading-tight text-slate-700">
          <div
            className="flex items-center justify-between border-b-2 pb-1"
            style={{ borderColor: template.primaryColor }}
          >
            <div>
              <p className="text-[7.5px] font-bold" style={{ color: readablePrimary }}>
                Noah Patel
              </p>
              <p className="text-[5px] text-slate-600">Accountant · ACCA · Dubai</p>
            </div>
            <DemoPortrait template={template} size="sm" />
          </div>
          <p className="line-clamp-2 text-[5.3px]">
            IFRS reporting, cash flow forecasting &amp; clean external audit readiness.
          </p>
          <div className="grid grid-cols-2 gap-1">
            <div>
              <p className="font-bold" style={{ color: readablePrimary }}>
                Sterling Group
              </p>
              <p className="text-[5px] text-slate-600">2021 – Present</p>
            </div>
            <div>
              <p className="font-bold" style={{ color: readableAccent }}>
                M.Sc. Finance
              </p>
              <p className="text-[5px] text-slate-600">Manchester Univ.</p>
            </div>
          </div>
          <div className="mt-auto">
            <MiniSkillChips template={template} skills={['IFRS', 'FP&A', 'SAP']} />
          </div>
        </div>
      )}

      {template.layout === 'classic-top' && (
        <div className="flex h-full flex-col gap-1 p-2 text-[6px] leading-tight text-slate-700">
          <div
            className="flex items-center justify-between border-b pb-1"
            style={{ borderColor: template.primaryColor }}
          >
            <div>
              <p
                className={`text-[8px] font-extrabold ${headingFont}`}
                style={{ color: readablePrimary }}
              >
                Alex Morgan
              </p>
              <p className="text-[5.2px] text-slate-600">Senior Engineer · London</p>
              <p className="text-[5px] text-slate-600">alex@mail.com · +1 555 234</p>
            </div>
            <DemoPortrait template={template} size="sm" />
          </div>
          <div>
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              Summary
            </p>
            <p className="mt-0.5 line-clamp-2 text-[5.3px]">
              Delivering measurable web performance, testing &amp; team leadership.
            </p>
          </div>
          <div>
            <p className="font-bold uppercase" style={{ color: readablePrimary }}>
              Experience &amp; Education
            </p>
            <p className="font-bold text-slate-900">Northstar Digital · 2023–Now</p>
            <p className="text-[5px] text-slate-600">B.Sc. Computer Science · Univ. of Leeds</p>
          </div>
          <div className="mt-auto">
            <MiniSkillChips template={template} skills={['TypeScript', 'Node.js', 'SQL']} />
          </div>
        </div>
      )}
    </div>
  );
}
