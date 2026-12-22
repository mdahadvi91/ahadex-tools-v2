/**
 * Consistent vector icon renderer for tool cards, sidebar, mobile menu, and grids.
 * Dual-tone geometric SVG paths with distinct per-tool color identities.
 */

import type { ToolVisualKind } from '../../lib/tool-display';

interface ToolVectorIconProps {
  kind: ToolVisualKind;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-7 w-7 rounded-md',
  sm: 'h-9 w-9 rounded-lg',
  md: 'h-11 w-11 rounded-xl',
  lg: 'h-12 w-12 rounded-xl',
};

const ICON_SVG_CLASSES: Record<'xs' | 'sm' | 'md' | 'lg', string> = {
  xs: 'h-4 w-4',
  sm: 'h-5 w-5',
  md: 'h-6 w-6',
  lg: 'h-6 w-6',
};

const TONE_CLASSES: Record<ToolVisualKind, string> = {
  compress: 'bg-blue-600/10 text-blue-600 border-blue-200/80',
  resize: 'bg-indigo-600/10 text-indigo-600 border-indigo-200/80',
  merge: 'bg-orange-500/10 text-orange-600 border-orange-200/80',
  split: 'bg-rose-500/10 text-rose-600 border-rose-200/80',
  cv: 'bg-teal-600/10 text-teal-700 border-teal-200/80',
  'remove-bg': 'bg-violet-600/10 text-violet-600 border-violet-200/80',
  'image-to-pdf': 'bg-teal-600/10 text-teal-600 border-teal-200/80',
  'metadata-remover': 'bg-emerald-600/10 text-emerald-700 border-emerald-200/80',
  'blur-photo': 'bg-amber-600/10 text-amber-700 border-amber-200/80',
  'json-to-csv': 'bg-cyan-600/10 text-cyan-700 border-cyan-200/80',
  favicon: 'bg-fuchsia-600/10 text-fuchsia-700 border-fuchsia-200/80',
  timer: 'bg-sky-600/10 text-sky-700 border-sky-200/80',
  'word-counter': 'bg-violet-600/10 text-violet-700 border-violet-200/80',
  calculator: 'bg-slate-700/10 text-slate-800 border-slate-300/80',
  'pdf-to-jpg': 'bg-red-600/10 text-red-600 border-red-200/80',
  stopwatch: 'bg-emerald-600/10 text-emerald-700 border-emerald-200/80',
  'qr-code': 'bg-indigo-600/10 text-indigo-700 border-indigo-200/80',
  'color-picker': 'bg-pink-600/10 text-pink-700 border-pink-200/80',
  image: 'bg-sky-500/10 text-sky-600 border-sky-200/80',
  pdf: 'bg-emerald-600/10 text-emerald-600 border-emerald-200/80',
};

