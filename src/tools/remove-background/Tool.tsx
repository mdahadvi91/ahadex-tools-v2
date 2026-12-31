/**
 * Flagship Fullscreen Cutout Studio for AI Image Background Remover.
 *
 * - Runs genuine U^2-Netp ONNX/WASM background removal inside a Web Worker
 *   on uploaded images (with real progress, Cancel, and Retry).
 * - Offers an instant local "Try Sample Photo" studio camera demo with
 *   pre-computed mask so users can explore brushes, backdrops, compare, and
 *   history immediately (and click "Run AI" anytime).
 * - Provides real-time Erase & Restore alpha-mask touch-up brushes, soft/hard
 *   brush tips, Edge Feathering, Undo/Redo history stack, 2-finger pinch-zoom
 *   and pan, pixel-aligned Original vs Cutout split comparison, minimizable
 *   floating History & Backdrop panel, and true 32-bit RGBA PNG (or optional
 *   composited backdrop PNG/JPG) export.
 */

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type PointerEvent,
  type WheelEvent,
} from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import ErrorMessage from '../../components/ui/ErrorMessage';
import ProgressBar from '../../components/ui/ProgressBar';
import Spinner from '../../components/ui/Spinner';
import { showToast } from '../../components/ui/Toast';
import { useLocale } from '../../i18n/context';
import {
  formatLocalizedPolicyViolations,
  interpolateTemplate,
} from '../../i18n/translations/common';
import { triggerBlobDownload } from '../../lib/download-blob';
import { formatBytes } from '../../lib/format-bytes';
import { validateSingleFile } from '../../platform/security/file-policy';
import { createEngine, type BackgroundRemoverEngine } from './engine';
import {
  ALLOWED_MIME_TYPES,
  MAX_INPUT_BYTES,
  validateImageBuffer,
  validateSelectedFileMeta,
} from './engine/validation';
import { REMOVE_BG_STUDIO_COPY } from './studio/copy';
import FloatingHistoryPanel from './studio/FloatingHistoryPanel';
import {
  BACKDROP_PRESETS,
  MAX_BRUSH_SIZE,
  MAX_FEATHER,
  MIN_BRUSH_SIZE,
  MIN_FEATHER,
  applyBrushToAlpha,
  blurAlphaMask,
  canRedo,
  canUndo,
  clampBrushSize,
  clampFeather,
  clampZoom,
  computeTransparentRatio,
  createHistoryStack,
  interpolateBrushPoints,
  pushHistorySnapshot,
  redoHistory,
  resolveBackdropHex,
  sanitizeExportFilename,
  undoHistory,
  type BackdropPresetId,
  type BrushHardness,
  type ExportFormat,
  type HistoryKind,
  type HistorySnapshot,
  type HistoryStack,
  type Point2D,
  type StudioToolMode,
} from './studio/mask';
import { generateSampleStudioPhoto } from './studio/samplePhoto';
import { REMOVE_BACKGROUND_TRANSLATIONS } from './translations';
import { BgRemoverError, type RemovalProgress, type SupportedImageMime } from './types';

const ACCEPT = 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp';

const IMAGE_BG_POLICY = {
  maxBytes: MAX_INPUT_BYTES,
  allowedMimeTypes: ALLOWED_MIME_TYPES,
};

const QUICK_DOCK_PRESETS: readonly BackdropPresetId[] = [
  'transparent',
  'white',
  'black',
  'passport-blue',
  'crimson',
];

interface LoadedMeta {
  readonly fileName: string;
  readonly width: number;
  readonly height: number;
  readonly inputSize: number;
  readonly source: 'ai' | 'sample';
  readonly providerLabel: string | null;
  readonly durationMs: number | null;
}

async function decodeBytesToRgbaAndUrl(
  bytes: ArrayBuffer,
  mime: string,
): Promise<{ rgba: Uint8ClampedArray; width: number; height: number; url: string }> {
  const blob = new Blob([bytes], { type: mime });
  const url = URL.createObjectURL(blob);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not decode image buffer.'));
    el.src = url;
  });
  const width = img.naturalWidth;
  const height = img.naturalHeight;
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  if (!ctx) {
    URL.revokeObjectURL(url);
    throw new Error('Could not initialize 2D canvas context.');
  }
  ctx.drawImage(img, 0, 0, width, height);
  const data = ctx.getImageData(0, 0, width, height);
  return { rgba: new Uint8ClampedArray(data.data), width, height, url };
}

function extractAlphaChannel(rgba: Uint8ClampedArray): Uint8Array {
  const alpha = new Uint8Array(rgba.length / 4);
  for (let i = 0; i < alpha.length; i += 1) {
    alpha[i] = rgba[i * 4 + 3] ?? 255;
  }
  return alpha;
}

function renderRgbaWithAlphaToCanvas(
  canvas: HTMLCanvasElement,
  originalRgba: Uint8ClampedArray,
  alpha: Uint8Array,
  width: number,
  height: number,
): void {
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const imageData = ctx.createImageData(width, height);
  const out = imageData.data;
  const count = width * height;
  for (let i = 0; i < count; i += 1) {
    const px = i * 4;
    out[px] = originalRgba[px] ?? 0;
    out[px + 1] = originalRgba[px + 1] ?? 0;
    out[px + 2] = originalRgba[px + 2] ?? 0;
    out[px + 3] = alpha[i] ?? 0;
  }
  ctx.putImageData(imageData, 0, 0);
}

