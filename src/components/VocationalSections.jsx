import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  VOCATIONAL_OVERVIEW,
  VOCATIONAL_TRADE_TRAINING,
  VOCATIONAL_APPRENTICESHIPS,
  VOCATIONAL_WORKFORCE_READINESS,
  VOCATIONAL_CAREER_ADVANCEMENT,
} from '../data/vocationalData';

function FlowChain({ steps, label }) {
  return (
    <div className="rounded-2xl bg-slate-50/90 dark:bg-[#0d1633]/80 border border-indigo-200/70 dark:border-indigo-500/25 p-6">
      {label && (
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400 mb-4">
          {label}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        {steps.map((step, idx) => (
          <React.Fragment key={step}>
            <span className="px-4 py-2 rounded-xl bg-white dark:bg-[#131e42] border border-indigo-200/80 dark:border-indigo-400/30 text-xs sm:text-sm font-bold text-slate-900 dark:text-white shadow-sm">
              {step}
            </span>
            {idx < steps.length - 1 && (
              <ArrowRight className="w-4 h-4 text-indigo-500 dark:text-cyan-400 shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function CheckPillList({ items, cols = 'sm:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div className={`grid grid-cols-1 ${cols} gap-3`}>
      {items.map((item) => (
        <div
          key={item}
          className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-white/90 dark:bg-[#0b132b]/80 border border-slate-200/80 dark:border-slate-800 shadow-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0 mt-0.5" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-snug">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}

function PillarHeader({ eyebrow, title, intro }) {
  return (
    <div className="mb-10">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-400/30 text-indigo-700 dark:text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest mb-4">
        <Sparkles className="w-3.5 h-3.5" />
        {eyebrow}
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black font-display tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-5">
        {title}
      </h2>
      <div className="space-y-3 max-w-4xl">
        {intro.map((p, idx) => (
          <p key={idx} className="text-base sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

export function AttractiveActionButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] text-white font-display font-bold text-sm sm:text-base shadow-[0_10px_30px_rgba(120,60,236,0.38)] hover:shadow-[0_14px_38px_rgba(44,96,234,0.52)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 overflow-hidden cursor-pointer"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
      />
      <Sparkles className="w-4 h-4 text-cyan-200 relative z-10" />
      <span className="relative z-10">{label}</span>
      <span className="relative z-10 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300">
        <ArrowRight className="w-4 h-4" />
      </span>
    </button>
  );
}

export function VocationalOverviewSection({ onOpenContact }) {
  const data = VOCATIONAL_OVERVIEW;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

      {/* 6 Ecosystem Pillars */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#15244f] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30 shadow-lg">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-300 mb-4">
          Our Vocational Ecosystem Brings Together
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.ecosystemPillars.map((pillar, i) => (
            <div
              key={pillar}
              className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4 flex items-center gap-3"
            >
              <span className="w-8 h-8 rounded-lg bg-cyan-400/20 text-cyan-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                0{i + 1}
              </span>
              <span className="font-display font-bold text-sm">{pillar}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Practical Capability */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            {data.practicalCapability.subtitle}
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1 mb-3">
            {data.practicalCapability.title}
          </h3>
          <div className="space-y-2 max-w-4xl text-slate-600 dark:text-slate-300 leading-relaxed">
            {data.practicalCapability.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.practicalCapability.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Who Are Vocational Programs For */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Who Are Vocational Programs For?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.audience.map((a) => (
            <div
              key={a.title}
              className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h4 className="font-display font-bold text-base text-indigo-600 dark:text-cyan-400 mb-1.5">
                {a.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Technical & Trade-Oriented Learning + Practice Cycle */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Technical &amp; Trade-Oriented Learning
          </h3>
          <CheckPillList items={data.technicalTradeFocus} cols="sm:grid-cols-2" />
          <p className="text-sm font-semibold text-indigo-700 dark:text-cyan-300">
            The objective is not simply to complete training. It is to develop capability that can be applied.
          </p>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Industry-Oriented Skill Development
          </h3>
          <CheckPillList items={data.industryOrientedItems} cols="sm:grid-cols-2" />
        </div>
      </div>

      <FlowChain label="Practical Training — Skills Develop Through Practice" steps={data.practiceCycle} />
      <FlowChain label="From Training to Apprenticeship" steps={data.trainingToApprenticeshipFlow} />

      {/* Workforce Readiness & Spectrum */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Workforce Readiness — Preparing for More Than the Job Role
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.workforceReadinessItems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Spectrum + Upskilling/Reskilling */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Skill Development Across the Workforce Spectrum
          </h3>
          <div className="space-y-3">
            {data.workforceSpectrum.map((s) => (
              <div key={s.title} className="rounded-xl p-4 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400">{s.title}</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Upskilling &amp; Reskilling — Skills Must Evolve With Work
          </h3>
          <div className="space-y-3">
            {data.upskillingReskilling.map((u) => (
              <div key={u.title} className="rounded-xl p-5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1">
                  {u.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits: Participants, Employers, Institutions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            Benefits for Participants
          </h3>
          <div className="space-y-3">
            {data.benefitsParticipants.map((b) => (
              <div key={b.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{b.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            Benefits for Employers
          </h3>
          <CheckPillList items={data.benefitsEmployers} cols="grid-cols-1" />
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            Benefits for Institutions &amp; Training Ecosystems
          </h3>
          <CheckPillList items={data.benefitsInstitutions} cols="grid-cols-1" />
        </div>
      </div>

      {/* Vocational Journey + Attractive CTA */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-10 text-white border border-indigo-500/30 shadow-xl space-y-6">
        <h3 className="text-2xl font-black font-display">The Talentic 360.AI Vocational Journey</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {data.vocationalJourney.map((j) => (
            <div key={j.step} className="rounded-2xl bg-white/10 border border-white/15 p-4">
              <div className="text-xs font-mono font-black text-cyan-300 mb-1">{j.step}</div>
              <p className="text-xs text-slate-200 leading-relaxed">{j.desc}</p>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <h4 className="font-display font-bold text-lg">Skills That Create Pathways</h4>
            <p className="text-sm text-slate-300 mt-1">
              {data.closingFlow.join(' → ')}
            </p>
          </div>
          <AttractiveActionButton label="Explore Vocational Programs" onClick={onOpenContact} />
        </div>
      </div>
    </div>
  );
}

export function VocationalTradeSection() {
  const data = VOCATIONAL_TRADE_TRAINING;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="The Training Approach" steps={data.approachFlow} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Training With a Practical Focus
          </h3>
          <CheckPillList items={data.practicalFocusItems} cols="sm:grid-cols-2" />
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Technical Skill Development
          </h3>
          <CheckPillList items={data.technicalAreas} cols="sm:grid-cols-2" />
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Trade-Specific Skill Development
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.tradeCapabilities.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400 mb-1">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Hands-On Practical Training — Skills Are Strengthened Through Practice
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.handsOnSteps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {step.num}
              </span>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mt-1 mb-1.5">
                {step.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Industry-Aligned Training
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.industryAligned.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            Fast-Track Skill Development
          </h3>
          <CheckPillList items={data.fastTrackItems} cols="grid-cols-1" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            Safety &amp; Workplace Awareness
          </h3>
          <CheckPillList items={data.safetyItems} cols="grid-cols-1" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            Assessment &amp; Skill Validation
          </h3>
          <CheckPillList items={data.assessmentItems} cols="grid-cols-1" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FlowChain label="From Training to Apprenticeship" steps={data.toApprenticeshipFlow} />
        <FlowChain label="From Training to Employment" steps={data.toEmploymentFlow} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            For Employers
          </h3>
          <CheckPillList items={data.forEmployers} cols="sm:grid-cols-2" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            For Technical &amp; Vocational Institutions
          </h3>
          <CheckPillList items={data.forInstitutions} cols="sm:grid-cols-2" />
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30 space-y-4">
        <h3 className="text-xl font-black font-display">The Technical &amp; Trade Development Pathway</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {data.pathwaySteps.map((p) => (
            <div key={p.step} className="rounded-xl bg-white/10 p-3">
              <div className="text-[11px] font-mono font-bold text-cyan-300 mb-1">{p.step}</div>
              <p className="text-[11px] text-slate-200">{p.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-sm font-bold text-cyan-200 pt-2">{data.closingTagline}</p>
      </div>
    </div>
  );
}

export function VocationalApprenticeshipsSection() {
  const data = VOCATIONAL_APPRENTICESHIPS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Our Approach" steps={data.approachFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Why Apprenticeships Matter in Vocational Development
        </h3>
        <CheckPillList items={data.whyMattersItems} />
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Who Can Benefit From Apprenticeship Pathways?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.beneficiaries.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1.5">
                {b.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The Apprenticeship Pathway
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.pathwayStages.map((stage) => (
            <div
              key={stage.num}
              className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {stage.num}
              </span>
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1 mb-1">
                {stage.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            For Apprentices
          </h3>
          <CheckPillList items={data.forApprentices} cols="grid-cols-1" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            For Employers
          </h3>
          <CheckPillList items={data.forEmployers} cols="grid-cols-1" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">
            For Training &amp; Vocational Institutions
          </h3>
          <CheckPillList items={data.forInstitutions} cols="grid-cols-1" />
        </div>
      </div>

      <FlowChain label="The Talentic 360.AI Apprenticeship Connection" steps={data.ecosystemFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#2c60ea] to-[#783cec] p-6 sm:p-8 text-white">
        <h3 className="text-xl sm:text-2xl font-black font-display mb-1.5">{data.closingTitle}</h3>
        <p className="text-sm sm:text-base text-white/90 max-w-4xl">{data.closingDesc}</p>
      </div>
    </div>
  );
}

export function VocationalReadinessSection() {
  const data = VOCATIONAL_WORKFORCE_READINESS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Bridging the Gap" steps={data.connectFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          What Is Workforce Readiness?
        </h3>
        <CheckPillList items={data.readinessQuestions} cols="sm:grid-cols-2 lg:grid-cols-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Identifying Skill Gaps
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.skillGapAreas.map((item) => (
              <div key={item.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Workplace Discipline &amp; Responsibility
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.disciplineItems.map((item) => (
              <div key={item.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400">{item.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The Workforce Readiness Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.journey.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {step.num}
              </span>
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1 mb-1">
                {step.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain label="From Training to Workforce Readiness" steps={data.trainingToReadinessFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30 space-y-4">
        <h3 className="text-xl font-black font-display">Ready for More Than a Job</h3>
        <div className="flex flex-wrap gap-2.5">
          {data.readinessPillars.map((p) => (
            <span key={p} className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-bold">
              {p}
            </span>
          ))}
        </div>
        <p className="text-sm font-bold text-cyan-200">{data.closingTagline}</p>
      </div>
    </div>
  );
}

export function VocationalCareerSection({ onOpenContact }) {
  const data = VOCATIONAL_CAREER_ADVANCEMENT;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="The Objective" steps={data.objectiveFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#15244f] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30 space-y-5">
        <h3 className="text-2xl font-black font-display">Our Career Advancement Framework</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.framework.map((f) => (
            <div key={f.step} className="rounded-2xl bg-white/10 border border-white/15 p-4">
              <div className="text-xs font-mono font-black text-cyan-300 mb-1">{f.step}</div>
              <p className="text-xs text-slate-200 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Technical &amp; Professional Development
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.developmentAreas.map((d) => (
              <div key={d.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{d.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Career Mobility — Skills Can Create More Than One Path
          </h3>
          <div className="space-y-3">
            {data.mobilityTypes.map((m) => (
              <div key={m.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400">{m.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The Career Advancement Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.journey.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {step.num}
              </span>
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1 mb-1">
                {step.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain label="From Workforce Entry to Career Growth" steps={data.entryToGrowthFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-10 text-white border border-indigo-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-black font-display mb-2">{data.closingTitle}</h3>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl">{data.closingDesc}</p>
        </div>
        <div className="shrink-0">
          <AttractiveActionButton label="Start Vocational Journey" onClick={onOpenContact} />
        </div>
      </div>
    </div>
  );
}
