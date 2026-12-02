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
      const stickyOffset = window.innerWidth < 1024 ? 80 : 96; // matches sticky top-20 / lg:top-24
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
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,60,236,0.28),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(44,96,234,0.25),transparent_55%)] pointer-events-none"
        />

        {/* Mobile & Tablet Botanical Mandala & Sweeping Filigree Artwork (< lg only) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 720"
          preserveAspectRatio="xMidYMid slice"
          className="lg:hidden absolute inset-0 w-full h-full pointer-events-none select-none opacity-85"
        >
          <defs>
            <linearGradient id="aboutFiligreeStrokeMobile" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#eab308" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="aboutPetalFillMobile" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#eab308" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Sweeping Double Filigree Arcs */}
          <path
            d="M 45 -20 C -10 180, 10 500, 95 740"
            fill="none"
            stroke="url(#aboutFiligreeStrokeMobile)"
            strokeWidth="1.4"
          />
          <path
            d="M 58 -20 C 3 180, 23 500, 108 740"
            fill="none"
            stroke="url(#aboutFiligreeStrokeMobile)"
            strokeWidth="0.85"
            strokeDasharray="4 4"
          />
          <path
            d="M 385 -20 C 325 190, 355 510, 275 740"
            fill="none"
            stroke="url(#aboutFiligreeStrokeMobile)"
            strokeWidth="1.2"
          />

          {/* Top-Left Lotus */}
          <g transform="translate(85, 65) scale(0.72)">
            <circle r="110" fill="none" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="1.1" />
            <circle r="84" fill="none" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="0.8" strokeDasharray="3 5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={`mtl-${deg}`}
                d="M 0 -8 C 12 -32, 12 -64, 0 -84 C -12 -64, -12 -32, 0 -8 Z"
                fill="url(#aboutPetalFillMobile)"
                stroke="url(#aboutFiligreeStrokeMobile)"
                strokeWidth="0.95"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="9" fill="#eab308" fillOpacity="0.28" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="1" />
          </g>

          {/* Top-Right Focal Mandala */}
          <g transform="translate(365, 195) scale(0.75)">
            <circle r="185" fill="none" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="1" strokeDasharray="4 6" />
            <circle r="145" fill="none" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="1.2" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <path
                key={`mtr-${deg}`}
                d="M 0 -20 C 14 -60, 16 -108, 0 -140 C -16 -108, -14 -60, 0 -20 Z"
                fill="url(#aboutPetalFillMobile)"
                stroke="url(#aboutFiligreeStrokeMobile)"
                strokeWidth="0.95"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="18" fill="#eab308" fillOpacity="0.18" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="1.1" />
          </g>

          {/* Bottom-Left Mandala Blossom */}
          <g transform="translate(65, 645) scale(0.78)">
            <circle r="160" fill="none" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="1" strokeDasharray="3 6" />
            <circle r="122" fill="none" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="1.1" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <path
                key={`mbl-${deg}`}
                d="M 0 -16 C 14 -48, 16 -88, 0 -116 C -16 -88, -14 -48, 0 -16 Z"
                fill="url(#aboutPetalFillMobile)"
                stroke="url(#aboutFiligreeStrokeMobile)"
                strokeWidth="0.95"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="16" fill="#38bdf8" fillOpacity="0.16" stroke="url(#aboutFiligreeStrokeMobile)" strokeWidth="1.1" />
          </g>

          {/* Sparkle Stars */}
          {[
            { x: 255, y: 80, s: 0.9 },
            { x: 335, y: 470, s: 1.05 },
            { x: 185, y: 635, s: 0.85 },
          ].map((st, idx) => (
            <path
              key={`mstar-${idx}`}
              d="M 0 -9 Q 1.5 -1.5 9 0 Q 1.5 1.5 0 9 Q -1.5 1.5 -9 0 Q -1.5 -1.5 0 -9 Z"
              fill="#38bdf8"
              fillOpacity="0.38"
              transform={`translate(${st.x}, ${st.y}) scale(${st.s})`}
            />
          ))}
        </svg>

        {/* Desktop Delicate Botanical Mandala & Sweeping Filigree Artwork (Unchanged) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMid slice"
          className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none select-none opacity-85"
        >
          <defs>
            <linearGradient id="aboutFiligreeStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#eab308" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="aboutPetalFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#eab308" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Left Sweeping Double Filigree Arcs */}
          <path
            d="M 110 -30 C 10 150, 20 360, 150 550"
            fill="none"
            stroke="url(#aboutFiligreeStroke)"
            strokeWidth="1.5"
          />
          <path
            d="M 126 -30 C 26 150, 36 360, 166 550"
            fill="none"
            stroke="url(#aboutFiligreeStroke)"
            strokeWidth="0.9"
            strokeDasharray="4 4"
          />
          <path
            d="M 220 -20 C 310 140, 290 380, 180 540"
            fill="none"
            stroke="url(#aboutFiligreeStroke)"
            strokeWidth="1"
            opacity="0.65"
          />

          {/* Top-Left Lotus & Concentric Ring */}
          <g transform="translate(210, 75)">
            <circle r="112" fill="none" stroke="url(#aboutFiligreeStroke)" strokeWidth="1.1" />
            <circle r="86" fill="none" stroke="url(#aboutFiligreeStroke)" strokeWidth="0.8" strokeDasharray="3 5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={`tl-${deg}`}
                d="M 0 -8 C 12 -32, 12 -64, 0 -84 C -12 -64, -12 -32, 0 -8 Z"
                fill="url(#aboutPetalFill)"
                stroke="url(#aboutFiligreeStroke)"
                strokeWidth="0.9"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="9" fill="#eab308" fillOpacity="0.28" stroke="url(#aboutFiligreeStroke)" strokeWidth="1" />
          </g>

          {/* Bottom-Left Intricate Mandala Blossom */}
          <g transform="translate(135, 455)">
            <circle r="165" fill="none" stroke="url(#aboutFiligreeStroke)" strokeWidth="1" strokeDasharray="3 6" />
            <circle r="126" fill="none" stroke="url(#aboutFiligreeStroke)" strokeWidth="1.1" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <path
                key={`bl-outer-${deg}`}
                d="M 0 -18 C 16 -52, 18 -94, 0 -122 C -18 -94, -16 -52, 0 -18 Z"
                fill="url(#aboutPetalFill)"
                stroke="url(#aboutFiligreeStroke)"
                strokeWidth="0.95"
                transform={`rotate(${deg})`}
              />
            ))}
            {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((deg) => (
              <path
                key={`bl-inner-${deg}`}
                d="M 0 -10 C 9 -32, 10 -56, 0 -74 C -10 -56, -9 -32, 0 -10 Z"
                fill="url(#aboutPetalFill)"
                stroke="url(#aboutFiligreeStroke)"
                strokeWidth="0.85"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="20" fill="#38bdf8" fillOpacity="0.14" stroke="url(#aboutFiligreeStroke)" strokeWidth="1.1" />
          </g>

          {/* Right-Side Sweeping Filigree & Focal Mandala */}
          <path
            d="M 1340 -30 C 1220 140, 1260 360, 1140 550"
            fill="none"
            stroke="url(#aboutFiligreeStroke)"
            strokeWidth="1.4"
          />
          <path
            d="M 1360 -30 C 1245 145, 1285 365, 1165 550"
            fill="none"
            stroke="url(#aboutFiligreeStroke)"
            strokeWidth="0.9"
            strokeDasharray="5 5"
          />
          <g transform="translate(1215, 260)">
            <circle r="215" fill="none" stroke="url(#aboutFiligreeStroke)" strokeWidth="1" strokeDasharray="4 6" />
            <circle r="170" fill="none" stroke="url(#aboutFiligreeStroke)" strokeWidth="1.2" />
            <circle r="118" fill="none" stroke="url(#aboutFiligreeStroke)" strokeWidth="0.9" />
            {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((deg) => (
              <path
                key={`rm-outer-${deg}`}
                d="M 0 -28 C 16 -74, 18 -128, 0 -166 C -18 -128, -16 -74, 0 -28 Z"
                fill="url(#aboutPetalFill)"
                stroke="url(#aboutFiligreeStroke)"
                strokeWidth="0.95"
                transform={`rotate(${deg})`}
              />
            ))}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={`rm-inner-${deg}`}
                d="M 0 -12 C 14 -42, 14 -76, 0 -98 C -14 -76, -14 -42, 0 -12 Z"
                fill="url(#aboutPetalFill)"
                stroke="url(#aboutFiligreeStroke)"
                strokeWidth="1"
                transform={`rotate(${deg})`}
              />
            ))}
            <circle r="24" fill="#eab308" fillOpacity="0.18" stroke="url(#aboutFiligreeStroke)" strokeWidth="1.2" />
          </g>

          {/* Subtle Four-Point Sparkle Stars */}
          {[
            { x: 380, y: 120, s: 1 },
            { x: 930, y: 95, s: 1.2 },
            { x: 1030, y: 385, s: 1.1 },
            { x: 470, y: 420, s: 0.9 },
          ].map((st, idx) => (
            <path
              key={`star-${idx}`}
              d="M 0 -9 Q 1.5 -1.5 9 0 Q 1.5 1.5 0 9 Q -1.5 1.5 -9 0 Q -1.5 -1.5 0 -9 Z"
              fill="#38bdf8"
              fillOpacity="0.35"
              transform={`translate(${st.x}, ${st.y}) scale(${st.s})`}
            />
          ))}
        </svg>

        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/60 hover:bg-slate-950/85 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-14 sm:pb-20">
          <div className="max-w-4xl space-y-5">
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
          className="relative pt-6 sm:pt-8 border-t border-slate-200/80 dark:border-slate-800/80 min-h-[210vh] lg:min-h-[250vh]"
        >
          <div className="sticky top-20 lg:top-24 py-3 sm:py-6 lg:py-10 space-y-4 sm:space-y-6 lg:space-y-8">
            <div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black font-display uppercase tracking-tight bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent leading-[1.12]">
                Our Approach
              </h2>
            </div>

            {/* Smooth Glossy Sequential Step-by-Step Pipeline (Non-clickable) */}
            <div className="relative pt-1 sm:pt-2 select-none pointer-events-none">
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-nowrap items-center justify-between gap-2 sm:gap-3">
                {OUR_APPROACH_STEPS.map((step, idx) => {
                  const StepIcon = step.icon;
                  const isActive = idx === activeStep;
                  const isPassed = idx < activeStep;
                  return (
                    <React.Fragment key={step.id}>
                      <div
                        className={`relative lg:flex-1 px-3 py-2.5 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl border backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center gap-2 sm:gap-3 overflow-hidden ${
                          idx === OUR_APPROACH_STEPS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                        } ${isActive
                          ? 'bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] border-white/40 text-white -translate-y-1 sm:-translate-y-1.5 scale-[1.03] sm:scale-[1.07] shadow-[0_14px_34px_rgba(120,60,236,0.45),inset_0_1px_1px_rgba(255,255,255,0.65)]'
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
                          className={`hidden lg:block w-5 h-5 shrink-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${idx < activeStep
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
