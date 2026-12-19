import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/context';
import { LEGAL_TRANSLATIONS } from '../i18n/translations/legal';

export default function NotFound() {
  const { locale, localizeHref, localizePath } = useLocale();
  const t = LEGAL_TRANSLATIONS[locale].notFound;

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <div className="ahadex-panel-glass w-full rounded-2xl border px-6 py-12">
        <p className="font-display text-6xl font-bold text-slate-900 tabular-nums">{t.code}</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">{t.h1}</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-700">{t.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={localizePath('/')}
            className="ahadex-btn rounded-xl bg-gradient-to-r from-brand-600 to-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-brand-700 hover:to-sky-700"
          >
            {t.backHomeBtn}
          </Link>
          <Link
            to={localizeHref('/#tools')}
            className="ahadex-btn rounded-xl border border-white/85 bg-white/85 px-5 py-2.5 text-sm font-semibold text-slate-800 backdrop-blur-sm transition-all hover:border-sky-300 hover:bg-white"
          >
            {t.browseToolsBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
