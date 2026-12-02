import React from 'react';
import { ArrowRight, Award, Building2, CheckCircle2, GraduationCap, Landmark } from 'lucide-react';
import { AttractiveActionButton } from './VocationalSections';
import {
  GOV_OVERVIEW,
  GOV_NAPS,
  GOV_NATS,
  GOV_SKILL_INDIA_PMKVY,
  GOV_PUBLIC_SECTOR,
} from '../data/governmentData';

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

function FaqGrid({ faqs, title }) {
  return (
    <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
      <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {faqs.map((f) => (
          <div
            key={f.q}
            className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
          >
            <h4 className="font-display font-bold text-sm sm:text-base text-indigo-600 dark:text-cyan-400 mb-1.5">
              {f.q}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GovOverviewSection({ onOpenContact }) {
  const data = GOV_OVERVIEW;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Our Government Programs Approach" steps={data.approachFlow} />

      {/* Four Key Areas */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
          Our Government Program Areas
        </p>

        {(() => {
          const quadThemes = [
            {
              bg: '#334e7d',
              text: 'text-[#334e7d] dark:text-sky-400',
              icon: Award,
              wireOffset: '-translate-x-2 -translate-y-2',
              plateOffset: 'translate-x-2 translate-y-2',
              padAdjust: 'md:pr-10',
            },
            {
              bg: '#0891b2',
              text: 'text-[#0891b2] dark:text-cyan-400',
              icon: GraduationCap,
              wireOffset: 'translate-x-2 -translate-y-2',
              plateOffset: '-translate-x-2 translate-y-2',
              padAdjust: 'md:pl-10',
            },
            {
              bg: '#4f46e5',
              text: 'text-[#4f46e5] dark:text-indigo-400',
              icon: Building2,
              wireOffset: '-translate-x-2 translate-y-2',
              plateOffset: 'translate-x-2 -translate-y-2',
              padAdjust: 'md:pr-10',
            },
            {
              bg: '#454c82',
              text: 'text-[#454c82] dark:text-purple-400',
              icon: Landmark,
              wireOffset: 'translate-x-2 translate-y-2',
              plateOffset: '-translate-x-2 -translate-y-2',
              padAdjust: 'md:pl-10',
            },
          ];

          return (
            <div className="relative max-w-4xl mx-auto py-3 px-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {data.fourAreas.map((area, idx) => {
                  const theme = quadThemes[idx % quadThemes.length];
                  const Icon = theme.icon;

                  return (
                    <div key={area.code} className="relative group flex">
                      {/* Colored offset backing plate */}
                      <div
                        aria-hidden="true"
                        style={{ backgroundColor: theme.bg }}
                        className={`hidden sm:block absolute inset-0 rounded-2xl opacity-90 ${theme.plateOffset}`}
                      />

                      {/* Outer thin wireframe outline */}
                      <div
                        aria-hidden="true"
                        className={`hidden sm:block absolute inset-0 rounded-2xl border-2 border-slate-700/55 dark:border-slate-400/45 pointer-events-none z-20 ${theme.wireOffset}`}
                      />

                      {/* Foreground Card */}
                      <div
                        className={`relative z-10 w-full rounded-2xl bg-white dark:bg-[#111936] p-5 ${theme.padAdjust} shadow-[0_10px_24px_-6px_rgba(15,23,42,0.14)] dark:shadow-[0_10px_24px_-6px_rgba(0,0,0,0.45)] border border-slate-100 dark:border-slate-700/70 flex flex-col items-center text-center`}
                      >
                        <Icon className={`w-6 h-6 mb-2 shrink-0 ${theme.text}`} />
                        <div className={`text-[11px] font-mono font-bold uppercase tracking-wider mb-1 ${theme.text}`}>
                          {area.code}
                        </div>
                        <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 dark:text-white mb-1.5">
                          {area.name}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {area.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Center Circular Hub (md+) */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-32 h-32 rounded-full p-2 bg-slate-200/85 dark:bg-slate-800/85 shadow-[0_12px_28px_rgba(15,23,42,0.18)] items-center justify-center pointer-events-none">
                <div className="w-full h-full rounded-full bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-700 flex flex-col items-center justify-center text-center px-2">
                  <span className="font-display font-black text-xs uppercase tracking-wide text-slate-900 dark:text-white leading-tight">
                    Program
                  </span>
                  <span className="font-display font-black text-xs uppercase tracking-wide text-slate-700 dark:text-slate-300 leading-tight">
                    Areas
                  </span>
                  <div className="flex items-center gap-1.5 mt-2">
                    {quadThemes.map((t, i) => (
                      <span
                        key={i}
                        style={{ backgroundColor: t.bg }}
                        className="w-2 h-2 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Stakeholders */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Building Connections Across the Workforce Ecosystem
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.stakeholders.map((s) => (
            <div key={s.title} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400 mb-1">{s.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Supporting the Apprenticeship Journey */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Supporting the Apprenticeship Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.apprenticeshipSteps.map((step) => (
            <div key={step.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {step.num}. {step.title}
              </span>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Participant Journey */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#15244f] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30 space-y-5">
        <h3 className="text-2xl font-black font-display">From Skill Development to Employment Pathways</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {data.participantJourney.map((p) => (
            <div key={p.step} className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
              <div className="text-xs font-mono font-black text-cyan-300 mb-1">{p.step}</div>
              <p className="text-xs text-slate-200">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Candidates, Employers, Institutions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">For Students &amp; Candidates</h3>
          <CheckPillList items={data.forCandidates} cols="grid-cols-1" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">For Employers</h3>
          <CheckPillList items={data.forEmployers} cols="grid-cols-1" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="font-display font-black text-xl text-slate-900 dark:text-white">For Educational &amp; Training Institutions</h3>
          <CheckPillList items={data.forInstitutions} cols="grid-cols-1" />
        </div>
      </div>

      <FlowChain label="One Connected Development Journey" steps={data.connectedFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-10 text-white border border-indigo-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-black font-display mb-1.5">{data.closingTitle}</h3>
          <p className="text-sm sm:text-base text-slate-200">{data.closingDesc}</p>
        </div>
        <div className="shrink-0">
          <AttractiveActionButton label="Connect For Government Programs" onClick={onOpenContact} />
        </div>
      </div>
    </div>
  );
}

export function GovNapsSection() {
  const data = GOV_NAPS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="NAPS Apprenticeship Bridge" steps={data.bridgeFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Who Is Part of the NAPS Ecosystem?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.ecosystemParticipants.map((p) => (
            <div key={p.title} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400 mb-1">{p.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            NAPS for Candidates — Learn Through Experience
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.forCandidates.map((c) => (
              <div key={c.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{c.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            NAPS for Employers
          </h3>
          <CheckPillList items={data.forEmployers} cols="grid-cols-1" />
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The NAPS Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.journey.map((step) => (
            <div key={step.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {step.num}. {step.title}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-5">
        <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
          How Talentic 360.AI Supports the NAPS Ecosystem
        </h3>
        <CheckPillList items={data.supportAreas} cols="sm:grid-cols-2 lg:grid-cols-5" />
      </div>

      <FaqGrid faqs={data.faqs} title="NAPS Frequently Asked Questions" />
      <FlowChain label="From Learning to Industry" steps={data.closingFlow} />
    </div>
  );
}

export function GovNatsSection() {
  const data = GOV_NATS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="NATS Pathway" steps={data.pathwayFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
        <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
          Who Can Benefit From NATS?
        </h3>
        <CheckPillList items={data.beneficiaries} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            NATS for Students &amp; Graduates
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.forStudents.map((s) => (
              <div key={s.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{s.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            NATS for Employers
          </h3>
          <CheckPillList items={data.forEmployers} cols="grid-cols-1" />
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The NATS Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.journey.map((step) => (
            <div key={step.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {step.num}. {step.title}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-5">
        <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
          How Talentic 360.AI Supports the NATS Ecosystem
        </h3>
        <CheckPillList items={data.supportAreas} cols="sm:grid-cols-2 lg:grid-cols-5" />
      </div>

      <FaqGrid faqs={data.faqs} title="NATS Frequently Asked Questions" />
      <FlowChain label="From Qualification to Professional Experience" steps={data.closingFlow} />
    </div>
  );
}

export function GovSkillIndiaSection() {
  const data = GOV_SKILL_INDIA_PMKVY;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="From Education to Employability" steps={data.educationToEmployabilityFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-5">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Understanding PMKVY — Pradhan Mantri Kaushal Vikas Yojana
        </h3>
        <CheckPillList items={data.pmkvyConnections} cols="sm:grid-cols-2 lg:grid-cols-4" />
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The Skill Development Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.journey.map((step) => (
            <div key={step.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {step.num}. {step.title}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain label="Skill Development to Apprenticeship" steps={data.skillToApprenticeshipFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-5">
        <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
          How Talentic 360.AI Supports Skill Development Pathways
        </h3>
        <CheckPillList items={data.supportAreas} cols="sm:grid-cols-2 lg:grid-cols-4" />
      </div>

      <FaqGrid faqs={data.faqs} title="Skill India & PMKVY Frequently Asked Questions" />
      <FlowChain label="Skills Create Possibilities" steps={data.closingFlow} />
    </div>
  );
}

export function GovPublicSectorSection({ onOpenContact }) {
  const data = GOV_PUBLIC_SECTOR;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Connecting Public Initiatives" steps={data.connectionFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Our Public Sector Focus Areas
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.focusAreas.map((f) => (
            <div key={f.title} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400 mb-1">{f.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Participant Journey
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.participantJourney.map((step) => (
            <div key={step.num} className="rounded-2xl p-4 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70">
              <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                {step.num}. {step.title}
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-5">
        <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
          How Talentic 360.AI Can Support Public Sector Initiatives
        </h3>
        <CheckPillList items={data.supportScope} />
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-10 text-white border border-indigo-500/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-[11px] font-mono font-bold text-cyan-300 mb-1.5">{data.impactFormula}</p>
          <h3 className="text-xl sm:text-2xl font-black font-display mb-1.5">{data.closingTitle}</h3>
          <p className="text-sm sm:text-base text-slate-200">{data.closingDesc}</p>
        </div>
        <div className="shrink-0">
          <AttractiveActionButton label="Collaborate on Public Initiatives" onClick={onOpenContact} />
        </div>
      </div>
    </div>
  );
}

