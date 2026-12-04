import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ScrollToTopButton from './components/common/ScrollToTopButton';
import FestivalCountdown from './components/features/FestivalCountdown';
import Home from './pages/Home';
import Events from './pages/Events';
import Committee from './pages/Committee';
import Pooja from './pages/Pooja';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { safeStorage } from './utils/helpers';

const SplashScreen = lazy(() => import('./components/features/SplashScreen'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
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
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/committee" element={<Committee />} />
            <Route path="/pooja" element={<Pooja />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          </Routes>
        </main>

        <Footer />

        <FestivalCountdown />

        <ScrollToTopButton />
      </div>
    </>
  );
}