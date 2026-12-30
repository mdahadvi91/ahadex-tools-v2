import { describe, expect, it } from 'vitest';
import type { RedactionRegion } from '../types';
import {
  canRedoHistory,
  canUndoHistory,
  clampSplitPercent,
  createInitialHistory,
  duplicateRegionLayer,
  filterVisibleRegions,
  getCurrentHistoryEntry,
  jumpHistoryToIndex,
  moveRegionLayerOrder,
  pushHistorySnapshot,
  stepHistory,
  toggleHiddenId,
} from '../studio/history';

const makeRegion = (id: string, x = 20, y = 20): RedactionRegion => ({
  id,
  label: `Blur ${id}`,
  shape: 'rect',
  effect: 'blur',
  strength: 65,
  solidColor: '#0f172a',
  x,
  y,
  width: 100,
  height: 80,
});

describe('blur-photo studio history and layer engine', () => {
  it('pushes snapshots, supports undo/redo, and truncates future branch on new edit', () => {
    const r1 = makeRegion('r1');
    const r2 = makeRegion('r2', 140, 40);
    const r3 = makeRegion('r3', 200, 90);

    let state = createInitialHistory('Original');
    expect(canUndoHistory(state)).toBe(false);
    expect(canRedoHistory(state)).toBe(false);

    state = pushHistorySnapshot(state, 'Add Mask 1', [r1], [], 'r1');
    state = pushHistorySnapshot(state, 'Add Mask 2', [r1, r2], [], 'r2');
    expect(state.entries).toHaveLength(3);
    expect(canUndoHistory(state)).toBe(true);
    expect(canRedoHistory(state)).toBe(false);

    state = stepHistory(state, -1);
    expect(getCurrentHistoryEntry(state).label).toBe('Add Mask 1');
    expect(canRedoHistory(state)).toBe(true);

    // Branch from step 1 -> step 2 is replaced cleanly
    state = pushHistorySnapshot(state, 'Add Mask 3', [r1, r3], [], 'r3');
    expect(state.entries).toHaveLength(3);
    expect(getCurrentHistoryEntry(state).label).toBe('Add Mask 3');
    expect(canRedoHistory(state)).toBe(false);

    state = jumpHistoryToIndex(state, 0);
    expect(getCurrentHistoryEntry(state).regions).toHaveLength(0);
    expect(jumpHistoryToIndex(state, 99).cursor).toBe(0);
  });

  it('toggles visibility and filters hidden layers cleanly for rendering & export', () => {
    const r1 = makeRegion('r1');
    const r2 = makeRegion('r2');
    const hidden = toggleHiddenId([], 'r1');
    expect(hidden).toEqual(['r1']);
    expect(filterVisibleRegions([r1, r2], hidden)).toEqual([r2]);
    expect(toggleHiddenId(hidden, 'r1')).toEqual([]);
  });

  it('reorders layers up/down and duplicates within image bounds', () => {
    const r1 = makeRegion('r1');
    const r2 = makeRegion('r2');
    const r3 = makeRegion('r3');

    const movedUp = moveRegionLayerOrder([r1, r2, r3], 'r1', 'up');
    expect(movedUp.map((r) => r.id)).toEqual(['r2', 'r1', 'r3']);

    const movedDown = moveRegionLayerOrder(movedUp, 'r3', 'down');
    expect(movedDown.map((r) => r.id)).toEqual(['r2', 'r3', 'r1']);

    const copy = duplicateRegionLayer(makeRegion('orig', 940, 560), 1000, 600, 'dup-1');
    expect(copy.id).toBe('dup-1');
    expect(copy.x + copy.width).toBeLessThanOrEqual(1000);
    expect(copy.y + copy.height).toBeLessThanOrEqual(600);
  });

  it('clamps split slider percentages safely', () => {
    expect(clampSplitPercent(-10)).toBe(5);
    expect(clampSplitPercent(120)).toBe(95);
    expect(clampSplitPercent(42)).toBe(42);
    expect(clampSplitPercent(Number.NaN)).toBe(50);
  });
});
