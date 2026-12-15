/**
 * Preset durations and duration adjustment helpers for Online Timer.
 */

import { clampCountdownMs, MAX_COUNTDOWN_MS } from '../../../lib/timing';
import type { TimerPreset } from '../types';

export const TIMER_PRESETS: readonly TimerPreset[] = [
  { id: '1m', seconds: 60 },
  { id: '3m', seconds: 180 },
  { id: '5m', seconds: 300 },
  { id: '10m', seconds: 600 },
  { id: '15m', seconds: 900 },
  { id: '25m', seconds: 1500 },
  { id: '45m', seconds: 2700 },
  { id: '60m', seconds: 3600 },
] as const;

export function addSecondsToRemainingMs(remainingMs: number, deltaSeconds: number): number {
  const next = clampCountdownMs(remainingMs) + deltaSeconds * 1000;
  return Math.max(0, Math.min(MAX_COUNTDOWN_MS, next));
}

export function computeCompletionPercent(remainingMs: number, totalDurationMs: number): number {
  if (totalDurationMs <= 0) return 0;
  const done = Math.max(0, totalDurationMs - remainingMs);
  return Math.max(0, Math.min(100, (done / totalDurationMs) * 100));
}
