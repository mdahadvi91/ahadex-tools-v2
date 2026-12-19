import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';

export type ToolCategory = 'all' | 'image' | 'pdf' | 'document' | 'utility';

interface CategoryTabsProps {
  active: ToolCategory;
  onChange: (category: ToolCategory) => void;
}

export default function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  const { locale } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].toolsUi;

  const tabs: { key: ToolCategory; label: string }[] = [
    { key: 'all', label: t.categoryTabAll },
    { key: 'image', label: t.categoryTabImage },
    { key: 'pdf', label: t.categoryTabPdf },
    { key: 'document', label: t.categoryTabDocument },
    { key: 'utility', label: t.categoryTabUtility },
  ];

  return (
    <div
      role="tablist"
      aria-label={t.categoryTabsAria}
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {tabs.map((tab) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.key)}
            className={`ahadex-btn whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              isActive
                ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-brand-700 text-white shadow-sm'
                : 'border border-white/75 bg-white/50 text-slate-900 hover:border-sky-300 hover:bg-white/75 hover:text-brand-700'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
