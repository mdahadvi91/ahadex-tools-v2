/**
 * Interactive Word Counter workspace.
 * Analyzes text live using Intl.Segmenter across English, Bengali, and Arabic,
 * computes reading/speaking speeds, keyword density, and accepts local .txt/.md files.
 */

import { useCallback, useMemo, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import Dropzone from '../../components/ui/Dropzone';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { showToast } from '../../components/ui/Toast';
import { useLocale } from '../../i18n/context';
import {
  formatLocalizedPolicyViolations,
  interpolateTemplate,
} from '../../i18n/translations/common';
import { triggerBlobDownload } from '../../lib/download-blob';
import { validateSingleFile, type SingleFilePolicy } from '../../platform/security/file-policy';
import { analyzeText, collapseExtraSpaces } from './engine';
import './styles.css';
import { WORD_COUNTER_TRANSLATIONS } from './translations';
import { DEFAULT_ANALYSIS_OPTIONS, MAX_TEXT_CHARS, MAX_TEXT_INPUT_BYTES } from './types';

const TEXT_FILE_POLICY: SingleFilePolicy = {
  maxBytes: MAX_TEXT_INPUT_BYTES,
  allowedMimeTypes: [],
};

function isAllowedTextFile(file: File): boolean {
  const lower = file.name.toLowerCase();
  if (lower.endsWith('.txt') || lower.endsWith('.md') || lower.endsWith('.markdown')) {
    return true;
  }
  return file.type.startsWith('text/');
}

function formatReadableSeconds(totalSeconds: number, unitMin: string, unitSec: string): string {
  if (totalSeconds <= 0) return `0 ${unitSec}`;
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs} ${unitSec}`;
  if (secs === 0) return `${mins} ${unitMin}`;
  return `${mins} ${unitMin} ${secs} ${unitSec}`;
}

function formatBytesHuman(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function Tool() {
  const { locale } = useLocale();
  const t = WORD_COUNTER_TRANSLATIONS[locale].tool;

  const [text, setText] = useState('');
  const [readingWpm, setReadingWpm] = useState(DEFAULT_ANALYSIS_OPTIONS.readingWpm);
  const [speakingWpm, setSpeakingWpm] = useState(DEFAULT_ANALYSIS_OPTIONS.speakingWpm);
  const [excludeStopWords, setExcludeStopWords] = useState(
    DEFAULT_ANALYSIS_OPTIONS.excludeStopWords,
  );
  const [error, setError] = useState<string | null>(null);

  const metrics = useMemo(
    () => analyzeText(text, { readingWpm, speakingWpm, excludeStopWords }),
    [excludeStopWords, readingWpm, speakingWpm, text],
  );

  const handleFilesSelected = useCallback(
    async (files: readonly File[]) => {
      const file = files[0];
      if (!file) return;

      const policyCheck = validateSingleFile(file, TEXT_FILE_POLICY);
      if (!policyCheck.valid) {
        const formatted = formatLocalizedPolicyViolations(policyCheck.violations, locale);
        setError(formatted[0] ?? t.emptyFileError);
        return;
      }

      if (!isAllowedTextFile(file)) {
        setError(t.invalidFileExtension);
        return;
      }

      try {
        const content = await file.text();
        if (!content.trim()) {
          setError(t.emptyFileError);
          return;
        }
        setText(content.slice(0, MAX_TEXT_CHARS));
        setError(null);
        showToast(
          interpolateTemplate(t.toastLoadedFileTemplate, {
            fileName: file.name,
            size: formatBytesHuman(file.size),
          }),
          'success',
        );
      } catch {
        setError(t.invalidFileExtension);
      }
    },
    [locale, t.emptyFileError, t.invalidFileExtension, t.toastLoadedFileTemplate],
  );

  const buildSummaryText = useCallback(() => {
    const readStr = formatReadableSeconds(metrics.readingSeconds, t.unitMin, t.unitSec);
    const speakStr = formatReadableSeconds(metrics.speakingSeconds, t.unitMin, t.unitSec);
    const lines = [
      `AHADEX Word Counter Report`,
      `--------------------------`,
      `${t.statsLabels.words}: ${metrics.words}`,
      `${t.statsLabels.charsWithSpaces}: ${metrics.charactersWithSpaces}`,
      `${t.statsLabels.charsWithoutSpaces}: ${metrics.charactersWithoutSpaces}`,
      `${t.statsLabels.sentences}: ${metrics.sentences}`,
      `${t.statsLabels.paragraphs}: ${metrics.paragraphs}`,
      `${t.statsLabels.lines}: ${metrics.lines}`,
      `${t.statsLabels.uniqueWords}: ${metrics.uniqueWords}`,
      `${t.statsLabels.avgWordLength}: ${metrics.averageWordLength} ${t.unitChars}`,
      `${t.statsLabels.longestWord}: ${metrics.longestWordLength} ${t.unitChars}`,
      `${t.statsLabels.utf8Bytes}: ${metrics.utf8Bytes}`,
      `${t.statsLabels.readingTime} (${readingWpm} WPM): ${readStr}`,
      `${t.statsLabels.speakingTime} (${speakingWpm} WPM): ${speakStr}`,
    ];
    if (metrics.topKeywords.length > 0) {
      lines.push('', `${t.keywordsHeading}:`);
      for (const kw of metrics.topKeywords) {
        lines.push(`- ${kw.word}: ${kw.count} (${kw.percentage}%)`);
      }
    }
    return lines.join('\n');
  }, [metrics, readingWpm, speakingWpm, t]);

  const handleCopySummary = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      showToast(t.toastCopiedSummary, 'success');
    } catch {
      // Fallback safely ignored in non-clipboard contexts.
    }
  }, [buildSummaryText, t.toastCopiedSummary]);

  const handleDownloadReport = useCallback(() => {
    const blob = new Blob([`\uFEFF${buildSummaryText()}`], {
      type: 'text/plain;charset=utf-8',
    });
    triggerBlobDownload(blob, t.reportFilename);
  }, [buildSummaryText, t.reportFilename]);

  const handleCleanSpaces = useCallback(() => {
    setText((prev) => collapseExtraSpaces(prev));
    showToast(t.toastCleaned, 'info');
  }, [t.toastCleaned]);

  const primaryStats = [
    { id: 'words', label: t.statsLabels.words, value: metrics.words.toLocaleString() },
    {
      id: 'charsWithSpaces',
      label: t.statsLabels.charsWithSpaces,
      value: metrics.charactersWithSpaces.toLocaleString(),
    },
    {
      id: 'charsWithoutSpaces',
      label: t.statsLabels.charsWithoutSpaces,
      value: metrics.charactersWithoutSpaces.toLocaleString(),
    },
    { id: 'sentences', label: t.statsLabels.sentences, value: metrics.sentences.toLocaleString() },
    {
      id: 'paragraphs',
      label: t.statsLabels.paragraphs,
      value: metrics.paragraphs.toLocaleString(),
    },
    { id: 'lines', label: t.statsLabels.lines, value: metrics.lines.toLocaleString() },
  ] as const;

  const secondaryStats = [
    {
      id: 'readingTime',
      label: t.statsLabels.readingTime,
      value: formatReadableSeconds(metrics.readingSeconds, t.unitMin, t.unitSec),
    },
    {
      id: 'speakingTime',
      label: t.statsLabels.speakingTime,
      value: formatReadableSeconds(metrics.speakingSeconds, t.unitMin, t.unitSec),
    },
    {
      id: 'uniqueWords',
      label: t.statsLabels.uniqueWords,
      value: metrics.uniqueWords.toLocaleString(),
    },
    {
      id: 'avgWordLength',
      label: t.statsLabels.avgWordLength,
      value: `${metrics.averageWordLength} ${t.unitChars}`,
    },
    {
      id: 'longestWord',
      label: t.statsLabels.longestWord,
      value: `${metrics.longestWordLength} ${t.unitChars}`,
    },
    {
      id: 'utf8Bytes',
      label: t.statsLabels.utf8Bytes,
      value: formatBytesHuman(metrics.utf8Bytes),
    },
  ] as const;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="space-y-6 rounded-2xl border border-[#e6e2d8] bg-white p-5 shadow-xs sm:p-7">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {primaryStats.map((stat) => (
            <div
              key={stat.id}
              data-testid={`wc-stat-${stat.id}`}
              className="rounded-xl border border-slate-200 bg-[#faf8f5] p-3 text-center"
            >
              <div className="wc-stat-num font-display text-2xl font-extrabold text-brand-700">
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] font-medium text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="wc-textarea" className="text-sm font-semibold text-slate-900">
              {t.inputLabel}
            </label>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setText(t.sampleText);
                  setError(null);
                }}
              >
                {t.loadSampleButton}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={!text.trim()}
                onClick={handleCleanSpaces}
              >
                {t.cleanSpacesButton}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={!text}
                onClick={() => {
                  setText('');
                  setError(null);
                }}
              >
                {t.clearButton}
              </Button>
            </div>
          </div>

          <textarea
            id="wc-textarea"
            rows={9}
            maxLength={MAX_TEXT_CHARS}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.inputPlaceholder}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 shadow-2xs focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        <Dropzone
          accept=".txt,.md,text/plain,text/markdown"
          hint={t.dropzoneHint}
          onChange={(files: File[]) => void handleFilesSelected(files)}
        />

        {error && <ErrorMessage title={t.errorTitle} message={error} />}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {secondaryStats.map((stat) => (
            <div
              key={stat.id}
              data-testid={`wc-stat-${stat.id}`}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
            >
              <div className="text-[11px] font-medium text-slate-600">{stat.label}</div>
              <div className="wc-stat-num mt-1 text-base font-bold text-slate-900">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-3">
          <div>
            <label htmlFor="wc-reading-wpm" className="block text-xs font-medium text-slate-700">
              {t.readingWpmLabel}
            </label>
            <input
              id="wc-reading-wpm"
              type="number"
              min={50}
              max={600}
              step={10}
              value={readingWpm}
              onChange={(e) =>
                setReadingWpm(Math.max(50, Math.min(600, Number(e.target.value) || 200)))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold tabular-nums text-slate-900"
            />
          </div>
          <div>
            <label htmlFor="wc-speaking-wpm" className="block text-xs font-medium text-slate-700">
              {t.speakingWpmLabel}
            </label>
            <input
              id="wc-speaking-wpm"
              type="number"
              min={50}
              max={400}
              step={10}
              value={speakingWpm}
              onChange={(e) =>
                setSpeakingWpm(Math.max(50, Math.min(400, Number(e.target.value) || 130)))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold tabular-nums text-slate-900"
            />
          </div>
          <div className="flex items-end">
            <label
              htmlFor="wc-stop-words"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700"
            >
              <input
                id="wc-stop-words"
                type="checkbox"
                checked={excludeStopWords}
                onChange={(e) => setExcludeStopWords(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600"
              />
              <span>{t.excludeStopWordsLabel}</span>
            </label>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            type="button"
            variant="primary"
            disabled={!text.trim()}
            onClick={() => void handleCopySummary()}
          >
            {t.copySummaryButton}
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={!text.trim()}
            onClick={handleDownloadReport}
          >
            {t.downloadReportButton}
          </Button>
        </div>

        <section className="rounded-xl border border-[#e6e2d8] bg-[#faf8f5]/60 p-4">
          <h2 className="font-display text-base font-bold text-slate-900">{t.keywordsHeading}</h2>
          {metrics.topKeywords.length === 0 ? (
            <p className="mt-2 text-xs text-slate-600">{t.keywordsEmptyHint}</p>
          ) : (
            <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead>
                  <tr className="bg-slate-50 text-start text-xs font-semibold text-slate-600">
                    <th className="px-4 py-2 text-start">{t.keywordColWord}</th>
                    <th className="px-4 py-2 text-end">{t.keywordColCount}</th>
                    <th className="px-4 py-2 text-end">{t.keywordColShare}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-800">
                  {metrics.topKeywords.map((item) => (
                    <tr key={item.word}>
                      <td className="px-4 py-2 font-medium">{item.word}</td>
                      <td className="px-4 py-2 text-end font-mono tabular-nums">{item.count}</td>
                      <td className="px-4 py-2 text-end font-mono tabular-nums">
                        {item.percentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <ToolNextWorkflow links={t.nextWorkflowLinks} />
      </div>
    </div>
  );
}