export default function ToolVectorIcon({ kind, size = 'md' }: ToolVectorIconProps) {
  return (
    <div
      className={`ahadex-orbit-ring inline-flex shrink-0 items-center justify-center border transition-transform duration-200 ease-out group-hover:scale-105 group-hover:rotate-[4deg] ${SIZE_CLASSES[size]} ${TONE_CLASSES[kind]}`}
      aria-hidden="true"
    >
      <svg
        className={ICON_SVG_CLASSES[size]}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        {kind === 'compress' && (
          <>
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="4"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 14h6m0 0v6m0-6l-7 7m17-11h-6m0 0V4m0 6l7-7"
            />
          </>
        )}
        {kind === 'resize' && (
          <>
            <rect
              x="5"
              y="5"
              width="14"
              height="14"
              rx="3"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
            />
          </>
        )}
        {kind === 'merge' && (
          <>
            <rect
              x="3"
              y="4"
              width="8"
              height="11"
              rx="2"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="none"
            />
            <rect
              x="13"
              y="9"
              width="8"
              height="11"
              rx="2"
              fill="currentColor"
              fillOpacity="0.28"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 7v10m0 0l-3-3m3 3l3-3m5-7v10m0 0l-3-3m3 3l3-3"
            />
          </>
        )}
        {kind === 'split' && (
          <>
            <rect
              x="3"
              y="6"
              width="7"
              height="12"
              rx="2"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="none"
            />
            <rect
              x="14"
              y="6"
              width="7"
              height="12"
              rx="2"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m-7-8h4m6 0h4M7 8l-3 4 3 4m10-8l3 4-3 4"
            />
          </>
        )}
        {kind === 'cv' && (
          <>
            <rect
              x="4"
              y="3"
              width="16"
              height="18"
              rx="3"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <circle cx="9.5" cy="8.5" r="2" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.5 13.5h6M6.5 16.5h9M14 8.5h3.5M14 11h3.5M6 3h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2z"
            />
          </>
        )}
        {kind === 'remove-bg' && (
          <>
            <rect
              x="3"
              y="3"
              width="12"
              height="12"
              rx="3"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="none"
            />
            <rect
              x="9"
              y="9"
              width="12"
              height="12"
              rx="3"
              strokeDasharray="2.5 2.5"
              strokeLinecap="round"
            />
            <circle cx="9" cy="9" r="3" fill="currentColor" fillOpacity="0.35" stroke="none" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 15h8a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </>
        )}
        {kind === 'image-to-pdf' && (
          <>
            <rect
              x="3"
              y="4"
              width="11"
              height="11"
              rx="2.5"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="none"
            />
            <rect
              x="10"
              y="9"
              width="11"
              height="12"
              rx="2.5"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 13V6a2 2 0 012-2h6a2 2 0 012 2v3m-2 12h7a2 2 0 002-2v-8a2 2 0 00-2-2h-7a2 2 0 00-2 2v8a2 2 0 002 2zm3-7h4m-4 3h3"
            />
          </>
        )}
        {kind === 'metadata-remover' && (
          <>
            <path
              d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3z"
              fill="currentColor"
              fillOpacity="0.16"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12l1.8 1.8 3.4-3.6" />
          </>
        )}
        {kind === 'blur-photo' && (
          <>
            <rect
              x="4"
              y="4"
              width="8"
              height="8"
              rx="2"
              fill="currentColor"
              fillOpacity="0.22"
              stroke="none"
            />
            <rect
              x="12"
              y="12"
              width="8"
              height="8"
              rx="2"
              fill="currentColor"
              fillOpacity="0.34"
              stroke="none"
            />
            <rect x="4" y="4" width="16" height="16" rx="3" />
            <path strokeLinecap="round" d="M12 4v16M4 12h16" />
          </>
        )}
        {kind === 'json-to-csv' && (
          <>
            <rect
              x="3"
              y="4"
              width="18"
              height="16"
              rx="3"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M9 10v10M15 10v10" />
          </>
        )}
        {kind === 'favicon' && (
          <>
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="4"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 7l1.6 3.3 3.6.5-2.6 2.5.6 3.7L12 15.2 8.8 17l.6-3.7L6.8 10.8l3.6-.5L12 7z"
            />
          </>
        )}
        {kind === 'timer' && (
          <>
            <circle cx="12" cy="13" r="8" fill="currentColor" fillOpacity="0.14" stroke="none" />
            <circle cx="12" cy="13" r="8" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4l2.5 2M9 3h6M12 3v2" />
          </>
        )}
        {kind === 'word-counter' && (
          <>
            <rect
              x="4"
              y="3"
              width="16"
              height="18"
              rx="3"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <rect x="4" y="3" width="16" height="18" rx="3" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 8h8M8 12h8M8 16h5" />
          </>
        )}
        {kind === 'calculator' && (
          <>
            <rect
              x="5"
              y="3"
              width="14"
              height="18"
              rx="3"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <rect x="5" y="3" width="14" height="18" rx="3" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.5 7.5h7M9 12h.01M12 12h.01M15 12h.01M9 15.5h.01M12 15.5h.01M15 15.5h.01M15 17.5v.01"
            />
          </>
        )}
        {kind === 'pdf-to-jpg' && (
          <>
            <rect
              x="3"
              y="4"
              width="10"
              height="12"
              rx="2"
              fill="currentColor"
              fillOpacity="0.18"
              stroke="none"
            />
            <rect
              x="11"
              y="9"
              width="10"
              height="11"
              rx="2"
              fill="currentColor"
              fillOpacity="0.12"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 14V6a2 2 0 012-2h5a2 2 0 012 2v3M11 20h8a2 2 0 002-2v-7a2 2 0 00-2-2h-8a2 2 0 00-2 2v7a2 2 0 002 2zm2-3l2-2 1.5 1.5L19 14"
            />
          </>
        )}
        {kind === 'stopwatch' && (
          <>
            <circle
              cx="12"
              cy="13.5"
              r="7.5"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <circle cx="12" cy="13.5" r="7.5" />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 2.5h4M12 2.5v3M12 13.5l3-3M18.5 7l1.5-1.5"
            />
          </>
        )}
        {kind === 'image' && (
          <>
            <rect
              x="3"
              y="4"
              width="18"
              height="16"
              rx="3"
              fill="currentColor"
              fillOpacity="0.14"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </>
        )}
        {kind === 'pdf' && (
          <>
            <rect
              x="3"
              y="3"
              width="8"
              height="8"
              rx="2"
              fill="currentColor"
              fillOpacity="0.2"
              stroke="none"
            />
            <rect
              x="13"
              y="3"
              width="8"
              height="8"
              rx="2"
              fill="currentColor"
              fillOpacity="0.2"
              stroke="none"
            />
            <rect
              x="3"
              y="13"
              width="8"
              height="8"
              rx="2"
              fill="currentColor"
              fillOpacity="0.2"
              stroke="none"
            />
            <rect
              x="13"
              y="13"
              width="8"
              height="8"
              rx="2"
              fill="currentColor"
              fillOpacity="0.2"
              stroke="none"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5v4H5m14 0h-4V5M5 15h4v4m10-4h-4v4"
            />
          </>
        )}
        {kind === 'qr-code' && (
          <>
            <rect
              x="3"
              y="3"
              width="7"
              height="7"
              rx="1.5"
              fill="currentColor"
              fillOpacity="0.16"
            />
            <rect
              x="14"
              y="3"
              width="7"
              height="7"
              rx="1.5"
              fill="currentColor"
              fillOpacity="0.16"
            />
            <rect
              x="3"
              y="14"
              width="7"
              height="7"
              rx="1.5"
              fill="currentColor"
              fillOpacity="0.16"
            />
            <rect x="5.5" y="5.5" width="2" height="2" fill="currentColor" stroke="none" />
            <rect x="16.5" y="5.5" width="2" height="2" fill="currentColor" stroke="none" />
            <rect x="5.5" y="16.5" width="2" height="2" fill="currentColor" stroke="none" />
            <path strokeLinecap="round" d="M14 14h3v3m0 4h4v-4m-4 0h4M14 20h1" />
          </>
        )}
        {kind === 'color-picker' && (
          <>
            <rect
              x="3.5"
              y="4.5"
              width="5"
              height="15"
              rx="2"
              fill="currentColor"
              fillOpacity="0.45"
            />
            <rect
              x="9.5"
              y="4.5"
              width="5"
              height="15"
              rx="2"
              fill="currentColor"
              fillOpacity="0.22"
            />
            <rect
              x="15.5"
              y="4.5"
              width="5"
              height="15"
              rx="2"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <circle cx="12" cy="12" r="2.2" fill="#fff" stroke="currentColor" strokeWidth="1.6" />
          </>
        )}
      </svg>
    </div>
  );
}
