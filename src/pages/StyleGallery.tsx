import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, Grid3X3, List } from 'lucide-react';
import { STYLE_LIST } from '@/utils/styleData';

const CATEGORIES = ['All', 'Modern', 'Classic', 'Avant-Garde'];
const COMPLEXITIES = ['All', 'Low', 'Medium', 'High'];

export default function StyleGallery() {
  const [category, setCategory] = useState('All');
  const [complexity, setComplexity] = useState('All');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = STYLE_LIST.filter(s => {
    if (category !== 'All' && s.category !== category) return false;
    if (complexity !== 'All' && s.complexity !== complexity) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
      {/* Header */}
      <div className="mb-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold mb-3"
        >
          Style Gallery
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-[var(--color-text-secondary)]"
        >
          Explore 15 unique design styles, each with 30 fully interactive components.
        </motion.p>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap items-center gap-4 mb-8"
      >
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-[var(--color-text-secondary)]" />
          <span className="text-sm font-medium text-[var(--color-text-secondary)]">Category:</span>
          <div className="flex gap-1">
            {CATEGORIES.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  category === c
                    ? 'bg-brand-500 text-white'
                    : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-[var(--color-text-secondary)]">Complexity:</span>
          <div className="flex gap-1">
            {COMPLEXITIES.map(c => (
              <button
                key={c}
                onClick={() => setComplexity(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  complexity === c
                    ? 'bg-brand-500 text-white'
                    : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="ml-auto flex gap-1">
          <button
            onClick={() => setView('grid')}
            className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-brand-500/10 text-brand-500' : 'text-[var(--color-text-secondary)]'}`}
          >
            <Grid3X3 size={16} />
          </button>
          <button
            onClick={() => setView('list')}
            className={`p-2 rounded-lg transition-colors ${view === 'list' ? 'bg-brand-500/10 text-brand-500' : 'text-[var(--color-text-secondary)]'}`}
          >
            <List size={16} />
          </button>
        </div>
      </motion.div>

      <p className="text-sm text-[var(--color-text-secondary)] mb-6">{filtered.length} styles found</p>

      {/* Grid */}
      {view === 'grid' ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((style, i) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={`/styles/${style.id}`} className="block group">
                <div className="rounded-2xl overflow-hidden border border-[var(--color-border)] hover:border-brand-500/30 transition-all hover:shadow-xl">
                  {/* Preview */}
                  <div className={`${style.bgClass} ${style.textClass} p-8 aspect-[16/10] flex flex-col justify-between transition-transform group-hover:scale-[1.02]`}>
                    <span className="text-4xl">{style.icon}</span>
                    <div className="flex gap-2">
                      {style.colors.map((c, ci) => (
                        <div key={ci} className="w-6 h-6 rounded-full border-2 border-white/30" style={{ background: c }} />
                      ))}
                    </div>
                  </div>
                  {/* Info */}
                  <div className="p-5 bg-[var(--color-bg)]">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold">{style.name}</h3>
                      {style.isComplete ? (
                        <span className="text-[10px] px-2 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full font-medium">Complete</span>
                      ) : (
                        <span className="text-[10px] px-2 py-0.5 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 rounded-full font-medium">Preview</span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-3">{style.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]">{style.era}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]">{style.category}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]">{style.complexity}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((style, i) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Link to={`/styles/${style.id}`} className="block group">
                <div className="flex items-center gap-4 p-4 rounded-xl border border-[var(--color-border)] hover:border-brand-500/30 transition-all hover:shadow-md bg-[var(--color-bg)]">
                  <div className={`w-16 h-16 rounded-xl ${style.bgClass} flex items-center justify-center text-2xl shrink-0`}>
                    {style.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold">{style.name}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] truncate">{style.description}</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-xs px-2 py-1 rounded bg-[var(--color-bg-secondary)]">{style.era}</span>
                    <span className="text-xs px-2 py-1 rounded bg-[var(--color-bg-secondary)]">{style.complexity}</span>
                    {style.isComplete && <span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-600">✓</span>}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
