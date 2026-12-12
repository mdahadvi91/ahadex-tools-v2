/**
 * Interactive Merge PDF tool UI with upfront page-count validation, file reordering,
 * custom output naming, and client-side pdf-lib merging.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import Dropzone from '../../components/ui/Dropzone';
import ErrorMessage from '../../components/ui/ErrorMessage';
import ProgressBar from '../../components/ui/ProgressBar';
import Spinner from '../../components/ui/Spinner';
import { showToast } from '../../components/ui/Toast';
import type { AppLocale } from '../../i18n/config';
import { useLocale } from '../../i18n/context';
import {
  formatLocalizedPolicyViolations,
  interpolateTemplate,
} from '../../i18n/translations/common';
import { triggerBlobDownload } from '../../lib/download-blob';
import { formatBytes } from '../../lib/format-bytes';
import { validateBatch, validateSingleFile } from '../../platform/security/file-policy';
import { MAX_MERGE_FILES, MAX_MERGED_PAGES, MergePdfError } from './engine/validation';
import { MERGE_PDF_TRANSLATIONS, type MergePdfTranslations } from './translations';

interface QueuedPdf {
  id: string;
  file: File;
  pageCount: number;
}

interface MergedOutput {
  outputName: string;
  totalPages: number;
  sourceCount: number;
  inputTotalBytes: number;
  outputSize: number;
  blob: Blob;
}

function normalizePdfFile(file: File): File {
  if (file.type === 'application/pdf') return file;
  if (file.name.toLowerCase().endsWith('.pdf') && file.type === '') {
    return new File([file], file.name, {
      type: 'application/pdf',
      lastModified: file.lastModified,
    });
  }
  return file;
}

function sanitizeOutputFilename(raw: string): string {
  const trimmed = raw.trim().replace(/[/\\?%*:|"<>]/g, '-');
  const withoutExt = trimmed
    .replace(/\.pdf$/i, '')
    .replace(/^\.+/, '')
    .trim();
  const base = withoutExt || 'merged-document';
  return `${base}.pdf`;
}

function toPdfBlob(bytes: Uint8Array): Blob {
  if (bytes.buffer instanceof ArrayBuffer) {
    if (bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength) {
      return new Blob([bytes.buffer], { type: 'application/pdf' });
    }
    return new Blob([new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)], {
      type: 'application/pdf',
    });
  }
  return new Blob([bytes.slice().buffer], { type: 'application/pdf' });
}

function formatMergeErrorMessage(
  err: unknown,
  locale: AppLocale,
  t: MergePdfTranslations['tool'],
  fallbackFileName?: string,
): string {
  if (err instanceof MergePdfError) {
    switch (err.code) {
      case 'page-limit-exceeded':
        return interpolateTemplate(t.pageLimitError, {
          totalPages: err.details.totalPages ?? '',
          maxPages: err.details.maxPages ?? MAX_MERGED_PAGES,
        });
      case 'encrypted-pdf':
        return interpolateTemplate(t.encryptedPdfError, {
          fileName: err.details.fileName ?? fallbackFileName ?? 'document.pdf',
        });
      case 'invalid-pdf':
        return interpolateTemplate(t.invalidPdfError, {
          fileName: err.details.fileName ?? fallbackFileName ?? 'document.pdf',
        });
      case 'min-files':
        return t.minFilesError;
      default:
        break;
    }
  }

  if (locale === 'en' && err instanceof Error) {
    return err.message;
  }

  return t.mergeFailedError;
}

export default function Tool() {
  const { locale } = useLocale();
  const t = MERGE_PDF_TRANSLATIONS[locale].tool;

  const [queue, setQueue] = useState<QueuedPdf[]>([]);
  const [outputName, setOutputName] = useState('merged-document.pdf');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [merged, setMerged] = useState<MergedOutput | null>(null);
  const activeAbortRef = useRef<AbortController | null>(null);

  const abortActiveWork = useCallback(() => {
    if (activeAbortRef.current) {
      activeAbortRef.current.abort();
      activeAbortRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      abortActiveWork();
    };
  }, [abortActiveWork]);

  const totalQueuedPages = useMemo(
    () => queue.reduce((sum, item) => sum + item.pageCount, 0),
    [queue],
  );

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      abortActiveWork();
      setError(null);
      const validFiles: File[] = [];

      for (const raw of incoming) {
        const candidate = normalizePdfFile(raw);
        const check = validateSingleFile(candidate, 'pdf');
        if (!check.ok) {
          setError(formatLocalizedPolicyViolations(check.violations, locale));
          continue;
        }
        validFiles.push(candidate);
      }

      if (validFiles.length === 0) return;

      const combinedFiles = [...queue.map((q) => q.file), ...validFiles];
      const batchCheck = validateBatch(combinedFiles, 'pdf');
      if (!batchCheck.ok) {
        setError(formatLocalizedPolicyViolations(batchCheck.violations, locale));
        return;
      }

      const controller = new AbortController();
      activeAbortRef.current = controller;

      try {
        const { inspectMergePdfPageCount } = await import('./engine');
        const inspected: Array<{ file: File; pageCount: number }> = [];
        let incomingPages = 0;

        for (const candidate of validFiles) {
          if (controller.signal.aborted) return;
          try {
            const bytes = await candidate.arrayBuffer();
            const pageCount = await inspectMergePdfPageCount(
              bytes,
              candidate.name,
              controller.signal,
            );
            inspected.push({ file: candidate, pageCount });
            incomingPages += pageCount;
          } catch (err) {
            if (controller.signal.aborted) return;
            setError(formatMergeErrorMessage(err, locale, t, candidate.name));
            return;
          }
        }

        const projectedTotalPages = totalQueuedPages + incomingPages;
        if (projectedTotalPages > MAX_MERGED_PAGES) {
          setMerged(null);
          setError(
            interpolateTemplate(t.pageLimitError, {
              totalPages: projectedTotalPages,
              maxPages: MAX_MERGED_PAGES,
            }),
          );
          return;
        }

        const timestamp = Date.now();
        setQueue((prev) => [
          ...prev,
          ...inspected.map((entry, idx) => ({
            id: `${timestamp}-${prev.length + idx}-${entry.file.name}`,
            file: entry.file,
            pageCount: entry.pageCount,
          })),
        ]);
        setMerged(null);
      } finally {
        if (activeAbortRef.current === controller) {
          activeAbortRef.current = null;
        }
      }
    },
    [abortActiveWork, locale, queue, t, totalQueuedPages],
  );

  const moveItem = useCallback((index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    setQueue((prev) => {
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
    setMerged(null);
  }, []);

  const removeItem = useCallback((id: string) => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
    setMerged(null);
    setError(null);
  }, []);

  const clearAll = useCallback(() => {
    abortActiveWork();
    setQueue([]);
    setMerged(null);
    setError(null);
    setProgress(0);
    setProcessing(false);
  }, [abortActiveWork]);

  const mergeAll = useCallback(async () => {
    if (queue.length < 2) {
      setError(t.minFilesError);
      return;
    }

    if (totalQueuedPages > MAX_MERGED_PAGES) {
      setMerged(null);
      setError(
        interpolateTemplate(t.pageLimitError, {
          totalPages: totalQueuedPages,
          maxPages: MAX_MERGED_PAGES,
        }),
      );
      return;
    }

    abortActiveWork();
    const controller = new AbortController();
    activeAbortRef.current = controller;

    setProcessing(true);
    setError(null);
    setProgress(15);
    setMerged(null);

    try {
      const sources: Array<{ fileName: string; bytes: ArrayBuffer }> = [];
      for (let i = 0; i < queue.length; i++) {
        if (controller.signal.aborted) return;
        const item = queue[i];
        sources.push({
          fileName: item.file.name,
          bytes: await item.file.arrayBuffer(),
        });
        setProgress(Math.round(((i + 1) / queue.length) * 55));
      }
      if (controller.signal.aborted) return;
      setProgress(70);

      const { mergePdfBuffers } = await import('./engine');
      const result = await mergePdfBuffers(sources, { signal: controller.signal });
      if (controller.signal.aborted) return;

      setProgress(100);
      const blob = toPdfBlob(result.bytes);
      setMerged({
        outputName: sanitizeOutputFilename(outputName),
        totalPages: result.totalPages,
        sourceCount: result.sourceCount,
        inputTotalBytes: result.inputTotalBytes,
        outputSize: result.outputSize,
        blob,
      });

      showToast(
        interpolateTemplate(t.toastSuccessTemplate, {
          sources: result.sourceCount,
          pages: result.totalPages,
        }),
        'success',
      );
    } catch (err) {
      if (controller.signal.aborted) return;
      setMerged(null);
      setProgress(0);
      setError(formatMergeErrorMessage(err, locale, t));
    } finally {
      if (activeAbortRef.current === controller) {
        activeAbortRef.current = null;
      }
      setProcessing(false);
    }
  }, [abortActiveWork, locale, outputName, queue, t, totalQueuedPages]);

  const downloadMerged = useCallback(() => {
    if (!merged) return;
    triggerBlobDownload(merged.blob, merged.outputName);
  }, [merged]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-xl border border-[#e6e2d8] bg-white p-6 shadow-xs">
        <Dropzone
          accept="application/pdf,.pdf"
          multiple
          onChange={handleFiles}
          disabled={processing}
          hint={t.dropzoneHint}
        />

        <p className="mt-2 text-xs text-slate-600">
          {interpolateTemplate(t.pageLimitSummary, {
            maxFiles: MAX_MERGE_FILES,
            maxPages: MAX_MERGED_PAGES,
          })}
        </p>

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
          </div>
        )}

        {queue.length > 0 && (
          <div className="mt-6 space-y-6">
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900">
                  {interpolateTemplate(
                    queue.length === 1 ? t.mergeOrderSingle : t.mergeOrderPlural,
                    { count: queue.length },
                  )}
                </h2>
                <span className="text-xs font-medium text-slate-600">
                  {interpolateTemplate(t.totalPagesCounter, {
                    totalPages: totalQueuedPages,
                    maxPages: MAX_MERGED_PAGES,
                  })}
                </span>
              </div>
              <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                {queue.map((item, idx) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-900">
                        <span className="me-2 font-mono text-xs text-slate-600 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span dir="ltr">{item.file.name}</span>
                      </p>
                      <p className="text-xs text-slate-600">
                        {interpolateTemplate(item.pageCount === 1 ? t.pageSingle : t.pagePlural, {
                          count: item.pageCount,
                        })}{' '}
                        · <span dir="ltr">{formatBytes(item.file.size)}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={processing || idx === 0}
                        onClick={() => moveItem(idx, -1)}
                      >
                        {t.moveUp}
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={processing || idx === queue.length - 1}
                        onClick={() => moveItem(idx, 1)}
                      >
                        {t.moveDown}
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={processing}
                        onClick={() => removeItem(item.id)}
                      >
                        {t.remove}
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <label
                htmlFor="merge-output-name"
                className="block text-sm font-medium text-slate-900"
              >
                {t.outputFilenameLabel}
              </label>
              <input
                id="merge-output-name"
                type="text"
                dir="ltr"
                value={outputName}
                onChange={(e) => setOutputName(e.target.value)}
                disabled={processing}
                placeholder="merged-document.pdf"
                className="mt-1.5 w-full max-w-md rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            {processing && (
              <div>
                <ProgressBar value={progress} label={t.progressLabel} />
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button onClick={mergeAll} disabled={processing || queue.length < 2}>
                {processing ? (
                  <span className="inline-flex items-center gap-2">
                    <Spinner size="sm" /> {t.mergingButton}
                  </span>
                ) : (
                  interpolateTemplate(
                    queue.length === 1 ? t.mergeButtonSingle : t.mergeButtonPlural,
                    { count: queue.length },
                  )
                )}
              </Button>
              <Button variant="secondary" onClick={clearAll} disabled={processing}>
                {t.clearButton}
              </Button>
            </div>
          </div>
        )}

        {merged && (
          <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900" dir="ltr">
                  {merged.outputName}
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  {interpolateTemplate(t.resultSummaryTemplate, {
                    pages: merged.totalPages,
                    sources: merged.sourceCount,
                    outputSize: formatBytes(merged.outputSize),
                    inputSize: formatBytes(merged.inputTotalBytes),
                  })}
                </p>
              </div>
              <Button size="sm" onClick={downloadMerged}>
                {t.downloadButton}
              </Button>
            </div>
            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        )}
      </div>
    </div>
  );
}
