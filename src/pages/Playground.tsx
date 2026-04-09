import { useState } from 'react';
import { motion } from 'framer-motion';
import { STYLE_LIST, COMPONENT_LIST } from '@/utils/styleData';

import { GlassmorphismComponents } from '@/components/styles/glassmorphism';
import { BrutalismComponents } from '@/components/styles/brutalism';
import { CyberpunkComponents } from '@/components/styles/cyberpunk';

type ComponentMap = Record<string, { Component: React.ComponentType; name: string }>;
const STYLE_COMPONENTS: Record<string, ComponentMap> = {
  glassmorphism: GlassmorphismComponents,
  brutalism: BrutalismComponents,
  cyberpunk: CyberpunkComponents,
};

const STYLE_BG: Record<string, string> = {
  glassmorphism: 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500',
  brutalism: 'bg-yellow-50',
  cyberpunk: 'bg-[#0a0a0f]',
};

export default function Playground() {
  const [selectedStyle, setSelectedStyle] = useState('glassmorphism');
  const [selectedComponents, setSelectedComponents] = useState<string[]>(['primary-button', 'card', 'text-input']);
  const [cols, setCols] = useState(2);

  const comps = STYLE_COMPONENTS[selectedStyle];
  const completeStyles = STYLE_LIST.filter(s => s.isComplete);

  const toggleComponent = (id: string) => {
    setSelectedComponents(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-display font-bold mb-3">Playground</h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-8">
          Mix and match components from different styles. Customize the layout in real-time.
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar controls */}
        <div className="w-full lg:w-72 shrink-0 space-y-6">
          {/* Style selector */}
          <div className="p-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            <h3 className="font-bold text-sm mb-3">Select Style</h3>
            <div className="space-y-1">
              {completeStyles.map(s => (
                <button key={s.id} onClick={() => setSelectedStyle(s.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors ${selectedStyle === s.id ? 'bg-brand-500/10 text-brand-500 font-medium' : 'text-[var(--color-text-secondary)] hover:bg-black/5 dark:hover:bg-white/5'}`}>
                  <span>{s.icon}</span>{s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Component picker */}
          <div className="p-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            <h3 className="font-bold text-sm mb-3">Add Components</h3>
            <div className="space-y-1 max-h-60 overflow-y-auto">
              {COMPONENT_LIST.map(c => (
                <label key={c.id} className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer">
                  <input type="checkbox" checked={selectedComponents.includes(c.id)} onChange={() => toggleComponent(c.id)} className="accent-brand-500 rounded" />
                  <span className="text-sm">{c.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Layout controls */}
          <div className="p-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            <h3 className="font-bold text-sm mb-3">Grid Columns</h3>
            <div className="flex gap-2">
              {[1, 2, 3].map(n => (
                <button key={n} onClick={() => setCols(n)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${cols === n ? 'bg-brand-500 text-white' : 'bg-[var(--color-bg)] border border-[var(--color-border)]'}`}>
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1">
          <div className={`${STYLE_BG[selectedStyle] || 'bg-[var(--color-bg-secondary)]'} rounded-2xl p-6 min-h-[600px]`}>
            <div className={`grid gap-6`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
              {selectedComponents.map(compId => {
                const comp = comps?.[compId];
                const meta = COMPONENT_LIST.find(c => c.id === compId);
                return (
                  <motion.div key={compId} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className="relative group">
                    {comp ? (
                      <div>
                        <p className="text-xs font-mono mb-2 opacity-50">{meta?.name}</p>
                        <comp.Component />
                      </div>
                    ) : (
                      <div className="p-8 border border-dashed border-white/20 rounded-xl text-center">
                        <p className="text-sm opacity-50">{meta?.name}</p>
                        <p className="text-xs opacity-30">Not available in this style</p>
                      </div>
                    )}
                    <button onClick={() => toggleComponent(compId)}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      ×
                    </button>
                  </motion.div>
                );
              })}
            </div>
            {selectedComponents.length === 0 && (
              <div className="flex items-center justify-center h-96 text-[var(--color-text-secondary)]">
                <p>Select components from the sidebar to start building</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
