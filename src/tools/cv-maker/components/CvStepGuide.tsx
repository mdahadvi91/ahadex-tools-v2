/**
 * Annotated Visual Step-by-Step Guide for CV Maker.
 * Renders real 960x560 lazy-loaded WebP UI screenshots with precision SVG
 * target highlights + curved arrows and natively shaped EN/BN/AR pointer badges
 * plus rich explanatory guidance and schema-synced HowTo anchors.
 */

import AuthorCard from '../../../components/sections/AuthorCard';
import { useLocale } from '../../../i18n/context';
import { CV_GUIDE_STEP_ASSETS } from '../data/guide-steps';
import { CV_MAKER_TRANSLATIONS } from '../translations';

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

export default function CvStepGuide() {
  const { locale, dir } = useLocale();
  const guide = CV_MAKER_TRANSLATIONS[locale].visualGuide;

  return (
    <section
      id="how-to-use-visual-guide"
      aria-labelledby="cv-visual-guide-heading"
      className="space-y-6"
    >
      <div>
        <h2 id="cv-visual-guide-heading" className="font-display text-2xl font-bold text-slate-900">
          {guide.heading}
        </h2>
        <p className="mt-2 leading-relaxed text-slate-700">{guide.intro}</p>
      </div>

      <ol className="mt-6 space-y-10">
        {CV_GUIDE_STEP_ASSETS.map((asset) => {
          const stepCopy = guide.steps.find((s) => s.stepNumber === asset.stepNumber);
          if (!stepCopy) return null;

          const markerId = `cv-guide-arrow-${asset.stepNumber}`;

          return (
            <li
              key={asset.anchorId}
              id={asset.anchorId}
              data-testid="cv-guide-step"
              className="rounded-2xl border border-[#e6e2d8] bg-white/85 p-4 shadow-xs sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white tabular-nums">
                  {String(asset.stepNumber).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                    {stepCopy.title}
                  </h3>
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

                  {/* Crisp SVG target highlight frames & curved arrows */}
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
                          {/* Outer white halo ensures high contrast over dark or light regions */}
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
                          {/* Arrow white halo + crimson stroke */}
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

                  {/* Native HTML pointer badges ensure crisp EN, বাংলা, and العربية ligature shaping */}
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

              {/* Marked element-by-element breakdown */}
              <ul className="mt-4 space-y-2">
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

              <div className="mt-4 rounded-xl border border-slate-200/90 bg-[#faf8f5] px-4 py-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <strong className="font-semibold text-slate-900">{stepCopy.proTipLabel}: </strong>
                <span>{stepCopy.proTip}</span>
              </div>
            </li>
          );
        })}
      </ol>
      <AuthorCard variant="compact" />
    </section>
  );
}
