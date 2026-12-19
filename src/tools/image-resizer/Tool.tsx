/**
 * Image Resizer main widget.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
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
import { createEngine, type ImageResizerEngine } from './engine';
import { MAX_PIXEL_COUNT } from './engine/validation';
import { IMAGE_RESIZER_TRANSLATIONS } from './translations';
import type { OutputFormat, ResizeMode, ResizeResult, SupportedMime } from './types';
import { formatBytes, PRESETS } from './types';

interface ProcessedItem {
  id: string;
  name: string;
  originalSize: number;
  outputSize: number;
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
  return `${base}-resized.${ext}`;
}

export default function Tool() {
  const { locale } = useLocale();
  const t = IMAGE_RESIZER_TRANSLATIONS[locale].tool;
  const commonFileUi = COMMON_TRANSLATIONS[locale].fileUi;

  const engineRef = useRef<ImageResizerEngine | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [mode, setMode] = useState<ResizeMode>('dimensions');
  const [width, setWidth] = useState<number>(1080);
  const [height, setHeight] = useState<number>(1080);
  const [percentage, setPercentage] = useState<number>(50);
  const [maintainAspect, setMaintainAspect] = useState<boolean>(true);
  const [format, setFormat] = useState<OutputFormat>('webp');
  const [quality, setQuality] = useState<number>(0.85);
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

  const resizeAll = useCallback(async () => {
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

        let targetW: number | null = null;
        let targetH: number | null = null;

        if (mode === 'dimensions') {
          targetW = width;
          targetH = maintainAspect ? null : height;
        } else if (mode === 'percentage') {
          const img = await createImageBitmap(new Blob([bytes], { type: file.type }));
          try {
            if (img.width * img.height > MAX_PIXEL_COUNT) {
              throw new Error(
                `Image ${img.width}x${img.height} exceeds the 25 MP memory safety cap.`,
              );
            }
            targetW = Math.max(1, Math.round((img.width * percentage) / 100));
            targetH = Math.max(1, Math.round((img.height * percentage) / 100));
          } finally {
            img.close();
          }
        } else if (mode === 'preset') {
          targetW = width;
          targetH = height;
        }

        const result: ResizeResult = await engine.resize({
          bytes,
          inputMime: file.type as SupportedMime,
          fileName: file.name,
          options: {
            format,
            quality,
            width: targetW,
            height: targetH,
            maintainAspectRatio: maintainAspect,
          },
        });

        const blob = new Blob([result.bytes], { type: result.outputMime });
        newResults.push({
          id: `r-${i}`,
          name: file.name,
          originalSize: result.inputSize,
          outputSize: result.outputSize,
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
  }, [files, format, height, locale, maintainAspect, mode, percentage, quality, t, width]);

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
      triggerBlobDownload(zipBlob, 'ahadex-resized-images.zip');
    } finally {
      setPackingZip(false);
    }
  }, [packingZip, results]);

  const fileItems: FileListItem[] = files.map((f, i) => ({
    id: `f-${i}`,
    name: f.name,
    size: f.size,
  }));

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

            <div>
              <label className="block text-sm font-medium text-gray-900">{t.resizeModeLabel}</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {(['dimensions', 'percentage', 'preset'] as const).map((m) => (
                  <Button
                    key={m}
                    size="sm"
                    variant={mode === m ? 'primary' : 'secondary'}
                    onClick={() => {
                      setMode(m);
                      if (m === 'preset') {
                        const matched = PRESETS.find(
                          (p) => p.width === width && p.height === height,
                        );
                        if (!matched) {
                          setWidth(PRESETS[0].width);
                          setHeight(PRESETS[0].height);
                        }
                      }
                    }}
                    disabled={processing}
                  >
                    {t.modes[m]}
                  </Button>
                ))}
              </div>
            </div>

            {mode === 'dimensions' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ir-width" className="block text-sm font-medium text-gray-900">
                    {t.widthLabel}
                  </label>
                  <input
                    id="ir-width"
                    type="number"
                    dir="ltr"
                    min={1}
                    max={8000}
                    value={width}
                    onChange={(e) => setWidth(parseInt(e.target.value, 10) || 1)}
                    disabled={processing}
                    className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="ir-height" className="block text-sm font-medium text-gray-900">
                    {t.heightLabel}
                  </label>
                  <input
                    id="ir-height"
                    type="number"
                    dir="ltr"
                    min={1}
                    max={8000}
                    value={maintainAspect ? '' : height}
                    placeholder={maintainAspect ? t.heightAutoPlaceholder : ''}
                    onChange={(e) => setHeight(parseInt(e.target.value, 10) || 1)}
                    disabled={processing || maintainAspect}
                    className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="inline-flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={maintainAspect}
                      onChange={(e) => setMaintainAspect(e.target.checked)}
                      disabled={processing}
                    />
                    {t.maintainAspectLabel}
                  </label>
                </div>
              </div>
            )}

            {mode === 'percentage' && (
              <div>
                <label htmlFor="ir-scale" className="block text-sm font-medium text-gray-900">
                  {interpolateTemplate(t.scaleLabelTemplate, { percent: percentage })}
                </label>
                <input
                  id="ir-scale"
                  type="range"
                  min={5}
                  max={200}
                  step={5}
                  value={percentage}
                  onChange={(e) => setPercentage(parseInt(e.target.value, 10))}
                  disabled={processing}
                  className="mt-2 w-full"
                />
              </div>
            )}

            {mode === 'preset' && (
              <div>
                <label htmlFor="ir-preset" className="block text-sm font-medium text-gray-900">
                  {t.presetLabel}
                </label>
                <select
                  id="ir-preset"
                  value={`${width}x${height}`}
                  onChange={(e) => {
                    const [w, h] = e.target.value.split('x').map((s) => parseInt(s, 10));
                    setWidth(w);
                    setHeight(h);
                  }}
                  disabled={processing}
                  className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {PRESETS.map((p) => {
                    const key = `${p.width}x${p.height}`;
                    const label = t.presetLabels[key] ?? p.label;
                    return (
                      <option key={p.label} value={key}>
                        {label} — {key}
                      </option>
                    );
                  })}
                </select>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="ir-output-format"
                  className="block text-sm font-medium text-gray-900"
                >
                  {t.outputFormatLabel}
                </label>
                <select
                  id="ir-output-format"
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
                <label htmlFor="ir-quality" className="block text-sm font-medium text-gray-900">
                  {interpolateTemplate(t.qualityLabelTemplate, {
                    percent: Math.round(quality * 100),
                  })}
                </label>
                <input
                  id="ir-quality"
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={Math.round(quality * 100)}
                  onChange={(e) => setQuality(parseInt(e.target.value, 10) / 100)}
                  disabled={processing || format === 'png'}
                  className="mt-2 w-full"
                />
              </div>
            </div>

            {processing && (
              <div>
                <ProgressBar value={progress} label={t.progressLabel} />
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button onClick={resizeAll} disabled={processing || files.length === 0}>
                {processing ? (
                  <span className="inline-flex items-center gap-2">
                    <Spinner size="sm" /> {t.resizingButton}
                  </span>
                ) : (
                  interpolateTemplate(
                    files.length === 1 ? t.resizeButtonSingle : t.resizeButtonPlural,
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
              {results.map((item) => (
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
                          {interpolateTemplate(t.dimensionsTransitionTemplate, {
                            origW: item.originalDims.width,
                            origH: item.originalDims.height,
                            outW: item.outputDims.width,
                            outH: item.outputDims.height,
                          })}
                        </span>{' '}
                        · <span dir="ltr">{formatBytes(item.outputSize)}</span>
                      </p>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => downloadOne(item)}>
                    {t.downloadButton}
                  </Button>
                </li>
              ))}
            </ul>
            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        )}
      </div>
    </div>
  );
}
