/**
 * Pure RFC 4180 JSON to CSV converter engine with nested-object flattening,
 * CSV formula injection protection, and Unicode/Bengali preservation.
 */

import {
  DEFAULT_JSON_TO_CSV_OPTIONS,
  JsonCsvEngineError,
  MAX_CSV_COLUMNS,
  MAX_CSV_ROWS,
  MAX_PREVIEW_ROWS,
  type CsvDelimiter,
  type JsonToCsvOptions,
  type JsonToCsvResult,
  type NestedArrayMode,
} from '../types';
import { utf8ByteLength, validateAndParseJsonInput } from './validation';

const UNSAFE_PROTO_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Matches string cells that spreadsheet processors (Excel, LibreOffice Calc, Google Sheets)
 * can interpret as executable formulas or DDE expressions.
 * Note: strictly applied to string cells (including leading tab/CR/space before trigger tokens).
 */
const FORMULA_TRIGGER_PATTERN = /^[\t\r ]*[=+\-@\t\r]|^[\t\r]/;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function serializeNestedArray(arr: readonly unknown[], mode: NestedArrayMode): string {
  if (arr.length === 0) return '';
  if (mode === 'join') {
    const allScalars = arr.every(
      (item) => item === null || item === undefined || typeof item !== 'object',
    );
    if (allScalars) {
      return arr
        .map((item) => (item === null || item === undefined ? '' : String(item)))
        .join('; ');
    }
  }
  return JSON.stringify(arr);
}

export function flattenRecordToMap(
  record: Record<string, unknown>,
  options: Pick<JsonToCsvOptions, 'flattenNested' | 'arrayMode'>,
): Map<string, unknown> {
  const result = new Map<string, unknown>();

  if (!options.flattenNested) {
    for (const [key, val] of Object.entries(record)) {
      if (UNSAFE_PROTO_KEYS.has(key)) continue;
      if (Array.isArray(val)) {
        result.set(key, serializeNestedArray(val, options.arrayMode));
      } else if (val !== null && typeof val === 'object') {
        result.set(key, JSON.stringify(val));
      } else {
        result.set(key, val);
      }
    }
    return result;
  }

  const visit = (obj: Record<string, unknown>, prefix: string) => {
    const keys = Object.keys(obj);
    if (keys.length === 0 && prefix) {
      result.set(prefix, '');
      return;
    }

    for (const key of keys) {
      if (UNSAFE_PROTO_KEYS.has(key)) continue;
      const fullKey = prefix ? `${prefix}.${key}` : key;
      const val = obj[key];

      if (isPlainObject(val)) {
        visit(val, fullKey);
      } else if (Array.isArray(val)) {
        result.set(fullKey, serializeNestedArray(val, options.arrayMode));
      } else {
        result.set(fullKey, val);
      }
    }
  };

  visit(record, '');
  return result;
}

export interface EscapedCellOutcome {
  readonly rawText: string;
  readonly csvCell: string;
  readonly sanitized: boolean;
}

export function formatCsvCell(
  value: unknown,
  delimiter: CsvDelimiter,
  sanitizeFormulas: boolean,
): EscapedCellOutcome {
  if (value === null || value === undefined) {
    return { rawText: '', csvCell: '', sanitized: false };
  }

  let text: string;
  let sanitized = false;

  if (typeof value === 'string') {
    text = value;
    if (sanitizeFormulas && text.length > 0 && FORMULA_TRIGGER_PATTERN.test(text)) {
      text = `'${text}`;
      sanitized = true;
    }
  } else if (typeof value === 'number') {
    text = Number.isFinite(value) ? String(value) : '';
  } else if (typeof value === 'boolean') {
    text = value ? 'true' : 'false';
  } else {
    text = JSON.stringify(value);
  }

  const needsQuoting =
    text.includes(delimiter) || text.includes('"') || text.includes('\n') || text.includes('\r');

  if (!needsQuoting) {
    return { rawText: text, csvCell: text, sanitized };
  }

  return {
    rawText: text,
    csvCell: `"${text.replace(/"/g, '""')}"`,
    sanitized,
  };
}

interface NormalizedTable {
  readonly headers: string[];
  readonly rows: Map<string, unknown>[];
}

