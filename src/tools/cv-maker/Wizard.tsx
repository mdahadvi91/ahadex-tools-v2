/**
 * Interactive 4-stage workflow summary and CV Builder studio workspace wrapper.
 */

import Tool from './Tool';

const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Browse 20 Templates',
    detail: 'Ready-made Electrician demo CVs with photo & skills',
  },
  {
    number: '02',
    title: 'Select Template & Profession',
    detail: 'Preview large CV, pick role & swap demo data live',
  },
  {
    number: '03',
    title: 'Live Top-Preview Editor',
    detail: 'Edit Name, Photo, Summary, Work, Education, Skills & Hobby',
  },
  {
    number: '04',
    title: 'Explore & Download PDF',
    detail: 'Choose A4, Letter, or Legal and download locally',
  },
] as const;

export default function Wizard() {
  return (
    <section aria-label="CV Builder workspace" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <ol className="hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-xl border border-[#e6e2d8] bg-[#faf8f5] px-4 py-3"
            >
              <span className="font-mono text-xs font-semibold text-brand-700 tabular-nums">
                {step.number}.
              </span>{' '}
              <span className="text-xs font-semibold text-slate-900">{step.title}</span>
              <p className="mt-0.5 text-xs text-slate-600">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
      <Tool />
    </section>
  );
}
