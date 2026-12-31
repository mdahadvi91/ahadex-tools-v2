/**
 * Minimizable Photoshop-style corner badge expanding into the Cutout Studio's
 * History & Backdrop panel.
 */

import { useState } from 'react';
import type { RemoveBgStudioCopy } from './copy';
import {
  BACKDROP_PRESETS,
  type BackdropPresetId,
  type ExportFormat,
  type HistoryStack,
} from './mask';

interface FloatingHistoryPanelProps {
  readonly copy: RemoveBgStudioCopy;
  readonly history: HistoryStack | null;
  readonly backdropPreset: BackdropPresetId;
  readonly customBgColor: string;
  readonly includeBackdropOnExport: boolean;
  readonly exportFormat: ExportFormat;
  readonly onSelectHistoryIndex: (index: number) => void;
  readonly onResetMask: () => void;
  readonly onSelectBackdrop: (preset: BackdropPresetId) => void;
  readonly onChangeCustomColor: (hex: string) => void;
  readonly onToggleIncludeBackdrop: (include: boolean) => void;
  readonly onChangeExportFormat: (format: ExportFormat) => void;
  readonly defaultExpanded?: boolean;
}

type PanelTab = 'history' | 'backdrop';

export default function FloatingHistoryPanel({
  copy,
  history,
  backdropPreset,
  customBgColor,
  includeBackdropOnExport,
  exportFormat,
  onSelectHistoryIndex,
  onResetMask,
  onSelectBackdrop,
  onChangeCustomColor,
  onToggleIncludeBackdrop,
  onChangeExportFormat,
  defaultExpanded = false,
}: FloatingHistoryPanelProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [activeTab, setActiveTab] = useState<PanelTab>('history');

  const count = history?.entries.length ?? 0;
  const badgeLabel = copy.panelBadgeTemplate.replace('{count}', String(count));

  if (!expanded) {
    return (
      <div className="pointer-events-auto absolute top-3 end-3 z-30">
        <button
          type="button"
          data-testid="rb-history-toggle"
          onClick={() => setExpanded(true)}
          aria-expanded={false}
          className="rb-studio-float-badge inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-lg transition-transform hover:scale-[1.02]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <span>{badgeLabel}</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      data-testid="rb-history-panel"
      aria-label={activeTab === 'history' ? copy.tabHistory : copy.tabBackdrop}
      className="rb-studio-float-panel rb-studio-pop pointer-events-auto absolute top-3 end-3 z-30 flex max-h-[calc(100%-24px)] w-[min(328px,calc(100vw-24px))] flex-col overflow-hidden rounded-xl border shadow-2xl"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--studio-border)] px-3 py-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            data-testid="rb-tab-history"
            onClick={() => setActiveTab('history')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
              activeTab === 'history'
                ? 'studio-active-tab'
                : 'border-transparent studio-text-muted hover:bg-white/5'
            }`}
          >
            {copy.tabHistory} ({count})
          </button>
          <button
            type="button"
            data-testid="rb-tab-backdrop"
            onClick={() => setActiveTab('backdrop')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
              activeTab === 'backdrop'
                ? 'studio-active-tab'
                : 'border-transparent studio-text-muted hover:bg-white/5'
            }`}
          >
            {copy.tabBackdrop}
          </button>
        </div>
        <button
          type="button"
          data-testid="rb-history-minimize"
          onClick={() => setExpanded(false)}
          aria-label="Minimize panel"
          className="cursor-pointer rounded-md p-1 studio-text-muted transition-colors hover:bg-white/10"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
          </svg>
        </button>
      </div>

      {activeTab === 'history' ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="max-h-60 flex-1 space-y-1 overflow-y-auto p-2">
            {!history || history.entries.length === 0 ? (
              <p className="px-2 py-4 text-center text-xs studio-text-subtle">
                {copy.historyEmpty}
              </p>
            ) : (
              [...history.entries].reverse().map((entry, revIdx) => {
                const realIdx = history.entries.length - 1 - revIdx;
                const isActive = realIdx === history.activeIndex;
                const isUndone = realIdx > history.activeIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onSelectHistoryIndex(realIdx)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-start text-xs transition-colors ${
                      isActive
                        ? 'studio-active-tab font-semibold'
                        : isUndone
                          ? 'border-transparent opacity-50 hover:opacity-80 studio-text-muted'
                          : 'border-transparent studio-text-muted hover:bg-white/5'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-black/20 font-mono text-[10px]"
                        aria-hidden="true"
                      >
                        {realIdx + 1}
                      </span>
                      <span className="truncate">{copy.historyKinds[entry.kind]}</span>
                    </span>
                    <span dir="ltr" className="shrink-0 font-mono text-[10px] opacity-80">
                      {Math.round(entry.transparentRatio * 100)}%
                    </span>
                  </button>
                );
              })
            )}
          </div>
          <div className="border-t border-[var(--studio-border)] p-2">
            <button
              type="button"
              onClick={onResetMask}
              disabled={!history || history.entries.length <= 1}
              className="w-full cursor-pointer rounded-lg border border-[var(--studio-border)] px-3 py-1.5 text-xs font-semibold studio-text-muted transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copy.historyResetMask}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 overflow-y-auto p-3 text-xs">
          <div>
            <p className="mb-2 font-semibold">{copy.backdropHeading}</p>
            <div className="grid grid-cols-4 gap-1.5">
              {BACKDROP_PRESETS.map((preset) => {
                const selected = backdropPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    data-testid={`rb-panel-bg-${preset.id}`}
                    onClick={() => onSelectBackdrop(preset.id)}
                    aria-pressed={selected}
                    className={`flex cursor-pointer flex-col items-center gap-1 rounded-lg border p-1.5 transition-colors ${
                      selected
                        ? 'studio-active-tab'
                        : 'border-[var(--studio-border)] studio-text-muted hover:bg-white/5'
                    }`}
                  >
                    <span
                      className={`block h-5 w-full rounded border border-white/25 ${
                        preset.id === 'transparent' ? 'rb-checker-mini' : ''
                      }`}
                      style={preset.hex ? { backgroundColor: preset.hex } : undefined}
                      aria-hidden="true"
                    />
                    <span className="max-w-full truncate text-[10px]">
                      {copy.backdropPresets[preset.id]}
                    </span>
                  </button>
                );
              })}

              <label
                className={`flex cursor-pointer flex-col items-center gap-1 rounded-lg border p-1.5 transition-colors ${
                  backdropPreset === 'custom'
                    ? 'studio-active-tab'
                    : 'border-[var(--studio-border)] studio-text-muted hover:bg-white/5'
                }`}
              >
                <input
                  type="color"
                  value={customBgColor}
                  aria-label={copy.customColorAria}
                  onChange={(e) => {
                    onChangeCustomColor(e.target.value);
                    onSelectBackdrop('custom');
                  }}
                  className="h-5 w-full cursor-pointer rounded border-0 bg-transparent p-0"
                />
                <span className="max-w-full truncate text-[10px]">
                  {copy.backdropPresets.custom}
                </span>
              </label>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-[var(--studio-border)] pt-3">
            <p className="font-semibold">{copy.exportHeading}</p>

            <label className="flex cursor-pointer items-start gap-2">
              <input
                type="checkbox"
                data-testid="rb-include-backdrop-checkbox"
                checked={includeBackdropOnExport && backdropPreset !== 'transparent'}
                disabled={backdropPreset === 'transparent'}
                onChange={(e) => onToggleIncludeBackdrop(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 accent-sky-500"
              />
              <span className="leading-snug studio-text-muted">
                {backdropPreset === 'transparent'
                  ? copy.exportTransparentLabel
                  : copy.exportWithBackdropLabel}
              </span>
            </label>

            {backdropPreset === 'transparent' && (
              <p className="text-[11px] leading-snug studio-text-subtle">
                {copy.exportTransparentHint}
              </p>
            )}

            {includeBackdropOnExport && backdropPreset !== 'transparent' && (
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="studio-text-subtle">{copy.exportFormatLabel}</span>
                <div className="inline-flex overflow-hidden rounded-lg border border-[var(--studio-border)]">
                  <button
                    type="button"
                    onClick={() => onChangeExportFormat('png')}
                    className={`cursor-pointer px-2.5 py-1 text-[11px] font-semibold ${
                      exportFormat === 'png'
                        ? 'studio-active-tab'
                        : 'studio-text-muted hover:bg-white/5'
                    }`}
                  >
                    PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeExportFormat('jpeg')}
                    className={`cursor-pointer px-2.5 py-1 text-[11px] font-semibold ${
                      exportFormat === 'jpeg'
                        ? 'studio-active-tab'
                        : 'studio-text-muted hover:bg-white/5'
                    }`}
                  >
                    JPG
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
