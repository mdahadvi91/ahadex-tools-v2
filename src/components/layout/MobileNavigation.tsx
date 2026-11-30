import { useMemo, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { detectToolCategory, detectToolVisualKind, getShortToolName } from '../../lib/tool-display';
import { toolRoutes } from '../../router/route-registry';
import ToolVectorIcon from '../tools/ToolVectorIcon';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const [query, setQuery] = useState('');

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return toolRoutes.filter(
      (r) =>
        getShortToolName(r.meta.title).toLowerCase().includes(q) ||
        r.meta.description.toLowerCase().includes(q) ||
        r.path.toLowerCase().includes(q),
    );
  }, [query]);

  if (!open) return null;

  const imageTools = toolRoutes.filter((r) => detectToolCategory(r) === 'image');
  const pdfTools = toolRoutes.filter((r) => detectToolCategory(r) === 'pdf');
  const documentTools = toolRoutes.filter((r) => detectToolCategory(r) === 'document');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-lg px-3 py-2.5 text-sm font-medium ${
      isActive
        ? 'bg-brand-50 text-brand-700'
        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
    }`;

  return (
    <nav
      id="mobile-menu"
      aria-label="Mobile navigation"
      className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden"
    >
      <div className="mb-3">
        <label htmlFor="mobile-tool-search" className="sr-only">
          Find a tool in menu
        </label>
        <input
          id="mobile-tool-search"
          type="search"
          value={query}
          aria-label="Find a tool in menu"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any tool (e.g., CV, Merge PDF, Resize)..."
          className="w-full rounded-lg border border-slate-300 bg-[#faf8f5] px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-brand-600 focus:bg-white focus:outline-none"
        />
        {query.trim().length > 0 && (
          <div className="mt-2 rounded-lg border border-slate-200 bg-white p-1.5">
            {filteredTools.length === 0 ? (
              <p className="px-2 py-1.5 text-xs text-slate-600">
                No tools matched &ldquo;{query.trim()}&rdquo;.
              </p>
            ) : (
              <div className="flex flex-col gap-1">
                {filteredTools.map((route) => (
                  <Link
                    key={route.path}
                    to={route.path}
                    onClick={() => {
                      setQuery('');
                      onClose();
                    }}
                    className="flex items-center gap-2.5 rounded-md px-2 py-2 text-sm font-medium text-slate-800 hover:bg-brand-50 hover:text-brand-700"
                  >
                    <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                    <span>{getShortToolName(route.meta.title)}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <NavLink to="/" end className={navLinkClass} onClick={onClose}>
          Home
        </NavLink>
        <a
          href="/#tools"
          onClick={onClose}
          className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
        >
          All Tools
        </a>
        <NavLink to="/about/" className={navLinkClass} onClick={onClose}>
          About
        </NavLink>
        <NavLink to="/contact/" className={navLinkClass} onClick={onClose}>
          Contact
        </NavLink>
      </div>

      {imageTools.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <p className="px-2 text-xs font-semibold text-slate-600">Image Tools</p>
          <div className="mt-2 flex flex-col gap-1">
            {imageTools.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-600"
              >
                <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                <span>{getShortToolName(route.meta.title)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {pdfTools.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <p className="px-2 text-xs font-semibold text-slate-600">PDF Tools</p>
          <div className="mt-2 flex flex-col gap-1">
            {pdfTools.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-600"
              >
                <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                <span>{getShortToolName(route.meta.title)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
      {documentTools.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-3">
          <p className="px-2 text-xs font-semibold text-slate-600">CV &amp; Documents</p>
          <div className="mt-2 flex flex-col gap-1">
            {documentTools.map((route) => (
              <Link
                key={route.path}
                to={route.path}
                onClick={onClose}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-brand-600"
              >
                <ToolVectorIcon kind={detectToolVisualKind(route)} size="xs" />
                <span>{getShortToolName(route.meta.title)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
