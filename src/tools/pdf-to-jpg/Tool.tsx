/**
 * Interactive PDF to JPG / PNG Converter workspace.
 * Uses lazy-loaded PDF.js with self-hosted worker, live page thumbnails,
 * range selection, DPI & quality options, cancelable queue, per-page download,
 * and store-mode ZIP archive export.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import { buildZipBlobFromItems } from '../../lib/zip-store';
import { validateSingleFile } from '../../platform/security/file-policy';
import { formatPageSelectionRange, parsePageSelectionRange } from './engine/page-selection';
import type { LoadedPdfSession } from './engine/renderer';
import './styles.css';
import { PDF_TO_JPG_TRANSLATIONS } from './translations';
import {
  PdfToJpgError,
  type ImageExportFormat,
  type PdfRenderDpi,
  type PdfThumbnailItem,
  type RenderedPdfPageItem,
} from './types';

const DPI_OPTIONS: readonly PdfRenderDpi[] = [72, 150, 200, 300];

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
  const t = PDF_TO_JPG_TRANSLATIONS[locale].tool;

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [thumbnails, setThumbnails] = useState<PdfThumbnailItem[]>([]);
  const [loadingThumbs, setLoadingThumbs] = useState(false);

  const [selectedPages, setSelectedPages] = useState<number[]>([]);
  const [rangeText, setRangeText] = useState('');
  const [format, setFormat] = useState<ImageExportFormat>('jpeg');
  const [dpi, setDpi] = useState<PdfRenderDpi>(150);
  const [quality, setQuality] = useState(90);

  const [converting, setConverting] = useState(false);
  const [packingZip, setPackingZip] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [targetCount, setTargetCount] = useState(0);
  const [results, setResults] = useState<RenderedPdfPageItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const sessionRef = useRef<LoadedPdfSession | null>(null);
  const loadAbortRef = useRef<AbortController | null>(null);
  const convertAbortRef = useRef<AbortController | null>(null);
  const thumbUrlsRef = useRef<string[]>([]);
  const resultUrlsRef = useRef<string[]>([]);

  const revokeThumbnailUrls = useCallback(() => {
    for (const url of thumbUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    thumbUrlsRef.current = [];
  }, []);

  const revokeResultUrls = useCallback(() => {
    for (const url of resultUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    resultUrlsRef.current = [];
  }, []);

  const teardownSession = useCallback(async () => {
    loadAbortRef.current?.abort();
    loadAbortRef.current = null;
    convertAbortRef.current?.abort();
    convertAbortRef.current = null;
    revokeThumbnailUrls();
    revokeResultUrls();

    const activeSession = sessionRef.current;
    sessionRef.current = null;
    if (activeSession) {
      try {
        await activeSession.destroy();
      } catch {
        // Ignore cleanup errors on already-closed documents
      }
    }
  }, [revokeResultUrls, revokeThumbnailUrls]);

  useEffect(() => {
    return () => {
      void teardownSession();
    };
  }, [teardownSession]);

  const handleResetAll = useCallback(() => {
    void teardownSession();
    setPdfFile(null);
    setPageCount(0);
    setThumbnails([]);
    setSelectedPages([]);
    setRangeText('');
    setResults([]);
    setError(null);
    setLoadingThumbs(false);
    setConverting(false);
    setCompletedCount(0);
    setTargetCount(0);
  }, [teardownSession]);

  const handleFilesSelected = useCallback(
    async (incoming: File[]) => {
      const rawFile = incoming[0];
      if (!rawFile) return;

      const candidate = normalizePdfFile(rawFile);
      const check = validateSingleFile(candidate, 'pdf');
      if (!check.ok) {
        setError(formatLocalizedPolicyViolations(check.violations, locale));
        return;
      }

      await teardownSession();
      setError(null);
      setResults([]);
      setThumbnails([]);
      setPdfFile(candidate);
      setPageCount(0);
      setSelectedPages([]);
      setRangeText('');
      setLoadingThumbs(true);

      const abortController = new AbortController();
      loadAbortRef.current = abortController;

      try {
        const { openPdfDocumentSession, renderPdfThumbnails } = await import('./engine/renderer');
        const session = await openPdfDocumentSession(candidate);
        if (abortController.signal.aborted) {
          await session.destroy();
          return;
        }

        sessionRef.current = session;
        setPageCount(session.pageCount);
        const allPages = Array.from({ length: session.pageCount }, (_, i) => i + 1);
        setSelectedPages(allPages);
        setRangeText(formatPageSelectionRange(allPages));

        await renderPdfThumbnails(session.document, {
          signal: abortController.signal,
          onThumbnail: (thumb) => {
            thumbUrlsRef.current.push(thumb.previewUrl);
            setThumbnails((prev) => [...prev, thumb]);
          },
        });
      } catch (err) {
        if (abortController.signal.aborted) return;
        setPdfFile(null);
        setPageCount(0);
        if (err instanceof PdfToJpgError) {
          setError(t.errorByCode[err.code]);
        } else {
          setError(t.errorByCode.CORRUPT_PDF);
        }
      } finally {
        if (!abortController.signal.aborted) {
          setLoadingThumbs(false);
        }
      }
    },
    [locale, t.errorByCode, teardownSession],
  );

  const selectedSet = useMemo(() => new Set(selectedPages), [selectedPages]);

  const updateSelectedPages = useCallback((nextPages: number[]) => {
    const sorted = Array.from(new Set(nextPages)).sort((a, b) => a - b);
    setSelectedPages(sorted);
    setRangeText(formatPageSelectionRange(sorted));
    setError(null);
  }, []);

  const togglePageSelection = useCallback(
    (pageNumber: number) => {
      if (selectedSet.has(pageNumber)) {
        updateSelectedPages(selectedPages.filter((p) => p !== pageNumber));
      } else {
        updateSelectedPages([...selectedPages, pageNumber]);
      }
    },
    [selectedPages, selectedSet, updateSelectedPages],
  );

  const handleApplyRange = useCallback(() => {
    if (pageCount <= 0) return;
    try {
      const parsed = parsePageSelectionRange(rangeText, pageCount);
      updateSelectedPages(parsed);
    } catch (err) {
      if (err instanceof PdfToJpgError) {
        setError(t.errorByCode[err.code]);
      }
    }
  }, [pageCount, rangeText, t.errorByCode, updateSelectedPages]);

  const handleConvert = useCallback(async () => {
    const doc = sessionRef.current?.document;
    if (!doc || !pdfFile) return;
    if (selectedPages.length === 0) {
      setError(t.noPagesSelectedError);
      return;
    }

    revokeResultUrls();
    setResults([]);
    setError(null);
    setConverting(true);
    setCompletedCount(0);
    setTargetCount(selectedPages.length);

    const abortController = new AbortController();
    convertAbortRef.current = abortController;

    try {
      const { renderSelectedPdfPages } = await import('./engine/renderer');
      const rendered = await renderSelectedPdfPages({
        doc,
        baseFileName: pdfFile.name,
        selectedPages,
        dpi,
        format,
        quality,
        signal: abortController.signal,
        onProgress: (completed, total) => {
          setCompletedCount(completed);
          setTargetCount(total);
        },
      });
      resultUrlsRef.current = rendered.map((r) => r.objectUrl);
      setResults(rendered);
    } catch (err) {
      if (err instanceof PdfToJpgError) {
        setError(t.errorByCode[err.code]);
      } else {
        setError(t.errorByCode.RENDER_FAILED);
      }
    } finally {
      setConverting(false);
      convertAbortRef.current = null;
    }
  }, [
    dpi,
    format,
    pdfFile,
    quality,
    revokeResultUrls,
    selectedPages,
    t.errorByCode,
    t.noPagesSelectedError,
  ]);

  const handleCancelConvert = useCallback(() => {
    convertAbortRef.current?.abort();
  }, []);

  const handleDownloadZip = useCallback(async () => {
    if (results.length === 0 || !pdfFile) return;
    setPackingZip(true);
    try {
      const zipBlob = await buildZipBlobFromItems(
        results.map((r) => ({ blob: r.blob, fileName: r.fileName })),
      );
      const baseStem = pdfFile.name.replace(/\.pdf$/i, '') || 'pdf-pages';
      triggerBlobDownload(zipBlob, `${baseStem}-images.zip`);
      showToast(t.downloadZipButton, 'success');
    } catch {
      setError(t.errorByCode.RENDER_FAILED);
    } finally {
      setPackingZip(false);
    }
  }, [pdfFile, results, t.downloadZipButton, t.errorByCode.RENDER_FAILED]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="rounded-2xl border border-[#e6e2d8] bg-white p-4 shadow-sm sm:p-6">
        {!pdfFile ? (
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-900">{t.dropzoneLabel}</p>
            <Dropzone
              accept="application/pdf,.pdf"
              multiple={false}
              hint={t.dropzoneHint}
              onChange={handleFilesSelected}
            />
          </div>
        ) : (
          <div className="space-y-6">
            {/* Active PDF Summary Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e6e2d8] bg-[#faf8f5] px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold text-slate-900 sm:text-base">
                  {pdfFile.name}
                </p>
                <p className="p2j-tabular mt-0.5 text-xs text-slate-600">
                  {pageCount > 0
                    ? interpolateTemplate(t.selectedFileMeta, {
                        pages: pageCount,
                        size: formatBytes(pdfFile.size),
                      })
                    : formatBytes(pdfFile.size)}
                </p>
              </div>
              <Button variant="secondary" size="sm" onClick={handleResetAll} disabled={converting}>
                {t.changeFileButton}
              </Button>
            </div>

            {/* Settings Row */}
            <div className="grid gap-4 rounded-xl border border-[#e6e2d8] bg-[#faf8f5] p-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="p2j-format-select"
                  className="block text-xs font-semibold text-slate-700"
                >
                  {t.formatLabel}
                </label>
                <select
                  id="p2j-format-select"
                  value={format}
                  disabled={converting}
                  onChange={(e) => setFormat(e.target.value as ImageExportFormat)}
                  className="mt-1.5 min-h-[40px] w-full rounded-lg border border-[#e6e2d8] bg-white px-3 text-sm font-medium text-slate-900"
                >
                  <option value="jpeg">{t.formatJpg}</option>
                  <option value="png">{t.formatPng}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="p2j-dpi-select"
                  className="block text-xs font-semibold text-slate-700"
                >
                  {t.dpiLabel}
                </label>
                <select
                  id="p2j-dpi-select"
                  value={dpi}
                  disabled={converting}
                  onChange={(e) => setDpi(Number(e.target.value) as PdfRenderDpi)}
                  className="mt-1.5 min-h-[40px] w-full rounded-lg border border-[#e6e2d8] bg-white px-3 text-sm font-medium text-slate-900"
                >
                  {DPI_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option} DPI
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="p2j-quality-range"
                  className="flex items-center justify-between text-xs font-semibold text-slate-700"
                >
                  <span>{t.qualityLabel}</span>
                  <span className="p2j-tabular font-mono">{quality}%</span>
                </label>
                <input
                  id="p2j-quality-range"
                  type="range"
                  min={60}
                  max={95}
                  step={5}
                  value={quality}
                  disabled={converting || format === 'png'}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="mt-3 w-full accent-brand-600 disabled:opacity-45"
                />
              </div>
            </div>

            {/* Page Selection Controls & Thumbnails */}
            {pageCount > 0 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="font-display text-sm font-bold text-slate-900">
                      {t.pageSelectionLabel}
                    </h2>
                    <p className="p2j-tabular text-xs text-slate-600">
                      {interpolateTemplate(t.selectedSummary, {
                        selected: selectedPages.length,
                        total: pageCount,
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={converting}
                      onClick={() =>
                        updateSelectedPages(Array.from({ length: pageCount }, (_, i) => i + 1))
                      }
                    >
                      {t.selectAllButton}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={converting}
                      onClick={() =>
                        updateSelectedPages(
                          Array.from({ length: pageCount }, (_, i) => i + 1).filter(
                            (p) => p % 2 === 1,
                          ),
                        )
                      }
                    >
                      {t.selectOddButton}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={converting}
                      onClick={() =>
                        updateSelectedPages(
                          Array.from({ length: pageCount }, (_, i) => i + 1).filter(
                            (p) => p % 2 === 0,
                          ),
                        )
                      }
                    >
                      {t.selectEvenButton}
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={converting}
                      onClick={() => updateSelectedPages([])}
                    >
                      {t.clearSelectionButton}
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap items-end gap-2">
                  <div className="min-w-[200px] flex-1">
                    <label
                      htmlFor="p2j-range-input"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {t.pageRangeInputLabel}
                    </label>
                    <input
                      id="p2j-range-input"
                      type="text"
                      dir="ltr"
                      value={rangeText}
                      disabled={converting}
                      onChange={(e) => setRangeText(e.target.value)}
                      placeholder={t.pageRangePlaceholder}
                      className="mt-1 min-h-[38px] w-full rounded-lg border border-[#e6e2d8] bg-white px-3 font-mono text-sm text-slate-900"
                    />
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={converting}
                    onClick={handleApplyRange}
                  >
                    {t.applyRangeButton}
                  </Button>
                </div>

                {loadingThumbs && (
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Spinner size="sm" />
                    <span>{t.loadingThumbnails}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5">
                  {thumbnails.map((thumb) => {
                    const checked = selectedSet.has(thumb.pageNumber);
                    const inputId = `p2j-page-check-${thumb.pageNumber}`;
                    return (
                      <label
                        key={thumb.pageNumber}
                        htmlFor={inputId}
                        className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border p-2 transition-colors ${
                          checked
                            ? 'border-brand-600 bg-brand-50/40 ring-1 ring-brand-500/40'
                            : 'border-[#e6e2d8] bg-[#faf8f5] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white">
                          <img
                            src={thumb.previewUrl}
                            alt={interpolateTemplate(t.pageLabel, { page: thumb.pageNumber })}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
                          <span>
                            {interpolateTemplate(t.pageLabel, { page: thumb.pageNumber })}
                          </span>
                          <input
                            id={inputId}
                            type="checkbox"
                            checked={checked}
                            disabled={converting}
                            onChange={() => togglePageSelection(thumb.pageNumber)}
                            className="h-4 w-4 accent-brand-600"
                          />
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Convert / Progress Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                disabled={converting || pageCount === 0 || selectedPages.length === 0}
                onClick={handleConvert}
                data-testid="p2j-convert-btn"
              >
                {converting && <Spinner size="sm" />}
                {t.convertButton}
              </Button>
              {converting && (
                <Button variant="secondary" size="lg" onClick={handleCancelConvert}>
                  {t.cancelButton}
                </Button>
              )}
            </div>

            {converting && targetCount > 0 && (
              <ProgressBar
                value={completedCount}
                max={targetCount}
                label={interpolateTemplate(t.convertingProgress, {
                  current: Math.min(targetCount, completedCount + 1),
                  total: targetCount,
                })}
              />
            )}
          </div>
        )}

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle} message={error} />
          </div>
        )}

        {/* Converted Images Output */}
        {results.length > 0 && (
          <div className="mt-6 border-t border-[#e6e2d8] pt-6" data-testid="p2j-results">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-900">{t.resultsHeading}</h2>
              {results.length > 1 && (
                <Button
                  variant="primary"
                  size="md"
                  disabled={packingZip}
                  onClick={handleDownloadZip}
                  data-testid="p2j-zip-btn"
                >
                  {packingZip ? t.packingZipButton : t.downloadZipButton}
                </Button>
              )}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((item) => (
                <div
                  key={item.fileName}
                  className="flex flex-col rounded-xl border border-[#e6e2d8] bg-[#faf8f5] p-3"
                >
                  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white">
                    <img
                      src={item.objectUrl}
                      alt={item.fileName}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-semibold text-slate-900">
                        {item.fileName}
                      </p>
                      <p className="p2j-tabular text-[11px] text-slate-600">
                        {item.widthPx} × {item.heightPx} · {formatBytes(item.sizeBytes)}
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => triggerBlobDownload(item.blob, item.fileName)}
                    >
                      {t.downloadPageButton}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ToolNextWorkflow links={t.nextWorkflowLinks} />
    </div>
  );
}
