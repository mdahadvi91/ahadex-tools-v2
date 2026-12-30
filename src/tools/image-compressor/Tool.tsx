/**
 * AHADEX Batch Image Compressor Pro Studio.
 * Photoshop-style fullscreen multi-photo workspace running 100% locally via the
 * existing ImageCompressorEngine Web Worker (with OffscreenCanvas/Canvas fallback).
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { showToast } from '../../components/ui/Toast';
import { useLocale } from '../../i18n/context';
import {
  formatLocalizedPolicyViolations,
  interpolateTemplate,
} from '../../i18n/translations/common';
import { triggerBlobDownload, triggerStaggeredDownloads } from '../../lib/download-blob';
import { buildZipBlobFromItems } from '../../lib/zip-store';
import { validateBatch, validateSingleFile } from '../../platform/security/file-policy';
import { createEngine, type ImageCompressorEngine } from './engine';
import {
  applyPresetForBatch,
  buildOutputFileName,
  clampStudioZoom,
  computeBatchStats,
  computeSizeDeltaLabel,
  dimensionToResizePreset,
  optionsCacheKey,
  resizePresetToDimension,
  resolveItemOptions,
  uniqueZipFileNames,
  type BatchItem,
  type ResizePreset,
} from './studio/batch';
import { COMPRESS_STUDIO_COPY } from './studio/copy';
import FloatingBatchPanel, { type FloatingBatchTab } from './studio/FloatingBatchPanel';
import { generateSampleCompressionBatch } from './studio/sampleBatch';
import { IMAGE_COMPRESSOR_TRANSLATIONS } from './translations';
import type { CompressionOptions, CompressionPreset, SupportedMime } from './types';
import { formatBytes } from './types';

const ACCEPT = 'image/png,image/jpeg,image/webp,image/gif,image/avif';
const DEFAULT_GLOBAL_OPTIONS: CompressionOptions = {
  format: 'webp',
  quality: 0.75,
  resizeToMaxDimension: 2560,
};

let seqId = 1;
function nextItemId(): string {
  return `ic-${Date.now().toString(36)}-${seqId++}`;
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
  const t = IMAGE_COMPRESSOR_TRANSLATIONS[locale].tool;
  const sc = COMPRESS_STUDIO_COPY[locale];

  const engineRef = useRef<ImageCompressorEngine | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const previewReqRef = useRef(0);
  const itemsRef = useRef<BatchItem[]>([]);

  const [studioTheme, setStudioTheme] = useState<'dark' | 'light'>('dark');
  const [fullscreen, setFullscreen] = useState(false);
  const [draggingFile, setDraggingFile] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const [items, setItems] = useState<BatchItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const [globalOptions, setGlobalOptions] = useState<CompressionOptions>(DEFAULT_GLOBAL_OPTIONS);
  const [activePreset, setActivePreset] = useState<CompressionPreset | null>('balanced');
  const [customResizeInput, setCustomResizeInput] = useState('1600');
  const [editScope, setEditScope] = useState<'all' | 'selected'>('all');

  const [panelOpen, setPanelOpen] = useState(false);
  const [panelTab, setPanelTab] = useState<FloatingBatchTab>('queue');

  const [compareMode, setCompareMode] = useState(false);
  const [comparePct, setComparePct] = useState(50);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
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

  // Sync scope cleanly when queue shrinks to 1 photo
  useEffect(() => {
    if (items.length <= 1 && editScope === 'selected') {
      setEditScope('all');
    }
  }, [editScope, items.length]);

  const stats = useMemo(() => computeBatchStats(items, globalOptions), [globalOptions, items]);

  const currentControlOptions: CompressionOptions = useMemo(() => {
    if (editScope === 'selected' && activeItem) {
      return resolveItemOptions(activeItem, globalOptions);
    }
    return globalOptions;
  }, [activeItem, editScope, globalOptions]);

  const activeEffectiveOptions: CompressionOptions = useMemo(() => {
    if (!activeItem) return globalOptions;
    return resolveItemOptions(activeItem, globalOptions);
  }, [activeItem, globalOptions]);

  const currentResizePreset: ResizePreset = dimensionToResizePreset(
    currentControlOptions.resizeToMaxDimension,
  );

  // Helper to compress one item with exact options
  const compressSingleItem = useCallback(async (item: BatchItem, opts: CompressionOptions) => {
    const engine = engineRef.current;
    if (!engine) throw new Error('Engine unavailable');
    const bytes = await item.file.arrayBuffer();
    const res = await engine.compress({
      bytes,
      inputMime: item.file.type as SupportedMime,
      fileName: item.file.name,
      options: opts,
    });
    const blob = new Blob([res.bytes], { type: res.outputMime });
    const previewUrl = URL.createObjectURL(blob);
    const outputName = buildOutputFileName(item.file.name, opts.format);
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
      optionsKey: optionsCacheKey(opts),
    };
  }, []);

  // Live debounced compression preview of ONLY the active selected photo
  const activeKey = activeItem ? optionsCacheKey(activeEffectiveOptions) : '';
  useEffect(() => {
    if (!fullscreen || !activeItem || batchProcessing) return;
    if (activeItem.result && activeItem.result.optionsKey === activeKey) return;

    const targetId = activeItem.id;
    const opts = activeEffectiveOptions;
    const reqId = ++previewReqRef.current;

    const timer = window.setTimeout(async () => {
      setItems((prev) =>
        prev.map((it) =>
          it.id === targetId ? { ...it, status: 'previewing', errorMessage: null } : it,
        ),
      );
      try {
        const snapshot = itemsRef.current.find((it) => it.id === targetId);
        if (!snapshot) return;
        const result = await compressSingleItem(snapshot, opts);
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
              originalWidth: it.originalWidth || result.originalWidth,
              originalHeight: it.originalHeight || result.originalHeight,
              status: 'done',
              errorMessage: null,
              result,
            };
          }),
        );
      } catch (err) {
        if (previewReqRef.current !== reqId) return;
        setItems((prev) =>
          prev.map((it) =>
            it.id === targetId
              ? {
                  ...it,
                  status: 'error',
                  errorMessage: err instanceof Error ? err.message : t.errorTitle,
                }
              : it,
          ),
        );
      }
    }, 180);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeItem?.id, activeKey, batchProcessing, compressSingleItem, fullscreen]);

  const ingestFiles = useCallback(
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

      const added: BatchItem[] = valid.map((file) => ({
        id: nextItemId(),
        file,
        originalUrl: URL.createObjectURL(file),
        originalSize: file.size,
        originalWidth: 0,
        originalHeight: 0,
        customOptions: null,
        status: 'idle',
        errorMessage: null,
        result: null,
      }));

      const wasEmpty = itemsRef.current.length === 0;
      setItems((prev) => [...prev, ...added]);
      if (wasEmpty || !activeId) {
        setActiveId(added[0]!.id);
      } else {
        setActiveId(added[0]!.id);
      }
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setFullscreen(true);

      // Populate dimensions asynchronously for crisp UI metadata
      for (const entry of added) {
        void probeImageDimensions(entry.originalUrl).then((dims) => {
          setItems((prev) =>
            prev.map((it) =>
              it.id === entry.id && dims.width > 0
                ? { ...it, originalWidth: dims.width, originalHeight: dims.height }
                : it,
            ),
          );
        });
      }
    },
    [activeId, locale],
  );

  const handleLoadSampleBatch = useCallback(async () => {
    if (demoLoading) return;
    setDemoLoading(true);
    setError(null);
    try {
      const samples = await generateSampleCompressionBatch();
      await ingestFiles(samples);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errorTitle);
    } finally {
      setDemoLoading(false);
    }
  }, [demoLoading, ingestFiles, t.errorTitle]);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = e.target.files ? Array.from(e.target.files) : [];
      e.target.value = '';
      if (selected.length > 0) void ingestFiles(selected);
    },
    [ingestFiles],
  );

  const handleRemoveItem = useCallback((id: string) => {
    setItems((prev) => {
      const target = prev.find((it) => it.id === id);
      if (target) {
        URL.revokeObjectURL(target.originalUrl);
        if (target.result) URL.revokeObjectURL(target.result.previewUrl);
      }
      const next = prev.filter((it) => it.id !== id);
      if (next.length === 0) {
        setFullscreen(false);
        setActiveId(null);
        setCompareMode(false);
      } else {
        setActiveId((curr) => (curr === id ? next[0]!.id : curr));
      }
      return next;
    });
  }, []);

  const handleClearAll = useCallback(() => {
    for (const it of itemsRef.current) {
      URL.revokeObjectURL(it.originalUrl);
      if (it.result) URL.revokeObjectURL(it.result.previewUrl);
    }
    setItems([]);
    setActiveId(null);
    setFullscreen(false);
    setCompareMode(false);
    setError(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setBatchProgress({ done: 0, total: 0 });
  }, []);

  // Update either global batch options or active photo's custom override
  const updateOptions = useCallback(
    (patch: Partial<CompressionOptions>, presetChoice: CompressionPreset | null = null) => {
      setActivePreset(presetChoice);
      if (editScope === 'selected' && activeItem) {
        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== activeItem.id) return it;
            const base = it.customOptions ?? globalOptions;
            return { ...it, customOptions: { ...base, ...patch } };
          }),
        );
      } else {
        setGlobalOptions((prev) => ({ ...prev, ...patch }));
      }
    },
    [activeItem, editScope, globalOptions],
  );

  const handleSelectPreset = useCallback(
    (preset: CompressionPreset) => {
      const nextOpts = applyPresetForBatch(
        preset,
        editScope === 'selected' && activeItem ? [activeItem] : items,
      );
      updateOptions(nextOpts, preset);
    },
    [activeItem, editScope, items, updateOptions],
  );

  const handleToggleItemCustom = useCallback(
    (id: string, useCustom: boolean) => {
      setItems((prev) =>
        prev.map((it) => {
          if (it.id !== id) return it;
          if (!useCustom) return { ...it, customOptions: null };
          return { ...it, customOptions: it.customOptions ?? { ...globalOptions } };
        }),
      );
      setActiveId(id);
      setEditScope(useCustom ? 'selected' : 'all');
    },
    [globalOptions],
  );

  const handleCompressAll = useCallback(async () => {
    const snapshot = itemsRef.current;
    if (snapshot.length === 0 || batchProcessing) return;

    setBatchProcessing(true);
    setBatchProgress({ done: 0, total: snapshot.length });
    setError(null);
    let completed = 0;

    for (let i = 0; i < snapshot.length; i++) {
      const item = snapshot[i]!;
      const opts = resolveItemOptions(item, globalOptions);
      const wantKey = optionsCacheKey(opts);

      // Reuse already-up-to-date compressed preview!
      if (item.result && item.result.optionsKey === wantKey) {
        completed++;
        setBatchProgress({ done: i + 1, total: snapshot.length });
        continue;
      }

      setItems((prev) =>
        prev.map((it) => (it.id === item.id ? { ...it, status: 'compressing' } : it)),
      );

      try {
        const result = await compressSingleItem(item, opts);
        completed++;
        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== item.id) return it;
            if (it.result) URL.revokeObjectURL(it.result.previewUrl);
            return {
              ...it,
              originalWidth: it.originalWidth || result.originalWidth,
              originalHeight: it.originalHeight || result.originalHeight,
              status: 'done',
              errorMessage: null,
              result,
            };
          }),
        );
      } catch (err) {
        setItems((prev) =>
          prev.map((it) =>
            it.id === item.id
              ? {
                  ...it,
                  status: 'error',
                  errorMessage: err instanceof Error ? err.message : t.errorTitle,
                }
              : it,
          ),
        );
      }
      setBatchProgress({ done: i + 1, total: snapshot.length });
    }

    setBatchProcessing(false);
    if (completed > 0) {
      showToast(
        interpolateTemplate(completed === 1 ? t.toastSuccessSingle : t.toastSuccessPlural, {
          count: completed,
        }),
        'success',
      );
    }
  }, [batchProcessing, compressSingleItem, globalOptions, t]);

  const handleDownloadOne = useCallback((item: BatchItem) => {
    if (!item.result) return;
    triggerBlobDownload(item.result.blob, item.result.outputName);
  }, []);

  const handleDownloadAll = useCallback(() => {
    const ready = items.filter((it) => it.result !== null);
    if (ready.length === 0) return;
    const uniqueNames = uniqueZipFileNames(ready.map((it) => it.result!.outputName));
    triggerStaggeredDownloads(
      ready.map((it, i) => ({ blob: it.result!.blob, fileName: uniqueNames[i]! })),
    );
  }, [items]);

  const handleDownloadZip = useCallback(async () => {
    const ready = items.filter((it) => it.result !== null);
    if (ready.length === 0 || packingZip) return;
    setPackingZip(true);
    try {
      const uniqueNames = uniqueZipFileNames(ready.map((it) => it.result!.outputName));
      const zipBlob = await buildZipBlobFromItems(
        ready.map((it, i) => ({ blob: it.result!.blob, fileName: uniqueNames[i]! })),
      );
      triggerBlobDownload(zipBlob, 'ahadex-compressed-images.zip');
    } finally {
      setPackingZip(false);
    }
  }, [items, packingZip]);

  // 2-finger pinch zoom & drag-to-pan on preview stage
  const handleStageWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && Math.abs(e.deltaY) < 4) return;
    e.preventDefault();
    const factor = e.deltaY > 0 ? 0.9 : 1.11;
    setZoom((prev) => clampStudioZoom(prev * factor));
  }, []);

  const handleStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (compareMode) return;
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointersRef.current.size === 2) {
        const pts = Array.from(activePointersRef.current.values());
        pinchRef.current = {
          startDist: Math.max(10, Math.hypot(pts[1]!.x - pts[0]!.x, pts[1]!.y - pts[0]!.y)),
          startZoom: zoomRef.current,
          startMidX: (pts[0]!.x + pts[1]!.x) / 2,
          startMidY: (pts[0]!.y + pts[1]!.y) / 2,
          startPanX: panRef.current.x,
          startPanY: panRef.current.y,
        };
        panDragRef.current = null;
        return;
      }
      if (zoomRef.current > 1.01) {
        safeSetPointerCapture(e.currentTarget, e.pointerId);
        panDragRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          startPanX: panRef.current.x,
          startPanY: panRef.current.y,
        };
      }
    },
    [compareMode],
  );

  const handleStagePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (activePointersRef.current.size >= 2 && pinchRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.max(10, Math.hypot(pts[1]!.x - pts[0]!.x, pts[1]!.y - pts[0]!.y));
      const midX = (pts[0]!.x + pts[1]!.x) / 2;
      const midY = (pts[0]!.y + pts[1]!.y) / 2;
      const st = pinchRef.current;
      setZoom(clampStudioZoom(st.startZoom * (dist / st.startDist)));
      setPan({ x: st.startPanX + (midX - st.startMidX), y: st.startPanY + (midY - st.startMidY) });
      return;
    }
    if (panDragRef.current) {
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
    panDragRef.current = null;
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Determine smart primary action state for top bar
  const allReadyFresh =
    stats.totalCount > 0 && stats.doneCount === stats.totalCount && stats.staleCount === 0;

  const activeDelta = activeItem?.result
    ? computeSizeDeltaLabel(activeItem.originalSize, activeItem.result.outputSize)
    : null;

  // Shared hidden file input for upload & + Add
  const hiddenFileInput = (
    <input
      ref={fileInputRef}
      type="file"
      accept={ACCEPT}
      multiple
      aria-label={sc.dropTitle}
      onChange={handleFileInput}
      className="hidden"
    />
  );

  // Fullscreen Photoshop-style Batch Compressor Studio
  if (fullscreen && activeItem) {
    const compareRightUrl = activeItem.result?.previewUrl ?? activeItem.originalUrl;

    return (
      <div
        className="ic-studio-shell ic-studio-fullscreen"
        data-studio-theme={studioTheme}
        onDragOver={(e) => {
          e.preventDefault();
          setDraggingFile(true);
        }}
        onDragLeave={() => setDraggingFile(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDraggingFile(false);
          const dropped = Array.from(e.dataTransfer.files);
          if (dropped.length > 0) void ingestFiles(dropped);
        }}
      >
        {hiddenFileInput}

        {/* Top Bar (compact, single-line, zero clutter) */}
        <header className="studio-bar flex h-14 shrink-0 items-center justify-between gap-2 border-b px-3 sm:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              data-testid="ic-close-fullscreen"
              onClick={() => setFullscreen(false)}
              aria-label={sc.closeFullscreen}
              title={sc.closeFullscreen}
              className="studio-card flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-lg font-medium text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]"
            >
              ×
            </button>
            <div className="min-w-0">
              <p
                className="truncate text-xs font-semibold text-[var(--studio-text)] sm:text-sm"
                dir="ltr"
              >
                {activeItem.file.name}
              </p>
              <p className="studio-text-subtle truncate text-[11px] tabular-nums" dir="ltr">
                {formatBytes(activeItem.originalSize)}
                {activeItem.result ? ` → ${formatBytes(activeItem.result.outputSize)}` : ''}
                {activeDelta && activeDelta.kind !== 'same' && (
                  <span
                    className={
                      activeDelta.kind === 'smaller'
                        ? ' ms-1.5 font-semibold text-emerald-400'
                        : ' ms-1.5 font-semibold text-amber-400'
                    }
                  >
                    {activeDelta.kind === 'smaller'
                      ? sc.smallerPct(activeDelta.percent)
                      : sc.largerPct(activeDelta.percent)}
                  </span>
                )}
                {activeItem.status === 'previewing' && (
                  <span className="ms-1.5 opacity-80">· {sc.previewingLive}</span>
                )}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              data-testid="ic-compare-toggle"
              onClick={() => setCompareMode((prev) => !prev)}
              disabled={!activeItem.result}
              aria-pressed={compareMode}
              className={`min-h-[34px] whitespace-nowrap rounded-lg border px-2 text-[11px] font-semibold transition-colors disabled:opacity-40 sm:min-h-[36px] sm:px-3 sm:text-xs ${
                compareMode ? 'studio-active-tab' : 'studio-card text-[var(--studio-text)]'
              }`}
            >
              {compareMode ? sc.exitCompareBtn : sc.compareBtn}
            </button>

            <button
              type="button"
              onClick={() => setStudioTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={studioTheme === 'dark' ? sc.themeLight : sc.themeDark}
              title={studioTheme === 'dark' ? sc.themeLight : sc.themeDark}
              className="studio-card hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-[var(--studio-text)] sm:flex"
            >
              {studioTheme === 'dark' ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

            {/* Smart Primary CTA */}
            {batchProcessing ? (
              <button
                type="button"
                disabled
                className="studio-primary-btn min-h-[36px] whitespace-nowrap rounded-lg px-3 text-[11px] font-semibold opacity-90 sm:px-4 sm:text-xs"
              >
                {sc.compressingLabel(batchProgress.done, batchProgress.total)}
              </button>
            ) : allReadyFresh ? (
              items.length > 1 ? (
                <button
                  type="button"
                  data-testid="ic-primary-zip"
                  onClick={handleDownloadZip}
                  disabled={packingZip}
                  className="studio-primary-btn min-h-[36px] whitespace-nowrap rounded-lg px-3 text-[11px] font-semibold sm:px-4 sm:text-xs"
                >
                  {packingZip ? sc.packingZip : sc.downloadZipBtn(stats.doneCount)}
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="ic-primary-download"
                  onClick={() => handleDownloadOne(activeItem)}
                  className="studio-primary-btn min-h-[36px] whitespace-nowrap rounded-lg px-3 text-[11px] font-semibold sm:px-4 sm:text-xs"
                >
                  {sc.downloadBtn}
                </button>
              )
            ) : (
              <button
                type="button"
                data-testid="ic-primary-compress"
                onClick={handleCompressAll}
                className="studio-primary-btn min-h-[36px] whitespace-nowrap rounded-lg px-3 text-[11px] font-semibold sm:px-4 sm:text-xs"
              >
                {sc.compressAllBtn(items.length)}
              </button>
            )}
          </div>
        </header>

        {/* Batch Progress Hairline */}
        {batchProcessing && (
          <div className="h-1 w-full bg-[var(--studio-bg)]">
            <div
              className="h-full bg-sky-500 transition-transform duration-150"
              style={{
                transformOrigin: 'left',
                transform: `scaleX(${batchProgress.total > 0 ? batchProgress.done / batchProgress.total : 0})`,
              }}
            />
          </div>
        )}

        {/* Center Preview Stage */}
        <div
          ref={stageRef}
          onWheel={handleStageWheel}
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          className="ic-canvas-stage relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4 select-none sm:p-6"
          style={{ touchAction: compareMode ? 'auto' : 'none' }}
        >
          {/* Drop overlay hint */}
          {draggingFile && (
            <div className="pointer-events-none absolute inset-3 z-40 flex items-center justify-center rounded-2xl border-2 border-dashed border-sky-400 bg-slate-950/75 text-sm font-semibold text-white">
              {sc.addMorePhotos}
            </div>
          )}

          {/* Minimizable Floating Queue & Per-Photo Panel */}
          <FloatingBatchPanel
            open={panelOpen}
            onToggleOpen={setPanelOpen}
            activeTab={panelTab}
            onTabChange={setPanelTab}
            items={items}
            activeId={activeItem.id}
            stats={stats}
            globalOptions={globalOptions}
            onSelectItem={(id) => {
              setActiveId(id);
              resetZoom();
            }}
            onRemoveItem={handleRemoveItem}
            onDownloadItem={handleDownloadOne}
            onDownloadZip={handleDownloadZip}
            onClearAll={handleClearAll}
            onToggleItemCustom={handleToggleItemCustom}
            packingZip={packingZip}
            busy={batchProcessing}
            copy={sc}
          />

          {/* Preview Image or Live Before/After Split Compare */}
          <div
            className="relative flex max-h-full max-w-full items-center justify-center"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transformOrigin: 'center center',
            }}
          >
            {compareMode && activeItem.result ? (
              <div className="relative inline-block overflow-hidden rounded-lg shadow-2xl">
                {/* Base layer: Original (full visible on left side) */}
                <img
                  src={activeItem.originalUrl}
                  alt={activeItem.file.name}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="block max-h-[52vh] max-w-[88vw] object-contain sm:max-h-[58vh] sm:max-w-[76vw]"
                />
                {/* Clipped layer: Compressed (revealed on right side) */}
                <img
                  src={compareRightUrl}
                  alt={`${activeItem.file.name} compressed`}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                  style={{ clipPath: `inset(0 0 0 ${comparePct}%)` }}
                />
                {/* Divider line + handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/95 shadow-lg"
                  style={{ left: `${comparePct}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-slate-900/90 text-xs font-bold text-white shadow-xl">
                    &lt;&gt;
                  </div>
                </div>
                {/* Corner labels */}
                <span className="pointer-events-none absolute start-2.5 top-2.5 rounded bg-slate-950/75 px-2 py-0.5 text-[10px] font-semibold text-white">
                  {sc.beforeLabel} · {formatBytes(activeItem.originalSize)}
                </span>
                <span className="pointer-events-none absolute end-2.5 top-2.5 rounded bg-sky-600/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                  {sc.afterLabel} · {formatBytes(activeItem.result.outputSize)}
                </span>
                {/* Interactive invisible range overlay for silky mouse & touch dragging */}
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={comparePct}
                  aria-label={sc.compareBtn}
                  onChange={(e) => setComparePct(Number(e.target.value))}
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            ) : (
              <img
                src={activeItem.result?.previewUrl ?? activeItem.originalUrl}
                alt={activeItem.file.name}
                draggable={false}
                referrerPolicy="no-referrer"
                className="block max-h-[52vh] max-w-[88vw] rounded-lg object-contain shadow-2xl sm:max-h-[58vh] sm:max-w-[78vw]"
              />
            )}
          </div>

          {/* Bottom-left Zoom Controls Pill */}
          <div className="ic-studio-float-badge absolute bottom-3 start-3 z-20 flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-semibold shadow-md">
            <button
              type="button"
              onClick={() => setZoom((z) => clampStudioZoom(z - 0.25))}
              aria-label="Zoom out"
              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/10"
            >
              −
            </button>
            <button
              type="button"
              onClick={resetZoom}
              title={sc.resetZoom}
              className="min-w-[42px] text-center tabular-nums"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => clampStudioZoom(z + 0.25))}
              aria-label="Zoom in"
              className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/10"
            >
              +
            </button>
          </div>

          <p className="studio-text-subtle pointer-events-none absolute bottom-3.5 end-3 hidden text-[10px] sm:block">
            {sc.zoomHint}
          </p>
        </div>

        {/* Horizontal Filmstrip Queue Dock (Add + Thumbnails + Live Savings) */}
        <div className="studio-bar flex shrink-0 items-center gap-2 border-t px-3 py-2">
          <button
            type="button"
            data-testid="ic-add-more"
            onClick={() => fileInputRef.current?.click()}
            disabled={batchProcessing}
            className="studio-card flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-dashed px-3 text-xs font-semibold text-[var(--studio-accent-ink)] hover:border-[var(--studio-border-strong)] disabled:opacity-40"
          >
            {sc.addBtn}
          </button>

          <div className="ic-no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
            {items.map((item) => {
              const isActive = item.id === activeItem.id;
              const delta = item.result
                ? computeSizeDeltaLabel(item.originalSize, item.result.outputSize)
                : null;

              return (
                <div
                  key={item.id}
                  className={`group relative flex h-12 shrink-0 items-center gap-2 rounded-lg border p-1 pe-2 transition-colors ${
                    isActive ? 'studio-active-tab' : 'studio-card'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(item.id);
                      resetZoom();
                    }}
                    className="flex h-full items-center gap-2 text-start"
                  >
                    <img
                      src={item.originalUrl}
                      alt={item.file.name}
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 shrink-0 rounded object-cover"
                    />
                    <div className="min-w-0 max-w-[104px]">
                      <p
                        className="truncate text-[10px] font-semibold text-[var(--studio-text)]"
                        dir="ltr"
                      >
                        {item.file.name}
                      </p>
                      <p className="truncate text-[10px] tabular-nums">
                        {item.status === 'compressing' ? (
                          <span className="text-sky-400">…</span>
                        ) : delta ? (
                          <span
                            className={
                              delta.kind === 'smaller'
                                ? 'font-semibold text-emerald-400'
                                : delta.kind === 'larger'
                                  ? 'font-semibold text-amber-400'
                                  : 'studio-text-subtle'
                            }
                          >
                            {formatBytes(item.result!.outputSize)}{' '}
                            {delta.kind === 'smaller'
                              ? sc.smallerPct(delta.percent)
                              : delta.kind === 'larger'
                                ? sc.largerPct(delta.percent)
                                : ''}
                          </span>
                        ) : (
                          <span className="studio-text-subtle" dir="ltr">
                            {formatBytes(item.originalSize)}
                          </span>
                        )}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(item.id)}
                    disabled={batchProcessing}
                    aria-label={sc.removePhotoAria}
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900/75 text-[11px] font-bold text-slate-300 hover:bg-rose-500 hover:text-white disabled:opacity-40"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Compress Settings Dock (Ergonomic 2-row layout) */}
        <div className="studio-bar shrink-0 border-t px-3 py-2.5 sm:px-4">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {/* Row 1: Format + Presets + Batch Total Savings */}
            <div className="ic-no-scrollbar flex items-center justify-between gap-2 overflow-x-auto">
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                {/* Format Segmented Control */}
                <div
                  role="group"
                  aria-label={sc.formatLabel}
                  className="inline-flex shrink-0 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-0.5"
                >
                  {(['webp', 'jpeg', 'png'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      data-testid={`ic-fmt-${fmt}`}
                      onClick={() => updateOptions({ format: fmt })}
                      className={`min-h-[30px] whitespace-nowrap rounded-md px-2 text-[10px] font-semibold uppercase transition-colors sm:px-2.5 sm:text-[11px] ${
                        currentControlOptions.format === fmt
                          ? 'studio-active-tab border'
                          : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
                      }`}
                    >
                      {fmt === 'jpeg' ? 'JPG' : fmt.toUpperCase()}
                    </button>
                  ))}
                </div>

                {/* Preset Segmented Control */}
                <div
                  role="group"
                  aria-label={sc.presetsLabel}
                  className="inline-flex shrink-0 gap-1"
                >
                  {(
                    [
                      ['smaller', sc.presetSmaller],
                      ['balanced', sc.presetBalanced],
                      ['higher-quality', sc.presetHQ],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectPreset(key)}
                      className={`min-h-[30px] whitespace-nowrap rounded-lg border px-2 text-[10px] font-medium transition-colors sm:px-2.5 sm:text-[11px] ${
                        activePreset === key ? 'studio-active-tab' : 'studio-card studio-text-muted'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Aggregate Live Savings Readout (desktop right) */}
              <div className="hidden shrink-0 items-center gap-2 text-[11px] tabular-nums md:flex">
                <span className="studio-text-subtle" dir="ltr">
                  {stats.doneCount > 0
                    ? sc.totalSavedSummary(
                        formatBytes(stats.originalTotalBytes),
                        formatBytes(stats.outputTotalBytes),
                        stats.savedPercent,
                      )
                    : `${items.length} · ${formatBytes(stats.originalTotalBytes)}`}
                </span>
              </div>
            </div>

            {/* Row 2: Quality Slider + Max Size Quick Presets + Scope Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              {/* Quality Slider */}
              <div className="flex min-w-[180px] flex-1 items-center gap-2.5">
                <label
                  htmlFor="ic-studio-quality"
                  className="studio-text-subtle shrink-0 text-[11px] font-semibold"
                >
                  {sc.qualityLabel}
                </label>
                {currentControlOptions.format === 'png' ? (
                  <span className="studio-text-subtle truncate text-[11px]">
                    {sc.pngLosslessNote}
                  </span>
                ) : (
                  <>
                    <input
                      id="ic-studio-quality"
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={Math.round(currentControlOptions.quality * 100)}
                      onChange={(e) => updateOptions({ quality: Number(e.target.value) / 100 })}
                      className="ic-studio-range min-w-[90px] flex-1"
                    />
                    <span className="w-9 shrink-0 text-end text-xs font-bold text-[var(--studio-accent-ink)] tabular-nums">
                      {Math.round(currentControlOptions.quality * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Max Size Selector + Scope */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="studio-text-subtle hidden text-[11px] font-semibold sm:inline">
                    {sc.resizeLabel}
                  </span>
                  <select
                    aria-label={sc.resizeLabel}
                    value={currentResizePreset}
                    onChange={(e) => {
                      const nextPreset = e.target.value as ResizePreset;
                      const customNum = Number(customResizeInput);
                      updateOptions({
                        resizeToMaxDimension: resizePresetToDimension(
                          nextPreset,
                          Number.isFinite(customNum) ? customNum : 1600,
                        ),
                      });
                    }}
                    className="studio-card min-h-[30px] rounded-lg border px-2 text-[11px] font-medium text-[var(--studio-text)] focus:outline-none"
                  >
                    <option value="original">{sc.resizeOriginal}</option>
                    <option value="2560">2560 px</option>
                    <option value="1920">1920 px</option>
                    <option value="1280">1280 px</option>
                    <option value="custom">{sc.resizeCustom}</option>
                  </select>
                  {currentResizePreset === 'custom' && (
                    <input
                      type="number"
                      dir="ltr"
                      min={100}
                      max={8000}
                      step={50}
                      aria-label={sc.resizeLabel}
                      value={customResizeInput}
                      placeholder={sc.resizePxPlaceholder}
                      onChange={(e) => {
                        setCustomResizeInput(e.target.value);
                        const num = Number(e.target.value);
                        if (Number.isFinite(num) && num >= 100 && num <= 8000) {
                          updateOptions({ resizeToMaxDimension: Math.round(num) });
                        }
                      }}
                      className="studio-card h-[30px] w-20 rounded-lg border px-2 text-[11px] text-[var(--studio-text)] tabular-nums"
                    />
                  )}
                </div>

                {/* Scope Toggle (only shown when > 1 photo loaded) */}
                {items.length > 1 && (
                  <div
                    role="group"
                    aria-label={sc.scopeLabel}
                    className="inline-flex shrink-0 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setEditScope('all')}
                      className={`min-h-[28px] whitespace-nowrap rounded-md px-2 text-[11px] font-semibold transition-colors ${
                        editScope === 'all'
                          ? 'studio-active-tab border'
                          : 'studio-text-subtle border border-transparent'
                      }`}
                    >
                      {sc.scopeAll}
                    </button>
                    <button
                      type="button"
                      data-testid="ic-scope-selected"
                      onClick={() => {
                        setEditScope('selected');
                        if (activeItem.customOptions === null) {
                          setItems((prev) =>
                            prev.map((it) =>
                              it.id === activeItem.id
                                ? { ...it, customOptions: { ...globalOptions } }
                                : it,
                            ),
                          );
                        }
                      }}
                      className={`min-h-[28px] whitespace-nowrap rounded-md px-2 text-[11px] font-semibold transition-colors ${
                        editScope === 'selected'
                          ? 'studio-active-tab border'
                          : 'studio-text-subtle border border-transparent'
                      }`}
                    >
                      {sc.scopeSelected}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Inline Studio Card (Upload empty state OR collapsed summary card after closing fullscreen)
  return (
    <div id="tool-workbench" className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {hiddenFileInput}
      <div
        className="ic-studio-shell overflow-hidden rounded-2xl border"
        data-studio-theme={studioTheme}
      >
        {/* Studio Card Header */}
        <div className="studio-bar flex items-center justify-between border-b px-4 py-3 sm:px-6">
          <p className="text-xs font-semibold tracking-wide text-[var(--studio-text)] sm:text-sm">
            {sc.brandTitle}
          </p>
          <button
            type="button"
            onClick={() => setStudioTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            className="studio-card min-h-[32px] rounded-lg border px-3 text-xs font-semibold text-[var(--studio-text)]"
          >
            {studioTheme === 'dark' ? sc.themeLight : sc.themeDark}
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {error && (
            <div className="mb-4">
              <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
            </div>
          )}

          {items.length === 0 ? (
            <div className="space-y-4">
              <div
                role="button"
                tabIndex={0}
                data-dragging={draggingFile}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDraggingFile(true);
                }}
                onDragLeave={() => setDraggingFile(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDraggingFile(false);
                  const dropped = Array.from(e.dataTransfer.files);
                  if (dropped.length > 0) void ingestFiles(dropped);
                }}
                className="ic-studio-dropzone flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center sm:py-16"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--studio-border-strong)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent-ink)]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="text-base font-semibold text-[var(--studio-text)] sm:text-lg">
                  {sc.dropTitle}
                </p>
                <p className="studio-text-subtle mt-1.5 text-xs sm:text-sm">{sc.dropSubtitle}</p>
              </div>

              <div className="studio-card flex flex-col items-center justify-between gap-3 rounded-xl border px-4 py-3.5 sm:flex-row sm:px-5">
                <p className="studio-text-muted text-center text-xs sm:text-start sm:text-sm">
                  {sc.demoHint}
                </p>
                <button
                  type="button"
                  data-testid="ic-try-sample-batch"
                  onClick={handleLoadSampleBatch}
                  disabled={demoLoading}
                  className="studio-primary-btn min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-5 text-xs font-semibold sm:text-sm disabled:opacity-60"
                >
                  {demoLoading ? sc.demoLoading : sc.demoButton}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Collapsed summary card preserving all photos & results */}
              <div className="studio-card flex flex-col items-start justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex -space-x-2 rtl:space-x-reverse">
                    {items.slice(0, 3).map((it) => (
                      <img
                        key={it.id}
                        src={it.originalUrl}
                        alt={it.file.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 rounded-lg border-2 border-[var(--studio-panel)] object-cover"
                      />
                    ))}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--studio-text)]">
                      {sc.collapsedCardTitle(items.length)}
                    </p>
                    <p className="studio-text-subtle text-xs tabular-nums">
                      {sc.collapsedCardSub(
                        formatBytes(stats.originalTotalBytes),
                        formatBytes(stats.outputTotalBytes),
                        stats.savedPercent,
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setFullscreen(true)}
                    className="studio-primary-btn min-h-[40px] flex-1 whitespace-nowrap rounded-lg px-4 text-xs font-semibold sm:flex-none"
                  >
                    {sc.openFullscreen}
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="studio-card min-h-[40px] whitespace-nowrap rounded-lg border px-3 text-xs font-semibold text-[var(--studio-text)]"
                  >
                    {sc.addBtn}
                  </button>
                  {stats.doneCount > 1 && (
                    <button
                      type="button"
                      onClick={handleDownloadZip}
                      disabled={packingZip}
                      className="studio-card min-h-[40px] whitespace-nowrap rounded-lg border px-3 text-xs font-semibold text-[var(--studio-text)]"
                    >
                      {packingZip ? sc.packingZip : sc.downloadZipBtn(stats.doneCount)}
                    </button>
                  )}
                  {stats.doneCount > 1 && (
                    <button
                      type="button"
                      onClick={handleDownloadAll}
                      className="studio-card min-h-[40px] whitespace-nowrap rounded-lg border px-3 text-xs font-semibold text-[var(--studio-text)]"
                    >
                      {sc.downloadAllBtn(stats.doneCount)}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="min-h-[40px] whitespace-nowrap px-2 text-xs font-semibold text-[var(--studio-danger)]"
                  >
                    {sc.clearAllBtn}
                  </button>
                </div>
              </div>

              {stats.doneCount > 0 && (
                <div className="rounded-xl bg-white p-4 text-slate-900">
                  <ToolNextWorkflow links={t.nextWorkflowLinks} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
