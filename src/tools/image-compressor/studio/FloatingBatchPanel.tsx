/**
 * Minimizable floating Photoshop-style Batch Queue & Per-Photo Settings panel.
 * Starts collapsed as a compact corner badge so the active photo stays huge,
 * expanding on click into Queue management (Download / Remove / ZIP) and
 * independent per-photo override controls.
 */

import type { CompressionOptions } from '../types';
import { formatBytes } from '../types';
import { computeSizeDeltaLabel, type BatchAggregateStats, type BatchItem } from './batch';
import type { CompressStudioCopy } from './copy';

export type FloatingBatchTab = 'queue' | 'selected';

interface FloatingBatchPanelProps {
  readonly open: boolean;
  readonly onToggleOpen: (open: boolean) => void;
  readonly activeTab: FloatingBatchTab;
  readonly onTabChange: (tab: FloatingBatchTab) => void;
  readonly items: readonly BatchItem[];
  readonly activeId: string | null;
  readonly stats: BatchAggregateStats;
  readonly globalOptions: CompressionOptions;
  readonly onSelectItem: (id: string) => void;
  readonly onRemoveItem: (id: string) => void;
  readonly onDownloadItem: (item: BatchItem) => void;
  readonly onDownloadZip: () => void;
  readonly onClearAll: () => void;
  readonly onToggleItemCustom: (id: string, useCustom: boolean) => void;
  readonly packingZip: boolean;
  readonly busy: boolean;
  readonly copy: CompressStudioCopy;
}

