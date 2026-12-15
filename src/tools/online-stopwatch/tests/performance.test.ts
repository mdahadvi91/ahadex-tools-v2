import { describe, expect, it } from 'vitest';
import { analyzeStopwatchLaps, buildLapsCsv, type StopwatchLapRecord } from '../../../lib/timing';
import { FAQ, HOW_IT_WORKS, SECTIONS } from '../content';
import { buildNextLapRecord } from '../engine/index';
import { buildSchema } from '../schema';

describe('online-stopwatch performance & size budgets', () => {
  it('records, analyzes, and exports 1,000 laps cleanly under 100ms', () => {
    const start = performance.now();
    const laps: StopwatchLapRecord[] = [];
    let total = 0;
    for (let i = 1; i <= 1000; i++) {
      total += 1000 + (i % 50) * 10;
      laps.push(buildNextLapRecord(laps, total));
    }
    const stats = analyzeStopwatchLaps(laps);
    const csv = buildLapsCsv(laps, { lap: 'Lap', split: 'Split', total: 'Total' });
    expect(stats.fastestLapNumber).toBe(50);
    expect(csv.length).toBeGreaterThan(1000);
    expect(performance.now() - start).toBeLessThan(100);
  });

  it('keeps content and schema payloads compact', () => {
    const contentJson = JSON.stringify({ SECTIONS, FAQ, HOW_IT_WORKS });
    const schemaJson = JSON.stringify(buildSchema('https://ahadex.online', 'en'));
    expect(contentJson.length).toBeLessThan(50 * 1024);
    expect(schemaJson.length).toBeLessThan(30 * 1024);
  });
});
