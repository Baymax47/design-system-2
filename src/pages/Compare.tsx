import { useState } from 'react';
import { motion } from 'framer-motion';
import { STYLE_LIST, COMPONENT_LIST } from '@/utils/styleData';
import type { DesignStyle} from '@/types';

import { GlassmorphismComponents } from '@/components/styles/glassmorphism';
import { BrutalismComponents } from '@/components/styles/brutalism';
import { CyberpunkComponents } from '@/components/styles/cyberpunk';
import { MinimalismComponents } from '@/components/styles/minimalism';
import { NeumorphismComponents } from '@/components/styles/neumorphism';
import { MaterialComponents } from '@/components/styles/material';
import { SkeuomorphismComponents } from '@/components/styles/skeuomorphism';
import { FlatComponents } from '@/components/styles/flat';
import { DarkModeComponents } from '@/components/styles/dark-mode';
import { ClaymorphismComponents } from '@/components/styles/claymorphism';
import { AuroraComponents } from '@/components/styles/aurora';
import { SwissComponents } from '@/components/styles/swiss';
import { RetroComponents } from '@/components/styles/retro';
import { OrganicComponents } from '@/components/styles/organic';
import { BentoComponents } from '@/components/styles/bento';

type ComponentMap = Record<string, { Component: React.ComponentType; name: string }>;
const STYLE_COMPONENTS: Record<string, ComponentMap> = {
  glassmorphism: GlassmorphismComponents,
  brutalism: BrutalismComponents,
  cyberpunk: CyberpunkComponents,
  minimalism: MinimalismComponents,
  neumorphism: NeumorphismComponents,
  material: MaterialComponents,
  skeuomorphism: SkeuomorphismComponents,
  flat: FlatComponents,
  'dark-mode': DarkModeComponents,
  claymorphism: ClaymorphismComponents,
  aurora: AuroraComponents,
  swiss: SwissComponents,
  retro: RetroComponents,
  organic: OrganicComponents,
  bento: BentoComponents,
};

const STYLE_BG: Record<string, string> = {
  glassmorphism: 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500',
  brutalism: 'bg-yellow-50',
  cyberpunk: 'bg-[#0a0a0f]',
  minimalism: 'bg-white',
  neumorphism: 'bg-[#e0e5ec]',
  material: 'bg-gray-100',
  skeuomorphism: 'bg-[#e8e4d9]',
  flat: 'bg-[#ecf0f1]',
  'dark-mode': 'bg-[#0d1117]',
  claymorphism: 'bg-[#faf8f5]',
  aurora: 'bg-black',
  swiss: 'bg-[#f4f4f4]',
  retro: 'bg-[#120458]',
  organic: 'bg-[#fdfcf5]',
  bento: 'bg-[#f5f5f7]',
};

export default function Compare() {
  const [styleA, setStyleA] = useState<DesignStyle>('glassmorphism');
  const [styleB, setStyleB] = useState<DesignStyle>('brutalism');
  const [selectedComp, setSelectedComp] = useState('primary-button');

  const compsA = STYLE_COMPONENTS[styleA];
  const compsB = STYLE_COMPONENTS[styleB];
  const compA = compsA?.[selectedComp];
  const compB = compsB?.[selectedComp];

  const completeStyles = STYLE_LIST.filter(s => s.isComplete);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-display font-bold mb-3">Compare Styles</h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-8">
          View the same component rendered in two different design styles side by side.
        </p>
      </motion.div>

      {/* Controls */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div>
          <label className="block text-sm font-medium mb-2">Style A</label>
          <select value={styleA} onChange={e => setStyleA(e.target.value as DesignStyle)}
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] outline-none focus:ring-2 focus:ring-brand-500/30">
            {completeStyles.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Component</label>
          <select value={selectedComp} onChange={e => setSelectedComp(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] outline-none focus:ring-2 focus:ring-brand-500/30">
            {COMPONENT_LIST.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Style B</label>
          <select value={styleB} onChange={e => setStyleB(e.target.value as DesignStyle)}
            className="w-full px-4 py-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] outline-none focus:ring-2 focus:ring-brand-500/30">
            {completeStyles.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
          </select>
        </div>
      </div>

      {/* Side-by-side comparison */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-bold mb-3">{STYLE_LIST.find(s => s.id === styleA)?.icon} {STYLE_LIST.find(s => s.id === styleA)?.name}</h3>
          <div className={`${STYLE_BG[styleA] || 'bg-[var(--color-bg-secondary)]'} rounded-2xl p-8 min-h-[200px]`}>
            {compA ? <compA.Component /> : <p className="text-center opacity-50">Not available</p>}
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-3">{STYLE_LIST.find(s => s.id === styleB)?.icon} {STYLE_LIST.find(s => s.id === styleB)?.name}</h3>
          <div className={`${STYLE_BG[styleB] || 'bg-[var(--color-bg-secondary)]'} rounded-2xl p-8 min-h-[200px]`}>
            {compB ? <compB.Component /> : <p className="text-center opacity-50">Not available</p>}
          </div>
        </div>
      </div>

      {/* All components comparison */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Full Component Comparison</h2>
        <div className="space-y-6">
          {COMPONENT_LIST.slice(0, 10).map(comp => {
            const a = compsA?.[comp.id];
            const b = compsB?.[comp.id];
            return (
              <motion.div key={comp.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="border border-[var(--color-border)] rounded-2xl">
                <div className="px-4 py-3 bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)] rounded-t-2xl">
                  <h4 className="font-bold">{comp.name}</h4>
                </div>
                <div className="grid md:grid-cols-2 divide-x divide-[var(--color-border)]">
                  <div className={`${STYLE_BG[styleA] || 'bg-[var(--color-bg)]'} p-6`}>
                    {a ? <a.Component /> : <p className="text-center text-sm opacity-40">Coming soon</p>}
                  </div>
                  <div className={`${STYLE_BG[styleB] || 'bg-[var(--color-bg)]'} p-6`}>
                    {b ? <b.Component /> : <p className="text-center text-sm opacity-40">Coming soon</p>}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
