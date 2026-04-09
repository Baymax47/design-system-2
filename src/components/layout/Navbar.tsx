import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Moon, Sun, Menu, X, ChevronDown, Command, ExternalLink } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useSearch } from '@/hooks/useSearch';
import { STYLE_LIST } from '@/utils/styleData';

export default function Navbar() {
  const { isDark, toggle } = useTheme();
  const { query, setQuery, results, clearSearch } = useSearch();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isStyleDropdown, setIsStyleDropdown] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // CMD+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
        setTimeout(() => searchRef.current?.focus(), 100);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        clearSearch();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [clearSearch]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsStyleDropdown(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/styles', label: 'Styles', hasDropdown: true },
    { to: '/tokens', label: 'Tokens' },
    { to: '/playground', label: 'Playground' },
    { to: '/guidelines', label: 'Guidelines' },
    { to: '/compare', label: 'Compare' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-xl">
        <div className="h-full max-w-[1600px] mx-auto px-4 lg:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">DS</span>
            </div>
            <span className="font-display font-bold text-lg hidden sm:block">
              Design<span className="text-brand-500">System</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <div key={link.to} className="relative">
                {link.hasDropdown ? (
                  <button
                    onClick={() => setIsStyleDropdown(!isStyleDropdown)}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname.startsWith('/styles')
                        ? 'text-brand-500 bg-brand-500/10'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${isStyleDropdown ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    to={link.to}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === link.to
                        ? 'text-brand-500 bg-brand-500/10'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}

                {/* Style dropdown */}
                <AnimatePresence>
                  {link.hasDropdown && isStyleDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-72 py-2 bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl shadow-xl z-50"
                    >
                      <Link
                        to="/styles"
                        className="block px-4 py-2 text-sm font-medium text-brand-500 hover:bg-brand-500/5"
                        onClick={() => setIsStyleDropdown(false)}
                      >
                        View All Styles →
                      </Link>
                      <div className="h-px bg-[var(--color-border)] my-1" />
                      <div className="max-h-80 overflow-y-auto">
                        {STYLE_LIST.map(style => (
                          <Link
                            key={style.id}
                            to={`/styles/${style.id}`}
                            className="flex items-center gap-3 px-4 py-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                            onClick={() => setIsStyleDropdown(false)}
                          >
                            <span className="text-lg">{style.icon}</span>
                            <div>
                              <div className="text-sm font-medium">{style.name}</div>
                              <div className="text-xs text-[var(--color-text-secondary)]">{style.era}</div>
                            </div>
                            {style.isComplete && (
                              <span className="ml-auto text-[10px] px-1.5 py-0.5 bg-green-500/10 text-green-500 rounded-full font-medium">
                                Complete
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right section */}
          <div className="flex items-center gap-2">
            {/* Search trigger */}
            <button
              onClick={() => { setIsSearchOpen(true); setTimeout(() => searchRef.current?.focus(), 100); }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] hover:border-brand-500/50 transition-colors"
              aria-label="Search components"
            >
              <Search size={14} />
              <span className="hidden md:inline">Search...</span>
              <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/5 text-[10px] font-mono">
                <Command size={10} />K
              </kbd>
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggle}
              className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <motion.div
                key={isDark ? 'dark' : 'light'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </motion.div>
            </button>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors hidden sm:flex"
              aria-label="GitHub repository"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors lg:hidden"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Search overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-[15vh]"
            onClick={() => { setIsSearchOpen(false); clearSearch(); }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="w-full max-w-lg mx-4 bg-[var(--color-bg)] rounded-2xl shadow-2xl border border-[var(--color-border)] overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--color-border)]">
                <Search size={18} className="text-[var(--color-text-secondary)]" />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search styles, components..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-[var(--color-text)] placeholder:text-[var(--color-text-secondary)]"
                  autoFocus
                />
                <kbd className="px-2 py-1 rounded bg-black/5 dark:bg-white/5 text-[10px] font-mono text-[var(--color-text-secondary)]">
                  ESC
                </kbd>
              </div>
              {results.length > 0 && (
                <div className="max-h-80 overflow-y-auto py-2">
                  {results.map((r, i) => (
                    <button
                      key={i}
                      onClick={() => { navigate(r.path); setIsSearchOpen(false); clearSearch(); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-black/5 dark:hover:bg-white/5 text-left transition-colors"
                    >
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        r.type === 'style' ? 'bg-purple-500/10 text-purple-500' : 'bg-brand-500/10 text-brand-500'
                      }`}>
                        {r.type}
                      </span>
                      <span className="text-sm">{r.label}</span>
                    </button>
                  ))}
                </div>
              )}
              {query.length >= 2 && results.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-[var(--color-text-secondary)]">
                  No results found for "{query}"
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-16 left-0 bottom-0 w-72 z-40 bg-[var(--color-bg)] border-r border-[var(--color-border)] shadow-xl overflow-y-auto lg:hidden"
          >
            <div className="p-4 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.to
                      ? 'text-brand-500 bg-brand-500/10'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-[var(--color-border)] my-3" />
              <p className="px-4 text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2">
                Styles
              </p>
              {STYLE_LIST.map(style => (
                <Link
                  key={style.id}
                  to={`/styles/${style.id}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                >
                  <span>{style.icon}</span>
                  <span>{style.name}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for dropdown */}
      {isStyleDropdown && (
        <div className="fixed inset-0 z-40" onClick={() => setIsStyleDropdown(false)} />
      )}
    </>
  );
}
