/**
 * Interactive Photo Eyedropper with 1x–8x Zoom, scrollable pan viewport,
 * crisp pixelated rendering at high zoom, live 9x9 pixel magnifier loupe
 * with crosshair, and dominant palette extraction.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { validateSingleFile, type SingleFilePolicy } from '../../platform/security/file-policy';
import { extractDominantColors, rgbToHex } from './engine';
import type { PickedImageInfo } from './types';

export interface PhotoEyedropperLabels {
  photoHeading: string;
  photoSub: string;
  photoChooseBtn: string;
  photoRemoveBtn: string;
  photoDropTitle: string;
  photoClickHint: string;
  zoomLabel: string;
  zoomInAria: string;
  zoomOutAria: string;
  zoomResetLabel: string;
  loupeLabel: string;
  hoverHint: string;
  dominantHeading: string;
  photoErrorType: string;
  photoErrorSize: string;
}

interface PhotoEyedropperProps {
  photo: PickedImageInfo | null;
  labels: PhotoEyedropperLabels;
  onPhotoChange: (photo: PickedImageInfo | null) => void;
  onPickHex: (hex: string) => void;
}

interface HoverPixelInfo {
  x: number;
  y: number;
  hex: string;
  r: number;
  g: number;
  b: number;
}

const PHOTO_UPLOAD_POLICY: SingleFilePolicy = {
  maxBytes: 15 * 1024 * 1024,
  allowedMimeTypes: ['image/png', 'image/jpeg', 'image/webp'],
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 8;
const ZOOM_STEP = 0.5;
const LOUPE_GRID = 9;
const LOUPE_CELL_PX = 10;
const LOUPE_CANVAS_PX = LOUPE_GRID * LOUPE_CELL_PX;

export default function PhotoEyedropper({
  photo,
  labels,
  onPhotoChange,
  onPickHex,
}: PhotoEyedropperProps) {
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [zoom, setZoom] = useState<number>(1);
  const [hoverInfo, setHoverInfo] = useState<HoverPixelInfo | null>(null);
  const [canvasDims, setCanvasDims] = useState<{ w: number; h: number } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loupeCanvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);

  const clampZoom = (next: number) =>
    Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(next * 2) / 2));

  const drawLoupe = useCallback((sourceCanvas: HTMLCanvasElement, cx: number, cy: number) => {
    const loupe = loupeCanvasRef.current;
    const srcCtx = sourceCanvas.getContext('2d');
    if (!loupe || !srcCtx) return;
    const lCtx = loupe.getContext('2d');
    if (!lCtx) return;

    const half = Math.floor(LOUPE_GRID / 2);
    lCtx.imageSmoothingEnabled = false;
    lCtx.fillStyle = '#f1f5f9';
    lCtx.fillRect(0, 0, LOUPE_CANVAS_PX, LOUPE_CANVAS_PX);

    for (let dy = -half; dy <= half; dy++) {
      for (let dx = -half; dx <= half; dx++) {
        const sx = cx + dx;
        const sy = cy + dy;
        const destX = (dx + half) * LOUPE_CELL_PX;
        const destY = (dy + half) * LOUPE_CELL_PX;
        if (sx >= 0 && sx < sourceCanvas.width && sy >= 0 && sy < sourceCanvas.height) {
          const px = srcCtx.getImageData(sx, sy, 1, 1).data;
          lCtx.fillStyle = `rgb(${px[0] ?? 0}, ${px[1] ?? 0}, ${px[2] ?? 0})`;
        } else {
          lCtx.fillStyle = (dx + dy) % 2 === 0 ? '#e2e8f0' : '#f8fafc';
        }
        lCtx.fillRect(destX, destY, LOUPE_CELL_PX, LOUPE_CELL_PX);
      }
    }

    // Subtle pixel grid
    lCtx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
    lCtx.lineWidth = 0.75;
    for (let i = 1; i < LOUPE_GRID; i++) {
      const pos = i * LOUPE_CELL_PX + 0.5;
      lCtx.beginPath();
      lCtx.moveTo(pos, 0);
      lCtx.lineTo(pos, LOUPE_CANVAS_PX);
      lCtx.stroke();
      lCtx.beginPath();
      lCtx.moveTo(0, pos);
      lCtx.lineTo(LOUPE_CANVAS_PX, pos);
      lCtx.stroke();
    }

    // Center target crosshair box
    const centerPos = half * LOUPE_CELL_PX;
    lCtx.strokeStyle = '#ffffff';
    lCtx.lineWidth = 2.5;
    lCtx.strokeRect(centerPos, centerPos, LOUPE_CELL_PX, LOUPE_CELL_PX);
    lCtx.strokeStyle = '#0f172a';
    lCtx.lineWidth = 1.25;
    lCtx.strokeRect(centerPos - 0.5, centerPos - 0.5, LOUPE_CELL_PX + 1, LOUPE_CELL_PX + 1);
  }, []);

  const redrawMainCanvas = useCallback((img: HTMLImageElement, w: number, h: number) => {
    const target = canvasRef.current;
    if (!target) return;
    target.width = w;
    target.height = h;
    const ctx = target.getContext('2d', { willReadFrequently: true });
    ctx?.drawImage(img, 0, 0, w, h);
  }, []);

  useEffect(() => {
    if (photo && loadedImageRef.current && canvasDims) {
      redrawMainCanvas(loadedImageRef.current, canvasDims.w, canvasDims.h);
    }
  }, [photo, canvasDims, redrawMainCanvas]);

  const loadImageDataUrl = useCallback(
    (dataUrl: string, fileName: string) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1600;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        const w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
        const h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));

        const off = document.createElement('canvas');
        off.width = Math.min(w, 640);
        off.height = Math.min(h, 640);
        const offCtx = off.getContext('2d');
        let dominant: readonly string[] = [];
        if (offCtx) {
          offCtx.drawImage(img, 0, 0, off.width, off.height);
          dominant = extractDominantColors(
            offCtx.getImageData(0, 0, off.width, off.height).data,
            6,
          );
        }

        loadedImageRef.current = img;
        setCanvasDims({ w, h });
        setZoom(1);
        setHoverInfo(null);
        onPhotoChange({
          fileName,
          dataUrl,
          width: img.naturalWidth || w,
          height: img.naturalHeight || h,
          dominantColors: dominant,
        });

        window.requestAnimationFrame(() => {
          redrawMainCanvas(img, w, h);
        });
      };
      img.onerror = () => setPhotoError(labels.photoErrorType);
      img.src = dataUrl;
    },
    [labels.photoErrorType, onPhotoChange, redrawMainCanvas],
  );

  const loadPhotoFile = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      const check = validateSingleFile(file, PHOTO_UPLOAD_POLICY);
      if (!check.valid) {
        const tooLarge = check.violations.some((v) => v.code === 'too-large');
        setPhotoError(tooLarge ? labels.photoErrorSize : labels.photoErrorType);
        return;
      }
      setPhotoError(null);
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === 'string' ? reader.result : '';
        if (result) loadImageDataUrl(result, file.name);
      };
      reader.readAsDataURL(file);
    },
    [labels.photoErrorSize, labels.photoErrorType, loadImageDataUrl],
  );

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    loadPhotoFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const sampleCanvasPixel = (clientX: number, clientY: number): HoverPixelInfo | null => {
    const canvas = canvasRef.current;
    if (!canvas || canvas.width <= 0 || canvas.height <= 0) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const x = Math.max(
      0,
      Math.min(canvas.width - 1, Math.floor(((clientX - rect.left) / rect.width) * canvas.width)),
    );
    const y = Math.max(
      0,
      Math.min(canvas.height - 1, Math.floor(((clientY - rect.top) / rect.height) * canvas.height)),
    );
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    const px = ctx.getImageData(x, y, 1, 1).data;
    const r = px[0] ?? 0;
    const g = px[1] ?? 0;
    const b = px[2] ?? 0;
    const hex = rgbToHex({ r, g, b });
    drawLoupe(canvas, x, y);
    return { x, y, hex, r, g, b };
  };

  const handleCanvasPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const info = sampleCanvasPixel(e.clientX, e.clientY);
    if (info) setHoverInfo(info);
  };

  const handleCanvasPick = (e: MouseEvent<HTMLCanvasElement>) => {
    const info = sampleCanvasPixel(e.clientX, e.clientY);
    if (!info) return;
    setHoverInfo(info);
    onPickHex(info.hex);
  };

  const handleRemovePhoto = () => {
    loadedImageRef.current = null;
    setCanvasDims(null);
    setZoom(1);
    setHoverInfo(null);
    onPhotoChange(null);
  };

  return (
    <div className="mt-5 border-t border-slate-200/80 pt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-bold text-slate-900">{labels.photoHeading}</h2>
          <p className="mt-0.5 text-xs text-slate-600">{labels.photoSub}</p>
        </div>
        {photo && (
          <span dir="ltr" className="font-mono text-[11px] font-semibold text-slate-500">
            {photo.width}×{photo.height}px
          </span>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="sr-only"
        aria-label={labels.photoChooseBtn}
      />

      {!photo ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragOver(false);
            loadPhotoFile(e.dataTransfer.files[0]);
          }}
          className={`mt-3.5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-8 text-center transition-colors ${
            isDragOver
              ? 'border-brand-600 bg-brand-50/75'
              : 'border-slate-300 bg-white/70 hover:border-brand-400'
          }`}
        >
          <p className="text-sm font-semibold text-slate-800">{labels.photoDropTitle}</p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-3 inline-flex min-h-10 items-center rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            {labels.photoChooseBtn}
          </button>
        </div>
      ) : (
        <div className="mt-3.5 space-y-3">
          {/* Zoom Controls Toolbar */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-2.5 py-2 sm:gap-2 sm:px-3">
            <span className="text-xs font-semibold text-slate-700">{labels.zoomLabel}</span>
            <button
              type="button"
              aria-label={labels.zoomOutAria}
              data-testid="cp-zoom-out"
              disabled={zoom <= MIN_ZOOM}
              onClick={() => setZoom((prev) => clampZoom(prev - ZOOM_STEP))}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              −
            </button>
            <input
              id="cp-zoom-slider"
              type="range"
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step={ZOOM_STEP}
              aria-label={labels.zoomLabel}
              value={zoom}
              onChange={(e) => setZoom(clampZoom(Number(e.target.value)))}
              className="min-w-14 flex-1 accent-brand-700"
            />
            <button
              type="button"
              aria-label={labels.zoomInAria}
              data-testid="cp-zoom-in"
              disabled={zoom >= MAX_ZOOM}
              onClick={() => setZoom((prev) => clampZoom(prev + ZOOM_STEP))}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              +
            </button>
            <span
              dir="ltr"
              data-testid="cp-zoom-value"
              className="min-w-8 text-center font-mono text-xs font-bold text-brand-800"
            >
              {zoom.toFixed(zoom % 1 === 0 ? 0 : 1)}×
            </span>
            {zoom > MIN_ZOOM && (
              <button
                type="button"
                data-testid="cp-zoom-reset"
                onClick={() => setZoom(1)}
                className="min-h-8 shrink-0 rounded-lg border border-slate-300 bg-slate-50 px-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
              >
                {labels.zoomResetLabel}
              </button>
            )}
          </div>

          {/* Scrollable / Pannable High-Res Photo Canvas */}
          <div
            data-testid="cp-photo-viewport"
            className="max-h-[380px] overflow-auto rounded-xl border border-slate-200 bg-slate-100 p-2 sm:max-h-[440px]"
          >
            <canvas
              ref={canvasRef}
              data-testid="cp-photo-canvas"
              onPointerMove={handleCanvasPointerMove}
              onClick={handleCanvasPick}
              style={{
                width: zoom === 1 ? '100%' : `${Math.round(zoom * 100)}%`,
                height: 'auto',
                imageRendering: zoom >= 3 ? 'pixelated' : 'auto',
              }}
              className="mx-auto block cursor-crosshair rounded-lg bg-white shadow-2xs"
              aria-label={labels.photoClickHint}
            />
          </div>

          {/* Live 9x9 Pixel Magnifier Loupe & Hovered HEX Readout */}
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/90 p-2.5">
            <div className="shrink-0 overflow-hidden rounded-lg border border-slate-300 bg-slate-100">
              <canvas
                ref={loupeCanvasRef}
                data-testid="cp-pixel-loupe"
                width={LOUPE_CANVAS_PX}
                height={LOUPE_CANVAS_PX}
                className="block h-[63px] w-[63px]"
                aria-label={labels.loupeLabel}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-slate-600">{labels.loupeLabel}</p>
              {hoverInfo ? (
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 rounded-md border border-slate-300"
                    style={{ backgroundColor: hoverInfo.hex }}
                  />
                  <span dir="ltr" className="font-mono text-sm font-extrabold text-slate-900">
                    {hoverInfo.hex}
                  </span>
                  <span dir="ltr" className="font-mono text-[11px] text-slate-500">
                    ({hoverInfo.x}, {hoverInfo.y})
                  </span>
                </div>
              ) : (
                <p className="mt-1 text-xs text-slate-500">{labels.hoverHint}</p>
              )}
              <p className="mt-0.5 text-[11px] text-brand-700">{labels.photoClickHint}</p>
            </div>
          </div>

          {photo.dominantColors.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-700">{labels.dominantHeading}</p>
              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3">
                {photo.dominantColors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onPickHex(hex)}
                    className="group overflow-hidden rounded-lg border border-slate-200 bg-white text-center shadow-2xs transition-transform hover:-translate-y-0.5"
                  >
                    <div className="h-8 w-full" style={{ backgroundColor: hex }} />
                    <span
                      dir="ltr"
                      className="block py-1 font-mono text-[11px] font-semibold text-slate-800"
                    >
                      {hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-between gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              {labels.photoChooseBtn}
            </button>
            <button
              type="button"
              onClick={handleRemovePhoto}
              className="min-h-9 rounded-lg border border-rose-200 bg-white px-3 text-xs font-semibold text-rose-700 hover:bg-rose-50"
            >
              {labels.photoRemoveBtn}
            </button>
          </div>
        </div>
      )}

      {photoError && (
        <p role="alert" className="mt-3 text-xs font-medium text-rose-700">
          {photoError}
        </p>
      )}
    </div>
  );
}
