/**
 * AHADEX Batch Image Resizer Pro Studio.
 * Photoshop-style fullscreen multi-photo resizing workspace running 100% locally
 * via the existing ImageResizerEngine Web Worker (with Canvas fallback).
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { showToast } from '../../components/ui/Toast';
import { useLocale } from '../../i18n/context';
import { formatLocalizedPolicyViolations } from '../../i18n/translations/common';
import { triggerBlobDownload, triggerStaggeredDownloads } from '../../lib/download-blob';
import { buildZipBlobFromItems } from '../../lib/zip-store';
import { validateBatch, validateSingleFile } from '../../platform/security/file-policy';
import { createEngine, type ImageResizerEngine } from './engine';
import {
  buildEngineOptionsForItem,
  buildOutputFileName,
  clampDimension,
  clampPercent,
  clampStudioZoom,
  computeResizeBatchStats,
  DEFAULT_RESIZE_SETTINGS,
  formatAspectRatioLabel,
  predictOutputDimensions,
  resolveItemSettings,
  settingsCacheKey,
  STUDIO_PRESETS,
  uniqueZipFileNames,
  type ResizeBatchItem,
  type ResizeSettings,
  type ResizeStudioMode,
} from './studio/batch';
import { RESIZE_STUDIO_COPY } from './studio/copy';
import FloatingQueuePanel, { type FloatingQueueTab } from './studio/FloatingQueuePanel';
import { generateSampleResizeBatch } from './studio/sampleBatch';
import { IMAGE_RESIZER_TRANSLATIONS } from './translations';
import type { OutputFormat, SupportedMime } from './types';
import { formatBytes } from './types';

const ACCEPT = 'image/png,image/jpeg,image/webp,image/gif,image/avif';
const PERCENT_CHIPS = [25, 50, 75, 150, 200] as const;

let seqId = 1;
function nextItemId(): string {
  return `ir-${Date.now().toString(36)}-${seqId++}`;
}

function safeSetPointerCapture(el: Element, pointerId: number): void {
  try {
    el.setPointerCapture(pointerId);
  } catch {
    // Ignore synthetic or cancelled pointer ids
  }
}

function safeReleasePointerCapture(el: Element, pointerId: number): void {
  try {
    if (el.hasPointerCapture(pointerId)) el.releasePointerCapture(pointerId);
  } catch {
    // Ignore synthetic or cancelled pointer ids
  }
}

function probeImageDimensions(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = url;
  });
}

export default function Tool() {
  const { locale } = useLocale();
  const t = IMAGE_RESIZER_TRANSLATIONS[locale].tool;
  const sc = RESIZE_STUDIO_COPY[locale];

  const engineRef = useRef<ImageResizerEngine | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const previewReqRef = useRef(0);
  const itemsRef = useRef<ResizeBatchItem[]>([]);

  const [studioTheme, setStudioTheme] = useState<'dark' | 'light'>('dark');
  const [fullscreen, setFullscreen] = useState(false);
  const [draggingFile, setDraggingFile] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const [items, setItems] = useState<ResizeBatchItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const [globalSettings, setGlobalSettings] = useState<ResizeSettings>(DEFAULT_RESIZE_SETTINGS);
  const [editScope, setEditScope] = useState<'all' | 'selected'>('all');

  const [panelOpen, setPanelOpen] = useState(false);
  const [panelTab, setPanelTab] = useState<FloatingQueueTab>('queue');

  const [compareMode, setCompareMode] = useState(false);
  const [comparePct, setComparePct] = useState(50);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isGesturing, setIsGesturing] = useState(false);
  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{
    startDist: number;
    startZoom: number;
    startMidX: number;
    startMidY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);
  const panDragRef = useRef<{
    startX: number;
    startY: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const [batchProcessing, setBatchProcessing] = useState(false);
  const [batchProgress, setBatchProgress] = useState({ done: 0, total: 0 });
  const [packingZip, setPackingZip] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  // Initialize worker engine and clean up object URLs on unmount
  useEffect(() => {
    engineRef.current = createEngine();
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
      for (const item of itemsRef.current) {
        URL.revokeObjectURL(item.originalUrl);
        if (item.result) URL.revokeObjectURL(item.result.previewUrl);
      }
    };
  }, []);

  // Lock background page scroll while fullscreen studio is open
  useEffect(() => {
    if (!fullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [fullscreen]);

  const activeItem = useMemo(
    () => items.find((item) => item.id === activeId) ?? items[0] ?? null,
    [activeId, items],
  );

  // Derive effective scope so shrinking queue to 1 photo cleanly edits all without effect setState
  const effectiveScope = items.length <= 1 ? 'all' : editScope;

  const stats = useMemo(
    () => computeResizeBatchStats(items, globalSettings),
    [globalSettings, items],
  );

  const currentControlSettings: ResizeSettings = useMemo(() => {
    if (effectiveScope === 'selected' && activeItem) {
      return resolveItemSettings(activeItem, globalSettings);
    }
    return globalSettings;
  }, [activeItem, effectiveScope, globalSettings]);

  const activeEffectiveSettings: ResizeSettings = useMemo(() => {
    if (!activeItem) return globalSettings;
    return resolveItemSettings(activeItem, globalSettings);
  }, [activeItem, globalSettings]);

  const activePredictedDims = useMemo(() => {
    if (!activeItem) return { width: globalSettings.width, height: globalSettings.height };
    return predictOutputDimensions(
      { width: activeItem.originalWidth, height: activeItem.originalHeight },
      activeEffectiveSettings,
    );
  }, [activeEffectiveSettings, activeItem, globalSettings.height, globalSettings.width]);

  const isUpscaling = useMemo(() => {
    if (!activeItem || activeItem.originalWidth <= 0 || activeItem.originalHeight <= 0) {
      return false;
    }
    return (
      activePredictedDims.width > activeItem.originalWidth ||
      activePredictedDims.height > activeItem.originalHeight
    );
  }, [activeItem, activePredictedDims.height, activePredictedDims.width]);

  // Helper to resize one item via the worker engine
  const resizeSingleItem = useCallback(async (item: ResizeBatchItem, settings: ResizeSettings) => {
    const engine = engineRef.current;
    if (!engine) throw new Error('Engine unavailable');
    const bytes = await item.file.arrayBuffer();
    const orig = {
      width: item.originalWidth > 0 ? item.originalWidth : 1080,
      height: item.originalHeight > 0 ? item.originalHeight : 1080,
    };
    const engineOpts = buildEngineOptionsForItem(orig, settings);
    const res = await engine.resize({
      bytes,
      inputMime: item.file.type as SupportedMime,
      fileName: item.file.name,
      options: engineOpts,
    });
    const blob = new Blob([res.bytes], { type: res.outputMime });
    const previewUrl = URL.createObjectURL(blob);
    const outputName = buildOutputFileName(item.file.name, settings.format, res.outputDimensions);
    return {
      blob,
      previewUrl,
      outputSize: res.outputSize,
      outputMime: res.outputMime,
      outputName,
      originalWidth: res.originalDimensions.width,
      originalHeight: res.originalDimensions.height,
      outputWidth: res.outputDimensions.width,
      outputHeight: res.outputDimensions.height,
      durationMs: res.durationMs,
      settingsKey: settingsCacheKey(settings),
    };
  }, []);

  // Live debounced resize preview of ONLY the active selected photo
  const activeItemId = activeItem?.id ?? null;
  const activeOrigW = activeItem?.originalWidth ?? 0;
  const activeOrigH = activeItem?.originalHeight ?? 0;
  const activeResultKey = activeItem?.result?.settingsKey ?? '';
  const activeKey = activeItemId ? settingsCacheKey(activeEffectiveSettings) : '';
  const activeSettingsRef = useRef<ResizeSettings>(activeEffectiveSettings);
  useEffect(() => {
    activeSettingsRef.current = activeEffectiveSettings;
  }, [activeEffectiveSettings]);

  useEffect(() => {
    if (!fullscreen || !activeItemId || batchProcessing) return;
    if (activeOrigW <= 0 || activeOrigH <= 0) return;
    if (activeResultKey === activeKey) return;

    const targetId = activeItemId;
    const reqId = ++previewReqRef.current;

    const timer = window.setTimeout(async () => {
      const settingsSnapshot = activeSettingsRef.current;
      setItems((prev) =>
        prev.map((it) =>
          it.id === targetId ? { ...it, status: 'previewing', errorMessage: null } : it,
        ),
      );
      try {
        const snapshot = itemsRef.current.find((it) => it.id === targetId);
        if (!snapshot) return;
        const result = await resizeSingleItem(snapshot, settingsSnapshot);
        if (previewReqRef.current !== reqId) {
          URL.revokeObjectURL(result.previewUrl);
          return;
        }
        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== targetId) return it;
            if (it.result) URL.revokeObjectURL(it.result.previewUrl);
            return {
              ...it,
              originalWidth: result.originalWidth,
              originalHeight: result.originalHeight,
              status: 'done',
              errorMessage: null,
              result,
            };
          }),
        );
      } catch (err) {
        if (previewReqRef.current !== reqId) return;
        const msg = err instanceof Error ? err.message : 'Preview failed';
        setItems((prev) =>
          prev.map((it) =>
            it.id === targetId ? { ...it, status: 'error', errorMessage: msg } : it,
          ),
        );
      }
    }, 180);

    return () => window.clearTimeout(timer);
  }, [
    activeItemId,
    activeKey,
    activeOrigH,
    activeOrigW,
    activeResultKey,
    batchProcessing,
    fullscreen,
    resizeSingleItem,
  ]);

  // Add incoming files (opens fullscreen immediately)
  const addFiles = useCallback(
    async (incoming: File[]) => {
      setError(null);
      const valid: File[] = [];
      for (const file of incoming) {
        const check = validateSingleFile(file, 'image');
        if (!check.ok) {
          setError(formatLocalizedPolicyViolations(check.violations, locale));
          continue;
        }
        valid.push(file);
      }
      if (valid.length === 0) return;

      const combinedFiles = [...itemsRef.current.map((it) => it.file), ...valid];
      const batchCheck = validateBatch(combinedFiles, 'image');
      if (!batchCheck.ok) {
        setError(formatLocalizedPolicyViolations(batchCheck.violations, locale));
        return;
      }

      const newItems: ResizeBatchItem[] = valid.map((file) => ({
        id: nextItemId(),
        file,
        originalUrl: URL.createObjectURL(file),
        originalSize: file.size,
        originalWidth: 0,
        originalHeight: 0,
        customSettings: null,
        status: 'idle',
        errorMessage: null,
        result: null,
      }));

      setItems((prev) => [...prev, ...newItems]);
      setActiveId((prev) => prev ?? newItems[0].id);
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setFullscreen(true);

      // Probe natural dimensions asynchronously
      for (const item of newItems) {
        void probeImageDimensions(item.originalUrl).then(({ width, height }) => {
          setItems((prev) =>
            prev.map((it) =>
              it.id === item.id ? { ...it, originalWidth: width, originalHeight: height } : it,
            ),
          );
        });
      }
    },
    [locale],
  );

  const handleTrySample = useCallback(async () => {
    if (demoLoading) return;
    setDemoLoading(true);
    setError(null);
    try {
      const sampleFiles = await generateSampleResizeBatch();
      await addFiles(sampleFiles);
      showToast(sc.toastSampleLoaded, 'success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load sample images.');
    } finally {
      setDemoLoading(false);
    }
  }, [addFiles, demoLoading, sc.toastSampleLoaded]);

  const applySettingsPatch = useCallback(
    (patch: Partial<ResizeSettings>) => {
      if (editScope === 'selected' && activeItem) {
        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== activeItem.id) return it;
            const base = resolveItemSettings(it, globalSettings);
            return { ...it, customSettings: { ...base, ...patch } };
          }),
        );
      } else {
        setGlobalSettings((prev) => ({ ...prev, ...patch }));
      }
    },
    [activeItem, editScope, globalSettings],
  );

  const handleToggleItemCustom = useCallback(
    (id: string, useCustom: boolean) => {
      setItems((prev) =>
        prev.map((it) => {
          if (it.id !== id) return it;
          return {
            ...it,
            customSettings: useCustom ? { ...(it.customSettings ?? globalSettings) } : null,
          };
        }),
      );
      setEditScope(useCustom ? 'selected' : 'all');
    },
    [globalSettings],
  );

  const handleRemoveItem = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((it) => it.id === id);
      if (target) {
        URL.revokeObjectURL(target.originalUrl);
        if (target.result) URL.revokeObjectURL(target.result.previewUrl);
      }
      const next = prev.filter((it) => it.id !== id);
      setActiveId((curr) => (curr === id ? (next[0]?.id ?? null) : curr));
      if (next.length === 0) {
        setFullscreen(false);
        setCompareMode(false);
        setPanelOpen(false);
      }
      return next;
    });
  }, []);

  const handleClearAll = useCallback(() => {
    for (const item of itemsRef.current) {
      URL.revokeObjectURL(item.originalUrl);
      if (item.result) URL.revokeObjectURL(item.result.previewUrl);
    }
    setItems([]);
    setActiveId(null);
    setCompareMode(false);
    setPanelOpen(false);
    setFullscreen(false);
    setError(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const handleResizeAll = useCallback(async () => {
    const list = itemsRef.current;
    if (list.length === 0 || batchProcessing) return;

    setBatchProcessing(true);
    setBatchProgress({ done: 0, total: list.length });
    setError(null);

    let completed = 0;
    let succeeded = 0;

    for (const item of list) {
      const opts = resolveItemSettings(item, globalSettings);
      const targetKey = settingsCacheKey(opts);
      if (item.result && item.result.settingsKey === targetKey) {
        completed++;
        succeeded++;
        setBatchProgress({ done: completed, total: list.length });
        continue;
      }

      setItems((prev) =>
        prev.map((it) =>
          it.id === item.id ? { ...it, status: 'resizing', errorMessage: null } : it,
        ),
      );

      try {
        const result = await resizeSingleItem(item, opts);
        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== item.id) return it;
            if (it.result) URL.revokeObjectURL(it.result.previewUrl);
            return {
              ...it,
              originalWidth: result.originalWidth,
              originalHeight: result.originalHeight,
              status: 'done',
              errorMessage: null,
              result,
            };
          }),
        );
        succeeded++;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Resize failed';
        setItems((prev) =>
          prev.map((it) =>
            it.id === item.id ? { ...it, status: 'error', errorMessage: msg } : it,
          ),
        );
        setError(msg);
      }

      completed++;
      setBatchProgress({ done: completed, total: list.length });
    }

    setBatchProcessing(false);
    if (succeeded > 0) {
      showToast(sc.toastResized(succeeded), 'success');
    }
  }, [batchProcessing, globalSettings, resizeSingleItem, sc]);

  const handleDownloadOne = useCallback((item: ResizeBatchItem) => {
    if (!item.result) return;
    triggerBlobDownload(item.result.blob, item.result.outputName);
  }, []);

  const handleDownloadAll = useCallback(() => {
    const ready = itemsRef.current.filter((it) => it.result !== null);
    if (ready.length === 0) return;
    const names = uniqueZipFileNames(ready.map((it) => it.result!.outputName));
    triggerStaggeredDownloads(
      ready.map((it, idx) => ({ blob: it.result!.blob, fileName: names[idx] })),
    );
  }, []);

  const handleDownloadZip = useCallback(async () => {
    const ready = itemsRef.current.filter((it) => it.result !== null);
    if (ready.length === 0 || packingZip) return;
    setPackingZip(true);
    try {
      const names = uniqueZipFileNames(ready.map((it) => it.result!.outputName));
      const zipBlob = await buildZipBlobFromItems(
        ready.map((it, idx) => ({ blob: it.result!.blob, fileName: names[idx] })),
      );
      triggerBlobDownload(zipBlob, 'ahadex-resized-images.zip');
      showToast(sc.toastZipReady(ready.length), 'success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ZIP export failed');
    } finally {
      setPackingZip(false);
    }
  }, [packingZip, sc]);

  // Pinch-zoom & pan pointer handlers
  const handleStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (compareMode) return;
      const target = e.target as HTMLElement;
      if (target.closest('button, input, select, [role="tablist"], [data-no-pan="true"]')) return;

      safeSetPointerCapture(e.currentTarget, e.pointerId);
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointersRef.current.size === 2) {
        const pts = Array.from(activePointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        pinchRef.current = {
          startDist: Math.max(10, dist),
          startZoom: zoomRef.current,
          startMidX: (pts[0].x + pts[1].x) / 2,
          startMidY: (pts[0].y + pts[1].y) / 2,
          startPanX: panRef.current.x,
          startPanY: panRef.current.y,
        };
        panDragRef.current = null;
        setIsGesturing(true);
      } else if (activePointersRef.current.size === 1 && zoomRef.current > 1.01) {
        panDragRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          startPanX: panRef.current.x,
          startPanY: panRef.current.y,
        };
        setIsGesturing(true);
      }
    },
    [compareMode],
  );

  const handleStagePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!activePointersRef.current.has(e.pointerId)) return;
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 2 && pinchRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const nextZoom = clampStudioZoom(
        pinchRef.current.startZoom * (dist / pinchRef.current.startDist),
      );
      setZoom(nextZoom);
      setPan({
        x: pinchRef.current.startPanX + (midX - pinchRef.current.startMidX),
        y: pinchRef.current.startPanY + (midY - pinchRef.current.startMidY),
      });
    } else if (activePointersRef.current.size === 1 && panDragRef.current) {
      setPan({
        x: panDragRef.current.startPanX + (e.clientX - panDragRef.current.startX),
        y: panDragRef.current.startPanY + (e.clientY - panDragRef.current.startY),
      });
    }
  }, []);

  const handleStagePointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    safeReleasePointerCapture(e.currentTarget, e.pointerId);
    if (activePointersRef.current.size < 2) pinchRef.current = null;
    if (activePointersRef.current.size === 0) {
      panDragRef.current = null;
      setIsGesturing(false);
    }
  }, []);

  const handleStageWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      setZoom((prev) => clampStudioZoom(prev * factor));
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDraggingFile(false);
      const dropped = Array.from(e.dataTransfer.files);
      if (dropped.length > 0) void addFiles(dropped);
    },
    [addFiles],
  );

  const openFilePicker = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const allReady = items.length > 0 && stats.doneCount === items.length && stats.staleCount === 0;
  const displayPreviewSrc = activeItem?.result?.previewUrl ?? activeItem?.originalUrl ?? '';
  const activeRatioLabel =
    activeItem && activeItem.originalWidth > 0
      ? formatAspectRatioLabel({
          width: activeItem.originalWidth,
          height: activeItem.originalHeight,
        })
      : '';

  return (
    <div className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-6">
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPT}
        multiple
        aria-label={sc.choosePhotosBtn}
        className="sr-only"
        onChange={(e) => {
          const picked = Array.from(e.target.files ?? []);
          if (picked.length > 0) void addFiles(picked);
          e.target.value = '';
        }}
      />

      {/* Error banner outside fullscreen */}
      {!fullscreen && error && (
        <div className="mb-4">
          <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
        </div>
      )}

      {/* INLINE UPLOAD CARD (when queue empty) */}
      {!fullscreen && items.length === 0 && (
        <div
          className="ir-studio-shell overflow-hidden rounded-2xl border p-4 sm:p-6"
          data-studio-theme={studioTheme}
        >
          <div
            data-testid="upload-dropzone"
            data-dragging={draggingFile}
            onDragOver={(e) => {
              e.preventDefault();
              setDraggingFile(true);
            }}
            onDragLeave={() => setDraggingFile(false)}
            onDrop={handleDrop}
            onClick={openFilePicker}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openFilePicker();
              }
            }}
            className="ir-studio-dropzone flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 py-10 text-center sm:py-14"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent-ink)]">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 9V5a1 1 0 011-1h4M15 4h4a1 1 0 011 1v4M20 15v4a1 1 0 01-1 1h-4M9 20H5a1 1 0 01-1-1v-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <rect
                  x="8"
                  y="8"
                  width="8"
                  height="8"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[var(--studio-text)] sm:text-2xl">
              {sc.uploadHeading}
            </h2>
            <p className="studio-text-subtle mt-1.5 max-w-xl text-xs sm:text-sm">{sc.uploadSub}</p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openFilePicker();
                }}
                className="studio-primary-btn min-h-[44px] rounded-xl px-5 text-sm font-semibold transition-transform active:scale-[0.98]"
              >
                {sc.choosePhotosBtn}
              </button>
              <button
                type="button"
                data-testid="try-sample-batch-btn"
                disabled={demoLoading}
                onClick={(e) => {
                  e.stopPropagation();
                  void handleTrySample();
                }}
                className="studio-card min-h-[44px] rounded-xl border px-4 text-sm font-semibold text-[var(--studio-text)] transition-colors hover:border-[var(--studio-border-strong)] disabled:opacity-60"
              >
                {demoLoading ? sc.sampleLoading : sc.trySampleBtn}
              </button>
            </div>

            <p className="studio-text-subtle mt-5 text-[11px]">{sc.privacyNote}</p>
          </div>
        </div>
      )}

      {/* INLINE SUMMARY CARD (when user closes fullscreen without clearing) */}
      {!fullscreen && items.length > 0 && (
        <div
          className="ir-studio-shell overflow-hidden rounded-2xl border p-4 sm:p-6"
          data-studio-theme={studioTheme}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--studio-border)] pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[var(--studio-text)]">
                {sc.summaryHeading(items.length)}
              </h2>
              <p className="studio-text-subtle mt-0.5 text-xs">
                {sc.summarySub(stats.doneCount, stats.totalCount)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFullscreen(true)}
                className="studio-primary-btn min-h-[38px] rounded-lg px-4 text-xs font-semibold"
              >
                {sc.openStudioBtn}
              </button>
              <button
                type="button"
                onClick={openFilePicker}
                className="studio-card min-h-[38px] rounded-lg border px-3 text-xs font-semibold text-[var(--studio-text)]"
              >
                {sc.addMoreBtn}
              </button>
              {stats.doneCount > 1 && (
                <button
                  type="button"
                  onClick={() => void handleDownloadZip()}
                  disabled={packingZip}
                  className="studio-card min-h-[38px] rounded-lg border border-sky-500/45 bg-sky-500/15 px-3 text-xs font-semibold text-sky-300"
                >
                  {packingZip ? sc.packingZip : sc.downloadZipBtn(stats.doneCount)}
                </button>
              )}
              {stats.doneCount > 0 && (
                <button
                  type="button"
                  onClick={handleDownloadAll}
                  className="studio-card min-h-[38px] rounded-lg border px-3 text-xs font-semibold text-[var(--studio-text)]"
                >
                  {sc.downloadAllBtn(stats.doneCount)}
                </button>
              )}
              <button
                type="button"
                onClick={handleClearAll}
                className="min-h-[38px] rounded-lg border border-[var(--studio-border)] px-3 text-xs font-semibold text-[var(--studio-danger)] hover:bg-rose-500/10"
              >
                {sc.clearAllBtn}
              </button>
            </div>
          </div>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li
                key={item.id}
                className="studio-card flex items-center gap-3 rounded-xl border p-2.5"
              >
                <img
                  src={item.result?.previewUrl ?? item.originalUrl}
                  alt={item.file.name}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 shrink-0 rounded-lg border border-[var(--studio-border)] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[var(--studio-text)]" dir="ltr">
                    {item.file.name}
                  </p>
                  <p className="studio-text-subtle text-[11px] tabular-nums" dir="ltr">
                    {item.originalWidth > 0 ? `${item.originalWidth}×${item.originalHeight}` : '—'}
                    {item.result
                      ? ` → ${item.result.outputWidth}×${item.result.outputHeight} · ${formatBytes(item.result.outputSize)}`
                      : ''}
                  </p>
                </div>
                {item.result && (
                  <button
                    type="button"
                    onClick={() => handleDownloadOne(item)}
                    className="shrink-0 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]"
                  >
                    {sc.downloadBtn}
                  </button>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        </div>
      )}

      {/* FULLSCREEN PHOTOSHOP-STYLE RESIZE STUDIO */}
      {fullscreen && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={sc.studioTitle}
          data-testid="resize-fullscreen-studio"
          data-studio-theme={studioTheme}
          className="ir-studio-shell ir-studio-fullscreen"
          onDragOver={(e) => {
            e.preventDefault();
            setDraggingFile(true);
          }}
          onDragLeave={() => setDraggingFile(false)}
          onDrop={handleDrop}
        >
          {/* TOP BAR */}
          <header className="studio-bar flex shrink-0 items-center justify-between gap-2 border-b px-2.5 py-2 sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent-ink)]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 9V5a1 1 0 011-1h4M15 4h4a1 1 0 011 1v4M20 15v4a1 1 0 01-1 1h-4M9 20H5a1 1 0 01-1-1v-4"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[var(--studio-text)] sm:text-sm">
                  {sc.studioTitle}
                </p>
                <p className="studio-text-subtle truncate text-[10px] tabular-nums" dir="ltr">
                  {activeItem.originalWidth > 0
                    ? `${activeItem.originalWidth}×${activeItem.originalHeight}`
                    : '—'}
                  {' → '}
                  <span className="font-semibold text-[var(--studio-accent-ink)]">
                    {activePredictedDims.width}×{activePredictedDims.height}
                  </span>
                  {activeRatioLabel ? ` · ${activeRatioLabel}` : ''}
                  {activeItem.result ? ` · ${formatBytes(activeItem.result.outputSize)}` : ''}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {/* Compare toggle */}
              <button
                type="button"
                data-testid="studio-compare-toggle"
                onClick={() => setCompareMode((prev) => !prev)}
                className={`flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
                  compareMode
                    ? 'studio-active-tab'
                    : 'studio-card text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]'
                }`}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect
                    x="3"
                    y="4"
                    width="18"
                    height="16"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path d="M12 4v16" stroke="currentColor" strokeWidth="2" />
                </svg>
                <span className="hidden sm:inline">
                  {compareMode ? sc.exitCompareBtn : sc.compareBtn}
                </span>
              </button>

              {/* Dark / Light canvas toggle */}
              <button
                type="button"
                onClick={() => setStudioTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label={studioTheme === 'dark' ? sc.themeToLightAria : sc.themeToDarkAria}
                title={studioTheme === 'dark' ? sc.themeToLightAria : sc.themeToDarkAria}
                className="studio-card flex h-[34px] w-[34px] items-center justify-center rounded-lg border text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]"
              >
                {studioTheme === 'dark' ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                    <path
                      d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4l1.4-1.4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              {/* Primary Batch Action */}
              {allReady && items.length > 1 ? (
                <button
                  type="button"
                  data-testid="studio-download-zip-btn"
                  disabled={packingZip || batchProcessing}
                  onClick={() => void handleDownloadZip()}
                  className="studio-primary-btn min-h-[34px] rounded-lg px-3 text-[11px] font-semibold disabled:opacity-60 sm:px-3.5 sm:text-xs"
                >
                  {packingZip ? sc.packingZip : sc.downloadZipBtn(stats.doneCount)}
                </button>
              ) : allReady && items.length === 1 && activeItem.result ? (
                <button
                  type="button"
                  data-testid="studio-download-single-btn"
                  onClick={() => handleDownloadOne(activeItem)}
                  className="studio-primary-btn min-h-[34px] rounded-lg px-3 text-[11px] font-semibold sm:px-3.5 sm:text-xs"
                >
                  {sc.downloadBtn}
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="studio-resize-all-btn"
                  disabled={batchProcessing}
                  onClick={() => void handleResizeAll()}
                  className="studio-primary-btn min-h-[34px] rounded-lg px-3 text-[11px] font-semibold disabled:opacity-60 sm:px-3.5 sm:text-xs"
                >
                  {batchProcessing
                    ? sc.resizingLabel(batchProgress.done, batchProgress.total)
                    : sc.resizeAllBtn(items.length)}
                </button>
              )}

              {/* Close fullscreen */}
              <button
                type="button"
                data-testid="studio-close-btn"
                aria-label={sc.closeStudioAria}
                title={sc.closeStudioBtn}
                onClick={() => setFullscreen(false)}
                className="studio-card flex h-[34px] w-[34px] items-center justify-center rounded-lg border text-base font-bold text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]"
              >
                ×
              </button>
            </div>
          </header>

          {/* CENTER CANVAS STAGE */}
          <div
            ref={stageRef}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            onWheel={handleStageWheel}
            className="ir-canvas-stage relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 select-none sm:p-6"
            style={{ touchAction: compareMode ? 'auto' : 'none' }}
          >
            {/* Floating minimizable Queue / This Photo badge & panel */}
            <FloatingQueuePanel
              open={panelOpen}
              onToggleOpen={setPanelOpen}
              activeTab={panelTab}
              onTabChange={setPanelTab}
              items={items}
              activeId={activeItem.id}
              stats={stats}
              globalSettings={globalSettings}
              onSelectItem={(id) => {
                setActiveId(id);
                resetZoom();
              }}
              onRemoveItem={handleRemoveItem}
              onDownloadItem={handleDownloadOne}
              onDownloadZip={() => void handleDownloadZip()}
              onClearAll={handleClearAll}
              onToggleItemCustom={handleToggleItemCustom}
              packingZip={packingZip}
              busy={batchProcessing}
              copy={sc}
            />

            {/* Status / error / upscale subtle chip top-start */}
            <div className="pointer-events-none absolute start-3 top-3 z-20 flex flex-col items-start gap-1.5">
              {activeItem.status === 'previewing' && (
                <div className="rounded-full border border-sky-400/40 bg-slate-900/85 px-2.5 py-1 text-[10px] font-semibold text-sky-300 backdrop-blur-xs">
                  {sc.previewingText}
                </div>
              )}
              {isUpscaling && (
                <div className="max-w-[210px] rounded-lg border border-amber-400/40 bg-slate-900/85 px-2.5 py-1 text-[10px] font-medium text-amber-300 backdrop-blur-xs sm:max-w-none">
                  {sc.upscaleWarn}
                </div>
              )}
              {error && (
                <div className="pointer-events-auto max-w-[240px] rounded-lg border border-rose-400/50 bg-rose-950/90 px-2.5 py-1.5 text-[10px] font-semibold text-rose-200">
                  {error}
                </div>
              )}
            </div>

            {/* Active Image Preview OR Split Compare */}
            {compareMode ? (
              <div
                data-testid="compare-stage"
                dir="ltr"
                className="relative inline-flex h-auto max-h-full w-auto max-w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--studio-border)] shadow-2xl"
              >
                <img
                  src={displayPreviewSrc}
                  alt={sc.afterLabel}
                  draggable={false}
                  style={{ maxHeight: 'calc(100dvh - 285px)' }}
                  className="block h-auto w-auto max-w-full object-contain"
                />
                <img
                  src={activeItem.originalUrl}
                  alt={sc.beforeLabel}
                  draggable={false}
                  style={{ clipPath: `inset(0 ${100 - comparePct}% 0 0)` }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                />
                {/* Split divider line & handle */}
                <div
                  aria-hidden="true"
                  style={{ left: `${comparePct}%` }}
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]"
                >
                  <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-lg">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M8 8l-4 4 4 4M16 8l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                {/* Accessible range input spanning the stage */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={comparePct}
                  data-testid="compare-slider-input"
                  aria-label={sc.compareSliderAria}
                  onChange={(e) => setComparePct(Number(e.target.value))}
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />
                {/* Corner dimension labels */}
                <span className="pointer-events-none absolute start-2.5 bottom-2.5 z-10 rounded-md bg-slate-950/80 px-2 py-1 text-[10px] font-semibold text-white tabular-nums backdrop-blur-xs">
                  {sc.beforeLabel}: {activeItem.originalWidth}×{activeItem.originalHeight} ·{' '}
                  {formatBytes(activeItem.originalSize)}
                </span>
                <span className="pointer-events-none absolute end-2.5 bottom-2.5 z-10 rounded-md bg-sky-600/90 px-2 py-1 text-[10px] font-semibold text-white tabular-nums backdrop-blur-xs">
                  {sc.afterLabel}: {activePredictedDims.width}×{activePredictedDims.height}
                  {activeItem.result ? ` · ${formatBytes(activeItem.result.outputSize)}` : ''}
                </span>
              </div>
            ) : (
              <div
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transition: isGesturing ? 'none' : 'transform 140ms ease-out',
                }}
                className="relative flex max-h-full max-w-full items-center justify-center will-change-transform"
              >
                <img
                  src={displayPreviewSrc}
                  alt={activeItem.file.name}
                  draggable={false}
                  style={{ maxHeight: 'calc(100dvh - 285px)' }}
                  className="block h-auto w-auto max-w-full rounded-lg border border-[var(--studio-border)] object-contain shadow-2xl"
                />
              </div>
            )}

            {/* Compact Zoom controls bottom-end of canvas */}
            {!compareMode && (
              <div
                data-no-pan="true"
                className="ir-studio-float-badge absolute end-3 bottom-3 z-20 flex items-center gap-0.5 rounded-full border p-0.5 text-[11px] font-semibold shadow-md"
              >
                <button
                  type="button"
                  aria-label={sc.zoomOutAria}
                  onClick={() => setZoom((prev) => clampStudioZoom(prev / 1.25))}
                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10"
                >
                  −
                </button>
                <button
                  type="button"
                  title={sc.zoomResetTitle}
                  onClick={resetZoom}
                  className="min-w-[44px] px-1 text-center tabular-nums"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  aria-label={sc.zoomInAria}
                  onClick={() => setZoom((prev) => clampStudioZoom(prev * 1.25))}
                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10"
                >
                  +
                </button>
              </div>
            )}
          </div>

          {/* BOTTOM FILMSTRIP */}
          <div className="studio-bar shrink-0 border-t px-2.5 py-2 sm:px-4">
            <div className="ir-no-scrollbar flex items-center gap-2 overflow-x-auto">
              <button
                type="button"
                data-testid="filmstrip-add-btn"
                onClick={openFilePicker}
                className="studio-card flex h-12 shrink-0 items-center gap-1 rounded-lg border border-dashed px-3 text-[11px] font-semibold text-[var(--studio-accent-ink)] hover:border-[var(--studio-border-strong)]"
              >
                {sc.addMoreBtn}
              </button>
              {items.map((item) => {
                const isActive = item.id === activeItem.id;
                const eff = resolveItemSettings(item, globalSettings);
                const effKey = settingsCacheKey(eff);
                const pred =
                  item.result && item.result.settingsKey === effKey
                    ? { width: item.result.outputWidth, height: item.result.outputHeight }
                    : predictOutputDimensions(
                        { width: item.originalWidth, height: item.originalHeight },
                        eff,
                      );
                return (
                  <div key={item.id} className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(item.id);
                        resetZoom();
                      }}
                      className={`flex h-12 items-center gap-2 rounded-lg border p-1 pe-2.5 text-start transition-colors ${
                        isActive ? 'studio-active-tab' : 'studio-card'
                      }`}
                    >
                      <img
                        src={item.originalUrl}
                        alt={item.file.name}
                        className="h-9 w-9 shrink-0 rounded object-cover"
                      />
                      <div className="min-w-0 leading-tight">
                        <p
                          className="max-w-[92px] truncate text-[10px] font-semibold text-[var(--studio-text)]"
                          dir="ltr"
                        >
                          {item.file.name}
                        </p>
                        <p className="studio-text-subtle text-[9px] tabular-nums" dir="ltr">
                          {pred.width}×{pred.height}
                          {item.customSettings ? ' ★' : ''}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      aria-label={sc.removePhotoAria}
                      onClick={() => handleRemoveItem(item.id)}
                      className="absolute -end-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--studio-border)] bg-slate-900 text-[10px] font-bold text-rose-300 hover:bg-rose-600 hover:text-white"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ERGONOMIC 2-ROW BOTTOM DOCK */}
          <div className="studio-bar shrink-0 border-t px-2.5 py-2 sm:px-4 sm:py-2.5">
            <div className="mx-auto flex max-w-5xl flex-col gap-2">
              {/* Row 1: Mode | Format | Scope (when >1 photo) */}
              <div className="ir-no-scrollbar flex items-center justify-between gap-2 overflow-x-auto">
                {/* Mode switcher */}
                <div className="flex shrink-0 items-center gap-1 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-0.5">
                  {(
                    [
                      ['pixels', sc.modePixels],
                      ['percent', sc.modePercent],
                      ['presets', sc.modePresets],
                    ] as const
                  ).map(([modeKey, label]) => (
                    <button
                      key={modeKey}
                      type="button"
                      data-testid={`mode-btn-${modeKey}`}
                      onClick={() => applySettingsPatch({ mode: modeKey as ResizeStudioMode })}
                      className={`min-h-[30px] rounded-md px-2.5 text-[11px] font-semibold transition-colors ${
                        currentControlSettings.mode === modeKey
                          ? 'studio-active-tab border'
                          : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Format switcher */}
                <div
                  role="group"
                  aria-label={sc.formatAria}
                  className="flex shrink-0 items-center gap-1 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-0.5"
                >
                  {(['webp', 'jpeg', 'png'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      data-testid={`format-btn-${fmt}`}
                      onClick={() => applySettingsPatch({ format: fmt as OutputFormat })}
                      className={`min-h-[30px] rounded-md px-2.5 font-mono text-[10px] font-semibold uppercase transition-colors ${
                        currentControlSettings.format === fmt
                          ? 'studio-active-tab border'
                          : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
                      }`}
                    >
                      {fmt === 'jpeg' ? 'JPG' : fmt}
                    </button>
                  ))}
                </div>

                {/* Scope switcher when multiple photos */}
                {items.length > 1 && (
                  <div
                    role="group"
                    aria-label={sc.scopeAria}
                    className="flex shrink-0 items-center gap-1 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-0.5"
                  >
                    <button
                      type="button"
                      data-testid="scope-btn-all"
                      onClick={() => setEditScope('all')}
                      className={`min-h-[30px] rounded-md px-2.5 text-[11px] font-semibold transition-colors ${
                        editScope === 'all'
                          ? 'studio-active-tab border'
                          : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
                      }`}
                    >
                      {sc.scopeAll}
                    </button>
                    <button
                      type="button"
                      data-testid="scope-btn-selected"
                      onClick={() => {
                        setEditScope('selected');
                        if (!activeItem.customSettings) {
                          handleToggleItemCustom(activeItem.id, true);
                        }
                      }}
                      className={`min-h-[30px] rounded-md px-2.5 text-[11px] font-semibold transition-colors ${
                        editScope === 'selected'
                          ? 'studio-active-tab border'
                          : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
                      }`}
                    >
                      {sc.scopeThis}
                    </button>
                  </div>
                )}
              </div>

              {/* Row 2: Mode-specific controls + Quality slider */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                {currentControlSettings.mode === 'pixels' && (
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="studio-card flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2 text-[11px] font-semibold">
                      <span className="studio-text-subtle">{sc.widthShort}</span>
                      <input
                        type="number"
                        dir="ltr"
                        min={1}
                        max={8000}
                        data-testid="studio-width-input"
                        aria-label={sc.widthAria}
                        value={
                          currentControlSettings.aspectLocked &&
                          currentControlSettings.anchorAxis === 'height'
                            ? activePredictedDims.width
                            : currentControlSettings.width
                        }
                        onChange={(e) => {
                          const raw = parseInt(e.target.value, 10);
                          if (!Number.isFinite(raw)) return;
                          applySettingsPatch({
                            width: clampDimension(raw),
                            anchorAxis: 'width',
                          });
                        }}
                        className="w-[62px] bg-transparent text-end font-mono text-xs text-[var(--studio-text)] focus:outline-none tabular-nums"
                      />
                    </label>

                    <button
                      type="button"
                      data-testid="studio-aspect-lock-btn"
                      aria-label={sc.aspectLockAria}
                      aria-pressed={currentControlSettings.aspectLocked}
                      onClick={() =>
                        applySettingsPatch({
                          aspectLocked: !currentControlSettings.aspectLocked,
                          width: activePredictedDims.width,
                          height: activePredictedDims.height,
                        })
                      }
                      className={`flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
                        currentControlSettings.aspectLocked
                          ? 'studio-active-tab'
                          : 'studio-card studio-text-subtle'
                      }`}
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        {currentControlSettings.aspectLocked ? (
                          <>
                            <rect
                              x="5"
                              y="11"
                              width="14"
                              height="10"
                              rx="2"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <path
                              d="M8 11V7a4 4 0 118 0v4"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </>
                        ) : (
                          <>
                            <rect
                              x="5"
                              y="11"
                              width="14"
                              height="10"
                              rx="2"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <path
                              d="M8 11V7a4 4 0 017.5-1.8"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </>
                        )}
                      </svg>
                      <span className="hidden sm:inline">
                        {currentControlSettings.aspectLocked
                          ? sc.aspectLockLabel
                          : sc.aspectUnlockLabel}
                      </span>
                    </button>

                    <label className="studio-card flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2 text-[11px] font-semibold">
                      <span className="studio-text-subtle">{sc.heightShort}</span>
                      <input
                        type="number"
                        dir="ltr"
                        min={1}
                        max={8000}
                        data-testid="studio-height-input"
                        aria-label={sc.heightAria}
                        value={
                          currentControlSettings.aspectLocked &&
                          currentControlSettings.anchorAxis === 'width'
                            ? activePredictedDims.height
                            : currentControlSettings.height
                        }
                        onChange={(e) => {
                          const raw = parseInt(e.target.value, 10);
                          if (!Number.isFinite(raw)) return;
                          applySettingsPatch({
                            height: clampDimension(raw),
                            anchorAxis: 'height',
                          });
                        }}
                        className="w-[62px] bg-transparent text-end font-mono text-xs text-[var(--studio-text)] focus:outline-none tabular-nums"
                      />
                    </label>
                  </div>
                )}

                {currentControlSettings.mode === 'percent' && (
                  <div className="ir-no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto">
                    <div className="flex shrink-0 items-center gap-1">
                      {PERCENT_CHIPS.map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => applySettingsPatch({ percent: pct })}
                          className={`min-h-[30px] rounded-md border px-2 font-mono text-[11px] font-semibold tabular-nums transition-colors ${
                            currentControlSettings.percent === pct
                              ? 'studio-active-tab'
                              : 'studio-card studio-text-muted'
                          }`}
                        >
                          {pct}%
                        </button>
                      ))}
                    </div>
                    <div className="flex min-w-[120px] flex-1 items-center gap-2 sm:max-w-[200px]">
                      <input
                        type="range"
                        min={5}
                        max={200}
                        step={5}
                        aria-label={sc.scaleAria}
                        value={currentControlSettings.percent}
                        onChange={(e) =>
                          applySettingsPatch({ percent: clampPercent(Number(e.target.value)) })
                        }
                        className="ir-studio-range h-1.5 flex-1 cursor-pointer"
                      />
                      <span className="w-10 text-end font-mono text-[11px] font-semibold tabular-nums">
                        {currentControlSettings.percent}%
                      </span>
                    </div>
                  </div>
                )}

                {currentControlSettings.mode === 'presets' && (
                  <div className="ir-no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto">
                    {STUDIO_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        data-testid={`preset-btn-${preset.id}`}
                        onClick={() =>
                          applySettingsPatch({
                            presetId: preset.id,
                            width: preset.width,
                            height: preset.height,
                          })
                        }
                        className={`min-h-[30px] shrink-0 rounded-md border px-2.5 text-[11px] font-semibold transition-colors ${
                          currentControlSettings.presetId === preset.id
                            ? 'studio-active-tab'
                            : 'studio-card studio-text-muted'
                        }`}
                      >
                        {sc.presetLabels[preset.id] ?? preset.shortLabel}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        applySettingsPatch({
                          presetFit: currentControlSettings.presetFit === 'fit' ? 'exact' : 'fit',
                        })
                      }
                      className="studio-card min-h-[30px] shrink-0 rounded-md border border-dashed px-2.5 text-[10px] font-semibold text-[var(--studio-accent-ink)]"
                    >
                      {currentControlSettings.presetFit === 'fit'
                        ? sc.presetFitLabel
                        : sc.presetExactLabel}
                    </button>
                  </div>
                )}

                {/* Quality slider (compact) */}
                <div className="flex shrink-0 items-center gap-2">
                  {currentControlSettings.format === 'png' ? (
                    <span className="studio-text-subtle rounded-md border border-[var(--studio-border)] px-2.5 py-1 text-[10px] font-semibold">
                      {sc.losslessNote}
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="studio-text-subtle text-[10px] font-semibold">
                        {sc.qualityLabel}
                      </span>
                      <input
                        type="range"
                        min={15}
                        max={100}
                        step={5}
                        data-testid="studio-quality-slider"
                        aria-label={sc.qualityAria}
                        value={Math.round(currentControlSettings.quality * 100)}
                        onChange={(e) =>
                          applySettingsPatch({ quality: Number(e.target.value) / 100 })
                        }
                        className="ir-studio-range h-1.5 w-20 cursor-pointer sm:w-28"
                      />
                      <span className="w-9 text-end font-mono text-[11px] font-semibold tabular-nums">
                        {Math.round(currentControlSettings.quality * 100)}%
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
