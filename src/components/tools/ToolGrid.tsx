import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import type { AppRoute } from '../../router/route-types';
import ToolCard from './ToolCard';

interface ToolGridProps {
  routes: AppRoute[];
  variant?: 'default' | 'compact';
  emptyMessage?: string;
  onResetFilters?: () => void;
  isFavorite?: (path: string) => boolean;
  onToggleFavorite?: (path: string) => void;
}

export default function ToolGrid({
  routes,
  variant = 'default',
  emptyMessage,
  onResetFilters,
  isFavorite,
  onToggleFavorite,
}: ToolGridProps) {
  const { locale } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].toolsUi;

  if (routes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
        <p className="text-sm text-slate-600">{emptyMessage ?? t.defaultEmptyMessage}</p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            {t.resetSearchFilters}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
      {routes.map((route) => (
        <ToolCard
          key={route.path}
          route={route}
          variant={variant}
          isFavorite={isFavorite ? isFavorite(route.path) : false}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
