import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';

export interface WorkflowNextLink {
  readonly label: string;
  readonly path: string;
  readonly hint?: string;
}

interface ToolNextWorkflowProps {
  readonly links: readonly WorkflowNextLink[];
}

export default function ToolNextWorkflow({ links }: ToolNextWorkflowProps) {
  const { locale, localizePath } = useLocale();
  const heading = COMMON_TRANSLATIONS[locale].fileUi.nextStepsHeading;

  if (links.length === 0) return null;

  return (
    <div className="mt-5 rounded-lg border border-[#e6e2d8] bg-[#faf8f5] p-3.5">
      <p className="text-xs font-semibold tracking-wide text-slate-700 uppercase">{heading}</p>
      <div className="mt-2.5 flex flex-wrap gap-2.5">
        {links.map((link) => (
          <Link
            key={link.path}
            to={localizePath(link.path)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#e6e2d8] bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-2xs transition-colors hover:border-brand-400 hover:bg-brand-50"
          >
            <span>{link.label}</span>
            {link.hint && <span className="font-normal text-slate-500">· {link.hint}</span>}
            <span aria-hidden="true" className="inline-block rtl:rotate-180">
              →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
