/**
 * Compact, calm architectural hero header for Image Compressor Pro Studio.
 * Preserves exact SEO H1 ("Image Compressor") and directAnswer while lifting
 * the Dark Obsidian batch studio card above the fold.
 */

import ToolVectorIcon from '../../components/tools/ToolVectorIcon';
import { useLocale } from '../../i18n/context';
import { IMAGE_COMPRESSOR_TRANSLATIONS } from './translations';

export default function Hero() {
  const { locale } = useLocale();
  const h = IMAGE_COMPRESSOR_TRANSLATIONS[locale].hero;

  return (
    <section className="border-b border-slate-200/80 bg-white/80 py-4 backdrop-blur-xs sm:py-5">
      <div className="ahadex-enter mx-auto max-w-5xl px-4 text-center sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ToolVectorIcon kind="compress" size="sm" />
          <p className="text-xs font-semibold tracking-wide text-brand-700">
            {h.eyebrow[0]} <span aria-hidden="true">·</span> {h.eyebrow[1]}{' '}
            <span aria-hidden="true">·</span> {h.eyebrow[2]}
          </p>
        </div>
        <h1 className="mt-1.5 text-balance font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {h.h1}
        </h1>
        <p className="mx-auto mt-1.5 max-w-3xl text-sm text-slate-700 sm:text-[15px]">
          {h.tagline}
        </p>
        <p className="mx-auto mt-1.5 max-w-4xl text-xs leading-relaxed text-slate-600">
          {h.directAnswer}
        </p>
        <ul className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-slate-600">
          {h.trustSignals.map((signal) => (
            <li key={signal} className="inline-flex items-center gap-1.5">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#15803d"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {signal}
            </li>
          ))}
          <li>
            <a
              href="#how-to-use-visual-guide"
              className="inline-flex items-center gap-1 font-semibold text-brand-700 underline-offset-4 hover:underline"
            >
              <span aria-hidden="true">↓</span>
              <span>
                {locale === 'bn'
                  ? 'ছবিসহ গাইড ও ব্লগ পড়ুন'
                  : locale === 'ar'
                    ? 'اقرأ الدليل والشرح'
                    : 'Visual Guide & Blog'}
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
