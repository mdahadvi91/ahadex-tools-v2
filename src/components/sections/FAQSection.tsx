import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';
import { serializeJsonLd } from '../../lib/json-ld';

export default function FAQSection() {
  const { locale } = useLocale();
  const t = HOME_TRANSLATIONS[locale].faq;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-24 border-t border-white/65 pt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <div className="ahadex-panel-glass inline-block rounded-2xl border px-5 py-3.5">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          {t.heading}
        </h2>
        <p className="mt-1 text-sm text-slate-700">{t.subheading}</p>
      </div>

      <div className="mt-6 space-y-3">
        {t.items.map((faq) => (
          <details
            key={faq.question}
            className="ahadex-panel-glass group rounded-2xl border px-5 py-4 transition-colors hover:border-sky-300"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-900 hover:text-brand-700">
              <span>{faq.question}</span>
              <span
                className="text-slate-600 transition-transform group-open:rotate-180"
                aria-hidden="true"
              >
                ▾
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
