/**
 * Shared high-precision timing math, formatting, lap analytics, and CSV export
 * utilities used by Online Timer and Online Stopwatch.
 * Pure functions rely solely on millisecond arithmetic for drift-free accuracy
 * with `performance.now()` or monotonic wall clocks.
 */

export interface FormattedClockParts {
  readonly hours: string;
  readonly minutes: string;
  readonly seconds: string;
  readonly centiseconds: string;
  readonly hhMmSs: string;
  readonly mmSsCc: string;
  readonly fullWithCentiseconds: string;
}

export interface StopwatchLapRecord {
  readonly lapNumber: number;
  readonly splitMs: number;
  readonly totalMs: number;
}

export interface LapAnalyticsSummary {
  readonly fastestLapNumber: number | null;
  readonly slowestLapNumber: number | null;
  readonly averageSplitMs: number;
  readonly fastestSplitMs: number | null;
  readonly slowestSplitMs: number | null;
}

export const MAX_COUNTDOWN_MS = (99 * 3600 + 59 * 60 + 59) * 1000;

function pad2(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

export function clampCountdownMs(rawMs: number): number {
  if (!Number.isFinite(rawMs) || rawMs <= 0) return 0;
  return Math.min(MAX_COUNTDOWN_MS, Math.round(rawMs));
}

export function parseHmsToMs(hours: number, minutes: number, seconds: number): number {
  const safeHours = Number.isFinite(hours) ? Math.max(0, Math.min(99, Math.floor(hours))) : 0;
  const safeMinutes = Number.isFinite(minutes) ? Math.max(0, Math.min(59, Math.floor(minutes))) : 0;
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.min(59, Math.floor(seconds))) : 0;
  return clampCountdownMs((safeHours * 3600 + safeMinutes * 60 + safeSeconds) * 1000);
}

export function splitMsToHms(ms: number): { hours: number; minutes: number; seconds: number } {
  const clamped = clampCountdownMs(ms);
  const totalSeconds = Math.ceil(clamped / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds };
}

export function formatDurationMs(
  ms: number,
  roundMode: 'floor' | 'ceil' = 'floor',
): FormattedClockParts {
  const safeMs = Number.isFinite(ms) ? Math.max(0, ms) : 0;
  const totalCentiseconds = Math.floor(safeMs / 10);
  const centisecondsNum = totalCentiseconds % 100;

  const totalSeconds = roundMode === 'ceil' ? Math.ceil(safeMs / 1000) : Math.floor(safeMs / 1000);
  const hoursNum = Math.floor(totalSeconds / 3600);
  const minutesNum = Math.floor((totalSeconds % 3600) / 60);
  const secondsNum = totalSeconds % 60;

  const hours = pad2(hoursNum);
  const minutes = pad2(minutesNum);
  const seconds = pad2(secondsNum);
  const centiseconds = pad2(centisecondsNum);

  const hhMmSs = hoursNum > 0 ? `${hours}:${minutes}:${seconds}` : `${minutes}:${seconds}`;
  const mmSsCc = `${minutes}:${seconds}.${centiseconds}`;
  const fullWithCentiseconds =
    hoursNum > 0 ? `${hours}:${minutes}:${seconds}.${centiseconds}` : mmSsCc;

  return {
    hours,
    minutes,
    seconds,
    centiseconds,
    hhMmSs,
    mmSsCc,
    fullWithCentiseconds,
  };
}

/**
 * Computes drift-free remaining milliseconds using monotonic target timestamp.
 */
export function computeCountdownRemainingMs(targetEndNowMs: number, currentNowMs: number): number {
  if (!Number.isFinite(targetEndNowMs) || !Number.isFinite(currentNowMs)) return 0;
  return Math.max(0, targetEndNowMs - currentNowMs);
}

/**
 * Computes drift-free stopwatch elapsed milliseconds from accumulated time and current run start.
 */
export function computeStopwatchElapsedMs(
  accumulatedMs: number,
  runStartedNowMs: number | null,
  currentNowMs: number,
): number {
  const base = Number.isFinite(accumulatedMs) ? Math.max(0, accumulatedMs) : 0;
  if (
    runStartedNowMs === null ||
    !Number.isFinite(runStartedNowMs) ||
    !Number.isFinite(currentNowMs)
  ) {
    return base;
  }
  return Math.max(base, base + Math.max(0, currentNowMs - runStartedNowMs));
}

export function analyzeStopwatchLaps(laps: readonly StopwatchLapRecord[]): LapAnalyticsSummary {
  if (laps.length === 0) {
    return {
      fastestLapNumber: null,
      slowestLapNumber: null,
      averageSplitMs: 0,
      fastestSplitMs: null,
      slowestSplitMs: null,
    };
  }

  let totalSplit = 0;
  let fastest = laps[0];
  let slowest = laps[0];

  for (const lap of laps) {
    totalSplit += lap.splitMs;
    if (lap.splitMs < fastest.splitMs) fastest = lap;
    if (lap.splitMs > slowest.splitMs) slowest = lap;
  }

  return {
    fastestLapNumber: laps.length >= 2 ? fastest.lapNumber : null,
    slowestLapNumber: laps.length >= 2 ? slowest.lapNumber : null,
    averageSplitMs: totalSplit / laps.length,
    fastestSplitMs: fastest.splitMs,
    slowestSplitMs: slowest.splitMs,
  };
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replaceAll('"', '""')}"`;
  }
  return safe;
}

export function buildLapsCsv(
  laps: readonly StopwatchLapRecord[],
  headers: { readonly lap: string; readonly split: string; readonly total: string },
): string {
  const rows = [
    [headers.lap, headers.split, headers.total].map(escapeCsvCell).join(','),
    ...laps.map((lap) =>
      [
        String(lap.lapNumber),
        formatDurationMs(lap.splitMs, 'floor').fullWithCentiseconds,
        formatDurationMs(lap.totalMs, 'floor').fullWithCentiseconds,
      ]
        .map(escapeCsvCell)
        .join(','),
    ),
  ];
  return `\uFEFF${rows.join('\r\n')}`;
}
