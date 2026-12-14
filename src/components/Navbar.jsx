import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Menu, 
  X, 
  Globe, 
  ChevronDown, 
  ArrowRight,
  Sun,
  Moon,
  Home,
  Users,
  Lightbulb,
  UserCheck,
  Building2,
  Briefcase,
  TrendingUp,
  Mail,
  ChevronRight
} from 'lucide-react';
import { ContactMegaMenu, MobileContactAccordion } from './ContactMegaMenu';
import { InsightsMegaMenu, MobileInsightsAccordion } from './InsightsMegaMenu';
import { WhoWeAreMegaMenu, MobileWhoWeAreAccordion } from './WhoWeAreMegaMenu';
import { PRIMARY_LANGUAGES, LANGUAGE_GROUPS } from '../data/languageData';
import { useI18n } from '../i18n/I18nContext';

export default function Navbar({ onOpenContact, onGetStarted, onNavigateTarget, theme, onToggleTheme, activePage = 'home', onOpenStaffing, onOpenIndustries, onOpenInsights, onOpenCareer, onOpenSolutions, onOpenWhoWeAre, onNavigateHome }) {
  const { langShort, setLanguage, preloadLanguage, t } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // null | 'whoWeAre' | 'insights' | 'contact' | 'lang'
  const selectedLang = langShort;
  const [openLangGroup, setOpenLangGroup] = useState(null);
  const [activeTab, setActiveTab] = useState('Home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenuTab, setActiveMenuTab] = useState('candidate');
  const [activeInsightsItem, setActiveInsightsItem] = useState('blog');
  const [activeWhoWeAreItem, setActiveWhoWeAreItem] = useState('about');
  const navRef = useRef(null);

  const whoWeAreMenuOpen = openDropdown === 'whoWeAre';
  const insightsMenuOpen = openDropdown === 'insights';
  const contactMenuOpen = openDropdown === 'contact';
  const langDropdownOpen = openDropdown === 'lang';

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  useEffect(() => {
    if (!openDropdown) return;

    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [openDropdown]);

  const handleWhoWeAreKeyDown = (e) => {
    const order = ['about', 'portfolio', 'director'];
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDropdown('whoWeAre');
    } else if (e.key === 'Escape') {
      setOpenDropdown(null);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpenDropdown('whoWeAre');
    } else if (e.key === 'ArrowRight' && whoWeAreMenuOpen) {
      e.preventDefault();
      const idx = order.indexOf(activeWhoWeAreItem);
      setActiveWhoWeAreItem(order[(idx + 1) % order.length]);
    } else if (e.key === 'ArrowLeft' && whoWeAreMenuOpen) {
      e.preventDefault();
      const idx = order.indexOf(activeWhoWeAreItem);
      setActiveWhoWeAreItem(order[(idx - 1 + order.length) % order.length]);
    }
  };

  const handleInsightsKeyDown = (e) => {
    const order = ['blog', 'news', 'gallery'];
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDropdown('insights');
    } else if (e.key === 'Escape') {
      setOpenDropdown(null);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpenDropdown('insights');
    } else if (e.key === 'ArrowRight' && insightsMenuOpen) {
      e.preventDefault();
      const idx = order.indexOf(activeInsightsItem);
      setActiveInsightsItem(order[(idx + 1) % order.length]);
    } else if (e.key === 'ArrowLeft' && insightsMenuOpen) {
      e.preventDefault();
      const idx = order.indexOf(activeInsightsItem);
      setActiveInsightsItem(order[(idx - 1 + order.length) % order.length]);
    }
  };

  const handleContactKeyDown = (e) => {
    const order = ['candidate', 'client', 'help'];
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDropdown('contact');
    } else if (e.key === 'Escape') {
      setOpenDropdown(null);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpenDropdown('contact');
    } else if (e.key === 'ArrowRight' && contactMenuOpen) {
      e.preventDefault();
      const idx = order.indexOf(activeMenuTab);
      setActiveMenuTab(order[(idx + 1) % order.length]);
    } else if (e.key === 'ArrowLeft' && contactMenuOpen) {
      e.preventDefault();
      const idx = order.indexOf(activeMenuTab);
      setActiveMenuTab(order[(idx - 1 + order.length) % order.length]);
    }
  };

  const handleSelectLanguage = (item) => {
    setLanguage(item);
    setOpenDropdown(null);
    setOpenLangGroup(null);
  };

  // Navigation tabs requested by user
  const navTabs = [
    { label: 'Home', i18nKey: 'nav.home', href: '#hero', icon: Home },
    { label: 'Who we are', i18nKey: 'nav.whoWeAre', href: '#who-we-are', icon: Users },
    { label: 'Solutions', i18nKey: 'nav.solutions', href: '#solutions', icon: Lightbulb },
    { label: 'Staffing', i18nKey: 'nav.staffing', href: '#staffing', icon: UserCheck },
    { label: 'Industries', i18nKey: 'nav.industries', href: '#industries', icon: Building2 },
    { label: 'Career', i18nKey: 'nav.career', href: '#career', icon: Briefcase },
    { label: 'Insights', i18nKey: 'nav.insights', href: '#insights', icon: TrendingUp },
    { label: 'Contact us', i18nKey: 'nav.contactUs', href: '#contact', icon: Mail },
  ];

  // Smooth scroll / page navigation handler
  const handleTabClick = (e, href, label) => {
    e.preventDefault();
    setActiveTab(label);
    setOpenDropdown(null);
    setMobileMenuOpen(false);

    if (label === 'Solutions' && onOpenSolutions) {
      onOpenSolutions();
      return;
    }

    if (label === 'Staffing' && onOpenStaffing) {
      onOpenStaffing();
      return;
    }

    if (label === 'Industries' && onOpenIndustries) {
      onOpenIndustries();
      return;
    }

    if (label === 'Career' && onOpenCareer) {
      onOpenCareer();
      return;
    }

    if (label === 'Contact us' && onOpenContact) {
      onOpenContact();
      return;
    }

    if (activePage !== 'home' && onNavigateHome) {
      const targetId = label === 'Contact us' ? 'contact' : href.replace('#', '');
      onNavigateHome(targetId);
      return;
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Detect scroll to handle transparency over video vs blurred glass when scrolled
  useEffect(() => {
    if (activePage === 'about' || activePage === 'portfolio' || activePage === 'director') {
      setActiveTab('Who we are');
    } else if (activePage === 'solutions') {
      setActiveTab('Solutions');
    } else if (activePage === 'staffing') {
      setActiveTab('Staffing');
    } else if (activePage === 'industries') {
      setActiveTab('Industries');
    } else if (activePage === 'insights') {
      setActiveTab('Insights');
    } else if (activePage === 'career') {
      setActiveTab('Career');
    } else if (activePage === 'contact' || activePage === 'help' || activePage === 'candidate' || activePage === 'client') {
      setActiveTab('Contact us');
    } else if (activePage === 'home') {
      setActiveTab('Home');
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);

      if (activePage === 'about' || activePage === 'portfolio' || activePage === 'director') {
        setActiveTab('Who we are');
        return;
      }
      if (activePage === 'solutions') {
        setActiveTab('Solutions');
        return;
      }
      if (activePage === 'staffing') {
        setActiveTab('Staffing');
        return;
      }
      if (activePage === 'industries') {
        setActiveTab('Industries');
        return;
      }
      if (activePage === 'insights') {
        setActiveTab('Insights');
        return;
      }
      if (activePage === 'career') {
        setActiveTab('Career');
        return;
      }
      if (activePage === 'contact' || activePage === 'help' || activePage === 'candidate' || activePage === 'client') {
        setActiveTab('Contact us');
        return;
      }

      setActiveTab('Home');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || activePage !== 'home'
          ? 'bg-white/90 dark:bg-[#04060d]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-purple-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.85)]'
          : 'bg-transparent border-b border-transparent shadow-none'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 gap-2 lg:gap-3">
          
          {/* Brand Logo & Website Title */}
          <a 
            href="#hero" 
            onClick={(e) => handleTabClick(e, '#hero', 'Home')}
            className="flex items-center gap-2 sm:gap-2.5 group shrink-0 mr-1 lg:mr-3"
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center shrink-0">
              <img 
                src="/assets/talentic-logo.png" 
                alt="TALENTIC 360.AI Logo" 
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <span className="font-display font-black tracking-tight text-base sm:text-lg lg:text-[18px] xl:text-xl text-transparent bg-clip-text bg-gradient-to-r from-[#2c60ea] via-[#5945e7] to-[#783cec] shrink-0 whitespace-nowrap">
              TALENTIC 360.AI
            </span>
          </a>

          {/* Centered Desktop Navigation Tabs (Evenly balanced, clear gap from logo) */}
          <div className="hidden lg:flex flex-1 min-w-0 items-center justify-center px-1.5">
            <div 
              className={`max-w-full overflow-x-auto no-scrollbar flex items-center gap-0.5 xl:gap-1 transition-all duration-300 ${
                isScrolled || activePage !== 'home'
                  ? 'bg-slate-100/90 dark:bg-[#090e21]/80 border border-slate-200/90 dark:border-slate-800 px-2 xl:px-3 py-1.5 rounded-full shadow-inner backdrop-blur-md'
                  : 'bg-slate-950/60 border border-white/25 px-2 xl:px-3 py-1.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-md'
              }`}
            >
              {navTabs.map((tab) => {
                const isActive = activeTab === tab.label;
                const solidNav = isScrolled || activePage !== 'home';

                if (tab.label === 'Who we are') {
                  return (
                    <div key={tab.label} className="relative">
                      <button
                        type="button"
                        aria-expanded={whoWeAreMenuOpen}
                        aria-haspopup="true"
                        onClick={() => toggleDropdown('whoWeAre')}
                        onKeyDown={handleWhoWeAreKeyDown}
                        className={`relative inline-flex items-center gap-1 px-1.5 xl:px-2.5 py-1 rounded-full text-xs xl:text-[13px] font-semibold tracking-tight transition-all duration-200 whitespace-nowrap cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                          isActive || whoWeAreMenuOpen
                            ? solidNav
                              ? 'bg-white dark:bg-gradient-to-r dark:from-purple-900/70 dark:to-blue-900/70 text-[#2c60ea] dark:text-purple-200 shadow-sm dark:shadow-[0_0_15px_rgba(168,85,247,0.3)] dark:border dark:border-purple-500/40 font-bold'
                              : 'bg-white/20 text-white border border-white/30 shadow-sm font-bold'
                            : solidNav
                              ? 'text-slate-600 hover:text-slate-900 hover:bg-white/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60'
                              : 'text-white/95 hover:text-white hover:bg-white/15'
                        }`}
                      >
                        <span>{t(tab.i18nKey, tab.label)}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            whoWeAreMenuOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                        />
                        {isActive && (
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-gradient-to-r from-[#2c60ea] to-[#ef4444] rounded-full"></span>
                        )}
                      </button>
                    </div>
                  );
                }

                if (tab.label === 'Insights') {
                  return (
                    <div key={tab.label} className="relative">
                      <button
                        type="button"
                        aria-expanded={insightsMenuOpen}
                        aria-haspopup="true"
                        onClick={() => toggleDropdown('insights')}
                        onKeyDown={handleInsightsKeyDown}
                        className={`relative inline-flex items-center gap-1 px-1.5 xl:px-2.5 py-1 rounded-full text-xs xl:text-[13px] font-semibold tracking-tight transition-all duration-200 whitespace-nowrap cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                          isActive || insightsMenuOpen
                            ? solidNav
                              ? 'bg-white dark:bg-gradient-to-r dark:from-purple-900/70 dark:to-blue-900/70 text-[#2c60ea] dark:text-purple-200 shadow-sm dark:shadow-[0_0_15px_rgba(168,85,247,0.3)] dark:border dark:border-purple-500/40 font-bold'
                              : 'bg-white/20 text-white border border-white/30 shadow-sm font-bold'
                            : solidNav
                              ? 'text-slate-600 hover:text-slate-900 hover:bg-white/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60'
                              : 'text-white/95 hover:text-white hover:bg-white/15'
                        }`}
                      >
                        <span>{t(tab.i18nKey, tab.label)}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            insightsMenuOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                        />
                        {isActive && (
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-gradient-to-r from-[#2c60ea] to-[#ef4444] rounded-full"></span>
                        )}
                      </button>
                    </div>
                  );
                }

              if (tab.label === 'Contact us') {
                  return (
                    <div key={tab.label} className="relative">
                      <button
                        type="button"
                        aria-expanded={contactMenuOpen}
                        aria-haspopup="true"
                        onClick={() => toggleDropdown('contact')}
                        onKeyDown={handleContactKeyDown}
                        className={`relative inline-flex items-center gap-1 px-1.5 xl:px-2.5 py-1 rounded-full text-xs xl:text-[13px] font-semibold tracking-tight transition-all duration-200 whitespace-nowrap cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                          isActive || contactMenuOpen
                            ? solidNav
                              ? 'bg-white dark:bg-gradient-to-r dark:from-purple-900/70 dark:to-blue-900/70 text-[#2c60ea] dark:text-purple-200 shadow-sm dark:shadow-[0_0_15px_rgba(168,85,247,0.3)] dark:border dark:border-purple-500/40 font-bold'
                              : 'bg-white/20 text-white border border-white/30 shadow-sm font-bold'
                            : solidNav
                              ? 'text-slate-600 hover:text-slate-900 hover:bg-white/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60'
                              : 'text-white/95 hover:text-white hover:bg-white/15'
                        }`}
                      >
                        <span>{t(tab.i18nKey, tab.label)}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            contactMenuOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                        />
                        {isActive && (
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-gradient-to-r from-[#2c60ea] to-[#ef4444] rounded-full"></span>
                        )}
                      </button>
                    </div>
                  );
                }

                return (
                  <a
                    key={tab.label}
                    href={tab.href}
                    onClick={(e) => {
                      handleTabClick(e, tab.href, tab.label);
                    }}
                    className={`relative px-1.5 xl:px-2.5 py-1 rounded-full text-xs xl:text-[13px] font-semibold tracking-tight transition-all duration-200 whitespace-nowrap cursor-pointer select-none ${
                      isActive
                        ? solidNav
                          ? 'bg-white dark:bg-gradient-to-r dark:from-purple-900/70 dark:to-blue-900/70 text-[#2c60ea] dark:text-purple-200 shadow-sm dark:shadow-[0_0_15px_rgba(168,85,247,0.3)] dark:border dark:border-purple-500/40 font-bold'
                          : 'bg-white/20 text-white border border-white/30 shadow-sm font-bold'
                        : solidNav
                          ? 'text-slate-600 hover:text-slate-900 hover:bg-white/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/60'
                          : 'text-white/95 hover:text-white hover:bg-white/15'
                    }`}
                  >
                    <span>{t(tab.i18nKey, tab.label)}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-gradient-to-r from-[#2c60ea] to-[#ef4444] rounded-full"></span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          {/* =========================================================================
              RIGHT ACTIONS: THEME TOGGLE, LANGUAGE & GET STARTED CTA
             ========================================================================= */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            
            {/* Dark / Light Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              className={`relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl transition-all duration-300 ${
                isScrolled || activePage === 'staffing'
                  ? 'bg-slate-100 hover:bg-slate-200 border border-slate-300 text-amber-600 shadow-sm dark:bg-slate-900/80 dark:hover:bg-slate-800 dark:border-slate-700/60 dark:text-amber-400 dark:shadow-[0_0_15px_rgba(251,191,36,0.25)]'
                  : 'bg-slate-950/60 hover:bg-slate-900/80 text-amber-300 border border-white/25 backdrop-blur-md shadow-[0_4px_15px_rgba(0,0,0,0.35)]'
              }`}
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 hover:rotate-45 transition-transform duration-300 filter drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
              ) : (
                <Moon className={`w-4 h-4 sm:w-5 sm:h-5 hover:-rotate-12 transition-transform duration-300 filter ${
                  isScrolled ? 'text-indigo-600 drop-shadow-[0_0_6px_rgba(79,70,229,0.5)]' : 'text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]'
                }`} />
              )}
            </button>

            {/* Language Selector */}
            <div className="relative hidden sm:block notranslate" translate="no">
              <button
                type="button"
                onClick={() => toggleDropdown('lang')}
                onMouseEnter={() => PRIMARY_LANGUAGES.forEach((l) => preloadLanguage(l.code))}
                aria-expanded={langDropdownOpen}
                aria-haspopup="true"
                aria-label={t('nav.selectLanguage', 'Select Language')}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-medium transition-all shadow-sm cursor-pointer ${
                  isScrolled || activePage === 'staffing'
                    ? 'text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700/60 hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-300'
                    : 'text-white bg-slate-950/60 hover:bg-slate-900/80 border border-white/25 backdrop-blur-md shadow-[0_4px_15px_rgba(0,0,0,0.35)] hover:text-purple-200'
                }`}
                title={t('nav.selectLanguage', 'Select Language')}
              >
                <Globe className="w-3.5 h-3.5 text-purple-400" />
                <span className="hidden md:inline whitespace-nowrap">{selectedLang}</span>
                <ChevronDown className={`w-3 h-3 opacity-70 transition-transform duration-200 ${langDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {langDropdownOpen && (
                <div className="page-enter absolute right-0 mt-2 w-64 max-h-[75vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0b0f1d] border border-slate-200 dark:border-purple-500/30 shadow-[0_14px_38px_rgba(0,0,0,0.18)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.85)] py-2 z-50 backdrop-blur-xl">
                  {/* Primary Languages */}
                  {PRIMARY_LANGUAGES.map((item) => {
                    const isSelected = selectedLang === item.short;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onMouseEnter={() => preloadLanguage(item.code)}
                        onClick={() => handleSelectLanguage(item)}
                        className={`w-full text-left px-3.5 py-2 text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-purple-50 dark:bg-purple-500/20 text-purple-700 dark:text-cyan-300 font-bold'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-500/15 hover:text-purple-700 dark:hover:text-purple-200'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#2c60ea] dark:bg-cyan-400" />}
                      </button>
                    );
                  })}

                  <div className="my-1.5 border-t border-slate-200 dark:border-slate-800" />

                  {/* Expandable Regional & Other Language Groups */}
                  {LANGUAGE_GROUPS.map((group) => {
                    const isOpen = openLangGroup === group.id;
                    return (
                      <div key={group.id}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenLangGroup((prev) => (prev === group.id ? null : group.id))
                          }
                          aria-expanded={isOpen}
                          className="w-full text-left px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 flex items-center justify-between transition-colors cursor-pointer"
                        >
                          <span>{group.label}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-purple-500 dark:text-cyan-300' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="bg-slate-50/90 dark:bg-slate-900/60 border-y border-slate-100 dark:border-slate-800/80 py-1">
                            {group.items.map((item, idx) => {
                              const isSelected = selectedLang === item.short;
                              return (
                                <button
                                  key={`${group.id}-${item.label}`}
                                  type="button"
                                  onClick={() => handleSelectLanguage(item)}
                                  className={`w-full text-left pl-6 pr-3.5 py-1.5 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'text-purple-700 dark:text-cyan-300 font-bold bg-purple-50/70 dark:bg-purple-500/15'
                                      : 'text-slate-600 dark:text-slate-300 hover:text-purple-700 dark:hover:text-purple-200 hover:bg-purple-50/50 dark:hover:bg-purple-500/10'
                                  }`}
                                >
                                  <span>
                                    {idx + 1}. {item.label}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Impressive Animated Get Started Button with Pointer Hand & Shimmer */}
            <a
              href="#contact"
              onClick={onGetStarted || onOpenContact}
              className="relative group shrink-0 rounded-xl p-[1.5px] font-semibold text-xs transition-all duration-300 hover:scale-105 active:scale-95 animate-cta-glow hidden sm:inline-block"
            >
              <div className="relative overflow-hidden rounded-[11px]">
                <div className="absolute inset-0 bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444]"></div>
                <div className="relative m-[1.5px] px-3 sm:px-4 py-2 sm:py-2.5 rounded-[10px] bg-[#070b16] transition-colors group-hover:bg-[#0b1124] flex items-center gap-1.5 sm:gap-2 overflow-hidden">
                  {/* Smooth diagonal shimmer sweep */}
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-btn-shimmer"></span>
                  <span className="relative z-10 text-white tracking-wide font-bold whitespace-nowrap">{t('nav.getStarted', 'Get Started')}</span>
                  <ArrowRight className="relative z-10 w-3.5 h-3.5 text-purple-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Animated Pointer Hand Icon (Brand Gradient + Click Ripple) */}
              <span
                className="pointer-events-none absolute -bottom-2.5 -right-2 z-20 flex items-center justify-center"
                aria-hidden="true"
              >
                {/* Subtle click ripple ring at fingertip */}
                <span className="absolute -top-0.5 -left-0.5 w-3.5 h-3.5 rounded-full bg-purple-400/70 animate-pointer-ripple"></span>

                <svg
                  className="w-6 h-6 animate-pointer-tap drop-shadow-[0_2px_10px_rgba(120,60,236,0.8)]"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="talenticHandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2c60ea" />
                      <stop offset="50%" stopColor="#783cec" />
                      <stop offset="100%" stopColor="#ef4444" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M9.5 3.5C9.5 2.67 10.17 2 11 2C11.83 2 12.5 2.67 12.5 3.5V10.2C12.88 9.95 13.34 9.8 13.85 9.8C14.72 9.8 15.46 10.32 15.8 11.07C16.16 10.87 16.57 10.75 17.02 10.75C18.02 10.75 18.88 11.38 19.2 12.27C19.53 12.1 19.9 12 20.3 12C21.52 12 22.5 12.98 22.5 14.2V16.6C22.5 19.86 19.86 22.5 16.6 22.5H13.4C11.2 22.5 9.15 21.45 7.86 19.67L4.7 15.32C4.16 14.57 4.35 13.52 5.12 13.02C5.83 12.56 6.78 12.72 7.3 13.39L9.5 16.1V3.5Z"
                    fill="url(#talenticHandGrad)"
                    stroke="#ffffff"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>

            {/* Mobile / Tablet Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl transition-all focus:outline-none ${
                isScrolled || activePage !== 'home'
                  ? 'bg-slate-100 hover:bg-slate-200 border border-slate-300 dark:bg-slate-900/80 dark:hover:bg-slate-800 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  : 'bg-slate-950/60 hover:bg-slate-900/80 border border-white/25 backdrop-blur-md text-white shadow-[0_4px_15px_rgba(0,0,0,0.35)]'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-red-500" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

          </div>

        </div>
      </div>

      {/* =========================================================================
          RESPONSIVE MOBILE & TABLET DRAWER MENU (8 TABS + CONTROLS)
         ========================================================================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto bg-white/98 dark:bg-[#060814]/98 border-b border-slate-200 dark:border-purple-500/30 px-4 pt-3 pb-6 shadow-2xl backdrop-blur-2xl transition-all duration-300 animate-fadeIn">
          
          {/* Navigation Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.label;

              if (tab.label === 'Who we are') {
                return (
                  <MobileWhoWeAreAccordion
                    key={tab.label}
                    isActive={isActive}
                    onSelectPage={(pageId) => {
                      setMobileMenuOpen(false);
                      if (onOpenWhoWeAre) onOpenWhoWeAre(pageId);
                    }}
                  />
                );
              }

              if (tab.label === 'Insights') {
                return (
                  <MobileInsightsAccordion
                    key={tab.label}
                    isActive={isActive}
                    onSelectTab={(subTab) => {
                      setMobileMenuOpen(false);
                      if (onOpenInsights) onOpenInsights(subTab);
                    }}
                  />
                );
              }

              if (tab.label === 'Contact us') {
                return (
                  <MobileContactAccordion
                    key={tab.label}
                    isActive={isActive}
                    onNavigate={(target) => {
                      setMobileMenuOpen(false);
                      if (onNavigateTarget) onNavigateTarget(target);
                    }}
                  />
                );
              }

              return (
                <a
                  key={tab.label}
                  href={tab.href}
                  onClick={(e) => handleTabClick(e, tab.href, tab.label)}
                  className={`flex items-center justify-between p-3 rounded-xl text-xs font-bold transition-all min-h-[44px] ${
                    isActive
                      ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/40 shadow-sm'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900/80 hover:text-purple-600'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isActive 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>{t(tab.i18nKey, tab.label)}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                </a>
              );
            })}
          </div>

          {/* Mobile Bottom Actions (Language + Get Started) */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 flex flex-col gap-3">
            
            <div className="flex items-center justify-between gap-3 notranslate" translate="no">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium shrink-0">
                {t('nav.selectLanguageColon', 'Select Language:')}
              </span>
              <select
                aria-label="Select Language"
                value={selectedLang}
                onChange={(e) => {
                  const chosenLabel = e.target.value;
                  const all = [
                    ...PRIMARY_LANGUAGES,
                    ...LANGUAGE_GROUPS.flatMap((g) => g.items)
                  ];
                  const found = all.find((item) => item.short === chosenLabel);
                  if (found) handleSelectLanguage(found);
                }}
                className="flex-1 max-w-[210px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 focus:outline-none"
              >
                {PRIMARY_LANGUAGES.map((item) => (
                  <option key={item.label} value={item.short}>
                    {item.label}
                  </option>
                ))}
                {LANGUAGE_GROUPS.map((group) => (
                  <optgroup key={group.id} label={group.label}>
                    {group.items.map((item) => (
                      <option key={`${group.id}-${item.label}`} value={item.short}>
                        {item.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white text-center bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md shadow-purple-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Get Started Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

          </div>

        </div>
      )}

      {/* Desktop Contact Us Mega-Dropdown */}
      <ContactMegaMenu
        isOpen={contactMenuOpen}
        activeMenuTab={activeMenuTab}
        onChangeMenuTab={setActiveMenuTab}
        onNavigate={onNavigateTarget}
        onClose={() => setOpenDropdown(null)}
      />

      {/* Desktop Insights Mega-Dropdown */}
      <InsightsMegaMenu
        isOpen={insightsMenuOpen}
        activeItem={activeInsightsItem}
        onChangeItem={setActiveInsightsItem}
        onSelectTab={(subTab) => onOpenInsights && onOpenInsights(subTab)}
        onClose={() => setOpenDropdown(null)}
      />

      {/* Desktop Who We Are Mega-Dropdown */}
      <WhoWeAreMegaMenu
        isOpen={whoWeAreMenuOpen}
        activeItem={activeWhoWeAreItem}
        onChangeItem={setActiveWhoWeAreItem}
        onSelectPage={(pageId) => onOpenWhoWeAre && onOpenWhoWeAre(pageId)}
        onClose={() => setOpenDropdown(null)}
      />
    </nav>
  );
}
