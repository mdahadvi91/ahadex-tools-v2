import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS, interpolateTemplate } from '../../i18n/translations/common';
import { detectToolVisualKind, getLocalizedRouteMeta } from '../../lib/tool-display';
import type { AppRoute } from '../../router/route-types';
import ToolVectorIcon from './ToolVectorIcon';

interface ToolCardProps {
  route: AppRoute;
  variant?: 'default' | 'compact';
  isFavorite?: boolean;
  onToggleFavorite?: (path: string) => void;
}

export default function ToolCard({
  route,
  variant = 'default',
  isFavorite = false,
  onToggleFavorite,
}: ToolCardProps) {
  const { locale, localizePath } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].toolsUi;

  const isCompact = variant === 'compact';
  const localizedMeta = getLocalizedRouteMeta(route.meta, locale);
  const shortTitle = localizedMeta.shortName;
  const visualKind = detectToolVisualKind(route);

  return (
    <div
      data-testid="tool-card"
      data-tool-path={route.path}
      className={`ahadex-card ahadex-enter group relative flex min-w-0 flex-col rounded-2xl border backdrop-blur-md transition-colors ${
        isFavorite
          ? 'border-rose-200/90 bg-gradient-to-br from-white/95 via-rose-50/45 to-[#eff5ff]/90 shadow-sm ring-1 ring-rose-500/10 hover:border-rose-300'
          : 'border-[#e4dfd3]/90 bg-gradient-to-br from-white/92 via-[#fdfcf9]/90 to-[#eef4ff]/88 shadow-xs hover:border-brand-300 hover:to-[#e5efff]'
      } ${isCompact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-6'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <ToolVectorIcon kind={visualKind} size={isCompact ? 'sm' : 'md'} />

        {onToggleFavorite && (
          <button
            type="button"
            data-testid="tool-favorite-btn"
            aria-pressed={isFavorite}
            aria-label={interpolateTemplate(
              isFavorite ? t.removeFavoriteTemplate : t.addFavoriteTemplate,
              { tool: shortTitle },
            )}
            onClick={() => onToggleFavorite(route.path)}
            className={`relative z-20 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-150 ${
              isFavorite
                ? 'border-rose-200 bg-rose-50 text-rose-600 shadow-2xs hover:bg-rose-100'
                : 'border-slate-200/90 bg-white/85 text-slate-600 hover:border-rose-200 hover:bg-rose-50/70 hover:text-rose-600'
            }`}
          >
            <svg
              className={`h-4 w-4 transition-transform duration-150 ${
                isFavorite ? 'scale-110 fill-current' : 'fill-none group-hover:scale-105'
              }`}
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.9}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 20.4l-1.35-1.23C5.4 14.36 2 11.28 2 7.5 2 4.42 4.42 2 7.5 2c1.74 0 3.41.81 4.5 2.09C13.09 2.81 14.76 2 16.5 2 19.58 2 22 4.42 22 7.5c0 3.78-3.4 6.86-8.65 11.68L12 20.4z"
              />
            </svg>
          </button>
        )}
      </div>

      <h3
        className={`mt-3.5 font-display font-bold tracking-tight leading-snug text-slate-900 transition-colors group-hover:text-brand-700 ${
          isCompact ? 'text-sm' : 'text-[15px] sm:text-[17px]'
        }`}
      >
        <Link
          to={localizePath(route.path)}
          className="text-inherit no-underline after:absolute after:inset-0 after:z-10 after:rounded-2xl focus:outline-none"
        >
          {shortTitle}
        </Link>
      </h3>

      <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-700 sm:text-[13.5px]">
        {localizedMeta.description}
      </p>
    </div>
  );
}
