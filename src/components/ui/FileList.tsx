import type { ReactNode } from 'react';
import { useLocale } from '../../i18n/context';
import { COMMON_TRANSLATIONS } from '../../i18n/translations/common';
import { formatBytes } from '../../lib/format-bytes';

export interface FileListItem {
  id: string;
  name: string;
  size: number;
  status?: 'pending' | 'processing' | 'done' | 'error';
  meta?: string;
}

interface FileListProps {
  files: FileListItem[];
  onRemove?: (id: string) => void;
  renderExtra?: (item: FileListItem) => ReactNode;
}

export default function FileList({ files, onRemove, renderExtra }: FileListProps) {
  const { locale } = useLocale();
  const t = COMMON_TRANSLATIONS[locale].fileUi;

  if (files.length === 0) {
    return null;
  }

  return (
    <ul className="divide-y divide-[#e6e2d8] rounded-lg border border-[#e6e2d8] bg-white">
      {files.map((item) => (
        <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-slate-900">{item.name}</p>
            <p className="text-xs text-slate-600">
              {formatBytes(item.size)}
              {item.meta ? ` · ${item.meta}` : ''}
              {item.status ? ` · ${t.statuses[item.status]}` : ''}
            </p>
          </div>
          {renderExtra ? renderExtra(item) : null}
          {onRemove ? (
            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
            >
              {t.remove}
            </button>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
