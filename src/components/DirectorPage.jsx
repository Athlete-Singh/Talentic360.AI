import React from 'react';
import { ArrowLeft, Compass, ShieldCheck, Target, UserCheck } from 'lucide-react';
import { AttractiveActionButton } from './VocationalSections';

const LEADERSHIP_PILLARS = [
  {
    title: 'Ecosystem-First Vision',
    desc: 'Connecting academic learning, vocational skilling, corporate hiring, and government initiatives into one unified workforce journey.',
    icon: Compass,
  },
  {
    title: 'Quality & Governance',
    desc: 'Maintaining structured documentation, transparent processes, and responsible coordination across every stakeholder.',
    icon: ShieldCheck,
  },
  {
    title: 'Industry-Aligned Execution',
    desc: 'Focusing on practical readiness, verifiable capability, and measurable outcomes for institutions, learners, and employers.',
    icon: Target,
  },
];

export default function DirectorPage({ onBackHome, onOpenContact }) {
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
              Director
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-white leading-snug">
              Leadership &amp; Strategic Direction at Talentic 360.AI
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              Guiding Talentic 360.AI&apos;s mission to connect human potential with meaningful opportunities and organisational needs across education, skilling, and workforce management.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white flex items-center justify-center shadow-lg shrink-0">
              <UserCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-display font-black text-2xl text-slate-900 dark:text-white">
                Leadership Philosophy
              </h3>
              <p className="text-sm text-indigo-600 dark:text-cyan-400 font-semibold">
                TALENTIC 360.AI LLP
              </p>
            </div>
          </div>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
            At Talentic 360.AI, leadership is centred on bridging disconnected stages of the workforce journey — bringing together education, practical skilling, industry exposure, structured administration, and career progression into a cohesive ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEADERSHIP_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-3xl p-6 sm:p-7 bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white flex items-center justify-center shadow-md">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-7 sm:p-10 text-white border border-indigo-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl font-black font-display">Connect With Leadership</h3>
            <p className="text-sm sm:text-base text-slate-300">
              Reach out for institutional partnerships, enterprise workforce engagements, or strategic collaborations.
            </p>
          </div>
          <AttractiveActionButton label="Get in Touch" onClick={onOpenContact} />
        </div>
      </section>
    </div>
  );
}
