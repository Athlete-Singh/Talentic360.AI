import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Cpu,
  GraduationCap,
  Headphones,
  Landmark,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { AttractiveActionButton } from './VocationalSections';

const WHAT_WE_BRING_TOGETHER = [
  {
    title: 'Talent & Workforce Solutions',
    desc: 'Connecting organisations with suitable talent while supporting workforce planning, sourcing, readiness and deployment.',
    icon: Briefcase,
  },
  {
    title: 'Academic & Industry Connect',
    desc: 'Bridging the gap between education and employment through institution partnerships, industry exposure, apprenticeships and career-oriented development.',
    icon: GraduationCap,
  },
  {
    title: 'Skills & Workforce Readiness',
    desc: 'Supporting practical skill development, industry alignment and workplace preparedness.',
    icon: Award,
  },
  {
    title: 'HRMS & Workforce Management',
    desc: 'Enabling structured employee administration, onboarding, attendance, documentation, workforce monitoring and operational visibility.',
    icon: Cpu,
  },
  {
    title: 'Apprenticeship & Government Programmes',
    desc: 'Supporting participation in relevant apprenticeship, skilling and workforce-development initiatives including NAPS, NATS and other applicable programmes.',
    icon: Landmark,
  },
  {
    title: 'Career & Professional Development',
    desc: 'Creating pathways for students, professionals and workforce participants to develop skills, gain exposure and progress in their careers.',
    icon: Users,
  },
];

const OUR_APPROACH_STEPS = [
  {
    id: 'source',
    num: '01',
    label: 'Source',
    icon: Search,
    detail: 'Identify and align talent across academic, vocational, skilled, and specialised workforce pipelines.',
  },
  {
    id: 'skill',
    num: '02',
    label: 'Skill',
    icon: Sparkles,
    detail: 'Build practical, technical, digital, and workplace readiness capabilities aligned with industry needs.',
  },
  {
    id: 'support',
    num: '03',
    label: 'Support',
    icon: Headphones,
    detail: 'Guide candidates, institutions, and teams through onboarding, documentation, and workforce continuity.',
  },
  {
    id: 'deploy',
    num: '04',
    label: 'Deploy',
    icon: Rocket,
    detail: 'Connect prepared talent with real operational environments, apprenticeships, and organisational roles.',
  },
  {
    id: 'verify',
    num: '05',
    label: 'Verify',
    icon: ShieldCheck,
    detail: 'Strengthen workforce trust through structured records, NSR/ITPIN pathways, and compliance visibility.',
  },
];

