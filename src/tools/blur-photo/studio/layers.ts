/**
 * Pure decoupled Photoshop-style Single-Layer-First studio state & Undo/Redo history engine.
 * All brush strokes, smart marks, and boxes accumulate inside the active layer until the
 * user explicitly presses the "+" Add Layer button.
 */

import type { RedactionEffect, RedactionRegion } from '../types';

export interface StudioLayer {
  readonly id: string;
  readonly name: string;
  readonly visible: boolean;
  readonly effect: RedactionEffect;
  readonly strength: number;
  readonly solidColor: string;
  readonly regions: readonly RedactionRegion[];
}

export interface LayerHistoryEntry {
  readonly id: string;
  readonly label: string;
  readonly layers: readonly StudioLayer[];
  readonly activeLayerId: string;
  readonly selectedRegionId: string | null;
}

export interface LayerHistoryState {
  readonly entries: readonly LayerHistoryEntry[];
  readonly cursor: number;
}

export const DEFAULT_SOFT_BLUR_STRENGTH = 25;
export const MAX_LAYER_HISTORY = 45;

export function createBaseLayer(name = 'Layer 1', id = 'layer-1'): StudioLayer {
  return {
    id,
    name,
    visible: true,
    effect: 'blur',
    strength: DEFAULT_SOFT_BLUR_STRENGTH,
    solidColor: '#0f172a',
    regions: [],
  };
}

export function createInitialLayerHistory(
  initialLabel: string,
  firstLayerName = 'Layer 1',
): LayerHistoryState {
  const base = createBaseLayer(firstLayerName, 'layer-1');
  return {
    entries: [
      {
        id: 'lh-0',
        label: initialLabel,
        layers: [base],
        activeLayerId: base.id,
        selectedRegionId: null,
      },
    ],
    cursor: 0,
  };
}

export function getCurrentLayerEntry(state: LayerHistoryState): LayerHistoryEntry {
  return state.entries[state.cursor] ?? state.entries[0]!;
}

export function getActiveLayer(entry: LayerHistoryEntry): StudioLayer {
  return entry.layers.find((l) => l.id === entry.activeLayerId) ?? entry.layers[0]!;
}

