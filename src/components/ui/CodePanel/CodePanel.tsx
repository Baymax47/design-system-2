import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useCopyCode } from '@/hooks/useCopyCode';

interface CodePanelProps {
  html: string;
  jsx: string;
  tsx: string;
  title?: string;
}

type TabId = 'html' | 'jsx' | 'tsx';

const TABS: { id: TabId; label: string; lang: string }[] = [
  { id: 'html', label: 'HTML + CSS', lang: 'html' },
  { id: 'jsx', label: 'React JSX', lang: 'jsx' },
  { id: 'tsx', label: 'TypeScript TSX', lang: 'tsx' },
];

export default function CodePanel({ html, jsx, tsx, title }: CodePanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('tsx');
  const [highlighted, setHighlighted] = useState<Record<TabId, string>>({ html: '', jsx: '', tsx: '' });
  const { copied, copy } = useCopyCode();

  const code: Record<TabId, string> = { html, jsx, tsx };

  useEffect(() => {
    // Use simple pre-formatted display with syntax coloring via CSS
    setHighlighted({
      html: escapeHtml(html),
      jsx: escapeHtml(jsx),
      tsx: escapeHtml(tsx),
    });
  }, [html, jsx, tsx]);

  const handleCopy = useCallback(() => {
    copy(code[activeTab]);
  }, [activeTab, code, copy]);

  return (
    <div className="mt-4 border border-[var(--color-border)] rounded-xl overflow-hidden bg-[var(--color-bg-secondary)] transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        aria-expanded={isOpen}
        aria-label={`${isOpen ? 'Hide' : 'Show'} code for ${title || 'component'}`}
      >
        <span className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)]">
          <Code2 size={16} />
          {isOpen ? 'Hide Code' : 'View Code'}
        </span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--color-border)]">
              {/* Tab bar */}
              <div className="flex items-center justify-between bg-surface-900 dark:bg-surface-950 px-2 border-b border-[var(--color-border)]">
                <div className="flex">
                  {TABS.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2.5 text-xs font-medium transition-colors relative ${
                        activeTab === tab.id
                          ? 'text-brand-500'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                      }`}
                      aria-selected={activeTab === tab.id}
                      role="tab"
                    >
                      {tab.label}
                      {activeTab === tab.id && (
                        <motion.div
                          layoutId={`code-tab-indicator-${title}`}
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                    bg-brand-500/10 text-brand-500 hover:bg-brand-500/20 transition-colors"
                  aria-label="Copy code"
                >
                  {copied ? (
                    <>
                      <Check size={14} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Code block */}
              <div className="relative max-h-96 overflow-auto">
                <pre className="p-4 text-sm font-mono leading-relaxed text-[var(--color-text)] bg-[var(--color-bg)] dark:bg-surface-950">
                  <code dangerouslySetInnerHTML={{ __html: highlighted[activeTab] }} />
                </pre>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
