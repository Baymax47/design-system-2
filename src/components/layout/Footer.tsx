import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)] mt-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">DS</span>
              </div>
              <span className="font-display font-bold text-lg">DesignSystem</span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-sm">
              A comprehensive design system with 15 styles, 450+ components, and Figma token sync.
              Built with React, TypeScript, and Framer Motion.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li><a href="/tokens" className="hover:text-brand-500 transition-colors">Design Tokens</a></li>
              <li><a href="/guidelines" className="hover:text-brand-500 transition-colors">Guidelines</a></li>
              <li><a href="/playground" className="hover:text-brand-500 transition-colors">Playground</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Links</h4>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li><a href="https://github.com" className="hover:text-brand-500 transition-colors">GitHub</a></li>
              <li><a href="https://www.figma.com" className="hover:text-brand-500 transition-colors">Figma</a></li>
              <li><a href="/compare" className="hover:text-brand-500 transition-colors">Compare Styles</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--color-border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-text-secondary)]">
            © {new Date().getFullYear()} DesignSystem. All rights reserved.
          </p>
          <p className="text-xs text-[var(--color-text-secondary)] flex items-center gap-1">
            Made with <Heart size={12} className="text-red-500 fill-red-500" /> and React
          </p>
        </div>
      </div>
    </footer>
  );
}
