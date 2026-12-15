import { describe, expect, it } from 'vitest';
import {
  analyzeStopwatchLaps,
  buildLapsCsv,
  computeCountdownRemainingMs,
  computeStopwatchElapsedMs,
  formatDurationMs,
  parseHmsToMs,
  splitMsToHms,
} from './timing';

describe('timing utilities', () => {
  it('parseHmsToMs and splitMsToHms roundtrip cleanly with safe clamping', () => {
    const ms = parseHmsToMs(1, 25, 45);
    expect(ms).toBe((3600 + 25 * 60 + 45) * 1000);
    expect(splitMsToHms(ms)).toEqual({ hours: 1, minutes: 25, seconds: 45 });

    expect(parseHmsToMs(-5, 99, 99)).toBe(parseHmsToMs(0, 59, 59));
  });

  it('formatDurationMs formats countdowns (ceil) and stopwatches (floor) cleanly', () => {
    const countdown = formatDurationMs(61_001, 'ceil');
    expect(countdown.hhMmSs).toBe('01:02');

    const sw = formatDurationMs(3_661_250, 'floor');
    expect(sw.hhMmSs).toBe('01:01:01');
    expect(sw.centiseconds).toBe('25');
    expect(sw.fullWithCentiseconds).toBe('01:01:01.25');
  });

  it('drift-free monotonic countdown and stopwatch elapsed math stay exact', () => {
    expect(computeCountdownRemainingMs(15_000, 12_340)).toBe(2_660);
    expect(computeCountdownRemainingMs(15_000, 19_000)).toBe(0);

    expect(computeStopwatchElapsedMs(2_500, null, 9_999)).toBe(2_500);
    expect(computeStopwatchElapsedMs(2_500, 10_000, 14_250)).toBe(6_750);
  });

  it('analyzeStopwatchLaps and buildLapsCsv calculate stats and escape CSV cleanly', () => {
    const laps = [
      { lapNumber: 1, splitMs: 1_200, totalMs: 1_200 },
      { lapNumber: 2, splitMs: 950, totalMs: 2_150 },
      { lapNumber: 3, splitMs: 1_600, totalMs: 3_750 },
    ];
    const stats = analyzeStopwatchLaps(laps);
    expect(stats.fastestLapNumber).toBe(2);
    expect(stats.slowestLapNumber).toBe(3);
    expect(Math.round(stats.averageSplitMs)).toBe(1250);

    const csv = buildLapsCsv(laps, { lap: 'Lap', split: 'Split Time', total: 'Total Time' });
    expect(csv.startsWith('\uFEFFLap,Split Time,Total Time\r\n')).toBe(true);
    expect(csv).toContain('2,00:00.95,00:02.15');
  });
});
