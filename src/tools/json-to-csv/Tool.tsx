/**
 * Interactive JSON to CSV Converter workspace.
 * Supports pasted JSON text or local .json file upload, nested object flattening,
 * missing key alignment, RFC 4180 CSV escaping, formula injection protection,
 * live table & raw text preview, clipboard copy, and UTF-8 CSV download.
 */

import { useCallback, useRef, useState } from 'react';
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
import { validateSingleFile, type SingleFilePolicy } from '../../platform/security/file-policy';
import { convertJsonToCsvAsync } from './engine';
import { JSON_TO_CSV_TRANSLATIONS } from './translations';
import {
  DEFAULT_JSON_TO_CSV_OPTIONS,
  formatBytes,
  JsonCsvEngineError,
  MAX_JSON_INPUT_BYTES,
  type CsvDelimiter,
  type JsonToCsvResult,
  type NestedArrayMode,
} from './types';

const JSON_FILE_POLICY: SingleFilePolicy = {
  maxBytes: MAX_JSON_INPUT_BYTES,
  allowedMimeTypes: [],
};

const ALLOWED_TEXT_MIME_PREFIXES = ['application/json', 'text/json', 'text/plain'];

const SAMPLE_JSON = JSON.stringify(
  [
    {
      orderId: 'ORD-2026-101',
      customer: { name: 'Rafi Ahmed', city: 'Dhaka', tier: 'Pro' },
      items: ['Domain Pack', 'SSL Setup'],
      totalBdt: 2450,
      note: 'Call before delivery, office hours',
    },
    {
      orderId: 'ORD-2026-102',
      customer: { name: 'তাসনিম জাহান', city: 'সিলেট' },
      totalBdt: 1380,
      note: 'দ্রুত ডেলিভারি\n২য় তলা',
    },
    {
      orderId: 'ORD-2026-103',
      customer: { name: 'Nadia Karim', city: 'Chattogram', tier: 'Standard' },
      items: ['Template Kit'],
      totalBdt: 990,
    },
  ],
  null,
  2,
);

function isLikelyJsonFile(file: File): boolean {
  const lowerName = file.name.toLowerCase();
  if (lowerName.endsWith('.json') || lowerName.endsWith('.txt')) {
    return true;
  }
  const typeLower = file.type.toLowerCase();
  return ALLOWED_TEXT_MIME_PREFIXES.some((prefix) => typeLower.startsWith(prefix));
}

