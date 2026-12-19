/**
 * Multi-language HTML5 Canvas -> PNG -> pdf-lib PDF renderer for CV Maker.
 * Supports full HarfBuzz/ICU shaping for Bengali (bn), Arabic RTL (ar), and
 * mixed Unicode scripts with zero external font network fetches.
 */

import type { AppLocale } from '../../../i18n/config';
import { CV_MAKER_TRANSLATIONS } from '../translations';
import type { CvFormData, CvPdfBuildInput, CvTemplate } from '../types';
import { extractInitials } from './validation';

const RENDER_SCALE = 2.2;
const MARGIN_X = 40;
const MARGIN_TOP = 42;
const MARGIN_BOTTOM = 42;

export function stripPdfControlChars(raw: string): string {
  if (!raw) return '';
  return Array.from(raw, (ch) => {
    const code = ch.charCodeAt(0);
    return code < 0x20 || code === 0x7f ? ' ' : ch;
  })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Wraps any Unicode text cleanly (preserving Bengali/Arabic characters)
 * without splitting surrogate pairs or looping infinitely on long URLs.
 */
export function wrapUnicodeTextLines(
  text: string,
  maxWidth: number,
  measureWidth: (candidate: string) => number,
): string[] {
  const clean = stripPdfControlChars(text);
  if (!clean) return [];
  const safeMax = Math.max(40, maxWidth);
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measureWidth(candidate) <= safeMax) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      if (measureWidth(word) > safeMax) {
        let chunk = '';
        for (const ch of Array.from(word)) {
          const nextChunk = chunk + ch;
          if (measureWidth(nextChunk) <= safeMax) {
            chunk = nextChunk;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        current = chunk;
      } else {
        current = word;
      }
    }
  }

  if (current) {
    lines.push(current);
  }
  return lines;
}

function resolveCanvasFontFamily(template: CvTemplate, lang: AppLocale): string {
  if (lang === 'bn') {
    return "'Noto Sans Bengali', 'Noto Serif Bengali', 'SolaimanLipi', system-ui, sans-serif";
  }
  if (lang === 'ar') {
    return "'Noto Sans Arabic', 'Noto Naskh Arabic', 'Cairo', system-ui, sans-serif";
  }
  if (template.fontStyle === 'serif') {
    return "Georgia, 'Noto Serif', 'Times New Roman', serif";
  }
  if (template.fontStyle === 'mono-accent') {
    return "'Inter', 'Noto Sans', system-ui, sans-serif";
  }
  return "'Inter', 'Noto Sans', system-ui, -apple-system, sans-serif";
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean.slice(0, 6);
  const num = Number.parseInt(full, 16);
  if (!Number.isFinite(num)) return false;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 140;
}