function normalizeParsedJsonToTable(
  parsed: unknown,
  options: Pick<JsonToCsvOptions, 'flattenNested' | 'arrayMode'>,
): NormalizedTable {
  if (isPlainObject(parsed)) {
    const flat = flattenRecordToMap(parsed, options);
    if (flat.size === 0) {
      throw new JsonCsvEngineError(
        'EMPTY_DATA',
        'JSON object has no properties to export as CSV columns.',
      );
    }
    if (flat.size > MAX_CSV_COLUMNS) {
      throw new JsonCsvEngineError(
        'TOO_MANY_COLUMNS',
        `Detected ${flat.size} columns, exceeding the maximum safe limit of ${MAX_CSV_COLUMNS} columns.`,
      );
    }
    return {
      headers: [...flat.keys()],
      rows: [flat],
    };
  }

  if (!Array.isArray(parsed)) {
    throw new JsonCsvEngineError(
      'UNSUPPORTED_STRUCTURE',
      'Top-level JSON must be an array of objects, an array of rows, or a JSON object.',
    );
  }

  if (parsed.length === 0) {
    throw new JsonCsvEngineError(
      'EMPTY_DATA',
      'JSON array is empty ([]). Provide at least one object or row to generate CSV.',
    );
  }

  if (parsed.length > MAX_CSV_ROWS) {
    throw new JsonCsvEngineError(
      'TOO_MANY_ROWS',
      `JSON contains ${parsed.length.toLocaleString('en-US')} rows, exceeding the maximum limit of ${MAX_CSV_ROWS.toLocaleString('en-US')} rows.`,
    );
  }

  // Case 1: Array containing objects (or mixed null/object records)
  const hasObjects = parsed.some((item) => isPlainObject(item));
  if (hasObjects) {
    const headers: string[] = [];
    const headerSet = new Set<string>();
    const rows: Map<string, unknown>[] = [];

    for (let i = 0; i < parsed.length; i++) {
      const item = parsed[i];
      if (item === null || item === undefined) {
        rows.push(new Map());
        continue;
      }

      const rowMap = isPlainObject(item)
        ? flattenRecordToMap(item, options)
        : new Map<string, unknown>([
            ['value', Array.isArray(item) ? serializeNestedArray(item, options.arrayMode) : item],
          ]);

      for (const col of rowMap.keys()) {
        if (!headerSet.has(col)) {
          headerSet.add(col);
          headers.push(col);
          if (headers.length > MAX_CSV_COLUMNS) {
            throw new JsonCsvEngineError(
              'TOO_MANY_COLUMNS',
              `Discovered more than ${MAX_CSV_COLUMNS} unique columns across JSON objects.`,
            );
          }
        }
      }
      rows.push(rowMap);
    }

    if (headers.length === 0) {
      throw new JsonCsvEngineError(
        'EMPTY_DATA',
        'JSON objects contain no keys to convert into CSV columns.',
      );
    }

    return { headers, rows };
  }

  // Case 2: Array of arrays (tabular matrix)
  const hasNestedArrays = parsed.some((item) => Array.isArray(item));
  if (hasNestedArrays) {
    let maxCols = 0;
    for (const item of parsed) {
      const len = Array.isArray(item) ? item.length : 1;
      if (len > maxCols) maxCols = len;
    }
    if (maxCols === 0) {
      throw new JsonCsvEngineError('EMPTY_DATA', 'JSON array rows contain no columns.');
    }
    if (maxCols > MAX_CSV_COLUMNS) {
      throw new JsonCsvEngineError(
        'TOO_MANY_COLUMNS',
        `Detected ${maxCols} columns, exceeding the limit of ${MAX_CSV_COLUMNS}.`,
      );
    }

    const headers = Array.from({ length: maxCols }, (_, idx) => `column_${idx + 1}`);
    const rows = parsed.map((item) => {
      const map = new Map<string, unknown>();
      if (Array.isArray(item)) {
        for (let c = 0; c < item.length; c++) {
          const cell = item[c];
          map.set(
            headers[c],
            cell !== null && typeof cell === 'object' ? JSON.stringify(cell) : cell,
          );
        }
      } else {
        map.set(headers[0], item);
      }
      return map;
    });

    return { headers, rows };
  }

  // Case 3: Array of scalar primitives (strings, numbers, booleans)
  const headers = ['value'];
  const rows = parsed.map((item) => new Map<string, unknown>([['value', item]]));
  return { headers, rows };
}

