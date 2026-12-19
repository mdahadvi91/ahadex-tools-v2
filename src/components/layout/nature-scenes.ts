/**
 * Rotating real natural landscape backdrop configuration & shared store.
 * Cycles automatically every 60 seconds (1 minute) across 4 lightweight local WebP photos.
 */

import { useSyncExternalStore } from 'react';
import alpineLakeUrl from '../../assets/images/nature_alpine_lake.webp';
import forestWaterfallUrl from '../../assets/images/nature_forest_waterfall.webp';
import mistyMountainsUrl from '../../assets/images/nature_misty_mountains.webp';
import turquoiseCoastUrl from '../../assets/images/nature_turquoise_coast.webp';
import type { AppLocale } from '../../i18n/config';

export const NATURE_ROTATION_INTERVAL_MS = 60_000;

export interface NatureScene {
  readonly id: string;
  readonly src: string;
  readonly fallbackGradient: string;
  readonly labels: Record<AppLocale, string>;
}

export const NATURE_SCENES: readonly NatureScene[] = [
  {
    id: 'misty-mountains',
    src: mistyMountainsUrl,
    fallbackGradient:
      'radial-gradient(circle at 20% 20%, rgba(251, 191, 36, 0.22), transparent 55%), linear-gradient(135deg, #d7efe6 0%, #e4eef7 48%, #f4efe4 100%)',
    labels: {
      en: 'Morning Mountain Mist',
      bn: 'ভোরের পাহাড়ি কুয়াশা',
      ar: 'ضباب الجبال الصباحي',
    },
  },
  {
    id: 'turquoise-coast',
    src: turquoiseCoastUrl,
    fallbackGradient:
      'radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.22), transparent 55%), linear-gradient(135deg, #dbf5f3 0%, #e3f0fb 50%, #eef6f0 100%)',
    labels: {
      en: 'Turquoise Coastal Lagoon',
      bn: 'নীলাভ সমুদ্র সৈকত',
      ar: 'الساحل الفيروزي الهادئ',
    },
  },
  {
    id: 'alpine-lake',
    src: alpineLakeUrl,
    fallbackGradient:
      'radial-gradient(circle at 50% 15%, rgba(99, 102, 241, 0.16), transparent 60%), linear-gradient(135deg, #e5eaf8 0%, #e9f2f7 52%, #f4edf6 100%)',
    labels: {
      en: 'Alpine Mirror Lake',
      bn: 'পাহাড়ি স্বচ্ছ লেক',
      ar: 'بحيرة الجبال الصافية',
    },
  },
  {
    id: 'forest-waterfall',
    src: forestWaterfallUrl,
    fallbackGradient:
      'radial-gradient(circle at 30% 25%, rgba(16, 185, 129, 0.2), transparent 55%), linear-gradient(135deg, #ddf3e7 0%, #e8f4ec 52%, #f1f5ea 100%)',
    labels: {
      en: 'Sunlit Emerald Woodland',
      bn: 'সবুজ বনের সোনালি আলো',
      ar: 'ضوء الغابة الخضراء',
    },
  },
] as const;

export function nextSceneIndex(current: number, total: number = NATURE_SCENES.length): number {
  if (total <= 0) return 0;
  return (((current + 1) % total) + total) % total;
}

let currentSceneIndex = 0;
const listeners = new Set<() => void>();

function emitChange(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeNatureScene(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getNatureSceneSnapshot(): number {
  return currentSceneIndex;
}

export function getNatureSceneServerSnapshot(): number {
  return 0;
}

export function advanceNatureScene(): number {
  currentSceneIndex = nextSceneIndex(currentSceneIndex, NATURE_SCENES.length);
  emitChange();
  return currentSceneIndex;
}

export function resetNatureScene(): void {
  currentSceneIndex = 0;
  emitChange();
}

export function useNatureSceneIndex(): number {
  return useSyncExternalStore(
    subscribeNatureScene,
    getNatureSceneSnapshot,
    getNatureSceneServerSnapshot,
  );
}
