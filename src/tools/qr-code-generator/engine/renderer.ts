/**
 * Client-side QR rendering (Canvas / PNG / JPG / WebP / SVG) and photo badge compositor.
 * Runs 100% in browser memory using `qrcode` and HTML5 Canvas with zero uploads.
 */

import QRCode from 'qrcode';
import type { BadgePlacement, ExportFormat, PhotoSource, QrStyleOptions } from '../types';
import { computeBadgeRect } from './badge';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to decode image in browser.'));
    img.src = src;
  });
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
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

export async function renderQrToCanvas(
  payload: string,
  style: QrStyleOptions,
  targetSize: number,
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  await QRCode.toCanvas(canvas, payload, {
    width: Math.max(128, Math.round(targetSize)),
    margin: Math.max(0, Math.min(8, Math.round(style.margin))),
    errorCorrectionLevel: style.errorCorrection,
    color: {
      dark: style.foreground,
      light: style.background,
    },
  });
  return canvas;
}

export async function renderQrToSvg(payload: string, style: QrStyleOptions): Promise<string> {
  return QRCode.toString(payload, {
    type: 'svg',
    width: Math.max(128, Math.round(style.exportSize)),
    margin: Math.max(0, Math.min(8, Math.round(style.margin))),
    errorCorrectionLevel: style.errorCorrection,
    color: {
      dark: style.foreground,
      light: style.background,
    },
  });
}

export async function composeBadgeCanvas(
  payload: string,
  photo: PhotoSource,
  style: QrStyleOptions,
  placement: BadgePlacement,
  maxDimension?: number,
): Promise<HTMLCanvasElement> {
  const baseImg = await loadImage(photo.dataUrl);
  let targetW = photo.width || baseImg.naturalWidth;
  let targetH = photo.height || baseImg.naturalHeight;

  if (maxDimension && Math.max(targetW, targetH) > maxDimension) {
    const scale = maxDimension / Math.max(targetW, targetH);
    targetW = Math.max(1, Math.round(targetW * scale));
    targetH = Math.max(1, Math.round(targetH * scale));
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.drawImage(baseImg, 0, 0, targetW, targetH);

  const rect = computeBadgeRect(targetW, targetH, placement);
  const qrCanvas = await renderQrToCanvas(payload, style, Math.max(128, rect.qrSize));

  // Badge card surface behind QR code so it stays crisp and scannable on busy photos.
  if (placement.cardStyle !== 'minimal') {
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
    ctx.shadowBlur = Math.max(8, Math.round(rect.qrSize * 0.1));
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = Math.max(2, Math.round(rect.qrSize * 0.03));

    drawRoundedRectPath(ctx, rect.cardX, rect.cardY, rect.cardW, rect.cardH, rect.radius);
    ctx.fillStyle =
      placement.cardStyle === 'soft-glass' ? 'rgba(255, 255, 255, 0.88)' : style.background;
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawRoundedRectPath(ctx, rect.cardX, rect.cardY, rect.cardW, rect.cardH, rect.radius);
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.12)';
    ctx.lineWidth = Math.max(1, Math.round(Math.min(targetW, targetH) / 500));
    ctx.stroke();
    ctx.restore();
  }

  ctx.drawImage(qrCanvas, rect.qrX, rect.qrY, rect.qrSize, rect.qrSize);

  const trimmedCaption = placement.caption.trim();
  if (trimmedCaption) {
    const fontSize = Math.max(11, Math.round(rect.qrSize * 0.115));
    ctx.save();
    ctx.fillStyle = '#0f172a';
    ctx.font = `700 ${fontSize}px Inter, system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textY = rect.qrY + rect.qrSize + rect.captionHeight / 2;
    ctx.fillText(trimmedCaption, rect.cardX + rect.cardW / 2, textY, rect.cardW - rect.padding);
    ctx.restore();
  }

  return canvas;
}

export async function renderExportBlob(
  payload: string,
  style: QrStyleOptions,
  format: ExportFormat,
  photo: PhotoSource | null,
  placement: BadgePlacement,
): Promise<Blob> {
  if (format === 'svg') {
    if (!photo) {
      const svg = await renderQrToSvg(payload, style);
      return new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    }
    const qrCanvas = await renderQrToCanvas(payload, style, 512);
    const qrDataUrl = qrCanvas.toDataURL('image/png');
    const rect = computeBadgeRect(photo.width, photo.height, placement);
    const caption = placement.caption.trim();
    const safeCaption = caption
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
    const cardSvg =
      placement.cardStyle === 'minimal'
        ? ''
        : `<rect x="${rect.cardX}" y="${rect.cardY}" width="${rect.cardW}" height="${rect.cardH}" rx="${rect.radius}" fill="${style.background}" fill-opacity="${placement.cardStyle === 'soft-glass' ? '0.88' : '1'}" stroke="rgba(15,23,42,0.12)" stroke-width="2" />`;
    const textSvg = safeCaption
      ? `<text x="${rect.cardX + rect.cardW / 2}" y="${rect.qrY + rect.qrSize + rect.captionHeight / 2}" text-anchor="middle" dominant-baseline="central" font-family="Inter, system-ui, sans-serif" font-weight="700" font-size="${Math.max(12, Math.round(rect.qrSize * 0.115))}" fill="#0f172a">${safeCaption}</text>`
      : '';
    const svg = [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${photo.width}" height="${photo.height}" viewBox="0 0 ${photo.width} ${photo.height}">`,
      `<image href="${photo.dataUrl}" x="0" y="0" width="${photo.width}" height="${photo.height}" />`,
      cardSvg,
      `<image href="${qrDataUrl}" x="${rect.qrX}" y="${rect.qrY}" width="${rect.qrSize}" height="${rect.qrSize}" />`,
      textSvg,
      `</svg>`,
    ].join('');
    return new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
  }

  const canvas = photo
    ? await composeBadgeCanvas(payload, photo, style, placement, 2400)
    : await renderQrToCanvas(payload, style, style.exportSize);

  const mime = format === 'jpg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
  const quality = format === 'png' ? undefined : 0.94;

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error('Could not encode export image.'));
        else resolve(blob);
      },
      mime,
      quality,
    );
  });
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
