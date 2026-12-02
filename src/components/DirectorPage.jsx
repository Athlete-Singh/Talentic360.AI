import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AttractiveActionButton } from './VocationalSections';
import {
  DirectorHeroArtwork,
  LeaderSectionOrnament,
} from './DirectorPageArtwork';

const LEADERSHIP_PROFILES = [
  {
    num: '01',
    profileLabel: 'LEADERSHIP PROFILE · 01',
    firstName: 'Mr. Dattatray',
    lastName: 'Laxman Sodmise',
    fullName: 'Mr. Dattatray Laxman Sodmise',
    image: '/assets/leadership/dattatray-laxman-sodmise.jpg',
    subtitle: 'Building workforce businesses from the ground up.',
    paragraphs: [
      'Mr. Dattatray Laxman Sodmise brings decades of hands-on experience in manpower, recruitment, industrial outsourcing and workforce operations.',
      'His entrepreneurial journey began with the establishment of the business that evolved into GILS Pvt Ltd, where his experience has spanned manpower supply, recruitment, industrial outsourcing, housekeeping, gardening, facility-related workforce services and technical manpower across multiple industries.',
      'Public corporate records also reflect his leadership across GILS Pvt Ltd and Gsinfotechvis Pvt Ltd., connecting traditional workforce operations with a broader generation of technology-enabled business and employment solutions.',
      'Within the wider ecosystem surrounding Talentic 360.AI, his experience represents the operational foundation behind one central idea: workforce solutions must work not only on paper, but in the realities of organisations, industries and people.',
    ],
  },
  {
    num: '02',
    profileLabel: 'LEADERSHIP PROFILE · 02',
    firstName: 'Mr. Girish',
    lastName: 'Dattatray Sodmise',
    fullName: 'Mr. Girish Dattatray Sodmise',
    image: '/assets/leadership/girish-dattatray-sodmise.jpg',
    subtitle: 'Connecting workforce, technology and opportunity.',
    paragraphs: [
      'Mr. Girish Dattatray Sodmise was part of a new generation of leadership that expanded across workforce services, business services and technology-led solutions.',
      'His corporate journey spans GILS Pvt Ltd, Gsinfotechvis Pvt Ltd. and Talentic 360.AI. He joined the board of GILS in 2021, became a Director of Gsinfotechvis Pvt Ltd. in the same year, and became a Designated Partner of Talentic 360.AI in 2023.',
      'That progression reflects the thinking behind Talentic 360.AI itself — moving beyond standalone recruitment toward a more connected ecosystem in which talent, workforce solutions, technology, learning and professional opportunity can work together.',
      "His place in Talentic 360.AI's story is therefore more than a designation. It represents the entrepreneurial thinking from which the platform's broader workforce ecosystem took shape.",
    ],
  },
  {
    num: '03',
    profileLabel: 'LEADERSHIP PROFILE · 03',
    firstName: 'Ms. Kajal',
    lastName: 'Dattatray Sodmise',
    fullName: 'Ms. Kajal Dattatray Sodmise',
    image: '/assets/leadership/kajal-dattatray-sodmise.jpg',
    subtitle: 'Building the structure behind a growing ecosystem.',
    paragraphs: [
      'Ms. Kajal Dattatray Sodmise is part of the leadership of Talentic 360.AI, serving as a Designated Partner since its establishment in 2023.',
      'Her corporate leadership journey also includes Gsinfotechvis Pvt Ltd., where she has served as a Director since 2021.',
      "Across these roles, she represents the organisational continuity between an established business-services environment and Talentic 360.AI's evolving workforce ecosystem.",
      'At Talentic 360.AI, her leadership presence forms part of the structure supporting the organisation as it brings together workforce solutions, professional development, institutional engagement and technology-enabled HR services under one ecosystem.',
    ],
  },
];

