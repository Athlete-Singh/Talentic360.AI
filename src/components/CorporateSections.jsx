import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AttractiveActionButton } from './VocationalSections';
import {
  CORPORATE_WORKFORCE_SOLUTIONS,
  CORPORATE_HRMS,
  CORPORATE_TALENT_ACQUISITION,
  CORPORATE_TRAINING,
  CORPORATE_VERIFICATION,
} from '../data/corporateData';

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
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display uppercase tracking-tight bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent leading-[1.12] mb-2">
        {eyebrow}
      </h2>
      <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold font-display tracking-tight text-slate-900 dark:text-white leading-snug mb-5">
        {title}
      </h3>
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

export function CorporateWorkforceSection({ onOpenContact }) {
  const data = CORPORATE_WORKFORCE_SOLUTIONS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Our Connected Workforce Approach" steps={data.approachFlow} />

      {/* 01. Workforce Planning */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            01. Workforce Planning — Start With the Requirement
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
            Establish Clarity Before Sourcing Starts
          </h3>
        </div>
        <CheckPillList items={data.planningClarity} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {data.planningPillars.map((p) => (
            <div key={p.title} className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1.5">{p.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 02. Talent Sourcing & 03. Candidate Lifecycle */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            02. Talent Sourcing
          </h3>
          <div className="space-y-3">
            {data.sourcingSpectrum.map((s) => (
              <div key={s.title} className="rounded-xl p-4 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400">{s.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">{s.desc}</p>
              </div>
            ))}
          </div>
          <CheckPillList items={data.sourcingProcess} cols="sm:grid-cols-2" />
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            03. Candidate Lifecycle
          </h3>
          <FlowChain label="From Candidate to Workforce Participant" steps={data.lifecycleFlow} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {data.onboardingSupport.map((o) => (
              <div key={o.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{o.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monitoring, Compliance, Deployment, Welfare, Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Attendance &amp; Workforce Monitoring
          </h3>
          <CheckPillList items={data.monitoringSupport} cols="sm:grid-cols-2" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Compliance &amp; Documentation
          </h3>
          <CheckPillList items={data.complianceSupport} cols="sm:grid-cols-2" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">Workforce Deployment</h3>
          <div className="space-y-3">
            {data.deploymentSupport.map((d) => (
              <div key={d.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{d.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">Employee Welfare &amp; Support</h3>
          <div className="space-y-3">
            {data.welfareSupport.map((w) => (
              <div key={w.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{w.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">Workforce Intelligence</h3>
          <div className="space-y-3">
            {data.intelligencePillars.map((i) => (
              <div key={i.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400">{i.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{i.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8-Stage Lifecycle + Who We Support */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Workforce Solutions Across the Employee Lifecycle
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.lifecycleSteps.map((s) => (
            <div key={s.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">{s.num} — {s.title}</span>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">Who We Support</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.whoWeSupport.map((w) => (
            <div key={w.title} className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1">{w.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{w.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain label="A Workforce Spectrum Built Around Different Requirements" steps={data.spectrumFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-10 text-white border border-indigo-500/30 space-y-6">
        <h3 className="text-2xl font-black font-display">The Talentic 360.AI Workforce Ecosystem</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-3">
          {data.ecosystemSteps.map((e) => (
            <div key={e.step} className="rounded-xl bg-white/10 border border-white/15 p-3">
              <div className="text-[11px] font-mono font-black text-cyan-300 mb-1">{e.step}</div>
              <p className="text-[11px] text-slate-200">{e.desc}</p>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <h4 className="font-display font-bold text-lg">{data.closingTitle}</h4>
            <p className="text-sm text-slate-300 mt-1">{data.closingDesc}</p>
          </div>
          <AttractiveActionButton label="Partner With Corporate Team" onClick={onOpenContact} />
        </div>
      </div>
    </div>
  );
}

export function CorporateHrmsSection() {
  const data = CORPORATE_HRMS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#15244f] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30 space-y-5">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-300">
          {data.objectiveTagline}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {data.eightCoreAreas.map((area) => (
            <div key={area} className="rounded-2xl bg-white/10 border border-white/15 p-4 font-display font-bold text-sm">
              {area}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FlowChain label="02. Employee Management — Employee Journey" steps={data.employeeJourneyFlow} />
        <FlowChain label="03. The Onboarding Journey" steps={data.onboardingJourneyFlow} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FlowChain label="04. Attendance as Workforce Information" steps={data.attendanceFlow} />
        <FlowChain label="08. Workforce Intelligence" steps={data.intelligenceFlow} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {data.connectedPillars.map((p) => (
          <div key={p.title} className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h3 className="font-display font-black text-xl text-indigo-600 dark:text-cyan-400">{p.title}</h3>
            <CheckPillList items={p.items} cols="grid-cols-1" />
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          HRMS Across the Employee Lifecycle
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.lifecycleStages.map((s) => (
            <div key={s.step} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <div className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400 mb-1">{s.step}</div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {data.stakeholderBenefits.map((b) => (
          <div key={b.title} className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
            <h4 className="font-display font-black text-lg text-slate-900 dark:text-white">{b.title}</h4>
            <CheckPillList items={b.items} cols="grid-cols-1" />
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#2c60ea] to-[#783cec] p-6 sm:p-8 text-white">
        <h3 className="text-xl sm:text-2xl font-black font-display mb-1">{data.closingTitle}</h3>
        <p className="text-sm sm:text-base text-white/90">{data.closingDesc}</p>
      </div>
    </div>
  );
}

export function CorporateTalentAcquisitionSection() {
  const data = CORPORATE_TALENT_ACQUISITION;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Our Recruitment Approach" steps={data.approachFlow} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Recruitment Starts With Understanding the Requirement
          </h3>
          <CheckPillList items={data.requirementFactors} cols="sm:grid-cols-2" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Talent Sourcing Across Relevant Pipelines
          </h3>
          <CheckPillList items={data.sourcingChannels} cols="sm:grid-cols-2" />
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Candidate Evaluation
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.evaluationAreas.map((e) => (
            <div key={e.title} className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1">{e.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain label="Shortlisting Pipeline" steps={data.shortlistingFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The Talent Acquisition Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.journey.map((j) => (
            <div key={j.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">{j.num}. {j.title}</span>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{j.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Talent Acquisition for Different Hiring Needs
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.hiringNeeds.map((h) => (
            <div key={h.title} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80">
              <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400 mb-1">{h.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain label="From Talent Acquisition to Workforce Management" steps={data.lifecycleFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30">
        <h3 className="text-xl sm:text-2xl font-black font-display mb-1.5">{data.closingTitle}</h3>
        <p className="text-sm sm:text-base text-slate-200">{data.closingDesc}</p>
      </div>
    </div>
  );
}

export function CorporateTrainingSection() {
  const data = CORPORATE_TRAINING;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Our Training Approach" steps={data.approachFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Our Corporate Training Areas
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.trainingAreas.map((t) => (
            <div key={t.title} className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1.5">{t.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain label="From Skill Gap to Development Plan" steps={data.skillGapFlow} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FlowChain label="Leadership Across Different Stages" steps={data.leadershipStages} />
        <FlowChain label="Workforce Reskilling" steps={data.reskillingFlow} />
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The Corporate Training Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.journey.map((j) => (
            <div key={j.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">{j.num}. {j.title}</span>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{j.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#15244f] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30 space-y-4">
        <h3 className="text-xl font-black font-display">Training as Part of the Employee Lifecycle</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {data.employeeLifecycleSteps.map((s) => (
            <div key={s.step} className="rounded-xl bg-white/10 p-3">
              <div className="text-xs font-mono font-bold text-cyan-300 mb-1">{s.step}</div>
              <p className="text-xs text-slate-200">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">For Organisations</h3>
          <CheckPillList items={data.forOrganisations} cols="sm:grid-cols-2" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">For Employees</h3>
          <CheckPillList items={data.forEmployees} cols="sm:grid-cols-2" />
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#2c60ea] to-[#783cec] p-6 sm:p-8 text-white">
        <h3 className="text-xl sm:text-2xl font-black font-display mb-1">{data.closingTitle}</h3>
        <p className="text-sm sm:text-base text-white/90">{data.closingDesc}</p>
      </div>
    </div>
  );
}

export function CorporateVerificationSection({ onOpenContact }) {
  const data = CORPORATE_VERIFICATION;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Our Verification Ecosystem" steps={data.ecosystemFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          What Workforce Verification Can Support
        </h3>
        <CheckPillList items={data.supportAreas} cols="sm:grid-cols-2 lg:grid-cols-4" />
      </div>

      {/* NSR & ITPIN */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            NSR &amp; ITPIN
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
            National Skills Registry &amp; ITPIN Identification
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.nsrHighlights.map((n) => (
            <div key={n.title} className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1">{n.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300">{n.desc}</p>
            </div>
          ))}
        </div>

        <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white pt-2">
          NSR &amp; ITPIN Journey
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.nsrJourney.map((step) => (
            <div key={step.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">{step.num}. {step.title}</span>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The Talentic Workforce Verification Pathway
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {data.verificationPathway.map((v) => (
            <div key={v.step} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <div className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400 mb-1">{v.step}</div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain label="Connected With the Talentic 360.AI Ecosystem" steps={data.broaderJourneyFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-10 text-white border border-indigo-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-black font-display mb-2">{data.closingTitle}</h3>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl">{data.closingDesc}</p>
        </div>
        <div className="shrink-0">
          <AttractiveActionButton label="Connect For Corporate Solutions" onClick={onOpenContact} />
        </div>
      </div>
    </div>
  );
}

