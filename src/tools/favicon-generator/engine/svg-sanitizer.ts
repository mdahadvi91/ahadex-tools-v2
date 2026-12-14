/**
 * Strict SVG security validator and sanitizer for AHADEX Favicon Generator.
 * Ensures uploaded SVGs never carry scripts, inline event handlers, foreignObject,
 * external resource fetches, or XML entity bombs before rendering via isolated Blob URLs.
 */

import { FaviconEngineError, MAX_SVG_FILE_BYTES } from '../types';

export interface SanitizedSvgResult {
  readonly cleanSvg: string;
  readonly width: number;
  readonly height: number;
}

const FORBIDDEN_SVG_PATTERNS: ReadonlyArray<{ readonly pattern: RegExp; readonly reason: string }> =
  [
    {
      pattern: /<!(?:DOCTYPE|ENTITY)\b/i,
      reason: 'DOCTYPE and XML ENTITY declarations are forbidden.',
    },
    {
      pattern: /<script\b|<\/script>/i,
      reason: 'Embedded <script> elements are forbidden in SVG files.',
    },
    {
      pattern: /<foreignObject\b/i,
      reason: '<foreignObject> HTML embeds are forbidden in SVG files.',
    },
    {
      pattern: /<(?:iframe|object|embed|applet|meta|base|link)\b/i,
      reason: 'Embedded active HTML elements are forbidden in SVG files.',
    },
    {
      pattern: /\bon[a-z]+\s*=/i,
      reason: 'Inline event handler attributes (e.g. onload, onclick) are forbidden in SVG files.',
    },
    {
      pattern: /(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/i,
      reason: 'Executable script URIs are forbidden in SVG files.',
    },
    {
      pattern: /\b(?:xlink:)?href\s*=\s*["']\s*(?:https?:|\/\/)/i,
      reason: 'External network href references are forbidden in SVG files.',
    },
    {
      pattern: /\bsrc\s*=\s*["']\s*(?:https?:|\/\/)/i,
      reason: 'External network src attributes are forbidden in SVG files.',
    },
    {
      pattern: /@import\b|\burl\s*\(\s*["']?\s*(?:https?:|\/\/)/i,
      reason: 'External CSS imports or network url() references are forbidden in SVG files.',
    },
  ];

function parsePositiveLength(attrValue: string | undefined): number | null {
  if (!attrValue) return null;
  const match = attrValue.trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/i);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export function validateAndSanitizeSvgText(rawText: string): SanitizedSvgResult {
  const trimmed = rawText.replace(/^\uFEFF/, '').trim();
  if (!trimmed) {
    throw new FaviconEngineError('EMPTY_FILE', 'The uploaded SVG file is empty.');
  }

  const byteLen = new TextEncoder().encode(trimmed).byteLength;
  if (byteLen > MAX_SVG_FILE_BYTES) {
    throw new FaviconEngineError(
      'FILE_TOO_LARGE',
      'SVG file exceeds the 2 MB vector upload safety limit.',
    );
  }

  for (const rule of FORBIDDEN_SVG_PATTERNS) {
    if (rule.pattern.test(trimmed)) {
      throw new FaviconEngineError('UNSAFE_SVG', `SVG rejected by security policy: ${rule.reason}`);
    }
  }

  const svgOpenMatch = trimmed.match(/<svg\b([^>]*)>/i);
  const hasClosingSvg = /<\/svg\s*>/i.test(trimmed);
  if (!svgOpenMatch || !hasClosingSvg) {
    throw new FaviconEngineError(
      'INVALID_IMAGE_HEADER',
      'File is not a valid complete SVG document with <svg>...</svg> root tags.',
    );
  }

  const attrs = svgOpenMatch[1] ?? '';
  let width = 512;
  let height = 512;

  const viewBoxMatch = attrs.match(/\bviewBox\s*=\s*["']([^"']+)["']/i);
  if (viewBoxMatch?.[1]) {
    const parts = viewBoxMatch[1]
      .trim()
      .split(/[\s,]+/)
      .map(Number);
    if (
      parts.length === 4 &&
      parts.every((n) => Number.isFinite(n)) &&
      parts[2] > 0 &&
      parts[3] > 0
    ) {
      width = parts[2];
      height = parts[3];
    }
  } else {
    const parsedW = parsePositiveLength(attrs.match(/\bwidth\s*=\s*["']([^"']+)["']/i)?.[1]);
    const parsedH = parsePositiveLength(attrs.match(/\bheight\s*=\s*["']([^"']+)["']/i)?.[1]);
    if (parsedW && parsedH) {
      width = parsedW;
      height = parsedH;
    }
  }

  // Ensure explicit xmlns so standalone Blob URL rendering always works in all browsers.
  let cleanSvg = trimmed;
  if (!/\bxmlns\s*=/i.test(attrs)) {
    cleanSvg = cleanSvg.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  }

  return {
    cleanSvg,
    width,
    height,
  };
}
