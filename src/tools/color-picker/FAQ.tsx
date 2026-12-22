/**
 * Accessible FAQ accordion section for Color Picker.
 */

import { useLocale } from '../../i18n/context';
import { COLOR_PICKER_TRANSLATIONS } from './translations';

export default function FAQ() {
  const { locale } = useLocale();
  const c = COLOR_PICKER_TRANSLATIONS[locale].content;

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
