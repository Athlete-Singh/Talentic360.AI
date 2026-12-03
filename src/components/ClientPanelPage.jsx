import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Users,
  Handshake,
  ShieldCheck,
  Phone,
  MessageCircle,
  Mail,
  Briefcase,
  Upload
} from 'lucide-react';
import { CLIENT_PANEL_DATA } from '../data/contactMenuData';
import CvUploadModal from './CvUploadModal';

const ICON_MAP = {
  Users,
  Handshake,
  ShieldCheck
};

export default function ClientPanelPage({ onBackHome, onOpenContact, onNavigateTarget }) {
  const [jdModalOpen, setJdModalOpen] = useState(false);

  return (
    <div className="pt-20 sm:pt-24 pb-16 relative z-10">
      {/* =========================================================================
          1. HERO SECTION
         ========================================================================= */}
      {/* Mobile & Tablet Hero: Clear Top Image + Content Below (< lg) */}
      <section className="lg:hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-[#060a18]">
        <div className="relative w-full h-56 sm:h-72 overflow-hidden">
          <img
            src="/assets/client-panel-hero-bg.jpg"
            alt="Talentic 360.AI Client Partnerships"
            className="w-full h-full object-cover object-[50%_45%]"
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
            <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-300 bg-clip-text text-transparent">
              Smart workforce solutions for your organisation.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-5">
            Submit staffing requirements, register as an empanelled partner, and deploy outcome-driven corporate training across your teams.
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
            <span className="text-cyan-300">Client Panel</span>
          </div>
        </div>
      </section>

      {/* Desktop Hero (lg+ untouched) */}
      <section className="hidden lg:block relative overflow-hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-[#060a18]">
        {/* Client Partnership Background Image positioned so every face is clearly visible */}
        <img
          src="/assets/client-panel-hero-bg.jpg"
          alt="Talentic 360.AI Client Partnerships"
          className="absolute inset-0 w-full h-full object-cover object-[50%_55%]"
        />
        {/* Balanced Dark Overlay so Faces & Centered Text Stay Crystal Clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/45 to-slate-950/65"
        />

        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/55 hover:bg-slate-950/80 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-48 pb-12 sm:pt-60 sm:pb-14 lg:pt-72 lg:pb-16 text-center">

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-300 bg-clip-text text-transparent">
              Smart workforce solutions for your organisation.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-6">
            Submit staffing requirements, register as an empanelled partner, and deploy outcome-driven corporate training across your teams.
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
            <span className="text-cyan-300">Client Panel</span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. PRIMARY CLIENT CARDS (Workforce Requirement, Partner, Empanelment)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-20 mb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CLIENT_PANEL_DATA.primaryCards.map((card) => {
            const CardIcon = ICON_MAP[card.icon] || Users;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  if (card.id === 'workforce-requirement') {
                    setJdModalOpen(true);
                  } else if (onNavigateTarget) {
                    onNavigateTarget(card.target);
                  }
                }}
                className="group text-left p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#090e21]/95 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/50 shadow-[0_14px_38px_rgba(15,23,42,0.08)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.5)] hover:-translate-y-1 transition-all duration-300 backdrop-blur-xl cursor-pointer flex flex-col"
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.accent} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
                  >
                    <CardIcon className="w-5 h-5" />
                  </span>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#2c60ea] dark:group-hover:text-cyan-300 group-hover:translate-x-1 transition-all duration-200" />
                </div>
                <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white mb-2">
                  {card.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {card.description}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          3. CORPORATE TRAINING & ENTERPRISE CAPABILITIES
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="p-6 sm:p-10 rounded-3xl bg-white/95 dark:bg-[#090e21]/95 border border-slate-200/90 dark:border-slate-800 shadow-[0_16px_44px_rgba(15,23,42,0.07)] dark:shadow-[0_16px_46px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white flex items-center justify-center shrink-0 shadow-md">
                <Briefcase className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#0ea5e9] bg-clip-text text-transparent">
                  {CLIENT_PANEL_DATA.corporateTraining.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  {CLIENT_PANEL_DATA.corporateTraining.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] to-[#783cec] shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <span>Request Proposal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLIENT_PANEL_DATA.corporateTraining.items.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigateTarget && onNavigateTarget(item.target)}
                className="group text-left p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/60 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="font-display font-bold text-base bg-gradient-to-r from-[#2c60ea] to-[#783cec] dark:from-cyan-300 dark:to-purple-300 bg-clip-text text-transparent">
                    {item.title}
                  </h3>
                  <ArrowRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-cyan-300 group-hover:translate-x-1 transition-all duration-200" />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.explanation}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. BOTTOM CTA BANNER
         ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#0b122c] via-[#141a3f] to-[#1e1645] border border-purple-500/30 shadow-xl text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
              Ready to scale your workforce or empanel with Talentic?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Share your requirement with our enterprise desk for a tailored turnaround plan.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setJdModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Your JD</span>
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-white/15 hover:bg-white/25 border border-white/25 shadow-sm transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Submit Enquiry</span>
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
      {/* Client JD Upload Modal */}
      <CvUploadModal
        isOpen={jdModalOpen}
        onClose={() => setJdModalOpen(false)}
      />
    </div>
  );
}

