import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';

export default function SEOArticle() {
  const { locale } = useLocale();
  const t = HOME_TRANSLATIONS[locale].article;

  return (
    <section id="guide" className="scroll-mt-24 border-t border-white/65 pt-12">
      <article className="ahadex-panel-glass max-w-3xl space-y-5 rounded-2xl border p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          {t.heading}
        </h2>

        <p className="text-sm leading-relaxed text-slate-800">{t.intro}</p>

        {t.sections.map((section) => (
          <div key={section.heading} className="space-y-4">
            <h3 className="pt-2 font-display text-lg font-semibold text-slate-900">
              {section.heading}
            </h3>
            {section.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx} className="text-sm leading-relaxed text-slate-800">
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </article>
    </section>
  );
}
