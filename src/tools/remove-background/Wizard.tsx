/**
 * Interactive 3-step workspace wrapper for AI Image Background Remover.
 */

import Tool from './Tool';

const WIZARD_STEPS = [
  { number: '01', title: 'Upload Image', detail: 'Drop JPG, JPEG, PNG, or WebP (max 25 MB)' },
  { number: '02', title: 'Local AI Cutout', detail: 'U²-Netp segments subject in WebAssembly' },
  { number: '03', title: 'Preview & Export', detail: 'Compare edges and save transparent PNG' },
] as const;

export default function Wizard() {
  return (
    <section aria-label="AI Image Background Remover workspace" className="bg-white">
      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
        <ol className="grid gap-3 sm:grid-cols-3">
          {WIZARD_STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3"
            >
              <span className="font-mono text-xs font-semibold text-brand-600 tabular-nums">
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
