/**
 * Interactive AHADEX Image to PDF Converter workspace.
 *
 * Supports multi-image drag-and-drop & picker uploads (JPG/JPEG, PNG, WebP),
 * magic-byte + native decode validation, duplicate warnings, drag-and-drop and
 * keyboard-accessible reordering, A4/Letter/Legal/Fit-to-Image sizing,
 * Portrait/Landscape/Auto orientation, margin presets, Fit/Fill scaling,
 * custom background color, real pdf-lib generation with honest progress &
 * cooperative cancellation, inline PDF preview, and verified PDF download.
 */

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import Dropzone from '../../components/ui/Dropzone';
import ErrorMessage from '../../components/ui/ErrorMessage';
import ProgressBar from '../../components/ui/ProgressBar';
import Spinner from '../../components/ui/Spinner';
import { showToast } from '../../components/ui/Toast';
import { useLocale } from '../../i18n/context';
import { interpolateTemplate } from '../../i18n/translations/common';
import { triggerBlobDownload } from '../../lib/download-blob';
import { formatBytes } from '../../lib/format-bytes';
import { validateSingleFile } from '../../platform/security/file-policy';
import { DEFAULT_CONVERSION_CONFIG, getMarginPoints } from './engine/layout';
import { probeImageDimensions } from './engine/rasterize';
import {
  MAX_FILES_PER_BATCH,
  MAX_IMAGE_BYTES,
  isDuplicateImageMeta,
  sanitizePdfFilename,
  validateBatchCapacity,
  validateImageBuffer,
  validateImageFileMeta,
} from './engine/validation';
import { IMAGE_TO_PDF_TRANSLATIONS } from './translations';
import {
  ImageToPdfError,
  type GeneratedPdfResult,
  type ImageFitMode,
  type PageMarginOption,
  type PageOrientationOption,
  type PageSizeOption,
  type PdfBackgroundMode,
  type PdfGenerationProgress,
  type QueuedImageItem,
} from './types';
import './styles.css';

const ACCEPT = 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp';

const PAGE_SIZE_IDS: readonly PageSizeOption[] = ['a4', 'letter', 'legal', 'fit-to-image'];
const ORIENTATION_IDS: readonly PageOrientationOption[] = ['auto', 'portrait', 'landscape'];
const MARGIN_IDS: readonly PageMarginOption[] = ['none', 'small', 'medium', 'large'];
const FIT_MODE_IDS: readonly ImageFitMode[] = ['fit', 'fill'];
const BG_MODE_IDS: readonly PdfBackgroundMode[] = ['white', 'light-gray', 'black', 'custom'];

function resolveBgHex(mode: PdfBackgroundMode, customHex: string): string {
  if (mode === 'white') return '#ffffff';
  if (mode === 'light-gray') return '#f1f5f9';
  if (mode === 'black') return '#000000';
  return customHex;
}

interface PageVisualSnapshot {
  readonly pageNumber: number;
  readonly sourceName: string;
  readonly previewUrl: string;
  readonly widthPt: number;
  readonly heightPt: number;
  readonly marginPt: number;
  readonly fitMode: ImageFitMode;
  readonly backgroundHex: string;
}

interface GeneratedPreviewState {
  readonly result: GeneratedPdfResult;
  readonly blob: Blob;
  readonly previewUrl: string;
  readonly visuals: readonly PageVisualSnapshot[];
}

