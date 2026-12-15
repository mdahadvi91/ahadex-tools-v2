/**
 * Interactive Online Timer workspace.
 * Uses high-resolution monotonic timestamps (performance.now()) paired with
 * visibilitychange resyncing for drift-free countdowns, plus synthesized Web Audio
 * chimes, presets, custom HMS input, live tab title updates, and fullscreen mode.
 */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import ToolNextWorkflow from '../../components/tools/ToolNextWorkflow';
import Button from '../../components/ui/Button';
import ErrorMessage from '../../components/ui/ErrorMessage';
import { useLocale } from '../../i18n/context';
import { interpolateTemplate } from '../../i18n/translations/common';
import {
  computeCountdownRemainingMs,
  formatDurationMs,
  parseHmsToMs,
  splitMsToHms,
} from '../../lib/timing';
import {
  addSecondsToRemainingMs,
  computeCompletionPercent,
  playTimerAlarmTone,
  TIMER_PRESETS,
} from './engine';
import './styles.css';
import { ONLINE_TIMER_TRANSLATIONS } from './translations';
import type { AlarmTone, TimerStatus } from './types';

const DEFAULT_DURATION_MS = 5 * 60 * 1000;

type NotifyPermissionState = 'unsupported' | 'default' | 'granted' | 'denied';

const emptySubscribe = () => () => {};

function getNotificationSnapshot(): NotifyPermissionState {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return window.Notification.permission;
}

function getNotificationServerSnapshot(): NotifyPermissionState {
  return 'unsupported';
}

