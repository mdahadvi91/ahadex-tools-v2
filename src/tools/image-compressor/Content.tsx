/**
 * Long-form SEO content for the Image Compressor page.
 */

import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import FAQ from './FAQ';
import { IMAGE_COMPRESSOR_TRANSLATIONS } from './translations';

export default function Content() {
  const { locale, localizePath } = useLocale();
  const c = IMAGE_COMPRESSOR_TRANSLATIONS[locale].content;

  return (
    <article className="mt-14 space-y-12">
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

      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.howItWorksHeading}</h2>
        <ol className="mt-6 space-y-4">
          {c.howItWorks.map((step) => (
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
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.useCasesHeading}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {c.useCases.map((useCase) => (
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
        <h2 className="font-display text-2xl font-bold text-slate-900">
          {c.supportedFormatsHeading}
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#e6e2d8] bg-white p-4">
          <table className="min-w-full divide-y divide-[#e6e2d8] text-sm">
            <thead>
              <tr className="text-start text-slate-600">
                <th className="py-2 pe-4 text-start font-semibold">{c.tableHeaders.format}</th>
                <th className="py-2 pe-4 text-start font-semibold">{c.tableHeaders.mime}</th>
                <th className="py-2 pe-4 text-start font-semibold">{c.tableHeaders.compression}</th>
                <th className="py-2 pe-4 text-start font-semibold">
                  {c.tableHeaders.transparency}
                </th>
                <th className="py-2 text-start font-semibold">{c.tableHeaders.note}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f4f1ea] text-slate-700">
              {c.supportedInputFormats.map((f) => (
                <tr key={f.name}>
                  <td className="py-2.5 pe-4 font-medium text-slate-900" dir="ltr">
                    {f.name}
                  </td>
                  <td className="py-2.5 pe-4 font-mono text-xs" dir="ltr">
                    {f.mime}
                  </td>
                  <td className="py-2.5 pe-4">{f.lossy ? c.lossyLabel : c.losslessLabel}</td>
                  <td className="py-2.5 pe-4">{f.transparency ? c.yesLabel : c.noLabel}</td>
                  <td className="py-2.5">{f.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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

      {c.internalLinks.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            {c.relatedWorkflowsHeading}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {c.internalLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={localizePath(link.path)}
                  className="inline-flex items-center rounded-lg border border-[#e6e2d8] bg-white px-4 py-2 text-sm font-medium text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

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
