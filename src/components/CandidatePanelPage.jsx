import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Wrench,
  Landmark,
  UserCheck,
  Sparkles,
  Phone,
  MessageCircle,
  Mail
} from 'lucide-react';
import { CANDIDATE_PANEL_DATA } from '../data/contactMenuData';

const ICON_MAP = {
  GraduationCap,
  Wrench,
  Landmark,
  Briefcase
};

export default function CandidatePanelPage({ onBackHome, onOpenContact, onNavigateTarget }) {
  return (
    <div className="pt-20 sm:pt-24 pb-16 relative z-10">
      {/* =========================================================================
          1. HERO SECTION
         ========================================================================= */}
      {/* Mobile & Tablet Hero: Clear Top Image + Content Below (< lg) */}
      <section className="lg:hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-[#060a18]">
        <div className="relative w-full h-56 sm:h-72 overflow-hidden">
          <img
            src="/assets/candidate-panel-hero-bg.jpg"
            alt="Talentic 360.AI Candidate Career Pathways"
            className="w-full h-full object-cover object-[50%_20%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060a18] via-[#060a18]/65 to-transparent pointer-events-none"
          />
          <button
            type="button"
            onClick={onBackHome}
            className="absolute top-3 left-3 sm:top-4 sm:left-5 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/55 hover:bg-slate-950/80 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
        </div>

        <div className="relative z-10 -mt-10 px-4 sm:px-6 pt-0 pb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-black font-display tracking-tight mb-3">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
              Build your career with Talentic.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-5">
            Explore open roles, industry-aligned academic and vocational programmes, and government-backed apprenticeship pathways.
          </p>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-white/15 text-xs sm:text-sm font-semibold text-white shadow-sm">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-cyan-300 transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="text-slate-300">|</span>
            <span className="text-cyan-300">Candidate Panel</span>
          </div>
        </div>
      </section>

      {/* Desktop Hero (lg+ untouched) */}
      <section className="hidden lg:block relative overflow-hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-[#060a18]">
        {/* Candidate Row Background Image positioned so every face is clearly visible */}
        <img
          src="/assets/candidate-panel-hero-bg.jpg"
          alt="Talentic 360.AI Candidate Career Pathways"
          className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
        />
        {/* Lighter top overlay so faces stay bright & clear, darker bottom for text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/35 to-slate-950/85"
        />

        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/55 hover:bg-slate-950/80 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-52 pb-14 sm:pt-64 sm:pb-16 lg:pt-80 lg:pb-20 text-center">

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
              Build your career with Talentic.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
            Explore open roles, industry-aligned academic and vocational programmes, and government-backed apprenticeship pathways.
          </p>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-950/45 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-semibold text-white shadow-sm">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-cyan-300 transition-colors cursor-pointer"
            >
              Home
            </button>
            <span className="text-slate-300">|</span>
            <span className="text-cyan-300">Candidate Panel</span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. PRIMARY HIGHLIGHTED CARD: APPLY FOR JOB
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-20 mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#090e21]/95 border border-indigo-200/90 dark:border-indigo-500/40 shadow-[0_18px_45px_rgba(15,23,42,0.1)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2c60ea] via-[#783cec] to-[#ef4444] text-white flex items-center justify-center shrink-0 shadow-lg">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2c60ea] dark:text-cyan-300 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Opportunity</span>
              </div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white mb-1">
                {CANDIDATE_PANEL_DATA.primaryCta.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {CANDIDATE_PANEL_DATA.primaryCta.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTarget && onNavigateTarget(CANDIDATE_PANEL_DATA.primaryCta.target)}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer"
          >
            <span>{CANDIDATE_PANEL_DATA.primaryCta.buttonLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* =========================================================================
          3. PROGRAMMES GRID (Academic, Vocational, Government, Corporate Training)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-900 dark:text-white mb-2">
            Programmes &amp; Career Pathways
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Choose a track below to explore structured training, apprenticeships, and certification opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CANDIDATE_PANEL_DATA.programmes.map((prog) => {
            const ProgIcon = ICON_MAP[prog.icon] || GraduationCap;
            return (
              <div
                key={prog.id}
                className="p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-[#090e21]/95 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-purple-500/40 shadow-[0_12px_32px_rgba(15,23,42,0.06)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <span
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${prog.gradient} text-white flex items-center justify-center shrink-0 shadow-md`}
                  >
                    <ProgIcon className="w-5 h-5" />
                  </span>
                  <h3
                    className={`font-display font-bold text-xl bg-gradient-to-r ${prog.gradient} bg-clip-text text-transparent`}
                  >
                    {prog.title}
                  </h3>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                  {prog.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-auto">
                  {prog.links.map((link) => (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => onNavigateTarget && onNavigateTarget(link.target)}
                      className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 hover:border-[#2c60ea] dark:hover:border-cyan-400/60 text-left text-xs sm:text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:text-[#2c60ea] dark:hover:text-cyan-300 transition-all cursor-pointer"
                    >
                      <span className="truncate">{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          4. BOTTOM CTA BANNER
         ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#0b122c] via-[#141a3f] to-[#1e1645] border border-purple-500/30 shadow-xl text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
              Need guidance choosing the right programme or role?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Speak with our career and apprenticeship advisors for personalised support.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Us</span>
            </button>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call</span>
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#1ebe5d] shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

