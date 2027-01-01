import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { prefersReducedMotion } from './lib/utils';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Catalog from './components/Catalog';
import About from './components/About';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import Terms from './components/Terms';
import LandingPage, { landingRoutes } from './components/LandingPage';
import AreaPage, { areaRoutes } from './components/AreaPage';
import AreasPage from './components/AreasPage';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import EnquiryBasket from './components/EnquiryBasket';
import { RouteTracker, CookieNotice } from './components/Tracking';
import { EnquiryListProvider } from './context/EnquiryListContext';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Effects run after the route's DOM is committed, so the target exists here.
    if (hash) {
      const el = document.querySelector(hash);
      if (!el) return;
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <EnquiryListProvider>
          <ScrollToTop />
          <RouteTracker />
          <div className="flex flex-col min-h-screen bg-[var(--bg-color)]">
            <Header />
            <main id="main-content" className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/christmas" element={<Navigate to="/" replace />} />
                <Route path="/areas-we-serve" element={<AreasPage />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                {landingRoutes.map((r) => (
                  <Route key={r.path} path={r.path} element={<LandingPage slug={r.slug} />} />
                ))}
                {areaRoutes.map((r) => (
                  <Route key={r.path} path={r.path} element={<AreaPage slug={r.slug} />} />
                ))}
              </Routes>
            </main>
            <Footer />
            <EnquiryBasket />
            <FloatingWhatsApp />
            <CookieNotice />
          </div>
        </EnquiryListProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
