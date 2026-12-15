import { describe, expect, it } from 'vitest';
import { buildLapsCsv, computeStopwatchElapsedMs } from '../../../lib/timing';
import { buildLapsTextReport, buildNextLapRecord } from '../engine/index';

describe('Online Stopwatch Engine Unit Tests', () => {
  it('computes monotonic elapsed time and incremental lap splits', () => {
    const t1 = computeStopwatchElapsedMs(0, 1000, 3550);
    expect(t1).toBe(2550);

    const lap1 = buildNextLapRecord([], t1);
    expect(lap1).toEqual({ lapNumber: 1, splitMs: 2550, totalMs: 2550 });

    const lap2 = buildNextLapRecord([lap1], 5900);
    expect(lap2).toEqual({ lapNumber: 2, splitMs: 3350, totalMs: 5900 });
  });

  it('builds CSV and plain text reports with lap analytics', () => {
    const laps = [
      { lapNumber: 1, splitMs: 12_340, totalMs: 12_340 },
      { lapNumber: 2, splitMs: 9_500, totalMs: 21_840 },
      { lapNumber: 3, splitMs: 15_100, totalMs: 36_940 },
    ];

    const csv = buildLapsCsv(laps, { lap: 'Lap', split: 'Split Time', total: 'Total Time' });
    expect(csv.startsWith('\uFEFFLap,Split Time,Total Time')).toBe(true);
    expect(csv).toContain('2,00:09.50,00:21.84');

    const txt = buildLapsTextReport(laps, {
      heading: 'Recorded Laps',
      averageLabel: 'Average Split',
      fastestLabel: 'Fastest Lap',
      slowestLabel: 'Slowest Lap',
      lapCol: 'Lap',
      splitCol: 'Split Time',
      totalCol: 'Total Time',
    });
    expect(txt).toContain('Fastest Lap: #2 (00:09.50)');
    expect(txt).toContain('Slowest Lap: #3 (00:15.10)');
  });
});
