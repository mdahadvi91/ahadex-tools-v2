/**
 * Minimizable floating Photoshop-style History & Layers Badge Panel.
 * Starts collapsed as a compact corner badge so the photo stays fully visible,
 * and expands on click to show all Layers (+ Add, Eye, Delete) and clickable History.
 */

import type { BlurStudioCopy } from './copy';
import { countTotalRegions, type LayerHistoryState, type StudioLayer } from './layers';

export type FloatingPanelTab = 'layers' | 'history';

interface FloatingHistoryPanelProps {
  readonly open: boolean;
  readonly onToggleOpen: (open: boolean) => void;
  readonly activeTab: FloatingPanelTab;
  readonly onTabChange: (tab: FloatingPanelTab) => void;
  readonly layers: readonly StudioLayer[];
  readonly activeLayerId: string;
  readonly onSelectLayer: (layerId: string) => void;
  readonly onToggleLayerVisibility: (layerId: string) => void;
  readonly onAddLayer: () => void;
  readonly onDeleteLayer: (layerId: string) => void;
  readonly history: LayerHistoryState;
  readonly onJumpHistory: (index: number) => void;
  readonly onClearAll: () => void;
  readonly effectLabels: Record<'blur' | 'pixelate' | 'solid', string>;
  readonly copy: BlurStudioCopy;
}

export default function FloatingHistoryPanel({
  open,
  onToggleOpen,
  activeTab,
  onTabChange,
  layers,
  activeLayerId,
  onSelectLayer,
  onToggleLayerVisibility,
  onAddLayer,
  onDeleteLayer,
  history,
  onJumpHistory,
  onClearAll,
  effectLabels,
  copy,
}: FloatingHistoryPanelProps) {
  const totalMarks = countTotalRegions(layers);
  const displayLayers = [...layers].reverse();

  if (!open) {
    return (
      <button
        type="button"
        data-testid="floating-history-badge"
        onClick={() => onToggleOpen(true)}
        aria-expanded="false"
        className="blur-studio-float-badge absolute end-3 top-3 z-30 flex min-h-[36px] items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold shadow-lg transition-transform active:scale-95"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="tabular-nums">
          {copy.tabs.layers} {layers.length}
        </span>
        <span className="opacity-45" aria-hidden="true">
          ·
        </span>
        <span className="tabular-nums">
          {copy.tabs.history} {history.cursor + 1}
        </span>
      </button>
    );
  }

  return (
    <div
      role="region"
      aria-label={copy.badge.historyAndLayers}
      data-testid="floating-history-panel"
      className="blur-studio-pop blur-studio-float-panel absolute end-3 top-3 z-30 flex max-h-[62vh] w-[268px] flex-col overflow-hidden rounded-xl border shadow-2xl sm:w-[290px]"
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--studio-border)] px-2.5 py-2">
        <div
          role="tablist"
          className="grid flex-1 grid-cols-2 gap-1 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-0.5"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'layers'}
            data-testid="float-tab-layers"
            onClick={() => onTabChange('layers')}
            className={`min-h-[30px] rounded-md px-2 text-[11px] font-semibold transition-colors ${
              activeTab === 'layers'
                ? 'studio-active-tab border'
                : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
            }`}
          >
            {copy.tabs.layers} ({layers.length})
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === 'history'}
            data-testid="float-tab-history"
            onClick={() => onTabChange('history')}
            className={`min-h-[30px] rounded-md px-2 text-[11px] font-semibold transition-colors ${
              activeTab === 'history'
                ? 'studio-active-tab border'
                : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
            }`}
          >
            {copy.tabs.history} ({history.entries.length})
          </button>
        </div>

        <button
          type="button"
          data-testid="floating-history-minimize"
          onClick={() => onToggleOpen(false)}
          aria-label={copy.badge.minimize}
          title={copy.badge.minimize}
          className="studio-card flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]"
        >
          —
        </button>
      </div>

      {/* Body */}
      <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
        {activeTab === 'layers' ? (
          <div className="space-y-2">
            <button
              type="button"
              onClick={onAddLayer}
              className="studio-card flex min-h-[34px] w-full items-center justify-center rounded-lg border border-dashed text-[11px] font-semibold text-[var(--studio-accent-ink)] hover:border-[var(--studio-border-strong)]"
            >
              {copy.layers.newLayerBtn}
            </button>

            <ul className="space-y-1.5">
              {displayLayers.map((layer) => {
                const isActive = layer.id === activeLayerId;
                return (
                  <li
                    key={layer.id}
                    className={`flex items-center gap-1.5 rounded-lg border p-1.5 transition-colors ${
                      isActive ? 'studio-active-tab' : 'studio-card'
                    } ${layer.visible ? '' : 'opacity-55'}`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleLayerVisibility(layer.id)}
                      aria-label={layer.visible ? copy.layers.hideLayer : copy.layers.showLayer}
                      aria-pressed={layer.visible}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[var(--studio-border)] bg-[var(--studio-bg)] text-[var(--studio-text)]"
                    >
                      {layer.visible ? (
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                        </svg>
                      ) : (
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectLayer(layer.id)}
                      className="min-w-0 flex-1 text-start"
                    >
                      <p className="truncate text-[11px] font-semibold text-[var(--studio-text)]">
                        {layer.name}
                      </p>
                      <p className="studio-text-subtle truncate text-[10px] tabular-nums">
                        {effectLabels[layer.effect]} {layer.strength}% ·{' '}
                        {copy.layers.strokesCount(layer.regions.length)}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteLayer(layer.id)}
                      aria-label={copy.layers.deleteLayer}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[var(--studio-border)] bg-[var(--studio-bg)] text-xs font-bold text-[var(--studio-danger)] hover:bg-rose-500/15"
                    >
                      ×
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] px-2.5 py-2 opacity-80">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="5"
                  y="11"
                  width="14"
                  height="10"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path d="M8 11V8a4 4 0 018 0v3" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-[var(--studio-text)]">
                  {copy.layers.baseLayerTitle}
                </p>
                <p className="studio-text-subtle truncate text-[9px]">{copy.layers.baseLayerSub}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="studio-text-subtle text-[10px] font-semibold tabular-nums">
                {copy.layers.strokesCount(totalMarks)}
              </span>
              <button
                type="button"
                onClick={onClearAll}
                disabled={totalMarks === 0}
                className="text-[10px] font-semibold text-[var(--studio-danger)] disabled:opacity-40"
              >
                {copy.history.clearAllLabel}
              </button>
            </div>
            <ol className="space-y-1">
              {history.entries.map((entry, idx) => {
                const isActive = idx === history.cursor;
                const isFuture = idx > history.cursor;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      data-testid={`float-history-item-${idx}`}
                      onClick={() => onJumpHistory(idx)}
                      className={`flex min-h-[32px] w-full items-center justify-between gap-2 rounded-lg border px-2 py-1 text-start text-[11px] transition-colors ${
                        isActive
                          ? 'studio-active-tab font-semibold'
                          : 'studio-card studio-text-muted'
                      } ${isFuture ? 'opacity-50' : ''}`}
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="font-mono text-[9px] opacity-70 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="truncate">{entry.label}</span>
                      </span>
                      {isActive && (
                        <span className="shrink-0 text-[9px] font-bold uppercase">
                          {copy.history.currentBadge}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
