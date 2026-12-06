import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';

export default function HowItWorks() {
  const { locale } = useLocale();
  const t = HOME_TRANSLATIONS[locale].howItWorks;

  return (
    <section id="how-it-works" className="scroll-mt-24 border-t border-[#e6e2d8] pt-12">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          {t.heading}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{t.subheading}</p>
      </div>

      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
        {t.steps.map((step) => (
          <li
            key={step.number}
            className="ahadex-card rounded-xl border border-[#e6e2d8] bg-white p-5"
          >
            <span className="font-mono text-xs font-semibold text-brand-600 tabular-nums">
              {step.number}.
            </span>
            <h3 className="mt-2 font-display text-base font-semibold text-slate-900">
              {step.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