export default function DirectorPage({ onBackHome, onOpenContact }) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-leader-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-7');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative z-10 min-h-screen pt-20 pb-0">
      {/* =========================================================================
          1. EDITORIAL HERO HEADER
         ========================================================================= */}
      <header className="relative overflow-hidden bg-[#0a132c] border-b border-indigo-500/25">
        <DirectorHeroArtwork />

        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/60 hover:bg-slate-950/85 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-24">
          <div
            data-leader-reveal
            className="opacity-0 translate-y-7 transition-all duration-700 ease-out space-y-8"
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-cyan-300">
              <span className="w-10 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-400" />
              <span>TALENTIC 360.AI · LEADERSHIP</span>
            </div>

            <h1 className="font-display font-black uppercase tracking-[-0.04em] leading-[0.9] text-[28px] sm:text-6xl lg:text-8xl">
              <span className="block text-white">THE PEOPLE</span>
              <span
                className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300"
              >
                BEHIND THE ECOSYSTEM.
              </span>
            </h1>

            <div className="max-w-3xl lg:ml-auto text-base sm:text-xl leading-relaxed text-slate-300 pt-2">
              <p className="font-semibold text-white mb-1.5">
                Different generations. Different strengths. One connected direction.
              </p>
              <p>
                Meet the leadership whose experience across workforce operations, technology and organisational development contributes to the ecosystem behind Talentic 360.AI.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          2. LEADERSHIP PROFILES (01, 02, 03)
         ========================================================================= */}
      {LEADERSHIP_PROFILES.map((leader, idx) => {
        const isAlt = idx % 2 === 1;
        return (
          <section
            key={leader.num}
            className={`relative overflow-hidden border-t border-slate-200/80 dark:border-slate-800/80 py-16 sm:py-24 ${
              isAlt
                ? 'bg-slate-50/90 dark:bg-[#070d20]/70'
                : 'bg-white/90 dark:bg-[#050a18]/50'
            }`}
          >
            <LeaderSectionOrnament flip={isAlt} />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Portrait Column */}
                <div
                  data-leader-reveal
                  className={`lg:col-span-5 relative mt-8 lg:mt-0 opacity-0 translate-y-7 transition-all duration-700 ease-out ${
                    isAlt ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {/* Large Outlined Index Number */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-10 sm:-top-12 right-2 sm:-right-4 z-20 font-display font-black text-7xl sm:text-9xl leading-none text-transparent"
                    style={{
                      WebkitTextStroke: '1.5px rgba(99, 102, 241, 0.42)',
                    }}
                  >
                    {leader.num}
                  </div>

                  {/* Chamfered Portrait Container */}
                  <div
                    className="group relative overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200 dark:from-[#121d42] dark:to-[#0a1128] border border-slate-200/80 dark:border-indigo-500/25 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] h-[440px] sm:h-[540px] lg:h-[600px]"
                    style={{
                      clipPath:
                        'polygon(0 0, 91% 0, 100% 9%, 100% 100%, 9% 100%, 0 91%)',
                    }}
                  >
                    <img
                      src={leader.image}
                      alt={leader.fullName}
                      className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a132c]/35 to-transparent"
                    />
                  </div>

                  {/* Decorative Concentric Ring Accent */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 rounded-full border border-indigo-500/30 dark:border-cyan-400/25"
                  >
                    <div className="absolute inset-6 rounded-full border border-slate-900/15 dark:border-white/15" />
                  </div>
                </div>

                {/* Copy Column */}
                <div
                  data-leader-reveal
                  className={`lg:col-span-7 opacity-0 translate-y-7 transition-all duration-700 ease-out ${
                    isAlt ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-cyan-400 mb-4">
                    <span className="w-6 h-[2px] bg-gradient-to-r from-[#2c60ea] to-[#783cec]" />
                    <span>{leader.profileLabel}</span>
                  </div>

                  <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-[-0.03em] text-slate-900 dark:text-white mb-5">
                    {leader.firstName}
                    <br />
                    <span className="bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#6366f1] dark:from-cyan-300 dark:via-indigo-300 dark:to-purple-300 bg-clip-text text-transparent">
                      {leader.lastName}
                    </span>
                  </h2>

                  <h3 className="font-display text-xl sm:text-2xl lg:text-[26px] font-semibold leading-snug text-slate-800 dark:text-slate-100 mb-6 pb-5 border-b border-slate-200/80 dark:border-slate-800">
                    {leader.subtitle}
                  </h3>

                  <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-[1.8]">
                    {leader.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* =========================================================================
          3. CLOSING BANNER ("ONE ECOSYSTEM — EXPERIENCE MEETS EVOLUTION.")
         ========================================================================= */}
      <section className="relative overflow-hidden bg-[#0a132c] text-white border-t border-indigo-500/25 py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(120,60,236,0.28),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(44,96,234,0.25),transparent_55%)]"
        />
        <LeaderSectionOrnament />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div
              data-leader-reveal
              className="lg:col-span-5 opacity-0 translate-y-7 transition-all duration-700 ease-out"
            >
              <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-cyan-300 mb-4">
                <span className="w-8 h-[2px] bg-cyan-400" />
                <span>ONE ECOSYSTEM</span>
              </div>
              <h2 className="font-display font-black uppercase tracking-[-0.04em] leading-[0.9] text-4xl sm:text-6xl lg:text-7xl">
                EXPERIENCE
                <br />
                MEETS
                <br />
                <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                  EVOLUTION.
                </span>
              </h2>
            </div>

            <div
              data-leader-reveal
              className="lg:col-span-7 opacity-0 translate-y-7 transition-all duration-700 ease-out space-y-6"
            >
              <p className="text-lg sm:text-xl leading-relaxed text-slate-300">
                Talentic 360.AI brings together perspectives shaped by{' '}
                <strong className="font-semibold text-white">
                  workforce operations, entrepreneurship, technology and organisational leadership
                </strong>{' '}
                — creating an ecosystem built to connect people, institutions and organisations with evolving opportunities.
              </p>

              <div>
                <AttractiveActionButton
                  label="Connect With Leadership"
                  onClick={onOpenContact}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#050b1c] text-slate-400 border-t border-indigo-500/20 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-[11px] font-semibold uppercase tracking-[0.16em]">
          TALENTIC 360.AI · HR &amp; WORKFORCE SOLUTIONS ECOSYSTEM · LEADERSHIP
        </div>
      </div>
    </div>
  );
}
