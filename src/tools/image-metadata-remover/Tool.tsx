/**
 * Interactive Image Metadata & EXIF Remover workspace.
 * Scans JPG, PNG, and WebP images locally on upload, displays structured EXIF/GPS/XMP
 * inspection tables with category tabs and search filtering, strips metadata cleanly,
 * verifies 0 remaining tracking tags, and supports single + batch ZIP export.
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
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
import { buildZipBlobFromItems } from '../../lib/zip-store';
import { validateSingleFile } from '../../platform/security/file-policy';
import { browserBakeJpegOrientation, inspectImageMetadata, stripImageMetadata } from './engine';
import { IMAGE_METADATA_REMOVER_TRANSLATIONS } from './translations';
import {
  formatBytes,
  MAX_BATCH_BYTES,
  MAX_BATCH_IMAGES,
  type CleanedImageResult,
  type ExtractedMetadataTag,
  type MetadataInspectionReport,
  type PrivacyRiskLevel,
} from './types';

interface QueuedImage {
  readonly id: string;
  readonly file: File;
  readonly bytes: Uint8Array;
  readonly previewUrl: string;
  readonly report: MetadataInspectionReport;
}

interface CleanedItem {
  readonly id: string;
  readonly result: CleanedImageResult;
  readonly blob: Blob;
  readonly previewUrl: string;
}

type InspectorTab = 'all' | 'gps' | 'camera' | 'software' | 'color';

const ACCEPT = 'image/jpeg,image/png,image/webp';

function matchesTab(tag: ExtractedMetadataTag, tab: InspectorTab): boolean {
  if (tab === 'all') return true;
  if (tab === 'gps') return tag.category === 'gps';
  if (tab === 'camera') return tag.category === 'camera' || tag.category === 'datetime';
  if (tab === 'software')
    return tag.category === 'software' || tag.category === 'xmp-iptc' || tag.category === 'comment';
  return tag.category === 'color-profile' || tag.category === 'other';
}

function getRiskStyle(risk: PrivacyRiskLevel): string {
  switch (risk) {
    case 'high-gps':
      return 'border-rose-300 bg-rose-50 text-rose-800';
    case 'medium-exif':
      return 'border-amber-300 bg-amber-50 text-amber-900';
    case 'low-color-only':
      return 'border-sky-300 bg-sky-50 text-sky-800';
    case 'clean':
      return 'border-emerald-300 bg-emerald-50 text-emerald-800';
  }
}

export default function Tool() {
  const { locale } = useLocale();
  const t = IMAGE_METADATA_REMOVER_TRANSLATIONS[locale].tool;
  const commonFileUi = COMMON_TRANSLATIONS[locale].fileUi;

  const [queue, setQueue] = useState<QueuedImage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<InspectorTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [preserveColorProfile, setPreserveColorProfile] = useState(false);
  const [autoBakeOrientation, setAutoBakeOrientation] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [packingZip, setPackingZip] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [cleanedItems, setCleanedItems] = useState<CleanedItem[]>([]);

  useEffect(() => {
    return () => {
      for (const item of queue) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, [queue]);

  useEffect(() => {
    return () => {
      for (const item of cleanedItems) {
        URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, [cleanedItems]);

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      setError(null);
      if (incoming.length === 0) return;

      const existingBytes = queue.reduce((sum, item) => sum + item.file.size, 0);
      if (queue.length + incoming.length > MAX_BATCH_IMAGES) {
        setError(t.batchLimitError);
        return;
      }

      let addedBytes = 0;
      const validFiles: File[] = [];
      for (const file of incoming) {
        const policy = validateSingleFile(file, 'image');
        if (!policy.ok) {
          setError(formatLocalizedPolicyViolations(policy.violations, locale));
          continue;
        }
        if (existingBytes + addedBytes + file.size > MAX_BATCH_BYTES) {
          setError(t.batchLimitError);
          continue;
        }
        addedBytes += file.size;
        validFiles.push(file);
      }

      if (validFiles.length === 0) return;

      setScanning(true);
      const scanned: QueuedImage[] = [];

      for (let i = 0; i < validFiles.length; i++) {
        const file = validFiles[i];
        try {
          const buf = new Uint8Array(await file.arrayBuffer());
          const report = inspectImageMetadata(buf, file.name);
          const id = `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`;
          scanned.push({
            id,
            file,
            bytes: buf,
            previewUrl: URL.createObjectURL(file),
            report,
          });
        } catch (err) {
          setError(
            locale === 'en' && err instanceof Error
              ? err.message
              : interpolateTemplate(t.invalidFileFallback, { fileName: file.name }),
          );
        }
      }

      setScanning(false);
      if (scanned.length > 0) {
        setQueue((prev) => [...prev, ...scanned]);
        setSelectedId((prev) => prev ?? scanned[0].id);
        setCleanedItems([]);
        setActiveTab('all');
      }
    },
    [locale, queue, t.batchLimitError, t.invalidFileFallback],
  );

  const removeQueuedFile = useCallback((id: string) => {
    setQueue((prev) => {
      const next = prev.filter((q) => q.id !== id);
      setSelectedId((cur) => (cur === id ? (next[0]?.id ?? null) : cur));
      return next;
    });
    setCleanedItems([]);
  }, []);

  const clearAll = useCallback(() => {
    setQueue([]);
    setCleanedItems([]);
    setSelectedId(null);
    setSearchQuery('');
    setActiveTab('all');
    setError(null);
    setProgress(0);
  }, []);

  const stripAll = useCallback(async () => {
    if (queue.length === 0) return;
    setProcessing(true);
    setError(null);
    setProgress(0);

    const out: CleanedItem[] = [];
    for (let i = 0; i < queue.length; i++) {
      const item = queue[i];
      try {
        const res = await stripImageMetadata(
          item.bytes,
          item.file.name,
          { preserveColorProfile, autoBakeOrientation },
          browserBakeJpegOrientation,
        );
        const copied = new Uint8Array(res.bytes.byteLength);
        copied.set(res.bytes);
        const blob = new Blob([copied.buffer], { type: res.outputMime });
        out.push({
          id: item.id,
          result: res,
          blob,
          previewUrl: URL.createObjectURL(blob),
        });
      } catch (err) {
        setError(
          locale === 'en' && err instanceof Error
            ? err.message
            : interpolateTemplate(t.invalidFileFallback, { fileName: item.file.name }),
        );
      }
      setProgress(Math.round(((i + 1) / queue.length) * 100));
    }

    setCleanedItems(out);
    setProcessing(false);
    if (out.length > 0) {
      showToast(
        interpolateTemplate(out.length === 1 ? t.toastCleanSingle : t.toastCleanPlural, {
          count: out.length,
        }),
        'success',
      );
    }
  }, [autoBakeOrientation, locale, preserveColorProfile, queue, t]);

  const downloadOne = useCallback((item: CleanedItem) => {
    triggerBlobDownload(item.blob, item.result.outputName);
  }, []);

  const downloadAll = useCallback(() => {
    triggerStaggeredDownloads(
      cleanedItems.map((item) => ({ blob: item.blob, fileName: item.result.outputName })),
    );
  }, [cleanedItems]);

  const downloadZip = useCallback(async () => {
    if (cleanedItems.length === 0 || packingZip) return;
    setPackingZip(true);
    try {
      const zipBlob = await buildZipBlobFromItems(
        cleanedItems.map((item) => ({ blob: item.blob, fileName: item.result.outputName })),
      );
      triggerBlobDownload(zipBlob, t.zipFileName);
    } finally {
      setPackingZip(false);
    }
  }, [cleanedItems, packingZip, t.zipFileName]);

  const activeItem = useMemo(
    () => queue.find((item) => item.id === selectedId) ?? queue[0] ?? null,
    [queue, selectedId],
  );

  const activeCleaned = useMemo(
    () => (activeItem ? cleanedItems.find((c) => c.id === activeItem.id) : undefined),
    [activeItem, cleanedItems],
  );

  // Switch inspector tags automatically to afterReport once cleaned so user sees live proof!
  const activeReport = activeCleaned ? activeCleaned.result.afterReport : activeItem?.report;

  const filteredTags = useMemo(() => {
    if (!activeReport) return [];
    const q = searchQuery.trim().toLowerCase();
    return activeReport.tags.filter((tag) => {
      if (!matchesTab(tag, activeTab)) return false;
      if (!q) return true;
      return (
        tag.key.toLowerCase().includes(q) ||
        tag.value.toLowerCase().includes(q) ||
        tag.source.toLowerCase().includes(q)
      );
    });
  }, [activeReport, activeTab, searchQuery]);

  const summary = useMemo(() => {
    const gpsCount = queue.filter((q) => q.report.hasGps).length;
    const tagCount = queue.reduce((sum, q) => sum + q.report.tags.length, 0);
    return { gpsCount, tagCount };
  }, [queue]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-xl border border-[#e6e2d8] bg-white p-6 shadow-xs">
        <Dropzone
          accept={ACCEPT}
          multiple
          onChange={handleFiles}
          disabled={processing || scanning}
          hint={t.dropzoneHint}
        />

        {scanning && (
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-700">
            <Spinner size="sm" />
            <span>{t.scanningLabel}</span>
          </div>
        )}

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
          </div>
        )}

        {queue.length > 0 && (
          <div className="mt-6 space-y-6">
            {/* Batch KPI Summary Bar */}
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] px-3.5 py-2.5">
                <dt className="text-xs font-medium text-slate-600">{t.statsLabels.files}</dt>
                <dd className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
                  {queue.length}
                </dd>
              </div>
              <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] px-3.5 py-2.5">
                <dt className="text-xs font-medium text-slate-600">{t.statsLabels.gpsFlagged}</dt>
                <dd
                  className={`mt-0.5 text-lg font-bold tabular-nums ${summary.gpsCount > 0 && cleanedItems.length === 0 ? 'text-rose-700' : 'text-slate-900'}`}
                >
                  {cleanedItems.length > 0
                    ? cleanedItems.filter((c) => c.result.afterReport.hasGps).length
                    : summary.gpsCount}
                </dd>
              </div>
              <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] px-3.5 py-2.5">
                <dt className="text-xs font-medium text-slate-600">{t.statsLabels.totalTags}</dt>
                <dd className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
                  {cleanedItems.length > 0
                    ? cleanedItems.reduce((sum, c) => sum + c.result.afterReport.tags.length, 0)
                    : summary.tagCount}
                </dd>
              </div>
              <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] px-3.5 py-2.5">
                <dt className="text-xs font-medium text-slate-600">{t.statsLabels.status}</dt>
                <dd className="mt-1 text-xs font-semibold text-slate-900">
                  {cleanedItems.length === queue.length
                    ? t.statsLabels.statusCleaned
                    : t.statsLabels.statusReady}
                </dd>
              </div>
            </dl>

            {/* Queued Images List */}
            <div>
              <h2 className="mb-2 text-sm font-semibold text-slate-900">
                {interpolateTemplate(t.filesHeadingTemplate, { count: queue.length })}
              </h2>
              <ul className="divide-y divide-[#e6e2d8] rounded-lg border border-[#e6e2d8] bg-white">
                {queue.map((item) => {
                  const isSelected = activeItem?.id === item.id;
                  const cleanMatch = cleanedItems.find((c) => c.id === item.id);
                  const displayReport = cleanMatch ? cleanMatch.result.afterReport : item.report;

                  return (
                    <li
                      key={item.id}
                      className={`flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 transition-colors ${
                        isSelected ? 'bg-[#faf8f5]' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-start focus:outline-none focus-visible:underline"
                      >
                        <img
                          src={item.previewUrl}
                          alt={item.file.name}
                          className="h-10 w-10 shrink-0 rounded-md border border-[#e6e2d8] bg-slate-50 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-slate-900" dir="ltr">
                            {item.file.name}
                          </p>
                          <p className="text-xs text-slate-600 tabular-nums">
                            <span dir="ltr">{formatBytes(item.file.size)}</span>
                            {displayReport.width && displayReport.height ? (
                              <>
                                {' '}
                                ·{' '}
                                <span dir="ltr">
                                  {displayReport.width}×{displayReport.height}
                                </span>
                              </>
                            ) : null}{' '}
                            ·{' '}
                            {interpolateTemplate(t.tagsCountTemplate, {
                              count: displayReport.tags.length,
                            })}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block rounded-md border px-2 py-0.5 text-xs font-medium ${getRiskStyle(displayReport.riskLevel)}`}
                        >
                          {t.riskLabels[displayReport.riskLevel]}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeQueuedFile(item.id)}
                          aria-label={interpolateTemplate(t.removeFileAriaTemplate, {
                            fileName: item.file.name,
                          })}
                          disabled={processing}
                          className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
                        >
                          ×
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Live Metadata Inspector Panel */}
            <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5]/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    {t.inspectorHeading}
                    {activeItem ? (
                      <span className="ms-2 font-normal text-slate-600" dir="ltr">
                        ({activeItem.file.name})
                      </span>
                    ) : null}
                  </h2>
                  {activeReport?.gps && (
                    <p className="mt-0.5 text-xs font-medium text-rose-800" dir="ltr">
                      GPS: {activeReport.gps.formatted}
                      {activeReport.gps.altitude !== undefined
                        ? ` · Alt ${activeReport.gps.altitude} m`
                        : ''}
                    </p>
                  )}
                </div>

                <div className="w-full sm:w-64">
                  <label htmlFor="imr-tag-search" className="sr-only">
                    {t.inspectorSearchLabel}
                  </label>
                  <input
                    id="imr-tag-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.inspectorSearchPlaceholder}
                    className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-500 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                  />
                </div>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label={t.inspectorHeading}
                className="mt-3 flex flex-wrap gap-1.5 border-b border-[#e6e2d8] pb-2.5"
              >
                {(['all', 'gps', 'camera', 'software', 'color'] as const).map((tabKey) => {
                  const selected = activeTab === tabKey;
                  const count = activeReport
                    ? activeReport.tags.filter((tag) => matchesTab(tag, tabKey)).length
                    : 0;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tabKey)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors tabular-nums ${
                        selected
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-700 border border-[#e6e2d8] hover:bg-slate-100'
                      }`}
                    >
                      {t.categoryTabs[tabKey]} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Inspector Data Table or Empty States */}
              {!activeReport ? (
                <p className="mt-3 text-xs text-slate-600">{t.inspectorEmptySelected}</p>
              ) : activeReport.tags.length === 0 ? (
                <p className="mt-3 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-medium text-emerald-800">
                  {t.inspectorCleanMessage}
                </p>
              ) : filteredTags.length === 0 ? (
                <p className="mt-3 text-xs text-slate-600">{t.inspectorEmptyFilter}</p>
              ) : (
                <div className="mt-3 max-h-64 overflow-auto rounded-md border border-[#e6e2d8] bg-white">
                  <table className="min-w-full divide-y divide-[#e6e2d8] text-xs">
                    <thead className="sticky top-0 bg-slate-50 text-slate-600">
                      <tr>
                        <th className="px-3 py-2 text-start font-semibold">
                          {t.tableHeaders.source}
                        </th>
                        <th className="px-3 py-2 text-start font-semibold">
                          {t.tableHeaders.field}
                        </th>
                        <th className="px-3 py-2 text-start font-semibold">
                          {t.tableHeaders.value}
                        </th>
                        <th className="px-3 py-2 text-start font-semibold">
                          {t.tableHeaders.exposure}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f4f1ea] text-slate-800">
                      {filteredTags.map((tag) => (
                        <tr key={tag.id} className="hover:bg-slate-50/70">
                          <td className="px-3 py-2 font-mono text-[11px] text-slate-600" dir="ltr">
                            {tag.source}
                          </td>
                          <td className="px-3 py-2 font-medium text-slate-900" dir="ltr">
                            {tag.key}
                          </td>
                          <td
                            className="max-w-xs break-all px-3 py-2 text-slate-700 tabular-nums"
                            dir="ltr"
                          >
                            {tag.value}
                          </td>
                          <td className="px-3 py-2">
                            <span
                              className={
                                tag.sensitive ? 'font-medium text-amber-800' : 'text-slate-600'
                              }
                            >
                              {tag.sensitive ? t.sensitiveYes : t.sensitiveNo}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Cleaning Options */}
            <fieldset className="rounded-lg border border-[#e6e2d8] bg-white p-4">
              <legend className="px-1 text-sm font-semibold text-slate-900">
                {t.optionsHeading}
              </legend>
              <div className="mt-1 grid gap-3 sm:grid-cols-2">
                <label
                  htmlFor="imr-preserve-icc"
                  className="flex cursor-pointer items-start gap-2.5 rounded-md border border-[#e6e2d8] bg-[#faf8f5] p-3"
                >
                  <input
                    id="imr-preserve-icc"
                    type="checkbox"
                    checked={preserveColorProfile}
                    onChange={(e) => setPreserveColorProfile(e.target.checked)}
                    disabled={processing}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
                  />
                  <span>
                    <span className="block text-sm font-medium text-slate-900">
                      {t.preserveIccLabel}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-600">{t.preserveIccHint}</span>
                  </span>
                </label>

                <label
                  htmlFor="imr-bake-orientation"
                  className="flex cursor-pointer items-start gap-2.5 rounded-md border border-[#e6e2d8] bg-[#faf8f5] p-3"
                >
                  <input
                    id="imr-bake-orientation"
                    type="checkbox"
                    checked={autoBakeOrientation}
                    onChange={(e) => setAutoBakeOrientation(e.target.checked)}
                    disabled={processing}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
                  />
                  <span>
                    <span className="block text-sm font-medium text-slate-900">
                      {t.bakeOrientationLabel}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-600">
                      {t.bakeOrientationHint}
                    </span>
                  </span>
                </label>
              </div>
            </fieldset>

            {processing && (
              <div>
                <ProgressBar value={progress} label={t.strippingButton} />
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button onClick={stripAll} disabled={processing || scanning || queue.length === 0}>
                {processing ? (
                  <span className="inline-flex items-center gap-2">
                    <Spinner size="sm" /> {t.strippingButton}
                  </span>
                ) : (
                  interpolateTemplate(
                    queue.length === 1 ? t.stripButtonSingle : t.stripButtonPlural,
                    { count: queue.length },
                  )
                )}
              </Button>
              <Button variant="secondary" onClick={clearAll} disabled={processing}>
                {t.clearButton}
              </Button>
              {cleanedItems.length > 0 && (
                <Button variant="secondary" onClick={downloadAll}>
                  {interpolateTemplate(t.downloadAllTemplate, { count: cleanedItems.length })}
                </Button>
              )}
              {cleanedItems.length > 1 && (
                <Button variant="secondary" onClick={downloadZip} disabled={packingZip}>
                  {interpolateTemplate(commonFileUi.downloadZipTemplate, {
                    count: cleanedItems.length,
                  })}
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Cleaned Results & Verification List */}
        {cleanedItems.length > 0 && (
          <div className="mt-8">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">{t.resultsHeading}</h2>
            <ul className="divide-y divide-[#e6e2d8] rounded-md border border-[#e6e2d8]">
              {cleanedItems.map((item) => {
                const res = item.result;
                const remainingSensitive = res.afterReport.tags.filter(
                  (tag) => tag.sensitive,
                ).length;
                return (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-3 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={item.previewUrl}
                        alt={res.outputName}
                        className="h-11 w-11 shrink-0 rounded-md border border-[#e6e2d8] bg-slate-50 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900" dir="ltr">
                          {res.outputName}
                        </p>
                        <p className="text-xs font-medium text-emerald-800 tabular-nums">
                          {interpolateTemplate(t.cleanedProofTemplate, {
                            removed: res.removedTagCount,
                            remaining: remainingSensitive,
                          })}
                        </p>
                        <p className="text-xs text-slate-600 tabular-nums">
                          <span dir="ltr">
                            {formatBytes(res.inputSize)} → {formatBytes(res.outputSize)}
                          </span>{' '}
                          · {res.orientationBaked ? t.orientationBakedLabel : t.losslessLabel}
                          {res.preservedColorProfile ? ` · ${t.iccKeptLabel}` : ''}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" onClick={() => downloadOne(item)}>
                      {t.downloadOneButton}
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
