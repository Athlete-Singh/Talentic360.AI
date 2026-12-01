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
  const [hasEntered, setHasEntered] = useState(false);
  const [userLocked, setUserLocked] = useState(false);

  // Trigger sequential one-by-one animation when user scrolls into the Our Approach section
  useEffect(() => {
    const el = approachRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Step-by-step cascade when visible + continuous scroll progress sync
  useEffect(() => {
    if (!hasEntered || userLocked) return undefined;

    let step = 0;
    setActiveStep(0);
    const interval = setInterval(() => {
      step = (step + 1) % OUR_APPROACH_STEPS.length;
      setActiveStep(step);
    }, 1100);

    return () => clearInterval(interval);
  }, [hasEntered, userLocked]);

  // Also advance step smoothly as the user scrolls through the section
  useEffect(() => {
    const handleScroll = () => {
      const el = approachRef.current;
      if (!el || userLocked) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top < vh * 0.85 && rect.bottom > vh * 0.15) {
        const progress = Math.min(
          1,
          Math.max(0, (vh * 0.8 - rect.top) / (rect.height + vh * 0.35))
        );
        const scrollIdx = Math.min(
          OUR_APPROACH_STEPS.length - 1,
          Math.floor(progress * OUR_APPROACH_STEPS.length)
        );
        setActiveStep(scrollIdx);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [userLocked]);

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
            3. OUR APPROACH (OPEN LIGHT/DARK CANVAS, SCROLL-ANIMATED PIPELINE)
           ========================================================================= */}
        <div
          ref={approachRef}
          className="pt-8 border-t border-slate-200/80 dark:border-slate-800/80 space-y-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display uppercase tracking-tight bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent leading-[1.12]">
              Our Approach
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Stage {currentStage.num} / 05 — {currentStage.label}
            </span>
          </div>

          {/* Interactive Sequential Step-by-Step Pipeline */}
          <div className="relative pt-2">
            {/* Animated horizontal progress track on desktop */}
            <div className="hidden lg:block absolute top-1/2 left-6 right-6 h-[3px] -translate-y-1/2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden pointer-events-none">
              <div
                className="h-full bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] transition-all duration-500 ease-out"
                style={{
                  width: `${(activeStep / (OUR_APPROACH_STEPS.length - 1)) * 100}%`,
                }}
              />
            </div>

            <div className="relative z-10 flex flex-wrap lg:flex-nowrap items-center justify-between gap-3">
              {OUR_APPROACH_STEPS.map((step, idx) => {
                const StepIcon = step.icon;
                const isActive = idx === activeStep;
                const isPassed = idx < activeStep;
                return (
                  <React.Fragment key={step.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setUserLocked(true);
                        setActiveStep(idx);
                      }}
                      onMouseEnter={() => {
                        setUserLocked(true);
                        setActiveStep(idx);
                      }}
                      onMouseLeave={() => setUserLocked(false)}
                      className={`group relative flex-1 min-w-[130px] px-4 py-3.5 rounded-2xl border transition-all duration-500 cursor-pointer flex items-center justify-center gap-2.5 overflow-hidden ${
                        isActive
                          ? 'bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] border-transparent text-white scale-[1.06] shadow-[0_12px_30px_rgba(120,60,236,0.4)]'
                          : isPassed
                            ? 'bg-indigo-50/95 dark:bg-[#17275c]/95 border-indigo-300 dark:border-cyan-400/50 text-indigo-800 dark:text-cyan-100 shadow-sm'
                            : 'bg-white/95 dark:bg-[#0b1126]/90 border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-indigo-400 dark:hover:border-cyan-300/50 shadow-sm'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 animate-pulse pointer-events-none"
                        />
                      )}
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isActive
                            ? 'bg-white/25 text-white scale-110'
                            : isPassed
                              ? 'bg-indigo-600/15 dark:bg-cyan-400/20 text-indigo-600 dark:text-cyan-300'
                              : 'bg-slate-100 dark:bg-white/10 text-indigo-600 dark:text-cyan-200'
                        }`}
                      >
                        <StepIcon className="w-4 h-4" />
                      </span>
                      <div className="text-left">
                        <span className="block text-[9px] font-mono font-bold uppercase tracking-widest opacity-80">
                          {step.num}
                        </span>
                        <span className="font-display font-bold text-sm sm:text-base">
                          {step.label}
                        </span>
                      </div>
                    </button>

                    {idx < OUR_APPROACH_STEPS.length - 1 && (
                      <ArrowRight
                        className={`hidden sm:block w-5 h-5 shrink-0 transition-all duration-500 ${
                          idx < activeStep
                            ? 'text-indigo-600 dark:text-cyan-300 scale-110'
                            : idx === activeStep
                              ? 'text-indigo-500 dark:text-cyan-200 translate-x-0.5'
                              : 'text-slate-300 dark:text-white/30'
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Live Stage Spotlight Card */}
          <div className="rounded-2xl bg-white/95 dark:bg-[#0b1126]/90 border border-indigo-200/90 dark:border-cyan-400/30 p-5 flex items-center gap-4 shadow-sm transition-all duration-500">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white flex items-center justify-center shrink-0 shadow-md">
              <currentStage.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                {currentStage.num} · {currentStage.label}
              </div>
              <p className="text-sm sm:text-base text-slate-800 dark:text-white font-medium mt-0.5">
                {currentStage.detail}
              </p>
            </div>
          </div>

          <div className="space-y-3 max-w-3xl text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              We believe workforce development works best when these stages are connected rather than managed in isolation.
            </p>
            <p className="font-semibold text-slate-900 dark:text-white">
              Our ecosystem is therefore designed around a simple objective: Connecting human potential with meaningful opportunities and organisational needs.
            </p>
          </div>

          <div className="pt-2">
            <AttractiveActionButton label="Connect With Talentic 360.AI" onClick={onOpenContact} />
          </div>
        </div>
      </section>
    </div>
  );
}