export default function Tool() {
  const { locale } = useLocale();
  const t = JSON_TO_CSV_TRANSLATIONS[locale].tool;

  const [jsonText, setJsonText] = useState('');
  const [loadedFileMeta, setLoadedFileMeta] = useState<{ name: string; size: number } | null>(null);
  const [flattenNested, setFlattenNested] = useState(DEFAULT_JSON_TO_CSV_OPTIONS.flattenNested);
  const [sanitizeFormulas, setSanitizeFormulas] = useState(
    DEFAULT_JSON_TO_CSV_OPTIONS.sanitizeFormulas,
  );
  const [includeBom, setIncludeBom] = useState(DEFAULT_JSON_TO_CSV_OPTIONS.includeBom);
  const [includeHeaders, setIncludeHeaders] = useState(DEFAULT_JSON_TO_CSV_OPTIONS.includeHeaders);
  const [delimiter, setDelimiter] = useState<CsvDelimiter>(DEFAULT_JSON_TO_CSV_OPTIONS.delimiter);
  const [arrayMode, setArrayMode] = useState<NestedArrayMode>(
    DEFAULT_JSON_TO_CSV_OPTIONS.arrayMode,
  );

  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<JsonToCsvResult | null>(null);
  const [previewTab, setPreviewTab] = useState<'table' | 'raw'>('table');
  const [copied, setCopied] = useState(false);

  const rawOutputRef = useRef<HTMLTextAreaElement>(null);

  const runConversion = useCallback(
    async (
      sourceText: string,
      overrides?: Partial<{
        flattenNested: boolean;
        sanitizeFormulas: boolean;
        includeBom: boolean;
        includeHeaders: boolean;
        delimiter: CsvDelimiter;
        arrayMode: NestedArrayMode;
      }>,
    ) => {
      setError(null);
      setCopied(false);
      setConverting(true);
      setProgress(5);

      try {
        const res = await convertJsonToCsvAsync(
          sourceText,
          {
            flattenNested: overrides?.flattenNested ?? flattenNested,
            sanitizeFormulas: overrides?.sanitizeFormulas ?? sanitizeFormulas,
            includeBom: overrides?.includeBom ?? includeBom,
            includeHeaders: overrides?.includeHeaders ?? includeHeaders,
            delimiter: overrides?.delimiter ?? delimiter,
            arrayMode: overrides?.arrayMode ?? arrayMode,
          },
          setProgress,
        );
        setResult(res);
        showToast(
          interpolateTemplate(t.toastConvertedTemplate, {
            rows: res.stats.rowCount,
            columns: res.stats.columnCount,
          }),
          'success',
        );
      } catch (err) {
        setResult(null);
        if (err instanceof JsonCsvEngineError) {
          if (locale === 'en') {
            setError(err.message);
          } else {
            const locText = t.errorByCode[err.code];
            const locSuffix =
              err.code === 'INVALID_JSON' && err.line !== undefined && err.column !== undefined
                ? ` (Line ${err.line}, Column ${err.column})`
                : '';
            setError(`${locText}${locSuffix}`);
          }
        } else {
          setError(err instanceof Error ? err.message : t.errorByCode.INVALID_JSON);
        }
      } finally {
        setConverting(false);
      }
    },
    [
      arrayMode,
      delimiter,
      flattenNested,
      includeBom,
      includeHeaders,
      locale,
      sanitizeFormulas,
      t.errorByCode,
      t.toastConvertedTemplate,
    ],
  );

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      const file = incoming[0];
      if (!file) return;
      setError(null);
      setCopied(false);

      const policyCheck = validateSingleFile(file, JSON_FILE_POLICY);
      if (!policyCheck.ok) {
        setError(
          policyCheck.violations.some((v) => v.code === 'empty')
            ? t.emptyFileError
            : formatLocalizedPolicyViolations(policyCheck.violations, locale),
        );
        return;
      }

      if (!isLikelyJsonFile(file)) {
        setError(t.invalidFileExtension);
        return;
      }

      try {
        const text = await file.text();
        setJsonText(text);
        setLoadedFileMeta({ name: file.name, size: file.size });
        setPreviewTab('table');
        await runConversion(text);
      } catch {
        setError(t.invalidFileExtension);
      }
    },
    [locale, runConversion, t.emptyFileError, t.invalidFileExtension],
  );

  const handleLoadSample = useCallback(async () => {
    setLoadedFileMeta(null);
    setJsonText(SAMPLE_JSON);
    await runConversion(SAMPLE_JSON);
  }, [runConversion]);

  const handleClear = useCallback(() => {
    setJsonText('');
    setLoadedFileMeta(null);
    setResult(null);
    setError(null);
    setProgress(0);
    setCopied(false);
    setPreviewTab('table');
  }, []);

  const handleDownloadCsv = useCallback(() => {
    if (!result) return;
    const blob = new Blob([result.csv], { type: 'text/csv;charset=utf-8' });
    const baseName = loadedFileMeta?.name
      ? `${loadedFileMeta.name.replace(/\.[^.]+$/, '')}.csv`
      : t.outputFileName;
    triggerBlobDownload(blob, baseName);
  }, [loadedFileMeta, result, t.outputFileName]);

  const handleCopyCsv = useCallback(async () => {
    if (!result) return;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(result.csv);
      } else if (rawOutputRef.current) {
        rawOutputRef.current.select();
        document.execCommand('copy');
      }
      setCopied(true);
      showToast(t.toastCopied, 'success');
    } catch {
      if (rawOutputRef.current) {
        rawOutputRef.current.select();
        document.execCommand('copy');
        setCopied(true);
        showToast(t.toastCopied, 'success');
      }
    }
  }, [result, t.toastCopied]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-xl border border-[#e6e2d8] bg-white p-6 shadow-xs">
        <Dropzone
          accept=".json,application/json,text/plain"
          multiple={false}
          onChange={handleFiles}
          disabled={converting}
          hint={t.dropzoneHint}
        />

        {loadedFileMeta && (
          <p className="mt-3 text-xs font-medium text-slate-700" dir="ltr">
            {interpolateTemplate(t.loadedFileLabelTemplate, {
              fileName: loadedFileMeta.name,
              size: formatBytes(loadedFileMeta.size),
            })}
          </p>
        )}

        <div className="mt-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="jtc-json-input" className="text-sm font-semibold text-slate-900">
              {t.inputLabel}
            </label>
            <button
              type="button"
              onClick={handleLoadSample}
              disabled={converting}
              className="rounded-md border border-[#e6e2d8] bg-[#faf8f5] px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-300 hover:bg-brand-50 disabled:opacity-50"
            >
              {t.loadSampleButton}
            </button>
          </div>
          <textarea
            id="jtc-json-input"
            dir="ltr"
            rows={9}
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              if (error) setError(null);
            }}
            placeholder={t.inputPlaceholder}
            spellCheck={false}
            className="jtc-code-area w-full rounded-lg border border-slate-300 bg-[#fdfcfa] p-3.5 font-mono text-xs leading-relaxed text-slate-900 placeholder:text-slate-500 focus:border-brand-600 focus:bg-white focus:ring-2 focus:ring-brand-600/15 focus:outline-none"
          />
        </div>

        <fieldset className="mt-5 rounded-lg border border-[#e6e2d8] bg-white p-4">
          <legend className="px-1 text-sm font-semibold text-slate-900">{t.optionsHeading}</legend>

          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <label
              htmlFor="jtc-flatten"
              className="flex cursor-pointer items-start gap-2.5 rounded-md border border-[#e6e2d8] bg-[#faf8f5] p-3"
            >
              <input
                id="jtc-flatten"
                type="checkbox"
                checked={flattenNested}
                onChange={(e) => setFlattenNested(e.target.checked)}
                disabled={converting}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
              />
              <span>
                <span className="block text-sm font-medium text-slate-900">{t.flattenLabel}</span>
                <span className="mt-0.5 block text-xs text-slate-600">{t.flattenHint}</span>
              </span>
            </label>

            <label
              htmlFor="jtc-formula-guard"
              className="flex cursor-pointer items-start gap-2.5 rounded-md border border-[#e6e2d8] bg-[#faf8f5] p-3"
            >
              <input
                id="jtc-formula-guard"
                type="checkbox"
                checked={sanitizeFormulas}
                onChange={(e) => setSanitizeFormulas(e.target.checked)}
                disabled={converting}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
              />
              <span>
                <span className="block text-sm font-medium text-slate-900">
                  {t.formulaGuardLabel}
                </span>
                <span className="mt-0.5 block text-xs text-slate-600">{t.formulaGuardHint}</span>
              </span>
            </label>

            <label
              htmlFor="jtc-bom"
              className="flex cursor-pointer items-start gap-2.5 rounded-md border border-[#e6e2d8] bg-[#faf8f5] p-3"
            >
              <input
                id="jtc-bom"
                type="checkbox"
                checked={includeBom}
                onChange={(e) => setIncludeBom(e.target.checked)}
                disabled={converting}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
              />
              <span>
                <span className="block text-sm font-medium text-slate-900">{t.bomLabel}</span>
                <span className="mt-0.5 block text-xs text-slate-600">{t.bomHint}</span>
              </span>
            </label>

            <label
              htmlFor="jtc-headers"
              className="flex cursor-pointer items-start gap-2.5 rounded-md border border-[#e6e2d8] bg-[#faf8f5] p-3"
            >
              <input
                id="jtc-headers"
                type="checkbox"
                checked={includeHeaders}
                onChange={(e) => setIncludeHeaders(e.target.checked)}
                disabled={converting}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
              />
              <span>
                <span className="block text-sm font-medium text-slate-900">{t.headersLabel}</span>
                <span className="mt-0.5 block text-xs text-slate-600">{t.headersHint}</span>
              </span>
            </label>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="jtc-delimiter" className="block text-xs font-semibold text-slate-700">
                {t.delimiterLabel}
              </label>
              <select
                id="jtc-delimiter"
                value={delimiter}
                onChange={(e) => setDelimiter(e.target.value as CsvDelimiter)}
                disabled={converting}
                className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
              >
                <option value=",">{t.delimiters.comma}</option>
                <option value=";">{t.delimiters.semicolon}</option>
                <option value={'\t'}>{t.delimiters.tab}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="jtc-array-mode"
                className="block text-xs font-semibold text-slate-700"
              >
                {t.arrayModeLabel}
              </label>
              <select
                id="jtc-array-mode"
                value={arrayMode}
                onChange={(e) => setArrayMode(e.target.value as NestedArrayMode)}
                disabled={converting}
                className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
              >
                <option value="json">{t.arrayModes.json}</option>
                <option value="join">{t.arrayModes.join}</option>
              </select>
            </div>
          </div>
        </fieldset>

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
          </div>
        )}

        {converting && (
          <div className="mt-4">
            <ProgressBar value={progress} label={t.progressLabel} />
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => runConversion(jsonText)} disabled={converting}>
            {converting ? (
              <span className="inline-flex items-center gap-2">
                <Spinner size="sm" /> {t.convertingButton}
              </span>
            ) : (
              t.convertButton
            )}
          </Button>

          <Button
            variant="secondary"
            onClick={handleClear}
            disabled={converting || (!jsonText && !result && !error)}
          >
            {t.clearButton}
          </Button>

          {result && (
            <>
              <Button variant="secondary" onClick={handleCopyCsv}>
                {copied ? t.copiedCsvButton : t.copyCsvButton}
              </Button>
              <Button onClick={handleDownloadCsv}>{t.downloadCsvButton}</Button>
            </>
          )}
        </div>

        {result && (
          <div className="mt-8 space-y-5">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] px-3.5 py-2.5">
                <dt className="text-xs font-medium text-slate-600">{t.statsLabels.rows}</dt>
                <dd className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
                  {result.stats.rowCount.toLocaleString('en-US')}
                </dd>
              </div>
              <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] px-3.5 py-2.5">
                <dt className="text-xs font-medium text-slate-600">{t.statsLabels.columns}</dt>
                <dd className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
                  {result.stats.columnCount.toLocaleString('en-US')}
                </dd>
              </div>
              <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] px-3.5 py-2.5">
                <dt className="text-xs font-medium text-slate-600">{t.statsLabels.csvSize}</dt>
                <dd className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums" dir="ltr">
                  {formatBytes(result.stats.outputBytes)}
                </dd>
              </div>
              <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] px-3.5 py-2.5">
                <dt className="text-xs font-medium text-slate-600">{t.statsLabels.formulaCells}</dt>
                <dd className="mt-0.5 text-lg font-bold text-slate-900 tabular-nums">
                  {result.stats.sanitizedFormulaCells.toLocaleString('en-US')}
                </dd>
              </div>
            </dl>

            <div className="flex items-center justify-between gap-3 border-b border-[#e6e2d8] pb-2">
              <h2 className="text-sm font-semibold text-slate-900">{t.previewTableHeading}</h2>
              <div role="tablist" aria-label={t.previewTableHeading} className="flex gap-1.5">
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === 'table'}
                  onClick={() => setPreviewTab('table')}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    previewTab === 'table'
                      ? 'bg-slate-900 text-white'
                      : 'border border-[#e6e2d8] bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {t.previewTabTable}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === 'raw'}
                  onClick={() => setPreviewTab('raw')}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    previewTab === 'raw'
                      ? 'bg-slate-900 text-white'
                      : 'border border-[#e6e2d8] bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {t.previewTabRaw}
                </button>
              </div>
            </div>

            {previewTab === 'table' ? (
              <div>
                {result.stats.truncatedPreview && (
                  <p className="mb-2 text-xs text-slate-600">
                    {interpolateTemplate(t.previewTruncatedNoticeTemplate, {
                      shown: result.previewRows.length,
                      total: result.stats.rowCount,
                    })}
                  </p>
                )}
                <div className="max-h-80 overflow-auto rounded-lg border border-[#e6e2d8] bg-white">
                  <table className="min-w-full divide-y divide-[#e6e2d8] text-xs" dir="ltr">
                    <thead className="sticky top-0 bg-slate-50 text-slate-700">
                      <tr>
                        {result.headers.map((header) => (
                          <th
                            key={header}
                            className="whitespace-nowrap px-3 py-2 text-start font-semibold"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f4f1ea] text-slate-800">
                      {result.previewRows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="hover:bg-slate-50/70">
                          {row.map((cell, colIndex) => (
                            <td key={colIndex} className="max-w-xs break-words px-3 py-2 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="jtc-raw-csv"
                  className="mb-1.5 block text-xs font-medium text-slate-700"
                >
                  {t.rawCsvLabel}
                </label>
                <textarea
                  ref={rawOutputRef}
                  id="jtc-raw-csv"
                  dir="ltr"
                  readOnly
                  rows={10}
                  value={result.csv}
                  className="jtc-code-area w-full rounded-lg border border-slate-300 bg-[#faf8f5] p-3.5 font-mono text-xs leading-relaxed text-slate-900 focus:border-brand-600 focus:outline-none"
                />
              </div>
            )}

            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        )}
      </div>
    </div>
  );
}