async function encodeCutoutToBlob(
  originalRgba: Uint8ClampedArray,
  alpha: Uint8Array,
  width: number,
  height: number,
  backdropHex: string | null,
  format: ExportFormat,
): Promise<Blob> {
  const off = document.createElement('canvas');
  off.width = width;
  off.height = height;
  const offCtx = off.getContext('2d');
  if (!offCtx) throw new Error('Could not initialize export canvas.');
  renderRgbaWithAlphaToCanvas(off, originalRgba, alpha, width, height);

  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = width;
  exportCanvas.height = height;
  const ctx = exportCanvas.getContext('2d');
  if (!ctx) throw new Error('Could not initialize export composite canvas.');

  if (backdropHex) {
    ctx.fillStyle = backdropHex;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(off, 0, 0);

  const mime = backdropHex && format === 'jpeg' ? 'image/jpeg' : 'image/png';
  return new Promise<Blob>((resolve, reject) => {
    exportCanvas.toBlob(
      (b) => {
        if (b) resolve(b);
        else reject(new Error('Failed to encode exported image.'));
      },
      mime,
      mime === 'image/jpeg' ? 0.92 : 1,
    );
  });
}

let snapshotSeq = 1;
function nextSnapshotId(): string {
  snapshotSeq += 1;
  return `rb-snap-${snapshotSeq}`;
}

export default function Tool() {
  const { locale } = useLocale();
  const t = REMOVE_BACKGROUND_TRANSLATIONS[locale].tool;
  const s = REMOVE_BG_STUDIO_COPY[locale];

  const fileInputId = useId();
  const brushSizeInputId = useId();
  const featherInputId = useId();
  const compareInputId = useId();
  const customColorDockId = useId();

  const engineRef = useRef<BackgroundRemoverEngine | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageViewportRef = useRef<HTMLDivElement | null>(null);
  const compareStageRef = useRef<HTMLDivElement | null>(null);

  const sourceFileRef = useRef<File | null>(null);
  const sourceBytesRef = useRef<ArrayBuffer | null>(null);
  const sourceMimeRef = useRef<SupportedImageMime>('image/png');
  const rawMask320Ref = useRef<Float32Array | null>(null);
  const originalRgbaRef = useRef<Uint8ClampedArray | null>(null);
  const workingAlphaRef = useRef<Uint8Array | null>(null);
  const hasManualEditsRef = useRef(false);
  const lastBrushPointRef = useRef<Point2D | null>(null);
  const strokeChangedRef = useRef(false);
  const draggingCompareRef = useRef(false);
  const activePointersRef = useRef<Map<number, Point2D>>(new Map());
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);
  const panStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const originalUrlRef = useRef<string | null>(null);
  const cutoutUrlRef = useRef<string | null>(null);

  const [studioTheme, setStudioTheme] = useState<'dark' | 'light'>('dark');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDraggingUpload, setIsDraggingUpload] = useState(false);

  const [meta, setMeta] = useState<LoadedMeta | null>(null);
  const [hasSourceFile, setHasSourceFile] = useState(false);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [cutoutUrl, setCutoutUrl] = useState<string | null>(null);
  const [transparentRatio, setTransparentRatio] = useState(0);
  const [estimatedPngSize, setEstimatedPngSize] = useState<number | null>(null);

  const [processing, setProcessing] = useState(false);
  const [refeathering, setRefeathering] = useState(false);
  const [progress, setProgress] = useState<RemovalProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');

  const [toolMode, setToolMode] = useState<StudioToolMode>('erase');
  const [brushSize, setBrushSize] = useState(36);
  const [brushHardness, setBrushHardness] = useState<BrushHardness>('soft');
  const [featherRadius, setFeatherRadius] = useState(1.0);
  const [backdropPreset, setBackdropPreset] = useState<BackdropPresetId>('transparent');
  const [customBgColor, setCustomBgColor] = useState('#2563eb');
  const [includeBackdropOnExport, setIncludeBackdropOnExport] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('png');
  const [compareMode, setCompareMode] = useState(false);
  const [comparePercent, setComparePercent] = useState(50);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Point2D>({ x: 0, y: 0 });
  const [isPainting, setIsPainting] = useState(false);
  const [cursorInfo, setCursorInfo] = useState<{ x: number; y: number; pxDiameter: number } | null>(
    null,
  );
  const [history, setHistory] = useState<HistoryStack | null>(null);

  const replaceOriginalUrl = useCallback((nextUrl: string | null) => {
    if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
    originalUrlRef.current = nextUrl;
    setOriginalUrl(nextUrl);
  }, []);

  const replaceCutoutUrl = useCallback((nextUrl: string | null) => {
    if (cutoutUrlRef.current) URL.revokeObjectURL(cutoutUrlRef.current);
    cutoutUrlRef.current = nextUrl;
    setCutoutUrl(nextUrl);
  }, []);

  const formatProgressMessage = useCallback(
    (p: RemovalProgress): string => {
      if (locale === 'en') return p.message;
      if (
        p.stage === 'downloading-model' &&
        typeof p.loadedBytes === 'number' &&
        typeof p.totalBytes === 'number' &&
        p.totalBytes > 0
      ) {
        return interpolateTemplate(t.downloadingProgressTemplate, {
          loaded: formatBytes(p.loadedBytes),
          total: formatBytes(p.totalBytes),
        });
      }
      return t.stageSubtitles[p.stage];
    },
    [locale, t.downloadingProgressTemplate, t.stageSubtitles],
  );

  // Sync canvas pixels whenever fullscreen opens or compare mode turns off
  const paintWorkingCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const orig = originalRgbaRef.current;
    const alpha = workingAlphaRef.current;
    if (!canvas || !orig || !alpha || !meta) return;
    renderRgbaWithAlphaToCanvas(canvas, orig, alpha, meta.width, meta.height);
  }, [meta]);

  useEffect(() => {
    if (isFullscreen && !compareMode && meta) {
      paintWorkingCanvas();
    }
  }, [isFullscreen, compareMode, meta, paintWorkingCanvas]);

  const refreshCutoutPreviewUrl = useCallback(
    async (alphaOverride?: Uint8Array, widthOverride?: number, heightOverride?: number) => {
      const orig = originalRgbaRef.current;
      const alpha = alphaOverride ?? workingAlphaRef.current;
      const w = widthOverride ?? meta?.width;
      const h = heightOverride ?? meta?.height;
      if (!orig || !alpha || !w || !h) return;
      try {
        const blob = await encodeCutoutToBlob(orig, alpha, w, h, null, 'png');
        const nextUrl = URL.createObjectURL(blob);
        replaceCutoutUrl(nextUrl);
        setEstimatedPngSize(blob.size);
      } catch {
        // Keep previous preview URL if encoding fails transiently
      }
    },
    [meta?.height, meta?.width, replaceCutoutUrl],
  );

  useEffect(() => {
    engineRef.current = createEngine();
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
      if (cutoutUrlRef.current) URL.revokeObjectURL(cutoutUrlRef.current);
    };
  }, []);

  // Lock body scroll & wire keyboard shortcuts while fullscreen studio is open
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
        return;
      }
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      const key = e.key.toLowerCase();
      if (key === 'z' && !e.shiftKey) {
        e.preventDefault();
        setHistory((prev) => {
          if (!prev || !canUndo(prev)) return prev;
          const next = undoHistory(prev);
          const snap = next.entries[next.activeIndex];
          if (snap) {
            workingAlphaRef.current = new Uint8Array(snap.alpha);
            setFeatherRadius(snap.featherRadius);
            setTransparentRatio(snap.transparentRatio);
            if (canvasRef.current && originalRgbaRef.current && meta) {
              renderRgbaWithAlphaToCanvas(
                canvasRef.current,
                originalRgbaRef.current,
                workingAlphaRef.current,
                meta.width,
                meta.height,
              );
            }
            void refreshCutoutPreviewUrl(workingAlphaRef.current);
          }
          return next;
        });
      } else if ((key === 'z' && e.shiftKey) || key === 'y') {
        e.preventDefault();
        setHistory((prev) => {
          if (!prev || !canRedo(prev)) return prev;
          const next = redoHistory(prev);
          const snap = next.entries[next.activeIndex];
          if (snap) {
            workingAlphaRef.current = new Uint8Array(snap.alpha);
            setFeatherRadius(snap.featherRadius);
            setTransparentRatio(snap.transparentRatio);
            if (canvasRef.current && originalRgbaRef.current && meta) {
              renderRgbaWithAlphaToCanvas(
                canvasRef.current,
                originalRgbaRef.current,
                workingAlphaRef.current,
                meta.width,
                meta.height,
              );
            }
            void refreshCutoutPreviewUrl(workingAlphaRef.current);
          }
          return next;
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen, meta, refreshCutoutPreviewUrl]);

  const applySnapshot = useCallback(
    (snap: HistorySnapshot) => {
      const copy = new Uint8Array(snap.alpha);
      workingAlphaRef.current = copy;
      setFeatherRadius(snap.featherRadius);
      setTransparentRatio(snap.transparentRatio);
      if (canvasRef.current && originalRgbaRef.current && meta) {
        renderRgbaWithAlphaToCanvas(
          canvasRef.current,
          originalRgbaRef.current,
          copy,
          meta.width,
          meta.height,
        );
      }
      void refreshCutoutPreviewUrl(copy);
    },
    [meta, refreshCutoutPreviewUrl],
  );

  const pushMaskHistory = useCallback((kind: HistoryKind, alpha: Uint8Array, feather: number) => {
    const ratio = computeTransparentRatio(alpha);
    setTransparentRatio(ratio);
    const snap: HistorySnapshot = {
      id: nextSnapshotId(),
      kind,
      alpha: new Uint8Array(alpha),
      featherRadius: feather,
      transparentRatio: ratio,
      createdAt: Date.now(),
    };
    setHistory((prev) => (prev ? pushHistorySnapshot(prev, snap) : createHistoryStack(snap)));
  }, []);

  const runAiRemoval = useCallback(
    async (file: File, feather: number) => {
      const engine = engineRef.current;
      if (!engine || engine.isBusy()) return;

      setProcessing(true);
      setError(null);
      setErrorCode(null);
      setIsFullscreen(true);
      setCompareMode(false);
      setProgress({
        stage: 'checking-cache',
        message: t.stageSubtitles['checking-cache'],
        percent: null,
      });
      setStatusAnnouncement(t.validatingStatus);

      try {
        const bytes = await file.arrayBuffer();
        const verifiedMime = validateImageBuffer(bytes, file.name, file.type);
        sourceBytesRef.current = bytes;
        sourceMimeRef.current = verifiedMime;
        sourceFileRef.current = file;
        setHasSourceFile(true);

        const origDecoded = await decodeBytesToRgbaAndUrl(bytes, verifiedMime);
        replaceOriginalUrl(origDecoded.url);
        originalRgbaRef.current = origDecoded.rgba;

        const output = await engine.removeBackground(
          {
            bytes,
            inputMime: verifiedMime,
            fileName: file.name,
            options: { featherRadius: feather },
          },
          (p) => {
            setProgress(p);
            setStatusAnnouncement(formatProgressMessage(p));
          },
        );

        rawMask320Ref.current = output.rawMask320;
        hasManualEditsRef.current = false;

        const outDecoded = await decodeBytesToRgbaAndUrl(output.pngBytes, 'image/png');
        const extractedAlpha = extractAlphaChannel(outDecoded.rgba);
        workingAlphaRef.current = extractedAlpha;

        replaceCutoutUrl(outDecoded.url);
        setEstimatedPngSize(output.outputSize);
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setComparePercent(50);

        const ratio = computeTransparentRatio(extractedAlpha);
        setTransparentRatio(ratio);

        const initialMeta: LoadedMeta = {
          fileName: file.name,
          width: output.width,
          height: output.height,
          inputSize: bytes.byteLength,
          source: 'ai',
          providerLabel: output.executionProvider.toUpperCase(),
          durationMs: output.durationMs,
        };
        setMeta(initialMeta);
        setHistory(
          createHistoryStack({
            id: nextSnapshotId(),
            kind: 'ai-cutout',
            alpha: new Uint8Array(extractedAlpha),
            featherRadius: feather,
            transparentRatio: ratio,
            createdAt: Date.now(),
          }),
        );

        if (canvasRef.current) {
          renderRgbaWithAlphaToCanvas(
            canvasRef.current,
            origDecoded.rgba,
            extractedAlpha,
            output.width,
            output.height,
          );
        }

        setProgress(null);
        setStatusAnnouncement(
          interpolateTemplate(t.readyStatusTemplate, {
            width: output.width,
            height: output.height,
          }),
        );
        showToast(t.removedToast, 'success');
      } catch (err) {
        const code = err instanceof BgRemoverError ? err.code : 'inference-failed';
        const message =
          locale === 'en'
            ? err instanceof Error
              ? err.message
              : t.fallbackErrorMessage
            : err instanceof BgRemoverError
              ? t.errorMessages[err.code]
              : t.fallbackErrorMessage;
        setErrorCode(code);
        setError(message);
        setProgress(null);
        setStatusAnnouncement(message);
        if (!meta) {
          setIsFullscreen(false);
        }
      } finally {
        setProcessing(false);
      }
    },
    [formatProgressMessage, locale, meta, replaceCutoutUrl, replaceOriginalUrl, t],
  );

  const handleIncomingFiles = useCallback(
    (incoming: File[]) => {
      if (processing || refeathering) return;
      const file = incoming[0];
      if (!file) return;

      setError(null);
      setErrorCode(null);

      const policyFile = file.type ? file : new File([file], file.name, { type: 'image/jpeg' });
      const policyCheck = validateSingleFile(policyFile, IMAGE_BG_POLICY);
      if (!policyCheck.ok && file.type) {
        const msg = formatLocalizedPolicyViolations(policyCheck.violations, locale);
        setError(msg);
        setErrorCode('unsupported-file');
        setStatusAnnouncement(msg);
        return;
      }

      try {
        validateSelectedFileMeta({ name: file.name, size: file.size, type: file.type });
      } catch (err) {
        const code = err instanceof BgRemoverError ? err.code : 'unsupported-file';
        const message =
          locale === 'en'
            ? err instanceof Error
              ? err.message
              : t.fallbackUnsupportedMessage
            : err instanceof BgRemoverError
              ? t.errorMessages[err.code]
              : t.fallbackUnsupportedMessage;
        setErrorCode(code);
        setError(message);
        setStatusAnnouncement(message);
        return;
      }

      sourceFileRef.current = file;
      setHasSourceFile(true);
      void runAiRemoval(file, featherRadius);
    },
    [featherRadius, locale, processing, refeathering, runAiRemoval, t],
  );

  const handleTrySample = useCallback(async () => {
    if (processing || refeathering) return;
    setError(null);
    setErrorCode(null);
    try {
      const sample = await generateSampleStudioPhoto();
      sourceFileRef.current = sample.file;
      setHasSourceFile(true);
      sourceBytesRef.current = sample.originalBytes;
      sourceMimeRef.current = 'image/png';
      rawMask320Ref.current = null;
      hasManualEditsRef.current = false;

      originalRgbaRef.current = sample.originalRgba;
      workingAlphaRef.current = new Uint8Array(sample.alphaMask);

      const origUrl = URL.createObjectURL(new Blob([sample.originalBytes], { type: 'image/png' }));
      replaceOriginalUrl(origUrl);

      const cutoutBlob = await encodeCutoutToBlob(
        sample.originalRgba,
        sample.alphaMask,
        sample.width,
        sample.height,
        null,
        'png',
      );
      replaceCutoutUrl(URL.createObjectURL(cutoutBlob));
      setEstimatedPngSize(cutoutBlob.size);

      const ratio = computeTransparentRatio(sample.alphaMask);
      setTransparentRatio(ratio);
      setFeatherRadius(0);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setCompareMode(false);
      setComparePercent(50);
      setToolMode('erase');
      setBackdropPreset('transparent');
      setIncludeBackdropOnExport(false);

      setMeta({
        fileName: sample.file.name,
        width: sample.width,
        height: sample.height,
        inputSize: sample.originalBytes.byteLength,
        source: 'sample',
        providerLabel: null,
        durationMs: null,
      });

      setHistory(
        createHistoryStack({
          id: nextSnapshotId(),
          kind: 'sample-cutout',
          alpha: new Uint8Array(sample.alphaMask),
          featherRadius: 0,
          transparentRatio: ratio,
          createdAt: Date.now(),
        }),
      );

      setIsFullscreen(true);
      showToast(s.sampleLoadedToast, 'success');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.fallbackErrorMessage);
    }
  }, [processing, refeathering, replaceCutoutUrl, replaceOriginalUrl, s.sampleLoadedToast, t]);

  const handleRerunAi = useCallback(() => {
    const file = sourceFileRef.current;
    if (!file || processing) return;
    void runAiRemoval(file, featherRadius);
  }, [featherRadius, processing, runAiRemoval]);

  const handleCancel = useCallback(() => {
    engineRef.current?.cancel();
  }, []);

  const handleResetAll = useCallback(() => {
    if (processing) engineRef.current?.cancel();
    replaceOriginalUrl(null);
    replaceCutoutUrl(null);
    sourceFileRef.current = null;
    setHasSourceFile(false);
    sourceBytesRef.current = null;
    rawMask320Ref.current = null;
    originalRgbaRef.current = null;
    workingAlphaRef.current = null;
    hasManualEditsRef.current = false;
    setMeta(null);
    setHistory(null);
    setTransparentRatio(0);
    setEstimatedPngSize(null);
    setProgress(null);
    setError(null);
    setErrorCode(null);
    setFeatherRadius(1.0);
    setBackdropPreset('transparent');
    setIncludeBackdropOnExport(false);
    setCompareMode(false);
    setComparePercent(50);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsFullscreen(false);
    setStatusAnnouncement(t.resetStatus);
  }, [processing, replaceCutoutUrl, replaceOriginalUrl, t.resetStatus]);

  const handleUndo = useCallback(() => {
    if (!history || !canUndo(history)) return;
    const next = undoHistory(history);
    setHistory(next);
    const snap = next.entries[next.activeIndex];
    if (snap) applySnapshot(snap);
  }, [applySnapshot, history]);

  const handleRedo = useCallback(() => {
    if (!history || !canRedo(history)) return;
    const next = redoHistory(history);
    setHistory(next);
    const snap = next.entries[next.activeIndex];
    if (snap) applySnapshot(snap);
  }, [applySnapshot, history]);

  const handleSelectHistoryIndex = useCallback(
    (index: number) => {
      if (!history || index < 0 || index >= history.entries.length) return;
      const next: HistoryStack = { entries: history.entries, activeIndex: index };
      setHistory(next);
      const snap = next.entries[index];
      if (snap) applySnapshot(snap);
    },
    [applySnapshot, history],
  );

  const handleResetMask = useCallback(() => {
    if (!history || history.entries.length === 0) return;
    const initial = history.entries[0];
    if (!initial) return;
    hasManualEditsRef.current = false;
    const copy = new Uint8Array(initial.alpha);
    workingAlphaRef.current = copy;
    setFeatherRadius(initial.featherRadius);
    if (canvasRef.current && originalRgbaRef.current && meta) {
      renderRgbaWithAlphaToCanvas(
        canvasRef.current,
        originalRgbaRef.current,
        copy,
        meta.width,
        meta.height,
      );
    }
    pushMaskHistory('reset-mask', copy, initial.featherRadius);
    void refreshCutoutPreviewUrl(copy);
  }, [history, meta, pushMaskHistory, refreshCutoutPreviewUrl]);

  const handleFeatherChange = useCallback(
    async (nextRadius: number) => {
      const clamped = clampFeather(nextRadius);
      setFeatherRadius(clamped);
      const orig = originalRgbaRef.current;
      if (!orig || !meta) return;

      const engine = engineRef.current;
      const sourceBytes = sourceBytesRef.current;
      const rawMask = rawMask320Ref.current;

      // If we have an unmodified U^2-Netp float mask, use the worker's crisp edge refeathering.
      if (engine && sourceBytes && rawMask && !hasManualEditsRef.current && !engine.isBusy()) {
        setRefeathering(true);
        try {
          const updated = await engine.refeather(
            sourceBytes,
            sourceMimeRef.current,
            rawMask,
            clamped,
          );
          const decoded = await decodeBytesToRgbaAndUrl(updated.pngBytes, 'image/png');
          const extracted = extractAlphaChannel(decoded.rgba);
          workingAlphaRef.current = extracted;
          replaceCutoutUrl(decoded.url);
          setEstimatedPngSize(updated.outputSize);
          if (canvasRef.current) {
            renderRgbaWithAlphaToCanvas(
              canvasRef.current,
              orig,
              extracted,
              meta.width,
              meta.height,
            );
          }
          pushMaskHistory('feather', extracted, clamped);
        } catch {
          // Graceful fallback to instant mask blur
        } finally {
          setRefeathering(false);
        }
        return;
      }

      // Otherwise apply instant separable blur over the active history baseline alpha
      const baseAlpha =
        (history?.entries[history.activeIndex]?.alpha ?? workingAlphaRef.current) || null;
      if (!baseAlpha) return;
      const softened = blurAlphaMask(baseAlpha, meta.width, meta.height, clamped);
      workingAlphaRef.current = softened;
      if (canvasRef.current) {
        renderRgbaWithAlphaToCanvas(canvasRef.current, orig, softened, meta.width, meta.height);
      }
      pushMaskHistory('feather', softened, clamped);
      void refreshCutoutPreviewUrl(softened);
    },
    [history, meta, pushMaskHistory, refreshCutoutPreviewUrl, replaceCutoutUrl],
  );

  const handleDownload = useCallback(async () => {
    const orig = originalRgbaRef.current;
    const alpha = workingAlphaRef.current;
    if (!orig || !alpha || !meta) return;
    const activeHex = includeBackdropOnExport
      ? resolveBackdropHex(backdropPreset, customBgColor)
      : null;
    try {
      const blob = await encodeCutoutToBlob(
        orig,
        alpha,
        meta.width,
        meta.height,
        activeHex,
        exportFormat,
      );
      const fileName = sanitizeExportFilename(meta.fileName, Boolean(activeHex), exportFormat);
      triggerBlobDownload(blob, fileName);
      showToast(s.exportReadyToast, 'success');
    } catch {
      showToast(t.fallbackErrorMessage, 'error');
    }
  }, [backdropPreset, customBgColor, exportFormat, includeBackdropOnExport, meta, s, t]);

  // Convert client pointer coords into image pixel coordinates
  const clientToImagePoint = useCallback((clientX: number, clientY: number): Point2D | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }, []);

  const stampBrushLine = useCallback(
    (from: Point2D, to: Point2D) => {
      const alpha = workingAlphaRef.current;
      const orig = originalRgbaRef.current;
      const canvas = canvasRef.current;
      if (!alpha || !orig || !canvas || !meta) return;
      if (toolMode === 'pan') return;

      const rect = canvas.getBoundingClientRect();
      // Scale brush size proportionally to rendered zoom so the cursor ring matches 1:1
      const scale = rect.width > 0 ? canvas.width / rect.width : 1;
      const radiusPx = Math.max(2, (brushSize * scale) / 2);
      const spacing = Math.max(2, radiusPx * 0.28);

      const pts = interpolateBrushPoints(from.x, from.y, to.x, to.y, spacing);
      let anyChanged = 0;
      for (const p of pts) {
        anyChanged += applyBrushToAlpha(
          alpha,
          meta.width,
          meta.height,
          p.x,
          p.y,
          radiusPx,
          brushHardness,
          toolMode,
        );
      }

      if (anyChanged > 0) {
        strokeChangedRef.current = true;
        hasManualEditsRef.current = true;
        renderRgbaWithAlphaToCanvas(canvas, orig, alpha, meta.width, meta.height);
      }
    },
    [brushHardness, brushSize, meta, toolMode],
  );

  const onCanvasPointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (compareMode || !meta) return;
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      // Two-finger pinch gesture always zooms smoothly
      if (activePointersRef.current.size === 2) {
        const pts = Array.from(activePointersRef.current.values());
        const dist = Math.hypot(pts[1]!.x - pts[0]!.x, pts[1]!.y - pts[0]!.y);
        pinchStartRef.current = { dist: Math.max(10, dist), zoom };
        lastBrushPointRef.current = null;
        setIsPainting(false);
        return;
      }

      e.currentTarget.setPointerCapture(e.pointerId);

      if (toolMode === 'pan') {
        panStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
        return;
      }

      const pt = clientToImagePoint(e.clientX, e.clientY);
      if (!pt) return;
      strokeChangedRef.current = false;
      lastBrushPointRef.current = pt;
      setIsPainting(true);
      stampBrushLine(pt, pt);
    },
    [clientToImagePoint, compareMode, meta, pan.x, pan.y, stampBrushLine, toolMode, zoom],
  );

  const onCanvasPointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const stageRect = stageViewportRef.current?.getBoundingClientRect();
      if (stageRect && toolMode !== 'pan' && !compareMode) {
        setCursorInfo({
          x: e.clientX - stageRect.left,
          y: e.clientY - stageRect.top,
          pxDiameter: brushSize,
        });
      }

      if (activePointersRef.current.has(e.pointerId)) {
        activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      // Pinch zoom handling
      if (activePointersRef.current.size === 2 && pinchStartRef.current) {
        const pts = Array.from(activePointersRef.current.values());
        const dist = Math.hypot(pts[1]!.x - pts[0]!.x, pts[1]!.y - pts[0]!.y);
        const factor = dist / pinchStartRef.current.dist;
        setZoom(clampZoom(pinchStartRef.current.zoom * factor));
        return;
      }

      if (toolMode === 'pan' && panStartRef.current) {
        setPan({
          x: panStartRef.current.panX + (e.clientX - panStartRef.current.x),
          y: panStartRef.current.panY + (e.clientY - panStartRef.current.y),
        });
        return;
      }

      if (!isPainting || !lastBrushPointRef.current || toolMode === 'pan') return;
      const pt = clientToImagePoint(e.clientX, e.clientY);
      if (!pt) return;
      stampBrushLine(lastBrushPointRef.current, pt);
      lastBrushPointRef.current = pt;
    },
    [brushSize, clientToImagePoint, compareMode, isPainting, stampBrushLine, toolMode],
  );

  const finishPointerInteraction = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      activePointersRef.current.delete(e.pointerId);
      if (activePointersRef.current.size < 2) {
        pinchStartRef.current = null;
      }
      panStartRef.current = null;

      if (isPainting) {
        setIsPainting(false);
        lastBrushPointRef.current = null;
        if (strokeChangedRef.current && workingAlphaRef.current && toolMode !== 'pan') {
          strokeChangedRef.current = false;
          pushMaskHistory(toolMode, workingAlphaRef.current, featherRadius);
          void refreshCutoutPreviewUrl(workingAlphaRef.current);
        }
      }
    },
    [featherRadius, isPainting, pushMaskHistory, refreshCutoutPreviewUrl, toolMode],
  );

  const onStageWheel = useCallback((e: WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.16 : -0.16;
    setZoom((prev) => clampZoom(prev + delta));
  }, []);

  const updateCompareFromPointer = useCallback((clientX: number) => {
    const el = compareStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setComparePercent(Math.round(pct));
  }, []);

  const onComparePointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      draggingCompareRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateCompareFromPointer(e.clientX);
    },
    [updateCompareFromPointer],
  );

  const onComparePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!draggingCompareRef.current) return;
      updateCompareFromPointer(e.clientX);
    },
    [updateCompareFromPointer],
  );

  const onComparePointerUp = useCallback(() => {
    draggingCompareRef.current = false;
  }, []);

  const onDropUpload = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDraggingUpload(false);
      const files = Array.from(e.dataTransfer.files);
      handleIncomingFiles(files);
    },
    [handleIncomingFiles],
  );

  const onFileInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files ?? []);
      e.target.value = '';
      handleIncomingFiles(files);
    },
    [handleIncomingFiles],
  );

  const activeBackdropHex = resolveBackdropHex(backdropPreset, customBgColor);
  const activeStageStyle = activeBackdropHex ? { backgroundColor: activeBackdropHex } : undefined;
  const isTransparentStage = !activeBackdropHex;
  const activeExportHasBackdrop = Boolean(includeBackdropOnExport && activeBackdropHex);

  const canRetry = Boolean(
    hasSourceFile &&
    !processing &&
    error &&
    (errorCode === 'model-download-failed' ||
      errorCode === 'model-init-failed' ||
      errorCode === 'inference-failed' ||
      errorCode === 'processing-cancelled' ||
      errorCode === 'wasm-init-failed'),
  );

  const activeProgressSubtitle = progress ? formatProgressMessage(progress) : '';
  const brushHint =
    toolMode === 'erase'
      ? s.brushHintErase
      : toolMode === 'restore'
        ? s.brushHintRestore
        : s.brushHintPan;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-8">
      <div className="sr-only" aria-live="polite" role="status">
        {statusAnnouncement}
      </div>

      <input
        ref={fileInputRef}
        id={fileInputId}
        type="file"
        accept={ACCEPT}
        aria-label={s.uploadButton}
        onChange={onFileInputChange}
        className="sr-only"
      />

      {/* Inline Upload Card OR Inline Summary Card when studio is minimized */}
      {!isFullscreen && (
        <div
          data-studio-theme={studioTheme}
          className="rb-studio-shell overflow-hidden rounded-2xl border p-5 sm:p-7"
        >
          {!meta ? (
            <div className="space-y-4">
              <div
                data-dragging={isDraggingUpload ? 'true' : 'false'}
                data-testid="rb-upload-dropzone"
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingUpload(true);
                }}
                onDragLeave={() => setIsDraggingUpload(false)}
                onDrop={onDropUpload}
                onClick={() => fileInputRef.current?.click()}
                className="rb-studio-dropzone flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-10 text-center sm:px-8 sm:py-12"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/35 bg-sky-500/15 text-sky-300 shadow-inner">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3v12" />
                    <path d="M7 8l5-5 5 5" />
                    <rect x="3" y="15" width="18" height="6" rx="2" />
                  </svg>
                </div>

                <h2 className="font-display text-xl font-bold sm:text-2xl">{s.uploadHeading}</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed studio-text-muted">
                  {s.uploadSubtitle}
                </p>

                <div
                  className="mt-6 flex flex-wrap items-center justify-center gap-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    data-testid="rb-upload-btn"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={processing}
                    className="studio-primary-btn inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-transform active:scale-[0.98] disabled:opacity-60"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    <span>{s.uploadButton}</span>
                  </button>

                  <button
                    type="button"
                    data-testid="rb-try-sample-btn"
                    onClick={() => void handleTrySample()}
                    disabled={processing}
                    className="studio-card inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold studio-text-muted transition-colors disabled:opacity-60"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                    <span>{s.trySampleButton}</span>
                  </button>
                </div>

                <p className="mt-5 text-xs studio-text-subtle">{s.formatsHint}</p>
                <p className="mt-1 text-[11px] font-medium text-emerald-400">{s.privacyNote}</p>
              </div>

              {error && (
                <div className="space-y-3" data-testid="bg-remover-error">
                  <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
                  <div className="flex flex-wrap gap-2">
                    {canRetry && (
                      <button
                        type="button"
                        onClick={handleRerunAi}
                        className="studio-primary-btn cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold"
                      >
                        {t.retryButton}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleResetAll}
                      className="studio-card cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold studio-text-muted"
                    >
                      {t.chooseAnotherButton}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5" data-testid="rb-summary-card">
              <div className="flex flex-wrap items-center gap-5">
                <div
                  className={`flex h-28 w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--studio-border)] p-2 ${
                    isTransparentStage ? 'rb-checker-stage' : ''
                  }`}
                  style={activeStageStyle}
                >
                  {cutoutUrl && (
                    <img
                      src={cutoutUrl}
                      alt={t.cutoutThumbAlt}
                      className="max-h-full max-w-full object-contain"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <h2 className="font-display text-lg font-bold">{s.summaryHeading}</h2>
                  <p dir="ltr" className="truncate text-xs studio-text-muted">
                    {meta.fileName} · {meta.width}×{meta.height} px
                    {estimatedPngSize ? ` · ${formatBytes(estimatedPngSize)}` : ''} ·{' '}
                    {Math.round(transparentRatio * 100)}% {s.transparentPercentLabel}
                  </p>
                  {meta.source === 'sample' && (
                    <p className="text-[11px] font-medium text-amber-300">{s.sampleBadge}</p>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      data-testid="rb-reopen-studio-btn"
                      onClick={() => setIsFullscreen(true)}
                      className="studio-primary-btn cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold"
                    >
                      {s.summaryOpenStudio}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDownload()}
                      className="studio-card cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold studio-text-muted"
                    >
                      {s.downloadButton} (
                      {activeExportHasBackdrop
                        ? exportFormat.toUpperCase()
                        : s.downloadTransparentShort}
                      )
                    </button>
                    <button
                      type="button"
                      onClick={handleResetAll}
                      className="studio-card cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold studio-text-subtle"
                    >
                      {s.summaryNewPhoto}
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-[var(--studio-border)] pt-4">
                <ToolNextWorkflow links={t.nextWorkflowLinks} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Fullscreen Cutout Studio Overlay */}
      {isFullscreen && (
        <div
          data-studio-theme={studioTheme}
          data-testid="rb-fullscreen-studio"
          className="rb-studio-shell rb-studio-fullscreen"
          role="dialog"
          aria-modal="true"
          aria-label={s.studioTitle}
        >
          {/* Top Bar */}
          <header className="studio-bar flex shrink-0 flex-wrap items-center justify-between gap-2 border-b px-3 py-2 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/35 bg-sky-500/15 text-sky-300">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="6" cy="6" r="3" />
                  <circle cx="6" cy="18" r="3" />
                  <line x1="20" y1="4" x2="8.12" y2="15.88" />
                  <line x1="14.47" y1="14.48" x2="20" y2="20" />
                  <line x1="8.12" y1="8.12" x2="12" y2="12" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-bold leading-tight">{s.studioTitle}</p>
                  {meta?.source === 'sample' && (
                    <span className="hidden rounded border border-amber-400/40 bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300 sm:inline-block">
                      {s.sampleBadge}
                    </span>
                  )}
                </div>
                {meta && (
                  <p dir="ltr" className="truncate font-mono text-[11px] studio-text-subtle">
                    {meta.width}×{meta.height} · {Math.round(transparentRatio * 100)}%{' '}
                    {s.transparentPercentLabel}
                    {meta.providerLabel ? ` · ${meta.providerLabel}` : ''}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                data-testid="rb-undo-btn"
                onClick={handleUndo}
                disabled={!canUndo(history) || processing}
                aria-label={s.undoAria}
                title={s.undoLabel}
                className="studio-card inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold studio-text-muted disabled:cursor-not-allowed disabled:opacity-35"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 7v6h6" />
                  <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
                </svg>
                <span className="hidden md:inline">{s.undoLabel}</span>
              </button>

              <button
                type="button"
                data-testid="rb-redo-btn"
                onClick={handleRedo}
                disabled={!canRedo(history) || processing}
                aria-label={s.redoAria}
                title={s.redoLabel}
                className="studio-card inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold studio-text-muted disabled:cursor-not-allowed disabled:opacity-35"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 7v6h-6" />
                  <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13" />
                </svg>
                <span className="hidden md:inline">{s.redoLabel}</span>
              </button>

              <button
                type="button"
                data-testid="rb-compare-btn"
                onClick={() => setCompareMode((v) => !v)}
                disabled={!meta || processing}
                aria-pressed={compareMode}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors disabled:opacity-40 ${
                  compareMode ? 'studio-active-tab' : 'studio-card studio-text-muted'
                }`}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <line x1="12" y1="4" x2="12" y2="20" />
                </svg>
                <span className="hidden sm:inline">{s.compareToggle}</span>
              </button>

              <button
                type="button"
                data-testid="rb-theme-toggle"
                onClick={() => setStudioTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                className="studio-card hidden cursor-pointer items-center rounded-lg border px-2.5 py-1.5 text-xs font-semibold studio-text-muted sm:inline-flex"
              >
                {studioTheme === 'dark' ? s.themeToLight : s.themeToDark}
              </button>

              <button
                type="button"
                data-testid="rb-download-btn"
                onClick={() => void handleDownload()}
                disabled={!meta || processing}
                className="studio-primary-btn inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold disabled:opacity-45 sm:px-3.5"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span>
                  {s.downloadButton}
                  <span className="hidden lg:inline">
                    {' '}
                    ·{' '}
                    {activeExportHasBackdrop
                      ? exportFormat.toUpperCase()
                      : s.downloadTransparentShort}
                  </span>
                </span>
              </button>

              <button
                type="button"
                data-testid="rb-close-studio"
                onClick={() => setIsFullscreen(false)}
                aria-label={s.closeAria}
                className="studio-card inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border studio-text-muted hover:text-white"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </header>

          {/* Center Canvas Stage */}
          <div
            ref={stageViewportRef}
            onWheel={onStageWheel}
            onPointerLeave={() => setCursorInfo(null)}
            className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-5 ${
              isTransparentStage ? 'rb-checker-stage' : ''
            }`}
            style={activeStageStyle}
          >
            {/* Processing Overlay while real U^2-Netp runs */}
            {processing && progress && (
              <div
                data-testid="bg-remover-processing"
                className="rb-studio-float-panel absolute inset-0 z-40 flex items-center justify-center p-4"
              >
                <div className="studio-card w-full max-w-md rounded-2xl border p-6 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <Spinner size="md" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold">{t.stageHeadings[progress.stage]}</p>
                      <p className="truncate text-xs studio-text-muted">{activeProgressSubtitle}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    {progress.percent !== null ? (
                      <ProgressBar value={progress.percent} label={activeProgressSubtitle} />
                    ) : (
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-1/3 animate-pulse rounded-full bg-sky-400" />
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="studio-card cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-semibold studio-text-muted"
                    >
                      {t.cancelButton}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Minimizable Floating History & Backdrop Panel */}
            {meta && !processing && (
              <FloatingHistoryPanel
                copy={s}
                history={history}
                backdropPreset={backdropPreset}
                customBgColor={customBgColor}
                includeBackdropOnExport={includeBackdropOnExport}
                exportFormat={exportFormat}
                onSelectHistoryIndex={handleSelectHistoryIndex}
                onResetMask={handleResetMask}
                onSelectBackdrop={setBackdropPreset}
                onChangeCustomColor={setCustomBgColor}
                onToggleIncludeBackdrop={setIncludeBackdropOnExport}
                onChangeExportFormat={setExportFormat}
              />
            )}

            {/* Subtle Canvas Mode Hint (bottom-start) */}
            {meta && !processing && !compareMode && (
              <div className="rb-studio-float-badge pointer-events-none absolute bottom-3 start-3 z-20 hidden rounded-lg border px-2.5 py-1 text-[11px] font-medium sm:block">
                {brushHint}
              </div>
            )}

            {/* Interactive Cutout Editing Canvas OR Pixel-Aligned Split Compare */}
            {meta && !compareMode && (
              <div
                onPointerDown={onCanvasPointerDown}
                onPointerMove={onCanvasPointerMove}
                onPointerUp={finishPointerInteraction}
                onPointerCancel={finishPointerInteraction}
                className="flex h-full w-full items-center justify-center"
                style={{
                  touchAction: toolMode === 'pan' ? 'none' : 'none',
                  cursor: toolMode === 'pan' ? 'grab' : 'none',
                }}
              >
                <div
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transformOrigin: 'center center',
                  }}
                >
                  <canvas
                    ref={canvasRef}
                    data-testid="rb-studio-canvas"
                    className={`block h-auto w-auto max-w-full rounded-sm ${
                      isTransparentStage ? 'shadow-2xl ring-1 ring-white/10' : ''
                    }`}
                    style={{ maxHeight: 'calc(100dvh - 230px)' }}
                  />
                </div>
              </div>
            )}

            {meta && compareMode && originalUrl && cutoutUrl && (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                <div
                  dir="ltr"
                  ref={compareStageRef}
                  data-testid="rb-compare-stage"
                  onPointerDown={onComparePointerDown}
                  onPointerMove={onComparePointerMove}
                  onPointerUp={onComparePointerUp}
                  onPointerCancel={onComparePointerUp}
                  className="relative inline-flex h-auto max-h-full w-auto max-w-full shrink-0 select-none overflow-hidden rounded-lg shadow-2xl ring-1 ring-white/20"
                  style={{ cursor: 'ew-resize', touchAction: 'none' }}
                >
                  <img
                    src={cutoutUrl}
                    alt={t.resultImageAlt}
                    className="pointer-events-none block h-auto w-auto max-w-full object-contain"
                    style={{ maxHeight: 'calc(100dvh - 285px)' }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{ clipPath: `inset(0 ${100 - comparePercent}% 0 0)` }}
                  >
                    <img
                      src={originalUrl}
                      alt={t.originalImageAlt}
                      className="block h-full w-full max-w-full object-contain"
                      style={{ maxHeight: 'calc(100dvh - 285px)' }}
                    />
                  </div>
                  <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 rounded bg-slate-950/80 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {s.beforeBadge}
                  </span>
                  <span className="pointer-events-none absolute top-2.5 right-2.5 z-10 rounded bg-sky-600/90 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {s.afterBadge}
                  </span>
                  <div
                    className="remove-bg-slider-handle z-20"
                    style={{ left: `${comparePercent}%` }}
                    aria-hidden="true"
                  >
                    <span className="remove-bg-slider-knob" />
                  </div>
                </div>

                <div className="rb-studio-float-badge flex w-full max-w-sm items-center gap-3 rounded-lg border px-3 py-1.5 text-xs">
                  <label htmlFor={compareInputId} className="shrink-0 font-medium">
                    {s.compareSliderLabel}
                  </label>
                  <input
                    id={compareInputId}
                    dir="ltr"
                    type="range"
                    min={0}
                    max={100}
                    value={comparePercent}
                    onChange={(e) => setComparePercent(Number(e.target.value))}
                    className="rb-studio-range h-1.5 flex-1 cursor-pointer"
                  />
                  <span dir="ltr" className="w-9 text-end font-mono text-[11px]">
                    {comparePercent}%
                  </span>
                </div>
              </div>
            )}

            {/* Live Brush Cursor Preview Ring */}
            {cursorInfo && !compareMode && toolMode !== 'pan' && !processing && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-20 rounded-full border-2"
                style={{
                  left: cursorInfo.x,
                  top: cursorInfo.y,
                  width: cursorInfo.pxDiameter,
                  height: cursorInfo.pxDiameter,
                  transform: 'translate(-50%, -50%)',
                  borderColor: toolMode === 'erase' ? '#fb7185' : '#34d399',
                  boxShadow: '0 0 0 1px rgba(15, 23, 42, 0.75)',
                  backgroundColor:
                    toolMode === 'erase' ? 'rgba(251, 113, 133, 0.14)' : 'rgba(52, 211, 153, 0.14)',
                }}
              />
            )}
          </div>

          {/* Compact 2-Row Ergonomic Bottom Dock */}
          <footer className="studio-bar shrink-0 border-t px-3 py-2 sm:px-4">
            <div className="mx-auto flex max-w-6xl flex-col gap-2">
              {/* Row 1: Mode Switch + Brush Size + Edge Feather */}
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <div className="flex items-center gap-1">
                  {(['erase', 'restore', 'pan'] as const).map((mode) => {
                    const active = toolMode === mode && !compareMode;
                    const label =
                      mode === 'erase'
                        ? s.toolErase
                        : mode === 'restore'
                          ? s.toolRestore
                          : s.toolPan;
                    return (
                      <button
                        key={mode}
                        type="button"
                        data-testid={`rb-tool-${mode}`}
                        onClick={() => {
                          setCompareMode(false);
                          setToolMode(mode);
                        }}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          active ? 'studio-active-tab' : 'studio-card studio-text-muted'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    data-testid="rb-hardness-toggle"
                    onClick={() => setBrushHardness((h) => (h === 'soft' ? 'hard' : 'soft'))}
                    className="studio-card ms-1 cursor-pointer rounded-lg border px-2 py-1.5 text-[11px] font-medium studio-text-subtle"
                    title={s.brushHardnessLabel}
                  >
                    {brushHardness === 'soft' ? s.edgeSoft : s.edgeHard}
                  </button>
                </div>

                <div className="grid w-full grid-cols-1 gap-1.5 sm:flex sm:w-auto sm:flex-1 sm:flex-nowrap sm:items-center sm:justify-end sm:gap-x-4">
                  <label
                    htmlFor={brushSizeInputId}
                    className="flex min-w-0 items-center gap-2 text-xs sm:max-w-[200px] sm:flex-1"
                  >
                    <span className="w-12 shrink-0 font-medium studio-text-muted sm:w-auto">
                      {s.brushSizeLabel}
                    </span>
                    <input
                      id={brushSizeInputId}
                      dir="ltr"
                      type="range"
                      min={MIN_BRUSH_SIZE}
                      max={MAX_BRUSH_SIZE}
                      value={brushSize}
                      onChange={(e) => setBrushSize(clampBrushSize(Number(e.target.value)))}
                      className="rb-studio-range h-1.5 min-w-0 flex-1 cursor-pointer"
                    />
                    <span dir="ltr" className="w-8 shrink-0 text-end font-mono text-[11px]">
                      {brushSize}
                    </span>
                  </label>

                  <label
                    htmlFor={featherInputId}
                    className="flex min-w-0 items-center gap-2 text-xs sm:max-w-[190px] sm:flex-1"
                  >
                    <span className="w-12 shrink-0 font-medium studio-text-muted sm:w-auto">
                      {s.featherLabel}
                    </span>
                    <input
                      id={featherInputId}
                      dir="ltr"
                      type="range"
                      min={MIN_FEATHER}
                      max={MAX_FEATHER}
                      step={0.5}
                      value={featherRadius}
                      disabled={refeathering || processing}
                      onChange={(e) => void handleFeatherChange(Number(e.target.value))}
                      className="rb-studio-range h-1.5 min-w-0 flex-1 cursor-pointer"
                    />
                    <span dir="ltr" className="w-8 shrink-0 text-end font-mono text-[11px]">
                      {featherRadius.toFixed(1)}
                    </span>
                  </label>
                </div>
              </div>

              {/* Row 2: Backdrop Swatches + Zoom Fit + Re-run AI */}
              <div className="rb-no-scrollbar flex items-center justify-between gap-2 overflow-x-auto border-t border-[var(--studio-border)] pt-2 sm:gap-3">
                <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                  {QUICK_DOCK_PRESETS.map((id) => {
                    const preset = BACKDROP_PRESETS.find((p) => p.id === id);
                    if (!preset) return null;
                    const active = backdropPreset === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        data-testid={`rb-dock-bg-${id}`}
                        onClick={() => setBackdropPreset(id)}
                        aria-label={s.backdropPresets[id]}
                        aria-pressed={active}
                        title={s.backdropPresets[id]}
                        className={`flex h-7 cursor-pointer items-center gap-1.5 rounded-lg border px-1.5 transition-colors ${
                          active ? 'studio-active-tab' : 'studio-card studio-text-muted'
                        }`}
                      >
                        <span
                          className={`block h-4 w-4 rounded border border-white/30 ${
                            id === 'transparent' ? 'rb-checker-mini' : ''
                          }`}
                          style={preset.hex ? { backgroundColor: preset.hex } : undefined}
                          aria-hidden="true"
                        />
                        <span className="hidden text-[11px] font-medium md:inline">
                          {s.backdropPresets[id]}
                        </span>
                      </button>
                    );
                  })}

                  <label
                    htmlFor={customColorDockId}
                    className={`flex h-7 cursor-pointer items-center gap-1 rounded-lg border px-1 ${
                      backdropPreset === 'custom'
                        ? 'studio-active-tab'
                        : 'studio-card studio-text-muted'
                    }`}
                    title={s.backdropPresets.custom}
                  >
                    <input
                      id={customColorDockId}
                      type="color"
                      value={customBgColor}
                      aria-label={s.customColorAria}
                      onChange={(e) => {
                        setCustomBgColor(e.target.value);
                        setBackdropPreset('custom');
                      }}
                      className="h-4 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                  </label>
                </div>

                <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setZoom(1);
                      setPan({ x: 0, y: 0 });
                    }}
                    className="studio-card cursor-pointer rounded-lg border px-2 py-1 font-mono text-[11px] font-medium studio-text-muted sm:px-2.5"
                  >
                    {zoom === 1 && pan.x === 0 && pan.y === 0
                      ? s.zoomFit
                      : `${Math.round(zoom * 100)}%`}
                  </button>

                  <button
                    type="button"
                    data-testid="rb-rerun-ai-btn"
                    onClick={handleRerunAi}
                    disabled={!meta || processing}
                    className="studio-card cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-semibold text-sky-300 disabled:opacity-40 sm:px-2.5"
                  >
                    {s.rerunAi}
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={processing}
                    aria-label={s.summaryNewPhoto}
                    title={s.summaryNewPhoto}
                    className="studio-card inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium studio-text-muted sm:px-2.5"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden="true"
                      className="sm:hidden"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    <span className="hidden sm:inline">{s.summaryNewPhoto}</span>
                  </button>
                </div>
              </div>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
