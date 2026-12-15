/**
 * Interactive Online Stopwatch workspace.
 * Uses high-resolution monotonic timestamps (performance.now()) paired with
 * visibilitychange synchronization for drift-free centisecond timing, live
 * current-lap splits, fastest/slowest lap analysis, keyboard shortcuts, and
 * UTF-8 CSV / TXT lap export.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import { useLocale } from '../../i18n/context';
import { triggerBlobDownload } from '../../lib/download-blob';
import {
  analyzeStopwatchLaps,
  buildLapsCsv,
  computeStopwatchElapsedMs,
  formatDurationMs,
  type StopwatchLapRecord,
} from '../../lib/timing';
import { buildLapsTextReport, buildNextLapRecord } from './engine';
import './styles.css';
import { ONLINE_STOPWATCH_TRANSLATIONS } from './translations';
import type { StopwatchStatus } from './types';

export default function Tool() {
  const { locale } = useLocale();
  const t = ONLINE_STOPWATCH_TRANSLATIONS[locale].tool;

  const [status, setStatus] = useState<StopwatchStatus>('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [laps, setLaps] = useState<StopwatchLapRecord[]>([]);
  const [showInTitle, setShowInTitle] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const accumulatedMsRef = useRef(0);
  const runStartedNowRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);
  const initialTitleRef = useRef<string | null>(null);

  const stopLoop = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const syncElapsed = useCallback((): number => {
    const next = computeStopwatchElapsedMs(
      accumulatedMsRef.current,
      runStartedNowRef.current,
      performance.now(),
    );
    setElapsedMs(next);
    return next;
  }, []);

  useEffect(() => {
    if (status !== 'running') {
      stopLoop();
      return;
    }

    intervalRef.current = window.setInterval(syncElapsed, 33);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncElapsed();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [status, stopLoop, syncElapsed]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (initialTitleRef.current === null) {
      initialTitleRef.current = document.title;
    }

    if (showInTitle && (status === 'running' || status === 'paused')) {
      const formatted = formatDurationMs(elapsedMs, 'floor').hhMmSs;
      document.title = `${formatted} — ${t.titleSuffix}`;
    } else if (initialTitleRef.current !== null) {
      document.title = initialTitleRef.current;
    }
  }, [elapsedMs, showInTitle, status, t.titleSuffix]);

  useEffect(() => {
    return () => {
      stopLoop();
      if (typeof document !== 'undefined' && initialTitleRef.current !== null) {
        document.title = initialTitleRef.current;
      }
    };
  }, [stopLoop]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  const handleStartOrResume = useCallback(() => {
    if (status === 'running') return;
    runStartedNowRef.current = performance.now();
    setStatus('running');
  }, [status]);

  const handlePause = useCallback(() => {
    if (status !== 'running') return;
    const current = syncElapsed();
    accumulatedMsRef.current = current;
    runStartedNowRef.current = null;
    stopLoop();
    setStatus('paused');
  }, [status, stopLoop, syncElapsed]);

  const handleLap = useCallback(() => {
    if (status !== 'running') return;
    const current = syncElapsed();
    setLaps((prev) => [...prev, buildNextLapRecord(prev, current)]);
  }, [status, syncElapsed]);

  const handleReset = useCallback(() => {
    stopLoop();
    accumulatedMsRef.current = 0;
    runStartedNowRef.current = null;
    setElapsedMs(0);
    setLaps([]);
    setStatus('idle');
  }, [stopLoop]);

  const handleToggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined' || !containerRef.current) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await containerRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen may be blocked inside embedded frames
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.code === 'Space') {
        event.preventDefault();
        if (status === 'running') {
          handlePause();
        } else {
          handleStartOrResume();
        }
      } else if ((event.key === 'l' || event.key === 'L') && status === 'running') {
        event.preventDefault();
        handleLap();
      } else if (
        (event.key === 'r' || event.key === 'R') &&
        status !== 'running' &&
        (elapsedMs > 0 || laps.length > 0)
      ) {
        event.preventDefault();
        handleReset();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [elapsedMs, handleLap, handlePause, handleReset, handleStartOrResume, laps.length, status]);

  const lastLapTotalMs = laps.length > 0 ? laps[laps.length - 1].totalMs : 0;
  const currentSplitMs = Math.max(0, elapsedMs - lastLapTotalMs);
  const formattedTotal = formatDurationMs(elapsedMs, 'floor');
  const formattedSplit = formatDurationMs(currentSplitMs, 'floor');
  const analytics = useMemo(() => analyzeStopwatchLaps(laps), [laps]);
  const reversedLaps = useMemo(() => [...laps].reverse(), [laps]);

  const buildReportText = useCallback(
    () =>
      buildLapsTextReport(laps, {
        heading: t.lapsHeading,
        averageLabel: t.averageSplitLabel,
        fastestLabel: t.fastestLapLabel,
        slowestLabel: t.slowestLapLabel,
        lapCol: t.lapNumberCol,
        splitCol: t.splitTimeCol,
        totalCol: t.totalTimeCol,
      }),
    [laps, t],
  );

  const handleExportCsv = useCallback(() => {
    if (laps.length === 0) return;
    const csv = buildLapsCsv(laps, {
      lap: t.lapNumberCol,
      split: t.splitTimeCol,
      total: t.totalTimeCol,
    });
    triggerBlobDownload(new Blob([csv], { type: 'text/csv;charset=utf-8' }), 'stopwatch-laps.csv');
  }, [laps, t.lapNumberCol, t.splitTimeCol, t.totalTimeCol]);

  const handleExportTxt = useCallback(() => {
    if (laps.length === 0) return;
    const text = buildReportText();
    triggerBlobDownload(
      new Blob([text], { type: 'text/plain;charset=utf-8' }),
      'stopwatch-laps.txt',
    );
  }, [buildReportText, laps.length]);

  const handleCopyLaps = useCallback(async () => {
    if (laps.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildReportText());
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      // Clipboard blocked in restricted headless runtime
    }
  }, [buildReportText, laps.length]);

  const statusText =
    status === 'running' ? t.statusRunning : status === 'paused' ? t.statusPaused : t.statusIdle;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        ref={containerRef}
        className={`rounded-2xl border border-[#e6e2d8] bg-white p-5 shadow-sm sm:p-8 ${
          isFullscreen ? 'flex min-h-screen flex-col justify-center bg-[#faf8f5]' : ''
        }`}
      >
        {/* Top Status + Display Options */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs font-semibold ${
              status === 'running'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : status === 'paused'
                  ? 'border-amber-200 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-slate-100 text-slate-700'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                status === 'running'
                  ? 'animate-pulse bg-emerald-600'
                  : status === 'paused'
                    ? 'bg-amber-600'
                    : 'bg-slate-400'
              }`}
            />
            {statusText}
          </span>

          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="osw-tab-title-toggle"
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700"
            >
              <input
                id="osw-tab-title-toggle"
                type="checkbox"
                checked={showInTitle}
                onChange={(e) => setShowInTitle(e.target.checked)}
                className="h-4 w-4 accent-brand-600"
              />
              <span>{t.showInTitleLabel}</span>
            </label>

            <Button variant="secondary" size="sm" onClick={handleToggleFullscreen}>
              {isFullscreen ? t.fullscreenExit : t.fullscreenEnter}
            </Button>
          </div>
        </div>

        {/* Monotonic Clock Display */}
        <div className="mt-5 rounded-2xl border border-[#e6e2d8] bg-[#faf8f5] px-4 py-8 text-center sm:py-10">
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            {t.elapsedLabel}
          </p>
          <div
            dir="ltr"
            data-testid="stopwatch-display"
            className="osw-clock mt-2 font-mono text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl"
          >
            {formattedTotal.fullWithCentiseconds}
          </div>
          <p className="mt-3 text-xs font-medium text-slate-600 sm:text-sm">
            {t.currentSplitLabel}:{' '}
            <span dir="ltr" className="osw-clock font-mono font-bold text-brand-700">
              {formattedSplit.fullWithCentiseconds}
            </span>
          </p>
        </div>

        {/* Action Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {status === 'running' ? (
            <Button
              variant="secondary"
              size="lg"
              onClick={handlePause}
              data-testid="stopwatch-pause-btn"
            >
              {t.pauseButton}
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={handleStartOrResume}
              data-testid="stopwatch-start-btn"
            >
              {status === 'paused' ? t.resumeButton : t.startButton}
            </Button>
          )}

          <Button
            variant="secondary"
            size="lg"
            disabled={status !== 'running'}
            onClick={handleLap}
            data-testid="stopwatch-lap-btn"
          >
            {t.lapButton}
          </Button>

          <Button
            variant="secondary"
            size="lg"
            disabled={status === 'idle' && elapsedMs === 0 && laps.length === 0}
            onClick={handleReset}
            data-testid="stopwatch-reset-btn"
          >
            {t.resetButton}
          </Button>
        </div>

        <p className="mt-3 text-center text-xs text-slate-500">{t.shortcutHint}</p>

        {/* Lap Analytics Summary */}
        {laps.length > 0 && (
          <div
            className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-[#e6e2d8] bg-[#faf8f5] p-4 sm:grid-cols-4"
            aria-label={t.analyticsHeading}
          >
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase">
                {t.totalLapsLabel}
              </p>
              <p className="osw-clock mt-1 font-mono text-lg font-bold text-slate-900">
                {laps.length}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase">
                {t.averageSplitLabel}
              </p>
              <p dir="ltr" className="osw-clock mt-1 font-mono text-lg font-bold text-slate-900">
                {formatDurationMs(analytics.averageSplitMs, 'floor').fullWithCentiseconds}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-emerald-700 uppercase">
                {t.fastestLapLabel}
              </p>
              <p dir="ltr" className="osw-clock mt-1 font-mono text-lg font-bold text-emerald-700">
                {analytics.fastestSplitMs !== null
                  ? `#${analytics.fastestLapNumber} · ${formatDurationMs(analytics.fastestSplitMs, 'floor').fullWithCentiseconds}`
                  : '—'}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-amber-800 uppercase">
                {t.slowestLapLabel}
              </p>
              <p dir="ltr" className="osw-clock mt-1 font-mono text-lg font-bold text-amber-800">
                {analytics.slowestSplitMs !== null
                  ? `#${analytics.slowestLapNumber} · ${formatDurationMs(analytics.slowestSplitMs, 'floor').fullWithCentiseconds}`
                  : '—'}
              </p>
            </div>
          </div>
        )}

        {/* Recorded Laps Table & Export Bar */}
        <div className="mt-6 border-t border-[#e6e2d8] pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">{t.lapsHeading}</h2>
            {laps.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="secondary" size="sm" onClick={handleCopyLaps}>
                  {t.copyLapsButton}
                </Button>
                <Button variant="secondary" size="sm" onClick={handleExportTxt}>
                  {t.exportTxtButton}
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleExportCsv}
                  data-testid="stopwatch-export-csv-btn"
                >
                  {t.exportCsvButton}
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setLaps([])}>
                  {t.clearLapsButton}
                </Button>
              </div>
            )}
          </div>

          {copiedNotice && (
            <p className="mt-2 text-xs font-medium text-emerald-700" role="status">
              {t.copiedNotice}
            </p>
          )}

          {laps.length === 0 ? (
            <p className="mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-600">
              {t.lapsEmptyHint}
            </p>
          ) : (
            <div className="mt-3 max-h-80 overflow-x-auto overflow-y-auto rounded-xl border border-[#e6e2d8]">
              <table className="min-w-full divide-y divide-[#e6e2d8] text-sm">
                <thead className="bg-[#faf8f5] text-xs font-semibold text-slate-600 uppercase">
                  <tr>
                    <th className="px-4 py-2.5 text-start">{t.lapNumberCol}</th>
                    <th className="px-4 py-2.5 text-start">{t.splitTimeCol}</th>
                    <th className="px-4 py-2.5 text-start">{t.totalTimeCol}</th>
                  </tr>
                </thead>
                <tbody
                  className="divide-y divide-[#f4f1ea] bg-white"
                  data-testid="stopwatch-laps-body"
                >
                  {reversedLaps.map((lap) => {
                    const isFastest = analytics.fastestLapNumber === lap.lapNumber;
                    const isSlowest = analytics.slowestLapNumber === lap.lapNumber;
                    return (
                      <tr
                        key={lap.lapNumber}
                        className={
                          isFastest ? 'bg-emerald-50/50' : isSlowest ? 'bg-amber-50/50' : ''
                        }
                      >
                        <td className="osw-clock px-4 py-2.5 font-mono font-bold text-slate-900">
                          #{lap.lapNumber}{' '}
                          {isFastest && (
                            <span className="ms-1.5 rounded bg-emerald-100 px-1.5 py-0.5 font-sans text-[10px] font-bold text-emerald-800">
                              {t.fastestBadge}
                            </span>
                          )}
                          {isSlowest && (
                            <span className="ms-1.5 rounded bg-amber-100 px-1.5 py-0.5 font-sans text-[10px] font-bold text-amber-900">
                              {t.slowestBadge}
                            </span>
                          )}
                        </td>
                        <td dir="ltr" className="osw-clock px-4 py-2.5 font-mono text-slate-800">
                          {formatDurationMs(lap.splitMs, 'floor').fullWithCentiseconds}
                        </td>
                        <td
                          dir="ltr"
                          className="osw-clock px-4 py-2.5 font-mono font-semibold text-slate-900"
                        >
                          {formatDurationMs(lap.totalMs, 'floor').fullWithCentiseconds}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <ToolNextWorkflow links={t.nextWorkflowLinks} />
    </div>
  );
}