export default function Tool() {
  const { locale } = useLocale();
  const t = ONLINE_TIMER_TRANSLATIONS[locale].tool;

  const [timerLabel, setTimerLabel] = useState('');
  const [totalDurationMs, setTotalDurationMs] = useState(DEFAULT_DURATION_MS);
  const [remainingMs, setRemainingMs] = useState(DEFAULT_DURATION_MS);
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [hoursInput, setHoursInput] = useState(0);
  const [minutesInput, setMinutesInput] = useState(5);
  const [secondsInput, setSecondsInput] = useState(0);

  const [alarmTone, setAlarmTone] = useState<AlarmTone>('chime');
  const [volume, setVolume] = useState(0.75);
  const [muted, setMuted] = useState(false);
  const [showInTitle, setShowInTitle] = useState(true);
  const syncedNotifyStatus = useSyncExternalStore(
    emptySubscribe,
    getNotificationSnapshot,
    getNotificationServerSnapshot,
  );
  const [notifyOverride, setNotifyOverride] = useState<'granted' | 'denied' | null>(null);
  const notifyStatus = notifyOverride ?? syncedNotifyStatus;
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const targetEndNowRef = useRef<number | null>(null);
  const initialTitleRef = useRef<string | null>(null);
  const intervalRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const syncInputsFromMs = useCallback((ms: number) => {
    const { hours, minutes, seconds } = splitMsToHms(ms);
    setHoursInput(hours);
    setMinutesInput(minutes);
    setSecondsInput(seconds);
  }, []);

  const clearTimerInterval = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const handleTimerFinish = useCallback(() => {
    clearTimerInterval();
    targetEndNowRef.current = null;
    if (completedRef.current) return;
    completedRef.current = true;
    setRemainingMs(0);
    setStatus('finished');

    if (!muted) {
      void playTimerAlarmTone(alarmTone, volume);
    }

    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      window.Notification.permission === 'granted'
    ) {
      const displayLabel = timerLabel.trim() || t.defaultTimerName;
      try {
        new window.Notification(t.finishedBannerTitle, {
          body: interpolateTemplate(t.finishedBannerBodyTemplate, { label: displayLabel }),
        });
      } catch {
        // Notification construction may throw on restricted environments.
      }
    }
  }, [
    alarmTone,
    clearTimerInterval,
    muted,
    t.defaultTimerName,
    t.finishedBannerBodyTemplate,
    t.finishedBannerTitle,
    timerLabel,
    volume,
  ]);

  const tickCountdown = useCallback(() => {
    if (targetEndNowRef.current === null) return;
    const nextRemaining = computeCountdownRemainingMs(targetEndNowRef.current, performance.now());
    if (nextRemaining <= 0) {
      handleTimerFinish();
    } else {
      setRemainingMs(nextRemaining);
    }
  }, [handleTimerFinish]);

  useEffect(() => {
    if (status !== 'running') {
      clearTimerInterval();
      return;
    }
    intervalRef.current = window.setInterval(tickCountdown, 100);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        tickCountdown();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearTimerInterval();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [status, clearTimerInterval, tickCountdown]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (initialTitleRef.current === null) {
      initialTitleRef.current = document.title;
    }

    if (showInTitle && (status === 'running' || status === 'paused' || status === 'finished')) {
      const formatted = formatDurationMs(remainingMs, 'ceil').hhMmSs;
      const prefix = timerLabel.trim() ? `${formatted} (${timerLabel.trim()})` : formatted;
      document.title = `${prefix} — ${t.titleSuffix}`;
    } else if (initialTitleRef.current !== null) {
      document.title = initialTitleRef.current;
    }
  }, [remainingMs, showInTitle, status, t.titleSuffix, timerLabel]);

  useEffect(() => {
    return () => {
      clearTimerInterval();
      if (typeof document !== 'undefined' && initialTitleRef.current !== null) {
        document.title = initialTitleRef.current;
      }
    };
  }, [clearTimerInterval]);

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

  const applyCustomDuration = useCallback(
    (h: number, m: number, s: number) => {
      const nextMs = parseHmsToMs(h, m, s);
      clearTimerInterval();
      targetEndNowRef.current = null;
      completedRef.current = false;
      setStatus('idle');
      setTotalDurationMs(nextMs);
      setRemainingMs(nextMs);
      setError(null);
    },
    [clearTimerInterval],
  );

  const handlePresetClick = useCallback(
    (seconds: number) => {
      const nextMs = seconds * 1000;
      clearTimerInterval();
      targetEndNowRef.current = null;
      completedRef.current = false;
      setStatus('idle');
      setTotalDurationMs(nextMs);
      setRemainingMs(nextMs);
      syncInputsFromMs(nextMs);
      setError(null);
    },
    [clearTimerInterval, syncInputsFromMs],
  );

  const handleStartOrResume = useCallback(() => {
    const startFromMs =
      status === 'idle' || status === 'finished'
        ? parseHmsToMs(hoursInput, minutesInput, secondsInput)
        : remainingMs;

    if (startFromMs <= 0) {
      setError(t.zeroDurationError);
      return;
    }

    setError(null);
    completedRef.current = false;
    if (status === 'idle' || status === 'finished') {
      setTotalDurationMs(startFromMs);
      setRemainingMs(startFromMs);
    }
    targetEndNowRef.current = performance.now() + startFromMs;
    setStatus('running');
  }, [hoursInput, minutesInput, remainingMs, secondsInput, status, t.zeroDurationError]);

  const handlePause = useCallback(() => {
    if (status !== 'running' || targetEndNowRef.current === null) return;
    const snapRemaining = computeCountdownRemainingMs(targetEndNowRef.current, performance.now());
    clearTimerInterval();
    targetEndNowRef.current = null;
    setRemainingMs(snapRemaining);
    setStatus('paused');
  }, [clearTimerInterval, status]);

  const handleReset = useCallback(() => {
    clearTimerInterval();
    targetEndNowRef.current = null;
    completedRef.current = false;
    const baseMs =
      totalDurationMs > 0 ? totalDurationMs : parseHmsToMs(hoursInput, minutesInput, secondsInput);
    setRemainingMs(baseMs);
    setStatus('idle');
    setError(null);
  }, [clearTimerInterval, hoursInput, minutesInput, secondsInput, totalDurationMs]);

  const handleAddDelta = useCallback(
    (deltaSeconds: number) => {
      setError(null);
      if (status === 'running' && targetEndNowRef.current !== null) {
        const current = computeCountdownRemainingMs(targetEndNowRef.current, performance.now());
        const nextRemaining = addSecondsToRemainingMs(current, deltaSeconds);
        targetEndNowRef.current = performance.now() + nextRemaining;
        setRemainingMs(nextRemaining);
        setTotalDurationMs((prev) => Math.max(prev, nextRemaining));
      } else {
        const base = status === 'finished' ? 0 : remainingMs;
        const nextRemaining = addSecondsToRemainingMs(base, deltaSeconds);
        completedRef.current = false;
        setRemainingMs(nextRemaining);
        setTotalDurationMs((prev) =>
          status === 'idle' || status === 'finished'
            ? nextRemaining
            : Math.max(prev, nextRemaining),
        );
        if (status === 'idle' || status === 'finished') {
          setStatus('idle');
          syncInputsFromMs(nextRemaining);
        }
      }
    },
    [remainingMs, status, syncInputsFromMs],
  );

  const handleToggleFullscreen = useCallback(async () => {
    if (typeof document === 'undefined' || !containerRef.current) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (containerRef.current.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen may be declined by restricted embedded contexts.
    }
  }, []);

  const handleEnableNotifications = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    try {
      const result = await window.Notification.requestPermission();
      if (result === 'granted' || result === 'denied') {
        setNotifyOverride(result);
      }
    } catch {
      // Ignore permission rejection.
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (event.code === 'Space') {
        event.preventDefault();
        if (status === 'running') {
          handlePause();
        } else {
          handleStartOrResume();
        }
      } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        handleReset();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePause, handleReset, handleStartOrResume, status]);

  const formattedClock = formatDurationMs(remainingMs, 'ceil');
  const displayClockText =
    Number(formattedClock.hours) > 0
      ? `${formattedClock.hours}:${formattedClock.minutes}:${formattedClock.seconds}`
      : `${formattedClock.minutes}:${formattedClock.seconds}`;
  const completionPct =
    status === 'finished' ? 100 : computeCompletionPercent(remainingMs, totalDurationMs);

  const statusTone =
    status === 'running'
      ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
      : status === 'finished'
        ? 'bg-rose-100 text-rose-800 border-rose-200'
        : status === 'paused'
          ? 'bg-amber-100 text-amber-800 border-amber-200'
          : 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        ref={containerRef}
        className={`rounded-2xl border border-[#e6e2d8] bg-white p-5 shadow-xs sm:p-7 ${
          isFullscreen ? 'flex min-h-screen flex-col justify-center bg-[#faf8f5]' : ''
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-lg font-bold text-slate-900">{t.displayHeading}</h2>
            <span
              data-testid="timer-status-badge"
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusTone}`}
            >
              {t.statusLabels[status]}
            </span>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? t.fullscreenExit : t.fullscreenEnter}
          >
            {isFullscreen ? t.fullscreenExit : t.fullscreenEnter}
          </Button>
        </div>

        <div className="mt-5">
          <label htmlFor="ot-timer-label" className="block text-xs font-semibold text-slate-700">
            {t.labelField}
          </label>
          <input
            id="ot-timer-label"
            type="text"
            maxLength={60}
            value={timerLabel}
            onChange={(e) => setTimerLabel(e.target.value)}
            placeholder={t.labelPlaceholder}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-2xs focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        <div className="mt-6 rounded-2xl border border-[#e6e2d8] bg-gradient-to-b from-[#faf8f5] to-white px-4 py-7 text-center sm:px-8 sm:py-9">
          <div
            data-testid="timer-display"
            role="timer"
            aria-live="off"
            dir="ltr"
            className={`ot-timer-digits font-display text-5xl font-extrabold tracking-tight sm:text-7xl ${
              status === 'finished' ? 'text-rose-600' : 'text-slate-900'
            }`}
          >
            {displayClockText}
          </div>

          <div
            role="progressbar"
            aria-label={t.progressAria}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(completionPct)}
            className="mx-auto mt-5 h-2.5 max-w-md overflow-hidden rounded-full bg-slate-200"
          >
            <div
              className={`h-full rounded-full transition-all duration-150 ${
                status === 'finished' ? 'bg-rose-600' : 'bg-brand-600'
              }`}
              style={{ width: `${completionPct}%` }}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {status === 'running' ? (
              <Button type="button" variant="primary" size="lg" onClick={handlePause}>
                {t.pauseButton}
              </Button>
            ) : (
              <Button type="button" variant="primary" size="lg" onClick={handleStartOrResume}>
                {status === 'paused' ? t.resumeButton : t.startButton}
              </Button>
            )}

            <Button type="button" variant="secondary" size="lg" onClick={handleReset}>
              {t.resetButton}
            </Button>

            <Button type="button" variant="ghost" size="md" onClick={() => handleAddDelta(60)}>
              {t.addOneMinute}
            </Button>
            <Button type="button" variant="ghost" size="md" onClick={() => handleAddDelta(300)}>
              {t.addFiveMinutes}
            </Button>
          </div>
        </div>

        {status === 'finished' && (
          <div
            role="status"
            data-testid="timer-finished-banner"
            className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900"
          >
            <p className="font-semibold">{t.finishedBannerTitle}</p>
            <p className="mt-0.5 text-xs text-rose-800">
              {interpolateTemplate(t.finishedBannerBodyTemplate, {
                label: timerLabel.trim() || t.defaultTimerName,
              })}
            </p>
          </div>
        )}

        {error && (
          <div className="mt-4">
            <ErrorMessage title={t.errorTitle} message={error} />
          </div>
        )}

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
              {t.presetsHeading}
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TIMER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset.seconds)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700"
                >
                  {t.presetLabels[preset.id as keyof typeof t.presetLabels]}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div>
                <label htmlFor="ot-hours" className="block text-xs font-medium text-slate-700">
                  {t.hoursLabel}
                </label>
                <input
                  id="ot-hours"
                  type="number"
                  min={0}
                  max={99}
                  disabled={status === 'running'}
                  value={hoursInput}
                  onChange={(e) => {
                    const nextH = Math.max(0, Math.min(99, Number(e.target.value) || 0));
                    setHoursInput(nextH);
                    applyCustomDuration(nextH, minutesInput, secondsInput);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold tabular-nums text-slate-900 disabled:bg-slate-100"
                />
              </div>
              <div>
                <label htmlFor="ot-minutes" className="block text-xs font-medium text-slate-700">
                  {t.minutesLabel}
                </label>
                <input
                  id="ot-minutes"
                  type="number"
                  min={0}
                  max={59}
                  disabled={status === 'running'}
                  value={minutesInput}
                  onChange={(e) => {
                    const nextM = Math.max(0, Math.min(59, Number(e.target.value) || 0));
                    setMinutesInput(nextM);
                    applyCustomDuration(hoursInput, nextM, secondsInput);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold tabular-nums text-slate-900 disabled:bg-slate-100"
                />
              </div>
              <div>
                <label htmlFor="ot-seconds" className="block text-xs font-medium text-slate-700">
                  {t.secondsLabel}
                </label>
                <input
                  id="ot-seconds"
                  type="number"
                  min={0}
                  max={59}
                  disabled={status === 'running'}
                  value={secondsInput}
                  onChange={(e) => {
                    const nextS = Math.max(0, Math.min(59, Number(e.target.value) || 0));
                    setSecondsInput(nextS);
                    applyCustomDuration(hoursInput, minutesInput, nextS);
                  }}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold tabular-nums text-slate-900 disabled:bg-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
              {t.alarmSettingsHeading}
            </h3>

            <div className="mt-3 space-y-3">
              <div>
                <label
                  htmlFor="ot-tone-select"
                  className="block text-xs font-medium text-slate-700"
                >
                  {t.toneLabel}
                </label>
                <div className="mt-1 flex gap-2">
                  <select
                    id="ot-tone-select"
                    value={alarmTone}
                    onChange={(e) => setAlarmTone(e.target.value as AlarmTone)}
                    className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900"
                  >
                    <option value="chime">{t.tones.chime}</option>
                    <option value="beep">{t.tones.beep}</option>
                    <option value="bell">{t.tones.bell}</option>
                  </select>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => void playTimerAlarmTone(alarmTone, volume)}
                  >
                    {t.testSoundButton}
                  </Button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="ot-volume" className="font-medium text-slate-700">
                    {t.volumeLabel} ({Math.round(volume * 100)}%)
                  </label>
                  <button
                    type="button"
                    onClick={() => setMuted((prev) => !prev)}
                    className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${
                      muted
                        ? 'border-rose-300 bg-rose-50 text-rose-700'
                        : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {muted ? t.muteLabel : t.unmuteLabel}
                  </button>
                </div>
                <input
                  id="ot-volume"
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  disabled={muted}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="mt-1.5 w-full accent-brand-600"
                />
              </div>

              <label
                htmlFor="ot-show-title"
                className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-700"
              >
                <input
                  id="ot-show-title"
                  type="checkbox"
                  checked={showInTitle}
                  onChange={(e) => setShowInTitle(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600"
                />
                <span>{t.showInTitleLabel}</span>
              </label>

              {notifyStatus !== 'unsupported' && (
                <div className="pt-1">
                  {notifyStatus === 'granted' ? (
                    <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                      {t.notifyEnabledBadge}
                    </span>
                  ) : notifyStatus === 'denied' ? (
                    <p className="text-xs text-slate-500">{t.notifyDeniedHint}</p>
                  ) : (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => void handleEnableNotifications()}
                    >
                      {t.enableNotifyButton}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">{t.shortcutHint}</p>

        <ToolNextWorkflow links={t.nextWorkflowLinks} />
      </div>
    </div>
  );
}
