/**
 * Lightweight Web Audio synthesizer for Online Timer alarm alerts.
 * Generates clean tones locally with zero external audio downloads.
 */

import type { AlarmTone } from '../types';

interface ToneStep {
  readonly freq: number;
  readonly delaySec: number;
  readonly durationSec: number;
  readonly type: OscillatorType;
}

const TONE_PATTERNS: Record<AlarmTone, readonly ToneStep[]> = {
  chime: [
    { freq: 523.25, delaySec: 0, durationSec: 0.24, type: 'sine' },
    { freq: 659.25, delaySec: 0.16, durationSec: 0.26, type: 'sine' },
    { freq: 783.99, delaySec: 0.32, durationSec: 0.42, type: 'sine' },
  ],
  beep: [
    { freq: 880, delaySec: 0, durationSec: 0.14, type: 'triangle' },
    { freq: 880, delaySec: 0.22, durationSec: 0.14, type: 'triangle' },
    { freq: 880, delaySec: 0.44, durationSec: 0.18, type: 'triangle' },
  ],
  bell: [
    { freq: 587.33, delaySec: 0, durationSec: 0.55, type: 'sine' },
    { freq: 1174.66, delaySec: 0, durationSec: 0.35, type: 'sine' },
    { freq: 587.33, delaySec: 0.48, durationSec: 0.55, type: 'sine' },
  ],
};

function resolveAudioContextConstructor(): (new () => AudioContext) | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    AudioContext?: new () => AudioContext;
    webkitAudioContext?: new () => AudioContext;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

export async function playTimerAlarmTone(tone: AlarmTone, volume: number): Promise<boolean> {
  const Ctor = resolveAudioContextConstructor();
  if (!Ctor) return false;

  const clampedVol = Math.max(0.05, Math.min(1, Number.isFinite(volume) ? volume : 0.7));
  let ctx: AudioContext | null = null;
  try {
    ctx = new Ctor();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    const baseTime = ctx.currentTime + 0.02;
    const steps = TONE_PATTERNS[tone];
    let maxEnd = 0.6;

    for (const step of steps) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = step.type;
      osc.frequency.setValueAtTime(step.freq, baseTime + step.delaySec);

      const startAt = baseTime + step.delaySec;
      const stopAt = startAt + step.durationSec;
      maxEnd = Math.max(maxEnd, step.delaySec + step.durationSec);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(clampedVol * 0.35, startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, stopAt);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(stopAt + 0.02);
    }

    const activeCtx = ctx;
    window.setTimeout(
      () => {
        void activeCtx.close().catch(() => undefined);
      },
      Math.ceil((maxEnd + 0.25) * 1000),
    );
    return true;
  } catch {
    if (ctx) {
      void ctx.close().catch(() => undefined);
    }
    return false;
  }
}
