import { describe, expect, it } from 'vitest';
import { convertJsonToCsv, measureMaxJsonDepth } from '../engine';
import {
  JsonCsvEngineError,
  MAX_CSV_COLUMNS,
  MAX_CSV_ROWS,
  MAX_JSON_DEPTH,
  MAX_JSON_INPUT_BYTES,
} from '../types';

describe('JSON to CSV Security & Resource Exhaustion Guardrails', () => {
  it('neutralizes CSV formula injection vectors (=, +, -, @, tab, CR) by default', () => {
    const malicious = JSON.stringify([
      {
        eq: "=CMD|' /C calc'!A0",
        plus: '+SUM(1,2)',
        minus: '-2+3',
        at: '@SUM(A1:A2)',
        tab: '\t=1+1',
        cr: '\r=2+2',
        spaced: '  =HYPERLINK("https://evil.example")',
        safeNegNumber: -42.5,
      },
    ]);

    const res = convertJsonToCsv(malicious, { includeBom: false, sanitizeFormulas: true });
    expect(res.stats.sanitizedFormulaCells).toBe(7);
    expect(res.previewRows[0][0]).toBe("'=CMD|' /C calc'!A0");
    expect(res.previewRows[0][1]).toBe("'+SUM(1,2)");
    expect(res.previewRows[0][2]).toBe("'-2+3");
    expect(res.previewRows[0][3]).toBe("'@SUM(A1:A2)");
    expect(res.previewRows[0][4]).toBe("'\t=1+1");
    expect(res.previewRows[0][5]).toBe("'\r=2+2");
    expect(res.previewRows[0][6]).toBe('\'  =HYPERLINK("https://evil.example")');
    // Numeric negative values remain numeric rather than corrupted string text.
    expect(res.previewRows[0][7]).toBe('-42.5');
  });

  it('allows disabling formula sanitization only when explicitly requested', () => {
    const input = JSON.stringify([{ formula: '=1+1' }]);
    const res = convertJsonToCsv(input, { includeBom: false, sanitizeFormulas: false });
    expect(res.stats.sanitizedFormulaCells).toBe(0);
    expect(res.csv).toBe('formula\r\n=1+1');
  });

  it('rejects oversized inputs exceeding MAX_JSON_INPUT_BYTES', () => {
    const oversized = `"${'a'.repeat(MAX_JSON_INPUT_BYTES + 16)}"`;
    expect(() => convertJsonToCsv(oversized)).toThrowError(JsonCsvEngineError);
    try {
      convertJsonToCsv(oversized);
    } catch (err) {
      expect((err as JsonCsvEngineError).code).toBe('INPUT_TOO_LARGE');
    }
  });

  it('rejects deeply nested JSON payloads exceeding MAX_JSON_DEPTH', () => {
    let deep: unknown = { leaf: 'ok' };
    for (let i = 0; i < MAX_JSON_DEPTH + 4; i++) {
      deep = { nested: deep };
    }
    expect(() => measureMaxJsonDepth(deep, MAX_JSON_DEPTH)).toThrowError(JsonCsvEngineError);
    const raw = JSON.stringify(deep);
    try {
      convertJsonToCsv(raw);
      expect.unreachable('Expected MAX_DEPTH_EXCEEDED');
    } catch (err) {
      expect((err as JsonCsvEngineError).code).toBe('MAX_DEPTH_EXCEEDED');
    }
  });

  it('rejects arrays exceeding MAX_CSV_ROWS and objects exceeding MAX_CSV_COLUMNS', () => {
    const tooManyRows = JSON.stringify(Array.from({ length: MAX_CSV_ROWS + 1 }, () => ({ a: 1 })));
    try {
      convertJsonToCsv(tooManyRows);
      expect.unreachable('Expected TOO_MANY_ROWS');
    } catch (err) {
      expect((err as JsonCsvEngineError).code).toBe('TOO_MANY_ROWS');
    }

    const wideObj: Record<string, number> = {};
    for (let i = 0; i <= MAX_CSV_COLUMNS; i++) {
      wideObj[`col_${i}`] = i;
    }
    try {
      convertJsonToCsv(JSON.stringify([wideObj]));
      expect.unreachable('Expected TOO_MANY_COLUMNS');
    } catch (err) {
      expect((err as JsonCsvEngineError).code).toBe('TOO_MANY_COLUMNS');
    }
  });

  it('ignores prototype pollution keys safely without mutating Object.prototype', () => {
    const raw = '{"safe":"ok","__proto__":{"polluted":true},"constructor":{"bad":1}}';
    const res = convertJsonToCsv(raw, { includeBom: false });
    expect(res.headers).toEqual(['safe']);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
});
