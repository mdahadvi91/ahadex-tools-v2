/**
 * Compact floating Tool <-> Guide reading progress dock.
 * Appears smoothly ONLY while the reader is scrolled inside the guide article
 * below the interactive workspace, keeping mobile sticky chrome well under 15%.
 */

import { useEffect, useState } from 'react';
import { useLocale } from '../../i18n/context';
import {
  computeReadingProgress,
  jumpToGuideAnchor,
  jumpToToolWorkspace,
} from '../../lib/tool-guide';

export interface ToolGuideDockProps {
  readonly slug: string;
  readonly guideHeading: string;
}

const DOCK_COPY = {
  en: {
    useTool: 'Use Tool',
    guideTop: 'Guide',
    dockAria: 'Tool and guide quick navigation',
    progressAria: 'Guide reading progress',
  },
  bn: {
    useTool: 'টুল চালু করুন',
    guideTop: 'গাইড',
    dockAria: 'টুল ও গাইড দ্রুত নেভিগেশন',
    progressAria: 'গাইড পড়ার অগ্রগতি',
  },
  ar: {
    useTool: 'استخدم الأداة',
    guideTop: 'الدليل',
    dockAria: 'التنقل السريع بين الأداة والدليل',
    progressAria: 'تقدّم قراءة الدليل',
  },
} as const;

export default function ToolGuideDock({ slug, guideHeading }: ToolGuideDockProps) {
  const { locale, dir } = useLocale();
  const copy = DOCK_COPY[locale];

  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const [activeAnchorId, setActiveAnchorId] = useState('how-to-use-visual-guide');

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const consentBanner = document.querySelector<HTMLElement>(
        '[role="region"].fixed.bottom-0.z-50',
      );
      if (consentBanner && consentBanner.getBoundingClientRect().height > 0) {
        setVisible(false);
        return;
      }

      const guideEl = document.getElementById('how-to-use-visual-guide');
      const articleEl = guideEl?.closest('article') ?? guideEl;
      if (!articleEl) {
        setVisible(false);
        return;
      }

      const rect = articleEl.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const inReadingZone = rect.top < viewportH * 0.48 && rect.bottom > 110;
      setVisible(inReadingZone);

      if (!inReadingZone) return;

      const docTop = rect.top + window.scrollY;
      setProgress(computeReadingProgress(window.scrollY, docTop, rect.height, viewportH));

      // Track the nearest visible guide step or section heading cleanly.
      const candidates = articleEl.querySelectorAll<HTMLElement>(
        '[data-testid="tool-guide-step"], [data-testid="cv-guide-step"], section[id]',
      );
      let currentTitle = guideHeading;
      let currentId = 'how-to-use-visual-guide';
      for (const el of candidates) {
        const elRect = el.getBoundingClientRect();
        if (elRect.top <= 165) {
          const heading = el.querySelector<HTMLElement>('h3, h2');
          const text = heading?.textContent?.trim();
          if (text && el.id) {
            currentTitle = text;
            currentId = el.id;
          }
        }
      }
      setActiveLabel(currentTitle);
      setActiveAnchorId(currentId);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const scheduleAfterClick = () => {
      window.setTimeout(schedule, 60);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('click', scheduleAfterClick, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('click', scheduleAfterClick);
    };
  }, [guideHeading]);

  const displayLabel = activeLabel ?? guideHeading;

  const handleUseTool = () => {
    jumpToToolWorkspace(slug, {
      anchorId: activeAnchorId,
      label: displayLabel,
    });
  };

  const pct = Math.round(progress * 100);

  return (
    <aside
      aria-label={copy.dockAria}
      aria-hidden={!visible}
      data-testid="tool-guide-dock"
      className={`fixed inset-x-0 bottom-2 z-30 flex justify-center px-3 transition-all duration-200 sm:bottom-4 sm:px-6 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <div className="relative flex h-11 w-full max-w-2xl items-center justify-between gap-2 overflow-hidden rounded-xl border border-slate-200/90 bg-white/95 px-2.5 shadow-lg backdrop-blur-md sm:h-12 sm:gap-3 sm:px-3.5">
        {/* Compositor-only reading progress hairline */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2.5px] bg-slate-100">
          <div
            style={{
              transform: `scaleX(${progress})`,
              transformOrigin: dir === 'rtl' ? 'right center' : 'left center',
            }}
            className="h-full w-full bg-brand-600 transition-transform duration-150 ease-out"
          />
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span
            aria-label={copy.progressAria}
            className="hidden shrink-0 font-mono text-[11px] font-semibold text-brand-700 tabular-nums sm:inline"
          >
            {pct}%
          </span>
          <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
            ·
          </span>
          <span className="truncate text-xs font-medium text-slate-800 sm:text-[13px]">
            {displayLabel}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => jumpToGuideAnchor('how-to-use-visual-guide')}
            className="hidden min-h-8 cursor-pointer items-center rounded-lg px-2.5 text-xs font-medium text-slate-600 whitespace-nowrap transition-colors hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
          >
            {copy.guideTop}
          </button>
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            data-testid="dock-use-tool-btn"
            onClick={handleUseTool}
            className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shadow-xs transition-colors hover:bg-brand-700"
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
            <span>{copy.useTool}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
