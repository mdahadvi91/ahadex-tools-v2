/**
 * Compact, zero-LCP-cost collapsible Visual Guide drawer placed right below
 * the Hero and directly above each tool workspace.
 *
 * - Default closed: keeps the interactive tool immediately visible above the
 *   fold for returning users and downloads zero guide images on initial load.
 * - First open: displays Step 1 (annotated WebP screenshot + callouts + text)
 *   followed immediately by a "Show More" button to reveal remaining steps and
 *   a "Hide Guide" button to return focus to the tool.
 * - Expanded: reveals all steps with a "Show Less" button to collapse back to
 *   Step 1.
 *
 * Full step guides remain 100% rendered in static SSR HTML inside `<article>`
 * below the workspace so search engines, AdSense, and AI crawlers read every
 * step even with JavaScript disabled.
 */

import { useRef, useState } from 'react';
import { useLocale } from '../../i18n/context';
import type { GuideStepAssetSpec, VisualGuideCopy } from './ToolStepGuide';

export interface QuickVisualGuideDrawerProps {
  readonly slug: string;
  readonly assets: readonly GuideStepAssetSpec[];
  readonly guide: VisualGuideCopy;
  readonly maxWidthClass?: string;
}

const DRAWER_COPY = {
  en: {
    barLabel: (count: number) => `Visual Guide: How to use (${count} steps)`,
    showGuide: 'Show Guide',
    hideGuide: 'Hide Guide',
    showMore: (remaining: number) => `Show More (${remaining} more steps)`,
    showLess: 'Show Less',
    regionAria: 'Quick annotated visual guide',
  },
  bn: {
    barLabel: (count: number) => `ছবিসহ গাইড: যেভাবে ব্যবহার করবেন (${count}টি ধাপ)`,
    showGuide: 'গাইড দেখুন',
    hideGuide: 'বন্ধ করুন',
    showMore: (remaining: number) => `আরও দেখুন (বাকি ${remaining}টি ধাপ)`,
    showLess: 'কম দেখুন',
    regionAria: 'ছবিসহ দ্রুত ব্যবহার নির্দেশিকা',
  },
  ar: {
    barLabel: (count: number) => `دليل مصوّر: طريقة الاستخدام (${count} خطوات)`,
    showGuide: 'عرض الدليل',
    hideGuide: 'إخفاء الدليل',
    showMore: (remaining: number) => `عرض المزيد (${remaining} خطوات أخرى)`,
    showLess: 'عرض أقل',
    regionAria: 'دليل مصوّر سريع للاستخدام',
  },
} as const;

