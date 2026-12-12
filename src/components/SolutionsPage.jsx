import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  GraduationCap,
  Landmark,
  Layers,
  Lightbulb,
  Network,
  Sparkles,
  Target,
  Users,
  Wrench,
} from 'lucide-react';
import { siteData } from '../data/content';
import {
  ACADEMIC_OVERVIEW,
  ACADEMIC_CONNECT,
  STUDENT_APPRENTICESHIPS,
  CERTIFICATIONS_SKILLS,
  POST_GRADUATE_PROGRAMS,
} from '../data/solutionsData';
import {
  VocationalOverviewSection,
  VocationalTradeSection,
  VocationalApprenticeshipsSection,
  VocationalReadinessSection,
  VocationalCareerSection,
  AttractiveActionButton,
} from './VocationalSections';
import {
  CorporateWorkforceSection,
  CorporateHrmsSection,
  CorporateTalentAcquisitionSection,
  CorporateTrainingSection,
  CorporateVerificationSection,
} from './CorporateSections';
import {
  GovOverviewSection,
  GovNapsSection,
  GovNatsSection,
  GovSkillIndiaSection,
  GovPublicSectorSection,
} from './GovernmentSections';

const MAIN_PROGRAMS = [
  { id: 'academic', label: 'Academic Programs', icon: GraduationCap, badge: 'Higher Ed & Students' },
  { id: 'vocational', label: 'Vocational Programs', icon: Wrench, badge: 'Trades & Skills' },
  { id: 'corporate', label: 'Corporate Programs', icon: Building2, badge: 'Enterprise & MNCs' },
  { id: 'government', label: 'Government Programs', icon: Landmark, badge: 'Public & National' },
];

const ACADEMIC_SUB_TABS = [
  { id: 'overview', label: 'Academic Programs' },
  { id: 'connect', label: 'Academic & Industry Connect' },
  { id: 'apprenticeships', label: 'Student Apprenticeships' },
  { id: 'certifications', label: 'Certifications & Skills' },
  { id: 'postgrad', label: 'Post-Graduate Programs' },
];

const VOCATIONAL_SUB_TABS = [
  { id: 'overview', label: 'Vocational Programs' },
  { id: 'trade', label: 'Technical & Trade Training' },
  { id: 'apprenticeships', label: 'Apprenticeship Pathways' },
  { id: 'readiness', label: 'Workforce Readiness' },
  { id: 'career', label: 'Career Advancement' },
];

const CORPORATE_SUB_TABS = [
  { id: 'workforce', label: 'Workforce Solutions' },
  { id: 'hrms', label: 'HRMS & Workforce Management' },
  { id: 'acquisition', label: 'Talent Acquisition' },
  { id: 'training', label: 'Corporate Training' },
  { id: 'verification', label: 'Workforce Verification' },
];

const GOVERNMENT_SUB_TABS = [
  { id: 'overview', label: 'Government Programs' },
  { id: 'naps', label: 'NAPS' },
  { id: 'nats', label: 'NATS' },
  { id: 'skillindia', label: 'Skill India & PMKVY' },
  { id: 'publicsector', label: 'Public Sector Initiatives' },
];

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

