/**
 * Long-form SEO content for the Image Resizer page.
 * Follows the clean Tool -> Visual Guide -> Blog flow with calm borderless TOC.
 */

import { Link } from 'react-router-dom';
import GuideToolBridge from '../../components/tools/GuideToolBridge';
import ToolStepGuide from '../../components/tools/ToolStepGuide';
import { useLocale } from '../../i18n/context';
import { jumpToGuideAnchor } from '../../lib/tool-guide';
import { GUIDE_STEP_ASSETS } from './data/guide-steps';
import FAQ from './FAQ';
import { IMAGE_RESIZER_TRANSLATIONS } from './translations';
import { VISUAL_GUIDE_TRANSLATIONS } from './visual-guide';

const TOC_COPY = {
  en: {
    aria: 'On this page',
    visualGuide: 'Visual Step Guide',
    blogGuide: 'Full Guide & Tips',
    formats: 'Formats',
    faq: 'FAQ',
    blogEyebrow: 'Complete Guide & Tips',
  },
  bn: {
    aria: 'এই পেজের অংশসমূহ',
    visualGuide: 'ছবিসহ গাইড',
    blogGuide: 'বিস্তারিত ব্লগ ও টিপস',
    formats: 'ফরম্যাট',
    faq: 'প্রশ্নোত্তর',
    blogEyebrow: 'বিস্তারিত ব্লগ ও নির্দেশিকা',
  },
  ar: {
    aria: 'محتويات هذه الصفحة',
    visualGuide: 'الدليل المصوّر',
    blogGuide: 'الشرح الكامل والنصائح',
    formats: 'الصيغ',
    faq: 'الأسئلة الشائعة',
    blogEyebrow: 'الدليل التفصيلي والنصائح',
  },
} as const;

export default function Content() {
  const { locale, localizePath } = useLocale();
  const c = IMAGE_RESIZER_TRANSLATIONS[locale].content;
  const toc = TOC_COPY[locale];

  return (
    <article className="ahadex-panel-glass mt-10 space-y-12 rounded-2xl border p-6 sm:mt-12 sm:p-8">
      <div className="space-y-5">
        <nav
          aria-label={toc.aria}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-700 sm:justify-start sm:text-sm"
        >
          <button
            type="button"
            onClick={() => jumpToGuideAnchor('how-to-use-visual-guide')}
            className="cursor-pointer underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
          >
            {toc.visualGuide}
          </button>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <button
            type="button"
            onClick={() => jumpToGuideAnchor('in-depth-guide')}
            className="cursor-pointer underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
          >
            {toc.blogGuide}
          </button>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <button
            type="button"
            onClick={() => jumpToGuideAnchor('supported-formats')}
            className="cursor-pointer underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
          >
            {toc.formats}
          </button>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <button
            type="button"
            onClick={() => jumpToGuideAnchor('tool-faq')}
            className="cursor-pointer underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
          >
            {toc.faq}
          </button>
        </nav>

        <ToolStepGuide
          slug="image-resizer"
          assets={GUIDE_STEP_ASSETS}
          guide={VISUAL_GUIDE_TRANSLATIONS[locale]}
        />
      </div>

      <div
        id="in-depth-guide"
        className="scroll-mt-24 space-y-10 border-t border-[#e6e2d8]/90 pt-10"
      >
        <p className="text-xs font-semibold tracking-wide text-brand-700">{toc.blogEyebrow}</p>
        {c.sections.map((section, idx) => (
          <div key={section.heading}>
            <section id={`guide-article-${idx + 1}`} className="scroll-mt-24">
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
            {idx === 2 && (
              <GuideToolBridge
                slug="image-resizer"
                variant="inline"
                anchorId={`guide-article-${idx + 1}`}
                stepLabel={section.heading}
              />
            )}
          </div>
        ))}
      </div>

      <section id="use-cases" className="scroll-mt-24">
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

      <section id="supported-formats" className="scroll-mt-24">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          {c.supportedFormatsHeading}
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-white/75 bg-white/50 p-4">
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

      <section id="privacy-summary" className="scroll-mt-24">
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.privacy.heading}</h2>
        {c.privacy.paragraphs.map((p, i) => (
          <p key={i} className="mt-3 leading-relaxed text-slate-700">
            {p}
          </p>
        ))}
      </section>

      <section id="limitations" className="scroll-mt-24">
        <h2 className="font-display text-2xl font-bold text-slate-900">{c.limitations.heading}</h2>
        <ul className="mt-4 list-disc space-y-2 ps-6 text-slate-700">
          {c.limitations.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div id="tool-faq" className="scroll-mt-24">
        <FAQ />
      </div>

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
                  className="inline-flex items-center rounded-lg ahadex-btn border border-white/75 bg-white/54 px-4 py-2 text-sm font-medium text-brand-700 transition-colors hover:border-sky-300 hover:bg-white/85"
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
