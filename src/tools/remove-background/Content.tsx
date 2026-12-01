/**
 * Long-form helpful editorial documentation for AI Image Background Remover.
 */

import { Link } from 'react-router-dom';
import {
  HOW_IT_WORKS,
  INTERNAL_LINKS,
  LIMITATIONS,
  PRIVACY,
  REFERENCES,
  SECTIONS,
  SUPPORTED_FORMATS_TABLE,
  USE_CASES,
} from './content';
import FAQ from './FAQ';

export default function Content() {
  return (
    <article className="mt-14 space-y-12">
      {SECTIONS.map((section) => (
        <section key={section.heading}>
          <h2 className="font-display text-2xl font-bold text-slate-900">{section.heading}</h2>
          {section.paragraphs.map((paragraph, i) => (
            <p key={i} className="mt-3 leading-relaxed text-slate-700">
              {paragraph}
            </p>
          ))}
          {'list' in section && section.list && (
            <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">
          How to remove an image background
        </h2>
        <ol className="mt-6 space-y-4">
          {HOW_IT_WORKS.map((step) => (
            <li key={step.step} className="flex gap-4">
              <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white tabular-nums">
                {step.step}
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-1 text-slate-700">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">Common use cases</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {USE_CASES.map((useCase) => (
            <li
              key={useCase.title}
              className="rounded-xl border border-[#e6e2d8] bg-white p-5 shadow-xs"
            >
              <h3 className="font-semibold text-slate-900">{useCase.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{useCase.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">Supported formats</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#e6e2d8] bg-white p-4">
          <table className="min-w-full divide-y divide-[#e6e2d8] text-sm">
            <thead>
              <tr className="text-left text-slate-600">
                <th className="py-2 pr-4 font-semibold">Format</th>
                <th className="py-2 pr-4 font-semibold">MIME</th>
                <th className="py-2 pr-4 font-semibold">Alpha handling</th>
                <th className="py-2 font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f4f1ea] text-slate-700">
              {SUPPORTED_FORMATS_TABLE.map((f) => (
                <tr key={f.name}>
                  <td className="py-2.5 pr-4 font-medium text-slate-900">{f.name}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{f.mime}</td>
                  <td className="py-2.5 pr-4">{f.transparency}</td>
                  <td className="py-2.5">{f.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">{PRIVACY.heading}</h2>
        {PRIVACY.paragraphs.map((p, i) => (
          <p key={i} className="mt-3 leading-relaxed text-slate-700">
            {p}
          </p>
        ))}
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">{LIMITATIONS.heading}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
          {LIMITATIONS.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <FAQ />

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Next steps &amp; workflows
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {INTERNAL_LINKS.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className="inline-flex items-center rounded-lg border border-[#e6e2d8] bg-white px-4 py-2 text-sm font-medium text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">Technical references</h2>
        <ul className="mt-4 space-y-3">
          {REFERENCES.map((ref) => (
            <li key={ref.url}>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-600 hover:underline"
              >
                {ref.label}
              </a>
              <span className="ml-2 text-sm text-slate-600">{ref.note}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
