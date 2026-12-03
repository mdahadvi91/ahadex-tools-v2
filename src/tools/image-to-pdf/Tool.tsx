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
import Button from '../../components/ui/Button';
import Dropzone from '../../components/ui/Dropzone';
import ErrorMessage from '../../components/ui/ErrorMessage';
import ProgressBar from '../../components/ui/ProgressBar';
import Spinner from '../../components/ui/Spinner';
import { showToast } from '../../components/ui/Toast';
import { triggerBlobDownload } from '../../lib/download-blob';
import { formatBytes } from '../../lib/format-bytes';
import { validateSingleFile } from '../../platform/security/file-policy';
import {
  DEFAULT_CONVERSION_CONFIG,
  MAX_FILES_PER_BATCH,
  MAX_IMAGE_BYTES,
  generatePdfFromImages,
  getMarginPoints,
  isDuplicateImageMeta,
  isValidPdfSignature,
  probeImageDimensions,
  sanitizePdfFilename,
  validateBatchCapacity,
  validateImageBuffer,
  validateImageFileMeta,
} from './engine';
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

const PAGE_SIZE_OPTIONS: readonly { id: PageSizeOption; label: string }[] = [
  { id: 'a4', label: 'A4' },
  { id: 'letter', label: 'Letter' },
  { id: 'legal', label: 'Legal' },
  { id: 'fit-to-image', label: 'Fit to Image' },
];

const ORIENTATION_OPTIONS: readonly { id: PageOrientationOption; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'portrait', label: 'Portrait' },
  { id: 'landscape', label: 'Landscape' },
];

const MARGIN_OPTIONS: readonly { id: PageMarginOption; label: string }[] = [
  { id: 'none', label: 'No Margin' },
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
];

const FIT_MODE_OPTIONS: readonly { id: ImageFitMode; label: string }[] = [
  { id: 'fit', label: 'Fit to Page' },
  { id: 'fill', label: 'Fill Page' },
];