export function pushLayerSnapshot(
  state: LayerHistoryState,
  label: string,
  layers: readonly StudioLayer[],
  activeLayerId: string,
  selectedRegionId: string | null,
): LayerHistoryState {
  const truncated = state.entries.slice(0, state.cursor + 1);
  const nextEntry: LayerHistoryEntry = {
    id: `lh-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label,
    layers,
    activeLayerId,
    selectedRegionId,
  };
  const combined = [...truncated, nextEntry];
  const trimmed =
    combined.length > MAX_LAYER_HISTORY
      ? combined.slice(combined.length - MAX_LAYER_HISTORY)
      : combined;
  return {
    entries: trimmed,
    cursor: trimmed.length - 1,
  };
}

export function stepLayerHistory(state: LayerHistoryState, delta: -1 | 1): LayerHistoryState {
  const nextCursor = Math.max(0, Math.min(state.entries.length - 1, state.cursor + delta));
  if (nextCursor === state.cursor) return state;
  return { ...state, cursor: nextCursor };
}

export function jumpLayerHistory(state: LayerHistoryState, index: number): LayerHistoryState {
  if (!Number.isInteger(index) || index < 0 || index >= state.entries.length) return state;
  if (index === state.cursor) return state;
  return { ...state, cursor: index };
}

export function canUndoLayerHistory(state: LayerHistoryState): boolean {
  return state.cursor > 0;
}

export function canRedoLayerHistory(state: LayerHistoryState): boolean {
  return state.cursor < state.entries.length - 1;
}

/** Flattens all visible layers into the ordered region array rendered onto canvas & export. */
export function flattenVisibleLayerRegions(layers: readonly StudioLayer[]): RedactionRegion[] {
  const out: RedactionRegion[] = [];
  for (const layer of layers) {
    if (!layer.visible) continue;
    for (const region of layer.regions) {
      out.push(region);
    }
  }
  return out;
}

/** Appends a region (brush stroke / smart mark / box / oval) inside the active layer. */
export function appendRegionToLayer(
  layers: readonly StudioLayer[],
  layerId: string,
  region: RedactionRegion,
): StudioLayer[] {
  return layers.map((layer) => {
    if (layer.id !== layerId) return layer;
    const styled: RedactionRegion = {
      ...region,
      effect: layer.effect,
      strength: layer.strength,
      solidColor: layer.solidColor,
    };
    return { ...layer, regions: [...layer.regions, styled] };
  });
}

/** Updates a layer's filter properties (Blur %, Effect, Solid Color) across all its strokes immediately. */
export function updateLayerStyle(
  layers: readonly StudioLayer[],
  layerId: string,
  patch: Partial<Pick<StudioLayer, 'effect' | 'strength' | 'solidColor' | 'visible'>>,
): StudioLayer[] {
  return layers.map((layer) => {
    if (layer.id !== layerId) return layer;
    const nextEffect = patch.effect ?? layer.effect;
    const nextStrength = patch.strength ?? layer.strength;
    const nextSolidColor = patch.solidColor ?? layer.solidColor;
    const nextVisible = patch.visible ?? layer.visible;
    const styleChanged =
      nextEffect !== layer.effect ||
      nextStrength !== layer.strength ||
      nextSolidColor !== layer.solidColor;
    return {
      ...layer,
      effect: nextEffect,
      strength: nextStrength,
      solidColor: nextSolidColor,
      visible: nextVisible,
      regions: styleChanged
        ? layer.regions.map((r) => ({
            ...r,
            effect: nextEffect,
            strength: nextStrength,
            solidColor: nextSolidColor,
          }))
        : layer.regions,
    };
  });
}

/** Replaces a single region across whichever layer owns it (used for move / corner-handle resize). */
export function replaceRegionInLayers(
  layers: readonly StudioLayer[],
  regionId: string,
  updater: (region: RedactionRegion) => RedactionRegion,
): StudioLayer[] {
  return layers.map((layer) => {
    if (!layer.regions.some((r) => r.id === regionId)) return layer;
    return {
      ...layer,
      regions: layer.regions.map((r) => (r.id === regionId ? updater(r) : r)),
    };
  });
}

export function deleteLayerById(
  layers: readonly StudioLayer[],
  layerId: string,
  fallbackName = 'Layer 1',
): { layers: StudioLayer[]; activeLayerId: string } {
  const remaining = layers.filter((l) => l.id !== layerId);
  if (remaining.length === 0) {
    const fresh = createBaseLayer(fallbackName, `layer-${Date.now()}`);
    return { layers: [fresh], activeLayerId: fresh.id };
  }
  return {
    layers: remaining,
    activeLayerId: remaining[remaining.length - 1]!.id,
  };
}

export function countTotalRegions(layers: readonly StudioLayer[]): number {
  let total = 0;
  for (const layer of layers) total += layer.regions.length;
  return total;
}

/**
 * Pure pinch-zoom math helper for 2-finger mobile touch gestures.
 */
export function clampZoom(scale: number): number {
  if (!Number.isFinite(scale)) return 1;
  return Math.max(0.8, Math.min(4, scale));
}

export function computeResizeBox(
  origin: { x: number; y: number; width: number; height: number },
  handle: 'nw' | 'ne' | 'sw' | 'se',
  px: number,
  py: number,
  imgWidth: number,
  imgHeight: number,
  minSize = 14,
): { x: number; y: number; width: number; height: number } {
  let left = origin.x;
  let top = origin.y;
  let right = origin.x + origin.width;
  let bottom = origin.y + origin.height;

  if (handle === 'nw' || handle === 'sw') {
    left = Math.max(0, Math.min(right - minSize, Math.round(px)));
  } else {
    right = Math.min(imgWidth, Math.max(left + minSize, Math.round(px)));
  }

  if (handle === 'nw' || handle === 'ne') {
    top = Math.max(0, Math.min(bottom - minSize, Math.round(py)));
  } else {
    bottom = Math.min(imgHeight, Math.max(top + minSize, Math.round(py)));
  }

  return {
    x: left,
    y: top,
    width: Math.max(minSize, right - left),
    height: Math.max(minSize, bottom - top),
  };
}