function hexWithAlpha(hex: string, alpha: number): string {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? `${clean[0]}${clean[0]}${clean[1]}${clean[1]}${clean[2]}${clean[2]}`
      : clean.slice(0, 6);
  const num = Number.parseInt(full, 16);
  if (!Number.isFinite(num)) return `rgba(15, 23, 42, ${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

async function decodePhotoBitmap(
  photoBytes?: Uint8Array,
  photoMime?: 'image/jpeg' | 'image/png',
): Promise<ImageBitmap | null> {
  if (!photoBytes || photoBytes.byteLength === 0 || typeof createImageBitmap !== 'function') {
    return null;
  }
  const blob = new Blob([new Uint8Array(photoBytes)], {
    type: photoMime ?? 'image/jpeg',
  });
  try {
    return await createImageBitmap(blob);
  } catch {
    return null;
  }
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawPortraitOnCanvas(
  ctx: CanvasRenderingContext2D,
  bitmap: ImageBitmap,
  x: number,
  y: number,
  size: number,
  template: CvTemplate,
  borderColor: string,
): void {
  const r = template.photoShape === 'circle' ? size / 2 : template.photoShape === 'rounded' ? 8 : 2;
  ctx.save();
  drawRoundedRectPath(ctx, x - 2, y - 2, size + 4, size + 4, r + 2);
  ctx.fillStyle = borderColor;
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRectPath(ctx, x, y, size, size, r);
  ctx.clip();
  const imgRatio = bitmap.width / bitmap.height;
  let drawW = size;
  let drawH = size;
  let offsetX = 0;
  let offsetY = 0;
  if (imgRatio > 1) {
    drawW = size * imgRatio;
    offsetX = -(drawW - size) / 2;
  } else if (imgRatio < 1) {
    drawH = size / imgRatio;
    offsetY = -(drawH - size) / 2;
  }
  ctx.drawImage(bitmap, x + offsetX, y + offsetY, drawW, drawH);
  ctx.restore();
}

interface PageState {
  readonly canvases: HTMLCanvasElement[];
  ctx: CanvasRenderingContext2D;
  y: number;
  readonly pageWidth: number;
  readonly pageHeight: number;
  readonly fontFamily: string;
  readonly isRtl: boolean;
  readonly onNewPage: (ctx: CanvasRenderingContext2D) => void;
}

function addCanvasPage(
  canvases: HTMLCanvasElement[],
  pageWidth: number,
  pageHeight: number,
  isRtl: boolean,
  onNewPage: (ctx: CanvasRenderingContext2D) => void,
): CanvasRenderingContext2D {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(pageWidth * RENDER_SCALE);
  canvas.height = Math.round(pageHeight * RENDER_SCALE);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for Unicode CV PDF export.');
  }
  ctx.scale(RENDER_SCALE, RENDER_SCALE);
  ctx.direction = isRtl ? 'rtl' : 'ltr';
  ctx.textBaseline = 'top';
  onNewPage(ctx);
  canvases.push(canvas);
  return ctx;
}

function ensureSpace(state: PageState, neededHeight: number): void {
  if (state.y + neededHeight <= state.pageHeight - MARGIN_BOTTOM) {
    return;
  }
  state.ctx = addCanvasPage(
    state.canvases,
    state.pageWidth,
    state.pageHeight,
    state.isRtl,
    state.onNewPage,
  );
  state.y = MARGIN_TOP;
}

function setFont(ctx: CanvasRenderingContext2D, size: number, bold: boolean, fontFamily: string) {
  ctx.font = `${bold ? '700' : '400'} ${size}px ${fontFamily}`;
}

function drawAlignedText(
  state: PageState,
  text: string,
  x: number,
  y: number,
  width: number,
  size: number,
  bold: boolean,
  color: string,
  alignOverride?: 'left' | 'right' | 'center',
): void {
  const { ctx, fontFamily, isRtl } = state;
  setFont(ctx, size, bold, fontFamily);
  ctx.fillStyle = color;
  const align = alignOverride ?? (isRtl ? 'right' : 'left');
  ctx.textAlign = align;
  const anchorX = align === 'right' ? x + width : align === 'center' ? x + width / 2 : x;
  ctx.fillText(text, anchorX, y);
}

function drawWrappedBlock(
  state: PageState,
  text: string,
  x: number,
  width: number,
  size: number,
  bold: boolean,
  color: string,
  lineHeight = size * 1.48,
): void {
  const { ctx, fontFamily } = state;
  setFont(ctx, size, bold, fontFamily);
  const lines = wrapUnicodeTextLines(text, width, (c) => ctx.measureText(c).width);
  for (const line of lines) {
    ensureSpace(state, lineHeight);
    drawAlignedText(state, line, x, state.y, width, size, bold, color);
    state.y += lineHeight;
  }
}

function drawSectionHeader(
  state: PageState,
  title: string,
  x: number,
  width: number,
  template: CvTemplate,
): void {
  ensureSpace(state, 28);
  const { ctx, fontFamily, isRtl } = state;
  const primary = template.primaryColor;
  const accent = template.accentColor;

  if (template.sectionStyle === 'bar') {
    const barX = isRtl ? x + width - 4 : x;
    ctx.fillStyle = accent;
    ctx.fillRect(barX, state.y + 1, 4, 12);
    drawAlignedText(state, title, isRtl ? x : x + 10, state.y, width - 10, 10.5, true, primary);
    state.y += 18;
    return;
  }

  if (template.sectionStyle === 'pill') {
    setFont(ctx, 9.5, true, fontFamily);
    const labelW = Math.min(width, ctx.measureText(title).width + 16);
    const pillX = isRtl ? x + width - labelW : x;
    ctx.save();
    drawRoundedRectPath(ctx, pillX, state.y - 2, labelW, 17, 4);
    ctx.fillStyle = hexWithAlpha(accent, 0.14);
    ctx.fill();
    ctx.restore();
    drawAlignedText(
      state,
      title,
      isRtl ? pillX : pillX + 8,
      state.y + 1,
      labelW - 16,
      9.5,
      true,
      primary,
    );
    state.y += 21;
    return;
  }

  if (template.sectionStyle === 'dot') {
    const dotX = isRtl ? x + width - 4 : x + 4;
    ctx.beginPath();
    ctx.arc(dotX, state.y + 6, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    drawAlignedText(state, title, isRtl ? x : x + 12, state.y, width - 12, 10.5, true, primary);
    state.y += 18;
    return;
  }

  drawAlignedText(state, title, x, state.y, width, 10.5, true, primary);
  state.y += 14;
  ctx.strokeStyle = hexWithAlpha(accent, 0.55);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, state.y);
  ctx.lineTo(x + width, state.y);
  ctx.stroke();
  state.y += 8;
}

function drawMainBodySections(
  state: PageState,
  x: number,
  width: number,
  data: CvFormData,
  template: CvTemplate,
  lang: AppLocale,
  includeSidebarItems: boolean,
): void {
  const labels = CV_MAKER_TRANSLATIONS[lang].cvSheet;
  const ink = '#141c29';
  const slate = '#4b5563';
  const isTimeline = template.layout === 'timeline';
  const isRtl = state.isRtl;

  if (stripPdfControlChars(data.summary)) {
    drawSectionHeader(state, labels.summary, x, width, template);
    drawWrappedBlock(state, data.summary, x, width, 9.6, false, ink, 14.4);
    state.y += 10;
  }

  if (data.experiences.length > 0) {
    drawSectionHeader(state, labels.workExperience, x, width, template);
    const contentX = isTimeline ? (isRtl ? x : x + 16) : x;
    const contentW = isTimeline ? width - 16 : width;

    for (const exp of data.experiences) {
      ensureSpace(state, 44);
      const roleTitle = stripPdfControlChars(exp.role) || labels.roleTitleFallback;
      const roleLine = exp.company ? `${roleTitle} — ${exp.company}` : roleTitle;
      const dates = [exp.startDate, exp.endDate]
        .map(stripPdfControlChars)
        .filter(Boolean)
        .join(' – ');

      if (isTimeline) {
        const dotX = isRtl ? x + width - 5 : x + 5;
        state.ctx.beginPath();
        state.ctx.arc(dotX, state.y + 5, 3.2, 0, Math.PI * 2);
        state.ctx.fillStyle = template.accentColor;
        state.ctx.fill();
        state.ctx.strokeStyle = hexWithAlpha(template.accentColor, 0.35);
        state.ctx.lineWidth = 1;
        state.ctx.beginPath();
        state.ctx.moveTo(dotX, state.y + 9);
        state.ctx.lineTo(dotX, Math.min(state.pageHeight - MARGIN_BOTTOM, state.y + 42));
        state.ctx.stroke();
      }

      drawWrappedBlock(state, roleLine, contentX, contentW, 10.5, true, ink, 14.5);
      const subParts = [exp.location, dates].map(stripPdfControlChars).filter(Boolean).join(' · ');
      if (subParts) {
        drawWrappedBlock(state, subParts, contentX, contentW, 8.8, false, slate, 12.6);
      }

      for (const bullet of exp.highlights) {
        const cleanBullet = stripPdfControlChars(bullet);
        if (!cleanBullet) continue;
        drawWrappedBlock(
          state,
          `• ${cleanBullet}`,
          isRtl ? contentX : contentX + 6,
          contentW - 6,
          9.2,
          false,
          ink,
          13.6,
        );
      }
      state.y += 7;
    }
    state.y += 4;
  }

  if (data.educations.length > 0) {
    drawSectionHeader(state, labels.educationAndTraining, x, width, template);
    for (const edu of data.educations) {
      ensureSpace(state, 36);
      const degree = stripPdfControlChars(edu.degree) || labels.degreeFallback;
      const titleLine = edu.school ? `${degree} · ${edu.school}` : degree;
      drawWrappedBlock(state, titleLine, x, width, 10.1, true, ink, 14.2);

      const subParts = [edu.location, edu.graduationYear, edu.details]
        .map(stripPdfControlChars)
        .filter(Boolean)
        .join(' — ');
      if (subParts) {
        drawWrappedBlock(state, subParts, x, width, 9, false, slate, 13);
      }
      state.y += 6;
    }
    state.y += 4;
  }

  if (includeSidebarItems) {
    if (data.skills.length > 0) {
      drawSectionHeader(state, labels.coreSkills, x, width, template);
      drawWrappedBlock(state, data.skills.join('  ·  '), x, width, 9.4, false, ink, 14);
      state.y += 8;
    }

    if (data.hobbies.length > 0) {
      drawSectionHeader(state, labels.hobbiesAndInterests, x, width, template);
      drawWrappedBlock(state, data.hobbies.join('  ·  '), x, width, 9.2, false, ink, 13.8);
      state.y += 8;
    }

    if (data.languages.length > 0) {
      drawSectionHeader(state, labels.languages, x, width, template);
      drawWrappedBlock(state, data.languages.join('  ·  '), x, width, 9.2, false, ink, 13.6);
      state.y += 8;
    }

    if (data.certifications.length > 0) {
      drawSectionHeader(state, labels.certificationsAndLicenses, x, width, template);
      drawWrappedBlock(state, data.certifications.join('  ·  '), x, width, 9.2, false, ink, 13.6);
    }
  }
}

function drawSidebarContent(
  ctx: CanvasRenderingContext2D,
  x: number,
  width: number,
  startY: number,
  pageHeight: number,
  data: CvFormData,
  template: CvTemplate,
  lang: AppLocale,
  fontFamily: string,
  bitmap: ImageBitmap | null,
): void {
  const labels = CV_MAKER_TRANSLATIONS[lang].cvSheet;
  const darkSidebar = isDarkHex(template.sidebarColor);
  const textColor = template.sidebarTextColor;
  const mutedColor = darkSidebar ? '#dbe4f0' : '#334155';
  const headingColor = darkSidebar ? template.accentColor : template.primaryColor;
  const isRtl = lang === 'ar';
  let y = startY;

  const drawTextLine = (
    text: string,
    size: number,
    bold: boolean,
    color: string,
    lh: number,
    forceLtr = false,
  ) => {
    setFont(ctx, size, bold, fontFamily);
    const lines = wrapUnicodeTextLines(text, width, (c) => ctx.measureText(c).width);
    if (forceLtr) {
      ctx.direction = 'ltr';
    }
    for (const line of lines) {
      if (y + lh > pageHeight - 28) break;
      ctx.fillStyle = color;
      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillText(line, isRtl ? x + width : x, y);
      y += lh;
    }
    if (forceLtr) {
      ctx.direction = isRtl ? 'rtl' : 'ltr';
    }
  };

  if (bitmap) {
    const photoSize = 66;
    const photoX = x + Math.max(0, (width - photoSize) / 2);
    drawPortraitOnCanvas(
      ctx,
      bitmap,
      photoX,
      y,
      photoSize,
      template,
      darkSidebar ? 'rgba(255,255,255,0.65)' : template.accentColor,
    );
    y += photoSize + 14;
  }

  drawTextLine(
    stripPdfControlChars(data.personal.fullName) || labels.yourFullNameFallback,
    13,
    true,
    textColor,
    17,
  );
  if (stripPdfControlChars(data.personal.headline)) {
    drawTextLine(data.personal.headline, 9, false, mutedColor, 13);
  }
  y += 10;

  const drawSidebarHeading = (title: string) => {
    if (y + 24 > pageHeight - 28) return;
    setFont(ctx, 8.8, true, fontFamily);
    ctx.fillStyle = headingColor;
    ctx.textAlign = isRtl ? 'right' : 'left';
    ctx.fillText(title, isRtl ? x + width : x, y);
    y += 12;
    ctx.strokeStyle = darkSidebar
      ? 'rgba(255,255,255,0.22)'
      : hexWithAlpha(template.primaryColor, 0.25);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + width, y);
    ctx.stroke();
    y += 6;
  };

  const contactEntries = [
    { value: stripPdfControlChars(data.personal.email), isLtr: true },
    { value: stripPdfControlChars(data.personal.phone), isLtr: true },
    { value: stripPdfControlChars(data.personal.location), isLtr: false },
    { value: stripPdfControlChars(data.personal.website), isLtr: true },
  ].filter((entry) => Boolean(entry.value));

  if (contactEntries.length > 0) {
    drawSidebarHeading(labels.contact);
    for (const entry of contactEntries) {
      drawTextLine(entry.value, 8.5, false, textColor, 12, entry.isLtr);
    }
    y += 8;
  }

  if (data.skills.length > 0) {
    drawSidebarHeading(labels.skills);
    for (const skill of data.skills.slice(0, 14)) {
      drawTextLine(`• ${skill}`, 8.5, false, mutedColor, 12);
    }
    y += 8;
  }

  if (data.hobbies.length > 0 && y < pageHeight - 70) {
    drawSidebarHeading(labels.hobbies);
    for (const hobby of data.hobbies.slice(0, 8)) {
      drawTextLine(`• ${hobby}`, 8.5, false, mutedColor, 12);
    }
    y += 8;
  }

  if (data.languages.length > 0 && y < pageHeight - 60) {
    drawSidebarHeading(labels.languages);
    for (const item of data.languages.slice(0, 6)) {
      drawTextLine(item, 8.5, false, mutedColor, 12);
    }
    y += 8;
  }

  if (data.certifications.length > 0 && y < pageHeight - 60) {
    drawSidebarHeading(labels.certifications);
    for (const cert of data.certifications.slice(0, 6)) {
      drawTextLine(cert, 8.3, false, mutedColor, 11.8);
    }
  }
}

export async function renderUnicodeCvPagesToPngs(
  input: CvPdfBuildInput,
  pageWidth: number,
  pageHeight: number,
  lang: AppLocale,
): Promise<Uint8Array[]> {
  if (typeof document === 'undefined') {
    throw new Error('Canvas PDF renderer requires a browser environment.');
  }

  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly with fallback system fonts if FontFaceSet rejects
    }
  }

  const { data, template } = input;
  const isRtl = lang === 'ar';
  const fontFamily = resolveCanvasFontFamily(template, lang);
  const bitmap = await decodePhotoBitmap(input.photoBytes, input.photoMime);
  const isCustomPhotoPlacement = data.personal.photoPlacement === 'custom';
  const slotBitmap =
    !isCustomPhotoPlacement && template.supportsPhotoSlot !== false ? bitmap : null;
  const canvases: HTMLCanvasElement[] = [];

  try {
    const isSidebar = template.layout === 'left-sidebar' || template.layout === 'right-sidebar';
    const isBanner = template.layout === 'split-banner';
    const isMonogram = template.layout === 'monogram-corner';

    const sideWidth = 178;
    // Mirror sidebar placement in RTL so Canvas PDF matches the dir="rtl" preview identically.
    const sidebarOnLeft =
      (template.layout === 'left-sidebar' && !isRtl) ||
      (template.layout === 'right-sidebar' && isRtl);
    const sideX = sidebarOnLeft ? 0 : pageWidth - sideWidth;
    const mainX = isSidebar ? (sidebarOnLeft ? sideWidth + 24 : 34) : isMonogram ? 52 : MARGIN_X;
    const mainWidth = isSidebar ? pageWidth - sideWidth - 58 : pageWidth - mainX - MARGIN_X;

    const decoratePage = (ctx: CanvasRenderingContext2D) => {
      ctx.fillStyle = template.surfaceColor || '#ffffff';
      ctx.fillRect(0, 0, pageWidth, pageHeight);

      if (isSidebar) {
        ctx.fillStyle = template.sidebarColor;
        ctx.fillRect(sideX, 0, sideWidth, pageHeight);
      } else if (isMonogram) {
        ctx.fillStyle = template.accentColor;
        ctx.fillRect(isRtl ? pageWidth - 16 : 0, 0, 16, pageHeight);
      }
    };

    const firstCtx = addCanvasPage(canvases, pageWidth, pageHeight, isRtl, decoratePage);
    const state: PageState = {
      canvases,
      ctx: firstCtx,
      y: MARGIN_TOP,
      pageWidth,
      pageHeight,
      fontFamily,
      isRtl,
      onNewPage: decoratePage,
    };

    const labels = CV_MAKER_TRANSLATIONS[lang].cvSheet;
    const fullName = stripPdfControlChars(data.personal.fullName) || labels.yourFullNameFallback;
    const headline = stripPdfControlChars(data.personal.headline);
    const isolateLtr = (value: string) => (isRtl ? `\u2066${value}\u2069` : value);
    const contactLine = [
      stripPdfControlChars(data.personal.email)
        ? isolateLtr(stripPdfControlChars(data.personal.email))
        : '',
      stripPdfControlChars(data.personal.phone)
        ? isolateLtr(stripPdfControlChars(data.personal.phone))
        : '',
      stripPdfControlChars(data.personal.location),
      stripPdfControlChars(data.personal.website)
        ? isolateLtr(stripPdfControlChars(data.personal.website))
        : '',
    ]
      .filter(Boolean)
      .join('  ·  ');

    if (isSidebar) {
      drawSidebarContent(
        firstCtx,
        sideX + 18,
        sideWidth - 36,
        MARGIN_TOP,
        pageHeight,
        data,
        template,
        lang,
        fontFamily,
        slotBitmap,
      );

      state.y = MARGIN_TOP;
      drawWrappedBlock(state, fullName, mainX, mainWidth, 20, true, template.primaryColor, 26);
      if (headline) {
        drawWrappedBlock(state, headline, mainX, mainWidth, 11, false, template.accentColor, 16);
      }
      state.y += 10;
      drawMainBodySections(state, mainX, mainWidth, data, template, lang, false);
    } else if (isBanner) {
      const bannerHeight = 114;
      firstCtx.fillStyle = template.primaryColor;
      firstCtx.fillRect(0, 0, pageWidth, bannerHeight);

      const photoSize = 60;
      const textWidth = slotBitmap
        ? pageWidth - MARGIN_X * 2 - photoSize - 16
        : pageWidth - MARGIN_X * 2;
      const textX = isRtl && slotBitmap ? MARGIN_X + photoSize + 16 : MARGIN_X;
      if (slotBitmap) {
        const photoX = isRtl ? MARGIN_X : pageWidth - MARGIN_X - photoSize;
        drawPortraitOnCanvas(
          firstCtx,
          slotBitmap,
          photoX,
          26,
          photoSize,
          template,
          'rgba(255,255,255,0.65)',
        );
      }

      state.y = 26;
      drawWrappedBlock(state, fullName, textX, textWidth, 20, true, '#ffffff', 25);
      if (headline) {
        drawWrappedBlock(state, headline, textX, textWidth, 10.8, false, '#e2e8f0', 15);
      }
      if (contactLine) {
        drawWrappedBlock(state, contactLine, textX, textWidth, 8.8, false, '#f8fafc', 12.5);
      }

      state.y = bannerHeight + 20;
      drawMainBodySections(state, MARGIN_X, pageWidth - MARGIN_X * 2, data, template, lang, true);
    } else {
      const photoSize = 58;
      const headerStartY = MARGIN_TOP;
      let titleX = mainX;
      let titleWidth = mainWidth;

      if (isMonogram) {
        const boxX = isRtl ? pageWidth - MARGIN_X - 44 : mainX;
        firstCtx.fillStyle = template.primaryColor;
        firstCtx.fillRect(boxX, MARGIN_TOP, 44, 44);
        drawAlignedText(
          state,
          extractInitials(fullName),
          boxX,
          MARGIN_TOP + 13,
          44,
          15,
          true,
          '#ffffff',
          'center',
        );
        titleWidth -= 56;
        if (!isRtl) titleX += 56;
      }

      if (slotBitmap) {
        const photoX = isRtl ? MARGIN_X : pageWidth - MARGIN_X - photoSize;
        drawPortraitOnCanvas(
          firstCtx,
          slotBitmap,
          photoX,
          MARGIN_TOP,
          photoSize,
          template,
          template.accentColor,
        );
        titleWidth -= photoSize + 14;
        if (isRtl) titleX = MARGIN_X + photoSize + 14;
      }

      state.y = headerStartY;
      drawWrappedBlock(
        state,
        fullName,
        titleX,
        Math.max(120, titleWidth),
        20,
        true,
        template.primaryColor,
        25,
      );
      if (headline) {
        drawWrappedBlock(
          state,
          headline,
          titleX,
          Math.max(120, titleWidth),
          11,
          false,
          template.accentColor,
          15.5,
        );
      }
      if (contactLine) {
        drawWrappedBlock(
          state,
          contactLine,
          titleX,
          Math.max(120, titleWidth),
          8.8,
          false,
          '#475569',
          13,
        );
      }

      state.y = Math.max(state.y, MARGIN_TOP + (slotBitmap || isMonogram ? 64 : 20)) + 6;
      firstCtx.strokeStyle = template.primaryColor;
      firstCtx.lineWidth = 1.6;
      firstCtx.beginPath();
      firstCtx.moveTo(mainX, state.y);
      firstCtx.lineTo(pageWidth - MARGIN_X, state.y);
      firstCtx.stroke();
      state.y += 14;

      drawMainBodySections(state, mainX, mainWidth, data, template, lang, true);
    }

    if (isCustomPhotoPlacement && bitmap) {
      const customSize = 62;
      const pctX = Math.max(2, Math.min(86, data.personal.photoPageX ?? (isRtl ? 4 : 78))) / 100;
      const pctY = Math.max(2, Math.min(82, data.personal.photoPageY ?? 4)) / 100;
      const drawX = Math.max(16, Math.min(pageWidth - customSize - 16, pctX * pageWidth));
      const drawY = Math.max(16, Math.min(pageHeight - customSize - 16, pctY * pageHeight));
      drawPortraitOnCanvas(
        firstCtx,
        bitmap,
        drawX,
        drawY,
        customSize,
        template,
        template.accentColor,
      );
    }

    const pngPages: Uint8Array[] = [];
    for (const canvas of canvases) {
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('Failed to encode CV page PNG.'))),
          'image/png',
        );
      });
      pngPages.push(new Uint8Array(await blob.arrayBuffer()));
    }
    return pngPages;
  } finally {
    bitmap?.close();
    for (const canvas of canvases) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }
}