export default function AboutUsPage({ onBackHome, onOpenContact }) {
  const approachRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  // Sticky scroll-scrubbed animation: pins Our Approach until all 5 steps complete
  useEffect(() => {
    const handleScroll = () => {
      const el = approachRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const stickyOffset = 96; // matches sticky top-24
      const totalScroll = Math.max(1, el.offsetHeight - vh + stickyOffset);
      const scrolledInside = Math.max(0, stickyOffset - rect.top);
      const raw = Math.min(1, scrolledInside / totalScroll);

      const scrollIdx = Math.min(
        OUR_APPROACH_STEPS.length - 1,
        Math.floor(raw * OUR_APPROACH_STEPS.length)
      );
      setActiveStep(scrollIdx);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const currentStage = OUR_APPROACH_STEPS[activeStep] || OUR_APPROACH_STEPS[0];

  return (
    <div className="relative z-10 min-h-screen pt-20 pb-16">
      {/* =========================================================================
          1. HERO BANNER WITH UPPER-LEFT BACK TO HOME
         ========================================================================= */}
      <section className="relative overflow-hidden bg-[#0a132c] border-b border-indigo-500/25">
        {/* Subtle Cyber Grid + Glowing Orbs */}
        <div
          aria-hidden="true"
          className="absolute inset-0 circuit-bg opacity-65 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#2c60ea]/25 blur-3xl animate-pulse pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#783cec]/25 blur-3xl animate-pulse pointer-events-none"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display uppercase tracking-tight bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent leading-[1.1]">
                About Talentic 360.AI
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-white leading-snug">
                Building Connections Across the Workforce Ecosystem
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                <p>
                  Talentic 360.AI is an HR &amp; Workforce Solutions Ecosystem designed to connect people, institutions, employers and workforce initiatives through structured pathways for learning, skilling, employment and workforce management.
                </p>
                <p>
                  Our approach extends beyond conventional recruitment. We bring together academic development, vocational training, talent sourcing, workforce readiness, apprenticeships, workforce management, HR technology and government-linked initiatives within one connected ecosystem.
                </p>
                <p>
                  From students preparing to enter the workforce and professionals developing their careers to institutions strengthening industry connections and employers building dependable teams, Talentic 360.AI works across different stages of the talent and workforce journey.
                </p>
              </div>
            </div>

            {/* Right Visual Design: Connected Ecosystem Hub */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-[#070d22]/85 backdrop-blur-2xl border border-cyan-400/30 p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.12)] overflow-hidden space-y-6">
                {/* Animated Neural SVG Mesh */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 160"
                  className="w-full h-32 text-cyan-400/40 pointer-events-none"
                >
                  <defs>
                    <linearGradient id="aboutMeshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.65" />
                      <stop offset="50%" stopColor="#783cec" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity="0.65" />
                    </linearGradient>
                  </defs>
                  <g stroke="url(#aboutMeshGrad)" strokeWidth="1.5" fill="none">
                    <line x1="40" y1="35" x2="180" y2="80" />
                    <line x1="320" y1="35" x2="180" y2="80" />
                    <line x1="40" y1="125" x2="180" y2="80" />
                    <line x1="320" y1="125" x2="180" y2="80" />
                    <line x1="40" y1="35" x2="320" y2="35" strokeDasharray="4 4" />
                    <line x1="40" y1="125" x2="320" y2="125" strokeDasharray="4 4" />
                  </g>
                  {[
                    [40, 35],
                    [320, 35],
                    [40, 125],
                    [320, 125],
                  ].map(([cx, cy], idx) => (
                    <g key={idx}>
                      <circle cx={cx} cy={cy} r="10" fill="rgba(34,211,238,0.15)" />
                      <circle cx={cx} cy={cy} r="4.5" fill="#22d3ee" className="animate-pulse" />
                    </g>
                  ))}
                  <circle cx="180" cy="80" r="24" fill="rgba(120,60,236,0.28)" />
                  <circle cx="180" cy="80" r="11" fill="url(#aboutMeshGrad)" />
                </svg>

                <div className="text-center -mt-3 space-y-1">
                  <div className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-300">
                    360° Connected Ecosystem
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">
                    One Unified Workforce Platform
                  </h3>
                </div>

                {/* 4 Connected Pillars */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Academic', sub: 'Campuses & Students', icon: GraduationCap },
                    { label: 'Vocational', sub: 'Trades & Skills', icon: Award },
                    { label: 'Corporate', sub: 'HRMS & Staffing', icon: Briefcase },
                    { label: 'Government', sub: 'NAPS · NATS · PMKVY', icon: Landmark },
                  ].map((node) => {
                    const NodeIcon = node.icon;
                    return (
                      <div
                        key={node.label}
                        className="rounded-2xl bg-white/5 border border-white/15 p-3.5 flex items-center gap-3 hover:border-cyan-400/50 transition-colors"
                      >
                        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white flex items-center justify-center shrink-0 shadow-sm">
                          <NodeIcon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-display font-bold text-xs sm:text-sm text-white truncate">
                            {node.label}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">{node.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 3 Verified Highlights */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                  <div>
                    <div className="font-display font-black text-lg text-cyan-300">10K+</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Talent Placed
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-black text-lg text-indigo-300">500+</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Partners
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-black text-lg text-purple-300">95%</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Readiness Rate
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. WHAT WE BRING TOGETHER
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-14">
        <div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display uppercase tracking-tight bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent leading-[1.12] mb-8">
            What We Bring Together
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHAT_WE_BRING_TOGETHER.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl p-6 sm:p-7 bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3"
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
        </div>

        {/* =========================================================================
            3. OUR APPROACH (PINNED STICKY SCROLL-SCRUBBED PIPELINE, NON-CLICKABLE)
           ========================================================================= */}
        <div
          ref={approachRef}
          className="relative pt-8 border-t border-slate-200/80 dark:border-slate-800/80 min-h-[250vh]"
        >
          <div className="sticky top-24 py-6 sm:py-10 space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display uppercase tracking-tight bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent leading-[1.12]">
                Our Approach
              </h2>
            </div>

            {/* Smooth Glossy Sequential Step-by-Step Pipeline (Non-clickable) */}
            <div className="relative pt-2 select-none pointer-events-none">
              <div className="relative z-10 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3">
                {OUR_APPROACH_STEPS.map((step, idx) => {
                  const StepIcon = step.icon;
                  const isActive = idx === activeStep;
                  const isPassed = idx < activeStep;
                  return (
                    <React.Fragment key={step.id}>
                      <div
                        className={`relative flex-1 min-w-[130px] px-5 py-4 rounded-2xl border backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center gap-3 overflow-hidden ${isActive
                          ? 'bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] border-white/40 text-white -translate-y-1.5 scale-[1.07] shadow-[0_18px_42px_rgba(120,60,236,0.45),inset_0_1px_1px_rgba(255,255,255,0.65)]'
                          : isPassed
                            ? 'bg-gradient-to-b from-indigo-50/95 to-white/90 dark:from-[#1b2c66]/95 dark:to-[#111c42]/95 border-indigo-300/90 dark:border-cyan-400/50 text-indigo-800 dark:text-cyan-100 shadow-[0_8px_22px_rgba(59,130,246,0.16),inset_0_1px_0_rgba(255,255,255,0.6)]'
                            : 'bg-white/85 dark:bg-[#0b1126]/80 border-slate-200/90 dark:border-slate-800 text-slate-500 dark:text-slate-400 shadow-sm opacity-80'
                          }`}
                      >
                        {/* Glossy top glass sheen */}
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent pointer-events-none transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-40'
                            }`}
                        />
                        {/* Active silky shimmer sweep */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-btn-shimmer pointer-events-none"
                          />
                        )}
                        <span
                          className={`relative z-10 w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                            ? 'bg-white/25 text-white scale-110 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]'
                            : isPassed
                              ? 'bg-indigo-600/15 dark:bg-cyan-400/20 text-indigo-600 dark:text-cyan-300'
                              : 'bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                            }`}
                        >
                          <StepIcon className="w-4 h-4" />
                        </span>
                        <span className="relative z-10 font-display font-bold text-sm sm:text-base tracking-tight">
                          {step.label}
                        </span>
                      </div>

                      {idx < OUR_APPROACH_STEPS.length - 1 && (
                        <ArrowRight
                          className={`hidden sm:block w-5 h-5 shrink-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${idx < activeStep
                            ? 'text-indigo-600 dark:text-cyan-300 scale-125 drop-shadow-[0_0_8px_rgba(59,130,246,0.45)]'
                            : idx === activeStep
                              ? 'text-indigo-500 dark:text-cyan-200 translate-x-1 scale-110'
                              : 'text-slate-300 dark:text-white/25'
                            }`}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Smooth Glossy Stage Spotlight Card */}
            <div className="relative overflow-hidden rounded-2xl bg-white/95 dark:bg-[#0b1126]/90 border border-indigo-200/90 dark:border-cyan-400/30 p-6 flex items-center gap-4 shadow-[0_14px_34px_rgba(44,96,234,0.12),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2c60ea] via-[#783cec] to-[#ef4444] text-white flex items-center justify-center shrink-0 shadow-lg transition-transform duration-700">
                <currentStage.icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                  {currentStage.label}
                </div>
                <p className="text-sm sm:text-base text-slate-800 dark:text-white font-medium mt-0.5">
                  {currentStage.detail}
                </p>
              </div>
            </div>

            {/* Closing Dark-Theme Banner inside pinned view */}
            <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-3xl text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  We believe workforce development works best when these stages are connected rather than managed in isolation.
                </p>
                <p className="font-semibold text-white">
                  Our ecosystem is therefore designed around a simple objective: Connecting human potential with meaningful opportunities and organisational needs.
                </p>
              </div>

              <div className="shrink-0">
                <AttractiveActionButton label="Connect With Talentic 360.AI" onClick={onOpenContact} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
