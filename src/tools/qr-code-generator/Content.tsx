/**
 * Long-form helpful editorial documentation for QR Code Generator.
 */

import { Link } from 'react-router-dom';
import ToolStepGuide from '../../components/tools/ToolStepGuide';
import { useLocale } from '../../i18n/context';
import { GUIDE_STEP_ASSETS } from './data/guide-steps';
import FAQ from './FAQ';
import { QR_CODE_GENERATOR_TRANSLATIONS } from './translations';
import { VISUAL_GUIDE_TRANSLATIONS } from './visual-guide';

export default function Content() {
  const { locale, localizePath } = useLocale();
  const c = QR_CODE_GENERATOR_TRANSLATIONS[locale].content;

  return (
    <article className="ahadex-panel-glass mt-14 space-y-12 rounded-2xl border p-6 sm:p-8 [overflow-wrap:anywhere]">
      {c.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="font-display text-2xl font-bold text-slate-900">{section.heading}</h2>
          {section.paragraphs.map((paragraph, i) => (
            <p key={i} className="mt-3 leading-relaxed text-slate-700">
              {paragraph}
            </p>
          ))}
          {section.list && (
            <ul className="mt-4 list-disc space-y-2 ps-6 text-slate-700">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <ToolStepGuide
        slug="qr-code-generator"
        assets={GUIDE_STEP_ASSETS}
        guide={VISUAL_GUIDE_TRANSLATIONS[locale]}
      />

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.howItWorksHeading}</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {c.howItWorks.map((item) => (
            <li key={item.step} className="ahadex-card rounded-xl border border-white/75 p-5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-700 text-xs font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-3 font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.useCasesHeading}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {c.useCases.map((useCase) => (
            <li key={useCase.title} className="ahadex-card rounded-xl border border-white/75 p-5">
              <h3 className="font-semibold text-slate-900">{useCase.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{useCase.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.privacy.heading}</h2>
        {c.privacy.paragraphs.map((p, i) => (
          <p key={i} className="mt-3 leading-relaxed text-slate-700">
            {p}
          </p>
        ))}
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.limitations.heading}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-6 text-slate-700">
          {c.limitations.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <FAQ />

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">
          {c.relatedWorkflowsHeading}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {c.internalLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={localizePath(link.path)}
                className="ahadex-btn inline-flex items-center rounded-lg border border-white/75 bg-white/54 px-4 py-2 text-sm font-medium text-brand-700 transition-colors hover:border-sky-300 hover:bg-white/85"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.referencesHeading}</h2>
        <ul className="mt-4 space-y-3">
          {c.references.map((ref) => (
            <li key={ref.url}>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-600 hover:underline"
              >
                {ref.label}
              </a>
              <span className="ms-2 text-sm text-slate-600">{ref.note}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
