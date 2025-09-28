import React, { Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CredibilitySection from './components/CredibilitySection';
import ProblemsSection from './components/ProblemsSection';
import ServicesSection from './components/ServicesSection';
import BindingConsultationSection from './components/BindingConsultationSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import UrgencySection from './components/UrgencySection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import CookieConsentBanner from './components/CookieConsentBanner';
import Breadcrumbs from './components/Breadcrumbs'; // Import Breadcrumbs
import BackToTopButton from './components/BackToTopButton'; // Import BackToTopButton
import LoadingScreen from './components/LoadingScreen'; // Import LoadingScreen

// Import new pages using React.lazy
const InformacjePrawne = React.lazy(() => import('./pages/InformacjePrawne'));
const NotaPrawna = React.lazy(() => import('./pages/NotaPrawna'));
const PolitykaPrywatnosci = React.lazy(() => import('./pages/PolitykaPrywatnosci'));
const RODO = React.lazy(() => import('./pages/RODO'));
const BlogPage = React.lazy(() => import('./pages/BlogPage'));
const BlogPostPage = React.lazy(() => import('./pages/BlogPostPage'));
const CalculadoraRentownosci = React.lazy(() => import('./pages/CalculadoraRentownosci'));

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate content loading
    setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Hide loading screen after 2 seconds
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
            <LoadingScreen isLoading={isLoading} />
            <Helmet>
              <script type="application/ld+json">
                {JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "Organization",
                  "name": "Polska Grupa Konsultingowa",
                  "url": "https://pgkhiszpania.com/",
                  "logo": "https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp",
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+34644106222",
                    "contactType": "customer service",
                    "email": "info@pgkhiszpania.com"
                  }
                })}
              </script>
              <script type="application/ld+json">
                {JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "LocalBusiness",
                  "name": "Polska Grupa Konsultingowa",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Calle Matilde Peñaranda, 27",
                    "addressLocality": "Torrevieja",
                    "addressRegion": "Alicante",
                    "postalCode": "03183",
                    "addressCountry": "ES"
                  },
                  "telephone": "+34644106222",
                  "email": "info@pgkhiszpania.com",
                  "url": "https://pgkhiszpania.com/",
                  "image": "https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp",
                  "priceRange": "€€"
                })}
              </script>
            </Helmet>
            {/* Google Analytics 4 (GA4) Tracking Code */}
            {/* The GA script is now loaded conditionally in CookieConsentBanner.tsx */}
        <div className="bg-white text-pgk-gray font-sans antialiased">
          <Header />
          {/* Conditionally render Breadcrumbs */}
          <LocationBasedBreadcrumbs /> {/* New component to handle conditional rendering */}
          <main>
            <Suspense fallback={<div>Cargando...</div>}> {/* Add Suspense for lazy loaded components */}
              <Routes>
                <Route path="/" element={
                  <>
                    <HeroSection />
                    <CredibilitySection />
                    <ProblemsSection />
                    <ServicesSection />
                    <BindingConsultationSection />
                    <CaseStudiesSection />
                    <UrgencySection />
                    <CtaSection />
                  </>
                } />
                <Route path="/calculadora-rentownosci" element={<CalculadoraRentownosci />} />
                <Route path="/informacje-prawne" element={<InformacjePrawne />} />
                <Route path="/nota-prawna" element={<NotaPrawna />} />
                <Route path="/polityka-prywatnosci" element={<PolitykaPrywatnosci />} />
                <Route path="/rodo" element={<RODO />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<BlogPostPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <CookieConsentBanner />
          <BackToTopButton />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
};

// Helper component to render Breadcrumbs based on location
const LocationBasedBreadcrumbs: React.FC = () => {
  const location = useLocation();
  if (location.pathname === '/' || location.pathname === '/blog') { // Also hide on blog list page
    return null;
  }
  return <Breadcrumbs />;
};

export default App;
