/**
 * Displays up to 3 locally saved Recent Use CV drafts above the fresh 20-template gallery,
 * allowing one-click resumption without forcing users back into an old workspace on entry.
 */

import type { AppLocale } from '../../../i18n/config';
import { getProfessionPresetById } from '../data/professions';
import { getTemplateById } from '../data/templates';
import type { RecentCvDraft } from '../storage';
import type { CvMakerTranslations } from '../translations';

interface RecentDraftsPanelProps {
  readonly drafts: readonly RecentCvDraft[];
  readonly locale: AppLocale;
  readonly t: CvMakerTranslations;
  readonly onResume: (draft: RecentCvDraft) => void;
  readonly onRemove: (draftId: string) => void;
  readonly onClearAll: () => void;
}

function formatRelativeTime(updatedAtIso: string, toolLabels: CvMakerTranslations['tool']): string {
  const ts = Date.parse(updatedAtIso);
  if (!Number.isFinite(ts)) return toolLabels.recentTimeJustNow;
  const diffMs = Math.max(0, Date.now() - ts);
  const diffMinutes = Math.floor(diffMs / 60_000);
  if (diffMinutes < 1) return toolLabels.recentTimeJustNow;
  if (diffMinutes < 60) {
    return toolLabels.recentTimeMinutesAgo.replace('{n}', String(diffMinutes));
  }
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return toolLabels.recentTimeHoursAgo.replace('{n}', String(diffHours));
  }
  const diffDays = Math.floor(diffHours / 24);
  return toolLabels.recentTimeDaysAgo.replace('{n}', String(diffDays));
}

function formatDraftStageLabel(draft: RecentCvDraft, t: CvMakerTranslations): string {
  if (draft.view === 'export') {
    return t.tool.recentStageLabels.export;
  }
  if (draft.view === 'template-preview') {
    return t.tool.recentStageLabels.setup;
  }
  const stepShortLabel =
    t.editor.sections[draft.activeSection]?.shortLabel ?? t.editor.sections.personal.shortLabel;
  return t.tool.recentStageLabels.editor.replace('{step}', stepShortLabel);
}

export default function RecentDraftsPanel({
  drafts,
  locale,
  t,
  onResume,
  onRemove,
  onClearAll,
}: RecentDraftsPanelProps) {
  if (drafts.length === 0) {
    return null;
  }

  return (
    <section
      data-testid="cv-recent-use-panel"
      aria-labelledby="cv-recent-use-heading"
      className="rounded-xl border border-[#e6e2d8] bg-white p-3.5 shadow-xs sm:p-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h3
            id="cv-recent-use-heading"
            className="font-display text-sm font-bold text-slate-900 sm:text-base"
          >
            {t.tool.recentSectionTitle}
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">{t.tool.recentSectionSubtitle}</p>
        </div>

        {drafts.length > 1 && (
          <button
            type="button"
            onClick={onClearAll}
            className="min-h-[36px] shrink-0 self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 sm:self-center"
          >
            {t.tool.recentClearAll}
          </button>
        )}
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {drafts.map((draft) => {
          const displayName =
            draft.formData.personal.fullName.trim() || t.tool.recentUntitledFallback;
          const template = getTemplateById(draft.formData.templateId);
          const tplMeta = t.templates[template.id] ?? {
            name: template.name,
            badge: template.badge,
            tagline: template.tagline,
          };
          const professionPreset = getProfessionPresetById(draft.formData.professionId, locale);
          const cvLang = draft.formData.cvLanguage ?? locale;
          const cvLangLabel = t.tool.cvLanguageOptions[cvLang];
          const stageLabel = formatDraftStageLabel(draft, t);
          const timeLabel = formatRelativeTime(draft.updatedAt, t.tool);

          return (
            <article
              key={draft.id}
              data-testid="cv-recent-use-card"
              className="flex min-w-0 flex-col justify-between gap-3 rounded-xl border border-[#e6e2d8] bg-[#fbfaf7] p-3.5 transition-colors hover:border-slate-300"
            >
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="truncate text-sm font-bold text-slate-900">{displayName}</p>
                  <span className="shrink-0 text-[11px] font-medium text-slate-500">
                    {timeLabel}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs font-medium text-slate-700">
                  {professionPreset.title} <span aria-hidden="true">·</span> {tplMeta.name}
                </p>
                <p className="mt-1 truncate text-[11px] text-slate-600">
                  {stageLabel} <span aria-hidden="true">·</span> {cvLangLabel}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  data-testid="cv-recent-resume-btn"
                  aria-label={t.tool.recentResumeAriaTemplate.replace('{name}', displayName)}
                  onClick={() => onResume(draft)}
                  className="min-h-[40px] flex-1 rounded-lg bg-brand-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-700 whitespace-nowrap"
                >
                  {t.tool.recentResumeBtn}
                </button>
                <button
                  type="button"
                  data-testid="cv-recent-remove-btn"
                  aria-label={t.tool.recentDeleteAriaTemplate.replace('{name}', displayName)}
                  onClick={() => onRemove(draft.id)}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-700 whitespace-nowrap"
                >
                  {t.tool.recentDeleteBtn}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
