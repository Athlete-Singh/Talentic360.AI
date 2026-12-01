import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Cpu,
  GraduationCap,
  Landmark,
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

const OUR_APPROACH_STEPS = ['Source', 'Skill', 'Support', 'Deploy', 'Verify'];

export default function AboutUsPage({ onBackHome, onOpenContact }) {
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
            3. OUR APPROACH
           ========================================================================= */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-7 sm:p-12 text-white border border-indigo-500/30 shadow-xl space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black font-display uppercase tracking-tight text-cyan-300">
              Our Approach
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {OUR_APPROACH_STEPS.map((step, idx) => (
                <React.Fragment key={step}>
                  <span className="px-5 py-2.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 font-display font-bold text-sm sm:text-base text-white shadow-sm">
                    {step}
                  </span>
                  {idx < OUR_APPROACH_STEPS.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-cyan-300 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="space-y-3 max-w-3xl text-slate-200 text-base sm:text-lg leading-relaxed">
            <p>
              We believe workforce development works best when these stages are connected rather than managed in isolation.
            </p>
            <p className="font-semibold text-white">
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
