/**
 * Strict DOM-based allowlist SVG validator and sanitizer for AHADEX Favicon Generator.
 * Parses uploaded SVGs via DOMParser, enforces element/attribute allowlists, blocks
 * scripts, event handlers, foreignObject, external/relative URLs, unsafe CSS url()
 * references, and XML entity bombs, then re-serializes clean markup via XMLSerializer.
 */

import { FaviconEngineError, MAX_SVG_FILE_BYTES } from '../types';

export interface SanitizedSvgResult {
  readonly cleanSvg: string;
  readonly width: number;
  readonly height: number;
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const XLINK_NS = 'http://www.w3.org/1999/xlink';
const MAX_SVG_ELEMENTS = 10_000;
const textEncoder = new TextEncoder();
let cachedParser: DOMParser | null = null;
let cachedSerializer: XMLSerializer | null = null;

function getDomParser(): DOMParser {
  if (!cachedParser) cachedParser = new DOMParser();
  return cachedParser;
}

function getXmlSerializer(): XMLSerializer {
  if (!cachedSerializer) cachedSerializer = new XMLSerializer();
  return cachedSerializer;
}

const FRAGMENT_ID_REF = /^#[A-Za-z_][A-Za-z0-9_.:-]*$/;
const SAFE_LOCAL_URL_FN = /^url\(\s*#[A-Za-z_][A-Za-z0-9_.:-]*\s*\)$/i;

const ALLOWED_ELEMENTS = new Set([
  'svg',
  'g',
  'defs',
  'title',
  'desc',
  'symbol',
  'path',
  'circle',
  'ellipse',
  'rect',
  'line',
  'polyline',
  'polygon',
  'text',
  'tspan',
  'lineargradient',
  'radialgradient',
  'stop',
  'clippath',
  'mask',
  'pattern',
  'filter',
  'fegaussianblur',
  'feoffset',
  'feblend',
  'fecolormatrix',
  'femerge',
  'femergenode',
  'fedropshadow',
  'use',
]);

const HREF_ALLOWED_ELEMENTS = new Set(['use', 'lineargradient', 'radialgradient', 'pattern']);

const URL_PRESENTATION_ATTRS = new Set([
  'fill',
  'stroke',
  'clip-path',
  'mask',
  'filter',
  'marker-start',
  'marker-mid',
  'marker-end',
]);

const ALLOWED_ATTRS = new Set([
  'id',
  'class',
  'viewbox',
  'width',
  'height',
  'xmlns',
  'xmlns:xlink',
  'version',
  'preserveaspectratio',
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'dx',
  'dy',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'fx',
  'fy',
  'fr',
  'd',
  'points',
  'transform',
  'transform-origin',
  'fill',
  'fill-opacity',
  'fill-rule',
  'clip-rule',
  'clip-path',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-opacity',
  'opacity',
  'color',
  'stop-color',
  'stop-opacity',
  'offset',
  'gradientunits',
  'gradienttransform',
  'spreadmethod',
  'patternunits',
  'patterncontentunits',
  'patterntransform',
  'clippathunits',
  'maskunits',
  'maskcontentunits',
  'mask',
  'filter',
  'filterunits',
  'primitiveunits',
  'stddeviation',
  'in',
  'in2',
  'result',
  'mode',
  'type',
  'values',
  'flood-color',
  'flood-opacity',
  'font-family',
  'font-size',
  'font-weight',
  'font-style',
  'text-anchor',
  'dominant-baseline',
  'letter-spacing',
  'word-spacing',
  'role',
  'aria-label',
  'aria-hidden',
  'focusable',
  'style',
  'href',
  'xlink:href',
]);

function rejectUnsafeSvg(reason: string): never {
  throw new FaviconEngineError('UNSAFE_SVG', `SVG rejected by security policy: ${reason}`);
}

function parsePositiveLength(attrValue: string | null): number | null {
  if (!attrValue) return null;
  const match = attrValue.trim().match(/^(\d+(?:\.\d+)?)(?:px)?$/i);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function validateInlineStyle(styleValue: string): void {
  if (
    styleValue.includes('\\') ||
    /@import\b/i.test(styleValue) ||
    /\bexpression\s*\(/i.test(styleValue) ||
    /\b(?:javascript|vbscript|data)\s*:/i.test(styleValue)
  ) {
    rejectUnsafeSvg('Unsafe CSS directive or URI in inline style attribute.');
  }

  const urlRegex = /url\s*\([^)]*\)/gi;
  const matches = styleValue.match(urlRegex);
  if (matches) {
    for (const token of matches) {
      if (!SAFE_LOCAL_URL_FN.test(token.trim())) {
        rejectUnsafeSvg('Only local fragment url(#id) references are allowed in style.');
      }
    }
  }
}

function validateElementTree(root: Element): void {
  let elementCount = 0;
  const stack: Element[] = [root];

  while (stack.length > 0) {
    const el = stack.pop()!;
    elementCount++;
    if (elementCount > MAX_SVG_ELEMENTS) {
      rejectUnsafeSvg('SVG exceeds the maximum safe element count.');
    }

    const tag = el.localName.toLowerCase();
    if (!ALLOWED_ELEMENTS.has(tag)) {
      rejectUnsafeSvg(`Element <${el.tagName}> is not permitted in uploaded SVG files.`);
    }

    if (el.namespaceURI && el.namespaceURI !== SVG_NS) {
      rejectUnsafeSvg(`Non-SVG namespace "${el.namespaceURI}" is not permitted.`);
    }

    const attrs = el.attributes;
    for (let i = 0; i < attrs.length; i++) {
      const attr = attrs[i];
      const nameLower = attr.name.toLowerCase();
      const localLower = attr.localName.toLowerCase();
      const value = attr.value;

      if (nameLower.startsWith('on') || localLower.startsWith('on')) {
        rejectUnsafeSvg(`Event handler attribute "${attr.name}" is forbidden.`);
      }

      if (!ALLOWED_ATTRS.has(nameLower)) {
        rejectUnsafeSvg(`Attribute "${attr.name}" is not permitted in uploaded SVG files.`);
      }

      // Namespace guard for xmlns declarations
      if (nameLower === 'xmlns' && value.trim() !== SVG_NS) {
        rejectUnsafeSvg(`Unsupported SVG xmlns "${value}".`);
      }
      if (nameLower === 'xmlns:xlink' && value.trim() !== XLINK_NS) {
        rejectUnsafeSvg(`Unsupported xlink namespace "${value}".`);
      }

      if (nameLower === 'href' || nameLower === 'xlink:href') {
        if (!HREF_ALLOWED_ELEMENTS.has(tag)) {
          rejectUnsafeSvg(`Attribute "${attr.name}" is not permitted on <${el.tagName}>.`);
        }
        if (!FRAGMENT_ID_REF.test(value.trim())) {
          rejectUnsafeSvg(
            `Only local fragment references (#id) are allowed in "${attr.name}" attributes.`,
          );
        }
        continue;
      }

      if (nameLower === 'style') {
        validateInlineStyle(value);
        continue;
      }

      if (URL_PRESENTATION_ATTRS.has(nameLower)) {
        const trimmedVal = value.trim();
        if (
          trimmedVal.includes('\\') ||
          (/\burl\s*\(/i.test(trimmedVal) && !SAFE_LOCAL_URL_FN.test(trimmedVal))
        ) {
          rejectUnsafeSvg(`Only local fragment url(#id) references are allowed in "${attr.name}".`);
        }
      }
    }

    // Remove comment & processing instruction children before re-serializing.
    const children = el.childNodes;
    for (let i = children.length - 1; i >= 0; i--) {
      const child = children[i];
      const nodeType = child.nodeType;
      if (nodeType === 8 /* COMMENT_NODE */ || nodeType === 7 /* PI_NODE */) {
        el.removeChild(child);
      } else if (nodeType === 1 /* ELEMENT_NODE */) {
        stack.push(child as Element);
      }
    }
  }
}

export function validateAndSanitizeSvgText(rawText: string): SanitizedSvgResult {
  const trimmed = rawText.replace(/^\uFEFF/, '').trim();
  if (!trimmed) {
    throw new FaviconEngineError('EMPTY_FILE', 'The uploaded SVG file is empty.');
  }

  const byteLen = textEncoder.encode(trimmed).byteLength;
  if (byteLen > MAX_SVG_FILE_BYTES) {
    throw new FaviconEngineError(
      'FILE_TOO_LARGE',
      'SVG file exceeds the 2 MB vector upload safety limit.',
    );
  }

  // Block XML entity/DTD declarations and stylesheet PIs prior to parsing.
  if (/<!(?:DOCTYPE|ENTITY)\b/i.test(trimmed)) {
    rejectUnsafeSvg('DOCTYPE and XML ENTITY declarations are forbidden.');
  }
  if (/<\?xml-stylesheet\b/i.test(trimmed)) {
    rejectUnsafeSvg('XML stylesheet processing instructions are forbidden.');
  }

  const doc = getDomParser().parseFromString(trimmed, 'image/svg+xml');
  const parserError = doc.getElementsByTagNameNS('*', 'parsererror').length > 0;
  if (parserError) {
    // Some XML payloads omit xmlns:xlink (e.g. <a xlink:href="javascript:...">), triggering
    // a parser error before DOM walk. Still classify explicit active/URI threats as UNSAFE_SVG.
    if (
      /<(?:script|foreignObject|iframe|object|embed|applet|meta|base|link|a|image|style|animate|animatetransform|animatemotion|set)\b/i.test(
        trimmed,
      ) ||
      /\b(?:javascript|vbscript|data\s*:\s*text\/html)\s*:/i.test(trimmed) ||
      /\bon[a-z]+\s*=/i.test(trimmed)
    ) {
      rejectUnsafeSvg('Malformed SVG contains forbidden elements, event handlers, or script URIs.');
    }
    throw new FaviconEngineError(
      'INVALID_IMAGE_HEADER',
      'File is not a valid well-formed SVG XML document.',
    );
  }

  const root = doc.documentElement;
  if (!root || root.localName.toLowerCase() !== 'svg') {
    throw new FaviconEngineError(
      'INVALID_IMAGE_HEADER',
      'File is not a valid complete SVG document with <svg>...</svg> root tags.',
    );
  }

  if (root.namespaceURI && root.namespaceURI !== SVG_NS) {
    rejectUnsafeSvg(`Unsupported root namespace "${root.namespaceURI}".`);
  }

  validateElementTree(root);

  let width = 512;
  let height = 512;

  const viewBox = root.getAttribute('viewBox');
  if (viewBox) {
    const parts = viewBox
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
    const parsedW = parsePositiveLength(root.getAttribute('width'));
    const parsedH = parsePositiveLength(root.getAttribute('height'));
    if (parsedW && parsedH) {
      width = parsedW;
      height = parsedH;
    }
  }

  // Always guarantee explicit SVG namespace on standalone Blob URLs.
  if (root.getAttribute('xmlns') !== SVG_NS) {
    root.setAttribute('xmlns', SVG_NS);
  }

  const cleanSvg = getXmlSerializer().serializeToString(root);

  return {
    cleanSvg,
    width,
    height,
  };
}
