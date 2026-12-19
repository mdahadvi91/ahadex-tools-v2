import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/context';
import { HOME_TRANSLATIONS } from '../../i18n/translations/home';
import { detectToolCategory, getLocalizedRouteMeta } from '../../lib/tool-display';
import { toolRoutes } from '../../router/route-registry';

export default function ToolCategories() {
  const { locale, localizePath } = useLocale();
  const t = HOME_TRANSLATIONS[locale].categories;

  const categories = [
    { key: 'image' as const, ...t.items.image },
    { key: 'pdf' as const, ...t.items.pdf },
    { key: 'document' as const, ...t.items.document },
    { key: 'utility' as const, ...t.items.utility },
  ];

  const populatedCategories = categories
    .map((cat) => ({
      ...cat,
      tools: toolRoutes.filter((r) => detectToolCategory(r) === cat.key),
    }))
    .filter((c) => c.tools.length > 0);

  if (populatedCategories.length === 0) return null;

  return (
    <section id="categories" className="scroll-mt-24 border-t border-white/65 pt-12">
      <div className="ahadex-panel-glass inline-block rounded-2xl border px-5 py-3.5">
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          {t.heading}
        </h2>
        <p className="mt-1 text-sm text-slate-700">{t.subheading}</p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {populatedCategories.map((cat) => (
          <div key={cat.key} className="ahadex-panel-glass rounded-2xl border p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-slate-900">{cat.title}</h3>
              <span className="text-xs font-medium text-slate-700 tabular-nums">
                {cat.tools.length} {cat.tools.length === 1 ? t.toolSingular : t.toolPlural}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{cat.description}</p>
            <ul className="mt-4 divide-y divide-slate-200/60 rounded-xl border border-white/70 bg-white/44">
              {cat.tools.map((tool) => (
                <li key={tool.path}>
                  <Link
                    to={localizePath(tool.path)}
                    className="group flex items-center justify-between px-4 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-white/70 hover:text-brand-700"
                  >
                    <span>{getLocalizedRouteMeta(tool.meta, locale).shortName}</span>
                    <span
                      className="inline-block text-slate-600 transition-transform duration-150 rtl:rotate-180 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:text-brand-700"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
