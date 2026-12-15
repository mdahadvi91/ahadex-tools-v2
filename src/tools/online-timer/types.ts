/**
 * Type contracts for AHADEX Online Timer.
 */

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished';

export type AlarmTone = 'chime' | 'beep' | 'bell';

export interface TimerPreset {
  readonly id: string;
  readonly seconds: number;
}

export interface TimerSettings {
  readonly alarmTone: AlarmTone;
  readonly volume: number;
  readonly muted: boolean;
  readonly showInTitle: boolean;
}
