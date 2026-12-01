import React from 'react';
import { ArrowLeft, Award, Briefcase, Building2, CheckCircle2, Layers } from 'lucide-react';
import { AttractiveActionButton } from './VocationalSections';

const PORTFOLIO_HIGHLIGHTS = [
  {
    title: 'Academic & Institutional Partnerships',
    desc: 'Collaborations across colleges, universities, and higher-education institutions connecting classroom learning with industry readiness.',
    icon: Building2,
  },
  {
    title: 'Vocational & Apprenticeship Delivery',
    desc: 'Structured trade training, practical exposure, and apprenticeship pathways across NAPS, NATS, and industry-linked programs.',
    icon: Award,
  },
  {
    title: 'Enterprise & Workforce Solutions',
    desc: 'End-to-end talent sourcing, onboarding, HRMS administration, compliance coordination, and corporate capability development.',
    icon: Briefcase,
  },
  {
    title: 'Public Sector & Skilling Initiatives',
    desc: 'Multi-stakeholder coordination supporting Skill India, PMKVY, and institutional workforce-development initiatives.',
    icon: Layers,
  },
];

export default function PortfolioPage({ onBackHome, onOpenContact }) {
  return (
    <div className="relative z-10 min-h-screen pt-20 pb-16">
      <section className="relative overflow-hidden bg-[#0a132c] border-b border-indigo-500/25">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,60,236,0.28),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(44,96,234,0.25),transparent_55%)] pointer-events-none"
        />

        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/60 hover:bg-slate-950/85 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-14 sm:pb-20">
          <div className="max-w-4xl space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display uppercase tracking-tight bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent leading-[1.1]">
              Portfolio
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-white leading-snug">
              Workforce, Skilling &amp; Institutional Impact
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              Explore how Talentic 360.AI connects academic institutions, vocational learners, corporate enterprises, and public-sector initiatives across India.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl p-6 sm:p-8 bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white flex items-center justify-center shadow-md">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-7 sm:p-10 text-white border border-indigo-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl font-black font-display">Partner With Talentic 360.AI</h3>
            <p className="text-sm sm:text-base text-slate-300">
              Looking to collaborate on campus-industry programs, apprenticeships, or enterprise workforce solutions?
            </p>
          </div>
          <AttractiveActionButton label="Discuss a Partnership" onClick={onOpenContact} />
        </div>
      </section>
    </div>
  );
}

