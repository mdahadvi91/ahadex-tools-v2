/**
 * Shared types and resource safety boundaries for AHADEX JSON to CSV Converter.
 */

export type CsvDelimiter = ',' | ';' | '\t';

export type NestedArrayMode = 'json' | 'join';

export interface JsonToCsvOptions {
  readonly flattenNested: boolean;
  readonly delimiter: CsvDelimiter;
  readonly sanitizeFormulas: boolean;
  readonly includeHeaders: boolean;
  readonly includeBom: boolean;
  readonly arrayMode: NestedArrayMode;
}

export const DEFAULT_JSON_TO_CSV_OPTIONS: JsonToCsvOptions = {
  flattenNested: true,
  delimiter: ',',
  sanitizeFormulas: true,
  includeHeaders: true,
  includeBom: true,
  arrayMode: 'json',
};

export interface JsonToCsvStats {
  readonly rowCount: number;
  readonly columnCount: number;
  readonly inputBytes: number;
  readonly outputBytes: number;
  readonly sanitizedFormulaCells: number;
  readonly nestedFlattened: boolean;
  readonly truncatedPreview: boolean;
}

export interface JsonToCsvResult {
  readonly csv: string;
  readonly headers: readonly string[];
  readonly previewRows: readonly (readonly string[])[];
  readonly stats: JsonToCsvStats;
}

export type JsonCsvErrorCode =
  | 'EMPTY_INPUT'
  | 'INPUT_TOO_LARGE'
  | 'INVALID_JSON'
  | 'UNSUPPORTED_STRUCTURE'
  | 'EMPTY_DATA'
  | 'TOO_MANY_ROWS'
  | 'TOO_MANY_COLUMNS'
  | 'MAX_DEPTH_EXCEEDED';

export class JsonCsvEngineError extends Error {
  readonly code: JsonCsvErrorCode;
  readonly line?: number;
  readonly column?: number;

  constructor(
    code: JsonCsvErrorCode,
    message: string,
    location?: { readonly line?: number; readonly column?: number },
  ) {
    super(message);
    this.name = 'JsonCsvEngineError';
    this.code = code;
    this.line = location?.line;
    this.column = location?.column;
  }
}

export const MAX_JSON_INPUT_BYTES = 10 * 1024 * 1024;
export const MAX_JSON_INPUT_CHARS = 10_000_000;
export const MAX_JSON_DEPTH = 32;
export const MAX_CSV_ROWS = 50_000;
export const MAX_CSV_COLUMNS = 500;
export const MAX_PREVIEW_ROWS = 100;

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
