/**
 * Shared accessible annotated Visual Step-by-Step Guide renderer.
 * Pure presentation component (zero tool-specific content): each tool supplies
 * its own lazy-loaded 960x560 WebP screenshots, measured bounding-box geometry,
 * and localized EN/BN/AR explanatory copy from inside its own tool directory.
 */

import { Link } from 'react-router-dom';
import { FOUNDER_PROFILE } from '../../config/author';
import { useLocale } from '../../i18n/context';
import {
  countGuideWords,
  estimateGuideReadingMinutes,
  formatGuideReadMeta,
  formatStepIndex,
  jumpToGuideAnchor,
  jumpToToolWorkspace,
  shouldShowBridgeAfterStep,
} from '../../lib/tool-guide';
import AuthorCard from '../sections/AuthorCard';
import GuideToolBridge from './GuideToolBridge';
import ToolGuideDock from './ToolGuideDock';

export interface GuideBox {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

export interface GuidePoint {
  readonly x: number;
  readonly y: number;
}

export interface GuideCalloutSpec {
  readonly id: string;
  readonly badge: number;
  readonly targetBox: GuideBox;
  readonly arrowFrom: GuidePoint;
  readonly arrowTo: GuidePoint;
  readonly labelAnchor: 'start' | 'middle' | 'end';
}

export interface GuideStepAssetSpec {
  readonly stepNumber: number;
  readonly anchorId: string;
  readonly imagePath: string;
  readonly width: 960;
  readonly height: 560;
  readonly callouts: readonly GuideCalloutSpec[];
}

export interface GuideCalloutCopy {
  readonly id: string;
  readonly pointerLabel: string;
  readonly explanation: string;
}

export interface GuideStepCopy {
  readonly stepNumber: number;
  readonly title: string;
  readonly caption: string;
  readonly alt: string;
  readonly summary: string;
  readonly proTipLabel: string;
  readonly proTip: string;
  readonly callouts: readonly GuideCalloutCopy[];
}

export interface VisualGuideCopy {
  readonly heading: string;
  readonly intro: string;
  readonly steps: readonly GuideStepCopy[];
}

export interface ToolStepGuideProps {
  readonly slug: string;
  readonly assets: readonly GuideStepAssetSpec[];
  readonly guide: VisualGuideCopy;
}

const GUIDE_UI_COPY = {
  en: {
    eyebrow: 'Interactive walkthrough',
    browserPrivate: 'Runs locally in browser',
    reviewedBy: 'Reviewed by',
    jumpToTool: 'Use Tool',
    jumpToStep: (n: string) => `Step ${n}`,
    tryStep: (n: string) => `Try Step ${n} in Tool`,
    trustNote: 'All steps verified directly inside the browser tool with no file uploads.',
    privacyLink: 'Privacy Policy',
    methodologyLink: 'About & Author',
    stepNavAria: 'Jump to guide step',
  },
  bn: {
    eyebrow: 'ধাপে ধাপে সম্পূর্ণ গাইড',
    browserPrivate: 'সরাসরি ব্রাউজারে চলে',
    reviewedBy: 'সম্পাদনা',
    jumpToTool: 'টুল চালু করুন',
    jumpToStep: (n: string) => `ধাপ ${n}`,
    tryStep: (n: string) => `ধাপ ${n} টুলে চেষ্টা করুন`,
    trustNote: 'কোনো ফাইল আপলোড ছাড়াই প্রতিটি ধাপ সরাসরি ব্রাউজারে পরীক্ষা করে লেখা হয়েছে।',
    privacyLink: 'প্রাইভেসি পলিসি',
    methodologyLink: 'আমাদের ও লেখক সম্পর্কে',
    stepNavAria: 'গাইডের ধাপে সরাসরি যান',
  },
  ar: {
    eyebrow: 'دليل تفاعلي خطوة بخطوة',
    browserPrivate: 'يعمل محلياً في المتصفح',
    reviewedBy: 'مراجعة',
    jumpToTool: 'استخدم الأداة',
    jumpToStep: (n: string) => `خطوة ${n}`,
    tryStep: (n: string) => `جرّب الخطوة ${n} في الأداة`,
    trustNote: 'تم اختبار جميع الخطوات عملياً داخل المتصفح دون رفع أي ملفات إلى الخادم.',
    privacyLink: 'سياسة الخصوصية',
    methodologyLink: 'عن الموقع والكاتب',
    stepNavAria: 'الانتقال السريع إلى خطوة الدليل',
  },
} as const;

export default function ToolStepGuide({ slug, assets, guide }: ToolStepGuideProps) {
  const { locale, dir, localizePath, localizeHref } = useLocale();
  const ui = GUIDE_UI_COPY[locale];
  const headingId = `${slug}-visual-guide-heading`;

  const totalWords = countGuideWords(guide);
  const readMinutes = estimateGuideReadingMinutes(totalWords);
  const { readLabel, stepsLabel } = formatGuideReadMeta(locale, readMinutes, assets.length);

  return (
    <section
      id="how-to-use-visual-guide"
      aria-labelledby={headingId}
      className="scroll-mt-24 space-y-6 border-t border-[#e6e2d8]/90 pt-10"
    >
      {/* Editorial Header & Quiet Trust Metadata (Zero-Pill Discipline) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600">
          <span className="font-semibold text-brand-700">{ui.eyebrow}</span>
          <span aria-hidden="true">·</span>
          <span>
            {ui.reviewedBy}{' '}
            <Link
              to={localizeHref('/about/#founder')}
              className="font-semibold text-slate-800 hover:text-brand-700 hover:underline"
            >
              {FOUNDER_PROFILE.name}
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{readLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{stepsLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{ui.browserPrivate}</span>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 max-w-2xl">
            <h2
              id={headingId}
              className="font-display text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              {guide.heading}
            </h2>
            <p className="mt-2.5 leading-relaxed text-slate-700">{guide.intro}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              jumpToToolWorkspace(slug, {
                anchorId: 'how-to-use-visual-guide',
                label: guide.heading,
              })
            }
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shadow-xs transition-colors hover:bg-brand-700"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
            <span>{ui.jumpToTool}</span>
          </button>
        </div>

        {/* Interactive Step Quick-Jump Navigation */}
        {assets.length > 1 && (
          <nav
            aria-label={ui.stepNavAria}
            className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1"
          >
            {assets.map((asset) => {
              const copy = guide.steps.find((s) => s.stepNumber === asset.stepNumber);
              if (!copy) return null;
              const numLabel = formatStepIndex(asset.stepNumber);
              return (
                <button
                  key={asset.anchorId}
                  type="button"
                  onClick={() => jumpToGuideAnchor(asset.anchorId)}
                  className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#e6e2d8] bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                >
                  <span className="font-mono text-[11px] font-bold text-brand-600 tabular-nums">
                    {numLabel}
                  </span>
                  <span className="max-w-[140px] truncate font-medium sm:max-w-[180px]">
                    {copy.title}
                  </span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      <ol className="mt-6 space-y-8">
        {assets.map((asset, index) => {
          const stepCopy = guide.steps.find((s) => s.stepNumber === asset.stepNumber);
          if (!stepCopy) return null;

          const markerId = `${slug}-guide-arrow-${asset.stepNumber}`;
          const numLabel = formatStepIndex(asset.stepNumber);
          const showBridge = shouldShowBridgeAfterStep(index, assets.length);

          return (
            <li
              key={asset.anchorId}
              id={asset.anchorId}
              data-testid="tool-guide-step"
              className="scroll-mt-24 space-y-6"
            >
              <div className="rounded-2xl border border-[#e6e2d8] bg-white/90 p-4 shadow-xs transition-colors hover:border-slate-300/90 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white tabular-nums">
                      {numLabel}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-500 tabular-nums">
                        {ui.jumpToStep(numLabel)} / {formatStepIndex(assets.length)}
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                        {stepCopy.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <figure className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-[#f8f6f2]">
                  <div dir="ltr" className="relative aspect-[12/7] w-full overflow-hidden">
                    <img
                      src={asset.imagePath}
                      alt={stepCopy.alt}
                      width={asset.width}
                      height={asset.height}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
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

                  <figcaption className="border-t border-slate-200 bg-slate-50/90 px-4 py-2.5 text-xs font-medium text-slate-700 sm:text-sm">
                    {stepCopy.caption}
                  </figcaption>
                </figure>

                <p className="mt-4 leading-relaxed text-slate-700">{stepCopy.summary}</p>

                <ul className="mt-4 space-y-2.5">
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

                <div className="mt-4 rounded-xl border border-[#e6e2d8] bg-[#faf8f5] px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <strong className="font-semibold text-slate-900">{stepCopy.proTipLabel}: </strong>
                  <span>{stepCopy.proTip}</span>
                </div>

                {/* Per-step quick jump into the live tool */}
                <div className="mt-4 flex items-center justify-end gap-3 border-t border-[#f0ece3] pt-3.5 sm:justify-between">
                  <span className="hidden text-xs text-slate-500 sm:inline">
                    {ui.browserPrivate}
                  </span>
                  <button
                    type="button"
                    data-testid="step-try-tool-btn"
                    onClick={() =>
                      jumpToToolWorkspace(slug, {
                        anchorId: asset.anchorId,
                        stepNumber: asset.stepNumber,
                        label: stepCopy.title,
                      })
                    }
                    className="inline-flex min-h-10 w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50/75 px-4 py-2 text-xs font-semibold text-brand-700 whitespace-nowrap transition-colors hover:border-brand-400 hover:bg-brand-100/85 sm:min-h-9 sm:w-auto sm:px-3.5 sm:py-1.5"
                  >
                    <svg
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 19V5" />
                      <path d="m5 12 7-7 7 7" />
                    </svg>
                    <span>{ui.tryStep(numLabel)}</span>
                  </button>
                </div>
              </div>

              {showBridge && (
                <GuideToolBridge
                  slug={slug}
                  variant="inline"
                  anchorId={asset.anchorId}
                  stepNumber={asset.stepNumber}
                  stepLabel={stepCopy.title}
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Final Guide -> Tool Endcap CTA */}
      <GuideToolBridge
        slug={slug}
        variant="endcap"
        anchorId="how-to-use-visual-guide"
        stepLabel={guide.heading}
      />

      {/* Editorial Transparency Note (E-E-A-T & AdSense trust) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e6e2d8]/80 pt-4 text-xs text-slate-600">
        <p>{ui.trustNote}</p>
        <div className="flex items-center gap-3 font-medium">
          <Link to={localizePath('/privacy-policy/')} className="text-brand-700 hover:underline">
            {ui.privacyLink}
          </Link>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <Link to={localizeHref('/about/#founder')} className="text-brand-700 hover:underline">
            {ui.methodologyLink}
          </Link>
        </div>
      </div>

      <AuthorCard variant="compact" />
      <ToolGuideDock slug={slug} guideHeading={guide.heading} />
    </section>
  );
}
