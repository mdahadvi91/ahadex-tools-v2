/**
 * Interactive Favicon Generator workspace.
 * Validates PNG/JPEG/SVG binaries locally, renders 16..512 PNG icons preserving
 * aspect ratio and alpha transparency, packs binary multi-size favicon.ico,
 * emits site.webmanifest + HTML <link> snippet, and builds a full ZIP download.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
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
import { generateFaviconPackFromFile, revokeFaviconAssetUrls } from './engine';
import './styles.css';
import { FAVICON_GENERATOR_TRANSLATIONS } from './translations';
import {
  DEFAULT_FAVICON_OPTIONS,
  FaviconEngineError,
  formatBytes,
  MAX_FAVICON_FILE_BYTES,
  MAX_PADDING_PERCENT,
  type BackgroundMode,
  type GeneratedFaviconPack,
} from './types';

const FAVICON_FILE_POLICY: SingleFilePolicy = {
  maxBytes: MAX_FAVICON_FILE_BYTES,
  allowedMimeTypes: [],
};

type PreviewBackdrop = 'checker' | 'light' | 'dark';

export default function Tool() {
  const { locale } = useLocale();
  const t = FAVICON_GENERATOR_TRANSLATIONS[locale].tool;

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [backgroundMode, setBackgroundMode] = useState<BackgroundMode>(
    DEFAULT_FAVICON_OPTIONS.backgroundMode,
  );
  const [backgroundColor, setBackgroundColor] = useState<string>(
    DEFAULT_FAVICON_OPTIONS.backgroundColor,
  );
  const [paddingPercent, setPaddingPercent] = useState<number>(
    DEFAULT_FAVICON_OPTIONS.paddingPercent,
  );
  const [previewBackdrop, setPreviewBackdrop] = useState<PreviewBackdrop>('checker');

  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [pack, setPack] = useState<GeneratedFaviconPack | null>(null);
  const [htmlCopied, setHtmlCopied] = useState(false);

  const snippetRef = useRef<HTMLTextAreaElement>(null);
  const activeUrlsRef = useRef<string[]>([]);

  const revokeActiveUrls = useCallback(() => {
    if (activeUrlsRef.current.length > 0) {
      revokeFaviconAssetUrls(activeUrlsRef.current);
      activeUrlsRef.current = [];
    }
  }, []);

  useEffect(() => {
    return () => {
      revokeActiveUrls();
    };
  }, [revokeActiveUrls]);

  const runGeneration = useCallback(
    async (
      file: File,
      options?: {
        backgroundMode?: BackgroundMode;
        backgroundColor?: string;
        paddingPercent?: number;
      },
    ) => {
      setError(null);
      setHtmlCopied(false);
      setGenerating(true);
      setProgress(5);

      try {
        const nextPack = await generateFaviconPackFromFile(
          file,
          {
            backgroundMode: options?.backgroundMode ?? backgroundMode,
            backgroundColor: options?.backgroundColor ?? backgroundColor,
            paddingPercent: options?.paddingPercent ?? paddingPercent,
          },
          setProgress,
        );
        revokeActiveUrls();
        activeUrlsRef.current = nextPack.pngAssets.map((a) => a.previewUrl);
        setPack(nextPack);
        showToast(t.toastGenerated, 'success');
      } catch (err) {
        if (err instanceof FaviconEngineError) {
          setError(locale === 'en' ? err.message : t.errorByCode[err.code]);
        } else {
          setError(err instanceof Error ? err.message : t.errorByCode.DECODE_FAILED);
        }
      } finally {
        setGenerating(false);
      }
    },
    [
      backgroundColor,
      backgroundMode,
      locale,
      paddingPercent,
      revokeActiveUrls,
      t.errorByCode,
      t.toastGenerated,
    ],
  );

  const handleFiles = useCallback(
    async (incoming: File[]) => {
      const file = incoming[0];
      if (!file) return;
      setError(null);
      setHtmlCopied(false);

      const policyCheck = validateSingleFile(file, FAVICON_FILE_POLICY);
      if (!policyCheck.ok) {
        setError(
          policyCheck.violations.some((v) => v.code === 'empty')
            ? t.emptyFileError
            : formatLocalizedPolicyViolations(policyCheck.violations, locale),
        );
        return;
      }

      setSelectedFile(file);
      await runGeneration(file);
    },
    [locale, runGeneration, t.emptyFileError],
  );

  const handleClear = useCallback(() => {
    revokeActiveUrls();
    setSelectedFile(null);
    setPack(null);
    setError(null);
    setProgress(0);
    setHtmlCopied(false);
  }, [revokeActiveUrls]);

  const handleCopyHtml = useCallback(async () => {
    if (!pack) return;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(pack.htmlSnippet);
      } else if (snippetRef.current) {
        snippetRef.current.select();
        document.execCommand('copy');
      }
      setHtmlCopied(true);
      showToast(t.toastHtmlCopied, 'success');
    } catch {
      if (snippetRef.current) {
        snippetRef.current.select();
        document.execCommand('copy');
        setHtmlCopied(true);
        showToast(t.toastHtmlCopied, 'success');
      }
    }
  }, [pack, t.toastHtmlCopied]);

  const previewSurfaceClass =
    previewBackdrop === 'checker'
      ? 'fg-checkerboard'
      : previewBackdrop === 'dark'
        ? 'bg-slate-900'
        : 'bg-white';

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-xl border border-[#e6e2d8] bg-white p-6 shadow-xs">
        <Dropzone
          accept=".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml"
          multiple={false}
          onChange={handleFiles}
          disabled={generating}
          hint={t.dropzoneHint}
        />

        {selectedFile && pack && (
          <p className="mt-3 text-xs font-medium text-slate-700" dir="ltr">
            {interpolateTemplate(t.loadedFileTemplate, {
              fileName: selectedFile.name,
              width: pack.sourceWidth,
              height: pack.sourceHeight,
              format: pack.sourceFormat.toUpperCase(),
              size: formatBytes(selectedFile.size),
            })}
          </p>
        )}

        <fieldset className="mt-5 rounded-lg border border-[#e6e2d8] bg-white p-4">
          <legend className="px-1 text-sm font-semibold text-slate-900">{t.optionsHeading}</legend>

          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fg-bg-mode" className="block text-xs font-semibold text-slate-700">
                {t.backgroundModeLabel}
              </label>
              <select
                id="fg-bg-mode"
                value={backgroundMode}
                onChange={(e) => setBackgroundMode(e.target.value as BackgroundMode)}
                disabled={generating}
                className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
              >
                <option value="transparent">{t.backgroundModes.transparent}</option>
                <option value="solid">{t.backgroundModes.solid}</option>
              </select>
            </div>

            <div>
              <label htmlFor="fg-padding" className="block text-xs font-semibold text-slate-700">
                {interpolateTemplate(t.paddingLabelTemplate, { percent: paddingPercent })}
              </label>
              <input
                id="fg-padding"
                type="range"
                min={0}
                max={MAX_PADDING_PERCENT}
                step={1}
                value={paddingPercent}
                onChange={(e) => setPaddingPercent(Number(e.target.value))}
                disabled={generating}
                className="mt-3 w-full accent-brand-600"
              />
            </div>
          </div>

          {backgroundMode === 'solid' && (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <label htmlFor="fg-bg-color" className="text-xs font-semibold text-slate-700">
                {t.backgroundColorLabel}
              </label>
              <input
                id="fg-bg-color"
                type="color"
                value={/^#[0-9a-fA-F]{6}$/.test(backgroundColor) ? backgroundColor : '#ffffff'}
                onChange={(e) => setBackgroundColor(e.target.value)}
                disabled={generating}
                className="h-9 w-12 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
              />
              <input
                id="fg-bg-color-text"
                aria-label={t.backgroundColorLabel}
                type="text"
                dir="ltr"
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                disabled={generating}
                maxLength={7}
                className="w-28 rounded-md border border-slate-300 px-2.5 py-1.5 font-mono text-xs text-slate-900 focus:border-brand-600 focus:outline-none"
              />
            </div>
          )}
        </fieldset>

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle}>{error}</ErrorMessage>
          </div>
        )}

        {generating && (
          <div className="mt-4">
            <ProgressBar value={progress} label={t.progressLabel} />
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <Button
            onClick={() => selectedFile && runGeneration(selectedFile)}
            disabled={generating || !selectedFile}
          >
            {generating ? (
              <span className="inline-flex items-center gap-2">
                <Spinner size="sm" /> {t.generatingButton}
              </span>
            ) : (
              t.generateButton
            )}
          </Button>

          <Button
            variant="secondary"
            onClick={handleClear}
            disabled={generating || (!selectedFile && !pack && !error)}
          >
            {t.clearButton}
          </Button>

          {pack && (
            <>
              <Button
                variant="secondary"
                onClick={() => triggerBlobDownload(pack.icoBlob, 'favicon.ico')}
              >
                {t.downloadIcoButton}
              </Button>
              <Button onClick={() => triggerBlobDownload(pack.zipBlob, 'favicon-pack.zip')}>
                {t.downloadZipButton}
              </Button>
            </>
          )}
        </div>

        {pack && (
          <div className="mt-8 space-y-6">
            <div className="rounded-lg border border-[#e6e2d8] bg-[#faf8f5] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">{t.icoSummaryTitle}</h2>
                  <p className="mt-0.5 text-xs text-slate-600">{t.icoSummaryDetail}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-700" dir="ltr">
                  favicon.ico · {formatBytes(pack.icoBytes.byteLength)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e2d8] pb-2">
              <h2 className="text-sm font-semibold text-slate-900">{t.resultsHeading}</h2>
              <div role="group" aria-label={t.previewBackdropLabel} className="flex gap-1.5">
                {(['checker', 'light', 'dark'] as const).map((backdrop) => (
                  <button
                    key={backdrop}
                    type="button"
                    aria-pressed={previewBackdrop === backdrop}
                    onClick={() => setPreviewBackdrop(backdrop)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      previewBackdrop === backdrop
                        ? 'bg-slate-900 text-white'
                        : 'border border-[#e6e2d8] bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {t.backdrops[backdrop]}
                  </button>
                ))}
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pack.pngAssets.map((asset) => {
                const displayPx = Math.min(80, Math.max(24, asset.size));
                return (
                  <li
                    key={asset.fileName}
                    className="flex flex-col justify-between rounded-xl border border-[#e6e2d8] bg-white p-4 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-slate-900" dir="ltr">
                          {asset.size}×{asset.size} px
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          {t.roleLabels[asset.role]}
                        </span>
                      </div>

                      <div
                        className={`mt-3 flex h-24 items-center justify-center rounded-lg border border-slate-200 ${previewSurfaceClass}`}
                      >
                        <img
                          src={asset.previewUrl}
                          alt={`${asset.fileName} (${asset.size}x${asset.size})`}
                          width={displayPx}
                          height={displayPx}
                          className="object-contain"
                        />
                      </div>

                      <p className="mt-2.5 truncate font-mono text-xs text-slate-800" dir="ltr">
                        {asset.fileName}
                      </p>
                      <p className="text-xs text-slate-500" dir="ltr">
                        {formatBytes(asset.bytes.byteLength)}
                      </p>
                    </div>

                    <Button
                      size="sm"
                      variant="secondary"
                      className="mt-3 w-full"
                      onClick={() => triggerBlobDownload(asset.blob, asset.fileName)}
                    >
                      {t.downloadPngButton}
                    </Button>
                  </li>
                );
              })}
            </ul>

            <div className="rounded-xl border border-[#e6e2d8] bg-[#faf8f5] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="fg-html-snippet" className="text-sm font-semibold text-slate-900">
                  {t.htmlSnippetHeading}
                </label>
                <Button size="sm" variant="secondary" onClick={handleCopyHtml}>
                  {htmlCopied ? t.copiedHtmlButton : t.copyHtmlButton}
                </Button>
              </div>
              <p className="mt-1 text-xs text-slate-600">{t.htmlSnippetHelp}</p>
              <textarea
                ref={snippetRef}
                id="fg-html-snippet"
                readOnly
                dir="ltr"
                rows={6}
                value={pack.htmlSnippet}
                className="mt-2.5 w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-xs leading-relaxed text-slate-900 focus:border-brand-600 focus:outline-none"
              />
            </div>

            <ToolNextWorkflow links={t.nextWorkflowLinks} />
          </div>
        )}
      </div>
    </div>
  );
}
