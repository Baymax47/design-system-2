import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const Home = lazy(() => import('@/pages/Home'));
const StyleGallery = lazy(() => import('@/pages/StyleGallery'));
const StyleDetail = lazy(() => import('@/pages/StyleDetail'));
const Tokens = lazy(() => import('@/pages/Tokens'));
const Playground = lazy(() => import('@/pages/Playground'));
const Guidelines = lazy(() => import('@/pages/Guidelines'));
const Compare = lazy(() => import('@/pages/Compare'));

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-3 border-brand-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-[var(--color-text-secondary)]">Loading...</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] transition-colors">
        <Navbar />
        <main className="pt-16">
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/styles" element={<StyleGallery />} />
              <Route path="/styles/:styleId" element={<StyleDetail />} />
              <Route path="/tokens" element={<Tokens />} />
              <Route path="/playground" element={<Playground />} />
              <Route path="/guidelines" element={<Guidelines />} />
              <Route path="/compare" element={<Compare />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
