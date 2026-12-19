import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';

const ICON_PATHS: Record<'lock' | 'bolt' | 'gift' | 'user', string> = {
  lock: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  bolt: 'M13 10V3L4 14h7v7l9-11h-7z',
  gift: 'M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7',
  user: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
};

export default function BenefitsSection() {
  const { locale } = useLocale();
  const t = HOME_TRANSLATIONS[locale].benefits;

  return (
    <section id="benefits" className="scroll-mt-24 border-t border-white/65 pt-12">
      <div className="ahadex-panel-glass inline-block rounded-2xl border px-5 py-3.5">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          {t.heading}
        </h2>
        <p className="mt-1 text-sm text-slate-700">{t.subheading}</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {t.items.map((benefit) => (
          <div
            key={benefit.title}
            className="ahadex-card group flex items-start gap-4 rounded-2xl border border-white/80 p-5"
          >
            <div className="ahadex-orbit-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50/90 text-brand-700 transition-transform duration-200 group-hover:rotate-[5deg]">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d={ICON_PATHS[benefit.icon]} />
              </svg>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-slate-900">
                {benefit.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