export default function Tool() {
  const { locale } = useLocale();
  const t = IMAGE_TO_PDF_TRANSLATIONS[locale].tool;

  const addMoreInputRef = useRef<HTMLInputElement | null>(null);
  const queueRef = useRef<QueuedImageItem[]>([]);
  const previewUrlRef = useRef<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const outputNameId = useId();
  const customBgId = useId();

  const [queue, setQueue] = useState<QueuedImageItem[]>([]);
  const [validatingFiles, setValidatingFiles] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState<PdfGenerationProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [statusAnnouncement, setStatusAnnouncement] = useState('');

  // Configuration state
  const [pageSize, setPageSize] = useState<PageSizeOption>(DEFAULT_CONVERSION_CONFIG.pageSize);
  const [orientation, setOrientation] = useState<PageOrientationOption>(
    DEFAULT_CONVERSION_CONFIG.orientation,
  );
  const [margin, setMargin] = useState<PageMarginOption>(DEFAULT_CONVERSION_CONFIG.margin);
  const [fitMode, setFitMode] = useState<ImageFitMode>(DEFAULT_CONVERSION_CONFIG.fitMode);
  const [bgMode, setBgMode] = useState<PdfBackgroundMode>('white');
  const [customBgHex, setCustomBgHex] = useState('#2563eb');
  const [outputName, setOutputName] = useState('ahadex-images.pdf');

  // Drag & drop reorder state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // Output & preview state
  const [generated, setGenerated] = useState<GeneratedPreviewState | null>(null);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  const clearGeneratedResult = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setGenerated(null);
    setShowPdfPreview(false);
  }, []);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      for (const item of queueRef.current) {
        URL.revokeObjectURL(item.previewUrl);
      }
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const totalInputBytes = useMemo(() => queue.reduce((acc, item) => acc + item.size, 0), [queue]);

  const handleIncomingFiles = useCallback(
    async (incoming: File[]) => {
      if (processing || validatingFiles || incoming.length === 0) return;

      setValidatingFiles(true);
      setError(null);

      const currentQueue = queueRef.current;
      const runningItems: QueuedImageItem[] = [...currentQueue];
      const accepted: QueuedImageItem[] = [];
      const rejectionReasons: string[] = [];
      let runningBytes = currentQueue.reduce((sum, item) => sum + item.size, 0);
      let duplicateCount = 0;

      try {
        for (let i = 0; i < incoming.length; i++) {
          const file = incoming[i];
          try {
            const policyCheck = validateSingleFile(file, {
              maxBytes: MAX_IMAGE_BYTES,
              allowedMimeTypes: file.type
                ? ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
                : [],
            });
            if (!policyCheck.ok) {
              const firstViolation = policyCheck.violations[0];
              throw new ImageToPdfError(
                firstViolation?.message ??
                  interpolateTemplate(t.acceptFailedTemplate, { name: file.name }),
                firstViolation?.code === 'too-large' ? 'file-too-large' : 'unsupported-file',
              );
            }
            validateImageFileMeta({ name: file.name, size: file.size, type: file.type });
            validateBatchCapacity(runningItems.length, runningBytes, 1, file.size);

            const bytes = await file.arrayBuffer();
            const verifiedMime = validateImageBuffer(bytes, file.name);
            const { width, height } = await probeImageDimensions(bytes, verifiedMime, file.name);

            const duplicate = isDuplicateImageMeta(runningItems, {
              name: file.name,
              size: file.size,
            });
            if (duplicate) duplicateCount++;

            const cleanBlob = new Blob([bytes], { type: verifiedMime });
            const previewUrl = URL.createObjectURL(cleanBlob);

            const item: QueuedImageItem = {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${i}`,
              file,
              name: file.name,
              size: file.size,
              mime: verifiedMime,
              width,
              height,
              previewUrl,
              isDuplicate: duplicate,
            };

            runningItems.push(item);
            runningBytes += file.size;
            accepted.push(item);
          } catch (err) {
            const msg =
              err instanceof ImageToPdfError
                ? locale === 'en'
                  ? err.message
                  : t.errorMessages[err.code]
                : locale === 'en' && err instanceof Error
                  ? err.message
                  : interpolateTemplate(t.acceptFailedTemplate, { name: file.name });
            rejectionReasons.push(msg);
          }
        }

        if (accepted.length > 0) {
          clearGeneratedResult();
          setQueue((prev) => [...prev, ...accepted]);
          const msg = interpolateTemplate(
            accepted.length === 1 ? t.addedSingleTemplate : t.addedPluralTemplate,
            { count: accepted.length },
          );
          setStatusAnnouncement(msg);
          if (duplicateCount > 0) {
            showToast(
              interpolateTemplate(t.addedDuplicateTemplate, {
                count: accepted.length,
                duplicates: duplicateCount,
              }),
              'info',
            );
          } else {
            showToast(msg, 'success');
          }
        }

        if (rejectionReasons.length > 0) {
          const combinedError = rejectionReasons.slice(0, 3).join(' ');
          const extra =
            rejectionReasons.length > 3
              ? interpolateTemplate(t.extraRejectedTemplate, {
                  count: rejectionReasons.length - 3,
                })
              : '';
          setError(`${combinedError}${extra}`);
          setStatusAnnouncement(
            interpolateTemplate(t.rejectedStatusTemplate, { count: rejectionReasons.length }),
          );
        }
      } finally {
        setValidatingFiles(false);
      }
    },
    [clearGeneratedResult, locale, processing, t, validatingFiles],
  );

  const onAddMoreInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const files = e.currentTarget.files;
      if (files && files.length > 0) {
        void handleIncomingFiles(Array.from(files));
      }
      e.currentTarget.value = '';
    },
    [handleIncomingFiles],
  );

  const moveItem = useCallback(
    (fromIndex: number, toIndex: number) => {
      if (processing) return;
      setQueue((prev) => {
        if (
          fromIndex < 0 ||
          toIndex < 0 ||
          fromIndex >= prev.length ||
          toIndex >= prev.length ||
          fromIndex === toIndex
        ) {
          return prev;
        }
        const next = [...prev];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        setStatusAnnouncement(
          interpolateTemplate(t.movedStatusTemplate, {
            name: moved.name,
            page: toIndex + 1,
          }),
        );
        return next;
      });
      clearGeneratedResult();
    },
    [clearGeneratedResult, processing, t.movedStatusTemplate],
  );

  const removeItem = useCallback(
    (id: string) => {
      if (processing) return;
      setQueue((prev) => {
        const target = prev.find((item) => item.id === id);
        if (target) {
          URL.revokeObjectURL(target.previewUrl);
          setStatusAnnouncement(
            interpolateTemplate(t.removedStatusTemplate, { name: target.name }),
          );
        }
        return prev.filter((item) => item.id !== id);
      });
      clearGeneratedResult();
      setError(null);
    },
    [clearGeneratedResult, processing, t.removedStatusTemplate],
  );

  const handleReset = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    for (const item of queueRef.current) {
      URL.revokeObjectURL(item.previewUrl);
    }
    setQueue([]);
    clearGeneratedResult();
    setPageSize(DEFAULT_CONVERSION_CONFIG.pageSize);
    setOrientation(DEFAULT_CONVERSION_CONFIG.orientation);
    setMargin(DEFAULT_CONVERSION_CONFIG.margin);
    setFitMode(DEFAULT_CONVERSION_CONFIG.fitMode);
    setBgMode('white');
    setCustomBgHex('#2563eb');
    setOutputName('ahadex-images.pdf');
    setProcessing(false);
    setProgress(null);
    setError(null);
    setStatusAnnouncement(t.resetStatus);
  }, [clearGeneratedResult, t.resetStatus]);

  const handleCancel = useCallback(() => {
    abortControllerRef.current?.abort();
    setStatusAnnouncement(t.cancellingStatus);
  }, [t.cancellingStatus]);

  const handleGeneratePdf = useCallback(async () => {
    if (processing || validatingFiles) return;
    if (queue.length === 0) {
      setError(t.noImagesError);
      return;
    }

    clearGeneratedResult();
    setError(null);
    setProcessing(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const backgroundHex = resolveBgHex(bgMode, customBgHex);
    const cleanFilename = sanitizePdfFilename(outputName);

    try {
      const { generatePdfFromImages, isValidPdfSignature } = await import('./engine/pdf-generator');
      const result = await generatePdfFromImages(
        queue.map((item) => ({
          name: item.name,
          mime: item.mime,
          width: item.width,
          height: item.height,
          readBytes: () => item.file.arrayBuffer(),
        })),
        {
          pageSize,
          orientation,
          margin,
          fitMode,
          backgroundHex,
        },
        {
          outputName: cleanFilename,
          signal: controller.signal,
          onProgress: (p) => {
            setProgress(p);
          },
        },
      );

      if (!isValidPdfSignature(result.bytes) || result.outputSize <= 0) {
        throw new ImageToPdfError(
          'Generated output was not a valid PDF document.',
          'pdf-generation-failed',
        );
      }

      const marginPt = getMarginPoints(margin);
      const visuals: PageVisualSnapshot[] = result.pageSummaries.map((page, idx) => ({
        pageNumber: page.pageNumber,
        sourceName: page.sourceName,
        previewUrl: queue[idx]?.previewUrl ?? '',
        widthPt: page.widthPt,
        heightPt: page.heightPt,
        marginPt,
        fitMode,
        backgroundHex,
      }));

      const blob = new Blob([result.bytes.slice().buffer], { type: 'application/pdf' });
      const pdfUrl = URL.createObjectURL(blob);
      previewUrlRef.current = pdfUrl;
      setGenerated({ result, blob, previewUrl: pdfUrl, visuals });
      setProgress(null);
      setStatusAnnouncement(
        interpolateTemplate(t.readyStatusTemplate, {
          name: result.outputName,
          pages: result.pageCount,
          size: formatBytes(result.outputSize),
        }),
      );
      showToast(
        interpolateTemplate(t.createdToastTemplate, {
          name: result.outputName,
          pages: result.pageCount,
        }),
        'success',
      );
    } catch (err) {
      setProgress(null);
      const isCancelled = err instanceof ImageToPdfError && err.code === 'cancelled';
      const msg = isCancelled
        ? t.cancelledMessage
        : err instanceof ImageToPdfError
          ? locale === 'en'
            ? err.message
            : t.errorMessages[err.code]
          : locale === 'en' && err instanceof Error
            ? err.message
            : t.errorMessages['pdf-generation-failed'];
      setError(msg);
      setStatusAnnouncement(msg);
    } finally {
      abortControllerRef.current = null;
      setProcessing(false);
    }
  }, [
    bgMode,
    clearGeneratedResult,
    customBgHex,
    fitMode,
    locale,
    margin,
    orientation,
    outputName,
    pageSize,
    processing,
    queue,
    t,
    validatingFiles,
  ]);

  const handleDownloadPdf = useCallback(() => {
    if (!generated || generated.blob.size <= 0) return;
    triggerBlobDownload(generated.blob, generated.result.outputName);
    showToast(
      interpolateTemplate(t.downloadingToastTemplate, {
        name: generated.result.outputName,
      }),
      'success',
    );
  }, [generated, t.downloadingToastTemplate]);

  // Drag-and-drop card reorder handlers
  const handleCardDragStart = useCallback(
    (index: number) => (e: DragEvent<HTMLLIElement>) => {
      if (processing) return;
      setDraggedIndex(index);
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(index));
    },
    [processing],
  );

  const handleCardDragOver = useCallback(
    (index: number) => (e: DragEvent<HTMLLIElement>) => {
      if (processing || draggedIndex === null) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (dragOverIndex !== index) {
        setDragOverIndex(index);
      }
    },
    [dragOverIndex, draggedIndex, processing],
  );

  const handleCardDrop = useCallback(
    (targetIndex: number) => (e: DragEvent<HTMLLIElement>) => {
      e.preventDefault();
      const sourceText = e.dataTransfer.getData('text/plain');
      const sourceIndex = draggedIndex ?? Number.parseInt(sourceText, 10);
      setDraggedIndex(null);
      setDragOverIndex(null);
      if (Number.isInteger(sourceIndex) && sourceIndex !== targetIndex) {
        moveItem(sourceIndex, targetIndex);
      }
    },
    [draggedIndex, moveItem],
  );

  const handleCardDragEnd = useCallback(() => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  }, []);

  const backgroundHex = resolveBgHex(bgMode, customBgHex);
  const localizedProgressMessage = progress
    ? locale === 'en'
      ? progress.message
      : interpolateTemplate(t.stageMessages[progress.stage], {
          current: progress.currentIndex ?? 1,
          total: progress.totalImages ?? queue.length,
        })
    : '';

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="sr-only" aria-live="polite" role="status">
        {statusAnnouncement}
      </div>

      <div className="rounded-xl border border-[#e6e2d8] bg-white p-4 shadow-xs sm:p-6">
        {queue.length === 0 ? (
          <Dropzone
            accept={ACCEPT}
            multiple
            onChange={(files) => void handleIncomingFiles(files)}
            disabled={processing || validatingFiles}
            hint={t.dropzoneHint}
          />
        ) : (
          <div className="space-y-6">
            {/* Queue summary bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {interpolateTemplate(t.queueHeadingTemplate, {
                    count: queue.length,
                    max: MAX_FILES_PER_BATCH,
                  })}
                </h2>
                <p className="text-xs text-slate-600">
                  {interpolateTemplate(t.queueSublineTemplate, {
                    size: formatBytes(totalInputBytes),
                  })}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={processing || validatingFiles || queue.length >= MAX_FILES_PER_BATCH}
                  onClick={() => addMoreInputRef.current?.click()}
                >
                  {t.addMoreImages}
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={processing || validatingFiles}
                  onClick={handleReset}
                >
                  {t.clearAll}
                </Button>
                <input
                  ref={addMoreInputRef}
                  type="file"
                  accept={ACCEPT}
                  multiple
                  aria-label={t.addMoreAria}
                  onChange={onAddMoreInputChange}
                  className="hidden"
                />
              </div>
            </div>

            {/* Interactive image queue grid */}
            <ul
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
              aria-label={t.queueListAria}
              data-testid="img-to-pdf-queue"
            >
              {queue.map((item, idx) => {
                const isDragging = draggedIndex === idx;
                const isDropTarget = dragOverIndex === idx && draggedIndex !== idx;
                return (
                  <li
                    key={item.id}
                    draggable={!processing}
                    onDragStart={handleCardDragStart(idx)}
                    onDragOver={handleCardDragOver(idx)}
                    onDrop={handleCardDrop(idx)}
                    onDragEnd={handleCardDragEnd}
                    data-testid={`img-queue-item-${idx}`}
                    className={`flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/70 p-3 transition-shadow ${
                      isDragging ? 'img-to-pdf-card-dragging' : ''
                    } ${isDropTarget ? 'img-to-pdf-card-drop-target' : ''}`}
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                          {interpolateTemplate(t.pageBadgeTemplate, {
                            page: String(idx + 1).padStart(2, '0'),
                          })}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {item.isDuplicate && (
                            <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                              {t.duplicateBadge}
                            </span>
                          )}
                          <span
                            className="cursor-grab text-xs font-medium text-slate-500 select-none"
                            title={t.dragTitle}
                            aria-hidden="true"
                          >
                            {t.dragLabel}
                          </span>
                        </div>
                      </div>

                      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
                        <img
                          src={item.previewUrl}
                          alt={interpolateTemplate(t.thumbnailAltTemplate, { name: item.name })}
                          className="h-32 w-full object-contain p-1"
                        />
                      </div>

                      <p
                        className="mt-2 truncate text-xs font-semibold text-slate-900"
                        title={item.name}
                        dir="ltr"
                      >
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600" dir="ltr">
                        {item.width}×{item.height} px · {formatBytes(item.size)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-slate-200 pt-2.5">
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={processing || idx === 0}
                          aria-label={interpolateTemplate(t.moveUpAriaTemplate, {
                            name: item.name,
                          })}
                          onClick={() => moveItem(idx, idx - 1)}
                        >
                          {t.upButton}
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={processing || idx === queue.length - 1}
                          aria-label={interpolateTemplate(t.moveDownAriaTemplate, {
                            name: item.name,
                          })}
                          onClick={() => moveItem(idx, idx + 1)}
                        >
                          {t.downButton}
                        </Button>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={processing}
                        aria-label={interpolateTemplate(t.removeAriaTemplate, { name: item.name })}
                        onClick={() => removeItem(item.id)}
                      >
                        {t.removeButton}
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* PDF Configuration Panel */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
              <h3 className="text-sm font-bold text-slate-900">{t.settingsHeading}</h3>

              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">{t.pageSizeLabel}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {PAGE_SIZE_IDS.map((id) => (
                      <Button
                        key={id}
                        size="sm"
                        variant={pageSize === id ? 'primary' : 'secondary'}
                        aria-pressed={pageSize === id}
                        disabled={processing}
                        onClick={() => {
                          setPageSize(id);
                          clearGeneratedResult();
                        }}
                      >
                        {t.pageSizes[id]}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">
                    {t.orientationLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {ORIENTATION_IDS.map((id) => (
                      <Button
                        key={id}
                        size="sm"
                        variant={orientation === id ? 'primary' : 'secondary'}
                        aria-pressed={orientation === id}
                        disabled={processing}
                        onClick={() => {
                          setOrientation(id);
                          clearGeneratedResult();
                        }}
                      >
                        {t.orientations[id]}
                      </Button>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600">{t.orientationHint}</p>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">{t.marginLabel}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {MARGIN_IDS.map((id) => (
                      <Button
                        key={id}
                        size="sm"
                        variant={margin === id ? 'primary' : 'secondary'}
                        aria-pressed={margin === id}
                        disabled={processing}
                        onClick={() => {
                          setMargin(id);
                          clearGeneratedResult();
                        }}
                      >
                        {t.margins[id]}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">{t.fitModeLabel}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {FIT_MODE_IDS.map((id) => (
                      <Button
                        key={id}
                        size="sm"
                        variant={fitMode === id ? 'primary' : 'secondary'}
                        aria-pressed={fitMode === id}
                        disabled={processing}
                        onClick={() => {
                          setFitMode(id);
                          clearGeneratedResult();
                        }}
                      >
                        {t.fitModes[id]}
                      </Button>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600">
                    {fitMode === 'fill' ? t.fitHintFill : t.fitHintFit}
                  </p>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">{t.backgroundLabel}</p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {BG_MODE_IDS.map((id) => (
                      <Button
                        key={id}
                        size="sm"
                        variant={bgMode === id ? 'primary' : 'secondary'}
                        aria-pressed={bgMode === id}
                        disabled={processing}
                        onClick={() => {
                          setBgMode(id);
                          clearGeneratedResult();
                        }}
                      >
                        {t.bgModes[id]}
                      </Button>
                    ))}
                    {bgMode === 'custom' && (
                      <label
                        htmlFor={customBgId}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700"
                      >
                        <input
                          id={customBgId}
                          type="color"
                          value={customBgHex}
                          disabled={processing}
                          onChange={(e) => {
                            setCustomBgHex(e.target.value);
                            clearGeneratedResult();
                          }}
                          aria-label={t.customBgAria}
                          className="h-5 w-6 cursor-pointer border-0 bg-transparent p-0"
                        />
                        <span className="font-mono uppercase" dir="ltr">
                          {backgroundHex}
                        </span>
                      </label>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600">
                    {interpolateTemplate(t.backgroundHintTemplate, {
                      hex: backgroundHex.toUpperCase(),
                    })}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor={outputNameId}
                    className="mb-1.5 block text-xs font-semibold text-slate-900"
                  >
                    {t.outputFilenameLabel}
                  </label>
                  <input
                    id={outputNameId}
                    type="text"
                    dir="ltr"
                    value={outputName}
                    disabled={processing}
                    onChange={(e) => setOutputName(e.target.value)}
                    placeholder="ahadex-images.pdf"
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>
            </div>

            {/* Primary conversion action */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={() => void handleGeneratePdf()}
                disabled={processing || validatingFiles || queue.length === 0}
              >
                {processing ? (
                  <span className="inline-flex items-center gap-2">
                    <Spinner size="sm" /> {t.buildingButton}
                  </span>
                ) : (
                  interpolateTemplate(
                    queue.length === 1 ? t.convertButtonSingle : t.convertButtonPlural,
                    { count: queue.length },
                  )
                )}
              </Button>
              <Button
                variant="secondary"
                onClick={handleReset}
                disabled={processing || validatingFiles}
              >
                {t.resetButton}
              </Button>
            </div>
          </div>
        )}

        {validatingFiles && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-700">
            <Spinner size="sm" />
            <span>{t.validatingMessage}</span>
          </div>
        )}

        {error && (
          <div className="mt-4" data-testid="img-to-pdf-error">
            <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
          </div>
        )}

        {processing && progress && (
          <div
            className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
            data-testid="img-to-pdf-progress"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Spinner size="md" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">{localizedProgressMessage}</p>
                  <p className="text-xs text-slate-600">
                    {progress.cancellable ? t.progressCancellable : t.progressAtomic}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant="secondary"
                disabled={!progress.cancellable}
                onClick={handleCancel}
              >
                {t.cancelButton}
              </Button>
            </div>
            <div className="mt-4">
              {progress.percent !== null ? (
                <ProgressBar value={progress.percent} label={localizedProgressMessage} />
              ) : (
                <div
                  className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
                  role="progressbar"
                  aria-label={localizedProgressMessage}
                  aria-valuetext={t.progressInProgress}
                >
                  <div className="h-full w-1/3 animate-pulse rounded-full bg-brand-600" />
                </div>
              )}
            </div>
          </div>
        )}

        {generated && (
          <div
            className="mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 sm:p-5"
            data-testid="img-to-pdf-result"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900" dir="ltr">
                  {generated.result.outputName}
                </h2>
                <p className="mt-0.5 text-xs text-slate-700">
                  {interpolateTemplate(t.resultStatsTemplate, {
                    pageLabel: interpolateTemplate(
                      generated.result.pageCount === 1 ? t.pageSingle : t.pagePlural,
                      { count: generated.result.pageCount },
                    ),
                    outputSize: formatBytes(generated.result.outputSize),
                    inputSize: formatBytes(generated.result.inputTotalBytes),
                    ms: generated.result.durationMs,
                  })}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={handleDownloadPdf}>{t.downloadPdfButton}</Button>
                <Button variant="secondary" onClick={() => setShowPdfPreview((prev) => !prev)}>
                  {showPdfPreview ? t.hidePreviewButton : t.showPreviewButton}
                </Button>
                <Button variant="secondary" onClick={handleReset}>
                  {t.convertNewBatchButton}
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="mb-2 text-xs font-semibold text-slate-900">{t.pageSummaryHeading}</p>
              <ul className="grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                {generated.result.pageSummaries.map((page) => (
                  <li key={page.pageNumber} className="truncate">
                    <span className="font-mono font-semibold text-slate-900" dir="ltr">
                      P{String(page.pageNumber).padStart(2, '0')}:
                    </span>{' '}
                    <span dir="ltr">{page.sourceName}</span> (
                    <span dir="ltr">
                      {Math.round(page.widthPt)}×{Math.round(page.heightPt)} pt
                    </span>{' '}
                    · {t.orientationNames[page.orientation]})
                  </li>
                ))}
              </ul>
            </div>

            {showPdfPreview && (
              <div className="space-y-3" data-testid="img-to-pdf-preview">
                {typeof navigator !== 'undefined' &&
                'pdfViewerEnabled' in navigator &&
                !navigator.pdfViewerEnabled ? (
                  <div className="rounded-lg border border-slate-200 bg-slate-100 p-4">
                    <p className="mb-3 text-xs font-semibold text-slate-800">
                      {interpolateTemplate(t.visualPreviewHeadingTemplate, {
                        pageLabel: interpolateTemplate(
                          generated.visuals.length === 1 ? t.pageSingle : t.pagePlural,
                          { count: generated.visuals.length },
                        ),
                      })}
                    </p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {generated.visuals.map((v) => {
                        const padPctX =
                          v.widthPt > 0 ? Math.min(25, (v.marginPt / v.widthPt) * 100) : 0;
                        const padPctY =
                          v.heightPt > 0 ? Math.min(25, (v.marginPt / v.heightPt) * 100) : 0;
                        return (
                          <div
                            key={v.pageNumber}
                            className="flex flex-col items-center rounded-md border border-slate-300 bg-white p-2 shadow-xs"
                          >
                            <div
                              className="relative flex w-full items-center justify-center overflow-hidden border border-slate-200"
                              style={{
                                aspectRatio: `${v.widthPt} / ${v.heightPt}`,
                                maxHeight: '220px',
                                backgroundColor: v.backgroundHex,
                                padding: `${padPctY}% ${padPctX}%`,
                              }}
                            >
                              {v.previewUrl && (
                                <img
                                  src={v.previewUrl}
                                  alt={interpolateTemplate(t.pagePreviewAltTemplate, {
                                    page: v.pageNumber,
                                    name: v.sourceName,
                                  })}
                                  className={`h-full w-full ${
                                    v.fitMode === 'fill' ? 'object-cover' : 'object-contain'
                                  }`}
                                />
                              )}
                            </div>
                            <p className="mt-1.5 w-full truncate text-center text-[11px] font-medium text-slate-700">
                              {interpolateTemplate(t.visualPageLabelTemplate, {
                                page: v.pageNumber,
                                dims: `${Math.round(v.widthPt)}×${Math.round(v.heightPt)}`,
                              })}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <>
                    <iframe
                      title={interpolateTemplate(t.iframeTitleTemplate, {
                        name: generated.result.outputName,
                      })}
                      src={generated.previewUrl}
                      className="img-to-pdf-preview-frame"
                    />
                    <p className="text-[11px] text-slate-600">{t.iframeFallbackNote}</p>
                  </>
                )}
              </div>
            )}

            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        )}
      </div>
    </div>
  );
}