export default function FloatingBatchPanel({
  open,
  onToggleOpen,
  activeTab,
  onTabChange,
  items,
  activeId,
  stats,
  globalOptions,
  onSelectItem,
  onRemoveItem,
  onDownloadItem,
  onDownloadZip,
  onClearAll,
  onToggleItemCustom,
  packingZip,
  busy,
  copy,
}: FloatingBatchPanelProps) {
  const activeItem = items.find((item) => item.id === activeId) ?? items[0] ?? null;

  if (!open) {
    return (
      <button
        type="button"
        data-testid="floating-batch-badge"
        onClick={() => onToggleOpen(true)}
        aria-expanded="false"
        className="ic-studio-float-badge absolute end-3 top-3 z-30 flex min-h-[36px] items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold shadow-lg transition-transform active:scale-95"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
          <path
            d="M7 20h12a2 2 0 002-2V8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span className="tabular-nums">
          {copy.badgeQueue} {stats.totalCount}
        </span>
        {stats.doneCount > 0 && (
          <>
            <span className="opacity-45" aria-hidden="true">
              ·
            </span>
            <span className="text-emerald-400 tabular-nums">
              {copy.badgeSaved(stats.savedPercent)}
            </span>
          </>
        )}
      </button>
    );
  }

  return (
    <div
      role="region"
      aria-label={copy.tabQueue}
      data-testid="floating-batch-panel"
      className="ic-studio-pop ic-studio-float-panel absolute end-3 top-3 z-30 flex max-h-[60vh] w-[280px] flex-col overflow-hidden rounded-xl border shadow-2xl sm:w-[310px]"
    >
      {/* Header tabs + minimize */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--studio-border)] px-2.5 py-2">
        <div
          role="tablist"
          className="grid flex-1 grid-cols-2 gap-1 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-0.5"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'queue'}
            data-testid="float-tab-queue"
            onClick={() => onTabChange('queue')}
            className={`min-h-[30px] rounded-md px-2 text-[11px] font-semibold transition-colors ${
              activeTab === 'queue'
                ? 'studio-active-tab border'
                : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
            }`}
          >
            {copy.tabQueue} ({items.length})
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'selected'}
            data-testid="float-tab-selected"
            onClick={() => onTabChange('selected')}
            className={`min-h-[30px] rounded-md px-2 text-[11px] font-semibold transition-colors ${
              activeTab === 'selected'
                ? 'studio-active-tab border'
                : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
            }`}
          >
            {copy.tabSelected}
          </button>
        </div>

        <button
          type="button"
          data-testid="floating-batch-minimize"
          onClick={() => onToggleOpen(false)}
          aria-label={copy.badgeMinimize}
          title={copy.badgeMinimize}
          className="studio-card flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]"
        >
          —
        </button>
      </div>

      {/* Body */}
      <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
        {activeTab === 'queue' ? (
          <div className="space-y-2">
            {/* Summary row */}
            <div className="flex items-center justify-between gap-2 text-[10px]">
              <span className="studio-text-subtle font-medium tabular-nums" dir="ltr">
                {stats.doneCount > 0
                  ? copy.totalSavedSummary(
                      formatBytes(stats.originalTotalBytes),
                      formatBytes(stats.outputTotalBytes),
                      stats.savedPercent,
                    )
                  : formatBytes(stats.originalTotalBytes)}
              </span>
              <button
                type="button"
                onClick={onClearAll}
                disabled={busy || items.length === 0}
                className="shrink-0 font-semibold text-[var(--studio-danger)] disabled:opacity-40"
              >
                {copy.clearAllBtn}
              </button>
            </div>

            {items.length === 0 ? (
              <p className="studio-text-subtle py-4 text-center text-[11px]">
                {copy.queueEmptyText}
              </p>
            ) : (
              <ul className="space-y-1.5">
                {items.map((item) => {
                  const isActive = item.id === activeId;
                  const delta = item.result
                    ? computeSizeDeltaLabel(item.originalSize, item.result.outputSize)
                    : null;
                  const isCustom = item.customOptions !== null;

                  return (
                    <li
                      key={item.id}
                      className={`flex items-center gap-2 rounded-lg border p-1.5 transition-colors ${
                        isActive ? 'studio-active-tab' : 'studio-card'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectItem(item.id)}
                        className="flex min-w-0 flex-1 items-center gap-2 text-start"
                      >
                        <img
                          src={item.originalUrl}
                          alt={item.file.name}
                          referrerPolicy="no-referrer"
                          className="h-9 w-9 shrink-0 rounded-md border border-[var(--studio-border)] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p
                            className="truncate text-[11px] font-semibold text-[var(--studio-text)]"
                            dir="ltr"
                          >
                            {item.file.name}
                          </p>
                          <p className="studio-text-subtle truncate text-[10px] tabular-nums">
                            <span dir="ltr">
                              {formatBytes(item.originalSize)}
                              {item.result ? ` → ${formatBytes(item.result.outputSize)}` : ''}
                            </span>
                            {delta && delta.kind !== 'same' && (
                              <span
                                className={
                                  delta.kind === 'smaller'
                                    ? ' ms-1 font-semibold text-emerald-400'
                                    : ' ms-1 font-semibold text-amber-400'
                                }
                              >
                                {delta.kind === 'smaller'
                                  ? copy.smallerPct(delta.percent)
                                  : copy.largerPct(delta.percent)}
                              </span>
                            )}
                            {isCustom && (
                              <span className="ms-1 text-[var(--studio-accent-ink)]">
                                · {copy.customTag}
                              </span>
                            )}
                          </p>
                        </div>
                      </button>

                      {item.result && (
                        <button
                          type="button"
                          onClick={() => onDownloadItem(item)}
                          title={copy.downloadBtn}
                          aria-label={copy.downloadBtn}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[var(--studio-border)] bg-[var(--studio-bg)] text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        disabled={busy}
                        aria-label={copy.removePhotoAria}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[var(--studio-border)] bg-[var(--studio-bg)] text-xs font-bold text-[var(--studio-danger)] hover:bg-rose-500/15 disabled:opacity-40"
                      >
                        ×
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {stats.doneCount > 1 && (
              <button
                type="button"
                onClick={onDownloadZip}
                disabled={packingZip || busy}
                className="studio-primary-btn mt-1 flex min-h-[34px] w-full items-center justify-center rounded-lg px-3 text-[11px] font-semibold disabled:opacity-50"
              >
                {packingZip ? copy.packingZip : copy.downloadZipBtn(stats.doneCount)}
              </button>
            )}
          </div>
        ) : activeItem ? (
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-2">
              <img
                src={activeItem.originalUrl}
                alt={activeItem.file.name}
                referrerPolicy="no-referrer"
                className="h-11 w-11 shrink-0 rounded-md object-cover"
              />
              <div className="min-w-0 flex-1">
                <p
                  className="truncate text-[11px] font-semibold text-[var(--studio-text)]"
                  dir="ltr"
                >
                  {activeItem.file.name}
                </p>
                <p className="studio-text-subtle text-[10px] tabular-nums" dir="ltr">
                  {activeItem.originalWidth > 0
                    ? `${activeItem.originalWidth}×${activeItem.originalHeight} · `
                    : ''}
                  {formatBytes(activeItem.originalSize)}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-[var(--studio-text)]">
                {copy.selectedSummaryTitle}
              </p>
              <p className="studio-text-subtle text-[11px] leading-relaxed">
                {activeItem.customOptions ? copy.selectedHintCustom : copy.selectedHintGlobal}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-1.5">
              <button
                type="button"
                onClick={() => onToggleItemCustom(activeItem.id, false)}
                className={`flex min-h-[34px] items-center justify-between rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
                  activeItem.customOptions === null
                    ? 'studio-active-tab'
                    : 'studio-card studio-text-muted'
                }`}
              >
                <span>{copy.useBatchSettingsBtn}</span>
                <span className="font-mono text-[10px] uppercase opacity-75" dir="ltr">
                  {globalOptions.format} ·{' '}
                  {globalOptions.format === 'png'
                    ? '100%'
                    : `${Math.round(globalOptions.quality * 100)}%`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToggleItemCustom(activeItem.id, true)}
                className={`flex min-h-[34px] items-center justify-between rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
                  activeItem.customOptions !== null
                    ? 'studio-active-tab'
                    : 'studio-card studio-text-muted'
                }`}
              >
                <span>{copy.customizeThisBtn}</span>
                {activeItem.customOptions && (
                  <span className="font-mono text-[10px] uppercase opacity-80" dir="ltr">
                    {activeItem.customOptions.format} ·{' '}
                    {activeItem.customOptions.format === 'png'
                      ? '100%'
                      : `${Math.round(activeItem.customOptions.quality * 100)}%`}
                  </span>
                )}
              </button>
            </div>
          </div>
        ) : (
          <p className="studio-text-subtle py-4 text-center text-[11px]">{copy.queueEmptyText}</p>
        )}
      </div>
    </div>
  );
}
