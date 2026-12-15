/**
 * Pure lap formatting and plain-text export utilities for Online Stopwatch.
 */

import {
  analyzeStopwatchLaps,
  formatDurationMs,
  type StopwatchLapRecord,
} from '../../../lib/timing';
import type { LapTextLabels } from '../types';

export function buildNextLapRecord(
  existingLaps: readonly StopwatchLapRecord[],
  currentElapsedMs: number,
): StopwatchLapRecord {
  const safeTotal = Math.max(0, Math.round(currentElapsedMs));
  const prevTotal = existingLaps.length > 0 ? existingLaps[existingLaps.length - 1].totalMs : 0;
  const splitMs = Math.max(0, safeTotal - prevTotal);
  return {
    lapNumber: existingLaps.length + 1,
    splitMs,
    totalMs: Math.max(prevTotal, safeTotal),
  };
}

export function buildLapsTextReport(
  laps: readonly StopwatchLapRecord[],
  labels: LapTextLabels,
): string {
  const summary = analyzeStopwatchLaps(laps);
  const lines: string[] = [labels.heading, ''];

  for (const lap of laps) {
    const split = formatDurationMs(lap.splitMs, 'floor').fullWithCentiseconds;
    const total = formatDurationMs(lap.totalMs, 'floor').fullWithCentiseconds;
    lines.push(
      `${labels.lapCol} #${lap.lapNumber} | ${labels.splitCol}: ${split} | ${labels.totalCol}: ${total}`,
    );
  }

  if (laps.length > 0) {
    lines.push('');
    lines.push(
      `${labels.averageLabel}: ${formatDurationMs(summary.averageSplitMs, 'floor').fullWithCentiseconds}`,
    );
    if (summary.fastestLapNumber !== null && summary.fastestSplitMs !== null) {
      lines.push(
        `${labels.fastestLabel}: #${summary.fastestLapNumber} (${formatDurationMs(summary.fastestSplitMs, 'floor').fullWithCentiseconds})`,
      );
    }
    if (summary.slowestLapNumber !== null && summary.slowestSplitMs !== null) {
      lines.push(
        `${labels.slowestLabel}: #${summary.slowestLapNumber} (${formatDurationMs(summary.slowestSplitMs, 'floor').fullWithCentiseconds})`,
      );
    }
  }

  return lines.join('\n');
}
