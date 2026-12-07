/**
 * Interactive Split PDF workspace with automatic page count detection,
 * range extraction, and single-page burst downloads.
 */

import { useCallback, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import Dropzone from '../../components/ui/Dropzone';
import ErrorMessage from '../../components/ui/ErrorMessage';
import ProgressBar from '../../components/ui/ProgressBar';
import Spinner from '../../components/ui/Spinner';
import { showToast } from '../../components/ui/Toast';
import { useLocale } from '../../i18n/context';
import {
  COMMON_TRANSLATIONS,
  formatLocalizedPolicyViolations,
  interpolateTemplate,
} from '../../i18n/translations/common';
import { triggerBlobDownload, triggerStaggeredDownloads } from '../../lib/download-blob';
import { formatBytes } from '../../lib/format-bytes';
import { buildZipBlobFromItems } from '../../lib/zip-store';
import { validateSingleFile } from '../../platform/security/file-policy';
import { SPLIT_PDF_TRANSLATIONS } from './translations';
import type { SplitMode } from './types';

interface OutputPdfChunk {
  id: string;
  label: string;
  pageNumbers: readonly number[];
  splitMode: SplitMode;
  outputName: string;
  pageCount: number;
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

export default function Tool() {
  const { locale } = useLocale();
  const t = SPLIT_PDF_TRANSLATIONS[locale].tool;
  const commonFileUi = COMMON_TRANSLATIONS[locale].fileUi;

  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [mode, setMode] = useState<SplitMode>('extract-range');
  const [rangeInput, setRangeInput] = useState('1');
  const [processing, setProcessing] = useState(false);
  const [packingZip, setPackingZip] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [chunks, setChunks] = useState<OutputPdfChunk[]>([]);

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      setError(null);
      setChunks([]);
      const raw = incoming[0];
      if (!raw) return;

      const candidate = normalizePdfFile(raw);
      const check = validateSingleFile(candidate, 'pdf');
      if (!check.ok) {
        setError(formatLocalizedPolicyViolations(check.violations, locale));
        return;
      }

      try {
        const { inspectPdfPageCount } = await import('./engine');
        const bytes = await candidate.arrayBuffer();
        const count = await inspectPdfPageCount(bytes, candidate.name);
        setFile(candidate);
        setPageCount(count);
        setRangeInput(count > 1 ? `1-${Math.min(2, count)}` : '1');
      } catch (err) {
        setFile(null);
        setPageCount(null);
        setError(
          locale === 'en' && err instanceof Error
            ? err.message
            : interpolateTemplate(t.inspectFailedError, { fileName: candidate.name }),
        );
      }
    },
    [locale, t.inspectFailedError],
  );

  const clearAll = useCallback(() => {
    setFile(null);
    setPageCount(null);
    setChunks([]);
    setError(null);
    setProgress(0);
  }, []);

  const runSplit = useCallback(async () => {
    if (!file) return;
    setProcessing(true);
    setError(null);
    setProgress(25);
    setChunks([]);

    try {
      const bytes = await file.arrayBuffer();
      setProgress(60);

      const { splitPdfBuffer } = await import('./engine');
      const result = await splitPdfBuffer({
        bytes,
        fileName: file.name,
        mode,
        pageRangeInput: rangeInput,
      });

      const items: OutputPdfChunk[] = result.chunks.map((chunk, idx) => ({
        id: `chunk-${idx}-${chunk.outputName}`,
        label: chunk.label,
        pageNumbers: chunk.pageNumbers,
        splitMode: mode,
        outputName: chunk.outputName,
        pageCount: chunk.pageCount,
        outputSize: chunk.outputSize,
        blob: new Blob([chunk.bytes.slice().buffer], { type: 'application/pdf' }),
      }));

      setChunks(items);
      setProgress(100);
      showToast(
        interpolateTemplate(items.length === 1 ? t.toastCreatedSingle : t.toastCreatedPlural, {
          count: items.length,
        }),
        'success',
      );
    } catch (err) {
      setError(locale === 'en' && err instanceof Error ? err.message : t.splitFailedError);
    } finally {
      setProcessing(false);
    }
  }, [file, locale, mode, rangeInput, t]);

  const downloadOne = useCallback((chunk: OutputPdfChunk) => {
    triggerBlobDownload(chunk.blob, chunk.outputName);
  }, []);

  const downloadAll = useCallback(() => {
    triggerStaggeredDownloads(
      chunks.map((chunk) => ({ blob: chunk.blob, fileName: chunk.outputName })),
    );
  }, [chunks]);

  const downloadZip = useCallback(async () => {
    if (chunks.length === 0 || packingZip) return;
    setPackingZip(true);
    try {
      const zipBlob = await buildZipBlobFromItems(
        chunks.map((chunk) => ({ blob: chunk.blob, fileName: chunk.outputName })),
      );
      triggerBlobDownload(zipBlob, 'ahadex-split-pdfs.zip');
    } finally {
      setPackingZip(false);
    }
  }, [chunks, packingZip]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-xl border border-[#e6e2d8] bg-white p-6 shadow-xs">
        <Dropzone
          accept="application/pdf,.pdf"
          multiple={false}
          onChange={handleFiles}
          disabled={processing}
          hint={t.dropzoneHint}
        />

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
          </div>
        )}

        {file && pageCount !== null && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900" dir="ltr">
                  {file.name}
                </p>
                <p className="text-xs text-slate-600">
                  {interpolateTemplate(pageCount === 1 ? t.pageSingle : t.pagePlural, {
                    count: pageCount,
                  })}{' '}
                  · <span dir="ltr">{formatBytes(file.size)}</span>
                </p>
              </div>
              <Button size="sm" variant="secondary" onClick={clearAll} disabled={processing}>
                {t.remove}
              </Button>
            </div>

            <div>
              <span className="block text-sm font-medium text-slate-900">{t.splitModeLabel}</span>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => {
                    setMode('extract-range');
                    setChunks([]);
                    setError(null);
                  }}
                  className={`rounded-lg border px-4 py-3 text-start transition-colors ${
                    mode === 'extract-range'
                      ? 'border-brand-600 bg-brand-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-900">
                    {t.extractRangeTitle}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-600">{t.extractRangeDesc}</span>
                </button>

                <button
                  type="button"
                  disabled={processing}
                  onClick={() => {
                    setMode('every-page');
                    setChunks([]);
                    setError(null);
                  }}
                  className={`rounded-lg border px-4 py-3 text-start transition-colors ${
                    mode === 'every-page'
                      ? 'border-brand-600 bg-brand-50/40'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="block text-sm font-semibold text-slate-900">
                    {t.everyPageTitle}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-600">
                    {interpolateTemplate(t.everyPageDescTemplate, { count: pageCount })}
                  </span>
                </button>
              </div>
            </div>

            {mode === 'extract-range' && (
              <div>
                <label
                  htmlFor="split-page-range"
                  className="block text-sm font-medium text-slate-900"
                >
                  {interpolateTemplate(t.pagesToExtractLabel, { count: pageCount })}
                </label>
                <input
                  id="split-page-range"
                  type="text"
                  dir="ltr"
                  value={rangeInput}
                  onChange={(e) => setRangeInput(e.target.value)}
                  disabled={processing}
                  placeholder={`1-${pageCount}`}
                  className="mt-1.5 w-full max-w-md rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <p className="mt-1 text-xs text-slate-600">{t.rangeHelperText}</p>
              </div>
            )}

            {processing && (
              <div>
                <ProgressBar value={progress} label={t.progressLabel} />
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button onClick={runSplit} disabled={processing}>
                {processing ? (
                  <span className="inline-flex items-center gap-2">
                    <Spinner size="sm" /> {t.splittingButton}
                  </span>
                ) : mode === 'extract-range' ? (
                  t.extractButton
                ) : (
                  interpolateTemplate(pageCount === 1 ? t.splitIntoSingle : t.splitIntoPlural, {
                    count: pageCount,
                  })
                )}
              </Button>
              {chunks.length > 1 && (
                <>
                  <Button variant="secondary" onClick={downloadAll}>
                    {interpolateTemplate(t.downloadAllTemplate, { count: chunks.length })}
                  </Button>
                  <Button variant="secondary" onClick={downloadZip} disabled={packingZip}>
                    {interpolateTemplate(commonFileUi.downloadZipTemplate, {
                      count: chunks.length,
                    })}
                  </Button>
                </>
              )}
            </div>
          </div>
        )}

        {chunks.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">
              {interpolateTemplate(t.outputFilesHeading, { count: chunks.length })}
            </h2>
            <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
              {chunks.map((chunk) => {
                const localizedLabel =
                  chunk.splitMode === 'extract-range'
                    ? interpolateTemplate(t.extractedLabelTemplate, {
                        pages: chunk.pageNumbers.join(', '),
                      })
                    : interpolateTemplate(t.pageOfTotalTemplate, {
                        page: chunk.pageNumbers[0] ?? 1,
                        total: pageCount ?? chunk.pageCount,
                      });

                return (
                  <li
                    key={chunk.id}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900" dir="ltr">
                        {chunk.outputName}
                      </p>
                      <p className="text-xs text-slate-600">
                        {localizedLabel} ·{' '}
                        {interpolateTemplate(chunk.pageCount === 1 ? t.pageSingle : t.pagePlural, {
                          count: chunk.pageCount,
                        })}{' '}
                        · <span dir="ltr">{formatBytes(chunk.outputSize)}</span>
                      </p>
                    </div>
                    <Button size="sm" onClick={() => downloadOne(chunk)}>
                      {t.downloadButton}
                    </Button>
                  </li>
                );
              })}
            </ul>
            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        )}
      </div>
    </div>
  );
}
