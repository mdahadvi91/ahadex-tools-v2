/**
 * Flagship Photoshop-Style Fullscreen Privacy Photo Blur & Redact Studio:
 *   - Auto-opens true Fullscreen Editor on photo load (close via × back to page anytime)
 *   - Single-layer-first architecture: all Brush, Smart Mark, Box, and Oval strokes
 *     stay inside Layer 1 unless user explicitly taps "+ Layer"
 *   - 2-finger mobile pinch-to-zoom & pan + desktop mouse-wheel zoom & Hand drag
 *   - Seamless feathered soft blur (default 25% frosted blur — keeps silhouette, never white block)
 *   - 4-corner Photoshop drag resize handles + drag-to-move on selected Box / Oval masks
 *   - Always-accessible Undo / Redo + minimizable floating History & Layers badge
 *   - Hybrid Local AI (BlazeFace + MediaPipe Face Mesh + geodesic click isolation) + Soft Brush
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { showToast } from '../../components/ui/Toast';
import { useLocale } from '../../i18n/context';
import {
  COMMON_TRANSLATIONS,
  formatLocalizedPolicyViolations,
} from '../../i18n/translations/common';
import { triggerBlobDownload } from '../../lib/download-blob';
import { validateSingleFile } from '../../platform/security/file-policy';
import {
  analyzePhotoWithAi,
  detectNativeFaceBoxes,
  drawMagnifierLoupe,
  drawRedactedImageToCanvas,
  exportRedactedImage,
  findTopRegionAtPoint,
  isolateObjectAtClick,
  isNativeFaceDetectorSupported,
  moveRegionByDelta,
  normalizeBoxBounds,
  polygonBoundingBox,
  validateImageMagicBytes,
} from './engine';
import { BLUR_STUDIO_COPY } from './studio/copy';
import FloatingHistoryPanel, { type FloatingPanelTab } from './studio/FloatingHistoryPanel';
import {
  appendRegionToLayer,
  canRedoLayerHistory,
  canUndoLayerHistory,
  clampZoom,
  computeResizeBox,
  countTotalRegions,
  createBaseLayer,
  createInitialLayerHistory,
  deleteLayerById,
  flattenVisibleLayerRegions,
  getActiveLayer,
  getCurrentLayerEntry,
  jumpLayerHistory,
  pushLayerSnapshot,
  replaceRegionInLayers,
  stepLayerHistory,
  updateLayerStyle,
  type LayerHistoryState,
  type StudioLayer,
} from './studio/layers';
import { generateSamplePrivacyPhoto } from './studio/sample-photo';
import StudioBeforeAfter from './studio/StudioBeforeAfter';
import { BLUR_PHOTO_TRANSLATIONS } from './translations';
import {
  BlurPhotoError,
  formatFileBytes,
  MAX_CANVAS_PIXELS,
  type BlurExportFormat,
  type BlurExportResult,
  type BrushPoint,
  type DetectedTarget,
  type PhotoAnalysisSummary,
  type RedactionEffect,
  type RedactionRegion,
} from './types';

interface LoadedPhoto {
  readonly file: File;
  readonly objectUrl: string;
  readonly image: HTMLImageElement;
  readonly width: number;
  readonly height: number;
}

type StudioTool = 'smart' | 'brush' | 'box' | 'oval' | 'hand';
type StudioTheme = 'dark' | 'light';
type ResizeHandle = 'nw' | 'ne' | 'sw' | 'se';

const STUDIO_THEME_KEY = 'ahadex:studio-theme';
const ACCEPT = 'image/jpeg,image/png,image/webp';
const SOLID_SWATCHES = [
  { hex: '#0f172a', label: 'Dark Slate', bgClass: 'bg-slate-900' },
  { hex: '#000000', label: 'Pure Black', bgClass: 'bg-black' },
  { hex: '#334155', label: 'Charcoal', bgClass: 'bg-slate-700' },
  { hex: '#ffffff', label: 'Pure White', bgClass: 'bg-white' },
] as const;

const IDLE_ANALYSIS: PhotoAnalysisSummary = {
  status: 'idle',
  category: 'general-object',
  faceCount: 0,
  targets: [],
  usedAiModel: false,
};

function isPointNearTarget(px: number, py: number, target: DetectedTarget): boolean {
  const pad = Math.max(8, Math.round(Math.max(target.width, target.height) * 0.08));
  return (
    px >= target.x - pad &&
    px <= target.x + target.width + pad &&
    py >= target.y - pad &&
    py <= target.y + target.height + pad
  );
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function safeSetPointerCapture(el: Element, pointerId: number): void {
  try {
    el.setPointerCapture(pointerId);
  } catch {
    // Ignore interrupted/synthetic pointer ids
  }
}

function safeReleasePointerCapture(el: Element, pointerId: number): void {
  try {
    if (el.hasPointerCapture(pointerId)) el.releasePointerCapture(pointerId);
  } catch {
    // Ignore interrupted/synthetic pointer ids
  }
}

export default function Tool() {
  const { locale } = useLocale();
  const t = BLUR_PHOTO_TRANSLATIONS[locale].tool;
  const sc = BLUR_STUDIO_COPY[locale];
  const fileUi = COMMON_TRANSLATIONS[locale].fileUi;
  const dropHintId = useId();
  const exportFormatId = useId();
  const blurStrengthId = useId();
  const brushSizeId = useId();

  const [studioTheme, setStudioTheme] = useState<StudioTheme>('dark');
  const [photo, setPhoto] = useState<LoadedPhoto | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [history, setHistory] = useState<LayerHistoryState>(() =>
    createInitialLayerHistory(sc.history.originalLabel, `${sc.layers.layerPrefix} 1`),
  );
  const [draftRegion, setDraftRegion] = useState<RedactionRegion | null>(null);
  const [liveLayersOverride, setLiveLayersOverride] = useState<readonly StudioLayer[] | null>(null);

  const [activeTool, setActiveTool] = useState<StudioTool>('smart');
  const [brushSizePct, setBrushSizePct] = useState<number>(28);
  const [exportFormat, setExportFormat] = useState<BlurExportFormat>('image/png');

  // Smooth GPU-composited viewport Zoom & Pan
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Floating minimizable History & Layers panel (starts minimized as badge!)
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelTab, setPanelTab] = useState<FloatingPanelTab>('history');

  const [compareSplit, setCompareSplit] = useState(false);
  const [splitPercent, setSplitPercent] = useState(50);
  const [peekOriginal, setPeekOriginal] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [draggingFile, setDraggingFile] = useState(false);
  const [sampleLoading, setSampleLoading] = useState(false);

  const [analysis, setAnalysis] = useState<PhotoAnalysisSummary>(IDLE_ANALYSIS);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exportResult, setExportResult] = useState<BlurExportResult | null>(null);
  const [exportPreviewUrl, setExportPreviewUrl] = useState<string | null>(null);

  const [loupeActive, setLoupeActive] = useState(false);
  const [loupeSide, setLoupeSide] = useState<'left' | 'right'>('right');
  const [spaceHeld, setSpaceHeld] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inlinePreviewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const loupeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const tipsRef = useRef<HTMLDivElement | null>(null);
  const analysisAbortRef = useRef<AbortController | null>(null);

  // Gesture refs
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStateRef = useRef<{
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
  const drawStartRef = useRef<{ x: number; y: number; clientX: number; clientY: number } | null>(
    null,
  );
  const draftRegionRef = useRef<RedactionRegion | null>(null);
  const brushPointsRef = useRef<BrushPoint[]>([]);
  const regionDragRef = useRef<{
    kind: 'move' | ResizeHandle;
    regionId: string;
    origin: RedactionRegion;
    startImgX: number;
    startImgY: number;
  } | null>(null);
  const liveLayersRef = useRef<readonly StudioLayer[] | null>(null);
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);
  useEffect(() => {
    panRef.current = pan;
  }, [pan]);

  const currentEntry = getCurrentLayerEntry(history);
  const layers = liveLayersOverride ?? currentEntry.layers;
  const activeLayer = useMemo(() => {
    return layers.find((l) => l.id === currentEntry.activeLayerId) ?? getActiveLayer(currentEntry);
  }, [currentEntry, layers]);
  const selectedRegionId = currentEntry.selectedRegionId;
  const canUndo = canUndoLayerHistory(history);
  const canRedo = canRedoLayerHistory(history);
  const totalMarks = useMemo(() => countTotalRegions(layers), [layers]);

  const visibleRegions = useMemo(() => flattenVisibleLayerRegions(layers), [layers]);
  const canvasRegions = useMemo(
    () => (draftRegion ? [...visibleRegions, draftRegion] : visibleRegions),
    [draftRegion, visibleRegions],
  );
  const selectedRegion = useMemo(
    () => visibleRegions.find((r) => r.id === selectedRegionId) ?? null,
    [selectedRegionId, visibleRegions],
  );

  // Restore theme preference after hydration via rAF
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(STUDIO_THEME_KEY);
        if (saved === 'light' || saved === 'dark') setStudioTheme(saved);
      } catch {
        // Ignore storage errors
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Lock page scroll while fullscreen studio is open
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFullscreen]);

  // Close Tips popover on outside click
  useEffect(() => {
    if (!showTips) return;
    const onPointer = (e: PointerEvent) => {
      if (tipsRef.current && !tipsRef.current.contains(e.target as Node)) setShowTips(false);
    };
    window.addEventListener('pointerdown', onPointer);
    return () => window.removeEventListener('pointerdown', onPointer);
  }, [showTips]);

  // Cleanup URLs and AI abort controllers
  useEffect(() => {
    return () => {
      if (photo?.objectUrl) URL.revokeObjectURL(photo.objectUrl);
    };
  }, [photo]);
  useEffect(() => {
    return () => {
      if (exportPreviewUrl) URL.revokeObjectURL(exportPreviewUrl);
    };
  }, [exportPreviewUrl]);
  useEffect(() => {
    return () => {
      analysisAbortRef.current?.abort();
    };
  }, []);

  const commitLayers = useCallback(
    (
      label: string,
      nextLayers: readonly StudioLayer[],
      nextActiveLayerId: string,
      nextSelectedRegionId: string | null,
    ) => {
      setLiveLayersOverride(null);
      liveLayersRef.current = null;
      setHistory((prev) =>
        pushLayerSnapshot(prev, label, nextLayers, nextActiveLayerId, nextSelectedRegionId),
      );
      setExportResult(null);
    },
    [],
  );

  const selectRegionOnly = useCallback((id: string | null) => {
    setHistory((prev) => {
      const entry = prev.entries[prev.cursor];
      if (!entry || entry.selectedRegionId === id) return prev;
      const entries = [...prev.entries];
      entries[prev.cursor] = { ...entry, selectedRegionId: id };
      return { ...prev, entries };
    });
  }, []);

  const runLocalAiAnalysis = useCallback(async (img: HTMLImageElement) => {
    analysisAbortRef.current?.abort();
    const controller = new AbortController();
    analysisAbortRef.current = controller;

    setAnalysis({
      status: 'analyzing',
      category: 'general-object',
      faceCount: 0,
      targets: [],
      usedAiModel: false,
    });

    const aiSummary = await analyzePhotoWithAi(img, { signal: controller.signal }).catch(
      (): PhotoAnalysisSummary => ({
        status: 'fallback',
        category: 'general-object',
        faceCount: 0,
        targets: [],
        usedAiModel: false,
      }),
    );
    if (controller.signal.aborted) return;

    if (
      aiSummary.targets.length === 0 &&
      !aiSummary.usedAiModel &&
      isNativeFaceDetectorSupported()
    ) {
      const nativeBoxes = await detectNativeFaceBoxes(img);
      if (controller.signal.aborted) return;
      if (nativeBoxes.length > 0) {
        setAnalysis({
          status: 'ready',
          category: 'portrait-faces',
          faceCount: nativeBoxes.length,
          usedAiModel: false,
          targets: nativeBoxes.map((b, i) => ({
            id: `native-face-${i + 1}`,
            kind: 'face',
            x: b.x,
            y: b.y,
            width: b.width,
            height: b.height,
            confidence: 0.9,
          })),
        });
        return;
      }
    }

    setAnalysis(aiSummary);
  }, []);

  // Draw main interactive canvas (seamlessMode hides noisy orange borders/numbers!)
  useEffect(() => {
    if (!isFullscreen || compareSplit) return;
    const canvas = canvasRef.current;
    if (!canvas || !photo) return;
    try {
      drawRedactedImageToCanvas(
        canvas,
        photo.image,
        peekOriginal ? [] : canvasRegions,
        selectedRegionId,
        !peekOriginal,
        activeTool === 'smart' && !peekOriginal ? analysis.targets : [],
        t.faceTagLabel,
        true, // seamless Photoshop mode!
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : t.errorTitle;
      queueMicrotask(() => setError(msg));
    }
  }, [
    activeTool,
    analysis.targets,
    canvasRegions,
    compareSplit,
    isFullscreen,
    peekOriginal,
    photo,
    selectedRegionId,
    t.errorTitle,
    t.faceTagLabel,
  ]);

  // Draw compact inline preview when user closes Fullscreen back to the page
  useEffect(() => {
    if (isFullscreen || !photo) return;
    const canvas = inlinePreviewCanvasRef.current;
    if (!canvas) return;
    drawRedactedImageToCanvas(canvas, photo.image, visibleRegions, null, false, [], '', true);
  }, [isFullscreen, photo, visibleRegions]);

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      setError(null);
      const file = incoming[0];
      if (!file) return;

      const policy = validateSingleFile(file, 'image');
      if (!policy.ok) {
        setError(formatLocalizedPolicyViolations(policy.violations, locale));
        return;
      }

      setLoading(true);
      let pendingObjectUrl: string | null = null;
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        validateImageMagicBytes(bytes);

        const objectUrl = URL.createObjectURL(file);
        pendingObjectUrl = objectUrl;
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new BlurPhotoError('UNSUPPORTED_FORMAT', t.errorTitle));
          el.src = objectUrl;
        });

        if (img.naturalWidth * img.naturalHeight > MAX_CANVAS_PIXELS) {
          throw new BlurPhotoError(
            'CANVAS_LIMIT',
            `Image dimensions (${img.naturalWidth}×${img.naturalHeight}) exceed browser canvas safety limit.`,
          );
        }

        pendingObjectUrl = null;
        setPhoto({
          file,
          objectUrl,
          image: img,
          width: img.naturalWidth,
          height: img.naturalHeight,
        });
        setHistory(
          createInitialLayerHistory(sc.history.originalLabel, `${sc.layers.layerPrefix} 1`),
        );
        setDraftRegion(null);
        draftRegionRef.current = null;
        setLiveLayersOverride(null);
        setExportResult(null);
        setExportPreviewUrl(null);
        setCompareSplit(false);
        setPeekOriginal(false);
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setActiveTool('smart');
        setPanelOpen(false);
        setIsFullscreen(true); // Auto-open Fullscreen Studio!

        void runLocalAiAnalysis(img);
      } catch (err) {
        if (pendingObjectUrl) URL.revokeObjectURL(pendingObjectUrl);
        setError(err instanceof Error ? err.message : t.errorTitle);
      } finally {
        setLoading(false);
      }
    },
    [locale, runLocalAiAnalysis, sc.history.originalLabel, sc.layers.layerPrefix, t.errorTitle],
  );

  const handleLoadSample = useCallback(async () => {
    if (sampleLoading || loading) return;
    setSampleLoading(true);
    setError(null);
    try {
      const sampleFile = await generateSamplePrivacyPhoto(sc.sampleFileName);
      await handleFiles([sampleFile]);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errorTitle);
    } finally {
      setSampleLoading(false);
    }
  }, [handleFiles, loading, sampleLoading, sc.sampleFileName, t.errorTitle]);

  const clientToImageCoords = useCallback(
    (clientX: number, clientY: number): { x: number; y: number; normX: number } | null => {
      const canvas = canvasRef.current;
      if (!canvas || !photo) return null;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const normX = (clientX - rect.left) / rect.width;
      const x = normX * photo.width;
      const y = ((clientY - rect.top) / rect.height) * photo.height;
      return {
        x: Math.max(0, Math.min(photo.width, x)),
        y: Math.max(0, Math.min(photo.height, y)),
        normX,
      };
    },
    [photo],
  );

  const updateLoupePreview = useCallback((imgX: number, imgY: number, normX: number) => {
    const mainCanvas = canvasRef.current;
    const loupeCanvas = loupeCanvasRef.current;
    if (!mainCanvas || !loupeCanvas) return;
    setLoupeSide(normX > 0.5 ? 'left' : 'right');
    drawMagnifierLoupe(loupeCanvas, mainCanvas, imgX, imgY, 2.4);
  }, []);

  const buildRegionFromFaceTarget = useCallback(
    (target: DetectedTarget, idx: number): RedactionRegion => {
      if (target.faceOval && target.faceOval.length >= 3 && photo) {
        const bounds = polygonBoundingBox(target.faceOval, photo.width, photo.height);
        return {
          id: `${makeId('face')}-${idx}`,
          label: `${t.effects[activeLayer.effect]} ${t.shapes.polygon}`,
          shape: 'polygon',
          effect: activeLayer.effect,
          strength: activeLayer.strength,
          solidColor: activeLayer.solidColor,
          x: bounds.x,
          y: bounds.y,
          width: bounds.width,
          height: bounds.height,
          points: target.faceOval,
          sourceTargetId: target.id,
        };
      }
      return {
        id: `${makeId('face')}-${idx}`,
        label: `${t.effects[activeLayer.effect]} ${t.shapes.ellipse}`,
        shape: 'ellipse',
        effect: activeLayer.effect,
        strength: activeLayer.strength,
        solidColor: activeLayer.solidColor,
        x: target.x,
        y: target.y,
        width: target.width,
        height: target.height,
        sourceTargetId: target.id,
      };
    },
    [activeLayer, photo, t.effects, t.shapes.ellipse, t.shapes.polygon],
  );

  // Explicit "+ Layer" action
  const handleAddLayer = useCallback(() => {
    const nextNum = currentEntry.layers.length + 1;
    const newLayer = createBaseLayer(`${sc.layers.layerPrefix} ${nextNum}`, makeId('layer'));
    // Copy current active layer style so transition feels intuitive
    const styledLayer: StudioLayer = {
      ...newLayer,
      effect: activeLayer.effect,
      strength: activeLayer.strength,
      solidColor: activeLayer.solidColor,
    };
    commitLayers(
      sc.history.newLayerLabel,
      [...currentEntry.layers, styledLayer],
      styledLayer.id,
      null,
    );
    showToast(styledLayer.name, 'success');
  }, [
    activeLayer,
    commitLayers,
    currentEntry.layers,
    sc.history.newLayerLabel,
    sc.layers.layerPrefix,
  ]);

  const handleSelectLayer = useCallback((layerId: string) => {
    setHistory((prev) => {
      const entry = prev.entries[prev.cursor];
      if (!entry || entry.activeLayerId === layerId) return prev;
      const entries = [...prev.entries];
      entries[prev.cursor] = { ...entry, activeLayerId: layerId, selectedRegionId: null };
      return { ...prev, entries };
    });
  }, []);

  const handleToggleLayerVisibility = useCallback(
    (layerId: string) => {
      const target = currentEntry.layers.find((l) => l.id === layerId);
      if (!target) return;
      const next = updateLayerStyle(currentEntry.layers, layerId, { visible: !target.visible });
      commitLayers(sc.history.visibilityLabel, next, currentEntry.activeLayerId, null);
    },
    [commitLayers, currentEntry.activeLayerId, currentEntry.layers, sc.history.visibilityLabel],
  );

  const handleDeleteLayer = useCallback(
    (layerId: string) => {
      const { layers: nextLayers, activeLayerId: nextActiveId } = deleteLayerById(
        currentEntry.layers,
        layerId,
        `${sc.layers.layerPrefix} 1`,
      );
      commitLayers(sc.history.deleteLayerLabel, nextLayers, nextActiveId, null);
    },
    [commitLayers, currentEntry.layers, sc.history.deleteLayerLabel, sc.layers.layerPrefix],
  );

  const handleActiveLayerEffect = useCallback(
    (effect: RedactionEffect) => {
      const next = updateLayerStyle(currentEntry.layers, activeLayer.id, { effect });
      commitLayers(sc.history.editStyleLabel, next, activeLayer.id, selectedRegionId);
    },
    [
      activeLayer.id,
      commitLayers,
      currentEntry.layers,
      sc.history.editStyleLabel,
      selectedRegionId,
    ],
  );

  const handleActiveLayerSolidColor = useCallback(
    (solidColor: string) => {
      const next = updateLayerStyle(currentEntry.layers, activeLayer.id, { solidColor });
      commitLayers(sc.history.editStyleLabel, next, activeLayer.id, selectedRegionId);
    },
    [
      activeLayer.id,
      commitLayers,
      currentEntry.layers,
      sc.history.editStyleLabel,
      selectedRegionId,
    ],
  );

  const handleActiveLayerStrengthLive = useCallback(
    (strength: number, commit: boolean) => {
      const next = updateLayerStyle(currentEntry.layers, activeLayer.id, { strength });
      if (commit) {
        commitLayers(sc.history.editStyleLabel, next, activeLayer.id, selectedRegionId);
      } else {
        liveLayersRef.current = next;
        setLiveLayersOverride(next);
      }
    },
    [
      activeLayer.id,
      commitLayers,
      currentEntry.layers,
      sc.history.editStyleLabel,
      selectedRegionId,
    ],
  );

  const handleBlurAllFaces = useCallback(() => {
    if (!photo || analysis.targets.length === 0) return;
    const existingIds = new Set(visibleRegions.map((r) => r.sourceTargetId).filter(Boolean));
    const toAdd = analysis.targets
      .filter((tgt) => !existingIds.has(tgt.id))
      .map((tgt, idx) => buildRegionFromFaceTarget(tgt, idx + 1));
    if (toAdd.length === 0) return;
    let nextLayers = currentEntry.layers;
    for (const reg of toAdd) {
      nextLayers = appendRegionToLayer(nextLayers, activeLayer.id, reg);
    }
    commitLayers(sc.history.blurAllFacesLabel, nextLayers, activeLayer.id, null);
  }, [
    activeLayer.id,
    analysis.targets,
    buildRegionFromFaceTarget,
    commitLayers,
    currentEntry.layers,
    photo,
    sc.history.blurAllFacesLabel,
    visibleRegions,
  ]);

  const handleRemoveSelectedRegion = useCallback(() => {
    if (!selectedRegionId) return;
    const nextLayers = currentEntry.layers.map((layer) => ({
      ...layer,
      regions: layer.regions.filter((r) => r.id !== selectedRegionId),
    }));
    commitLayers(sc.history.deleteMaskLabel, nextLayers, activeLayer.id, null);
  }, [
    activeLayer.id,
    commitLayers,
    currentEntry.layers,
    sc.history.deleteMaskLabel,
    selectedRegionId,
  ]);

  const handleClearAll = useCallback(() => {
    const fresh = createBaseLayer(`${sc.layers.layerPrefix} 1`, makeId('layer'));
    commitLayers(sc.history.clearAllLabel, [fresh], fresh.id, null);
    setCompareSplit(false);
  }, [commitLayers, sc.history.clearAllLabel, sc.layers.layerPrefix]);

  const handleUndo = useCallback(() => {
    setLiveLayersOverride(null);
    liveLayersRef.current = null;
    setHistory((prev) => stepLayerHistory(prev, -1));
    setExportResult(null);
  }, []);

  const handleRedo = useCallback(() => {
    setLiveLayersOverride(null);
    liveLayersRef.current = null;
    setHistory((prev) => stepLayerHistory(prev, 1));
    setExportResult(null);
  }, []);

  const handleJumpHistory = useCallback((index: number) => {
    setLiveLayersOverride(null);
    liveLayersRef.current = null;
    setHistory((prev) => jumpLayerHistory(prev, index));
    setExportResult(null);
  }, []);

  const handleResetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Corner handle pointer down (Photoshop Resize!)
  const startResizeHandle = useCallback(
    (handle: ResizeHandle, region: RedactionRegion, e: React.PointerEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      if (!photo) return;
      const pt = clientToImageCoords(e.clientX, e.clientY);
      if (!pt) return;
      safeSetPointerCapture(e.currentTarget, e.pointerId);
      regionDragRef.current = {
        kind: handle,
        regionId: region.id,
        origin: region,
        startImgX: pt.x,
        startImgY: pt.y,
      };
    },
    [clientToImageCoords, photo],
  );

  const onResizeHandleMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      const drag = regionDragRef.current;
      if (!drag || !photo || drag.kind === 'move') return;
      const pt = clientToImageCoords(e.clientX, e.clientY);
      if (!pt) return;
      const box = computeResizeBox(drag.origin, drag.kind, pt.x, pt.y, photo.width, photo.height);
      const next = replaceRegionInLayers(currentEntry.layers, drag.regionId, (r) => ({
        ...r,
        ...box,
      }));
      liveLayersRef.current = next;
      setLiveLayersOverride(next);
    },
    [clientToImageCoords, currentEntry.layers, photo],
  );

  const onResizeHandleUp = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      const drag = regionDragRef.current;
      if (!drag) return;
      safeReleasePointerCapture(e.currentTarget, e.pointerId);
      regionDragRef.current = null;
      const committed = liveLayersRef.current;
      if (committed) {
        commitLayers(sc.history.resizeMaskLabel, committed, activeLayer.id, drag.regionId);
      }
    },
    [activeLayer.id, commitLayers, sc.history.resizeMaskLabel],
  );

  // Main Canvas Stage Pointer Events (supports 2-finger pinch-zoom & pan!)
  const handleStagePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!photo || compareSplit) return;
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      // 2-finger pinch gesture starts -> cancel any active draw stroke!
      if (activePointersRef.current.size === 2) {
        const pts = Array.from(activePointersRef.current.values());
        const dist = Math.max(10, Math.hypot(pts[1]!.x - pts[0]!.x, pts[1]!.y - pts[0]!.y));
        pinchStateRef.current = {
          startDist: dist,
          startZoom: zoomRef.current,
          startMidX: (pts[0]!.x + pts[1]!.x) / 2,
          startMidY: (pts[0]!.y + pts[1]!.y) / 2,
          startPanX: panRef.current.x,
          startPanY: panRef.current.y,
        };
        drawStartRef.current = null;
        draftRegionRef.current = null;
        setDraftRegion(null);
        setLoupeActive(false);
        regionDragRef.current = null;
        return;
      }

      if (activePointersRef.current.size > 2) return;

      // Hand / Space+drag pans viewport smoothly
      if (activeTool === 'hand' || spaceHeld) {
        safeSetPointerCapture(e.currentTarget, e.pointerId);
        panDragRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          startPanX: panRef.current.x,
          startPanY: panRef.current.y,
        };
        return;
      }

      // Only initiate drawing if pointer landed on the canvas itself
      if (e.target !== canvasRef.current) return;

      const pt = clientToImageCoords(e.clientX, e.clientY);
      if (!pt) return;
      safeSetPointerCapture(e.currentTarget, e.pointerId);
      setShowTips(false);
      setExportResult(null);

      // Drag inside currently selected box/oval to reposition it smoothly
      if (
        selectedRegion &&
        (selectedRegion.shape === 'rect' || selectedRegion.shape === 'ellipse') &&
        pt.x >= selectedRegion.x &&
        pt.x <= selectedRegion.x + selectedRegion.width &&
        pt.y >= selectedRegion.y &&
        pt.y <= selectedRegion.y + selectedRegion.height &&
        activeTool !== 'brush'
      ) {
        regionDragRef.current = {
          kind: 'move',
          regionId: selectedRegion.id,
          origin: selectedRegion,
          startImgX: pt.x,
          startImgY: pt.y,
        };
        return;
      }

      drawStartRef.current = { x: pt.x, y: pt.y, clientX: e.clientX, clientY: e.clientY };

      if (activeTool === 'smart') return;

      setLoupeActive(true);
      updateLoupePreview(pt.x, pt.y, pt.normX);

      const scaledBrush = Math.max(
        10,
        Math.round((brushSizePct / 100) * Math.max(photo.width, photo.height) * 0.085),
      );

      if (activeTool === 'brush') {
        brushPointsRef.current = [{ x: pt.x, y: pt.y }];
        const nextDraft: RedactionRegion = {
          id: makeId('stroke'),
          label: `${t.effects[activeLayer.effect]} ${t.shapes.brush}`,
          shape: 'brush',
          effect: activeLayer.effect,
          strength: activeLayer.strength,
          solidColor: activeLayer.solidColor,
          x: Math.round(pt.x),
          y: Math.round(pt.y),
          width: scaledBrush * 2,
          height: scaledBrush * 2,
          points: [{ x: pt.x, y: pt.y }],
          brushRadius: scaledBrush,
        };
        draftRegionRef.current = nextDraft;
        setDraftRegion(nextDraft);
      } else {
        const manualShape = activeTool === 'oval' ? 'ellipse' : 'rect';
        const nextDraft: RedactionRegion = {
          id: makeId(manualShape),
          label: `${t.effects[activeLayer.effect]} ${t.shapes[manualShape]}`,
          shape: manualShape,
          effect: activeLayer.effect,
          strength: activeLayer.strength,
          solidColor: activeLayer.solidColor,
          x: Math.round(pt.x),
          y: Math.round(pt.y),
          width: 1,
          height: 1,
        };
        draftRegionRef.current = nextDraft;
        setDraftRegion(nextDraft);
      }
    },
    [
      activeLayer,
      activeTool,
      brushSizePct,
      clientToImageCoords,
      compareSplit,
      photo,
      selectedRegion,
      spaceHeld,
      t.effects,
      t.shapes,
      updateLoupePreview,
    ],
  );

  const handleStagePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (activePointersRef.current.has(e.pointerId)) {
        activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      // Live 2-finger pinch-zoom & pan
      if (activePointersRef.current.size >= 2 && pinchStateRef.current) {
        const pts = Array.from(activePointersRef.current.values());
        const dist = Math.max(10, Math.hypot(pts[1]!.x - pts[0]!.x, pts[1]!.y - pts[0]!.y));
        const midX = (pts[0]!.x + pts[1]!.x) / 2;
        const midY = (pts[0]!.y + pts[1]!.y) / 2;
        const st = pinchStateRef.current;
        setZoom(clampZoom(st.startZoom * (dist / st.startDist)));
        setPan({
          x: st.startPanX + (midX - st.startMidX),
          y: st.startPanY + (midY - st.startMidY),
        });
        return;
      }

      // Hand pan
      if (panDragRef.current) {
        setPan({
          x: panDragRef.current.startPanX + (e.clientX - panDragRef.current.startX),
          y: panDragRef.current.startPanY + (e.clientY - panDragRef.current.startY),
        });
        return;
      }

      // Move selected box/oval
      if (regionDragRef.current && regionDragRef.current.kind === 'move' && photo) {
        const pt = clientToImageCoords(e.clientX, e.clientY);
        if (!pt) return;
        const dx = pt.x - regionDragRef.current.startImgX;
        const dy = pt.y - regionDragRef.current.startImgY;
        const next = replaceRegionInLayers(
          currentEntry.layers,
          regionDragRef.current.regionId,
          () => moveRegionByDelta(regionDragRef.current!.origin, dx, dy, photo.width, photo.height),
        );
        liveLayersRef.current = next;
        setLiveLayersOverride(next);
        return;
      }

      // Active brush / box / oval draft
      if (!photo || !drawStartRef.current || activeTool === 'smart') return;
      const currentDraft = draftRegionRef.current;
      if (!currentDraft) return;
      const pt = clientToImageCoords(e.clientX, e.clientY);
      if (!pt) return;

      updateLoupePreview(pt.x, pt.y, pt.normX);

      if (currentDraft.shape === 'brush') {
        const prev = brushPointsRef.current[brushPointsRef.current.length - 1];
        if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 3) {
          brushPointsRef.current = [...brushPointsRef.current, { x: pt.x, y: pt.y }];
          const updated: RedactionRegion = { ...currentDraft, points: brushPointsRef.current };
          draftRegionRef.current = updated;
          setDraftRegion(updated);
        }
      } else {
        const bounds = normalizeBoxBounds(
          drawStartRef.current.x,
          drawStartRef.current.y,
          pt.x,
          pt.y,
          photo.width,
          photo.height,
        );
        const updated: RedactionRegion = { ...currentDraft, ...bounds };
        draftRegionRef.current = updated;
        setDraftRegion(updated);
      }
    },
    [activeTool, clientToImageCoords, currentEntry.layers, photo, updateLoupePreview],
  );

  const handleStagePointerUp = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      activePointersRef.current.delete(e.pointerId);
      safeReleasePointerCapture(e.currentTarget, e.pointerId);

      if (activePointersRef.current.size < 2) {
        pinchStateRef.current = null;
      }
      if (panDragRef.current) {
        panDragRef.current = null;
        return;
      }
      if (regionDragRef.current && regionDragRef.current.kind === 'move') {
        const rid = regionDragRef.current.regionId;
        regionDragRef.current = null;
        const committed = liveLayersRef.current;
        if (committed) {
          commitLayers(sc.history.moveMaskLabel, committed, activeLayer.id, rid);
        }
        return;
      }

      const start = drawStartRef.current;
      drawStartRef.current = null;
      setLoupeActive(false);
      if (!photo || !start) return;

      // 1. Smart AI Click (isolates face OR uneven object inside active Layer 1; falls back cleanly to Soft Brush!)
      if (activeTool === 'smart') {
        const screenDist = Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY);
        if (screenDist > 22) {
          // User dragged in Smart mode trying to mark an uneven spot -> auto-switch to Soft Brush smoothly!
          setActiveTool('brush');
          showToast(sc.smartFallbackToast, 'info');
          return;
        }
        const pt = clientToImageCoords(e.clientX, e.clientY);
        if (!pt) return;

        // If tapping an existing selectable box/oval -> select it to show resize handles
        const hit = findTopRegionAtPoint(pt.x, pt.y, visibleRegions);
        if (hit && (hit.shape === 'rect' || hit.shape === 'ellipse')) {
          selectRegionOnly(hit.id);
          return;
        }

        // Check AI-detected face target
        const coveredIds = new Set(visibleRegions.map((r) => r.sourceTargetId).filter(Boolean));
        const faceIdx = analysis.targets.findIndex(
          (tgt) => !coveredIds.has(tgt.id) && isPointNearTarget(pt.x, pt.y, tgt),
        );
        if (faceIdx >= 0) {
          const faceRegion = buildRegionFromFaceTarget(analysis.targets[faceIdx]!, faceIdx + 1);
          const next = appendRegionToLayer(currentEntry.layers, activeLayer.id, faceRegion);
          commitLayers(sc.history.smartMarkLabel, next, activeLayer.id, null);
          return;
        }

        // Non-face uneven object isolation — reject huge background floods!
        const isolated = isolateObjectAtClick(photo.image, pt.x, pt.y);
        const areaRatio = isolated
          ? (isolated.width * isolated.height) / Math.max(1, photo.width * photo.height)
          : 1;
        if (isolated && isolated.width >= 14 && isolated.height >= 14 && areaRatio <= 0.42) {
          const objRegion: RedactionRegion = {
            id: makeId('smart'),
            label: `${t.effects[activeLayer.effect]} ${t.shapes.bitmap}`,
            shape: 'bitmap',
            effect: activeLayer.effect,
            strength: activeLayer.strength,
            solidColor: activeLayer.solidColor,
            x: isolated.x,
            y: isolated.y,
            width: isolated.width,
            height: isolated.height,
            maskBitmap: isolated.maskBitmap,
          };
          const next = appendRegionToLayer(currentEntry.layers, activeLayer.id, objRegion);
          commitLayers(sc.history.smartMarkLabel, next, activeLayer.id, null);
        } else {
          // Could not isolate tightly -> gracefully switch to Soft Brush for effortless painting!
          setActiveTool('brush');
          showToast(sc.smartFallbackToast, 'info');
        }
        return;
      }

      // 2. Manual Brush / Box / Oval — ALWAYS appends into active Layer!
      const currentDraft = draftRegionRef.current;
      draftRegionRef.current = null;
      brushPointsRef.current = [];
      setDraftRegion(null);
      if (!currentDraft) return;

      const dragScreenDist = Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY);

      if (currentDraft.shape === 'brush') {
        const next = appendRegionToLayer(currentEntry.layers, activeLayer.id, currentDraft);
        commitLayers(sc.history.brushStrokeLabel, next, activeLayer.id, null);
      } else if (currentDraft.width >= 12 && currentDraft.height >= 12 && dragScreenDist >= 6) {
        const next = appendRegionToLayer(currentEntry.layers, activeLayer.id, currentDraft);
        const label =
          currentDraft.shape === 'ellipse' ? sc.history.ovalMaskLabel : sc.history.boxMaskLabel;
        commitLayers(label, next, activeLayer.id, currentDraft.id);
      } else {
        const hit = findTopRegionAtPoint(start.x, start.y, visibleRegions);
        selectRegionOnly(hit && (hit.shape === 'rect' || hit.shape === 'ellipse') ? hit.id : null);
      }
    },
    [
      activeLayer,
      activeTool,
      analysis.targets,
      buildRegionFromFaceTarget,
      clientToImageCoords,
      commitLayers,
      currentEntry.layers,
      photo,
      sc.history,
      sc.smartFallbackToast,
      selectRegionOnly,
      t.effects,
      t.shapes.bitmap,
      visibleRegions,
    ],
  );

  // Desktop mouse wheel smooth zoom
  const handleWheelZoom = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (!photo || compareSplit) return;
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      setZoom((z) => clampZoom(Number((z * factor).toFixed(2))));
    },
    [compareSplit, photo],
  );

  // Keyboard shortcuts
  useEffect(() => {
    if (!photo || !isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableElement(e.target)) return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
        return;
      }
      if (
        (mod && e.key.toLowerCase() === 'y') ||
        (mod && e.shiftKey && e.key.toLowerCase() === 'z')
      ) {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (e.code === 'Space' && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        setSpaceHeld(true);
        setPeekOriginal(true);
        return;
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedRegionId) {
        e.preventDefault();
        handleRemoveSelectedRegion();
        return;
      }
      if (e.key === 'Escape') {
        if (panelOpen) setPanelOpen(false);
        else setIsFullscreen(false);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        setSpaceHeld(false);
        setPeekOriginal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [
    handleRedo,
    handleRemoveSelectedRegion,
    handleUndo,
    isFullscreen,
    panelOpen,
    photo,
    selectedRegionId,
  ]);

  const handleExport = useCallback(async () => {
    if (!photo || exporting) return;
    setExporting(true);
    setError(null);
    try {
      const quality = exportFormat === 'image/png' ? 1 : 0.92;
      const res = await exportRedactedImage({
        sourceImage: photo.image,
        regions: visibleRegions,
        originalFileName: photo.file.name,
        inputBytes: photo.file.size,
        format: exportFormat,
        quality,
      });
      setExportResult(res);
      setExportPreviewUrl(URL.createObjectURL(res.blob));
      triggerBlobDownload(res.blob, res.fileName);
      showToast(t.toastExported, 'success');
      setIsFullscreen(false); // Return smoothly to page showing side-by-side result card!
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errorTitle);
    } finally {
      setExporting(false);
    }
  }, [exportFormat, exporting, photo, t.errorTitle, t.toastExported, visibleRegions]);

  const resetPhoto = useCallback(() => {
    analysisAbortRef.current?.abort();
    setPhoto(null);
    setIsFullscreen(false);
    setHistory(createInitialLayerHistory(sc.history.originalLabel, `${sc.layers.layerPrefix} 1`));
    setDraftRegion(null);
    draftRegionRef.current = null;
    setLiveLayersOverride(null);
    setAnalysis(IDLE_ANALYSIS);
    setExportResult(null);
    setExportPreviewUrl(null);
    setCompareSplit(false);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setError(null);
  }, [sc.history.originalLabel, sc.layers.layerPrefix]);

  const toggleStudioTheme = useCallback(() => {
    setStudioTheme((prev) => {
      const next: StudioTheme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STUDIO_THEME_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const showBoxHandles =
    Boolean(selectedRegion) &&
    (selectedRegion?.shape === 'rect' || selectedRegion?.shape === 'ellipse') &&
    !peekOriginal &&
    !compareSplit &&
    activeTool !== 'hand';

  const onDropzoneDragOver = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!loading) {
      e.dataTransfer.dropEffect = 'copy';
      setDraggingFile(true);
    }
  };
  const onDropzoneDragLeave = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDraggingFile(false);
  };
  const onDropzoneDrop = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setDraggingFile(false);
    if (!loading && e.dataTransfer.files.length > 0) {
      void handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-8">
      {/* 1. Upload Dropzone OR Compact Inline Preview (when closed from Fullscreen) */}
      <div
        data-studio-theme={studioTheme}
        data-testid="blur-studio-shell"
        className={`blur-studio-shell overflow-hidden border ${
          isFullscreen && photo ? 'blur-studio-fullscreen' : 'rounded-2xl'
        }`}
      >
        {/* A. Empty State (before photo uploaded) */}
        {!photo ? (
          <>
            <div className="studio-bar flex items-center justify-between gap-2 border-b px-4 py-2.5">
              <p className="text-xs font-semibold tracking-wide text-[var(--studio-text)]">
                AHADEX Blur Studio
              </p>
              <button
                type="button"
                data-testid="blur-theme-toggle"
                onClick={toggleStudioTheme}
                aria-pressed={studioTheme === 'light'}
                className="studio-card flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold text-[var(--studio-text)]"
              >
                {studioTheme === 'dark' ? sc.toolbar.lightStudio : sc.toolbar.darkStudio}
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <div className="mx-auto max-w-2xl space-y-4">
                <button
                  type="button"
                  disabled={loading || sampleLoading}
                  data-dragging={draggingFile ? 'true' : 'false'}
                  aria-describedby={dropHintId}
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={onDropzoneDragOver}
                  onDragLeave={onDropzoneDragLeave}
                  onDrop={onDropzoneDrop}
                  className="blur-studio-dropzone flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-12 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent-ink)]">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 16V4m0 0L7 9m5-5l5 5M4 20h16"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <p className="text-base font-bold text-[var(--studio-text)]">
                    {fileUi.dropSingle}
                  </p>
                  <p id={dropHintId} className="studio-text-muted max-w-md text-xs leading-relaxed">
                    {t.dropzoneHint}
                  </p>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept={ACCEPT}
                  aria-label={fileUi.chooseSingleAria}
                  disabled={loading || sampleLoading}
                  onChange={(e) => {
                    const files = e.currentTarget.files;
                    if (files && files.length > 0) void handleFiles(Array.from(files));
                    e.currentTarget.value = '';
                  }}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="studio-card flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3">
                  <p className="studio-text-muted text-xs leading-relaxed">{sc.sampleHint}</p>
                  <button
                    type="button"
                    data-testid="blur-try-sample-btn"
                    onClick={handleLoadSample}
                    disabled={sampleLoading || loading}
                    className="studio-primary-btn min-h-[40px] shrink-0 rounded-lg px-4 text-xs font-bold transition-transform active:scale-[0.98] disabled:opacity-60 whitespace-nowrap"
                  >
                    {sc.trySampleButton}
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : !isFullscreen ? (
          /* B. Compact Page Preview Card (when user pressed × Close to return to page) */
          <div className="space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--studio-text)]" dir="ltr">
                  {photo.file.name}
                </p>
                <p className="studio-text-subtle text-xs tabular-nums" dir="ltr">
                  {photo.width}×{photo.height} px · {sc.layers.strokesCount(totalMarks)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="blur-reopen-fullscreen"
                  onClick={() => setIsFullscreen(true)}
                  className="studio-primary-btn min-h-[40px] rounded-lg px-4 text-xs font-bold"
                >
                  {sc.openFullscreen}
                </button>
                <button
                  type="button"
                  onClick={resetPhoto}
                  className="studio-card min-h-[40px] rounded-lg border px-3 text-xs font-semibold text-[var(--studio-text)]"
                >
                  {t.changePhotoButton}
                </button>
                <button
                  type="button"
                  onClick={handleExport}
                  disabled={exporting}
                  className="studio-card min-h-[40px] rounded-lg border border-[var(--studio-border-strong)] px-3.5 text-xs font-semibold text-[var(--studio-accent-ink)]"
                >
                  {exporting ? sc.toolbar.exporting : sc.toolbar.export}
                </button>
              </div>
            </div>

            <div className="blur-photo-canvas-stage flex max-h-[420px] items-center justify-center overflow-hidden rounded-xl border border-[var(--studio-border)] p-3">
              <canvas
                ref={inlinePreviewCanvasRef}
                onClick={() => setIsFullscreen(true)}
                className="block max-h-[380px] w-auto max-w-full cursor-pointer rounded shadow-lg"
              />
            </div>

            {/* Side-by-Side Export Result Card */}
            {exportResult && exportPreviewUrl && (
              <div
                data-testid="blur-export-result"
                className="studio-card rounded-xl border border-[var(--studio-border-strong)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--studio-text)]">
                      {t.exportedHeading}
                    </h3>
                    <p className="studio-text-muted mt-0.5 text-xs">{sc.result.compareNote}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsFullscreen(true)}
                      className="studio-card min-h-[38px] rounded-lg border px-3 text-xs font-semibold text-[var(--studio-text)]"
                    >
                      {sc.result.editAgain}
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerBlobDownload(exportResult.blob, exportResult.fileName)}
                      className="studio-primary-btn min-h-[38px] rounded-lg px-4 text-xs font-bold"
                    >
                      {t.downloadAgainButton}
                    </button>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <figure className="overflow-hidden rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)]">
                    <img
                      src={photo.objectUrl}
                      alt={sc.result.beforeLabel}
                      className="h-40 w-full object-contain"
                    />
                    <figcaption className="studio-text-muted border-t border-[var(--studio-border)] px-3 py-1.5 text-[11px] font-semibold">
                      {sc.result.beforeLabel}
                    </figcaption>
                  </figure>
                  <figure className="overflow-hidden rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-bg)]">
                    <img
                      src={exportPreviewUrl}
                      alt={sc.result.afterLabel}
                      className="h-40 w-full object-contain"
                    />
                    <figcaption className="flex items-center justify-between border-t border-[var(--studio-border)] px-3 py-1.5 text-[11px] font-semibold text-[var(--studio-accent-ink)]">
                      <span>{sc.result.afterLabel}</span>
                      <span className="font-mono tabular-nums" dir="ltr">
                        {formatFileBytes(exportResult.outputBytes)} · {exportResult.regionCount}
                      </span>
                    </figcaption>
                  </figure>
                </div>

                <div className="mt-4">
                  <ToolNextWorkflow links={t.nextWorkflowLinks} />
                </div>
              </div>
            )}
          </div>
        ) : (
          /* C. TRUE FULLSCREEN PHOTOSHOP-STYLE STUDIO (Mobile & Desktop) */
          <div data-testid="blur-fullscreen-studio" className="flex h-full min-h-0 flex-col">
            {/* TOP SLIM BAR: × Close | Undo | Redo | Compare | Tips | Theme | Export */}
            <header className="studio-bar flex shrink-0 items-center justify-between gap-1.5 border-b px-2.5 py-2 sm:px-4">
              <div className="flex min-w-0 items-center gap-2">
                <button
                  type="button"
                  data-testid="blur-fullscreen-close"
                  onClick={() => setIsFullscreen(false)}
                  aria-label={sc.closeFullscreen}
                  title={sc.closeFullscreen}
                  className="studio-card flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-base font-bold text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]"
                >
                  ×
                </button>
                <div className="hidden min-w-0 sm:block">
                  <p className="truncate text-xs font-semibold text-[var(--studio-text)]" dir="ltr">
                    {photo.file.name}
                  </p>
                  <p className="studio-text-subtle text-[10px] tabular-nums" dir="ltr">
                    {photo.width}×{photo.height} · {activeLayer.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-1.5">
                <button
                  type="button"
                  data-testid="studio-undo-btn"
                  onClick={handleUndo}
                  disabled={!canUndo}
                  aria-label={sc.toolbar.undo}
                  title={`${sc.toolbar.undo} (Ctrl+Z)`}
                  className="studio-card flex h-9 items-center justify-center gap-1 rounded-lg border px-2 text-xs font-semibold text-[var(--studio-text)] disabled:opacity-40 sm:px-2.5"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 010 11H11"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="hidden md:inline">{sc.toolbar.undo}</span>
                </button>
                <button
                  type="button"
                  data-testid="studio-redo-btn"
                  onClick={handleRedo}
                  disabled={!canRedo}
                  aria-label={sc.toolbar.redo}
                  title={`${sc.toolbar.redo} (Ctrl+Y)`}
                  className="studio-card flex h-9 items-center justify-center gap-1 rounded-lg border px-2 text-xs font-semibold text-[var(--studio-text)] disabled:opacity-40 sm:px-2.5"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 000 11H13"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="hidden md:inline">{sc.toolbar.redo}</span>
                </button>

                <button
                  type="button"
                  data-testid="blur-compare-toggle"
                  onClick={() => setCompareSplit((v) => !v)}
                  disabled={visibleRegions.length === 0}
                  aria-pressed={compareSplit}
                  className={`flex h-9 items-center rounded-lg border px-2 text-[11px] font-semibold whitespace-nowrap disabled:opacity-40 sm:px-2.5 sm:text-xs ${
                    compareSplit ? 'studio-active-tab' : 'studio-card text-[var(--studio-text)]'
                  }`}
                >
                  {compareSplit ? sc.toolbar.compareOff : sc.toolbar.compare}
                </button>

                <div ref={tipsRef} className="relative hidden sm:block">
                  <button
                    type="button"
                    data-testid="blur-tips-toggle"
                    aria-expanded={showTips}
                    aria-label={sc.toolbar.tips}
                    onClick={() => setShowTips((v) => !v)}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-semibold ${
                      showTips ? 'studio-active-tab' : 'studio-card text-[var(--studio-text)]'
                    }`}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
                      <path
                        d="M12 16v-4M12 8h.01"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                  {showTips && (
                    <div
                      role="dialog"
                      aria-label={sc.tips.heading}
                      className="blur-studio-pop blur-studio-float-panel absolute end-0 top-11 z-40 w-72 rounded-xl border p-3.5 shadow-2xl"
                    >
                      <p className="text-xs font-bold text-[var(--studio-text)]">
                        {sc.tips.heading}
                      </p>
                      <ul className="mt-2.5 space-y-2 text-[11px] leading-relaxed">
                        {sc.tips.items.map((item) => (
                          <li key={item.keyLabel} className="studio-text-muted">
                            <span className="me-1.5 inline-block rounded border border-[var(--studio-border)] bg-[var(--studio-bg)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--studio-accent-ink)]">
                              {item.keyLabel}
                            </span>
                            {item.text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  data-testid="blur-theme-toggle"
                  onClick={toggleStudioTheme}
                  aria-label={
                    studioTheme === 'dark' ? sc.toolbar.lightStudio : sc.toolbar.darkStudio
                  }
                  className="studio-card flex h-9 w-9 items-center justify-center rounded-lg border text-xs font-semibold text-[var(--studio-text)]"
                >
                  {studioTheme === 'dark' ? '☀' : '☾'}
                </button>

                <button
                  type="button"
                  data-testid="blur-export-btn"
                  onClick={handleExport}
                  disabled={exporting}
                  className="studio-primary-btn inline-flex h-9 items-center rounded-lg px-3 text-xs font-bold whitespace-nowrap disabled:opacity-60 sm:px-4"
                >
                  {exporting ? sc.toolbar.exporting : sc.toolbar.export}
                </button>
              </div>
            </header>

            {/* CENTER FULLSCREEN CANVAS STAGE */}
            <div
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              onWheel={handleWheelZoom}
              className="blur-photo-canvas-stage relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-2 sm:p-5 touch-none select-none"
            >
              {/* Floating AI Quick Face Blur chip (appears only when AI detected faces) */}
              {analysis.faceCount > 0 && !compareSplit && (
                <button
                  type="button"
                  onClick={handleBlurAllFaces}
                  className="studio-primary-btn absolute start-3 top-3 z-30 min-h-[34px] rounded-full px-3.5 text-[11px] font-bold shadow-lg"
                >
                  {sc.faceQuickBlur(analysis.faceCount)}
                </button>
              )}

              {/* Floating Minimizable History & Layers Badge / Panel */}
              <FloatingHistoryPanel
                open={panelOpen}
                onToggleOpen={setPanelOpen}
                activeTab={panelTab}
                onTabChange={setPanelTab}
                layers={layers}
                activeLayerId={activeLayer.id}
                onSelectLayer={handleSelectLayer}
                onToggleLayerVisibility={handleToggleLayerVisibility}
                onAddLayer={handleAddLayer}
                onDeleteLayer={handleDeleteLayer}
                history={history}
                onJumpHistory={handleJumpHistory}
                onClearAll={handleClearAll}
                effectLabels={t.effects}
                copy={sc}
              />

              {/* Centered Photo Canvas with GPU Pinch-Zoom + Pan + Corner Resize Handles */}
              {compareSplit ? (
                <StudioBeforeAfter
                  sourceImage={photo.image}
                  originalUrl={photo.objectUrl}
                  regions={visibleRegions}
                  splitPercent={splitPercent}
                  onSplitChange={setSplitPercent}
                  copy={sc.compare}
                  maxHeightClass="max-h-[72dvh]"
                />
              ) : (
                <div
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transformOrigin: 'center center',
                  }}
                  className="relative inline-block max-h-full max-w-full will-change-transform"
                >
                  <canvas
                    ref={canvasRef}
                    data-testid="blur-photo-canvas"
                    aria-label={t.canvasAria}
                    className={`block max-h-[70dvh] w-auto max-w-[94vw] rounded shadow-2xl sm:max-w-[88vw] ${
                      activeTool === 'hand' || spaceHeld
                        ? 'cursor-grab active:cursor-grabbing'
                        : activeTool === 'smart'
                          ? 'cursor-pointer'
                          : 'cursor-crosshair'
                    }`}
                  />

                  {/* Crisp 4-Corner Photoshop Resize Handles on selected Box / Oval */}
                  {showBoxHandles && selectedRegion && (
                    <div
                      aria-label="Selection resize handles"
                      className="pointer-events-none absolute inset-0"
                    >
                      {(['nw', 'ne', 'sw', 'se'] as const).map((corner) => {
                        const leftPct =
                          corner === 'nw' || corner === 'sw'
                            ? (selectedRegion.x / photo.width) * 100
                            : ((selectedRegion.x + selectedRegion.width) / photo.width) * 100;
                        const topPct =
                          corner === 'nw' || corner === 'ne'
                            ? (selectedRegion.y / photo.height) * 100
                            : ((selectedRegion.y + selectedRegion.height) / photo.height) * 100;
                        const cursor =
                          corner === 'nw' || corner === 'se'
                            ? 'cursor-nwse-resize'
                            : 'cursor-nesw-resize';
                        return (
                          <button
                            key={corner}
                            type="button"
                            data-testid={`resize-handle-${corner}`}
                            aria-label={`Resize ${corner}`}
                            onPointerDown={(e) => startResizeHandle(corner, selectedRegion, e)}
                            onPointerMove={onResizeHandleMove}
                            onPointerUp={onResizeHandleUp}
                            onPointerCancel={onResizeHandleUp}
                            style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                            className={`blur-resize-handle pointer-events-auto ${cursor}`}
                          />
                        );
                      })}
                      {/* Quick Delete chip above selected box/oval */}
                      <button
                        type="button"
                        onClick={handleRemoveSelectedRegion}
                        aria-label={sc.layers.deleteMaskLabel}
                        style={{
                          left: `${((selectedRegion.x + selectedRegion.width / 2) / photo.width) * 100}%`,
                          top: `${Math.max(4, (selectedRegion.y / photo.height) * 100 - 4)}%`,
                        }}
                        className="pointer-events-auto absolute -translate-x-1/2 -translate-y-full rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-lg"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Live 2.4x Floating Touch Magnifier Loupe */}
              <div
                aria-hidden="true"
                data-testid="blur-loupe-overlay"
                data-loupe-active={loupeActive ? 'true' : 'false'}
                className={`pointer-events-none absolute top-14 z-30 transition-opacity ${
                  loupeSide === 'left' ? 'start-3' : 'end-3'
                } ${loupeActive ? 'opacity-100' : 'opacity-0'}`}
              >
                <canvas
                  ref={loupeCanvasRef}
                  width={104}
                  height={104}
                  className="h-[104px] w-[104px] rounded-full border-2 border-white bg-white shadow-2xl"
                />
              </div>

              {/* Compact Bottom-Start Zoom Readout & Reset */}
              {!compareSplit && (
                <div
                  dir="ltr"
                  className="blur-studio-float-badge absolute bottom-3 start-3 z-20 flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-semibold"
                >
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => clampZoom(Number((z - 0.25).toFixed(2))))}
                    className="h-6 w-6 rounded-full hover:bg-white/15"
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={handleResetView}
                    title={sc.toolbar.resetZoom}
                    className="min-w-[44px] font-mono text-[10px] tabular-nums"
                  >
                    {Math.round(zoom * 100)}%
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => clampZoom(Number((z + 0.25).toFixed(2))))}
                    className="h-6 w-6 rounded-full hover:bg-white/15"
                  >
                    +
                  </button>
                </div>
              )}

              {/* Subtle bottom-end status hint (auto hides on compare/small phone) */}
              {!compareSplit && (
                <p className="studio-text-subtle pointer-events-none absolute bottom-3.5 end-3 hidden text-[10px] font-medium md:block">
                  {analysis.status === 'analyzing' ? t.smartStatusAnalyzing : sc.zoomHint}
                </p>
              )}
            </div>

            {/* BOTTOM PHOTOSHOP TOOL & BLUR PERCENTAGE DOCK */}
            <footer className="studio-bar shrink-0 border-t px-2.5 py-2 sm:px-4 sm:py-2.5">
              <div className="mx-auto flex max-w-5xl flex-col gap-2">
                {/* Row 1: Blur % Slider + Quick Presets + Effect Switch + Brush Size */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {/* Effect switch: Blur | Pixelate | Solid */}
                  <div className="flex items-center gap-1 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] p-0.5">
                    {(['blur', 'pixelate', 'solid'] as const).map((eff) => (
                      <button
                        key={eff}
                        type="button"
                        aria-pressed={activeLayer.effect === eff}
                        onClick={() => handleActiveLayerEffect(eff)}
                        className={`min-h-[30px] rounded-md px-2 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                          activeLayer.effect === eff
                            ? 'studio-active-tab border'
                            : 'studio-text-subtle border border-transparent hover:text-[var(--studio-text)]'
                        }`}
                      >
                        {t.effects[eff]}
                      </button>
                    ))}
                  </div>

                  {/* Blur % Presets & Slider (or Solid swatches) */}
                  {activeLayer.effect === 'solid' ? (
                    <div className="flex items-center gap-2">
                      {SOLID_SWATCHES.map((swatch) => (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => handleActiveLayerSolidColor(swatch.hex)}
                          aria-label={`${swatch.label} ${swatch.hex}`}
                          aria-pressed={activeLayer.solidColor === swatch.hex}
                          className={`h-7 w-7 rounded-md border-2 ${swatch.bgClass} ${
                            activeLayer.solidColor === swatch.hex
                              ? 'scale-110 border-sky-400'
                              : 'border-slate-500/50'
                          }`}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
                      <div className="hidden items-center gap-1 sm:flex">
                        {sc.blurPresets.map((preset) => (
                          <button
                            key={preset.value}
                            type="button"
                            data-testid={`blur-preset-${preset.value}`}
                            onClick={() => handleActiveLayerStrengthLive(preset.value, true)}
                            aria-pressed={activeLayer.strength === preset.value}
                            className={`min-h-[28px] rounded-md border px-2 text-[10px] font-semibold whitespace-nowrap ${
                              activeLayer.strength === preset.value
                                ? 'studio-active-tab'
                                : 'studio-card studio-text-muted'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                      <div className="flex min-w-[140px] flex-1 items-center gap-2 sm:max-w-[200px]">
                        <label htmlFor={blurStrengthId} className="sr-only">
                          {t.strengthLabel}
                        </label>
                        <input
                          id={blurStrengthId}
                          type="range"
                          data-testid="blur-percent-slider"
                          min={5}
                          max={100}
                          step={1}
                          value={activeLayer.strength}
                          onChange={(e) =>
                            handleActiveLayerStrengthLive(Number(e.target.value), false)
                          }
                          onPointerUp={(e) =>
                            handleActiveLayerStrengthLive(
                              Number((e.target as HTMLInputElement).value),
                              true,
                            )
                          }
                          className="blur-studio-range h-1.5 flex-1 cursor-pointer"
                        />
                        <span
                          className="min-w-[34px] text-end font-mono text-[11px] font-bold text-[var(--studio-accent-ink)] tabular-nums"
                          dir="ltr"
                        >
                          {activeLayer.strength}%
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Brush Size (when painting in Brush mode) */}
                  {activeTool === 'brush' && (
                    <div className="flex items-center gap-1.5">
                      <label
                        htmlFor={brushSizeId}
                        className="studio-text-subtle text-[10px] font-semibold whitespace-nowrap"
                      >
                        {t.brushSizeLabel}
                      </label>
                      <input
                        id={brushSizeId}
                        type="range"
                        min={10}
                        max={90}
                        step={2}
                        value={brushSizePct}
                        onChange={(e) => setBrushSizePct(Number(e.target.value))}
                        className="blur-studio-range h-1.5 w-20 cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                {/* Row 2: Tools Strip (Smart · Brush · Box · Oval · Move · + Layer · Format) */}
                <div className="blur-no-scrollbar flex items-center justify-between gap-1 overflow-x-auto sm:gap-1.5">
                  <div className="flex items-center gap-1 sm:gap-1.5">
                    {(
                      [
                        { id: 'smart', label: sc.tools.smart },
                        { id: 'brush', label: sc.tools.brush },
                        { id: 'box', label: sc.tools.box },
                        { id: 'oval', label: sc.tools.oval },
                        { id: 'hand', label: sc.tools.hand },
                      ] as const
                    ).map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        data-testid={`studio-tool-${tool.id}`}
                        aria-pressed={activeTool === tool.id}
                        onClick={() => {
                          setActiveTool(tool.id);
                          setCompareSplit(false);
                        }}
                        className={`flex min-h-[36px] shrink-0 items-center justify-center rounded-lg border px-2.5 text-[11px] font-semibold transition-colors whitespace-nowrap sm:min-h-[38px] sm:px-3 sm:text-xs ${
                          activeTool === tool.id
                            ? 'studio-active-tab shadow-2xs'
                            : 'studio-card text-[var(--studio-text)]'
                        }`}
                      >
                        {tool.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 sm:gap-1.5">
                    <button
                      type="button"
                      data-testid="studio-add-layer-btn"
                      onClick={handleAddLayer}
                      className="studio-card flex min-h-[36px] shrink-0 items-center rounded-lg border border-[var(--studio-border-strong)] px-2.5 text-[11px] font-bold text-[var(--studio-accent-ink)] whitespace-nowrap hover:bg-[var(--studio-accent-soft)] sm:min-h-[38px] sm:px-3 sm:text-xs"
                    >
                      {sc.tools.addLayer}
                    </button>

                    <label htmlFor={exportFormatId} className="sr-only">
                      {t.formatLabel}
                    </label>
                    <select
                      id={exportFormatId}
                      value={exportFormat}
                      onChange={(e) => setExportFormat(e.target.value as BlurExportFormat)}
                      className="hidden h-[38px] rounded-lg border border-[var(--studio-border)] bg-[var(--studio-bg)] px-2 text-[11px] font-semibold text-[var(--studio-text)] sm:block"
                    >
                      <option value="image/png">PNG</option>
                      <option value="image/jpeg">JPEG</option>
                      <option value="image/webp">WebP</option>
                    </select>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        )}

        {error && (
          <div className="border-t border-[var(--studio-border)] p-4">
            <ErrorMessage title={t.errorTitle} message={error} />
          </div>
        )}
      </div>
    </div>
  );
}
