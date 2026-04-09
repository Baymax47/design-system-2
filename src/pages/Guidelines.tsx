import { motion } from 'framer-motion';
import { STYLE_LIST } from '@/utils/styleData';
import { Link } from 'react-router-dom';

export default function Guidelines() {
  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-display font-bold mb-3">Usage Guidelines</h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-12">
          Best practices for choosing, combining, and implementing design styles.
        </p>
      </motion.div>

      {/* When to use each style */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">When to Use Each Style</h2>
        <div className="space-y-4">
          {STYLE_LIST.map((style, i) => (
            <motion.div key={style.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
              <Link to={`/styles/${style.id}`} className="block">
                <div className="flex gap-4 p-4 rounded-xl border border-[var(--color-border)] hover:border-brand-500/30 transition-all bg-[var(--color-bg)] hover:shadow-md">
                  <span className="text-3xl">{style.icon}</span>
                  <div>
                    <h3 className="font-bold mb-1">{style.name}</h3>
                    <p className="text-sm text-[var(--color-text-secondary)] mb-2">{style.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="text-[10px] px-2 py-0.5 bg-brand-500/10 text-brand-500 rounded-full">Best for: {style.industries.join(', ')}</span>
                      <span className="text-[10px] px-2 py-0.5 bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] rounded-full">{style.complexity} complexity</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Accessibility */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Accessibility Notes</h2>
        <div className="space-y-4">
          {[
            { title: 'Color Contrast', desc: 'All text must meet WCAG AA standards (4.5:1 for normal text, 3:1 for large text). Dark styles like Cyberpunk need extra attention — neon on pure black often passes, but verify with a contrast checker.', severity: 'Critical' },
            { title: 'Keyboard Navigation', desc: 'Every interactive component must be reachable and operable via keyboard. Use tabindex, focus-visible styles, and proper ARIA roles. Glassmorphism focus rings should contrast against blurred backgrounds.', severity: 'Critical' },
            { title: 'Screen Readers', desc: 'Use semantic HTML (button, nav, main). Add aria-label for icon buttons, aria-expanded for dropdowns, and role="switch" for toggles. Content behind decorative effects must be screen-reader accessible.', severity: 'Major' },
            { title: 'Motion Sensitivity', desc: 'Respect prefers-reduced-motion. Disable autoplay animations, reduce parallax, and simplify transitions. Always provide controls for animated content.', severity: 'Major' },
            { title: 'Touch Targets', desc: 'Minimum 44×44px touch targets on mobile. Brutalist and cyberpunk styles with tight spacing need padding adjustments for touch devices.', severity: 'Minor' },
          ].map(item => (
            <div key={item.title} className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold">{item.title}</h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  item.severity === 'Critical' ? 'bg-red-500/10 text-red-500' :
                  item.severity === 'Major' ? 'bg-yellow-500/10 text-yellow-500' :
                  'bg-blue-500/10 text-blue-500'
                }`}>{item.severity}</span>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Combining Styles */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Combining Styles</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-green-500/20 bg-green-500/5">
            <h3 className="font-bold text-green-600 dark:text-green-400 mb-4">✓ Compatible Combinations</h3>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li>• <strong>Glassmorphism + Aurora</strong> — Both use transparency and gradients</li>
              <li>• <strong>Material + Flat</strong> — Share clean geometric principles</li>
              <li>• <strong>Dark Mode + Cyberpunk</strong> — Natural extension of dark aesthetics</li>
              <li>• <strong>Minimalism + Swiss</strong> — Both prioritize clarity and structure</li>
              <li>• <strong>Bento + Neumorphism</strong> — Grid structure with soft tactile elements</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/5">
            <h3 className="font-bold text-red-600 dark:text-red-400 mb-4">✗ Avoid Mixing</h3>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li>• <strong>Brutalism + Glassmorphism</strong> — Conflicting raw vs refined aesthetics</li>
              <li>• <strong>Skeuomorphism + Flat</strong> — Philosophical opposites</li>
              <li>• <strong>Cyberpunk + Organic</strong> — Clashing digital vs natural themes</li>
              <li>• <strong>Retro + Swiss</strong> — Chaotic nostalgia vs mathematical order</li>
              <li>• <strong>Claymorphism + Brutalism</strong> — Soft vs hard contrast is jarring</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Responsive Behavior */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6">Responsive Behavior</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { bp: '320px — Mobile', notes: 'Single column layout. Stack components vertically. Bottom navigation replaces sidebar. Touch-optimized spacing.' },
            { bp: '768px — Tablet', notes: 'Two-column grid. Side drawer navigation. Reduced visual effects for performance. Swipe gestures for navigation.' },
            { bp: '1024px — Desktop', notes: 'Three-column grid with fixed sidebar. Full visual effects and animations. Hover states active. Keyboard shortcuts enabled.' },
            { bp: '1440px — Large', notes: 'Four-column grid. Enhanced spacing. Maximum content width capped for readability. Full interactive playground.' },
          ].map(bp => (
            <div key={bp.bp} className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
              <h3 className="font-bold text-sm font-mono mb-2 text-brand-500">{bp.bp}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">{bp.notes}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Animation Principles */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Animation Principles</h2>
        <div className="space-y-4">
          {[
            { title: 'Purpose', desc: 'Every animation must serve a functional purpose — guiding attention, confirming actions, or showing relationships. Decorative-only animations should be subtle or respect reduced-motion preferences.' },
            { title: 'Duration', desc: 'Micro-interactions: 100–300ms. Page transitions: 200–500ms. Loading states: 500–1500ms cycles. Anything longer than 500ms needs a clear purpose.' },
            { title: 'Easing', desc: 'Use ease-out for entrances, ease-in for exits. Spring physics (stiffness: 300–500, damping: 25–35) for bouncy interactions. Linear only for infinite loops.' },
            { title: 'Performance', desc: 'Animate transform and opacity only. Avoid animating layout properties (width, height, top, left). Use will-change sparingly. GPU-accelerated properties yield 60fps.' },
          ].map(item => (
            <div key={item.title} className="p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
