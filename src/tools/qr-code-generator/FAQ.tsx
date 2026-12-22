/**
 * Accessible FAQ accordion section for QR Code Generator.
 */

import { useLocale } from '../../i18n/context';
import { QR_CODE_GENERATOR_TRANSLATIONS } from './translations';

export default function FAQ() {
  const { locale } = useLocale();
  const c = QR_CODE_GENERATOR_TRANSLATIONS[locale].content;

  return (
    <section>
      <h2 className="font-display text-2xl font-bold text-slate-900">{c.faqHeading}</h2>
      <div className="mt-4 space-y-3">
        {c.faq.map((item) => (
          <details
            key={item.question}
            className="ahadex-card group rounded-xl border border-white/75 p-4"
          >
            <summary className="cursor-pointer font-semibold text-slate-900">
              {item.question}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
