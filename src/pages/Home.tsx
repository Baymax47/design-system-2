import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Layers, Code2, Palette, Sparkles, Zap, Box } from 'lucide-react';
import { STYLE_LIST, COMPONENT_LIST } from '@/utils/styleData';

const HERO_STYLES = STYLE_LIST.filter(s => s.isComplete);

export default function Home() {
  const [activeStyleIdx, setActiveStyleIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStyleIdx(prev => (prev + 1) % STYLE_LIST.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const activeStyle = STYLE_LIST[activeStyleIdx];

  const stats = [
    { icon: <Palette size={24} />, value: '15', label: 'Design Styles', color: 'from-violet-500 to-purple-600' },
    { icon: <Box size={24} />, value: '450+', label: 'Components', color: 'from-blue-500 to-cyan-500' },
    { icon: <Code2 size={24} />, value: '3', label: 'Code Formats', color: 'from-emerald-500 to-green-500' },
    { icon: <Zap size={24} />, value: '100%', label: 'Interactive', color: 'from-orange-500 to-red-500' },
  ];

  const featured = STYLE_LIST.filter(s => s.isComplete).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-mesh opacity-30 dark:opacity-20" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

        <div className="relative max-w-7xl mx-auto px-4 lg:px-6 pt-20 pb-24 lg:pt-32 lg:pb-36">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-500 text-sm font-medium mb-6"
            >
              <Sparkles size={14} />
              15 Design Styles • 450+ Components
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-tight mb-6"
            >
              The Ultimate{' '}
              <span className="gradient-text">Design System</span>{' '}
              Reference
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-10"
            >
              Explore 15 distinct design styles with 30 fully interactive components each.
              Copy-ready code in HTML, React, and TypeScript.
            </motion.p>

            {/* Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-xl mx-auto mb-8"
            >
              <div className="relative group">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)] group-focus-within:text-brand-500 transition-colors z-10" />
                <input
                  type="text"
                  placeholder="Search components, styles, tokens..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-lg
                    focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500/50
                    shadow-lg shadow-black/5 dark:shadow-black/20 transition-all"
                />
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                to="/styles"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 transition-all hover:shadow-lg hover:shadow-brand-500/25 active:scale-[0.98]"
              >
                Explore Styles
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/tokens"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-[var(--color-border)] text-[var(--color-text)] font-semibold hover:border-brand-500/50 hover:bg-brand-500/5 transition-all active:scale-[0.98]"
              >
                <Layers size={18} />
                View Tokens
              </Link>
            </motion.div>
          </div>

          {/* Animated style cycling */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <div className="text-center mb-4">
              <p className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] font-medium mb-3">Now Previewing</p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStyle.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center justify-center gap-2"
                >
                  <span className="text-2xl">{activeStyle.icon}</span>
                  <span className="text-xl font-display font-bold">{activeStyle.name}</span>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex justify-center gap-1.5 mb-6">
              {STYLE_LIST.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActiveStyleIdx(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeStyleIdx ? 'w-8 bg-brand-500' : 'w-1.5 bg-[var(--color-border)]'
                  }`}
                  aria-label={`Preview ${s.name}`}
                />
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStyle.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`rounded-2xl p-8 ${activeStyle.bgClass} ${activeStyle.textClass} shadow-2xl`}
              >
                <div className="flex flex-wrap gap-3 justify-center">
                  <button className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-transform hover:scale-105 ${
                    activeStyle.id === 'brutalism' ? 'bg-white text-black border-3 border-black shadow-brutal' :
                    activeStyle.id === 'cyberpunk' ? 'bg-transparent text-cyan-400 border border-cyan-400 shadow-cyber' :
                    'bg-white/20 backdrop-blur text-white border border-white/30'
                  }`}>
                    Primary Button
                  </button>
                  <button className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-transform hover:scale-105 ${
                    activeStyle.id === 'brutalism' ? 'bg-red-500 text-white border-3 border-black shadow-brutal' :
                    activeStyle.id === 'cyberpunk' ? 'bg-transparent text-pink-400 border border-pink-400' :
                    'bg-white/10 backdrop-blur text-white/80 border border-white/20'
                  }`}>
                    Secondary
                  </button>
                  <div className={`px-6 py-4 rounded-lg text-sm max-w-xs ${
                    activeStyle.id === 'brutalism' ? 'bg-white text-black border-3 border-black shadow-brutal' :
                    activeStyle.id === 'cyberpunk' ? 'bg-white/5 border border-cyan-500/30' :
                    'bg-white/10 backdrop-blur border border-white/20'
                  }`}>
                    <p className="font-medium mb-1">Sample Card</p>
                    <p className="text-xs opacity-70">This is how cards look in {activeStyle.name}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] hover:border-brand-500/30 transition-all hover:shadow-lg">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4`}>
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-display font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Styles */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Featured Styles</h2>
              <p className="text-[var(--color-text-secondary)]">Fully complete with all 30 interactive components</p>
            </div>
            <Link to="/styles" className="text-brand-500 text-sm font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featured.map((style, i) => (
              <motion.div
                key={style.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/styles/${style.id}`}
                  className="block group"
                >
                  <div className={`rounded-2xl p-8 ${style.bgClass} ${style.textClass} transition-transform group-hover:scale-[1.02] group-hover:shadow-2xl aspect-[4/3] flex flex-col justify-between`}>
                    <div>
                      <span className="text-4xl mb-4 block">{style.icon}</span>
                      <h3 className="text-2xl font-display font-bold mb-2">{style.name}</h3>
                      <p className="text-sm opacity-80 line-clamp-2">{style.description}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <span className="text-xs px-2 py-1 rounded-full bg-white/20 backdrop-blur">{style.era}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-white/20 backdrop-blur">{style.complexity}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-green-500/30 text-green-200">✓ Complete</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All styles preview */}
      <section className="py-16 bg-[var(--color-bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <h2 className="text-3xl font-display font-bold mb-2 text-center">All 15 Design Styles</h2>
          <p className="text-[var(--color-text-secondary)] text-center mb-10">Click any style to explore its components</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {STYLE_LIST.map((style, i) => (
              <motion.div
                key={style.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/styles/${style.id}`}
                  className="block group"
                >
                  <div className={`rounded-xl p-5 ${style.bgClass} ${style.textClass} transition-all group-hover:scale-105 group-hover:shadow-xl aspect-square flex flex-col items-center justify-center text-center`}>
                    <span className="text-3xl mb-2">{style.icon}</span>
                    <span className="text-sm font-bold">{style.name}</span>
                    {style.isComplete ? (
                      <span className="text-[10px] mt-1 opacity-70">30 components</span>
                    ) : (
                      <span className="text-[10px] mt-1 opacity-50">Coming soon</span>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">Ready to build beautiful interfaces?</h2>
          <p className="text-[var(--color-text-secondary)] text-lg mb-8">
            Start exploring components, copy code, and sync with Figma in seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/styles"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-brand-500 text-white font-semibold hover:bg-brand-600 transition-all hover:shadow-lg hover:shadow-brand-500/25"
            >
              Browse Components
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/compare"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-[var(--color-border)] font-semibold hover:border-brand-500/50 transition-all"
            >
              Compare Styles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