function AcademicOverviewSection({ onOpenContact }) {
  const data = ACADEMIC_OVERVIEW;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

      {/* Four Key Areas */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-black font-display tracking-tight text-slate-900 dark:text-white">
          Our Academic Programs Focus On Four Key Areas
        </h3>

        {(() => {
          const areaThemes = [
            {
              fill: '#2563eb',
              rim: '#1d4ed8',
              border: 'border-[#2563eb]',
              tabBg: 'bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8]',
              dot: 'bg-[#2563eb]',
              icon: Building2,
              pos: { left: '45.3%', top: '20.4%' },
            },
            {
              fill: '#0891b2',
              rim: '#0e7490',
              border: 'border-[#0891b2]',
              tabBg: 'bg-gradient-to-br from-[#06b6d4] to-[#0e7490]',
              dot: 'bg-[#0891b2]',
              icon: BookOpen,
              pos: { left: '67%', top: '37.8%' },
            },
            {
              fill: '#7c3aed',
              rim: '#6d28d9',
              border: 'border-[#7c3aed]',
              tabBg: 'bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9]',
              dot: 'bg-[#7c3aed]',
              icon: Briefcase,
              pos: { left: '67%', top: '62.2%' },
            },
            {
              fill: '#e11d48',
              rim: '#be123c',
              border: 'border-[#e11d48]',
              tabBg: 'bg-gradient-to-br from-[#f43f5e] to-[#be123c]',
              dot: 'bg-[#e11d48]',
              icon: Award,
              pos: { left: '45.3%', top: '79.6%' },
            },
          ];

          return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
              {/* Left: Semicircular 4-Slice Radial Infographic + Overlapping Hub */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[320/400]">
                  <svg
                    viewBox="0 0 320 400"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full drop-shadow-[0_14px_24px_rgba(15,23,42,0.16)] select-none"
                    aria-hidden="true"
                  >
                    {/* Slice 1: -90deg to -45deg */}
                    <path d="M 96 200 L 96 16 A 184 184 0 0 1 226.1 69.9 Z" fill="#1d4ed8" />
                    <path d="M 96 200 L 96 24 A 176 176 0 0 1 220.4 75.6 Z" fill="#2563eb" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />

                    {/* Slice 2: -45deg to 0deg */}
                    <path d="M 96 200 L 226.1 69.9 A 184 184 0 0 1 280 200 Z" fill="#0e7490" />
                    <path d="M 96 200 L 220.4 75.6 A 176 176 0 0 1 272 200 Z" fill="#0891b2" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />

                    {/* Slice 3: 0deg to +45deg */}
                    <path d="M 96 200 L 280 200 A 184 184 0 0 1 226.1 330.1 Z" fill="#6d28d9" />
                    <path d="M 96 200 L 272 200 A 176 176 0 0 1 220.4 324.4 Z" fill="#7c3aed" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />

                    {/* Slice 4: +45deg to +90deg */}
                    <path d="M 96 200 L 226.1 330.1 A 184 184 0 0 1 96 384 Z" fill="#be123c" />
                    <path d="M 96 200 L 220.4 324.4 A 176 176 0 0 1 96 376 Z" fill="#e11d48" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
                  </svg>

                  {/* Slice Icons & Numbers */}
                  {data.fourAreas.map((area, i) => {
                    const t = areaThemes[i % areaThemes.length];
                    const Icon = t.icon;
                    return (
                      <div
                        key={area}
                        style={{
                          left: t.pos.left,
                          top: t.pos.top,
                          transform: 'translate(-50%, -50%)',
                        }}
                        className="absolute flex flex-col items-center justify-center text-white pointer-events-none select-none"
                      >
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 mb-0.5 drop-shadow-sm" />
                        <span className="font-mono font-extrabold text-[11px] tracking-wider opacity-95">
                          0{i + 1}
                        </span>
                      </div>
                    );
                  })}

                  {/* Overlapping Center Hub Circle */}
                  <div
                    style={{
                      left: '30%',
                      top: '50%',
                      width: '46%',
                      aspectRatio: '1 / 1',
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="absolute rounded-full p-1.5 bg-gradient-to-br from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-[0_10px_25px_rgba(15,23,42,0.28)] flex items-center justify-center"
                  >
                    <div className="w-full h-full rounded-full bg-white dark:bg-[#0f172a] border-2 border-white/80 dark:border-slate-700 shadow-inner flex flex-col items-center justify-center text-center px-2">
                      <span className="font-display font-black text-xs sm:text-sm tracking-tight text-slate-900 dark:text-white leading-tight uppercase">
                        Academic
                      </span>
                      <span className="font-mono font-semibold text-[9px] sm:text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase mt-0.5">
                        Programs
                      </span>
                      <div className="flex items-center gap-1.5 mt-2">
                        {areaThemes.map((t, idx) => (
                          <span key={idx} className={`w-2 h-2 rounded-full ${t.dot}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: 4 Stacked 3D-Framed Numbered Bars */}
              <div className="lg:col-span-7 space-y-3.5">
                {data.fourAreas.map((area, i) => {
                  const t = areaThemes[i % areaThemes.length];
                  return (
                    <div
                      key={area}
                      className={`group flex items-stretch rounded-xl overflow-hidden border-2 ${t.border} bg-white dark:bg-[#111936] shadow-[0_8px_18px_-6px_rgba(15,23,42,0.16)] dark:shadow-[0_8px_18px_-6px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-translate-y-0.5`}
                    >
                      <div
                        className={`w-16 sm:w-20 shrink-0 ${t.tabBg} text-white flex items-center justify-center shadow-inner`}
                      >
                        <span className="font-display font-black text-xl sm:text-2xl tracking-tight">
                          0{i + 1}
                        </span>
                      </div>
                      <div className="flex-1 px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 bg-gradient-to-b from-slate-50/70 to-white dark:from-[#162044]/60 dark:to-[#0f172a]">
                        <span className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                          {area}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Higher Education Partnerships */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-8">
        <div>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mb-3">
            {data.partnerships.title}
          </h3>
          <div className="space-y-2.5 max-w-4xl text-slate-600 dark:text-slate-300 leading-relaxed">
            {data.partnerships.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.partnerships.pillars.map((item, idx) => {
            const bracketColor = ['#2563eb', '#7c3aed', '#e11d48'][idx % 3];
            return (
              <div key={item.title} className="relative group flex">
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: bracketColor,
                    clipPath: 'polygon(0 0, 58% 0, 46% 14%, 14% 14%, 14% 40%, 0 50%)',
                  }}
                  className="absolute -inset-[5px] rounded-[20px] pointer-events-none transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <div
                  aria-hidden="true"
                  style={{
                    backgroundColor: bracketColor,
                    clipPath: 'polygon(100% 100%, 42% 100%, 54% 86%, 86% 86%, 86% 60%, 100% 50%)',
                  }}
                  className="absolute -inset-[5px] rounded-[20px] pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
                <div className="relative z-10 w-full rounded-2xl p-5 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_28px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)]">
                  <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">
            {data.partnerships.strengthenTitle}
          </h4>
          <CheckPillList items={data.partnerships.strengthenList} cols="sm:grid-cols-2 lg:grid-cols-4" />
          <p className="text-sm sm:text-base font-medium text-indigo-700 dark:text-cyan-300 pt-1">
            {data.partnerships.closing}
          </p>
        </div>
      </div>

      {/* Skill Enhancement Courses */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            {data.skillCourses.subtitle}
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1 mb-3">
            {data.skillCourses.title}
          </h3>
          <div className="space-y-2 max-w-4xl text-slate-600 dark:text-slate-300 leading-relaxed">
            {data.skillCourses.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
            Areas of Development
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.skillCourses.areas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
              >
                <h5 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                  {area.title}
                </h5>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200">
          {data.skillCourses.closing}
        </p>
      </div>

      {/* Student Apprenticeships & Certification Teasers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {data.apprenticeshipTeaser.subtitle}
            </span>
            <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white mt-1 mb-2">
              {data.apprenticeshipTeaser.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {data.apprenticeshipTeaser.intro}
            </p>
          </div>
          <CheckPillList items={data.apprenticeshipTeaser.exposures} cols="sm:grid-cols-2" />
          <FlowChain
            label={data.apprenticeshipTeaser.journeyTitle}
            steps={data.apprenticeshipTeaser.journeyFlow}
          />
          <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
            {data.apprenticeshipTeaser.closing.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {data.certificationTeaser.subtitle}
            </span>
            <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white mt-1 mb-2">
              {data.certificationTeaser.title}
            </h3>
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {data.certificationTeaser.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <CheckPillList items={data.certificationTeaser.contributions} cols="sm:grid-cols-2" />
          <div className="space-y-3 pt-1">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {data.certificationTeaser.journeyTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.certificationTeaser.steps.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
                >
                  <div className="text-xs font-mono font-bold text-indigo-600 dark:text-cyan-400 mb-0.5">
                    0{i + 1}. {step.title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Audience & Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
              {data.audience.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{data.audience.subtitle}</p>
          </div>
          <div className="space-y-3">
            {data.audience.groups.map((grp) => (
              <div
                key={grp.title}
                className="rounded-xl p-4 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
              >
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                  {grp.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">{grp.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
                {data.outcomes.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {data.outcomes.subtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {data.outcomes.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl p-4 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
                >
                  <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-[#2c60ea] to-[#783cec] p-5 text-white">
            <h4 className="font-display font-bold text-base mb-1">{data.outcomes.closingTitle}</h4>
            <p className="text-xs sm:text-sm text-white/90 mb-3">{data.outcomes.closingDesc}</p>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-indigo-700 font-bold text-xs hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Partner With Us <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AcademicConnectSection() {
  const data = ACADEMIC_CONNECT;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />

      {/* Three Essential Stakeholders */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-8">
        <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
          Connecting Three Essential Stakeholders
        </h3>

        {(() => {
          const circleThemes = [
            {
              bg: 'bg-gradient-to-br from-[#27406e] via-[#2e4b82] to-[#375996] dark:from-[#17284a] dark:via-[#1e335e] dark:to-[#274175]',
              ring: 'ring-slate-400/25 dark:ring-sky-400/20',
              shadow: 'shadow-[0_12px_26px_-8px_rgba(30,51,94,0.45)] border border-white/15',
            },
            {
              bg: 'bg-gradient-to-br from-[#383b75] via-[#43468a] to-[#4f529e] dark:from-[#212554] dark:via-[#2a2f69] dark:to-[#343a7d]',
              ring: 'ring-indigo-400/25 dark:ring-indigo-400/20',
              shadow: 'shadow-[0_12px_26px_-8px_rgba(67,70,138,0.45)] border border-white/15',
            },
            {
              bg: 'bg-gradient-to-br from-[#244c63] via-[#2b5b75] to-[#346c8a] dark:from-[#153142] dark:via-[#1c4057] dark:to-[#24506b]',
              ring: 'ring-cyan-500/25 dark:ring-cyan-400/20',
              shadow: 'shadow-[0_12px_26px_-8px_rgba(36,76,99,0.45)] border border-white/15',
            },
          ];
          const centerPositions = ['18.75%', '50%', '81.25%'];

          return (
            <>
              {/* Desktop Horizontal Connected Wave Circles (lg+) */}
              <div className="hidden lg:block py-2">
                <div className="relative w-full max-w-[1020px] mx-auto aspect-[3/1]">
                  {/* Continuous outer gradient ribbon + subtle inner ring */}
                  <svg
                    viewBox="0 0 960 320"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute inset-0 w-full h-full pointer-events-none select-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="stakeholdersWaveGradH" x1="36" y1="160" x2="924" y2="160" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#3b578c" stopOpacity="0.85" />
                        <stop offset="50%" stopColor="#525699" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#386b85" stopOpacity="0.85" />
                      </linearGradient>
                      <radialGradient id="stakeholdersFloorShadow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#0f172a" stopOpacity="0.16" />
                        <stop offset="65%" stopColor="#0f172a" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    {/* Soft ground shadow */}
                    <ellipse cx="480" cy="312" rx="410" ry="7" fill="url(#stakeholdersFloorShadow)" />

                    {/* Continuous peanut-wave outer border */}
                    <path
                      d="M 36 160 A 144 144 0 0 1 307.06 92.24 A 26 26 0 0 0 352.94 92.24 A 144 144 0 0 1 607.06 92.24 A 26 26 0 0 0 652.94 92.24 A 144 144 0 1 1 652.94 227.76 A 26 26 0 0 0 607.06 227.76 A 144 144 0 0 1 352.94 227.76 A 26 26 0 0 0 307.06 227.76 A 144 144 0 0 1 36 160 Z"
                      stroke="url(#stakeholdersWaveGradH)"
                      strokeWidth="12"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* 3 Concentric Stakeholder Circles */}
                  {data.stakeholders.map((s, idx) => {
                    const theme = circleThemes[idx % circleThemes.length];
                    return (
                      <div
                        key={s.title}
                        style={{
                          left: centerPositions[idx],
                          top: '50%',
                          width: '25.833%',
                          aspectRatio: '1 / 1',
                          transform: 'translate(-50%, -50%)',
                        }}
                        className={`absolute rounded-full p-2 bg-slate-100/90 dark:bg-[#111936] ring-1 ${theme.ring} shadow-inner flex items-center justify-center`}
                      >
                        <div
                          className={`w-full h-full rounded-full ${theme.bg} ${theme.shadow} text-white flex flex-col items-center justify-center text-center px-5 py-4 transition-transform duration-300 hover:scale-[1.03]`}
                        >
                          <h4 className="font-display font-extrabold text-[15px] xl:text-base leading-tight mb-2">
                            {s.title}
                          </h4>
                          <p className="text-[11.5px] xl:text-[12.5px] text-white/95 leading-snug">
                            {s.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile & Tablet Vertical Connected Wave Circles (< lg) */}
              <div className="lg:hidden py-1">
                <div className="relative w-full max-w-[330px] mx-auto aspect-[1/3]">
                  <svg
                    viewBox="0 0 320 960"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute inset-0 w-full h-full pointer-events-none select-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="stakeholdersWaveGradV" x1="160" y1="36" x2="160" y2="924" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#3b578c" stopOpacity="0.85" />
                        <stop offset="50%" stopColor="#525699" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#386b85" stopOpacity="0.85" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M 160 36 A 144 144 0 0 1 227.76 307.06 A 26 26 0 0 0 227.76 352.94 A 144 144 0 0 1 227.76 607.06 A 26 26 0 0 0 227.76 652.94 A 144 144 0 1 1 92.24 652.94 A 26 26 0 0 0 92.24 607.06 A 144 144 0 0 1 92.24 352.94 A 26 26 0 0 0 92.24 307.06 A 144 144 0 0 1 160 36 Z"
                      stroke="url(#stakeholdersWaveGradV)"
                      strokeWidth="12"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {data.stakeholders.map((s, idx) => {
                    const theme = circleThemes[idx % circleThemes.length];
                    return (
                      <div
                        key={s.title}
                        style={{
                          left: '50%',
                          top: centerPositions[idx],
                          width: '77.5%',
                          aspectRatio: '1 / 1',
                          transform: 'translate(-50%, -50%)',
                        }}
                        className={`absolute rounded-full p-2 bg-slate-100/90 dark:bg-[#111936] ring-1 ${theme.ring} shadow-inner flex items-center justify-center`}
                      >
                        <div
                          className={`w-full h-full rounded-full ${theme.bg} ${theme.shadow} text-white flex flex-col items-center justify-center text-center px-4 py-3`}
                        >
                          <h4 className="font-display font-extrabold text-[15px] leading-tight mb-1.5">
                            {s.title}
                          </h4>
                          <p className="text-[11px] sm:text-xs text-white/95 leading-snug">
                            {s.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          );
        })()}

        <p className="text-sm font-medium text-indigo-700 dark:text-cyan-300">
          {data.stakeholdersClosing}
        </p>
      </div>

      {/* Institution & Industry Partnerships + Industry Alignment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {data.partnerships.subtitle}
            </span>
            <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white mt-1 mb-2">
              {data.partnerships.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{data.partnerships.desc}</p>
          </div>
          <CheckPillList items={data.partnerships.opportunities} cols="sm:grid-cols-2" />
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
            {data.partnerships.closing}
          </p>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {data.alignment.subtitle}
            </span>
            <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white mt-1 mb-2">
              {data.alignment.title}
            </h3>
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {data.alignment.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <CheckPillList items={data.alignment.items} cols="sm:grid-cols-2" />
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
            {data.alignment.closing}
          </p>
        </div>
      </div>

      {/* Industry Exposure & Campus-Industry Engagement */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-8">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            {data.exposure.subtitle}
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1 mb-2">
            {data.exposure.title}
          </h3>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {data.exposure.intro}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.exposure.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-5 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1.5">
                {item.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-sm font-medium text-indigo-700 dark:text-cyan-300">
          {data.exposure.closing}
        </p>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 space-y-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {data.campusEngagement.subtitle}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1 mb-2">
              {data.campusEngagement.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {data.campusEngagement.intro}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.campusEngagement.items.map((item, idx) => {
              const bracketColor = ['#2563eb', '#7c3aed', '#e11d48'][idx % 3];
              return (
                <div key={item.title} className="relative group flex">
                  <div
                    aria-hidden="true"
                    style={{
                      backgroundColor: bracketColor,
                      clipPath: 'polygon(0 0, 58% 0, 46% 14%, 14% 14%, 14% 40%, 0 50%)',
                    }}
                    className="absolute -inset-[5px] rounded-[20px] pointer-events-none transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      backgroundColor: bracketColor,
                      clipPath: 'polygon(100% 100%, 42% 100%, 54% 86%, 86% 86%, 86% 60%, 100% 50%)',
                    }}
                    className="absolute -inset-[5px] rounded-[20px] pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                  <div className="relative z-10 w-full rounded-2xl p-5 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_28px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)]">
                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Student Development Flow */}
      <div className="space-y-4">
        <FlowChain
          label={`${data.studentFlow.title} — ${data.studentFlow.subtitle}`}
          steps={data.studentFlow.steps}
        />
        <p className="text-sm text-slate-600 dark:text-slate-300 px-1">{data.studentFlow.closing}</p>
      </div>

      {/* Apprenticeship & Skill Integration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {data.apprenticeshipIntegration.subtitle}
            </span>
            <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white mt-1 mb-2">
              {data.apprenticeshipIntegration.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{data.apprenticeshipIntegration.desc}</p>
          </div>
          <CheckPillList items={data.apprenticeshipIntegration.items} cols="sm:grid-cols-2" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {data.apprenticeshipIntegration.note}
          </p>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              {data.skillCertIntegration.subtitle}
            </span>
            <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white mt-1 mb-2">
              {data.skillCertIntegration.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{data.skillCertIntegration.desc}</p>
          </div>
          <CheckPillList items={data.skillCertIntegration.items} cols="sm:grid-cols-2" />
          <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
            {data.skillCertIntegration.closing}
          </p>
        </div>
      </div>

      {/* Benefits: Institutions, Students, Industry */}
      {(() => {
        const benefitGroups = [
          {
            num: '01',
            title: 'Benefits for Educational Institutions',
            items: data.benefits.institutions,
            icon: Landmark,
            armBg: 'bg-[#334e7d] dark:bg-[#27406e]',
            cardBg: 'bg-gradient-to-b from-[#334e7d] via-[#2c446e] to-[#233759] dark:from-[#1b2b4a] dark:via-[#16233d] dark:to-[#111b30]',
            badgeBg: 'bg-[#334e7d] dark:bg-[#27406e]',
            dotBg: 'bg-[#334e7d]',
            shadow: 'shadow-[0_14px_30px_-10px_rgba(35,55,89,0.4)] border border-slate-300/20 dark:border-slate-700/60',
          },
          {
            num: '02',
            title: 'Benefits for Students',
            items: data.benefits.students,
            icon: GraduationCap,
            armBg: 'bg-[#43468a] dark:bg-[#383b75]',
            cardBg: 'bg-gradient-to-b from-[#43468a] via-[#3a3d78] to-[#2f3163] dark:from-[#242854] dark:via-[#1e2147] dark:to-[#171938]',
            badgeBg: 'bg-[#43468a] dark:bg-[#383b75]',
            dotBg: 'bg-[#43468a]',
            shadow: 'shadow-[0_14px_30px_-10px_rgba(47,49,99,0.4)] border border-slate-300/20 dark:border-slate-700/60',
          },
          {
            num: '03',
            title: 'Benefits for Industry',
            items: data.benefits.industry,
            icon: Building2,
            armBg: 'bg-[#2b5b75] dark:bg-[#244c63]',
            cardBg: 'bg-gradient-to-b from-[#2b5b75] via-[#244e66] to-[#1c3e52] dark:from-[#183547] dark:via-[#132b3b] dark:to-[#0f222e]',
            badgeBg: 'bg-[#2b5b75] dark:bg-[#244c63]',
            dotBg: 'bg-[#2b5b75]',
            shadow: 'shadow-[0_14px_30px_-10px_rgba(28,62,82,0.4)] border border-slate-300/20 dark:border-slate-700/60',
          },
        ];

        return (
          <div className="relative pt-2">
            {/* Top Center Hub + Branching Connector Arms (Desktop lg+) */}
            <div className="hidden lg:block relative h-44 mb-0">
              {/* Left Slate-Blue L-Connector Arm (from center to col 1 center 16.666%) */}
              <div
                className="absolute top-[74px] left-[16.666%] right-1/2 h-[106px] pointer-events-none"
                aria-hidden="true"
              >
                <div className="w-full h-full border-t-[26px] border-l-[26px] border-[#334e7d] dark:border-[#27406e] rounded-tl-2xl" />
              </div>

              {/* Right Steel-Teal L-Connector Arm (from center to col 3 center 83.333%) */}
              <div
                className="absolute top-[74px] left-1/2 right-[16.666%] h-[106px] pointer-events-none"
                aria-hidden="true"
              >
                <div className="w-full h-full border-t-[26px] border-r-[26px] border-[#2b5b75] dark:border-[#244c63] rounded-tr-2xl" />
              </div>

              {/* Center Indigo-Slate Vertical Connector Arm */}
              <div
                className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[26px] h-[100px] bg-[#43468a] dark:bg-[#383b75] pointer-events-none"
                aria-hidden="true"
              />

              {/* Top Center 3D Circular Hub */}
              <div className="relative z-10 mx-auto w-40 h-40 rounded-full p-2 bg-gradient-to-b from-white to-slate-200 dark:from-slate-800 dark:to-slate-900 shadow-[0_16px_34px_rgba(15,23,42,0.2)] flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-gradient-to-b from-slate-50 to-white dark:from-[#0f172a] dark:to-[#111936] border border-slate-200/80 dark:border-slate-700/80 flex flex-col items-center justify-center text-center px-3">
                  <span className="font-display font-black text-base tracking-tight text-slate-800 dark:text-white uppercase leading-tight">
                    Benefits
                  </span>
                  <span className="font-mono font-semibold text-[10px] tracking-widest text-slate-500 dark:text-slate-400 uppercase mt-0.5">
                    Ecosystem
                  </span>
                  <div className="flex items-center gap-2 mt-2.5">
                    {benefitGroups.map((g) => (
                      <span key={g.num} className={`w-2.5 h-2.5 rounded-full ${g.dotBg}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Infographic Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch">
              {benefitGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.title} className="relative flex flex-col items-center">
                    {/* Numbered Connector Stem */}
                    <div
                      className={`w-10 h-11 ${group.armBg} rounded-t-xl lg:rounded-t-none flex items-center justify-center text-white font-display font-black text-base tracking-wide shadow-sm z-10`}
                    >
                      {group.num}
                    </div>

                    {/* Overlapping White/Dark 3D Circle Badge */}
                    <div className="relative z-20 -mt-2 -mb-14 w-28 h-28 rounded-full p-2 bg-gradient-to-b from-white to-slate-200 dark:from-slate-800 dark:to-slate-900 shadow-[0_12px_26px_rgba(15,23,42,0.22)] flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-gradient-to-b from-slate-50 to-white dark:from-[#0f172a] dark:to-[#111936] border border-slate-200/70 dark:border-slate-700/80 flex items-center justify-center">
                        <div className={`w-14 h-14 rounded-full ${group.badgeBg} text-white flex items-center justify-center shadow-md`}>
                          <Icon className="w-7 h-7" />
                        </div>
                      </div>
                    </div>

                    {/* Colored Rounded Column Card */}
                    <div
                      className={`w-full flex-1 rounded-3xl ${group.cardBg} ${group.shadow} pt-16 pb-6 px-5 text-white flex flex-col`}
                    >
                      <h3 className="font-display font-black text-xl text-center text-white mb-5 leading-snug">
                        {group.title}
                      </h3>
                      <div className="space-y-3 flex-1">
                        {group.items.map((item) => (
                          <div
                            key={item.title}
                            className="rounded-xl p-3.5 bg-white/95 dark:bg-[#0b1126]/95 text-slate-900 dark:text-white border border-white/40 dark:border-slate-700/70 shadow-sm"
                          >
                            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-0.5">
                              {item.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* Connect Model + Ecosystem Closing */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-10 text-white border border-indigo-500/30 shadow-xl space-y-6">
        <h3 className="text-2xl font-black font-display">The Talentic 360.AI Connect Model</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.connectModel.map((node, i) => (
            <div key={node.title} className="rounded-2xl bg-white/10 border border-white/15 p-5">
              <div className="text-xs font-mono font-bold text-cyan-300 mb-1">0{i + 1}</div>
              <h4 className="font-display font-bold text-base mb-1.5">{node.title}</h4>
              <p className="text-xs sm:text-sm text-slate-200">{node.desc}</p>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h4 className="font-display font-bold text-lg">{data.ecosystemClosing.title}</h4>
            <p className="text-sm text-slate-300 max-w-3xl mt-1">{data.ecosystemClosing.desc}</p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-cyan-400/30 px-5 py-4 shrink-0">
            <div className="text-xs font-mono font-bold text-cyan-300 mb-1">
              {data.ecosystemClosing.formula}
            </div>
            <div className="text-sm font-bold">{data.ecosystemClosing.tagline}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StudentApprenticeshipsSection() {
  const data = STUDENT_APPRENTICESHIPS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="The Objective" steps={data.objectiveFlow} />

      {/* What Is a Student Apprenticeship */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          {data.whatIs.title}
        </h3>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
          {data.whatIs.intro}
        </p>
        <CheckPillList items={data.whatIs.points} />
        <p className="text-sm font-medium text-indigo-700 dark:text-cyan-300">{data.whatIs.closing}</p>
      </div>

      {/* Why Apprenticeships Matter */}
      <div className="space-y-5">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Why Apprenticeships Matter — Experience Complements Education
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.whyMatters.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl p-5 bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 shadow-sm"
            >
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 10-Step Journey */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
            From Student to Workforce-Ready Professional
          </span>
          <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
            The Student Apprenticeship Journey
          </h3>
        </div>
        {(() => {
          const stepThemes = [
            {
              color: '#2563eb',
              ringBorder: 'border-[#2563eb]',
              textColor: 'text-[#2563eb] dark:text-blue-400',
            },
            {
              color: '#0891b2',
              ringBorder: 'border-[#0891b2]',
              textColor: 'text-[#0891b2] dark:text-cyan-400',
            },
            {
              color: '#4f46e5',
              ringBorder: 'border-[#4f46e5]',
              textColor: 'text-[#4f46e5] dark:text-indigo-400',
            },
            {
              color: '#7c3aed',
              ringBorder: 'border-[#7c3aed]',
              textColor: 'text-[#7c3aed] dark:text-violet-400',
            },
            {
              color: '#e11d48',
              ringBorder: 'border-[#e11d48]',
              textColor: 'text-[#e11d48] dark:text-rose-400',
            },
          ];

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-2">
              {data.journey.map((step, idx) => {
                const theme = stepThemes[idx % stepThemes.length];
                return (
                  <div key={step.num} className="relative group flex">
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
                        className={`w-14 h-14 rounded-full border-[3px] ${theme.ringBorder} bg-slate-50/80 dark:bg-[#0b1126] flex items-center justify-center mb-3.5 shadow-sm`}
                      >
                        <span className={`font-display font-black text-lg tracking-tight ${theme.textColor}`}>
                          {step.num}
                        </span>
                      </div>
                      <h4 className={`font-display font-extrabold text-sm leading-snug mb-2 ${theme.textColor}`}>
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* What Students Can Develop + Academic Stages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            What Students Can Develop
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.developDimensions.map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-4 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
              >
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Apprenticeships for Different Academic Stages
          </h3>
          <div className="space-y-3">
            {data.academicStages.map((stage) => (
              <div
                key={stage.title}
                className="rounded-xl p-4 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
              >
                <h4 className="font-display font-bold text-sm text-indigo-600 dark:text-cyan-400 mb-1">
                  {stage.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Role of Institutions & Employers + Ecosystem + NAPS/NATS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Role of Educational Institutions
          </h3>
          <CheckPillList items={data.roles.institutions} cols="sm:grid-cols-2" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Role of Employers
          </h3>
          <CheckPillList items={data.roles.employers} cols="sm:grid-cols-2" />
        </div>
      </div>

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
        <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
          Apprenticeships Under Government-Linked Initiatives
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.govSchemes.map((s) => (
            <div
              key={s.code}
              className="rounded-2xl p-5 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-cyan-300 text-xs font-mono font-bold mb-2">
                {s.code}
              </span>
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                {s.name}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <FlowChain
        label="Apprenticeship to Employment — Experience Is Part of the Journey"
        steps={data.employmentProgression}
      />

      {(() => {
        const benefitCards = [
          {
            title: 'For Students',
            items: data.stakeholderBenefits.students,
            color: '#334e7d',
            darkColor: '#60a5fa',
            text: 'text-[#334e7d] dark:text-sky-400',
            icon: GraduationCap,
          },
          {
            title: 'For Educational Institutions',
            items: data.stakeholderBenefits.institutions,
            color: '#43468a',
            darkColor: '#a78bfa',
            text: 'text-[#43468a] dark:text-indigo-400',
            icon: Landmark,
          },
          {
            title: 'For Employers',
            items: data.stakeholderBenefits.employers,
            color: '#2b5b75',
            darkColor: '#22d3ee',
            text: 'text-[#2b5b75] dark:text-cyan-400',
            icon: Building2,
          },
        ];

        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {benefitCards.map((grp) => {
              const Icon = grp.icon;
              return (
                <div
                  key={grp.title}
                  className="relative rounded-3xl bg-white/95 dark:bg-[#0b1126]/95 border border-slate-200/80 dark:border-slate-800 pt-3 pb-5 px-4 shadow-sm flex flex-col"
                >
                  {/* Top Gable / Chevron Roof SVG */}
                  <div className="relative w-full h-12 shrink-0">
                    <svg
                      viewBox="0 0 360 48"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      className="w-full h-full pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      {/* Faint outer shadow roof */}
                      <path
                        d="M 24 32 L 174 5 Q 180 4 186 5 L 336 32"
                        stroke="currentColor"
                        className="text-slate-300 dark:text-slate-700"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      {/* Thick colored gable roof */}
                      <path
                        d="M 10 40 L 172 12 Q 180 10.5 188 12 L 350 40"
                        stroke={grp.color}
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Inner thin circuit roofline */}
                      <path
                        d="M 24 47 L 174 21 Q 180 20 186 21 L 336 47"
                        stroke={grp.color}
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                    </svg>
                  </div>

                  {/* Circuit-Framed Content Body */}
                  <div className="relative mx-5 flex-1 pt-2 pb-8 px-4 flex flex-col">
                    {/* Left vertical + bottom-left curved circuit line */}
                    <div
                      aria-hidden="true"
                      style={{ borderColor: grp.color }}
                      className="absolute left-0 top-0 bottom-3 w-1/2 border-l-[1.75px] border-b-[1.75px] rounded-bl-3xl opacity-80 pointer-events-none"
                    />

                    {/* Right vertical circuit line + terminal circle dot */}
                    <div
                      aria-hidden="true"
                      style={{ backgroundColor: grp.color }}
                      className="absolute right-0 top-0 h-[55%] w-[1.75px] opacity-80 pointer-events-none"
                    >
                      <span
                        style={{ borderColor: grp.color }}
                        className="absolute -bottom-1.5 -left-[4px] w-2.5 h-2.5 rounded-full border-2 bg-white dark:bg-[#0b1126]"
                      />
                    </div>

                    {/* Bottom center >>>> chevrons */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-[5px] left-1/2 -translate-x-1/2 flex items-center bg-white dark:bg-[#0b1126] px-1"
                    >
                      <svg width="34" height="14" viewBox="0 0 34 14" fill="none">
                        <path d="M2 2L7 7L2 12" stroke={grp.color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9 2L14 7L9 12" stroke={grp.color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M16 2L21 7L16 12" stroke={grp.color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M23 2L28 7L23 12" stroke={grp.color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>

                    {/* Icon & Title */}
                    <div className="flex flex-col items-center text-center mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-slate-50 dark:bg-[#111936] border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center mb-2.5 shadow-sm">
                        <Icon className={`w-5 h-5 ${grp.text}`} />
                      </div>
                      <h4 className="font-display font-black text-lg text-slate-900 dark:text-white">
                        {grp.title}
                      </h4>
                    </div>

                    {/* Checklist Items (exact content) */}
                    <ul className="space-y-2 flex-1">
                      {grp.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${grp.text}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        );
      })()}

      <FlowChain label="From Knowledge to Experience" steps={data.closingFlow} />
    </div>
  );
}

function CertificationsSkillsSection() {
  const data = CERTIFICATIONS_SKILLS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Our Core Focus" steps={data.focusFlow} />

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Why Skill Enhancement Matters — Closing the Gap Between Knowledge and Application
        </h3>
        <CheckPillList items={data.whyMattersPoints} cols="sm:grid-cols-2 lg:grid-cols-4" />
      </div>

      {/* 7 Skill Development Areas */}
      <div className="space-y-5">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Our Skill Development Areas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.skillAreas.map((area) => (
            <div
              key={area.title}
              className="rounded-3xl p-6 sm:p-7 bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3"
            >
              <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {area.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{area.desc}</p>
              {area.bullets && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {area.bullets.map((b) => (
                    <span
                      key={b}
                      className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Learning & Certification Journey */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          The Learning & Certification Journey
        </h3>
        {(() => {
          const certThemes = [
            { color: '#334e7d', text: 'text-[#334e7d] dark:text-sky-400', icon: Compass },
            { color: '#0891b2', text: 'text-[#0891b2] dark:text-cyan-400', icon: BookOpen },
            { color: '#4f46e5', text: 'text-[#4f46e5] dark:text-indigo-400', icon: Wrench },
            { color: '#2b5b75', text: 'text-[#2b5b75] dark:text-teal-400', icon: Sparkles },
            { color: '#43468a', text: 'text-[#43468a] dark:text-violet-400', icon: CheckCircle2 },
            { color: '#3b578c', text: 'text-[#3b578c] dark:text-blue-400', icon: Award },
            { color: '#2f5b73', text: 'text-[#2f5b73] dark:text-cyan-300', icon: Briefcase },
          ];

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 pt-4">
              {data.learningJourney.map((step, idx) => {
                const theme = certThemes[idx % certThemes.length];
                const Icon = theme.icon;

                return (
                  <div
                    key={step.num}
                    className="relative group flex rounded-2xl p-1.5 bg-white dark:bg-[#111936] border border-slate-200/80 dark:border-slate-700/70 shadow-[0_10px_24px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {/* Top-Center Arch / Dome Tab */}
                    <div
                      style={{ backgroundColor: theme.color }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 w-14 h-8 rounded-t-full rounded-b-lg shadow-sm flex items-center justify-center z-20"
                    >
                      <span className="font-display font-black text-sm text-white tracking-tight">
                        {step.num}
                      </span>
                    </div>

                    {/* Inner Colored Outline Frame */}
                    <div
                      style={{ borderColor: theme.color }}
                      className="w-full rounded-xl border-[1.5px] px-4 pt-7 pb-4 flex flex-col items-center text-center"
                    >
                      <Icon className={`w-6 h-6 mb-2.5 shrink-0 ${theme.text}`} />
                      <h4 className={`font-display font-extrabold text-sm leading-snug mb-1.5 ${theme.text}`}>
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* For Students & Fresh Graduates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Skill Enhancement for Students — Prepare While You Learn
          </h3>
          <CheckPillList items={data.forStudents} cols="sm:grid-cols-2" />
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Skill Enhancement for Fresh Graduates — Strengthen the Transition
          </h3>
          <CheckPillList items={data.forGraduates} cols="sm:grid-cols-2" />
        </div>
      </div>

      <FlowChain
        label="Certification as Part of the Academic Journey"
        steps={data.academicJourneyFlow}
      />

      {/* Benefits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Benefits for Students & Participants
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.benefitsStudents.map((b) => (
              <div
                key={b.title}
                className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
              >
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-0.5">
                  {b.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Benefits for Educational Institutions
          </h3>
          <CheckPillList items={data.benefitsInstitutions} cols="sm:grid-cols-2" />
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-to-r from-[#2c60ea] to-[#783cec] p-6 sm:p-8 text-white">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-200 mb-1">
          {data.closingFormula}
        </p>
        <h3 className="text-xl sm:text-2xl font-black font-display">{data.closingTagline}</h3>
      </div>
    </div>
  );
}

function PostGraduateSection() {
  const data = POST_GRADUATE_PROGRAMS;
  return (
    <div className="space-y-12">
      <PillarHeader eyebrow={data.eyebrow} title={data.title} intro={data.intro} />
      <FlowChain label="Building the Next Stage of Learning" steps={data.ecosystemFlow} />

      {/* Our Approach */}
      <div className="space-y-5">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          Our Approach to Post-Graduate Learning — Academic Depth With Professional Relevance
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.approachAreas.map((area) => (
            <div
              key={area.title}
              className="rounded-2xl p-5 bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 shadow-sm"
            >
              <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                {area.title}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{area.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Audience + Journey */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            Who Are Our Post-Graduate Programs For?
          </h3>
          <div className="space-y-3">
            {data.audience.map((a) => (
              <div
                key={a.title}
                className="rounded-xl p-4 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
              >
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-1">
                  {a.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
          <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
            The Post-Graduate Learning Journey
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.journey.map((step) => (
              <div
                key={step.num}
                className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
              >
                <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                  {step.num}. {step.title}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What Every Program Will Clearly Show */}
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
          What Every Program Will Clearly Show
        </h3>
        {(() => {
          const profileThemes = [
            {
              color: '#2563eb',
              ringBorder: 'border-[#2563eb]',
              textColor: 'text-[#2563eb] dark:text-blue-400',
            },
            {
              color: '#7c3aed',
              ringBorder: 'border-[#7c3aed]',
              textColor: 'text-[#7c3aed] dark:text-violet-400',
            },
            {
              color: '#e11d48',
              ringBorder: 'border-[#e11d48]',
              textColor: 'text-[#e11d48] dark:text-rose-400',
            },
          ];

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {data.profileItems.map((item, idx) => {
                const theme = profileThemes[idx % profileThemes.length];
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <div key={item.title} className="relative group flex">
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
                        className={`w-14 h-14 rounded-full border-[3px] ${theme.ringBorder} bg-slate-50/80 dark:bg-[#0b1126] flex items-center justify-center mb-3.5 shadow-sm`}
                      >
                        <span className={`font-display font-black text-lg tracking-tight ${theme.textColor}`}>
                          {num}
                        </span>
                      </div>
                      <h4 className={`font-display font-extrabold text-sm sm:text-base leading-snug mb-2 ${theme.textColor}`}>
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* Beyond Qualification, Institutions & Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Beyond the Qualification
          </h3>
          <div className="space-y-3">
            {data.beyondQualification.map((b) => (
              <div key={b.title} className="rounded-xl p-3.5 bg-slate-50 dark:bg-[#111936]/80">
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{b.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            For Educational Institutions
          </h3>
          <CheckPillList items={data.institutionCollab} cols="grid-cols-1" />
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 className="text-xl font-black font-display text-slate-900 dark:text-white">
            Choosing the Right Post-Graduate Path
          </h3>
          <CheckPillList items={data.choosingChecklist} cols="grid-cols-1" />
        </div>
      </div>

      <FlowChain label="From Graduate to Advanced Learner" steps={data.closingFlow} />

      <div className="rounded-3xl bg-gradient-to-r from-[#0d1b3e] via-[#172554] to-[#1e1b4b] p-6 sm:p-8 text-white border border-indigo-500/30">
        <h3 className="text-xl sm:text-2xl font-black font-display mb-2">{data.closingTitle}</h3>
        <p className="text-sm sm:text-base text-slate-200 max-w-4xl">{data.closingDesc}</p>
      </div>
    </div>
  );
}

function OtherProgramOverview({ programId, onOpenContact }) {
  const matched = siteData.programs.find((p) => p.id === programId);
  if (!matched) return null;

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-400/30 text-indigo-700 dark:text-cyan-300 text-xs font-mono font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          {matched.name}
        </div>
        <h2 className="text-3xl sm:text-4xl font-black font-display text-slate-900 dark:text-white">
          {matched.name}
        </h2>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
          {matched.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {matched.features.map((feat) => (
            <div
              key={feat.title}
              className="rounded-2xl p-6 bg-slate-50/90 dark:bg-[#111936]/80 border border-slate-200/80 dark:border-slate-700/70"
            >
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            Enquire About {matched.name}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SolutionsPage({
  onBackHome,
  onOpenContact,
  initialProgram = 'academic',
  initialAcademicSubTab = 'overview',
}) {
  const [activeProgram, setActiveProgram] = useState(initialProgram);
  const [academicSubTab, setAcademicSubTab] = useState(
    initialAcademicSubTab === 'all' || !initialAcademicSubTab ? 'overview' : initialAcademicSubTab
  );
  const [vocationalSubTab, setVocationalSubTab] = useState('overview');
  const [corporateSubTab, setCorporateSubTab] = useState('workforce');
  const [governmentSubTab, setGovernmentSubTab] = useState('overview');

  useEffect(() => {
    setActiveProgram(initialProgram || 'academic');
    setAcademicSubTab(
      initialAcademicSubTab === 'all' || !initialAcademicSubTab ? 'overview' : initialAcademicSubTab
    );
  }, [initialProgram, initialAcademicSubTab]);

  return (
    <div className="relative z-10 min-h-screen pt-20 pb-16">
      {/* =========================================================================
          1. HERO BANNER WITH TOP-LEFT BACK TO HOME + 4 PROGRAM TABS
         ========================================================================= */}
      {/* Mobile & Tablet Hero: Clear Top Image + Content Below (< lg) */}
      <section className="lg:hidden bg-[#0a132c] border-b border-indigo-500/25">
        <div className="relative w-full h-60 sm:h-72 overflow-hidden">
          <img
            src="/assets/solutions-hero-bg.jpg"
            alt="Talentic 360.AI Solutions"
            className="w-full h-full object-cover object-[50%_40%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a132c] via-[#0a132c]/65 to-transparent pointer-events-none"
          />
          <button
            type="button"
            onClick={onBackHome}
            className="absolute top-3 left-3 sm:top-4 sm:left-5 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/60 hover:bg-slate-950/85 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
        </div>

        <div className="relative z-10 -mt-10 px-4 sm:px-6 pt-0 pb-8 space-y-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black font-display tracking-tight text-white leading-[1.12] mb-2.5">
              Comprehensive{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                Workforce &amp; Learning
              </span>{' '}
              Solutions
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Explore our four core program ecosystems — Academic, Vocational, Corporate, and Government — built to transform education, skills, and organizational capability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MAIN_PROGRAMS.map((prog) => {
              const Icon = prog.icon;
              const isActive = activeProgram === prog.id;
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => setActiveProgram(prog.id)}
                  className={`group rounded-2xl p-3.5 text-left border transition-all duration-200 cursor-pointer flex items-center gap-3 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] border-transparent text-white shadow-xl'
                      : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-cyan-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider block ${
                        isActive ? 'text-cyan-100' : 'text-slate-400'
                      }`}
                    >
                      {prog.badge}
                    </span>
                    <span className="font-display font-bold text-sm block truncate">
                      {prog.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Desktop Hero (lg+ untouched) */}
      <section className="hidden lg:block relative overflow-hidden bg-[#0a132c] border-b border-indigo-500/25">
        <img
          src="/assets/solutions-hero-bg.jpg"
          alt="Talentic 360.AI Solutions"
          className="absolute inset-0 w-full h-full object-cover object-[50%_46%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050a18]/95 via-[#070f26]/55 to-transparent pointer-events-none"
        />

        {/* Top-left Back to Home Button pinned to corner */}
        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/60 hover:bg-slate-950/85 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 lg:pt-44 pb-12 sm:pb-16">
          <div className="max-w-4xl">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)] leading-[1.1] mb-3">
              Comprehensive{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
                Workforce &amp; Learning
              </span>{' '}
              Solutions
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              Explore our four core program ecosystems — Academic, Vocational, Corporate, and Government — built to transform education, skills, and organizational capability.
            </p>
          </div>

          {/* 4 Main Program Switcher Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-8">
            {MAIN_PROGRAMS.map((prog) => {
              const Icon = prog.icon;
              const isActive = activeProgram === prog.id;
              return (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() => setActiveProgram(prog.id)}
                  className={`group rounded-2xl p-4 text-left border transition-all duration-200 cursor-pointer flex items-center gap-3.5 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] border-transparent text-white shadow-xl'
                      : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-cyan-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase tracking-wider block ${
                        isActive ? 'text-cyan-100' : 'text-slate-400'
                      }`}
                    >
                      {prog.badge}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base block truncate">
                      {prog.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. ACTIVE PROGRAM CONTENT
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {activeProgram === 'academic' ? (
          <div className="space-y-14">
            {/* Academic Sub-Navigation Pills */}
            <div className="flex flex-wrap items-center gap-2.5 p-2 rounded-2xl bg-white/90 dark:bg-[#0b1126]/90 border border-slate-200 dark:border-slate-800 shadow-sm">
              {ACADEMIC_SUB_TABS.map((tab) => {
                const isSelected = academicSubTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAcademicSubTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {(academicSubTab === 'all' || academicSubTab === 'overview') && (
              <AcademicOverviewSection onOpenContact={onOpenContact} />
            )}

            {(academicSubTab === 'all' || academicSubTab === 'connect') && (
              <div className={academicSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <AcademicConnectSection />
              </div>
            )}

            {(academicSubTab === 'all' || academicSubTab === 'apprenticeships') && (
              <div className={academicSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <StudentApprenticeshipsSection />
              </div>
            )}

            {(academicSubTab === 'all' || academicSubTab === 'certifications') && (
              <div className={academicSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <CertificationsSkillsSection />
              </div>
            )}

            {(academicSubTab === 'all' || academicSubTab === 'postgrad') && (
              <div className={academicSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <PostGraduateSection />
              </div>
            )}
          </div>
        ) : activeProgram === 'vocational' ? (
          <div className="space-y-14">
            {/* Vocational Sub-Navigation Pills + Attractive Action Button */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-3 rounded-2xl bg-white/95 dark:bg-[#0b1126]/95 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                {VOCATIONAL_SUB_TABS.map((tab) => {
                  const isSelected = vocationalSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setVocationalSubTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <div className="shrink-0">
                <AttractiveActionButton label="Join Vocational Program" onClick={onOpenContact} />
              </div>
            </div>

            {(vocationalSubTab === 'all' || vocationalSubTab === 'overview') && (
              <VocationalOverviewSection onOpenContact={onOpenContact} />
            )}

            {(vocationalSubTab === 'all' || vocationalSubTab === 'trade') && (
              <div className={vocationalSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <VocationalTradeSection />
              </div>
            )}

            {(vocationalSubTab === 'all' || vocationalSubTab === 'apprenticeships') && (
              <div className={vocationalSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <VocationalApprenticeshipsSection />
              </div>
            )}

            {(vocationalSubTab === 'all' || vocationalSubTab === 'readiness') && (
              <div className={vocationalSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <VocationalReadinessSection />
              </div>
            )}

            {(vocationalSubTab === 'all' || vocationalSubTab === 'career') && (
              <div className={vocationalSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <VocationalCareerSection onOpenContact={onOpenContact} />
              </div>
            )}
          </div>
        ) : activeProgram === 'corporate' ? (
          <div className="space-y-14">
            {/* Corporate Sub-Navigation Pills + Attractive Action Button */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-3 rounded-2xl bg-white/95 dark:bg-[#0b1126]/95 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                {CORPORATE_SUB_TABS.map((tab) => {
                  const isSelected = corporateSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCorporateSubTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <div className="shrink-0">
                <AttractiveActionButton label="Partner With Corporate Team" onClick={onOpenContact} />
              </div>
            </div>

            {(corporateSubTab === 'all' || corporateSubTab === 'workforce') && (
              <CorporateWorkforceSection onOpenContact={onOpenContact} />
            )}

            {(corporateSubTab === 'all' || corporateSubTab === 'hrms') && (
              <div className={corporateSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <CorporateHrmsSection />
              </div>
            )}

            {(corporateSubTab === 'all' || corporateSubTab === 'acquisition') && (
              <div className={corporateSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <CorporateTalentAcquisitionSection />
              </div>
            )}

            {(corporateSubTab === 'all' || corporateSubTab === 'training') && (
              <div className={corporateSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <CorporateTrainingSection />
              </div>
            )}

            {(corporateSubTab === 'all' || corporateSubTab === 'verification') && (
              <div className={corporateSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <CorporateVerificationSection onOpenContact={onOpenContact} />
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-14">
            {/* Government Sub-Navigation Pills + Attractive Action Button */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-3 rounded-2xl bg-white/95 dark:bg-[#0b1126]/95 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex flex-wrap items-center gap-2">
                {GOVERNMENT_SUB_TABS.map((tab) => {
                  const isSelected = governmentSubTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setGovernmentSubTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <div className="shrink-0">
                <AttractiveActionButton label="Explore Government Initiatives" onClick={onOpenContact} />
              </div>
            </div>

            {(governmentSubTab === 'all' || governmentSubTab === 'overview') && (
              <GovOverviewSection onOpenContact={onOpenContact} />
            )}

            {(governmentSubTab === 'all' || governmentSubTab === 'naps') && (
              <div className={governmentSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <GovNapsSection />
              </div>
            )}

            {(governmentSubTab === 'all' || governmentSubTab === 'nats') && (
              <div className={governmentSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <GovNatsSection />
              </div>
            )}

            {(governmentSubTab === 'all' || governmentSubTab === 'skillindia') && (
              <div className={governmentSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <GovSkillIndiaSection />
              </div>
            )}

            {(governmentSubTab === 'all' || governmentSubTab === 'publicsector') && (
              <div className={governmentSubTab === 'all' ? 'pt-10 border-t border-slate-200 dark:border-slate-800' : ''}>
                <GovPublicSectorSection onOpenContact={onOpenContact} />
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

