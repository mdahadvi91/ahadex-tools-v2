import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/context';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';

export default function NotFound() {
  const { locale, localizeHref, localizePath } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].notFound;

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <p className="font-display text-6xl font-bold text-slate-900 tabular-nums">{t.code}</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">{t.h1}</h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">{t.body}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to={localizePath('/')}
          className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          {t.backHomeBtn}
        </Link>
        <Link
          to={localizeHref('/#tools')}
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          {t.browseToolsBtn}
        </Link>
      </div>
    </div>
  );
}
