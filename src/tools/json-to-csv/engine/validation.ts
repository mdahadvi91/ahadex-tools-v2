/**
 * Pure JSON input validator and resource guardrails for AHADEX JSON to CSV Converter.
 * Zero eval/Function usage — delegates parsing exclusively to native JSON.parse().
 */

import {
  JsonCsvEngineError,
  MAX_JSON_DEPTH,
  MAX_JSON_INPUT_BYTES,
  MAX_JSON_INPUT_CHARS,
} from '../types';

const utf8Encoder = new TextEncoder();

export function utf8ByteLength(text: string): number {
  return utf8Encoder.encode(text).byteLength;
}

function extractSyntaxLocation(
  raw: string,
  errMessage: string,
): { line?: number; column?: number } | undefined {
  const lineColMatch = errMessage.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (lineColMatch) {
    return {
      line: Number(lineColMatch[1]),
      column: Number(lineColMatch[2]),
    };
  }

  const posMatch = errMessage.match(/position\s+(\d+)/i);
  if (!posMatch) return undefined;

  const pos = Number(posMatch[1]);
  if (!Number.isFinite(pos) || pos < 0) return undefined;

  const slice = raw.slice(0, Math.min(pos, raw.length));
  const lines = slice.split('\n');
  return {
    line: lines.length,
    column: (lines[lines.length - 1]?.length ?? 0) + 1,
  };
}

export function measureMaxJsonDepth(value: unknown, maxLimit = MAX_JSON_DEPTH): number {
  if (value === null || typeof value !== 'object') return 0;

  let maxSeen = 0;
  const stack: Array<{ node: unknown; depth: number }> = [{ node: value, depth: 1 }];

  while (stack.length > 0) {
    const current = stack.pop()!;
    if (current.depth > maxSeen) {
      maxSeen = current.depth;
    }
    if (current.depth > maxLimit) {
      throw new JsonCsvEngineError(
        'MAX_DEPTH_EXCEEDED',
        `JSON nesting exceeds the maximum allowed depth of ${maxLimit} levels.`,
      );
    }

    if (Array.isArray(current.node)) {
      for (let i = 0; i < current.node.length; i++) {
        const child = current.node[i];
        if (child !== null && typeof child === 'object') {
          stack.push({ node: child, depth: current.depth + 1 });
        }
      }
    } else {
      const record = current.node as Record<string, unknown>;
      for (const key of Object.keys(record)) {
        const child = record[key];
        if (child !== null && typeof child === 'object') {
          stack.push({ node: child, depth: current.depth + 1 });
        }
      }
    }
  }

  return maxSeen;
}

export interface ValidatedJsonPayload {
  readonly parsed: unknown;
  readonly inputBytes: number;
  readonly maxDepth: number;
}

export function validateAndParseJsonInput(raw: string): ValidatedJsonPayload {
  if (typeof raw !== 'string' || raw.trim().length === 0) {
    throw new JsonCsvEngineError(
      'EMPTY_INPUT',
      'Input is empty. Paste JSON text or upload a .json file to convert.',
    );
  }

  if (raw.length > MAX_JSON_INPUT_CHARS) {
    throw new JsonCsvEngineError(
      'INPUT_TOO_LARGE',
      `JSON input exceeds the maximum limit of ${MAX_JSON_INPUT_CHARS.toLocaleString('en-US')} characters.`,
    );
  }

  const inputBytes = utf8ByteLength(raw);
  if (inputBytes > MAX_JSON_INPUT_BYTES) {
    throw new JsonCsvEngineError(
      'INPUT_TOO_LARGE',
      `JSON input (${(inputBytes / (1024 * 1024)).toFixed(2)} MB) exceeds the 10 MB safety limit.`,
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Malformed JSON syntax.';
    const location = extractSyntaxLocation(raw, detail);
    const locationText =
      location?.line !== undefined && location.column !== undefined
        ? ` (Line ${location.line}, Column ${location.column})`
        : '';
    throw new JsonCsvEngineError(
      'INVALID_JSON',
      `Invalid JSON syntax${locationText}: ${detail}`,
      location,
    );
  }

  const maxDepth = measureMaxJsonDepth(parsed, MAX_JSON_DEPTH);

  return { parsed, inputBytes, maxDepth };
}
