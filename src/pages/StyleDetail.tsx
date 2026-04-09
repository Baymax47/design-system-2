import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bookmark, BookmarkCheck } from 'lucide-react';
import { STYLE_LIST, COMPONENT_LIST, getStyleMeta } from '@/utils/styleData';
import Sidebar from '@/components/layout/Sidebar';
import CodePanel from '@/components/ui/CodePanel/CodePanel';
import { useBookmarks } from '@/hooks/useBookmarks';
import type { DesignStyle, ComponentName } from '@/types';

// Import complete style component maps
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

// Style-specific wrapper backgrounds
const STYLE_WRAPPER: Record<string, string> = {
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

function generateCodeSnippets(styleName: string, compName: string) {
  return {
    html: `<!-- ${styleName} ${compName} -->\n<div class="${styleName}-${compName.toLowerCase().replace(/\\s+/g, '-')}">\n  <button class="btn-primary">${compName}</button>\n</div>\n\n<style>\n.btn-primary {\n  /* Add ${styleName} styles */\n  padding: 0.75rem 1.5rem;\n  border-radius: 0.5rem;\n  font-weight: 600;\n  transition: all 0.2s;\n}\n</style>`,
    jsx: `import React, { useState } from 'react';\n\nexport function ${compName.replace(/[\\s/]+/g, '')}() {\n  const [active, setActive] = useState(false);\n\n  return (\n    <div className="${styleName}-wrapper">\n      <button\n        className="btn-primary"\n        onClick={() => setActive(!active)}\n      >\n        ${compName}\n      </button>\n    </div>\n  );\n}`,
    tsx: `import React, { useState } from 'react';\n\ninterface ${compName.replace(/[\\s/]+/g, '')}Props {\n  variant?: 'default' | 'outline';\n  disabled?: boolean;\n  onClick?: () => void;\n}\n\nexport function ${compName.replace(/[\\s/]+/g, '')}({\n  variant = 'default',\n  disabled = false,\n  onClick\n}: ${compName.replace(/[\\s/]+/g, '')}Props) {\n  const [active, setActive] = useState(false);\n\n  return (\n    <button\n      className={\`btn-\${variant}\`}\n      disabled={disabled}\n      onClick={() => {\n        setActive(!active);\n        onClick?.();\n      }}\n    >\n      ${compName}\n    </button>\n  );\n}`,
  };
}

export default function StyleDetail() {
  const { styleId } = useParams<{ styleId: string }>();
  const style = getStyleMeta(styleId as DesignStyle);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  if (!style) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Style Not Found</h1>
        <Link to="/styles" className="text-brand-500 hover:underline">← Back to Styles</Link>
      </div>
    );
  }

  const components = STYLE_COMPONENTS[style.id];
  const isComplete = !!components;
  const wrapperBg = STYLE_WRAPPER[style.id] || 'bg-[var(--color-bg-secondary)]';

  const categories = [...new Set(COMPONENT_LIST.map(c => c.category))];

  return (
    <div className="flex">
      <Sidebar currentStyle={style.id} />

      <div className="flex-1 xl:ml-64">
        {/* Hero header */}
        <div className={`${style.bgClass} ${style.textClass} px-4 lg:px-8 py-12 lg:py-20`}>
          <div className="max-w-5xl mx-auto">
            <Link to="/styles" className="inline-flex items-center gap-1 text-sm opacity-70 hover:opacity-100 mb-6">
              <ArrowLeft size={14} />
              Back to Styles
            </Link>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-5xl mb-4 block">{style.icon}</span>
                <h1 className="text-4xl lg:text-5xl font-display font-bold mb-3">{style.name}</h1>
                <p className="text-lg opacity-80 max-w-2xl mb-4">{style.description}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 rounded-full bg-white/20 backdrop-blur">{style.era}</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/20 backdrop-blur">{style.category}</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-white/20 backdrop-blur">{style.complexity} complexity</span>
                  {isComplete && <span className="text-xs px-3 py-1 rounded-full bg-green-500/30">✓ 30 Components</span>}
                </div>
              </div>
              <div className="flex gap-2">
                {style.colors.map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-lg border-2 border-white/30" style={{ background: c }} title={c} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Guidelines */}
        <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="p-6 rounded-2xl border border-green-500/20 bg-green-500/5">
              <h3 className="font-bold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">✓ Do's</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li>• Use consistent {style.name.toLowerCase()} tokens throughout</li>
                <li>• Maintain proper contrast ratios for accessibility</li>
                <li>• Test across multiple screen sizes</li>
                <li>• Combine with appropriate typography</li>
              </ul>
            </div>
            <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5">
              <h3 className="font-bold text-red-600 dark:text-red-400 mb-3 flex items-center gap-2">✗ Don'ts</h3>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                <li>• Don't mix conflicting visual languages</li>
                <li>• Don't sacrifice readability for aesthetics</li>
                <li>• Don't overuse effects and animations</li>
                <li>• Don't ignore keyboard navigation</li>
              </ul>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-display font-bold mb-1">Components</h2>
            <p className="text-[var(--color-text-secondary)]">
              {isComplete ? `All 30 components styled in ${style.name}` : `Components preview for ${style.name} (coming soon)`}
            </p>
          </div>

          {/* Components by category */}
          {categories.map(cat => {
            const catComponents = COMPONENT_LIST.filter(c => c.category === cat);
            return (
              <div key={cat} className="mb-12">
                <h3 className="text-lg font-bold mb-4 text-[var(--color-text-secondary)] uppercase tracking-wider text-sm">{cat}</h3>
                <div className="space-y-8">
                  {catComponents.map((comp, idx) => {
                    const styleComp = components?.[comp.id];
                    const bookmarked = isBookmarked(style.id, comp.id);
                    const code = generateCodeSnippets(style.name, comp.name);

                    return (
                      <motion.section
                        key={comp.id}
                        id={comp.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ delay: idx * 0.02 }}
                        className="scroll-mt-24"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="text-lg font-bold">{comp.name}</h4>
                            <p className="text-sm text-[var(--color-text-secondary)]">{comp.description}</p>
                          </div>
                          <button
                            onClick={() => toggleBookmark(style.id, comp.id)}
                            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                            aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
                          >
                            {bookmarked ? <BookmarkCheck size={18} className="text-brand-500" /> : <Bookmark size={18} className="text-[var(--color-text-secondary)]" />}
                          </button>
                        </div>

                        {/* Component render area */}
                        <div className={`${wrapperBg} rounded-2xl p-6 lg:p-8 min-h-[300px] flex flex-col items-center justify-center`}>
                          {styleComp ? (
                            <styleComp.Component />
                          ) : (
                            <div className="flex items-center justify-center py-12 text-[var(--color-text-secondary)]">
                              <div className="text-center">
                                <span className="text-4xl mb-2 block">🚧</span>
                                <p className="font-medium">Coming Soon</p>
                                <p className="text-sm opacity-60">This component is being built</p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Code panel */}
                        <CodePanel
                          html={code.html}
                          jsx={code.jsx}
                          tsx={code.tsx}
                          title={`${style.name}-${comp.name}`}
                        />
                      </motion.section>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Industries */}
          <div className="mt-16 p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
            <h3 className="font-bold mb-3">Best for Industries</h3>
            <div className="flex flex-wrap gap-2">
              {style.industries.map(ind => (
                <span key={ind} className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-500 text-sm">{ind}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