export function convertJsonToCsv(
  rawJson: string,
  partialOptions: Partial<JsonToCsvOptions> = {},
): JsonToCsvResult {
  const options: JsonToCsvOptions = {
    ...DEFAULT_JSON_TO_CSV_OPTIONS,
    ...partialOptions,
  };

  const { parsed, inputBytes } = validateAndParseJsonInput(rawJson);
  const { headers, rows } = normalizeParsedJsonToTable(parsed, options);

  const lines: string[] = [];
  const previewRows: string[][] = [];
  let sanitizedFormulaCells = 0;

  if (options.includeHeaders) {
    const headerCells = headers.map((h) => {
      const outcome = formatCsvCell(h, options.delimiter, options.sanitizeFormulas);
      if (outcome.sanitized) sanitizedFormulaCells++;
      return outcome.csvCell;
    });
    lines.push(headerCells.join(options.delimiter));
  }

  for (let r = 0; r < rows.length; r++) {
    const rowMap = rows[r];
    const rowCsvCells: string[] = new Array(headers.length);
    const collectPreview = r < MAX_PREVIEW_ROWS;
    const rowPreviewCells: string[] | null = collectPreview ? new Array(headers.length) : null;

    for (let c = 0; c < headers.length; c++) {
      const rawVal = rowMap.get(headers[c]);
      const outcome = formatCsvCell(rawVal, options.delimiter, options.sanitizeFormulas);
      if (outcome.sanitized) sanitizedFormulaCells++;
      rowCsvCells[c] = outcome.csvCell;
      if (rowPreviewCells) {
        rowPreviewCells[c] = outcome.rawText;
      }
    }

    lines.push(rowCsvCells.join(options.delimiter));
    if (rowPreviewCells) {
      previewRows.push(rowPreviewCells);
    }
  }

  const csvBody = lines.join('\r\n');
  const csv = options.includeBom ? `\uFEFF${csvBody}` : csvBody;
  const outputBytes = utf8ByteLength(csv);

  return {
    csv,
    headers,
    previewRows,
    stats: {
      rowCount: rows.length,
      columnCount: headers.length,
      inputBytes,
      outputBytes,
      sanitizedFormulaCells,
      nestedFlattened: options.flattenNested,
      truncatedPreview: rows.length > MAX_PREVIEW_ROWS,
    },
  };
}

/**
 * Chunked async wrapper that yields to the UI main thread on large JSON arrays
 * so progress indicators render cleanly without freezing the browser tab.
 */
export async function convertJsonToCsvAsync(
  rawJson: string,
  partialOptions: Partial<JsonToCsvOptions> = {},
  onProgress?: (percent: number) => void,
): Promise<JsonToCsvResult> {
  const options: JsonToCsvOptions = {
    ...DEFAULT_JSON_TO_CSV_OPTIONS,
    ...partialOptions,
  };

  onProgress?.(10);
  const { parsed, inputBytes } = validateAndParseJsonInput(rawJson);

  onProgress?.(35);
  await new Promise((resolve) => setTimeout(resolve, 0));

  const { headers, rows } = normalizeParsedJsonToTable(parsed, options);

  const lines: string[] = [];
  const previewRows: string[][] = [];
  let sanitizedFormulaCells = 0;

  if (options.includeHeaders) {
    const headerCells = headers.map((h) => {
      const outcome = formatCsvCell(h, options.delimiter, options.sanitizeFormulas);
      if (outcome.sanitized) sanitizedFormulaCells++;
      return outcome.csvCell;
    });
    lines.push(headerCells.join(options.delimiter));
  }

  const yieldStride = 2500;
  for (let r = 0; r < rows.length; r++) {
    const rowMap = rows[r];
    const rowCsvCells: string[] = new Array(headers.length);
    const rowPreviewCells: string[] | null =
      r < MAX_PREVIEW_ROWS ? new Array(headers.length) : null;

    for (let c = 0; c < headers.length; c++) {
      const outcome = formatCsvCell(
        rowMap.get(headers[c]),
        options.delimiter,
        options.sanitizeFormulas,
      );
      if (outcome.sanitized) sanitizedFormulaCells++;
      rowCsvCells[c] = outcome.csvCell;
      if (rowPreviewCells) {
        rowPreviewCells[c] = outcome.rawText;
      }
    }

    lines.push(rowCsvCells.join(options.delimiter));
    if (rowPreviewCells) {
      previewRows.push(rowPreviewCells);
    }

    if (r > 0 && r % yieldStride === 0) {
      const pct = 35 + Math.round((r / rows.length) * 60);
      onProgress?.(pct);
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  const csvBody = lines.join('\r\n');
  const csv = options.includeBom ? `\uFEFF${csvBody}` : csvBody;
  const outputBytes = utf8ByteLength(csv);
  onProgress?.(100);

  return {
    csv,
    headers,
    previewRows,
    stats: {
      rowCount: rows.length,
      columnCount: headers.length,
      inputBytes,
      outputBytes,
      sanitizedFormulaCells,
      nestedFlattened: options.flattenNested,
      truncatedPreview: rows.length > MAX_PREVIEW_ROWS,
    },
  };
}
