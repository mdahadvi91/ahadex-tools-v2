/**
 * FAQ section for AI Image Background Remover.
 * Uses semantic <details>/<summary> for accessible zero-JS progressive disclosure.
 */

import { useLocale } from '../../i18n/context';
import { REMOVE_BACKGROUND_TRANSLATIONS } from './translations';

export default function FAQ() {
  const { locale } = useLocale();
  const c = REMOVE_BACKGROUND_TRANSLATIONS[locale].content;

  return (
    <section aria-labelledby="faq-heading" className="mt-16">
      <h2 id="faq-heading" className="font-display text-2xl font-bold text-slate-900">
        {c.faqHeading}
      </h2>
      <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
        {c.faq.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-start font-semibold text-slate-900">
              <span>{item.question}</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="shrink-0 transition-transform group-open:rotate-180"
              >
                <path
                  d="M5 8l5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </summary>
            <p className="mt-3 leading-relaxed text-slate-700">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
