import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { STYLE_LIST, COMPONENT_LIST } from '@/utils/styleData';
import type { DesignStyle } from '@/types';

interface SidebarProps {
  currentStyle?: DesignStyle;
}

export default function Sidebar({ currentStyle }: SidebarProps) {
  const location = useLocation();

  const componentCategories = [...new Set(COMPONENT_LIST.map(c => c.category))];

  return (
    <aside className="hidden xl:block fixed left-0 top-16 bottom-0 w-64 border-r border-[var(--color-border)] bg-[var(--color-bg)] overflow-y-auto z-30">
      <div className="p-4 space-y-6">
        {/* Styles list */}
        <div>
          <h3 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 px-2">
            Styles
          </h3>
          <div className="space-y-0.5">
            {STYLE_LIST.map(style => {
              const isActive = location.pathname === `/styles/${style.id}`;
              return (
                <Link
                  key={style.id}
                  to={`/styles/${style.id}`}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                    isActive
                      ? 'bg-brand-500/10 text-brand-500 font-medium'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="text-base">{style.icon}</span>
                  <span className="truncate">{style.name}</span>
                  {style.isComplete && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-green-500" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Components list (when on a style page) */}
        {currentStyle && (
          <div>
            <h3 className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 px-2">
              Components
            </h3>
            {componentCategories.map(cat => (
              <div key={cat} className="mb-3">
                <p className="text-[11px] font-medium text-[var(--color-text-secondary)] px-3 mb-1 uppercase tracking-wide opacity-60">
                  {cat}
                </p>
                {COMPONENT_LIST.filter(c => c.category === cat).map(comp => (
                  <a
                    key={comp.id}
                    href={`#${comp.id}`}
                    className="block px-3 py-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors truncate"
                  >
                    {comp.name}
                  </a>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Token sync status */}
        <div className="px-3 py-3 rounded-xl bg-green-500/5 border border-green-500/10">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-green-600 dark:text-green-400">Tokens Synced</span>
          </div>
          <p className="text-[11px] text-[var(--color-text-secondary)]">
            15 style tokens loaded
          </p>
        </div>
      </div>
    </aside>
  );
}
