import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';

export default function HeroSection() {
  const { locale } = useLocale();
  const t = HOME_TRANSLATIONS[locale].hero;

  return (
    <section className="ahadex-hero-glass relative overflow-hidden border-b border-white/70 px-4 pt-9 pb-8 sm:px-6 sm:pt-13 sm:pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500/16 via-sky-400/18 to-emerald-400/14 blur-3xl"
      />
      <div className="ahadex-enter relative mx-auto max-w-4xl text-center">
        <h1 className="mx-auto max-w-3xl font-display text-[clamp(1.75rem,3.6vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-slate-900 text-balance">
          {t.h1}
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-800 sm:mt-4 sm:text-base">
          {t.subtitle}
        </p>

        <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-xl border border-white/75 bg-white/48 px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-900 shadow-xs">
          <span>{t.badgeClientSide}</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span>{t.badgeZeroUpload}</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span>{t.badgeNoSignup}</span>
        </div>
      </div>
    </section>
  );
}
