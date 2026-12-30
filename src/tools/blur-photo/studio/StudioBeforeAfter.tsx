/**
 * Interactive pixel-aligned Before / After comparison slider for Blur Photo Pro Studio.
 * Uses a single inline-block wrapper around the redacted canvas so the clipped original
 * image aligns identically at every desktop and mobile viewport width.
 */

import { useCallback, useEffect, useRef } from 'react';
import { drawRedactedImageToCanvas } from '../engine';
import type { RedactionRegion } from '../types';
import type { BlurStudioCopy } from './copy';
import { clampSplitPercent } from './history';

interface StudioBeforeAfterProps {
  readonly sourceImage: HTMLImageElement;
  readonly originalUrl: string;
  readonly regions: readonly RedactionRegion[];
  readonly splitPercent: number;
  readonly onSplitChange: (nextPercent: number) => void;
  readonly copy: BlurStudioCopy['compare'];
  readonly maxHeightClass?: string;
}

export default function StudioBeforeAfter({
  sourceImage,
  originalUrl,
  regions,
  splitPercent,
  onSplitChange,
  copy,
  maxHeightClass = 'max-h-[500px]',
}: StudioBeforeAfterProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawRedactedImageToCanvas(canvas, sourceImage, [...regions], null, false, [], '');
  }, [regions, sourceImage]);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      onSplitChange(clampSplitPercent(pct));
    },
    [onSplitChange],
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const safeSplit = clampSplitPercent(splitPercent);

  return (
    <div className="flex w-full flex-col items-center gap-2.5" dir="ltr">
      <div
        ref={stageRef}
        data-testid="blur-compare-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative inline-block max-w-full cursor-ew-resize select-none overflow-hidden rounded-md border border-[var(--studio-border)] bg-black/20 shadow-lg touch-none"
      >
        {/* Base Layer: Redacted (After) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`block h-auto w-auto max-w-full ${maxHeightClass}`}
        />

        {/* Top Clipped Layer: Original (Before) */}
        <img
          src={originalUrl}
          alt={copy.beforeLabel}
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - safeSplit}% 0 0)` }}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill"
        />

        {/* Corner Labels */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded bg-slate-950/80 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          {copy.beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-2.5 top-2.5 rounded bg-sky-600/90 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          {copy.afterLabel}
        </span>

        {/* Split Line & Handle */}
        <div
          aria-hidden="true"
          style={{ left: `${safeSplit}%` }}
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.65)]"
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-slate-950/90 text-white shadow-lg">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 7l-5 5 5 5M15 7l5 5-5 5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Accessible Keyboard Slider */}
      <div className="flex w-full max-w-xs items-center gap-2.5 px-1">
        <span className="studio-text-subtle text-[11px] font-medium">{copy.beforeLabel}</span>
        <input
          type="range"
          min={5}
          max={95}
          step={1}
          value={Math.round(safeSplit)}
          aria-label={copy.sliderAria}
          onChange={(e) => onSplitChange(clampSplitPercent(Number(e.target.value)))}
          className="blur-studio-range h-1.5 flex-1 cursor-pointer"
        />
        <span className="studio-text-subtle text-[11px] font-medium">{copy.afterLabel}</span>
      </div>
    </div>
  );
}
