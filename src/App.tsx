import React, { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { EnquiryModalProvider } from './context/EnquiryModalContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ContactBar } from './components/ContactBar';
import { LangModal } from './components/LangModal';
import { EnquiryModal } from './components/EnquiryModal';
import { LoadingFallback } from './components/LoadingFallback';
import { usePageMeta } from './utils/usePageMeta';
import { useSectionReveals } from './utils/useSectionReveals';

// Lazy loaded route components for optimal performance & smooth page transitions
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const AreaPage = lazy(() => import('./pages/AreaPage').then(m => ({ default: m.AreaPage })));
const FAQPage = lazy(() => import('./pages/FAQPage').then(m => ({ default: m.FAQPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const VinodSchedulesPage = lazy(() => import('./pages/VinodSchedulesPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const AppEffects: React.FC = () => {
  const { pathname, hash } = useLocation();
  usePageMeta();
  useSectionReveals();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          <EnquiryModalProvider>
            <BrowserRouter>
              <AppEffects />
              <Header />
              <ContactBar />
              <LangModal />
              <EnquiryModal />
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/index.html" element={<HomePage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/services.html" element={<ServicesPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/about.html" element={<AboutPage />} />
                  <Route path="/area" element={<AreaPage />} />
                  <Route path="/area.html" element={<AreaPage />} />
                  <Route path="/faq" element={<FAQPage />} />
                  <Route path="/faq.html" element={<FAQPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/contact.html" element={<ContactPage />} />
                  <Route path="/admin" element={<VinodSchedulesPage />} />
                  <Route path="/admin.html" element={<VinodSchedulesPage />} />
                  <Route path="/schedules" element={<VinodSchedulesPage />} />
                  <Route path="/schedules.html" element={<VinodSchedulesPage />} />
                  <Route path="/vinod-schedules" element={<VinodSchedulesPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
              <Footer />
            </BrowserRouter>
          </EnquiryModalProvider>
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
};

export default App;
