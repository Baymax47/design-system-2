import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Copy, Check, ExternalLink, RefreshCw } from 'lucide-react';
import { useTokens } from '@/tokens/useTokens';
import { exportAsCSS, exportAsSCSS, exportAsJSON } from '@/tokens/tokenExporter';
import { useCopyCode } from '@/hooks/useCopyCode';

export default function Tokens() {
  const { allTokens } = useTokens();
  const { copied, copy } = useCopyCode();
  const [activeExport, setActiveExport] = useState<'json' | 'css' | 'scss'>('json');
  const [activeSection, setActiveSection] = useState('colors');

  const global = allTokens.global;
  const styles = allTokens.styles;

  const handleExport = () => {
    const content = activeExport === 'json' ? exportAsJSON() : activeExport === 'css' ? exportAsCSS() : exportAsSCSS();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tokens.${activeExport === 'json' ? 'json' : activeExport === 'css' ? 'css' : 'scss'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sections = [
    { id: 'colors', label: 'Colors' },
    { id: 'typography', label: 'Typography' },
    { id: 'spacing', label: 'Spacing' },
    { id: 'radius', label: 'Border Radius' },
    { id: 'shadows', label: 'Shadows' },
    { id: 'styles', label: 'Style Tokens' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-display font-bold mb-3">Design Tokens</h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-8">
          Visual representation of all design tokens. Export as JSON, CSS variables, or SCSS. Sync with Figma via Token Studio.
        </p>
      </motion.div>

      {/* Export bar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="flex flex-wrap items-center gap-3 p-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] mb-10">
        <span className="text-sm font-medium mr-2">Export as:</span>
        {(['json', 'css', 'scss'] as const).map(fmt => (
          <button key={fmt} onClick={() => setActiveExport(fmt)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeExport === fmt ? 'bg-brand-500 text-white' : 'bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-brand-500/30'}`}>
            {fmt.toUpperCase()}
          </button>
        ))}
        <button onClick={handleExport} className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors">
          <Download size={14} /> Download
        </button>
        <button onClick={() => copy(activeExport === 'json' ? exportAsJSON() : activeExport === 'css' ? exportAsCSS() : exportAsSCSS())}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--color-border)] text-sm font-medium hover:border-brand-500/30 transition-colors">
          {copied ? <><Check size={14} className="text-green-500" /> Copied!</> : <><Copy size={14} /> Copy</>}
        </button>
      </motion.div>

      {/* Section tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {sections.map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeSection === s.id ? 'bg-brand-500/10 text-brand-500' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'}`}>
            {s.label}
          </button>
        ))}
      </div>

      {/* Colors */}
      {activeSection === 'colors' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-bold mb-6">Global Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Object.entries(global.colors).map(([name, tok]) => (
              <div key={name} className="group cursor-pointer" onClick={() => copy(tok.value)}>
                <div className="h-24 rounded-xl border border-[var(--color-border)] mb-2 transition-transform group-hover:scale-105" style={{ background: tok.value }} />
                <p className="text-sm font-medium truncate">{name}</p>
                <p className="text-xs text-[var(--color-text-secondary)] font-mono">{tok.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Typography */}
      {activeSection === 'typography' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-bold mb-6">Typography Scale</h2>
          <div className="space-y-4">
            {Object.entries(global.typography).filter(([_, t]) => t.type === 'fontSizes').map(([name, tok]) => (
              <div key={name} className="flex items-baseline justify-between p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                <span style={{ fontSize: tok.value }} className="font-medium">The quick brown fox</span>
                <div className="text-right">
                  <p className="text-sm font-mono text-[var(--color-text-secondary)]">{name}</p>
                  <p className="text-xs font-mono opacity-60">{tok.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Spacing */}
      {activeSection === 'spacing' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-bold mb-6">Spacing Scale</h2>
          <div className="space-y-3">
            {Object.entries(global.spacing).filter(([k]) => k !== '0').map(([name, tok]) => (
              <div key={name} className="flex items-center gap-4 p-3 rounded-xl border border-[var(--color-border)]">
                <span className="text-sm font-mono w-12 text-[var(--color-text-secondary)]">{name}</span>
                <div className="h-6 bg-brand-500/20 border border-brand-500/30 rounded" style={{ width: tok.value }} />
                <span className="text-xs font-mono text-[var(--color-text-secondary)]">{tok.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Border Radius */}
      {activeSection === 'radius' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-bold mb-6">Border Radius</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(global.borderRadius).map(([name, tok]) => (
              <div key={name} className="text-center p-4">
                <div className="w-20 h-20 mx-auto bg-brand-500/20 border-2 border-brand-500/30 mb-3" style={{ borderRadius: tok.value }} />
                <p className="text-sm font-medium">{name}</p>
                <p className="text-xs font-mono text-[var(--color-text-secondary)]">{tok.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Shadows */}
      {activeSection === 'shadows' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-bold mb-6">Shadows</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(global.shadows).map(([name, tok]) => (
              <div key={name} className="p-8 rounded-2xl bg-[var(--color-bg)]" style={{ boxShadow: tok.value }}>
                <p className="font-medium mb-1">shadow-{name}</p>
                <p className="text-xs font-mono text-[var(--color-text-secondary)] break-all">{tok.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Style-specific tokens */}
      {activeSection === 'styles' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-2xl font-bold mb-6">Style-Specific Tokens</h2>
          <div className="space-y-8">
            {Object.entries(styles).map(([styleName, tokens]) => (
              <div key={styleName} className="p-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                <h3 className="text-lg font-bold mb-4 capitalize">{styleName.replace(/-/g, ' ')}</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.entries(tokens as Record<string, {value: string; type: string}>).map(([key, tok]) => (
                    <div key={key} className="flex items-center gap-2 p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer" onClick={() => copy(tok.value)}>
                      {tok.type === 'color' && (
                        <div className="w-8 h-8 rounded-lg border border-[var(--color-border)] shrink-0" style={{ background: tok.value }} />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate">{key}</p>
                        <p className="text-[10px] font-mono text-[var(--color-text-secondary)] truncate">{tok.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Figma Sync Guide */}
      <div className="mt-16 p-8 rounded-2xl border border-brand-500/20 bg-brand-500/5">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <RefreshCw size={20} className="text-brand-500" />
          Sync with Figma
        </h2>
        <p className="text-[var(--color-text-secondary)] mb-6">Follow these steps to sync design tokens with Figma using Token Studio:</p>

        <div className="space-y-4">
          {[
            { step: 1, title: 'Install Token Studio', desc: 'Search for "Tokens Studio" in Figma plugins and install it.' },
            { step: 2, title: 'Open Plugin Settings', desc: 'Go to Tokens Studio → Settings → Sync Providers → Add new.' },
            { step: 3, title: 'Select Local File', desc: 'Choose "URL" or "Local" sync method and point to your tokens.json file path.' },
            { step: 4, title: 'Import Tokens', desc: 'Click "Pull from source" to import all design tokens into Figma.' },
            { step: 5, title: 'Apply to Designs', desc: 'Select any frame and apply tokens from the panel. Changes sync automatically.' },
          ].map(s => (
            <div key={s.step} className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-sm font-bold shrink-0">{s.step}</div>
              <div>
                <p className="font-medium">{s.title}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <a href="https://tokens.studio/" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 text-brand-500 text-sm font-medium hover:underline">
          Learn more at Token Studio <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
