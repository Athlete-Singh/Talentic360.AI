import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { Phone, X } from 'lucide-react';
import { useI18n } from './i18n/I18nContext';
import { PAGE_TO_PATH, getPageFromPathname, usePageSeo } from './seo/usePageSeo';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CircuitArchitectureBackground from './components/CircuitArchitectureBackground';
import AboutSection from './components/AboutSection';
import StaffingSection from './components/StaffingSection';
import ChatbotMascotButton from './components/ChatbotMascotButton';

// Below-the-fold home sections & modal (code-split)
const ProgramsSection = lazy(() => import('./components/ProgramsSection'));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const PartnersSection = lazy(() => import('./components/PartnersSection'));
const Footer = lazy(() => import('./components/Footer'));
const ProgramModal = lazy(() => import('./components/ProgramModal'));

// Route-level code splitting for all secondary pages
const StaffingPage = lazy(() => import('./components/StaffingPage'));
const IndustriesPage = lazy(() => import('./components/IndustriesPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const HelpCentrePage = lazy(() => import('./components/HelpCentrePage'));
const CandidatePanelPage = lazy(() => import('./components/CandidatePanelPage'));
const ClientPanelPage = lazy(() => import('./components/ClientPanelPage'));
const InsightsPage = lazy(() => import('./components/InsightsPage'));
const CareerPage = lazy(() => import('./components/CareerPage'));
const SolutionsPage = lazy(() => import('./components/SolutionsPage'));
const AboutUsPage = lazy(() => import('./components/AboutUsPage'));
const PortfolioPage = lazy(() => import('./components/PortfolioPage'));
const DirectorPage = lazy(() => import('./components/DirectorPage'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center pt-24 pb-16" aria-busy="true">
      <div className="w-8 h-8 rounded-full border-2 border-[#2c60ea]/30 border-t-[#2c60ea] animate-spin" />
    </div>
  );
}

export default function App() {
  const { isSwitching, t } = useI18n();
  const [selectedModalProgram, setSelectedModalProgram] = useState(null);
  const [activePage, setActivePage] = useState(() => {
    if (typeof window !== 'undefined') {
      return getPageFromPathname(window.location.pathname);
    }
    return 'home';
  });

  usePageSeo(activePage);

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getPageFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const targetPath = PAGE_TO_PATH[activePage];
    if (targetPath && typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({ page: activePage }, '', targetPath);
    }
  }, [activePage]);
  const [helpCategory, setHelpCategory] = useState('All');
  const [insightsTab, setInsightsTab] = useState('blog');
  const [solutionsProgram, setSolutionsProgram] = useState('academic');
  const [solutionsAcademicSubTab, setSolutionsAcademicSubTab] = useState('overview');
  const [quickContactOpen, setQuickContactOpen] = useState(false);

  // Theme state: defaults to 'dark'
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('talentic_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    }
    return 'dark';
  });

  // Apply theme class to <html> element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      root.style.colorScheme = 'light';
    }
    localStorage.setItem('talentic_theme', theme);
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleOpenProgramModal = useCallback((program) => {
    setSelectedModalProgram(program);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedModalProgram(null);
  }, []);

  const handleApplyFromModal = useCallback(() => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenStaffing = useCallback(() => {
    setActivePage('staffing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenIndustries = useCallback(() => {
    setActivePage('industries');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenContact = useCallback(() => {
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenHelp = (category = 'All') => {
    setHelpCategory(category);
    setActivePage('help');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCandidate = () => {
    setActivePage('candidate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenClient = () => {
    setActivePage('client');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInsights = (tab = 'blog') => {
    setInsightsTab(tab);
    setActivePage('insights');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCareer = () => {
    setActivePage('career');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSolutions = (programId = 'academic', academicSubTab = 'overview') => {
    setSolutionsProgram(programId);
    setSolutionsAcademicSubTab(academicSubTab);
    setActivePage('solutions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWhoWeAre = (pageId = 'about') => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMenuNavigate = (target) => {
    if (!target) return;
    if (target.page === 'about' || target.page === 'portfolio' || target.page === 'director') {
      handleOpenWhoWeAre(target.page);
      return;
    }
    if (target.page === 'solutions') {
      handleOpenSolutions();
      return;
    }
    if (target.page === 'candidate') {
      handleOpenCandidate();
      return;
    }
    if (target.page === 'client') {
      handleOpenClient();
      return;
    }
    if (target.page === 'help') {
      handleOpenHelp(target.category || 'All');
      return;
    }
    if (target.page === 'contact') {
      handleOpenContact();
      return;
    }
    if (target.page === 'staffing') {
      handleOpenStaffing();
      return;
    }
    if (target.page === 'career') {
      handleOpenCareer();
      return;
    }
    if (target.page === 'industries') {
      handleOpenIndustries();
      return;
    }
    if (target.page === 'home') {
      handleNavigateHome(target.anchor || 'hero');
    }
  };

  const handleNavigateHome = (targetId) => {
    setActivePage('home');
    if (targetId && targetId !== 'hero') {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    if (activePage !== 'home') {
      handleNavigateHome('contact');
      return;
    }
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-clip bg-transparent text-slate-800 dark:text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#2c60ea] focus:text-white focus:text-xs focus:font-bold focus:shadow-lg"
      >
        {t('common.skipToContent', 'Skip to main content')}
      </a>
      
      {/* =========================================================================
          PREVIOUS BACKGROUNDS (Kept commented for future use)
         ========================================================================= */}
      {/* <CyberGeometricBackground theme={theme} /> */}
      {/* <HalftoneWaveBackground theme={theme} /> */}
      {/* <PlexusMeshBackground theme={theme} /> */}

      {/* Moveable Diagonal Circuit Architecture Background (Light & Dark Mode) */}
      <CircuitArchitectureBackground theme={theme} />

      {/* Transparent Sticky Header with Logo, Navigation Tabs & Theme Switcher */}
      <Navbar 
        onOpenContact={handleOpenContact}
        onGetStarted={handleScrollToContact}
        onNavigateTarget={handleMenuNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activePage={activePage}
        onOpenStaffing={handleOpenStaffing}
        onOpenIndustries={handleOpenIndustries}
        onOpenInsights={handleOpenInsights}
        onOpenCareer={handleOpenCareer}
        onOpenSolutions={handleOpenSolutions}
        onOpenWhoWeAre={handleOpenWhoWeAre}
        onNavigateHome={handleNavigateHome}
      />

      {/* Main Content Sections or Dedicated Staffing / Industries / Contact / Help Centre Pages */}
      <main
        id="main-content"
        className={`flex-1 transition-opacity duration-200 ${isSwitching ? 'opacity-0' : 'opacity-100'}`}
      >
        <Suspense fallback={<PageFallback />}>
          <div key={activePage} className="page-enter">
        {activePage === 'staffing' ? (
          <StaffingPage 
            onBackHome={() => handleNavigateHome('hero')}
            onApplyCareer={() => handleNavigateHome('contact')}
          />
        ) : activePage === 'industries' ? (
          <IndustriesPage
            onBackHome={() => handleNavigateHome('hero')}
          />
        ) : activePage === 'contact' ? (
          <ContactPage
            onBackHome={() => handleNavigateHome('hero')}
          />
        ) : activePage === 'help' ? (
          <HelpCentrePage
            onBackHome={() => handleNavigateHome('hero')}
            onOpenContact={handleOpenContact}
            onNavigateTarget={handleMenuNavigate}
            initialCategory={helpCategory}
          />
        ) : activePage === 'candidate' ? (
          <CandidatePanelPage
            onBackHome={() => handleNavigateHome('hero')}
            onOpenContact={handleOpenContact}
            onNavigateTarget={handleMenuNavigate}
          />
        ) : activePage === 'client' ? (
          <ClientPanelPage
            onBackHome={() => handleNavigateHome('hero')}
            onOpenContact={handleOpenContact}
            onNavigateTarget={handleMenuNavigate}
          />
        ) : activePage === 'insights' ? (
          <InsightsPage
            initialTab={insightsTab}
            onBackHome={() => handleNavigateHome('hero')}
            onOpenContact={handleOpenContact}
          />
        ) : activePage === 'career' ? (
          <CareerPage
            onBackHome={() => handleNavigateHome('hero')}
          />
        ) : activePage === 'solutions' ? (
          <SolutionsPage
            onBackHome={() => handleNavigateHome('hero')}
            onOpenContact={handleOpenContact}
            initialProgram={solutionsProgram}
            initialAcademicSubTab={solutionsAcademicSubTab}
          />
        ) : activePage === 'about' ? (
          <AboutUsPage
            onBackHome={() => handleNavigateHome('hero')}
            onOpenContact={handleOpenContact}
          />
        ) : activePage === 'portfolio' ? (
          <PortfolioPage
            onBackHome={() => handleNavigateHome('hero')}
            onOpenContact={handleOpenContact}
          />
        ) : activePage === 'director' ? (
          <DirectorPage
            onBackHome={() => handleNavigateHome('hero')}
            onOpenContact={handleOpenContact}
          />
        ) : activePage === 'not-found' ? (
          <NotFoundPage
            onBackHome={() => handleNavigateHome('hero')}
          />
        ) : (
          <>
            {/* 1. Hero Video Banner with pure fonts over full-bleed video */}
            <Hero 
              onGetStarted={handleScrollToContact} 
              onLearnMore={handleOpenStaffing}
              theme={theme}
            />

            {/* 2. About TALENTIC 360.AI LLP & Unique Positioning with Neural Network Model */}
            <AboutSection 
              onExplorePrograms={handleScrollToContact} 
            />

            {/* 2.5 White Collar Staffing Solutions with Photo & Know More redirecting to Staffing Tab */}
            <StaffingSection 
              onKnowMore={handleOpenStaffing} 
              onOpenCareer={handleOpenCareer}
            />

            {/* 3. The 7 Core Programs (Academic, Vocational, Corporate, Government, Post-Graduate, Volunteering, Remote) */}
            <Suspense fallback={<PageFallback />}>
              <ProgramsSection 
                onOpenProgramModal={handleOpenProgramModal}
                onOpenSolutions={handleOpenSolutions}
              />

              {/* 4. Why Choose TALENTIC 360.AI LLP & 3 Verified Metrics (10k+ / 500+ / 95%) */}
              <WhyChooseUs 
                onGetStarted={handleScrollToContact} 
              />

              {/* 5. Get in Touch: Contact Information, Office Hours & Interactive Consultation Form */}
              <ContactSection />

              {/* 6. Strategic Partners & CSR Institutional Donors Video Showcase */}
              <PartnersSection />
            </Suspense>
          </>
        )}
          </div>
        </Suspense>
      </main>

      {/* 6. Footer (with TALENTIC 360.AI LLP title and logo, Quick Links, Programs, Contact, Powered By, Compliance, Copyright) */}
      <Suspense fallback={null}>
        <Footer 
          activePage={activePage}
          onOpenStaffing={handleOpenStaffing}
          onOpenIndustries={handleOpenIndustries}
          onOpenInsights={handleOpenInsights}
          onOpenCareer={handleOpenCareer}
          onOpenContact={handleOpenContact}
          onNavigateHome={handleNavigateHome}
        />
      </Suspense>

      {/* Program Details Modal */}
      {selectedModalProgram && (
        <Suspense fallback={null}>
          <ProgramModal 
            program={selectedModalProgram} 
            onClose={handleCloseModal}
            onApply={handleApplyFromModal}
          />
        </Suspense>
      )}

      {/* Floating Expandable Call & WhatsApp Quick Actions (Aligned vertically above Chatbot) */}
      <div className="fixed bottom-[96px] right-6 z-50 flex flex-col items-center gap-2.5">
        {/* Pop-out Action Items (Phone & WhatsApp) */}
        <div
          className={`flex flex-col items-center gap-2.5 transition-all duration-200 origin-bottom ${
            quickContactOpen
              ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
              : 'opacity-0 translate-y-3 scale-90 pointer-events-none h-0 overflow-hidden'
          }`}
          aria-hidden={!quickContactOpen}
        >
          {/* Calling Button */}
          <a
            href="tel:+917410010521"
            aria-label="Call +91 74100 10521"
            title="Call +91 74100 10521"
            className="group relative flex items-center justify-center"
          >
            <span className="pointer-events-none absolute right-full mr-2.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 shadow-md opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
              +91 74100 10521
            </span>
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-[0_4px_14px_rgba(15,23,42,0.25)] hover:shadow-[0_6px_18px_rgba(15,23,42,0.32)] group-hover:scale-105 transition-all duration-200">
              <Phone className="w-5 h-5 fill-current" />
            </span>
          </a>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/917083509072"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp (+91 70835 09072)"
            title="WhatsApp +91 70835 09072"
            className="group relative flex items-center justify-center"
          >
            <span className="pointer-events-none absolute right-full mr-2.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 shadow-md opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
              WhatsApp
            </span>
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_4px_14px_rgba(15,23,42,0.25)] hover:shadow-[0_6px_18px_rgba(15,23,42,0.32)] group-hover:scale-105 transition-all duration-200">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
            </span>
          </a>
        </div>

        {/* Single Toggle Button */}
        <button
          type="button"
          onClick={() => setQuickContactOpen((prev) => !prev)}
          aria-expanded={quickContactOpen}
          aria-label={quickContactOpen ? 'Close quick contact options' : 'Open Call and WhatsApp options'}
          title="Call & WhatsApp"
          className={`flex items-center justify-center w-14 h-14 rounded-full text-white shadow-[0_6px_18px_rgba(15,23,42,0.28)] hover:shadow-[0_8px_22px_rgba(15,23,42,0.35)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer ${
            quickContactOpen
              ? 'bg-slate-800 dark:bg-slate-700'
              : 'bg-gradient-to-br from-[#2563eb] via-[#3b82f6] to-[#25D366]'
          }`}
        >
          {quickContactOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Phone className="w-5 h-5 fill-current" />
          )}
        </button>
      </div>

      {/* Live-Action Waving Robot Chatbot Mascot Launcher */}
      <ChatbotMascotButton />

    </div>
  );
}
