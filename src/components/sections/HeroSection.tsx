import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';

export default function HeroSection() {
  const { locale } = useLocale();
  const t = HOME_TRANSLATIONS[locale].hero;

  return (
    <section className="relative overflow-hidden border-b border-[#e6e2d8] bg-gradient-to-br from-[#f3efe5] via-[#f7f5ee] to-[#eef4ff] px-4 pt-8 pb-7 sm:px-6 sm:pt-12 sm:pb-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500/10 via-sky-400/10 to-teal-400/10 blur-3xl"
      />
      <div className="ahadex-enter relative mx-auto max-w-4xl text-center">
        <h1 className="mx-auto max-w-3xl font-display text-[clamp(1.75rem,3.6vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-slate-900 text-balance">
          {t.h1}
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:mt-4 sm:text-base">
          {t.subtitle}
        </p>

        <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-xl border border-white/80 bg-white/65 px-4 py-1.5 text-xs font-semibold tracking-wide text-slate-700 shadow-2xs backdrop-blur-md">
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
