import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';

interface ToolSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function ToolSearch({ value, onChange, placeholder }: ToolSearchProps) {
  const { locale } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].toolsUi;

  return (
    <div className="relative w-full">
      <span className="pointer-events-none absolute inset-y-0 start-0 z-10 flex items-center ps-3.5 text-slate-600">
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
          />
        </svg>
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? t.searchPlaceholder}
        aria-label={t.searchAria}
        className="h-11 w-full rounded-xl border border-[#d5cfc2] bg-white/90 ps-10 pe-10 text-sm text-slate-900 placeholder:text-slate-500 shadow-2xs backdrop-blur-sm focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-600/15"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={t.clearSearchAria}
          className="absolute inset-y-0 end-0 flex items-center pe-3 text-slate-600 hover:text-slate-900"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
