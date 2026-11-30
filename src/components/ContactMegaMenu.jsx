import React, { useState } from 'react';
import {
  UserCheck,
  Building2,
  LifeBuoy,
  ArrowRight,
  GraduationCap,
  Wrench,
  Landmark,
  Briefcase,
  Users,
  Handshake,
  ShieldCheck,
  Search,
  Phone,
  MessageCircle,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import {
  CONTACT_MENU_TABS,
  CANDIDATE_PANEL_DATA,
  CLIENT_PANEL_DATA,
  HELP_CENTRE_CATEGORIES
} from '../data/contactMenuData';

const ICON_MAP = {
  UserCheck,
  Building2,
  LifeBuoy,
  GraduationCap,
  Wrench,
  Landmark,
  Briefcase,
  Users,
  Handshake,
  ShieldCheck
};

export function ContactMegaMenu({
  isOpen,
  activeMenuTab,
  onChangeMenuTab,
  onMouseEnter,
  onMouseLeave,
  onNavigate,
  onClose
}) {
  const handleLinkClick = (target) => {
    onClose();
    if (onNavigate) onNavigate(target);
  };

  return (
    <div
      role="region"
      aria-label="Contact us menu"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`hidden lg:block fixed left-1/2 -translate-x-1/2 top-[76px] w-[min(94vw,1060px)] z-50 transition-all duration-[250ms] ease-out origin-top ${
        isOpen
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-3 scale-[0.98] pointer-events-none'
      }`}
    >
      <div className="rounded-3xl bg-white/95 dark:bg-[#070b1a]/95 backdrop-blur-2xl border border-slate-200/90 dark:border-purple-500/30 shadow-[0_24px_60px_rgba(15,23,42,0.18)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden">
        {/* Top 3-Column Tab Selector */}
        <div
          role="tablist"
          aria-label="Contact options"
          className="grid grid-cols-3 border-b border-slate-200/80 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#090e22]/80"
        >
          {CONTACT_MENU_TABS.map((tab) => {
            const TabIcon = ICON_MAP[tab.icon] || UserCheck;
            const isTabActive = activeMenuTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                onMouseEnter={() => onChangeMenuTab(tab.id)}
                onFocus={() => onChangeMenuTab(tab.id)}
                onClick={() => {
                  if (tab.id === 'help') {
                    handleLinkClick({ page: 'help' });
                  } else {
                    onChangeMenuTab(tab.id);
                  }
                }}
                className={`relative flex items-start gap-3 px-5 py-4 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 ${
                  isTabActive
                    ? 'bg-white dark:bg-[#0c132c]'
                    : 'hover:bg-white/60 dark:hover:bg-slate-900/50'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white shadow-sm bg-gradient-to-br ${tab.accentGradient}`}
                >
                  <TabIcon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm text-slate-900 dark:text-white">
                    {tab.label}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {tab.description}
                  </p>
                </div>

                {/* Colored Accent Underline */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[3px] transition-opacity duration-200 ${
                    tab.underlineClass
                  } ${isTabActive ? 'opacity-100' : 'opacity-0'}`}
                />
              </button>
            );
          })}
        </div>

        {/* Panel Content Area */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {/* 1. CANDIDATE PANEL */}
          {activeMenuTab === 'candidate' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {CANDIDATE_PANEL_DATA.header}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleLinkClick({ page: 'contact' })}
                  className="text-xs font-semibold text-indigo-600 dark:text-cyan-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Open Contact Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Primary Highlighted Card: Apply for Job */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50/80 to-purple-50 dark:from-blue-950/50 dark:via-indigo-950/40 dark:to-purple-950/40 border border-indigo-200/80 dark:border-indigo-500/35">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                      {CANDIDATE_PANEL_DATA.primaryCta.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {CANDIDATE_PANEL_DATA.primaryCta.description}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleLinkClick(CANDIDATE_PANEL_DATA.primaryCta.target)}
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-sm hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <span>{CANDIDATE_PANEL_DATA.primaryCta.buttonLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 4 Programme Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {CANDIDATE_PANEL_DATA.programmes.map((prog) => {
                  const ProgIcon = ICON_MAP[prog.icon] || GraduationCap;
                  return (
                    <div
                      key={prog.id}
                      className="p-4 rounded-2xl bg-slate-50/80 dark:bg-[#0c132c]/80 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-purple-500/40 transition-colors flex flex-col"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span
                          className={`w-8 h-8 rounded-lg bg-gradient-to-br ${prog.gradient} text-white flex items-center justify-center shrink-0 shadow-sm`}
                        >
                          <ProgIcon className="w-4 h-4" />
                        </span>
                        <h4
                          className={`font-display font-bold text-sm bg-gradient-to-r ${prog.gradient} bg-clip-text text-transparent`}
                        >
                          {prog.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                        {prog.description}
                      </p>
                      <ul className="space-y-1.5 mt-auto">
                        {prog.links.map((link) => (
                          <li key={link.label}>
                            <button
                              type="button"
                              onClick={() => handleLinkClick(link.target)}
                              className="group w-full flex items-center justify-between gap-2 text-left text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-[#2c60ea] dark:hover:text-cyan-300 py-1 transition-colors cursor-pointer"
                            >
                              <span className="truncate">{link.label}</span>
                              <ArrowRight className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. CLIENT PANEL */}
          {activeMenuTab === 'client' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {CLIENT_PANEL_DATA.header}
                </h3>
                <button
                  type="button"
                  onClick={() => handleLinkClick({ page: 'contact' })}
                  className="text-xs font-semibold text-indigo-600 dark:text-cyan-300 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Open Contact Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 3 Primary Highlighted Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {CLIENT_PANEL_DATA.primaryCards.map((card) => {
                  const CardIcon = ICON_MAP[card.icon] || Users;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleLinkClick(card.target)}
                      className="group text-left p-4 rounded-2xl bg-slate-50/90 dark:bg-[#0c132c]/90 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/50 hover:shadow-md transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <span
                          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.accent} text-white flex items-center justify-center shadow-sm`}
                        >
                          <CardIcon className="w-4 h-4" />
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-cyan-300 group-hover:translate-x-1 transition-all duration-200" />
                      </div>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                        {card.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {card.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Corporate Training Card with Gradient-Heading Subtitles */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 via-indigo-50/40 to-purple-50/40 dark:from-[#0c132c] dark:via-[#0a1024] dark:to-[#131433] border border-slate-200/90 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h4 className="font-display font-bold text-sm sm:text-base bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#0ea5e9] bg-clip-text text-transparent">
                      {CLIENT_PANEL_DATA.corporateTraining.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {CLIENT_PANEL_DATA.corporateTraining.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {CLIENT_PANEL_DATA.corporateTraining.items.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => handleLinkClick(item.target)}
                      className="group text-left p-3 rounded-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/50 transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-display font-bold text-xs bg-gradient-to-r from-[#2c60ea] to-[#783cec] dark:from-cyan-300 dark:to-purple-300 bg-clip-text text-transparent">
                          {item.title}
                        </span>
                        <ArrowRight className="w-3 h-3 shrink-0 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-cyan-300 group-hover:translate-x-1 transition-all duration-200" />
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                        {item.explanation}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. HELP CENTRE PREVIEW TAB */}
          {activeMenuTab === 'help' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/70 border border-cyan-200 dark:border-cyan-500/40 text-[11px] font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                  <Sparkles className="w-3 h-3" />
                  <span>Talentic 360.AI Support</span>
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                  How can we help you?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Browse instant answers across General, Candidates, Clients, Programs, Government Schemes (NAPS/NATS), and Account &amp; Technical support.
                </p>

                <div className="flex flex-wrap gap-2">
                  {HELP_CENTRE_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleLinkClick({ page: 'help', category: cat })}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-cyan-400 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="pt-1 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'help' })}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-sm hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Open Help Centre</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick({ page: 'contact' })}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-all cursor-pointer"
                  >
                    <span>Contact Form</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0c132c] border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition-all"
                >
                  <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2c60ea] to-[#3b82f6] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      Call Support
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      +91 98765 43210 (Mon–Sat)
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0c132c] border border-slate-200 dark:border-slate-800 hover:border-emerald-400 transition-all"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="font-display font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      WhatsApp &amp; Email
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      info@talentic360.ai
                    </div>
                  </div>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function MobileContactAccordion({ isActive, onNavigate }) {
  const [expanded, setExpanded] = useState(false);
  const [openSection, setOpenSection] = useState('candidate');

  const handleLink = (target) => {
    if (onNavigate) onNavigate(target);
  };

  return (
    <div className="sm:col-span-2 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden bg-slate-50/70 dark:bg-slate-900/50">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className={`w-full min-h-[44px] flex items-center justify-between p-3 text-xs font-bold transition-all cursor-pointer ${
          isActive
            ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300'
            : 'text-slate-700 dark:text-slate-200'
        }`}
      >
        <span className="flex items-center gap-2.5">
          <span
            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
              isActive
                ? 'bg-purple-600 text-white'
                : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <LifeBuoy className="w-4 h-4" />
          </span>
          <span>Contact us</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            expanded ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>

      {expanded && (
        <div className="px-3 pb-3 pt-1 space-y-2 border-t border-slate-200/70 dark:border-slate-800">
          {CONTACT_MENU_TABS.map((tab) => {
            const isSubOpen = openSection === tab.id;
            return (
              <div
                key={tab.id}
                className="rounded-lg bg-white dark:bg-[#090e21] border border-slate-200/70 dark:border-slate-800 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isSubOpen}
                  onClick={() => setOpenSection(isSubOpen ? '' : tab.id)}
                  className="w-full min-h-[44px] flex items-center justify-between px-3 py-2 text-xs font-bold text-slate-800 dark:text-white cursor-pointer"
                >
                  <span>{tab.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isSubOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                {isSubOpen && (
                  <div className="px-3 pb-3 space-y-2 text-xs border-t border-slate-100 dark:border-slate-800/80 pt-2">
                    {tab.id === 'candidate' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleLink({ page: 'staffing' })}
                          className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white font-bold flex items-center justify-between cursor-pointer"
                        >
                          <span>Apply for Job</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        {CANDIDATE_PANEL_DATA.programmes.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => handleLink({ page: 'home', anchor: 'programs' })}
                            className="w-full min-h-[44px] px-2.5 py-2 rounded-lg text-left text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer"
                          >
                            <span>{p.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                          </button>
                        ))}
                      </>
                    )}

                    {tab.id === 'client' && (
                      <>
                        {CLIENT_PANEL_DATA.primaryCards.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => handleLink(c.target)}
                            className="w-full min-h-[44px] px-2.5 py-2 rounded-lg text-left text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer"
                          >
                            <span>{c.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                          </button>
                        ))}
                      </>
                    )}

                    {tab.id === 'help' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleLink({ page: 'help' })}
                          className="w-full min-h-[44px] px-3 py-2 rounded-lg bg-gradient-to-r from-[#0ea5e9] to-[#10b981] text-white font-bold flex items-center justify-between cursor-pointer"
                        >
                          <span>Open Help Centre</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLink({ page: 'contact' })}
                          className="w-full min-h-[44px] px-2.5 py-2 rounded-lg text-left text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between cursor-pointer"
                        >
                          <span>Contact Form</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

