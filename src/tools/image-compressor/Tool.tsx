/**
 * Image Compressor main widget. Manages file input, options,
 * processing state, and downloads.
 *
 * The engine runs in a Web Worker. Files are validated against the
 * shared file-policy before they reach the worker.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import { buildZipBlobFromItems } from '../../lib/zip-store';
import { validateBatch, validateSingleFile } from '../../platform/security/file-policy';
import { createEngine, type ImageCompressorEngine } from './engine';
import { IMAGE_COMPRESSOR_TRANSLATIONS } from './translations';
import type { CompressionPreset, CompressionResult, OutputFormat, SupportedMime } from './types';
import { formatBytes, presetToOptions, savingsPercent } from './types';

interface ProcessedItem {
  id: string;
  name: string;
  originalSize: number;
  compressedSize: number;
  originalDims: { width: number; height: number };
  outputDims: { width: number; height: number };
  blob: Blob;
  previewUrl: string;
  outputName: string;
}

const ACCEPT = 'image/png,image/jpeg,image/webp,image/gif,image/avif';

function sanitizeName(name: string, format: OutputFormat): string {
  const base = name.replace(/\.[^.]+$/, '');
  const ext = format === 'jpeg' ? 'jpg' : format;
  return `${base}.${ext}`;
}

export default function Tool() {
  const { locale } = useLocale();
  const t = IMAGE_COMPRESSOR_TRANSLATIONS[locale].tool;
  const commonFileUi = COMMON_TRANSLATIONS[locale].fileUi;

  const engineRef = useRef<ImageCompressorEngine | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [preset, setPreset] = useState<CompressionPreset>('balanced');
  const [format, setFormat] = useState<OutputFormat>('webp');
  const [quality, setQuality] = useState(0.75);
  const [resizeMax, setResizeMax] = useState<number | null>(null);
  const [processing, setProcessing] = useState(false);
  const [packingZip, setPackingZip] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<ProcessedItem[]>([]);

  useEffect(() => {
    engineRef.current = createEngine();
    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    return () => {
      for (const item of results) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, [results]);

  const handleFiles = useCallback(
    (incoming: File[]) => {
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

      const combined = [...files, ...valid];
      const batchCheck = validateBatch(combined, 'image');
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
    const idx = parseInt(id.replace('f-', ''), 10);
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const clearAll = useCallback(() => {
    setFiles([]);
    setResults([]);
    setError(null);
    setProgress(0);
  }, []);

  const compressAll = useCallback(async () => {
    const engine = engineRef.current;
    if (!engine || files.length === 0) return;

    const batchCheck = validateBatch(files, 'image');
    if (!batchCheck.ok) {
      setError(formatLocalizedPolicyViolations(batchCheck.violations, locale));
      return;
    }

    setProcessing(true);
    setError(null);
    setProgress(0);
    setResults([]);

    const newResults: ProcessedItem[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const bytes = await file.arrayBuffer();
        const result: CompressionResult = await engine.compress({
          bytes,
          inputMime: file.type as SupportedMime,
          fileName: file.name,
          options: {
            format,
            quality,
            resizeToMaxDimension: resizeMax,
          },
        });

        const blob = new Blob([result.bytes], { type: result.outputMime });
        newResults.push({
          id: `r-${i}`,
          name: file.name,
          originalSize: result.inputSize,
          compressedSize: result.outputSize,
          originalDims: result.originalDimensions,
          outputDims: result.outputDimensions,
          blob,
          previewUrl: URL.createObjectURL(blob),
          outputName: sanitizeName(file.name, format),
        });
      } catch (err) {
        setError(
          locale === 'en' && err instanceof Error
            ? err.message
            : interpolateTemplate(t.processFailedError, { fileName: file.name }),
        );
      }
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }

    setResults(newResults);
    setProcessing(false);
    if (newResults.length > 0) {
      showToast(
        interpolateTemplate(newResults.length === 1 ? t.toastSuccessSingle : t.toastSuccessPlural, {
          count: newResults.length,
        }),
        'success',
      );
    }
  }, [files, format, locale, quality, resizeMax, t]);

  const downloadOne = useCallback((item: ProcessedItem) => {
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
      triggerBlobDownload(zipBlob, 'ahadex-compressed-images.zip');
    } finally {
      setPackingZip(false);
    }
  }, [packingZip, results]);

  const fileItems: FileListItem[] = useMemo(
    () => files.map((f, i) => ({ id: `f-${i}`, name: f.name, size: f.size })),
    [files],
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="ahadex-panel-glass rounded-2xl border p-6">
        <Dropzone
          accept={ACCEPT}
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
              <h2 className="mb-2 text-sm font-semibold text-gray-900">
                {interpolateTemplate(t.selectedHeading, { count: files.length })}
              </h2>
              <FileList files={fileItems} onRemove={removeFile} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-900">{t.presetLabel}</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(['balanced', 'smaller', 'higher-quality'] as const).map((p) => (
                    <Button
                      key={p}
                      size="sm"
                      variant={preset === p ? 'primary' : 'secondary'}
                      onClick={() => {
                        setPreset(p);
                        const representativeSize =
                          files.length > 0 ? Math.max(...files.map((f) => f.size)) : 200 * 1024;
                        const opts = presetToOptions(p, representativeSize);
                        setFormat(opts.format);
                        setQuality(opts.quality);
                        setResizeMax(opts.resizeToMaxDimension);
                      }}
                      disabled={processing}
                    >
                      {t.presets[p]}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="ic-output-format"
                  className="block text-sm font-medium text-gray-900"
                >
                  {t.outputFormatLabel}
                </label>
                <select
                  id="ic-output-format"
                  value={format}
                  onChange={(e) => setFormat(e.target.value as OutputFormat)}
                  disabled={processing}
                  className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {t.outputFormats.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label} — {f.note}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ic-quality" className="block text-sm font-medium text-gray-900">
                  {interpolateTemplate(t.qualityLabelTemplate, {
                    percent: Math.round(quality * 100),
                  })}
                </label>
                <input
                  id="ic-quality"
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={Math.round(quality * 100)}
                  onChange={(e) => setQuality(parseInt(e.target.value, 10) / 100)}
                  disabled={processing || format === 'png'}
                  className="mt-2 w-full"
                />
                {format === 'png' && (
                  <p className="mt-1 text-xs text-slate-600">{t.pngLosslessNote}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="ic-max-dimension"
                  className="block text-sm font-medium text-gray-900"
                >
                  {t.maxDimensionLabel}
                </label>
                <input
                  id="ic-max-dimension"
                  type="number"
                  dir="ltr"
                  min={0}
                  max={8000}
                  step={100}
                  value={resizeMax ?? ''}
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10);
                    setResizeMax(Number.isFinite(v) && v > 0 ? v : null);
                  }}
                  placeholder={t.maxDimensionPlaceholder}
                  disabled={processing}
                  className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {processing && (
              <div>
                <ProgressBar value={progress} label={t.progressLabel} />
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button onClick={compressAll} disabled={processing || files.length === 0}>
                {processing ? (
                  <span className="inline-flex items-center gap-2">
                    <Spinner size="sm" /> {t.compressingButton}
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
              {results.length > 0 && (
                <Button variant="secondary" onClick={downloadAll}>
                  {interpolateTemplate(t.downloadAllTemplate, { count: results.length })}
                </Button>
              )}
              {results.length > 1 && (
                <Button variant="secondary" onClick={downloadZip} disabled={packingZip}>
                  {interpolateTemplate(commonFileUi.downloadZipTemplate, { count: results.length })}
                </Button>
              )}
            </div>
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-semibold text-gray-900">{t.resultsHeading}</h2>
            <ul className="divide-y divide-[#e6e2d8] rounded-md border border-[#e6e2d8]">
              {results.map((item) => {
                const delta = savingsPercent(item.originalSize, item.compressedSize);
                const savingsLabel =
                  delta >= 0
                    ? interpolateTemplate(t.smallerTemplate, { percent: delta })
                    : interpolateTemplate(t.largerTemplate, { percent: Math.abs(delta) });

                return (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-3 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.previewUrl}
                        alt={item.outputName}
                        className="h-11 w-11 shrink-0 rounded-md border border-[#e6e2d8] bg-slate-50 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-gray-900" dir="ltr">
                          {item.outputName}
                        </p>
                        <p className="text-xs text-slate-600">
                          <span dir="ltr">
                            {formatBytes(item.originalSize)} → {formatBytes(item.compressedSize)}
                          </span>{' '}
                          ({savingsLabel}) ·{' '}
                          <span dir="ltr">
                            {item.outputDims.width}×{item.outputDims.height}
                          </span>
                        </p>
                      </div>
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