const BG_MODE_OPTIONS: readonly { id: PdfBackgroundMode; label: string; hex?: string }[] = [
  { id: 'white', label: 'White', hex: '#ffffff' },
  { id: 'light-gray', label: 'Light Gray', hex: '#f1f5f9' },
  { id: 'black', label: 'Black', hex: '#000000' },
  { id: 'custom', label: 'Custom' },
];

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
                firstViolation?.message ?? `Could not accept "${file.name}".`,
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
            const msg = err instanceof Error ? err.message : `Could not accept "${file.name}".`;
            rejectionReasons.push(msg);
          }
        }

        if (accepted.length > 0) {
          clearGeneratedResult();
          setQueue((prev) => [...prev, ...accepted]);
          const msg = `Added ${accepted.length} image${accepted.length === 1 ? '' : 's'} to PDF queue.`;
          setStatusAnnouncement(msg);
          if (duplicateCount > 0) {
            showToast(
              `Added ${accepted.length} image${accepted.length === 1 ? '' : 's'} (${duplicateCount} duplicate marked).`,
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
              ? ` (${rejectionReasons.length - 3} more file(s) rejected.)`
              : '';
          setError(`${combinedError}${extra}`);
          setStatusAnnouncement(`Rejected ${rejectionReasons.length} file(s).`);
        }
      } finally {
        setValidatingFiles(false);
      }
    },
    [clearGeneratedResult, processing, validatingFiles],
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
        setStatusAnnouncement(`Moved ${moved.name} to page ${toIndex + 1}.`);
        return next;
      });
      clearGeneratedResult();
    },
    [clearGeneratedResult, processing],
  );

  const removeItem = useCallback(
    (id: string) => {
      if (processing) return;
      setQueue((prev) => {
        const target = prev.find((item) => item.id === id);
        if (target) {
          URL.revokeObjectURL(target.previewUrl);
          setStatusAnnouncement(`Removed ${target.name} from queue.`);
        }
        return prev.filter((item) => item.id !== id);
      });
      clearGeneratedResult();
      setError(null);
    },
    [clearGeneratedResult, processing],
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
    setStatusAnnouncement('Workspace reset to initial state.');
  }, [clearGeneratedResult]);

  const handleCancel = useCallback(() => {
    abortControllerRef.current?.abort();
    setStatusAnnouncement('Cancelling PDF generation...');
  }, []);

  const handleGeneratePdf = useCallback(async () => {
    if (processing || validatingFiles) return;
    if (queue.length === 0) {
      setError('Please upload at least one JPG, PNG, or WebP image first.');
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
        `PDF ready: ${result.outputName}, ${result.pageCount} pages, ${formatBytes(result.outputSize)}.`,
      );
      showToast(`Created ${result.outputName} (${result.pageCount} pages).`, 'success');
    } catch (err) {
      setProgress(null);
      const isCancelled = err instanceof ImageToPdfError && err.code === 'cancelled';
      const msg = isCancelled
        ? 'PDF generation was cancelled. Your uploaded images are still ready if you want to convert again.'
        : err instanceof Error
          ? err.message
          : 'Could not generate PDF from the selected images.';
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
    margin,
    orientation,
    outputName,
    pageSize,
    processing,
    queue,
    validatingFiles,
  ]);

  const handleDownloadPdf = useCallback(() => {
    if (!generated || generated.blob.size <= 0) return;
    triggerBlobDownload(generated.blob, generated.result.outputName);
    showToast(`Downloading ${generated.result.outputName}`, 'success');
  }, [generated]);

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
            hint="JPG, JPEG, PNG, or WebP · Up to 50 images (20 MB each, 200 MB batch max) · 100% browser-side"
          />
        ) : (
          <div className="space-y-6">
            {/* Queue summary bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Page Order ({queue.length} of {MAX_FILES_PER_BATCH} images)
                </h2>
                <p className="text-xs text-slate-600">
                  Total input size: {formatBytes(totalInputBytes)} · Drag cards or use Up/Down
                  buttons to arrange PDF pages
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={processing || validatingFiles || queue.length >= MAX_FILES_PER_BATCH}
                  onClick={() => addMoreInputRef.current?.click()}
                >
                  Add More Images
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={processing || validatingFiles}
                  onClick={handleReset}
                >
                  Clear All
                </Button>
                <input
                  ref={addMoreInputRef}
                  type="file"
                  accept={ACCEPT}
                  multiple
                  aria-label="Add more images to PDF"
                  onChange={onAddMoreInputChange}
                  className="hidden"
                />
              </div>
            </div>

            {/* Interactive image queue grid */}
            <ul
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
              aria-label="Uploaded images for PDF conversion"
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
                          Page {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {item.isDuplicate && (
                            <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                              Duplicate
                            </span>
                          )}
                          <span
                            className="cursor-grab text-xs font-medium text-slate-500 select-none"
                            title="Drag card to reorder"
                            aria-hidden="true"
                          >
                            :: Drag
                          </span>
                        </div>
                      </div>

                      <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
                        <img
                          src={item.previewUrl}
                          alt={`Thumbnail preview for ${item.name}`}
                          className="h-32 w-full object-contain p-1"
                        />
                      </div>

                      <p
                        className="mt-2 truncate text-xs font-semibold text-slate-900"
                        title={item.name}
                      >
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600">
                        {item.width}×{item.height} px · {formatBytes(item.size)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-slate-200 pt-2.5">
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={processing || idx === 0}
                          aria-label={`Move ${item.name} earlier`}
                          onClick={() => moveItem(idx, idx - 1)}
                        >
                          Up
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={processing || idx === queue.length - 1}
                          aria-label={`Move ${item.name} later`}
                          onClick={() => moveItem(idx, idx + 1)}
                        >
                          Down
                        </Button>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={processing}
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* PDF Configuration Panel */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
              <h3 className="text-sm font-bold text-slate-900">PDF Page &amp; Layout Settings</h3>

              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">Page Size</p>
                  <div className="flex flex-wrap gap-1.5">
                    {PAGE_SIZE_OPTIONS.map((opt) => (
                      <Button
                        key={opt.id}
                        size="sm"
                        variant={pageSize === opt.id ? 'primary' : 'secondary'}
                        aria-pressed={pageSize === opt.id}
                        disabled={processing}
                        onClick={() => {
                          setPageSize(opt.id);
                          clearGeneratedResult();
                        }}
                      >
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">Page Orientation</p>
                  <div className="flex flex-wrap gap-1.5">
                    {ORIENTATION_OPTIONS.map((opt) => (
                      <Button
                        key={opt.id}
                        size="sm"
                        variant={orientation === opt.id ? 'primary' : 'secondary'}
                        aria-pressed={orientation === opt.id}
                        disabled={processing}
                        onClick={() => {
                          setOrientation(opt.id);
                          clearGeneratedResult();
                        }}
                      >
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600">
                    Auto matches portrait/landscape to each photo’s own aspect ratio.
                  </p>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">Page Margins</p>
                  <div className="flex flex-wrap gap-1.5">
                    {MARGIN_OPTIONS.map((opt) => (
                      <Button
                        key={opt.id}
                        size="sm"
                        variant={margin === opt.id ? 'primary' : 'secondary'}
                        aria-pressed={margin === opt.id}
                        disabled={processing}
                        onClick={() => {
                          setMargin(opt.id);
                          clearGeneratedResult();
                        }}
                      >
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">Image Fit Mode</p>
                  <div className="flex flex-wrap gap-1.5">
                    {FIT_MODE_OPTIONS.map((opt) => (
                      <Button
                        key={opt.id}
                        size="sm"
                        variant={fitMode === opt.id ? 'primary' : 'secondary'}
                        aria-pressed={fitMode === opt.id}
                        disabled={processing}
                        onClick={() => {
                          setFitMode(opt.id);
                          clearGeneratedResult();
                        }}
                      >
                        {opt.label}
                      </Button>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600">
                    {fitMode === 'fill'
                      ? 'Fill Page expands the image to cover the printable box and may center-crop overhanging edges.'
                      : 'Fit to Page keeps 100% of the image intact with zero cropping.'}
                  </p>
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-slate-900">
                    Page &amp; Transparency Background
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {BG_MODE_OPTIONS.map((opt) => (
                      <Button
                        key={opt.id}
                        size="sm"
                        variant={bgMode === opt.id ? 'primary' : 'secondary'}
                        aria-pressed={bgMode === opt.id}
                        disabled={processing}
                        onClick={() => {
                          setBgMode(opt.id);
                          clearGeneratedResult();
                        }}
                      >
                        {opt.label}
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
                          aria-label="Choose custom PDF background color"
                          className="h-5 w-6 cursor-pointer border-0 bg-transparent p-0"
                        />
                        <span className="font-mono uppercase">{backgroundHex}</span>
                      </label>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600">
                    Transparent PNG and WebP areas are composited onto {backgroundHex.toUpperCase()}{' '}
                    in the PDF.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor={outputNameId}
                    className="mb-1.5 block text-xs font-semibold text-slate-900"
                  >
                    Output PDF Filename
                  </label>
                  <input
                    id={outputNameId}
                    type="text"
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
                    <Spinner size="sm" /> Building PDF...
                  </span>
                ) : (
                  `Convert ${queue.length} Image${queue.length === 1 ? '' : 's'} to PDF`
                )}
              </Button>
              <Button
                variant="secondary"
                onClick={handleReset}
                disabled={processing || validatingFiles}
              >
                Reset
              </Button>
            </div>
          </div>
        )}

        {validatingFiles && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-700">
            <Spinner size="sm" />
            <span>Validating image signatures and decoding dimensions locally...</span>
          </div>
        )}

        {error && (
          <div className="mt-4" data-testid="img-to-pdf-error">
            <ErrorMessage title="Image to PDF notice">{error}</ErrorMessage>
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
                  <p className="text-sm font-semibold text-slate-900">{progress.message}</p>
                  <p className="text-xs text-slate-600">
                    {progress.cancellable
                      ? 'Processing locally in your browser memory.'
                      : 'Writing final PDF structure (cannot be interrupted mid-write).'}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                variant="secondary"
                disabled={!progress.cancellable}
                onClick={handleCancel}
              >
                Cancel
              </Button>
            </div>
            <div className="mt-4">
              {progress.percent !== null ? (
                <ProgressBar value={progress.percent} label={progress.message} />
              ) : (
                <div
                  className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
                  role="progressbar"
                  aria-label={progress.message}
                  aria-valuetext="In progress"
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
                <h2 className="text-base font-bold text-slate-900">
                  {generated.result.outputName}
                </h2>
                <p className="mt-0.5 text-xs text-slate-700">
                  {generated.result.pageCount} page
                  {generated.result.pageCount === 1 ? '' : 's'} · PDF size:{' '}
                  {formatBytes(generated.result.outputSize)} (from{' '}
                  {formatBytes(generated.result.inputTotalBytes)}) · Built in{' '}
                  {generated.result.durationMs} ms
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={handleDownloadPdf}>Download PDF</Button>
                <Button variant="secondary" onClick={() => setShowPdfPreview((prev) => !prev)}>
                  {showPdfPreview ? 'Hide PDF Preview' : 'Preview PDF'}
                </Button>
                <Button variant="secondary" onClick={handleReset}>
                  Convert New Batch
                </Button>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="mb-2 text-xs font-semibold text-slate-900">Generated Page Summary</p>
              <ul className="grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
                {generated.result.pageSummaries.map((page) => (
                  <li key={page.pageNumber} className="truncate">
                    <span className="font-mono font-semibold text-slate-900">
                      P{String(page.pageNumber).padStart(2, '0')}:
                    </span>{' '}
                    {page.sourceName} ({Math.round(page.widthPt)}×{Math.round(page.heightPt)} pt ·{' '}
                    {page.orientation})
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
                      Visual PDF Page Sheet Preview ({generated.visuals.length} page
                      {generated.visuals.length === 1 ? '' : 's'})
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
                                  alt={`Page ${v.pageNumber} preview: ${v.sourceName}`}
                                  className={`h-full w-full ${
                                    v.fitMode === 'fill' ? 'object-cover' : 'object-contain'
                                  }`}
                                />
                              )}
                            </div>
                            <p className="mt-1.5 w-full truncate text-center text-[11px] font-medium text-slate-700">
                              Page {v.pageNumber} · {Math.round(v.widthPt)}×{Math.round(v.heightPt)}{' '}
                              pt
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <>
                    <iframe
                      title={`PDF preview for ${generated.result.outputName}`}
                      src={generated.previewUrl}
                      className="img-to-pdf-preview-frame"
                    />
                    <p className="text-[11px] text-slate-600">
                      If your browser blocks inline PDF embeds, use the Download PDF button above to
                      open the file directly.
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
