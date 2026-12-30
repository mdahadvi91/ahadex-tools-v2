/**
 * Pure, immutable Photoshop-style History Timeline & Layer utility engine
 * for the Privacy Photo Blur & Redact Studio.
 */

import type { RedactionRegion } from '../types';

export interface HistoryEntry {
  readonly id: string;
  readonly label: string;
  readonly regions: readonly RedactionRegion[];
  readonly hiddenIds: readonly string[];
  readonly selectedId: string | null;
}

export interface StudioHistoryState {
  readonly entries: readonly HistoryEntry[];
  readonly cursor: number;
}

export const MAX_HISTORY_ENTRIES = 35;

export function createInitialHistory(label: string): StudioHistoryState {
  return {
    entries: [
      {
        id: 'hist-0',
        label,
        regions: [],
        hiddenIds: [],
        selectedId: null,
      },
    ],
    cursor: 0,
  };
}

export function getCurrentHistoryEntry(state: StudioHistoryState): HistoryEntry {
  return state.entries[state.cursor] ?? state.entries[0]!;
}

export function pushHistorySnapshot(
  state: StudioHistoryState,
  label: string,
  nextRegions: readonly RedactionRegion[],
  nextHiddenIds: readonly string[],
  nextSelectedId: string | null,
): StudioHistoryState {
  const truncated = state.entries.slice(0, state.cursor + 1);
  const newEntry: HistoryEntry = {
    id: `hist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label,
    regions: nextRegions,
    hiddenIds: nextHiddenIds,
    selectedId: nextSelectedId,
  };
  const combined = [...truncated, newEntry];
  const trimmed =
    combined.length > MAX_HISTORY_ENTRIES
      ? combined.slice(combined.length - MAX_HISTORY_ENTRIES)
      : combined;
  return {
    entries: trimmed,
    cursor: trimmed.length - 1,
  };
}

export function canUndoHistory(state: StudioHistoryState): boolean {
  return state.cursor > 0;
}

export function canRedoHistory(state: StudioHistoryState): boolean {
  return state.cursor < state.entries.length - 1;
}

export function stepHistory(state: StudioHistoryState, delta: -1 | 1): StudioHistoryState {
  const nextCursor = Math.max(0, Math.min(state.entries.length - 1, state.cursor + delta));
  if (nextCursor === state.cursor) return state;
  return { ...state, cursor: nextCursor };
}

export function jumpHistoryToIndex(state: StudioHistoryState, index: number): StudioHistoryState {
  if (!Number.isInteger(index) || index < 0 || index >= state.entries.length) return state;
  if (index === state.cursor) return state;
  return { ...state, cursor: index };
}

export function toggleHiddenId(hiddenIds: readonly string[], id: string): string[] {
  return hiddenIds.includes(id) ? hiddenIds.filter((item) => item !== id) : [...hiddenIds, id];
}

export function filterVisibleRegions(
  regions: readonly RedactionRegion[],
  hiddenIds: readonly string[],
): RedactionRegion[] {
  if (hiddenIds.length === 0) return [...regions];
  const hiddenSet = new Set(hiddenIds);
  return regions.filter((region) => !hiddenSet.has(region.id));
}

export function moveRegionLayerOrder(
  regions: readonly RedactionRegion[],
  id: string,
  direction: 'up' | 'down',
): RedactionRegion[] {
  const index = regions.findIndex((r) => r.id === id);
  if (index < 0) return [...regions];
  // Visual layer list shows top-most layer (last in array) first, so "up" moves toward end.
  const targetIndex = direction === 'up' ? index + 1 : index - 1;
  if (targetIndex < 0 || targetIndex >= regions.length) return [...regions];
  const copy = [...regions];
  const [item] = copy.splice(index, 1);
  if (!item) return [...regions];
  copy.splice(targetIndex, 0, item);
  return copy;
}

export function duplicateRegionLayer(
  region: RedactionRegion,
  imageWidth: number,
  imageHeight: number,
  newId: string,
): RedactionRegion {
  const offset = Math.max(12, Math.round(Math.min(imageWidth, imageHeight) * 0.03));
  const nx = Math.max(0, Math.min(Math.max(0, imageWidth - region.width), region.x + offset));
  const ny = Math.max(0, Math.min(Math.max(0, imageHeight - region.height), region.y + offset));
  const dx = nx - region.x;
  const dy = ny - region.y;
  const points = region.points?.map((p) => ({
    x: Math.max(0, Math.min(imageWidth, Math.round(p.x + dx))),
    y: Math.max(0, Math.min(imageHeight, Math.round(p.y + dy))),
  }));
  return {
    ...region,
    id: newId,
    x: nx,
    y: ny,
    sourceTargetId: undefined,
    ...(points ? { points } : {}),
  };
}

export function clampSplitPercent(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(5, Math.min(95, value));
}
