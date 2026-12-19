import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';
import { sortRoutesWithFavorites, useFavoriteTools } from '../../lib/favorites';
import { toolRoutes } from '../../router/route-registry';
import ToolCard from '../tools/ToolCard';

interface RelatedToolsProps {
  currentPath?: string;
  limit?: number;
}

export default function RelatedTools({ currentPath, limit = 4 }: RelatedToolsProps) {
  const { locale, localizeHref } = useLocale();
  const t = HOME_TRANSLATIONS[locale].relatedTools;
  const { favorites, isFavorite, toggleFavorite } = useFavoriteTools();

  const related = sortRoutesWithFavorites(
    toolRoutes.filter((r) => r.path !== currentPath),
    favorites,
  ).slice(0, limit);

  if (related.length === 0) return null;

  const isToolPage = Boolean(currentPath);
  const viewAllText = t.viewAllTools.replace(/\s*→$/, '');

  return (
    <section aria-label={t.ariaLabel} className="border-t border-white/65 pt-12">
      <div className="ahadex-panel-glass flex flex-col gap-1 rounded-2xl border px-5 py-3.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            {t.heading}
          </h2>
          <p className="mt-1 text-sm text-slate-700">{t.subheading}</p>
        </div>
        {isToolPage && (
          <Link
            to={localizeHref('/#tools')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline"
          >
            <span>{viewAllText}</span>
            <span aria-hidden="true" className="inline-block rtl:rotate-180">
              →
            </span>
          </Link>
        )}
      </div>

      <div
        className={`mt-6 grid grid-cols-2 gap-3 sm:gap-5 ${
          isToolPage ? 'lg:grid-cols-4' : 'sm:grid-cols-2'
        }`}
      >
        {related.map((route) => (
          <ToolCard
            key={route.path}
            route={route}
            variant={isToolPage ? 'compact' : 'default'}
            isFavorite={isFavorite(route.path)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}