export default function QuickVisualGuideDrawer({
  slug,
  assets,
  guide,
  maxWidthClass = 'max-w-4xl',
}: QuickVisualGuideDrawerProps) {
  const { locale, dir } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  const labels = DRAWER_COPY[locale];
  const totalSteps = assets.length;
  const remainingSteps = Math.max(0, totalSteps - 1);
  const visibleAssets = showAll ? assets : assets.slice(0, 1);
  const panelId = `quick-guide-panel-${slug}`;

  const handleToggleOpen = () => {
    setIsOpen((prev) => {
      if (prev) setShowAll(false);
      return !prev;
    });
  };

  const handleShowLess = () => {
    setShowAll(false);
    barRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  if (totalSteps === 0) return null;

  return (
    <div
      ref={barRef}
      data-cv-no-print="true"
      data-testid="quick-guide-drawer"
      className={`mx-auto ${maxWidthClass} px-4 pt-6 sm:px-6`}
    >
      <div className="ahadex-panel-glass overflow-hidden rounded-2xl border transition-colors">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          data-testid="quick-guide-toggle"
          onClick={handleToggleOpen}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-start transition-colors hover:bg-white/60 sm:px-5"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-600/12 text-brand-700"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="8.5" cy="9.5" r="1.5" />
                <path d="M21 15l-5-5L5 20" />
              </svg>
            </span>
            <span className="truncate text-xs font-semibold text-slate-900 sm:text-sm">
              {labels.barLabel(totalSteps)}
            </span>
          </span>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-200/80 bg-white/80 px-3 py-1.5 text-xs font-semibold text-brand-700 shadow-xs">
            <span>{isOpen ? labels.hideGuide : labels.showGuide}</span>
            <svg
              aria-hidden="true"
              className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </button>

        {isOpen && (
          <div
            id={panelId}
            role="region"
            aria-label={labels.regionAria}
            className="border-t border-[#e6e2d8]/80 bg-white/75 p-4 sm:p-6"
          >
            <ol className="space-y-8">
              {visibleAssets.map((asset) => {
                const stepCopy = guide.steps.find((s) => s.stepNumber === asset.stepNumber);
                if (!stepCopy) return null;

                const markerId = `quick-${slug}-guide-arrow-${asset.stepNumber}`;

                return (
                  <li
                    key={asset.anchorId}
                    data-testid="quick-guide-step"
                    className="rounded-xl border border-[#e6e2d8] bg-white/95 p-4 shadow-xs sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-xs font-bold text-white tabular-nums">
                        {String(asset.stepNumber).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg">
                        {stepCopy.title}
                      </h3>
                    </div>

                    <figure className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-[#f8f6f2]">
                      <div dir="ltr" className="relative aspect-[12/7] w-full overflow-hidden">
                        <img
                          src={asset.imagePath}
                          alt={stepCopy.alt}
                          width={asset.width}
                          height={asset.height}
                          loading="lazy"
                          decoding="async"
                          className="block h-full w-full object-cover"
                        />

                        <svg
                          aria-hidden="true"
                          viewBox="0 0 960 560"
                          className="pointer-events-none absolute inset-0 h-full w-full"
                        >
                          <defs>
                            <marker
                              id={markerId}
                              viewBox="0 0 12 12"
                              refX="9"
                              refY="6"
                              markerWidth="8"
                              markerHeight="8"
                              orient="auto-start-reverse"
                            >
                              <path d="M 0 1 L 11 6 L 0 11 z" fill="#e11d48" />
                            </marker>
                          </defs>

                          {asset.callouts.map((c) => {
                            const rx = (c.targetBox.x / 100) * 960;
                            const ry = (c.targetBox.y / 100) * 560;
                            const rw = (c.targetBox.w / 100) * 960;
                            const rh = (c.targetBox.h / 100) * 560;

                            const x1 = (c.arrowFrom.x / 100) * 960;
                            const y1 = (c.arrowFrom.y / 100) * 560;
                            const x2 = (c.arrowTo.x / 100) * 960;
                            const y2 = (c.arrowTo.y / 100) * 560;
                            const cx = (x1 + x2) / 2 + (Math.abs(y2 - y1) > 40 ? 18 : 0);
                            const cy = (y1 + y2) / 2 - (Math.abs(x2 - x1) > 60 ? 22 : 0);

                            return (
                              <g key={c.id}>
                                <rect
                                  x={rx}
                                  y={ry}
                                  width={rw}
                                  height={rh}
                                  rx={8}
                                  fill="rgba(225, 29, 72, 0.08)"
                                  stroke="#ffffff"
                                  strokeWidth={5}
                                />
                                <rect
                                  x={rx}
                                  y={ry}
                                  width={rw}
                                  height={rh}
                                  rx={8}
                                  fill="none"
                                  stroke="#e11d48"
                                  strokeWidth={2.5}
                                />
                                <path
                                  d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                                  fill="none"
                                  stroke="#ffffff"
                                  strokeWidth={5}
                                  strokeLinecap="round"
                                />
                                <path
                                  d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                                  fill="none"
                                  stroke="#e11d48"
                                  strokeWidth={2.5}
                                  strokeLinecap="round"
                                  markerEnd={`url(#${markerId})`}
                                />
                              </g>
                            );
                          })}
                        </svg>

                        {asset.callouts.map((c) => {
                          const calloutCopy = stepCopy.callouts.find((item) => item.id === c.id);
                          if (!calloutCopy) return null;

                          const translateClass =
                            c.labelAnchor === 'end'
                              ? '-translate-x-full -translate-y-1/2'
                              : c.labelAnchor === 'middle'
                                ? '-translate-x-1/2 -translate-y-1/2'
                                : '-translate-y-1/2';

                          return (
                            <span
                              key={c.id}
                              dir={dir}
                              style={{
                                left: `${c.arrowFrom.x}%`,
                                top: `${c.arrowFrom.y}%`,
                              }}
                              className={`pointer-events-none absolute ${translateClass} inline-flex max-w-[44%] items-center gap-1.5 rounded-lg border border-white/80 bg-slate-900/92 px-2 py-1 text-[10px] leading-tight font-bold text-white shadow-md sm:text-xs`}
                            >
                              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-rose-600 text-[10px] font-extrabold text-white tabular-nums">
                                {c.badge}
                              </span>
                              <span className="truncate">{calloutCopy.pointerLabel}</span>
                            </span>
                          );
                        })}
                      </div>

                      <figcaption className="border-t border-slate-200 bg-slate-50/90 px-4 py-2 text-xs font-medium text-slate-700 sm:text-sm">
                        {stepCopy.caption}
                      </figcaption>
                    </figure>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                      {stepCopy.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {stepCopy.callouts.map((item, idx) => {
                        const badgeNum = asset.callouts[idx]?.badge ?? idx + 1;
                        return (
                          <li
                            key={item.id}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-600 text-[11px] font-bold text-white tabular-nums">
                              {badgeNum}
                            </span>
                            <div>
                              <strong className="font-semibold text-slate-900">
                                {item.pointerLabel}:{' '}
                              </strong>
                              <span>{item.explanation}</span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ol>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {remainingSteps > 0 && (
                <button
                  type="button"
                  data-testid="quick-guide-more-toggle"
                  aria-expanded={showAll}
                  onClick={() => (showAll ? handleShowLess() : setShowAll(true))}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
                >
                  {showAll ? labels.showLess : labels.showMore(remainingSteps)}
                </button>
              )}

              <button
                type="button"
                data-testid="quick-guide-close"
                onClick={handleToggleOpen}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                {labels.hideGuide}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
