/**
 * Interactive PDF Compressor workspace. Runs structural optimization and
 * metadata cleanup locally in the browser using pdf-lib.
 */

import { useCallback, useMemo, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import Dropzone from '../../components/ui/Dropzone';
import ErrorMessage from '../../components/ui/ErrorMessage';
import FileList, { type FileListItem } from '../../components/ui/FileList';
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
import { validateBatch, validateSingleFile } from '../../platform/security/file-policy';
import { PDF_COMPRESSOR_TRANSLATIONS } from './translations';
import { pdfSavingsPercent } from './types';

interface CompressedPdfItem {
  id: string;
  outputName: string;
  inputSize: number;
  outputSize: number;
  pageCount: number;
  blob: Blob;
}

function makeCompressedFilename(name: string): string {
  const base = name.replace(/\.pdf$/i, '');
  return `${base}-optimized.pdf`;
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
  const t = PDF_COMPRESSOR_TRANSLATIONS[locale].tool;
  const commonFileUi = COMMON_TRANSLATIONS[locale].fileUi;

  const [files, setFiles] = useState<File[]>([]);
  const [useObjectStreams, setUseObjectStreams] = useState(true);
  const [stripMetadata, setStripMetadata] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [packingZip, setPackingZip] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<CompressedPdfItem[]>([]);

  const handleFiles = useCallback(
    (incoming: File[]) => {
      setError(null);
      const valid: File[] = [];
      for (const raw of incoming) {
        const candidate = normalizePdfFile(raw);
        const check = validateSingleFile(candidate, 'pdf');
        if (!check.ok) {
          setError(formatLocalizedPolicyViolations(check.violations, locale));
          continue;
        }
        valid.push(candidate);
      }
      if (valid.length === 0) return;

      const combined = [...files, ...valid];
      const batchCheck = validateBatch(combined, 'pdf');
      if (!batchCheck.ok) {
        setError(formatLocalizedPolicyViolations(batchCheck.violations, locale));
        return;
      }

      setFiles(combined);
      setResults([]);
    },
    [files, locale],
  );

  const removeFile = useCallback((id: string) => {
    const idx = parseInt(id.replace('pdf-', ''), 10);
    setFiles((prev) => prev.filter((_, i) => i !== idx));
    setResults([]);
  }, []);

  const clearAll = useCallback(() => {
    setFiles([]);
    setResults([]);
    setError(null);
    setProgress(0);
  }, []);

  const optimizeAll = useCallback(async () => {
    if (files.length === 0) return;
    setProcessing(true);
    setError(null);
    setProgress(0);
    setResults([]);

    const nextResults: CompressedPdfItem[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const { compressPdfBuffer } = await import('./engine');
        const bytes = await file.arrayBuffer();
        const result = await compressPdfBuffer({
          bytes,
          fileName: file.name,
          options: {
            useObjectStreams,
            stripMetadata,
          },
        });
        const blob = new Blob([result.bytes.slice().buffer], { type: 'application/pdf' });
        nextResults.push({
          id: `res-${i}`,
          outputName: makeCompressedFilename(file.name),
          inputSize: result.inputSize,
          outputSize: result.outputSize,
          pageCount: result.pageCount,
          blob,
        });
      } catch (err) {
        if (err instanceof Error && err.name === 'PdfPageLimitError') {
          const limitErr = err as Error & { pageCount: number; maxPages: number };
          setError(
            interpolateTemplate(t.pageLimitExceededError, {
              fileName: file.name,
              pages: limitErr.pageCount,
              maxPages: limitErr.maxPages,
            }),
          );
        } else {
          setError(
            locale === 'en' && err instanceof Error
              ? err.message
              : interpolateTemplate(t.optimizeFailedError, { fileName: file.name }),
          );
        }
      }
      setProgress(Math.round(((i + 1) / files.length) * 100));
      if (i + 1 < files.length) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
    }

    setResults(nextResults);
    setProcessing(false);
    if (nextResults.length > 0) {
      showToast(
        interpolateTemplate(
          nextResults.length === 1 ? t.toastSuccessSingle : t.toastSuccessPlural,
          { count: nextResults.length },
        ),
        'success',
      );
    }
  }, [files, locale, stripMetadata, t, useObjectStreams]);

  const downloadOne = useCallback((item: CompressedPdfItem) => {
    triggerBlobDownload(item.blob, item.outputName);
  }, []);

  const downloadAll = useCallback(() => {
    triggerStaggeredDownloads(
      results.map((item) => ({ blob: item.blob, fileName: item.outputName })),
    );
  }, [results]);

  const downloadZip = useCallback(async () => {
    if (results.length === 0 || packingZip) return;
    setPackingZip(true);
    try {
      const zipBlob = await buildZipBlobFromItems(
        results.map((item) => ({ blob: item.blob, fileName: item.outputName })),
      );
      triggerBlobDownload(zipBlob, 'ahadex-compressed-pdfs.zip');
    } finally {
      setPackingZip(false);
    }
  }, [packingZip, results]);

  const fileItems: FileListItem[] = useMemo(
    () => files.map((file, i) => ({ id: `pdf-${i}`, name: file.name, size: file.size })),
    [files],
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="ahadex-panel-glass rounded-2xl border p-6">
        <Dropzone
          accept="application/pdf,.pdf"
          multiple
          onChange={handleFiles}
          disabled={processing}
          hint={t.dropzoneHint}
        />

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
          </div>
        )}

        {files.length > 0 && (
          <div className="mt-6 space-y-6">
            <div>
              <h2 className="mb-2 text-sm font-semibold text-slate-900">
                {interpolateTemplate(t.selectedHeading, { count: files.length })}
              </h2>
              <FileList files={fileItems} onRemove={removeFile} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3.5 hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={useObjectStreams}
                  onChange={(e) => setUseObjectStreams(e.target.checked)}
                  disabled={processing}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <span>
                  <span className="block text-sm font-medium text-slate-900">
                    {t.compressStreamsTitle}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-600">
                    {t.compressStreamsDesc}
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-3.5 hover:bg-slate-50">
                <input
                  type="checkbox"
                  checked={stripMetadata}
                  onChange={(e) => setStripMetadata(e.target.checked)}
                  disabled={processing}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
                <span>
                  <span className="block text-sm font-medium text-slate-900">
                    {t.stripMetadataTitle}
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-600">{t.stripMetadataDesc}</span>
                </span>
              </label>
            </div>

            {processing && (
              <div>
                <ProgressBar value={progress} label={t.progressLabel} />
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button onClick={optimizeAll} disabled={processing || files.length === 0}>
                {processing ? (
                  <span className="inline-flex items-center gap-2">
                    <Spinner size="sm" /> {t.optimizingButton}
                  </span>
                ) : (
                  interpolateTemplate(
                    files.length === 1 ? t.compressButtonSingle : t.compressButtonPlural,
                    { count: files.length },
                  )
                )}
              </Button>
              <Button variant="secondary" onClick={clearAll} disabled={processing}>
                {t.clearButton}
              </Button>
              {results.length > 1 && (
                <>
                  <Button variant="secondary" onClick={downloadAll}>
                    {interpolateTemplate(t.downloadAllTemplate, { count: results.length })}
                  </Button>
                  <Button variant="secondary" onClick={downloadZip} disabled={packingZip}>
                    {interpolateTemplate(commonFileUi.downloadZipTemplate, {
                      count: results.length,
                    })}
                  </Button>
                </>
              )}
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">{t.optimizedHeading}</h2>
            <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
              {results.map((item) => {
                const delta = pdfSavingsPercent(item.inputSize, item.outputSize);
                const statusLabel =
                  delta > 0
                    ? interpolateTemplate(t.statusSmallerTemplate, { percent: delta })
                    : delta === 0
                      ? t.statusSame
                      : interpolateTemplate(t.statusLargerTemplate, { percent: Math.abs(delta) });
                return (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900" dir="ltr">
                        {item.outputName}
                      </p>
                      <p className="text-xs text-slate-600">
                        {interpolateTemplate(item.pageCount === 1 ? t.pageSingle : t.pagePlural, {
                          count: item.pageCount,
                        })}{' '}
                        ·{' '}
                        <span dir="ltr">
                          {formatBytes(item.inputSize)} → {formatBytes(item.outputSize)}
                        </span>{' '}
                        · {statusLabel}
                      </p>
                    </div>
                    <Button size="sm" onClick={() => downloadOne(item)}>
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
