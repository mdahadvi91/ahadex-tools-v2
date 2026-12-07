/**
 * Interactive AI Image Background Remover workspace.
 *
 * Enforces local file-policy + magic-byte validation, runs U^2-Netp WASM
 * segmentation inside a Web Worker, supports real cancellation and retry,
 * renders a before/after comparison slider with transparent/white/black/custom
 * preview backdrops and zoom controls, and exports a genuine 32-bit RGBA PNG.
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState, type PointerEvent } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import Dropzone from '../../components/ui/Dropzone';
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
import { REMOVE_BACKGROUND_TRANSLATIONS } from './translations';
import {
  BgRemoverError,
  type PreviewBackgroundMode,
  type RemovalProgress,
  type RemovalResult,
  type SupportedImageMime,
} from './types';
import './styles.css';

const ACCEPT = 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp';

const BG_MODE_IDS: readonly PreviewBackgroundMode[] = ['transparent', 'white', 'black', 'custom'];

const IMAGE_BG_POLICY = {
  maxBytes: MAX_INPUT_BYTES,
  allowedMimeTypes: ALLOWED_MIME_TYPES,
};

function sanitizePngFilename(originalName: string): string {
  const base = originalName.replace(/\.[^.]+$/, '').replace(/[^\w.-]+/g, '-') || 'image';
  return `${base}-no-bg.png`;
}

function getPreviewBackdropStyle(mode: PreviewBackgroundMode, customColor: string) {
  if (mode === 'white') return { backgroundColor: '#ffffff' };
  if (mode === 'black') return { backgroundColor: '#000000' };
  if (mode === 'custom') return { backgroundColor: customColor };
  return undefined;
}

export default function Tool() {
  const { locale } = useLocale();
  const t = REMOVE_BACKGROUND_TRANSLATIONS[locale].tool;

  const engineRef = useRef<BackgroundRemoverEngine | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const originalUrlRef = useRef<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);
  const sourceBytesRef = useRef<ArrayBuffer | null>(null);
  const sourceMimeRef = useRef<SupportedImageMime>('image/png');
  const rawMaskRef = useRef<Float32Array | null>(null);
  const draggingSliderRef = useRef(false);

  const featherInputId = useId();
  const compareInputId = useId();
  const customColorId = useId();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultInfo, setResultInfo] = useState<RemovalResult | null>(null);

  const [processing, setProcessing] = useState(false);
  const [refeathering, setRefeathering] = useState(false);
  const [progress, setProgress] = useState<RemovalProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const [comparePercent, setComparePercent] = useState(50);
  const [previewBgMode, setPreviewBgMode] = useState<PreviewBackgroundMode>('transparent');
  const [customBgColor, setCustomBgColor] = useState('#2563eb');
  const [zoomMode, setZoomMode] = useState<number>(0);
  const [featherRadius, setFeatherRadius] = useState<number>(1.0);
  const [statusAnnouncement, setStatusAnnouncement] = useState<string>('');

  const zoomLevels = useMemo(
    () =>
      [
        { label: t.fitZoomLabel, value: 0 },
        { label: '100%', value: 1 },
        { label: '150%', value: 1.5 },
        { label: '200%', value: 2 },
      ] as const,
    [t.fitZoomLabel],
  );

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

  const revokeUrls = useCallback(() => {
    if (originalUrlRef.current) {
      URL.revokeObjectURL(originalUrlRef.current);
      originalUrlRef.current = null;
    }
    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
    }
    setOriginalUrl(null);
    setResultUrl(null);
  }, []);

  useEffect(() => {
    engineRef.current = createEngine();
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  const runRemovalOnFile = useCallback(
    async (file: File, feather: number) => {
      const engine = engineRef.current;
      if (!engine || engine.isBusy()) return;

      setProcessing(true);
      setError(null);
      setErrorCode(null);
      setResultInfo(null);
      if (resultUrlRef.current) {
        URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = null;
        setResultUrl(null);
      }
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

        const cleanOrigBlob = new Blob([bytes], { type: verifiedMime });
        const nextOrigUrl = URL.createObjectURL(cleanOrigBlob);
        if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current);
        originalUrlRef.current = nextOrigUrl;
        setOriginalUrl(nextOrigUrl);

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

        rawMaskRef.current = output.rawMask320;
        const outBlob = new Blob([output.pngBytes], { type: 'image/png' });
        const nextOutUrl = URL.createObjectURL(outBlob);
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = nextOutUrl;
        setResultUrl(nextOutUrl);
        setResultInfo(output);
        setComparePercent(50);
        setZoomMode(0);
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
      } finally {
        setProcessing(false);
      }
    },
    [formatProgressMessage, locale, t],
  );

  const handleIncomingFiles = useCallback(
    (incoming: File[]) => {
      if (processing || refeathering) return;
      const file = incoming[0];
      if (!file) return;

      setError(null);
      setErrorCode(null);

      // Shared platform file-policy check (MIME when present & size limit)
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

      setSelectedFile(file);
      void runRemovalOnFile(file, featherRadius);
    },
    [featherRadius, locale, processing, refeathering, runRemovalOnFile, t],
  );

  const handleCancel = useCallback(() => {
    engineRef.current?.cancel();
  }, []);

  const handleRetry = useCallback(() => {
    if (!selectedFile || processing) return;
    void runRemovalOnFile(selectedFile, featherRadius);
  }, [featherRadius, processing, runRemovalOnFile, selectedFile]);

  const handleReset = useCallback(() => {
    if (processing) {
      engineRef.current?.cancel();
    }
    revokeUrls();
    sourceBytesRef.current = null;
    rawMaskRef.current = null;
    setSelectedFile(null);
    setResultInfo(null);
    setProgress(null);
    setError(null);
    setErrorCode(null);
    setFeatherRadius(1.0);
    setComparePercent(50);
    setZoomMode(0);
    setPreviewBgMode('transparent');
    setStatusAnnouncement(t.resetStatus);
  }, [processing, revokeUrls, t.resetStatus]);

  const handleFeatherChange = useCallback(
    async (nextRadius: number) => {
      setFeatherRadius(nextRadius);
      const engine = engineRef.current;
      const sourceBytes = sourceBytesRef.current;
      const rawMask = rawMaskRef.current;
      if (!engine || !sourceBytes || !rawMask || engine.isBusy()) return;

      setRefeathering(true);
      try {
        const updated = await engine.refeather(
          sourceBytes,
          sourceMimeRef.current,
          rawMask,
          nextRadius,
        );
        const outBlob = new Blob([updated.pngBytes], { type: 'image/png' });
        const nextOutUrl = URL.createObjectURL(outBlob);
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = nextOutUrl;
        setResultUrl(nextOutUrl);
        setResultInfo(updated);
      } catch (err) {
        const message =
          locale === 'en'
            ? err instanceof Error
              ? err.message
              : t.fallbackRefeatherError
            : err instanceof BgRemoverError
              ? t.errorMessages[err.code]
              : t.fallbackRefeatherError;
        setError(message);
      } finally {
        setRefeathering(false);
      }
    },
    [locale, t],
  );

  const handleDownloadPng = useCallback(() => {
    if (!resultInfo || !selectedFile) return;
    const blob = new Blob([resultInfo.pngBytes], { type: 'image/png' });
    triggerBlobDownload(blob, sanitizePngFilename(selectedFile.name));
    showToast(t.downloadingToast, 'success');
  }, [resultInfo, selectedFile, t.downloadingToast]);

  const updateCompareFromPointer = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setComparePercent(Math.round(pct));
  }, []);

  const onStagePointerDown = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      draggingSliderRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      updateCompareFromPointer(e.clientX);
    },
    [updateCompareFromPointer],
  );

  const onStagePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!draggingSliderRef.current) return;
      updateCompareFromPointer(e.clientX);
    },
    [updateCompareFromPointer],
  );

  const onStagePointerUp = useCallback(() => {
    draggingSliderRef.current = false;
  }, []);

  const canRetry = Boolean(
    selectedFile &&
    !processing &&
    error &&
    (errorCode === 'model-download-failed' ||
      errorCode === 'model-init-failed' ||
      errorCode === 'inference-failed' ||
      errorCode === 'processing-cancelled' ||
      errorCode === 'wasm-init-failed'),
  );

  const activeProgressSubtitle = progress ? formatProgressMessage(progress) : '';

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="sr-only" aria-live="polite" role="status">
        {statusAnnouncement}
      </div>

      <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 shadow-xs sm:p-6">
        {!resultUrl && (
          <Dropzone
            accept={ACCEPT}
            multiple={false}
            onChange={handleIncomingFiles}
            disabled={processing}
            hint={t.dropzoneHint}
          />
        )}

        {error && (
          <div className="mt-4 space-y-3" data-testid="bg-remover-error">
            <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
            <div className="flex flex-wrap gap-2">
              {canRetry && (
                <Button size="sm" onClick={handleRetry} disabled={processing}>
                  {t.retryButton}
                </Button>
              )}
              <Button size="sm" variant="secondary" onClick={handleReset} disabled={processing}>
                {t.chooseAnotherButton}
              </Button>
            </div>
          </div>
        )}

        {processing && progress && (
          <div
            className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5"
            data-testid="bg-remover-processing"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Spinner size="md" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {t.stageHeadings[progress.stage]}
                  </p>
                  <p className="text-xs text-slate-600">{activeProgressSubtitle}</p>
                </div>
              </div>
              <Button size="sm" variant="secondary" onClick={handleCancel}>
                {t.cancelButton}
              </Button>
            </div>

            <div className="mt-4">
              {progress.percent !== null ? (
                <ProgressBar value={progress.percent} label={activeProgressSubtitle} />
              ) : (
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-1/3 animate-pulse rounded-full bg-brand-600" />
                </div>
              )}
            </div>
          </div>
        )}

        {resultUrl && originalUrl && resultInfo && (
          <div className="space-y-6" data-testid="bg-remover-result">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">{t.resultHeading}</h2>
                <p className="text-xs text-slate-600">
                  {interpolateTemplate(t.resultMetaTemplate, {
                    width: resultInfo.width,
                    height: resultInfo.height,
                    size: formatBytes(resultInfo.outputSize),
                    provider: resultInfo.executionProvider.toUpperCase(),
                  })}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={handleDownloadPng} disabled={refeathering}>
                  {t.downloadPngButton}
                </Button>
                <Button variant="secondary" onClick={handleReset} disabled={refeathering}>
                  {t.processAnotherButton}
                </Button>
              </div>
            </div>

            {/* Interactive Before/After Comparison Stage (kept LTR so pointer math & clipPath align in RTL) */}
            <div className="space-y-3">
              <div
                dir="ltr"
                className={`remove-bg-stage-shell relative overflow-hidden rounded-xl border border-[#e6e2d8] ${
                  previewBgMode === 'transparent' ? 'remove-bg-checkerboard' : ''
                }`}
                style={getPreviewBackdropStyle(previewBgMode, customBgColor)}
              >
                <span className="pointer-events-none absolute top-3 left-3 z-20 rounded border border-white/20 bg-slate-900/80 px-2 py-0.5 text-[11px] font-medium text-white shadow-xs">
                  {t.beforeBadge}
                </span>
                <span className="pointer-events-none absolute top-3 right-3 z-20 rounded border border-white/20 bg-brand-700/90 px-2 py-0.5 text-[11px] font-medium text-white shadow-xs">
                  {t.afterBadge}
                </span>

                <div className="remove-bg-preview-scroll flex max-h-[520px] min-h-[280px] w-full overflow-auto p-4 pt-10 sm:p-6 sm:pt-10">
                  <div
                    ref={stageRef}
                    className="relative m-auto inline-block shrink-0 select-none leading-none touch-pan-y"
                    style={{
                      cursor: 'ew-resize',
                      ...(zoomMode > 0
                        ? {
                            width: `${Math.round(resultInfo.width * zoomMode)}px`,
                            height: `${Math.round(resultInfo.height * zoomMode)}px`,
                          }
                        : undefined),
                    }}
                    onPointerDown={onStagePointerDown}
                    onPointerMove={onStagePointerMove}
                    onPointerUp={onStagePointerUp}
                    onPointerCancel={onStagePointerUp}
                  >
                    <img
                      src={resultUrl}
                      alt={t.resultImageAlt}
                      className={
                        zoomMode > 0
                          ? 'pointer-events-none block h-full w-full max-w-none max-h-none'
                          : 'pointer-events-none block h-auto max-h-[440px] w-auto max-w-full object-contain'
                      }
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        clipPath: `inset(0 ${100 - comparePercent}% 0 0)`,
                      }}
                    >
                      <img
                        src={originalUrl}
                        alt={t.originalImageAlt}
                        className="block h-full w-full max-w-none max-h-none object-contain"
                      />
                    </div>
                    <div
                      className="remove-bg-slider-handle z-10"
                      style={{ left: `${comparePercent}%` }}
                      aria-hidden="true"
                    >
                      <span className="remove-bg-slider-knob" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Accessible Comparison Slider Input */}
              <div className="flex flex-wrap items-center gap-3">
                <label htmlFor={compareInputId} className="text-xs font-medium text-slate-700">
                  {interpolateTemplate(t.compareLabelTemplate, { percent: comparePercent })}
                </label>
                <input
                  id={compareInputId}
                  dir="ltr"
                  type="range"
                  min={0}
                  max={100}
                  value={comparePercent}
                  onChange={(e) => setComparePercent(Number(e.target.value))}
                  className="h-2 flex-1 cursor-pointer accent-brand-600"
                />
              </div>
            </div>

            {/* Side-by-side Thumbnails + Preview Backdrop + Zoom + Feather Controls */}
            <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-900">{t.previewBgHeading}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {BG_MODE_IDS.map((mode) => (
                    <Button
                      key={mode}
                      size="sm"
                      variant={previewBgMode === mode ? 'primary' : 'secondary'}
                      onClick={() => setPreviewBgMode(mode)}
                    >
                      {t.bgModes[mode]}
                    </Button>
                  ))}
                  {previewBgMode === 'custom' && (
                    <label
                      htmlFor={customColorId}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700"
                    >
                      <input
                        id={customColorId}
                        type="color"
                        value={customBgColor}
                        onChange={(e) => setCustomBgColor(e.target.value)}
                        aria-label={t.customBgAria}
                        className="h-5 w-6 cursor-pointer border-0 bg-transparent p-0"
                      />
                      <span dir="ltr" className="font-mono uppercase">
                        {customBgColor}
                      </span>
                    </label>
                  )}
                </div>
                <p className="text-[11px] text-slate-600">{t.previewBgHint}</p>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">{t.zoomHeading}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {zoomLevels.map((z) => (
                      <Button
                        key={z.value}
                        size="sm"
                        variant={zoomMode === z.value ? 'primary' : 'secondary'}
                        onClick={() => setZoomMode(z.value)}
                      >
                        {z.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={featherInputId}
                    className="flex items-center justify-between text-xs font-semibold text-slate-900"
                  >
                    <span>
                      {interpolateTemplate(t.featherLabelTemplate, {
                        radius: featherRadius.toFixed(1),
                      })}
                    </span>
                    {refeathering && (
                      <span className="text-[11px] font-normal text-brand-700">
                        {t.updatingFeather}
                      </span>
                    )}
                  </label>
                  <input
                    id={featherInputId}
                    type="range"
                    min={0}
                    max={3}
                    step={0.5}
                    value={featherRadius}
                    disabled={refeathering}
                    onChange={(e) => void handleFeatherChange(Number(e.target.value))}
                    className="mt-1.5 h-2 w-full cursor-pointer accent-brand-600"
                  />
                </div>
              </div>
            </div>

            {/* Side-by-Side Original vs Cutout Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-xs font-semibold text-slate-700">{t.originalCardHeading}</p>
                <div className="flex h-40 items-center justify-center overflow-hidden rounded bg-white p-2">
                  <img
                    src={originalUrl}
                    alt={t.originalThumbAlt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="mb-2 text-xs font-semibold text-slate-700">{t.cutoutCardHeading}</p>
                <div
                  className={`flex h-40 items-center justify-center overflow-hidden rounded p-2 ${
                    previewBgMode === 'transparent' ? 'remove-bg-checkerboard' : ''
                  }`}
                  style={getPreviewBackdropStyle(previewBgMode, customBgColor)}
                >
                  <img
                    src={resultUrl}
                    alt={t.cutoutThumbAlt}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <Button onClick={handleDownloadPng} disabled={refeathering}>
                {t.downloadPngButton}
              </Button>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={handleReset} disabled={refeathering}>
                  {t.resetButton}
                </Button>
              </div>
            </div>

            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        )}
      </div>
    </div>
  );
}
