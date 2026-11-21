import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollToTopButton from './components/common/ScrollToTopButton';
import FestivalCountdown from './components/features/FestivalCountdown';
import Home from './pages/Home';
import { safeStorage } from './utils/helpers';

const SplashScreen = lazy(() => import('./components/features/SplashScreen'));
const Events = lazy(() => import('./pages/Events'));
const Committee = lazy(() => import('./pages/Committee'));
const Pooja = lazy(() => import('./pages/Pooja'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  return (
    <div
      className="page-loading-fallback d-flex justify-content-center align-items-center"
      role="status"
      aria-label="Loading page"
    >
      <div className="spinner-border text-warning">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.location.pathname !== '/') return false;

    // Do not show splash screen if client prefers reduced motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }

    return !safeStorage.get('temple_splash_seen', null, true);
  });

  // Stable reference: an inline function would reset the splash timers on every App re-render
  const handleSplashFinish = useCallback(() => {
    safeStorage.set('temple_splash_seen', 'true', true);
    setShowSplash(false);
  }, []);

  return (
    <>
      {showSplash && (
        <Suspense fallback={null}>
          <SplashScreen onFinish={handleSplashFinish} />
        </Suspense>
      )}

      <div className="app-container">
        <ScrollToTop />

        <Navbar />

        <main className="app-main">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<Events />} />
              <Route path="/committee" element={<Committee />} />
              <Route path="/pooja" element={<Pooja />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />

        <FestivalCountdown />

        <ScrollToTopButton />
      </div>
    </>
  );
}