/**
 * Interactive Privacy Photo Blur & Redact Studio:
 *   1) Smart AI Click mode (default): automatically analyzes loaded photos with
 *      BlazeFace (460 KB) + MediaPipe Face Mesh (2.35 MB) locally in browser WASM,
 *      outlines faces (excluding hair/background), and isolates any tapped non-face
 *      object/plate via edge-aware geodesic segmentation—never random click-stamping.
 *   2) Manual Draw (Photoshop Studio) mode: precision Box, Oval, and Brush tools with
 *      100%/150%/200% zoom, drag thresholds, and a live 2.4x floating Touch Magnifier Loupe.
 *   3) Selected Mask Quick Inspector: edit effect, size (-/+), nudge, or delete cleanly.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import Dropzone from '../../components/ui/Dropzone';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { showToast } from '../../components/ui/Toast';
import { useLocale } from '../../i18n/context';
import {
  formatLocalizedPolicyViolations,
  interpolateTemplate,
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
  scalePolygonFromCentroid,
  validateImageMagicBytes,
} from './engine';
import { BLUR_PHOTO_TRANSLATIONS } from './translations';
import {
  BlurPhotoError,
  formatFileBytes,
  MAX_CANVAS_PIXELS,
  type BlurExportFormat,
  type BlurExportResult,
  type BrushPoint,
  type DetectedTarget,
  type InteractionMode,
  type PhotoAnalysisSummary,
  type RedactionEffect,
  type RedactionRegion,
  type RedactionShape,
} from './types';

interface LoadedPhoto {
  readonly file: File;
  readonly objectUrl: string;
  readonly image: HTMLImageElement;
  readonly width: number;
  readonly height: number;
}

type ZoomLevel = 1 | 1.5 | 2;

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

export default function Tool() {
  const { locale } = useLocale();
  const t = BLUR_PHOTO_TRANSLATIONS[locale].tool;

  const [photo, setPhoto] = useState<LoadedPhoto | null>(null);
  const [regions, setRegions] = useState<RedactionRegion[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftRegion, setDraftRegion] = useState<RedactionRegion | null>(null);

  const [mode, setMode] = useState<InteractionMode>('smart-click');
  const [shape, setShape] = useState<RedactionShape>('rect');
  const [effect, setEffect] = useState<RedactionEffect>('blur');
  const [strength, setStrength] = useState<number>(65);
  const [brushRadius, setBrushRadius] = useState<number>(28);
  const [solidColor, setSolidColor] = useState<string>('#0f172a');
  const [exportFormat, setExportFormat] = useState<BlurExportFormat>('image/png');
  const [zoom, setZoom] = useState<ZoomLevel>(1);

  const [analysis, setAnalysis] = useState<PhotoAnalysisSummary>(IDLE_ANALYSIS);
  const [compareOriginal, setCompareOriginal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoNotice, setInfoNotice] = useState<string | null>(null);
  const [exportResult, setExportResult] = useState<BlurExportResult | null>(null);
  const [exportPreviewUrl, setExportPreviewUrl] = useState<string | null>(null);

  const [loupeActive, setLoupeActive] = useState(false);
  const [loupeSide, setLoupeSide] = useState<'left' | 'right'>('right');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loupeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; clientX: number; clientY: number } | null>(
    null,
  );
  const draftRegionRef = useRef<RedactionRegion | null>(null);
  const brushPointsRef = useRef<BrushPoint[]>([]);
  const analysisAbortRef = useRef<AbortController | null>(null);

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

  const activeRegions = useMemo(
    () => (draftRegion ? [...regions, draftRegion] : regions),
    [draftRegion, regions],
  );

  const selectedRegion = useMemo(
    () => regions.find((r) => r.id === selectedId) ?? null,
    [regions, selectedId],
  );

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

  // Redraw canvas cleanly whenever photo, regions, detected targets, selection, or compare mode changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !photo) return;
    try {
      drawRedactedImageToCanvas(
        canvas,
        photo.image,
        compareOriginal ? [] : activeRegions,
        selectedId,
        !compareOriginal,
        mode === 'smart-click' && !compareOriginal ? analysis.targets : [],
        t.faceTagLabel,
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : t.errorTitle;
      queueMicrotask(() => setError(message));
    }
  }, [
    activeRegions,
    analysis.targets,
    compareOriginal,
    mode,
    photo,
    selectedId,
    t.errorTitle,
    t.faceTagLabel,
  ]);

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      setError(null);
      setInfoNotice(null);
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
        setRegions([]);
        setSelectedId(null);
        setDraftRegion(null);
        draftRegionRef.current = null;
        setExportResult(null);
        setExportPreviewUrl(null);
        setCompareOriginal(false);
        setZoom(1);
        setMode('smart-click');

        void runLocalAiAnalysis(img);
      } catch (err) {
        if (pendingObjectUrl) {
          URL.revokeObjectURL(pendingObjectUrl);
        }
        setError(err instanceof Error ? err.message : t.errorTitle);
      } finally {
        setLoading(false);
      }
    },
    [locale, runLocalAiAnalysis, t.errorTitle],
  );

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

  const makeNewRegionId = () => `mask-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const buildRegionFromFaceTarget = useCallback(
    (target: DetectedTarget, idx: number): RedactionRegion => {
      if (target.faceOval && target.faceOval.length >= 3 && photo) {
        const bounds = polygonBoundingBox(target.faceOval, photo.width, photo.height);
        return {
          id: `${makeNewRegionId()}-f${idx}`,
          label: `${t.effects[effect]} ${t.shapes.polygon}`,
          shape: 'polygon',
          effect,
          strength,
          solidColor,
          x: bounds.x,
          y: bounds.y,
          width: bounds.width,
          height: bounds.height,
          points: target.faceOval,
          sourceTargetId: target.id,
        };
      }
      return {
        id: `${makeNewRegionId()}-f${idx}`,
        label: `${t.effects[effect]} ${t.shapes.ellipse}`,
        shape: 'ellipse',
        effect,
        strength,
        solidColor,
        x: target.x,
        y: target.y,
        width: target.width,
        height: target.height,
        sourceTargetId: target.id,
      };
    },
    [effect, photo, solidColor, strength, t.effects, t.shapes.ellipse, t.shapes.polygon],
  );

  const updateLoupePreview = useCallback((imgX: number, imgY: number, normX: number) => {
    const mainCanvas = canvasRef.current;
    const loupeCanvas = loupeCanvasRef.current;
    if (!mainCanvas || !loupeCanvas) return;
    setLoupeSide(normX > 0.5 ? 'left' : 'right');
    drawMagnifierLoupe(loupeCanvas, mainCanvas, imgX, imgY, 2.4);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!photo) return;
      const pt = clientToImageCoords(e.clientX, e.clientY);
      if (!pt) return;

      e.currentTarget.setPointerCapture(e.pointerId);
      setInfoNotice(null);
      setExportResult(null);

      dragStartRef.current = { x: pt.x, y: pt.y, clientX: e.clientX, clientY: e.clientY };

      if (mode === 'smart-click') {
        // Wait for clean tap release on pointerup so accidental pans/scrolls never blur blindly
        return;
      }

      setLoupeActive(true);
      updateLoupePreview(pt.x, pt.y, pt.normX);

      const scaledBrush = Math.max(
        8,
        Math.round((brushRadius / 100) * Math.max(photo.width, photo.height) * 0.08),
      );

      if (shape === 'brush') {
        brushPointsRef.current = [{ x: pt.x, y: pt.y }];
        const nextDraft: RedactionRegion = {
          id: makeNewRegionId(),
          label: `${t.effects[effect]} ${t.shapes.brush}`,
          shape: 'brush',
          effect,
          strength,
          solidColor,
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
        const manualShape = shape === 'ellipse' ? 'ellipse' : 'rect';
        const nextDraft: RedactionRegion = {
          id: makeNewRegionId(),
          label: `${t.effects[effect]} ${t.shapes[manualShape]}`,
          shape: manualShape,
          effect,
          strength,
          solidColor,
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
      brushRadius,
      clientToImageCoords,
      effect,
      mode,
      photo,
      shape,
      solidColor,
      strength,
      t.effects,
      t.shapes,
      updateLoupePreview,
    ],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!photo || !dragStartRef.current) return;
      if (mode === 'smart-click') return;

      const currentDraft = draftRegionRef.current;
      if (!currentDraft) return;
      const pt = clientToImageCoords(e.clientX, e.clientY);
      if (!pt) return;

      updateLoupePreview(pt.x, pt.y, pt.normX);

      if (currentDraft.shape === 'brush') {
        const prev = brushPointsRef.current[brushPointsRef.current.length - 1];
        if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 3) {
          brushPointsRef.current = [...brushPointsRef.current, { x: pt.x, y: pt.y }];
          const updated: RedactionRegion = {
            ...currentDraft,
            points: brushPointsRef.current,
          };
          draftRegionRef.current = updated;
          setDraftRegion(updated);
        }
      } else {
        const bounds = normalizeBoxBounds(
          dragStartRef.current.x,
          dragStartRef.current.y,
          pt.x,
          pt.y,
          photo.width,
          photo.height,
        );
        const updated: RedactionRegion = {
          ...currentDraft,
          x: bounds.x,
          y: bounds.y,
          width: bounds.width,
          height: bounds.height,
        };
        draftRegionRef.current = updated;
        setDraftRegion(updated);
      }
    },
    [clientToImageCoords, mode, photo, updateLoupePreview],
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!photo || !dragStartRef.current) return;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      const start = dragStartRef.current;
      dragStartRef.current = null;
      setLoupeActive(false);

      // 1. Smart AI Click mode: tap detects face polygon (excluding hair) OR isolates clicked object
      if (mode === 'smart-click') {
        const screenDist = Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY);
        if (screenDist > 20) return; // Ignore scroll/pan gestures

        const pt = clientToImageCoords(e.clientX, e.clientY);
        if (!pt) return;

        // If user clicked an existing active mask -> select it cleanly instead of stacking blurs
        const existingHit = findTopRegionAtPoint(pt.x, pt.y, regions);
        if (existingHit) {
          setSelectedId(existingHit.id);
          return;
        }

        // Check if tap landed on any uncovered AI-detected face target
        const coveredTargetIds = new Set(regions.map((r) => r.sourceTargetId).filter(Boolean));
        const faceIdx = analysis.targets.findIndex(
          (tgt) => !coveredTargetIds.has(tgt.id) && isPointNearTarget(pt.x, pt.y, tgt),
        );
        if (faceIdx >= 0) {
          const faceRegion = buildRegionFromFaceTarget(analysis.targets[faceIdx], faceIdx + 1);
          setRegions((prev) => [...prev, faceRegion]);
          setSelectedId(faceRegion.id);
          return;
        }

        // Non-face click: isolate ONLY that clicked object/plate/patch via edge-aware segmentation
        const isolated = isolateObjectAtClick(photo.image, pt.x, pt.y);
        if (isolated) {
          const objRegion: RedactionRegion = {
            id: makeNewRegionId(),
            label: `${t.effects[effect]} ${t.shapes.bitmap}`,
            shape: 'bitmap',
            effect,
            strength,
            solidColor,
            x: isolated.x,
            y: isolated.y,
            width: isolated.width,
            height: isolated.height,
            maskBitmap: isolated.maskBitmap,
          };
          setRegions((prev) => [...prev, objRegion]);
          setSelectedId(objRegion.id);
        }
        return;
      }

      // 2. Manual Studio Draw mode
      const currentDraft = draftRegionRef.current;
      draftRegionRef.current = null;
      if (!currentDraft) return;

      const dragScreenDist = Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY);

      if (currentDraft.shape === 'brush') {
        // Require a real brush motion or intentional single tap (>= 1 point with small stroke)
        if (dragScreenDist >= 4 || (currentDraft.points?.length ?? 0) > 1) {
          setRegions((prev) => [...prev, currentDraft]);
          setSelectedId(currentDraft.id);
        } else {
          const hit = findTopRegionAtPoint(start.x, start.y, regions);
          if (hit) setSelectedId(hit.id);
        }
      } else if (currentDraft.width >= 10 && currentDraft.height >= 10 && dragScreenDist >= 6) {
        setRegions((prev) => [...prev, currentDraft]);
        setSelectedId(currentDraft.id);
      } else {
        // Tiny click in Box/Oval selects existing mask instead of stamping junk dots
        const hit = findTopRegionAtPoint(start.x, start.y, regions);
        if (hit) setSelectedId(hit.id);
      }

      brushPointsRef.current = [];
      setDraftRegion(null);
    },
    [
      analysis.targets,
      buildRegionFromFaceTarget,
      clientToImageCoords,
      effect,
      mode,
      photo,
      regions,
      solidColor,
      strength,
      t.effects,
      t.shapes.bitmap,
    ],
  );

  const handleBlurAllFaces = useCallback(() => {
    if (!photo || analysis.targets.length === 0) return;
    setInfoNotice(null);
    setExportResult(null);
    const existingIds = new Set(regions.map((r) => r.sourceTargetId).filter(Boolean));
    const toAdd = analysis.targets
      .filter((tgt) => !existingIds.has(tgt.id))
      .map((tgt, idx) => buildRegionFromFaceTarget(tgt, idx + 1));

    if (toAdd.length === 0) return;
    setRegions((prev) => [...prev, ...toAdd]);
    setSelectedId(toAdd[toAdd.length - 1].id);
  }, [analysis.targets, buildRegionFromFaceTarget, photo, regions]);

  const addCenterMask = useCallback(() => {
    if (!photo) return;
    setInfoNotice(null);
    setExportResult(null);
    const maskW = Math.max(24, Math.round(photo.width * 0.28));
    const maskH = Math.max(24, Math.round(photo.height * 0.28));
    const targetShape = shape === 'ellipse' ? 'ellipse' : 'rect';
    const centerRegion: RedactionRegion = {
      id: makeNewRegionId(),
      label: `${t.effects[effect]} ${t.shapes[targetShape]}`,
      shape: targetShape,
      effect,
      strength,
      solidColor,
      x: Math.max(0, Math.round((photo.width - maskW) / 2)),
      y: Math.max(0, Math.round((photo.height - maskH) / 2)),
      width: maskW,
      height: maskH,
    };
    setRegions((prev) => [...prev, centerRegion]);
    setSelectedId(centerRegion.id);
  }, [effect, photo, shape, solidColor, strength, t.effects, t.shapes]);

  const updateSelectedRegion = useCallback(
    (patch: Partial<Pick<RedactionRegion, 'effect' | 'strength' | 'solidColor'>>) => {
      if (!selectedId) return;
      setRegions((prev) =>
        prev.map((reg) => {
          if (reg.id !== selectedId) return reg;
          const nextEffect = patch.effect ?? reg.effect;
          return {
            ...reg,
            ...patch,
            label: `${t.effects[nextEffect]} ${t.shapes[reg.shape]}`,
          };
        }),
      );
      setExportResult(null);
    },
    [selectedId, t.effects, t.shapes],
  );

  const scaleSelectedMask = useCallback(
    (factor: number) => {
      if (!photo || !selectedId) return;
      setRegions((prev) =>
        prev.map((reg) => {
          if (reg.id !== selectedId) return reg;
          if (reg.shape === 'polygon' && reg.points && reg.points.length >= 3) {
            const scaledPts = scalePolygonFromCentroid(
              reg.points,
              factor,
              photo.width,
              photo.height,
            );
            const bounds = polygonBoundingBox(scaledPts, photo.width, photo.height);
            return {
              ...reg,
              points: scaledPts,
              x: bounds.x,
              y: bounds.y,
              width: bounds.width,
              height: bounds.height,
            };
          }
          if (reg.shape === 'brush') {
            return {
              ...reg,
              brushRadius: Math.max(6, Math.round((reg.brushRadius ?? 22) * factor)),
            };
          }
          const cx = reg.x + reg.width / 2;
          const cy = reg.y + reg.height / 2;
          const nw = Math.max(12, Math.min(photo.width, Math.round(reg.width * factor)));
          const nh = Math.max(12, Math.min(photo.height, Math.round(reg.height * factor)));
          const nx = Math.max(0, Math.min(photo.width - nw, Math.round(cx - nw / 2)));
          const ny = Math.max(0, Math.min(photo.height - nh, Math.round(cy - nh / 2)));
          return { ...reg, x: nx, y: ny, width: nw, height: nh };
        }),
      );
      setExportResult(null);
    },
    [photo, selectedId],
  );

  const nudgeRegion = useCallback(
    (id: string, dxFactor: number, dyFactor: number) => {
      if (!photo) return;
      const step = Math.max(10, Math.round(Math.min(photo.width, photo.height) * 0.04));
      setRegions((prev) =>
        prev.map((r) =>
          r.id === id
            ? moveRegionByDelta(r, dxFactor * step, dyFactor * step, photo.width, photo.height)
            : r,
        ),
      );
      setExportResult(null);
    },
    [photo],
  );

  const removeRegion = useCallback((id: string) => {
    setRegions((prev) => {
      const next = prev.filter((r) => r.id !== id);
      setSelectedId((cur) => (cur === id ? (next[next.length - 1]?.id ?? null) : cur));
      return next;
    });
    setExportResult(null);
  }, []);

  const undoLast = useCallback(() => {
    setRegions((prev) => {
      if (prev.length === 0) return prev;
      const next = prev.slice(0, -1);
      setSelectedId(next[next.length - 1]?.id ?? null);
      return next;
    });
    setExportResult(null);
  }, []);

  const clearMasks = useCallback(() => {
    setRegions([]);
    setSelectedId(null);
    setExportResult(null);
    setInfoNotice(null);
  }, []);

  const handleExport = useCallback(async () => {
    if (!photo || exporting) return;
    setExporting(true);
    setError(null);
    try {
      const quality = exportFormat === 'image/png' ? 1 : 0.92;
      const res = await exportRedactedImage({
        sourceImage: photo.image,
        regions,
        originalFileName: photo.file.name,
        inputBytes: photo.file.size,
        format: exportFormat,
        quality,
      });
      setExportResult(res);
      setExportPreviewUrl(URL.createObjectURL(res.blob));
      triggerBlobDownload(res.blob, res.fileName);
      showToast(t.toastExported, 'success');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.errorTitle);
    } finally {
      setExporting(false);
    }
  }, [exportFormat, exporting, photo, regions, t.errorTitle, t.toastExported]);

  const resetPhoto = useCallback(() => {
    analysisAbortRef.current?.abort();
    setPhoto(null);
    setRegions([]);
    setSelectedId(null);
    setDraftRegion(null);
    draftRegionRef.current = null;
    setAnalysis(IDLE_ANALYSIS);
    setExportResult(null);
    setExportPreviewUrl(null);
    setError(null);
    setInfoNotice(null);
  }, []);

  const zoomClass =
    zoom === 2
      ? 'w-[200%] max-w-none'
      : zoom === 1.5
        ? 'w-[150%] max-w-none'
        : 'max-h-[480px] max-w-full';

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-xl border border-[#e6e2d8] bg-white p-5 shadow-xs sm:p-6">
        {!photo ? (
          <Dropzone
            accept={ACCEPT}
            multiple={false}
            onChange={handleFiles}
            disabled={loading}
            hint={t.dropzoneHint}
          />
        ) : (
          <div className="space-y-4">
            {/* Top Bar: File Info, Studio Mode Switch & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e2d8] pb-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900" dir="ltr">
                  {photo.file.name}
                </p>
                <p className="text-xs text-slate-600 tabular-nums" dir="ltr">
                  {photo.width}×{photo.height} px · {formatFileBytes(photo.file.size)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label={t.modeLabel}
                  className="inline-flex rounded-lg border border-[#e6e2d8] bg-[#faf8f5] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setMode('smart-click')}
                    aria-pressed={mode === 'smart-click'}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      mode === 'smart-click'
                        ? 'bg-sky-700 text-white shadow-2xs'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    {t.modes.smartClick}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('manual')}
                    aria-pressed={mode === 'manual'}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      mode === 'manual'
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    {t.modes.manual}
                  </button>
                </div>

                <Button size="sm" variant="secondary" onClick={addCenterMask}>
                  {t.addCenterMaskButton}
                </Button>
                <Button size="sm" variant="secondary" onClick={resetPhoto}>
                  {t.changePhotoButton}
                </Button>
              </div>
            </div>

            {/* Smart AI Analysis Guidance Strip */}
            <div
              className={`flex flex-wrap items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-xs ${
                analysis.status === 'analyzing'
                  ? 'border-sky-200 bg-sky-50 text-sky-900'
                  : analysis.faceCount > 0
                    ? 'border-emerald-200 bg-emerald-50/75 text-emerald-950'
                    : 'border-[#e6e2d8] bg-[#faf8f5] text-slate-800'
              }`}
            >
              <p className="font-medium leading-relaxed">
                {analysis.status === 'analyzing'
                  ? t.smartStatusAnalyzing
                  : analysis.faceCount > 0
                    ? interpolateTemplate(t.smartStatusFacesTemplate, { count: analysis.faceCount })
                    : analysis.status === 'ready'
                      ? t.smartStatusNoFaces
                      : t.smartStatusFallback}
              </p>

              {analysis.faceCount > 0 && (
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="primary" onClick={handleBlurAllFaces}>
                    {t.blurAllFacesButton} ({analysis.faceCount})
                  </Button>
                </div>
              )}
            </div>

            {/* Controls Bar: Draw Tool (Manual), Effect Style, Strength, Format */}
            <div
              className={`grid gap-3.5 rounded-lg border border-[#e6e2d8] bg-[#faf8f5] p-3.5 sm:grid-cols-2 ${
                mode === 'manual'
                  ? 'lg:grid-cols-[auto_auto_minmax(145px,1fr)_minmax(175px,1fr)]'
                  : 'lg:grid-cols-[auto_minmax(160px,1fr)_minmax(185px,1fr)]'
              }`}
            >
              {mode === 'manual' && (
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-700">{t.shapeLabel}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(['rect', 'ellipse', 'brush'] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setShape(item)}
                        aria-pressed={shape === item}
                        className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          shape === item
                            ? 'bg-slate-900 text-white'
                            : 'border border-[#e6e2d8] bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {t.shapes[item]}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="mb-1.5 text-xs font-semibold text-slate-700">{t.effectLabel}</p>
                <div className="flex flex-wrap gap-1.5">
                  {(['blur', 'pixelate', 'solid'] as const).map((eff) => (
                    <button
                      key={eff}
                      type="button"
                      onClick={() => setEffect(eff)}
                      aria-pressed={effect === eff}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        effect === eff
                          ? 'bg-brand-600 text-white'
                          : 'border border-[#e6e2d8] bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {t.effects[eff]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                {effect === 'solid' ? (
                  <>
                    <p className="mb-1.5 text-xs font-semibold text-slate-700">
                      {t.solidColorLabel}
                    </p>
                    <div className="flex items-center gap-2">
                      {SOLID_SWATCHES.map((swatch) => (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => setSolidColor(swatch.hex)}
                          aria-label={`${swatch.label} ${swatch.hex}`}
                          aria-pressed={solidColor === swatch.hex}
                          className={`h-7 w-7 rounded-md border-2 transition-transform ${swatch.bgClass} ${
                            solidColor === swatch.hex
                              ? 'scale-110 border-brand-600'
                              : 'border-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700">
                      <label htmlFor="blur-strength-range">{t.strengthLabel}</label>
                      <span className="font-mono tabular-nums">{strength}%</span>
                    </div>
                    <input
                      id="blur-strength-range"
                      type="range"
                      min={15}
                      max={100}
                      step={5}
                      value={strength}
                      onChange={(e) => setStrength(Number(e.target.value))}
                      className="w-full accent-brand-600"
                    />
                  </>
                )}

                {mode === 'manual' && shape === 'brush' && (
                  <div className="mt-2">
                    <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700">
                      <label htmlFor="blur-brush-range">{t.brushSizeLabel}</label>
                      <span className="font-mono tabular-nums">{brushRadius}%</span>
                    </div>
                    <input
                      id="blur-brush-range"
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={brushRadius}
                      onChange={(e) => setBrushRadius(Number(e.target.value))}
                      className="w-full accent-brand-600"
                    />
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="blur-export-format"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  {t.formatLabel}
                </label>
                <select
                  id="blur-export-format"
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as BlurExportFormat)}
                  className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                >
                  <option value="image/png">{t.formatOptions.png}</option>
                  <option value="image/jpeg">{t.formatOptions.jpeg}</option>
                  <option value="image/webp">{t.formatOptions.webp}</option>
                </select>
              </div>
            </div>

            {/* Subtle Studio Status & Zoom Strip (consistent height in both modes -> zero layout shift) */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>{mode === 'manual' ? t.loupeLabel : t.modes.smartClick}</span>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-700">{t.zoomLabel}:</span>
                {([1, 1.5, 2] as const).map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setZoom(z)}
                    aria-pressed={zoom === z}
                    className={`rounded px-2 py-0.5 text-xs font-medium whitespace-nowrap ${
                      zoom === z
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {z === 1 ? t.zoomFit : `${Math.round(z * 100)}%`}
                  </button>
                ))}
              </div>
            </div>

            {infoNotice && (
              <p className="rounded-md border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900">
                {infoNotice}
              </p>
            )}

            {/* Main Interactive Canvas & Photoshop-Style Inspector */}
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_310px]">
              <div className="relative select-none rounded-lg border border-[#e6e2d8] bg-slate-50">
                <div className="blur-photo-canvas-stage flex max-h-[520px] items-center justify-center overflow-auto rounded-lg p-2 sm:p-4">
                  <canvas
                    ref={canvasRef}
                    data-testid="blur-photo-canvas"
                    aria-label={t.canvasAria}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    className={`${zoomClass} ${
                      mode === 'smart-click' ? 'cursor-pointer' : 'cursor-crosshair'
                    } touch-none rounded border border-slate-200 bg-white shadow-xs`}
                  />
                </div>

                {/* Live Floating Touch Magnifier Loupe during manual mobile/desktop brush & box drawing */}
                <div
                  aria-hidden="true"
                  data-testid="blur-loupe-overlay"
                  data-loupe-active={loupeActive ? 'true' : 'false'}
                  className={`pointer-events-none absolute top-3 z-20 transition-opacity ${
                    loupeSide === 'left' ? 'left-3' : 'right-3'
                  } ${loupeActive ? 'opacity-100' : 'opacity-0'}`}
                >
                  <canvas
                    ref={loupeCanvasRef}
                    width={108}
                    height={108}
                    className="h-[108px] w-[108px] rounded-full bg-white shadow-lg"
                  />
                </div>
              </div>

              {/* Active Masks List & Selected Mask Quick Inspector */}
              <aside className="flex flex-col rounded-lg border border-[#e6e2d8] bg-[#faf8f5] p-3.5">
                <div className="flex items-center justify-between gap-2 border-b border-[#e6e2d8] pb-2">
                  <h2 className="text-xs font-semibold text-slate-900 tabular-nums">
                    {interpolateTemplate(t.regionsHeadingTemplate, { count: regions.length })}
                  </h2>
                  <button
                    type="button"
                    onPointerDown={() => setCompareOriginal(true)}
                    onPointerUp={() => setCompareOriginal(false)}
                    onPointerLeave={() => setCompareOriginal(false)}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') setCompareOriginal(true);
                    }}
                    onKeyUp={() => setCompareOriginal(false)}
                    disabled={regions.length === 0}
                    className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-45"
                  >
                    {t.compareHoldLabel}
                  </button>
                </div>

                {selectedRegion && (
                  <div
                    data-testid="selected-mask-inspector"
                    className="mt-2.5 rounded-md border border-brand-200 bg-white p-2.5"
                  >
                    <p className="mb-1.5 text-[11px] font-semibold text-slate-800">
                      {t.selectedMaskEditLabel}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {(['blur', 'pixelate', 'solid'] as const).map((eff) => (
                        <button
                          key={eff}
                          type="button"
                          onClick={() => updateSelectedRegion({ effect: eff })}
                          aria-pressed={selectedRegion.effect === eff}
                          className={`rounded px-2 py-1 text-[11px] font-medium ${
                            selectedRegion.effect === eff
                              ? 'bg-brand-600 text-white'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {t.effects[eff]}
                        </button>
                      ))}
                      {selectedRegion.shape !== 'bitmap' && (
                        <>
                          <button
                            type="button"
                            onClick={() => scaleSelectedMask(0.9)}
                            aria-label={t.shrinkMaskAria}
                            className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                          >
                            −
                          </button>
                          <button
                            type="button"
                            onClick={() => scaleSelectedMask(1.12)}
                            aria-label={t.expandMaskAria}
                            className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                          >
                            +
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {regions.length === 0 ? (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">{t.regionsEmpty}</p>
                ) : (
                  <ul className="mt-2.5 max-h-[280px] space-y-2 overflow-y-auto pr-1">
                    {regions.map((region, idx) => {
                      const isSel = region.id === selectedId;
                      return (
                        <li
                          key={region.id}
                          className={`rounded-md border p-2 text-xs transition-colors ${
                            isSel
                              ? 'border-brand-500 bg-white shadow-2xs'
                              : 'border-[#e6e2d8] bg-white/75'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedId(region.id)}
                              className="min-w-0 truncate text-start font-semibold text-slate-900 hover:text-brand-700"
                            >
                              {interpolateTemplate(t.regionItemTemplate, {
                                index: idx + 1,
                                effect: t.effects[region.effect],
                                shape: t.shapes[region.shape],
                              })}
                            </button>
                            <button
                              type="button"
                              onClick={() => removeRegion(region.id)}
                              aria-label={t.removeRegionAria}
                              className="rounded border border-slate-200 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                            >
                              ×
                            </button>
                          </div>

                          <p
                            className="mt-1 font-mono text-[11px] text-slate-600 tabular-nums"
                            dir="ltr"
                          >
                            {region.x},{region.y} · {region.width}×{region.height} px
                          </p>

                          <div className="mt-1.5 flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => nudgeRegion(region.id, -1, 0)}
                              aria-label={t.nudgeLeftAria}
                              className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] text-slate-700 hover:bg-slate-200"
                            >
                              ←
                            </button>
                            <button
                              type="button"
                              onClick={() => nudgeRegion(region.id, 0, -1)}
                              aria-label={t.nudgeUpAria}
                              className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] text-slate-700 hover:bg-slate-200"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              onClick={() => nudgeRegion(region.id, 0, 1)}
                              aria-label={t.nudgeDownAria}
                              className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] text-slate-700 hover:bg-slate-200"
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              onClick={() => nudgeRegion(region.id, 1, 0)}
                              aria-label={t.nudgeRightAria}
                              className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] text-slate-700 hover:bg-slate-200"
                            >
                              →
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="mt-auto space-y-2 border-t border-[#e6e2d8] pt-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={undoLast}
                      disabled={regions.length === 0}
                    >
                      {t.undoButton}
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={clearMasks}
                      disabled={regions.length === 0}
                    >
                      {t.clearMasksButton}
                    </Button>
                  </div>

                  <Button
                    size="lg"
                    variant="primary"
                    className="w-full"
                    onClick={handleExport}
                    disabled={exporting}
                  >
                    {exporting ? t.exportingButton : t.exportButton}
                  </Button>
                </div>
              </aside>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle} message={error} />
          </div>
        )}

        {exportResult && exportPreviewUrl && (
          <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={exportPreviewUrl}
                  alt={exportResult.fileName}
                  className="h-12 w-12 shrink-0 rounded-md border border-emerald-200 bg-white object-cover"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-emerald-950">{t.exportedHeading}</h3>
                  <p className="mt-0.5 text-xs text-emerald-900 tabular-nums" dir="ltr">
                    {interpolateTemplate(t.exportedSummaryTemplate, {
                      fileName: exportResult.fileName,
                      width: exportResult.width,
                      height: exportResult.height,
                      regions: exportResult.regionCount,
                      size: formatFileBytes(exportResult.outputBytes),
                    })}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => triggerBlobDownload(exportResult.blob, exportResult.fileName)}
              >
                {t.downloadAgainButton}
              </Button>
            </div>
            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        )}
      </div>
    </div>
  );
}
