/**
 * 3-step guidance header wrapping the interactive Image Metadata & EXIF Remover workspace.
 */

import { useLocale } from '../../i18n/context';
import Tool from './Tool';
import { IMAGE_METADATA_REMOVER_TRANSLATIONS } from './translations';

export default function Wizard() {
  const { locale } = useLocale();
  const w = IMAGE_METADATA_REMOVER_TRANSLATIONS[locale].wizard;

  return (
    <section aria-label={w.workspaceAria} className="bg-white">
      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
        <ol className="grid gap-3 sm:grid-cols-3">
          {w.steps.map((step) => (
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
