import React from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  Target,
  Users,
} from 'lucide-react';
import { AttractiveActionButton, SerpentineFlowChain } from './VocationalSections';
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

        {(() => {
          const clarityThemes = [
            { bg: '#334e7d', icon: Users },
            { bg: '#3b578c', icon: Briefcase },
            { bg: '#43609b', icon: Target },
            { bg: '#386685', icon: Layers },
            { bg: '#4f558c', icon: Compass },
            { bg: '#3c5f78', icon: CheckCircle2 },
            { bg: '#47598f', icon: Layers },
            { bg: '#39527a', icon: Target },
            { bg: '#515b94', icon: Clock },
          ];

          const leftItems = data.planningClarity.slice(0, 4);
          const rightItems = data.planningClarity.slice(4, 9);

          const renderClarityPill = (item, idx, side) => {
            const theme = clarityThemes[idx % clarityThemes.length];
            const Icon = theme.icon;
            const isLeft = side === 'left';

            return (
              <div
                key={item}
                style={{ backgroundColor: theme.bg }}
                className={`rounded-full p-1 shadow-[0_6px_14px_-4px_rgba(15,23,42,0.18)] flex items-center gap-2.5 transition-transform duration-200 hover:-translate-y-0.5 ${
                  isLeft ? 'flex-row-reverse text-right pl-4 pr-1' : 'flex-row text-left pr-4 pl-1'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-white dark:bg-slate-100 shadow-sm flex items-center justify-center shrink-0">
                  <Icon style={{ color: theme.bg }} className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-[13px] font-bold text-white leading-tight flex-1">
                  {item}
                </span>
                <span className="w-2 h-2 rounded-full bg-white/45 shrink-0" />
              </div>
            );
          };

          return (
            <>
              {/* Desktop: Balanced Left (4 Pills) + Center Full Circle + Right (5 Pills) */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-4 items-center py-1">
                {/* Left 4 Pills */}
                <div className="col-span-4 space-y-3">
                  {leftItems.map((item, i) => renderClarityPill(item, i, 'left'))}
                </div>

                {/* Center Full Circle + Dual Curved Arc Tracks */}
                <div className="col-span-4 flex justify-center">
                  <div className="relative w-full max-w-[270px] aspect-square flex items-center justify-center">
                    <svg
                      viewBox="0 0 280 280"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute inset-0 w-full h-full pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      {/* Left curved arc + 4 node dots */}
                      <path
                        d="M 88 26 A 126 126 0 0 0 88 254"
                        stroke="#43609b"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.55"
                      />
                      <circle cx="52" cy="54" r="5.5" fill="#334e7d" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="24" cy="108" r="5.5" fill="#3b578c" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="24" cy="172" r="5.5" fill="#43609b" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="52" cy="226" r="5.5" fill="#386685" stroke="#ffffff" strokeWidth="2" />

                      {/* Right curved arc + 5 node dots */}
                      <path
                        d="M 192 26 A 126 126 0 0 1 192 254"
                        stroke="#4f558c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.55"
                      />
                      <circle cx="222" cy="46" r="5.5" fill="#4f558c" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="250" cy="90" r="5.5" fill="#3c5f78" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="262" cy="140" r="5.5" fill="#47598f" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="250" cy="190" r="5.5" fill="#39527a" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="222" cy="234" r="5.5" fill="#515b94" stroke="#ffffff" strokeWidth="2" />
                    </svg>

                    {/* Outer Halo + Full Center Circle */}
                    <div className="w-[186px] h-[186px] rounded-full p-2.5 bg-slate-200/75 dark:bg-slate-800/70 shadow-inner flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-700 shadow-[0_10px_24px_rgba(15,23,42,0.14)] flex flex-col items-center justify-center text-center px-4">
                        <span className="font-mono font-bold text-[10px] tracking-widest text-[#3b578c] dark:text-cyan-400 uppercase">
                          01. Planning
                        </span>
                        <span className="font-display font-black text-sm text-slate-900 dark:text-white leading-tight mt-1">
                          Clarity Before Sourcing
                        </span>
                        <div className="flex items-center gap-1 mt-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#334e7d]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#3b578c]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#43609b]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4f558c]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#515b94]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right 5 Pills */}
                <div className="col-span-4 space-y-2.5">
                  {rightItems.map((item, i) => renderClarityPill(item, i + 4, 'right'))}
                </div>
              </div>

              {/* Mobile / Tablet Compact Grid (< lg) */}
              <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {data.planningClarity.map((item, idx) => renderClarityPill(item, idx, 'right'))}
              </div>
            </>
          );
        })()}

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {data.lifecycleSteps.map((s, idx) => {
            const borderColor = ['#2563eb', '#0891b2', '#4f46e5', '#7c3aed', '#e11d48'][idx % 5];
            return (
              <div key={s.num} className="relative group flex">
                <div
                  aria-hidden="true"
                  style={{ borderColor }}
                  className="absolute -inset-[5px] rounded-[22px] border border-dotted pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: borderColor,
                    clipPath: 'polygon(82% 0, 100% 0, 100% 100%, 0 100%, 0 56%)',
                  }}
                  className="absolute -inset-[5px] rounded-[22px] pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
                <div className="relative z-10 w-full rounded-[18px] p-4 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_26px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_26px_-8px_rgba(0,0,0,0.45)]">
                  <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">{s.num} — {s.title}</span>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">{s.desc}</p>
                </div>
              </div>
            );
          })}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {data.lifecycleStages.map((s, idx) => {
            const borderColor = ['#2563eb', '#0891b2', '#4f46e5', '#7c3aed', '#e11d48'][idx % 5];
            return (
              <div key={s.step} className="relative group flex">
                <div
                  aria-hidden="true"
                  style={{ borderColor }}
                  className="absolute -inset-[5px] rounded-[22px] border border-dotted pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: borderColor,
                    clipPath: 'polygon(82% 0, 100% 0, 100% 100%, 0 100%, 0 56%)',
                  }}
                  className="absolute -inset-[5px] rounded-[22px] pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
                <div className="relative z-10 w-full rounded-[18px] p-4 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_26px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_26px_-8px_rgba(0,0,0,0.45)]">
                  <div className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400 mb-1">{s.step}</div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{s.desc}</p>
                </div>
              </div>
            );
          })}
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
      <SerpentineFlowChain label="Our Recruitment Approach" steps={data.approachFlow} />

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
        {(() => {
          const journeyThemes = [
            { color: '#2563eb', ringBorder: 'border-[#2563eb]', textColor: 'text-[#2563eb] dark:text-blue-400' },
            { color: '#0891b2', ringBorder: 'border-[#0891b2]', textColor: 'text-[#0891b2] dark:text-cyan-400' },
            { color: '#7c3aed', ringBorder: 'border-[#7c3aed]', textColor: 'text-[#7c3aed] dark:text-violet-400' },
            { color: '#e11d48', ringBorder: 'border-[#e11d48]', textColor: 'text-[#e11d48] dark:text-rose-400' },
          ];

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {data.journey.map((j, idx) => {
                const theme = journeyThemes[idx % journeyThemes.length];
                return (
                  <div key={j.num} className="relative group flex">
                    {/* Top-left & bottom-right diagonal-cut corner brackets */}
                    <div
                      aria-hidden="true"
                      style={{
                        backgroundColor: theme.color,
                        clipPath: 'polygon(0 0, 58% 0, 46% 14%, 14% 14%, 14% 40%, 0 50%)',
                      }}
                      className="absolute -inset-[5px] rounded-[20px] pointer-events-none transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        backgroundColor: theme.color,
                        clipPath: 'polygon(100% 100%, 42% 100%, 54% 86%, 86% 86%, 86% 60%, 100% 50%)',
                      }}
                      className="absolute -inset-[5px] rounded-[20px] pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    />

                    {/* Card Surface */}
                    <div className="relative z-10 w-full rounded-2xl p-5 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_28px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)] flex flex-col items-center text-center">
                      <div
                        className={`w-14 h-14 rounded-full border-[3px] ${theme.ringBorder} bg-slate-50/80 dark:bg-[#0b1126] flex items-center justify-center mb-3 shadow-sm`}
                      >
                        <span className={`font-display font-black text-base tracking-tight ${theme.textColor}`}>
                          {j.num}
                        </span>
                      </div>
                      <h4 className={`font-display font-extrabold text-sm tracking-wide uppercase mb-1.5 ${theme.textColor}`}>
                        {j.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {j.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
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

      <SerpentineFlowChain label="From Skill Gap to Development Plan" steps={data.skillGapFlow} />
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

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
        <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
          Training as Part of the Employee Lifecycle
        </h3>

        {(() => {
          const lifecycleThemes = [
            { bg: '#334e7d', text: 'text-[#334e7d] dark:text-sky-400', icon: Users },
            { bg: '#3b578c', text: 'text-[#3b578c] dark:text-blue-400', icon: Compass },
            { bg: '#43609b', text: 'text-[#43609b] dark:text-indigo-400', icon: Target },
            { bg: '#4b66a6', text: 'text-[#4b66a6] dark:text-indigo-300', icon: Layers },
            { bg: '#4f5e9e', text: 'text-[#4f5e9e] dark:text-violet-400', icon: ArrowRight },
            { bg: '#454c82', text: 'text-[#454c82] dark:text-purple-400', icon: CheckCircle2 },
            { bg: '#386685', text: 'text-[#386685] dark:text-cyan-400', icon: Briefcase },
          ];

          return (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5 pt-1">
              {data.employeeLifecycleSteps.map((s, idx) => {
                const theme = lifecycleThemes[idx % lifecycleThemes.length];
                const Icon = theme.icon;

                return (
                  <div
                    key={s.step}
                    style={{ backgroundColor: theme.bg }}
                    className="rounded-2xl pt-2.5 pb-2.5 pr-2 pl-0 flex flex-col shadow-[0_8px_18px_-6px_rgba(15,23,42,0.2)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {/* Colored Header Bar: Step Title + Number Badge */}
                    <div className="px-2.5 pb-2 flex items-center justify-between gap-1">
                      <span className="text-[11px] font-display font-black tracking-wide uppercase text-white">
                        {s.step}
                      </span>
                      <span
                        style={{ color: theme.bg }}
                        className="w-5 h-5 rounded-full bg-white text-[10px] font-display font-black flex items-center justify-center shrink-0 shadow-sm"
                      >
                        {idx + 1}
                      </span>
                    </div>

                    {/* Overlapping White/Dark Foreground Card */}
                    <div className="-ml-1 flex-1 rounded-xl bg-white dark:bg-[#111936] p-3 shadow-[0_6px_14px_-4px_rgba(15,23,42,0.22)] border border-slate-100 dark:border-slate-700/70 flex flex-col items-center text-center justify-center gap-2">
                      <Icon className={`w-4 h-4 shrink-0 ${theme.text}`} />
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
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
        {(() => {
          const leafThemes = [
            { bg: '#334e7d', text: 'text-[#334e7d] dark:text-sky-400', icon: Users },
            { bg: '#0891b2', text: 'text-[#0891b2] dark:text-cyan-400', icon: Briefcase },
            { bg: '#2563eb', text: 'text-[#2563eb] dark:text-blue-400', icon: Layers },
            { bg: '#4f46e5', text: 'text-[#4f46e5] dark:text-indigo-400', icon: CheckCircle2 },
            { bg: '#7c3aed', text: 'text-[#7c3aed] dark:text-violet-400', icon: Compass },
            { bg: '#454c82', text: 'text-[#454c82] dark:text-purple-400', icon: Target },
            { bg: '#386685', text: 'text-[#386685] dark:text-teal-400', icon: ArrowRight },
          ];

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3.5 pt-1">
              {data.verificationPathway.map((v, idx) => {
                const theme = leafThemes[idx % leafThemes.length];
                const Icon = theme.icon;

                return (
                  <div
                    key={v.step}
                    style={{ backgroundColor: theme.bg }}
                    className="rounded-tl-[28px] rounded-br-[28px] rounded-tr-sm rounded-bl-sm p-2 pb-2.5 pr-2.5 flex shadow-[0_8px_18px_-6px_rgba(15,23,42,0.2)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="w-full rounded-tl-[22px] rounded-br-[22px] rounded-tr-none rounded-bl-none bg-white dark:bg-[#111936] px-3 py-4 shadow-[0_6px_14px_-4px_rgba(15,23,42,0.22)] border border-slate-100 dark:border-slate-700/70 flex flex-col items-center text-center">
                      <Icon className={`w-6 h-6 mb-2.5 shrink-0 ${theme.text}`} />
                      <div className={`text-xs font-display font-black tracking-wide uppercase mb-1.5 ${theme.text}`}>
                        {v.step}
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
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

