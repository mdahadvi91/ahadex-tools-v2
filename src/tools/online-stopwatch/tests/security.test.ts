import { describe, expect, it } from 'vitest';
import { buildLapsCsv, computeStopwatchElapsedMs } from '../../../lib/timing';
import { buildNextLapRecord } from '../engine/index';

describe('online-stopwatch Security & Input Boundary Guardrails', () => {
  it('guards CSV headers against formula injection characters', () => {
    const lap = buildNextLapRecord([], 1500);
    const csv = buildLapsCsv([lap], {
      lap: '=SUM(A1)',
      split: '+CMD()',
      total: '@EVIL()',
    });
    expect(csv).toContain("'=SUM(A1)");
    expect(csv).toContain("'+CMD()");
    expect(csv).toContain("'@EVIL()");
  });

  it('prevents negative elapsed or backward split calculations', () => {
    expect(computeStopwatchElapsedMs(-500, 5000, 1000)).toBe(0);
    const lap1 = buildNextLapRecord([], 5000);
    const lap2 = buildNextLapRecord([lap1], 3000);
    expect(lap2.splitMs).toBe(0);
    expect(lap2.totalMs).toBe(5000);
  });
});
