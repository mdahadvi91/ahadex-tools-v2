/**
 * Type contracts for AHADEX Online Stopwatch.
 */

export type StopwatchStatus = 'idle' | 'running' | 'paused';

export interface LapTextLabels {
  readonly heading: string;
  readonly averageLabel: string;
  readonly fastestLabel: string;
  readonly slowestLabel: string;
  readonly lapCol: string;
  readonly splitCol: string;
  readonly totalCol: string;
}
