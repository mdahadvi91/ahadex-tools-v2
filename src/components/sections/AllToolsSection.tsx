import { useMemo, useState } from 'react';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS, interpolateTemplate } from '../../i18n/translations/common';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';
import { sortRoutesWithFavorites, useFavoriteTools } from '../../lib/favorites';
import { detectToolCategory, getLocalizedRouteMeta } from '../../lib/tool-display';
import { toolRoutes } from '../../router/route-registry';
import CategoryTabs, { type ToolCategory } from '../tools/CategoryTabs';
import ToolGrid from '../tools/ToolGrid';
import ToolSearch from '../tools/ToolSearch';

export default function AllToolsSection() {
  const { locale } = useLocale();
  const t = HOME_TRANSLATIONS[locale].allTools;
  const toolsUi = COMMON_TRANSLATIONS[locale].toolsUi;

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ToolCategory>('all');
  const { favorites, isFavorite, toggleFavorite } = useFavoriteTools();

  const filteredRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = toolRoutes.filter((route) => {
      const cat = detectToolCategory(route);
      if (category !== 'all' && cat !== category) {
        return false;
      }
      if (!q) return true;
      const localized = getLocalizedRouteMeta(route.meta, locale);
      return (
        localized.shortName.toLowerCase().includes(q) ||
        localized.title.toLowerCase().includes(q) ||
        localized.description.toLowerCase().includes(q) ||
        route.meta.title.toLowerCase().includes(q) ||
        route.meta.description.toLowerCase().includes(q) ||
        route.path.toLowerCase().includes(q)
      );
    });
    return sortRoutesWithFavorites(matched, favorites);
  }, [category, favorites, locale, query]);

  const handleReset = () => {
    setQuery('');
    setCategory('all');
  };

  const localizedCategoryLabel =
    category === 'all'
      ? toolsUi.categoryTabAll
      : category === 'image'
        ? toolsUi.categoryTabImage
        : category === 'pdf'
          ? toolsUi.categoryTabPdf
          : category === 'utility'
            ? toolsUi.categoryTabUtility
            : toolsUi.categoryTabDocument;

  return (
    <section id="tools" className="scroll-mt-24">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="ahadex-panel-glass inline-flex flex-wrap items-baseline justify-center gap-2 rounded-2xl border px-5 py-2.5">
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            {t.heading}
          </h2>
          <span className="text-xs font-medium text-slate-700 tabular-nums">
            {interpolateTemplate(t.countTemplate, {
              filtered: filteredRoutes.length,
              total: toolRoutes.length,
            })}
          </span>
        </div>

        <CategoryTabs active={category} onChange={setCategory} />

        <div className="w-full max-w-lg">
          <ToolSearch value={query} onChange={setQuery} />
        </div>
      </div>

      <div className="mt-6">
        <ToolGrid
          routes={filteredRoutes}
          emptyMessage={interpolateTemplate(t.noMatchTemplate, {
            query: query || localizedCategoryLabel,
          })}
          onResetFilters={handleReset}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
        />
      </div>
    </section>
  );
}
