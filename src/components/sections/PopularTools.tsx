import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';
import {
  detectToolCategory,
  detectToolVisualKind,
  getCategoryLabel,
  getLocalizedRouteMeta,
} from '../../lib/tool-display';
import { toolRoutes } from '../../router/route-registry';
import ToolVectorIcon from '../tools/ToolVectorIcon';

export default function PopularTools() {
  const { locale, localizePath } = useLocale();
  const t = HOME_TRANSLATIONS[locale].popularTools;
  const featured = toolRoutes.slice(0, 4);

  if (featured.length === 0) return null;

  return (
    <section id="popular-tools" className="scroll-mt-24 border-t border-[#e6e2d8] pt-10">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {t.heading}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t.subheading}</p>
        </div>
        <a href="#tools" className="text-xs font-semibold text-brand-600 hover:underline">
          {t.browseDirectory}
        </a>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {featured.map((route, idx) => {
          const localizedMeta = getLocalizedRouteMeta(route.meta, locale);
          const shortTitle = localizedMeta.shortName;
          const category = detectToolCategory(route);
          const visualKind = detectToolVisualKind(route);
          return (
            <Link
              key={route.path}
              to={localizePath(route.path)}
              style={{ animationDelay: `${idx * 45}ms` }}
              className="ahadex-card ahadex-enter group flex min-w-0 items-center gap-4 rounded-2xl border border-[#e4dfd3]/90 bg-gradient-to-br from-white/92 via-[#fcfbf8]/90 to-[#eef4ff]/88 p-4.5 shadow-xs backdrop-blur-md hover:border-brand-300 hover:from-white hover:to-[#e5efff] hover:shadow-md"
            >
              <ToolVectorIcon kind={visualKind} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <h3 className="font-display text-[15px] font-bold tracking-tight text-slate-900 transition-colors group-hover:text-brand-700">
                    {shortTitle}
                  </h3>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <span className="shrink-0 text-xs font-medium text-slate-600">
                    {getCategoryLabel(category, locale)}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-700">
                  {t.highlights[route.slug] ?? localizedMeta.description}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="inline-block shrink-0 text-sm font-semibold text-slate-600 transition-transform duration-150 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:text-brand-700"
              >
                →
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
