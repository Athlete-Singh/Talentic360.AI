import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Sparkles,
  Target,
  Users,
  Wrench,
} from 'lucide-react';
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

export function SerpentineFlowChain({ label, steps }) {
  const mutedShades = [
    '#334e7d',
    '#3b578c',
    '#43609b',
    '#4c66a6',
    '#546ab0',
    '#4f5e9e',
    '#4a558f',
    '#444c80',
    '#3e4672',
    '#374066',
  ];

  const colCount = Math.ceil(steps.length / 2);
  const row1 = steps.slice(0, colCount);
  const row2 = steps.slice(colCount);
  const emptyLeadCols = colCount - row2.length;

  const renderStepPill = (step, idx, direction = 'right') => {
    const num = String(idx + 1).padStart(2, '0');
    const bg = mutedShades[idx % mutedShades.length];
    const isLeft = direction === 'left';

    return (
      <div
        key={step}
        style={{ backgroundColor: bg }}
        className={`relative rounded-full py-1.5 px-2.5 flex items-center gap-2 shadow-sm min-h-[38px] ${
          isLeft ? 'flex-row-reverse text-right' : 'flex-row text-left'
        }`}
      >
        <span
          style={{ borderColor: bg, color: bg }}
          className="w-7 h-7 rounded-full bg-white dark:bg-slate-100 border-2 flex items-center justify-center font-display font-black text-[11px] shrink-0 shadow-sm"
        >
          {num}
        </span>
        <span className="text-[11px] font-bold text-white leading-tight flex-1">
          {step}
        </span>
        <ArrowRight
          className={`w-3.5 h-3.5 text-white/80 shrink-0 ${isLeft ? 'rotate-180' : ''}`}
        />
      </div>
    );
  };

  return (
    <div className="rounded-2xl bg-slate-50/90 dark:bg-[#0d1633]/80 border border-indigo-200/70 dark:border-indigo-500/25 p-5 sm:p-6">
      {label && (
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400 mb-4">
          {label}
        </p>
      )}

      {/* Desktop 2-Row Serpentine Flow (lg+) */}
      <div className="hidden lg:block relative pr-7">
        <div
          aria-hidden="true"
          className="absolute right-0 top-[19px] bottom-[19px] w-7 border-y-[3px] border-r-[3px] border-[#546ab0]/70 dark:border-indigo-400/50 rounded-r-full pointer-events-none"
        />

        <div className="space-y-3">
          <div
            style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
            className="grid gap-2"
          >
            {row1.map((step, i) => renderStepPill(step, i, 'right'))}
          </div>

          <div
            style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
            className="grid gap-2"
          >
            {Array.from({ length: emptyLeadCols }).map((_, i) => (
              <div key={`empty-${i}`} aria-hidden="true" />
            ))}
            {[...row2].reverse().map((step, revIdx) => {
              const origIdx = steps.length - 1 - revIdx;
              return renderStepPill(step, origIdx, 'left');
            })}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Compact Grid (< lg) */}
      <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {steps.map((step, idx) => renderStepPill(step, idx, 'right'))}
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

export function AttractiveActionButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] text-white font-display font-bold text-sm sm:text-base shadow-[0_10px_30px_rgba(120,60,236,0.38)] hover:shadow-[0_14px_38px_rgba(44,96,234,0.52)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 overflow-hidden cursor-pointer"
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
      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-8">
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

        {(() => {
          const capThemes = [
            {
              num: '01',
              color: '#2563eb',
              border: 'border-[#2563eb]',
              text: 'text-[#2563eb] dark:text-blue-400',
              bg: 'bg-[#2563eb]',
              icon: BookOpen,
              badgePos: { left: '71.4%', top: '12.9%' },
            },
            {
              num: '02',
              color: '#0891b2',
              border: 'border-[#0891b2]',
              text: 'text-[#0891b2] dark:text-cyan-400',
              bg: 'bg-[#0891b2]',
              icon: Wrench,
              badgePos: { left: '92.8%', top: '50%' },
            },
            {
              num: '03',
              color: '#4f46e5',
              border: 'border-[#4f46e5]',
              text: 'text-[#4f46e5] dark:text-indigo-400',
              bg: 'bg-[#4f46e5]',
              icon: Target,
              badgePos: { left: '71.4%', top: '87.1%' },
            },
            {
              num: '04',
              color: '#7c3aed',
              border: 'border-[#7c3aed]',
              text: 'text-[#7c3aed] dark:text-violet-400',
              bg: 'bg-[#7c3aed]',
              icon: Building2,
              badgePos: { left: '28.6%', top: '87.1%' },
            },
            {
              num: '05',
              color: '#a855f7',
              border: 'border-[#a855f7]',
              text: 'text-[#a855f7] dark:text-purple-400',
              bg: 'bg-[#a855f7]',
              icon: Users,
              badgePos: { left: '7.2%', top: '50%' },
            },
            {
              num: '06',
              color: '#e11d48',
              border: 'border-[#e11d48]',
              text: 'text-[#e11d48] dark:text-rose-400',
              bg: 'bg-[#e11d48]',
              icon: Briefcase,
              badgePos: { left: '28.6%', top: '12.9%' },
            },
          ];

          const items = data.practicalCapability.items;
          const leftIndices = [5, 4, 3]; // 06 top-left, 05 mid-left, 04 bottom-left
          const rightIndices = [0, 1, 2]; // 01 top-right, 02 mid-right, 03 bottom-right

          const renderPill = (idx, side) => {
            const item = items[idx];
            if (!item) return null;
            const theme = capThemes[idx % capThemes.length];
            const Icon = theme.icon;
            const isLeft = side === 'left';

            return (
              <div key={item.title} className="relative flex items-center">
                {/* Outer colored pill shell */}
                <div
                  style={{ backgroundColor: theme.color }}
                  className="relative w-full rounded-[32px] p-1.5 shadow-[0_10px_24px_-8px_rgba(15,23,42,0.2)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Inward pointer triangle on desktop */}
                  <div
                    aria-hidden="true"
                    style={{ backgroundColor: theme.color }}
                    className={`hidden xl:block absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rotate-45 ${
                      isLeft ? '-right-1.5' : '-left-1.5'
                    }`}
                  />

                  {/* Inner card */}
                  <div
                    className={`relative z-10 rounded-[26px] bg-white dark:bg-[#111936] px-4 py-3.5 flex items-center gap-3.5 shadow-inner ${
                      isLeft ? 'flex-row-reverse text-right' : 'flex-row text-left'
                    }`}
                  >
                    <div className="shrink-0 flex flex-col items-center justify-center w-10">
                      <Icon className={`w-6 h-6 ${theme.text}`} />
                      <span className={`font-mono font-black text-[10px] mt-0.5 ${theme.text} xl:hidden`}>
                        {theme.num}
                      </span>
                    </div>

                    <div
                      className={`flex-1 border-dashed border-slate-300 dark:border-slate-600 ${
                        isLeft ? 'border-r pr-3.5' : 'border-l pl-3.5'
                      }`}
                    >
                      <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white mb-0.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          };

          return (
            <>
              {/* Desktop: Left 3 Pills + Center Segmented Donut Hub + Right 3 Pills (xl+) */}
              <div className="hidden xl:grid xl:grid-cols-12 gap-5 items-center py-2">
                <div className="col-span-4 space-y-5">
                  {leftIndices.map((idx) => renderPill(idx, 'left'))}
                </div>

                {/* Center 6-Segment Donut Ring */}
                <div className="col-span-4 flex justify-center">
                  <div className="relative w-full max-w-[320px] aspect-square">
                    <svg
                      viewBox="0 0 360 360"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-full drop-shadow-[0_12px_24px_rgba(15,23,42,0.14)] select-none"
                      aria-hidden="true"
                    >
                      {/* 6 Equal 60deg Donut Wedges (R_out=152, R_in=104) */}
                      {/* 01: -90deg to -30deg */}
                      <path
                        d="M 180 28 A 152 152 0 0 1 311.64 104 L 270.07 128 A 104 104 0 0 0 180 76 Z"
                        fill="#2563eb"
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                      {/* 02: -30deg to +30deg */}
                      <path
                        d="M 311.64 104 A 152 152 0 0 1 311.64 256 L 270.07 232 A 104 104 0 0 0 270.07 128 Z"
                        fill="#0891b2"
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                      {/* 03: +30deg to +90deg */}
                      <path
                        d="M 311.64 256 A 152 152 0 0 1 180 332 L 180 284 A 104 104 0 0 0 270.07 232 Z"
                        fill="#4f46e5"
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                      {/* 04: +90deg to +150deg */}
                      <path
                        d="M 180 332 A 152 152 0 0 1 48.36 256 L 89.93 232 A 104 104 0 0 0 180 284 Z"
                        fill="#7c3aed"
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                      {/* 05: +150deg to +210deg */}
                      <path
                        d="M 48.36 256 A 152 152 0 0 1 48.36 104 L 89.93 128 A 104 104 0 0 0 89.93 232 Z"
                        fill="#a855f7"
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                      {/* 06: +210deg to +270deg */}
                      <path
                        d="M 48.36 104 A 152 152 0 0 1 180 28 L 180 76 A 104 104 0 0 0 89.93 128 Z"
                        fill="#e11d48"
                        stroke="#ffffff"
                        strokeWidth="3"
                      />
                    </svg>

                    {/* 01-06 Numbered Badges on Donut Rim */}
                    {capThemes.map((t) => (
                      <div
                        key={t.num}
                        style={{
                          left: t.badgePos.left,
                          top: t.badgePos.top,
                          transform: 'translate(-50%, -50%)',
                          borderColor: t.color,
                        }}
                        className="absolute w-10 h-10 rounded-full bg-white dark:bg-[#0f172a] border-[3px] shadow-md flex items-center justify-center z-20"
                      >
                        <span className="font-display font-black text-xs text-slate-900 dark:text-white">
                          {t.num}
                        </span>
                      </div>
                    ))}

                    {/* Center White/Dark Hub Circle */}
                    <div
                      style={{
                        left: '50%',
                        top: '50%',
                        width: '55%',
                        aspectRatio: '1 / 1',
                        transform: 'translate(-50%, -50%)',
                      }}
                      className="absolute rounded-full bg-white dark:bg-[#0f172a] border border-slate-200/80 dark:border-slate-700 shadow-[0_10px_25px_rgba(15,23,42,0.18)] flex flex-col items-center justify-center text-center px-4 z-10"
                    >
                      <span className="font-display font-black text-sm leading-tight text-slate-900 dark:text-white uppercase">
                        Practical
                      </span>
                      <span className="font-display font-black text-sm leading-tight bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent uppercase">
                        Capability
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-widest text-slate-500 dark:text-slate-400 uppercase mt-1">
                        6 Core Pillars
                      </span>
                      <div className="flex items-center gap-1.5 mt-2">
                        {capThemes.map((t) => (
                          <span key={t.num} className={`w-2 h-2 rounded-full ${t.bg}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-4 space-y-5">
                  {rightIndices.map((idx) => renderPill(idx, 'right'))}
                </div>
              </div>

              {/* Mobile / Tablet Stacked Pill Cards (< xl) */}
              <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((_, idx) => renderPill(idx, 'right'))}
              </div>
            </>
          );
        })()}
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

      {(() => {
        const calmGradients = [
          'bg-gradient-to-r from-[#334e7d] to-[#47689e]',
          'bg-gradient-to-r from-[#3f4b7a] to-[#566399]',
          'bg-gradient-to-r from-[#494578] to-[#635b96]',
          'bg-gradient-to-r from-[#2f5b73] to-[#457891]',
          'bg-gradient-to-r from-[#394563] to-[#4f5d80]',
        ];

        const renderNumberedCapsules = (items) => (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {items.map((item, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              const grad = calmGradients[idx % calmGradients.length];
              return (
                <div
                  key={item}
                  className="rounded-full p-[3px] bg-white dark:bg-[#1a2448] ring-1 ring-slate-200/90 dark:ring-slate-700/80 shadow-[0_5px_12px_-3px_rgba(15,23,42,0.14)] dark:shadow-[0_5px_12px_-3px_rgba(0,0,0,0.45)]"
                >
                  <div
                    className={`rounded-full ${grad} px-3.5 py-2 flex items-center gap-2.5 shadow-inner`}
                  >
                    <span className="font-display font-black text-sm text-white/95 w-6 shrink-0">
                      {num}
                    </span>
                    <span className="text-xs sm:text-[13px] font-semibold text-white leading-tight flex-1">
                      {item}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-white/80 shrink-0" />
                  </div>
                </div>
              );
            })}
          </div>
        );

        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
              <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
                Training With a Practical Focus
              </h3>
              {renderNumberedCapsules(data.practicalFocusItems)}
            </div>

            <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
              <h3 className="text-2xl font-black font-display text-slate-900 dark:text-white">
                Technical Skill Development
              </h3>
              {renderNumberedCapsules(data.technicalAreas)}
            </div>
          </div>
        );
      })()}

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
        {(() => {
          const handsOnThemes = [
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
              {data.handsOnSteps.map((step, idx) => {
                const theme = handsOnThemes[idx % handsOnThemes.length];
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
                    <div className="relative z-10 w-full rounded-2xl p-6 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_28px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)] flex flex-col items-center text-center">
                      <div
                        className={`w-14 h-14 rounded-full border-[3px] ${theme.ringBorder} bg-slate-50/80 dark:bg-[#0b1126] flex items-center justify-center mb-3.5 shadow-sm`}
                      >
                        <span className={`font-display font-black text-lg tracking-tight ${theme.textColor}`}>
                          {step.num}
                        </span>
                      </div>
                      <h4 className={`font-display font-extrabold text-base leading-snug mb-2 ${theme.textColor}`}>
                        {step.title}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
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

      <div className="rounded-3xl bg-white/95 dark:bg-[#0b1126]/90 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
        <h3 className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white">
          The Technical &amp; Trade Development Pathway
        </h3>

        {(() => {
          const pathwayThemes = [
            { color: '#2563eb', text: 'text-[#2563eb] dark:text-blue-400', icon: BookOpen },
            { color: '#0891b2', text: 'text-[#0891b2] dark:text-cyan-400', icon: Sparkles },
            { color: '#4f46e5', text: 'text-[#4f46e5] dark:text-indigo-400', icon: Wrench },
            { color: '#7c3aed', text: 'text-[#7c3aed] dark:text-violet-400', icon: CheckCircle2 },
            { color: '#3b5998', text: 'text-[#3b5998] dark:text-sky-400', icon: Target },
            { color: '#0d9488', text: 'text-[#0d9488] dark:text-teal-400', icon: Building2 },
            { color: '#6d28d9', text: 'text-[#6d28d9] dark:text-purple-400', icon: Briefcase },
            { color: '#e11d48', text: 'text-[#e11d48] dark:text-rose-400', icon: Users },
          ];

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4 xl:gap-3 pt-1">
              {data.pathwaySteps.map((p, idx) => {
                const theme = pathwayThemes[idx % pathwayThemes.length];
                const Icon = theme.icon;
                const isLast = idx === data.pathwaySteps.length - 1;

                return (
                  <div key={p.step} className="relative flex">
                    {/* Outer dashed border frame */}
                    <div
                      style={{ borderColor: theme.color }}
                      className="relative w-full rounded-[26px] border border-dashed p-1.5 flex"
                    >
                      {/* Top-center dot on dashed line */}
                      <span
                        aria-hidden="true"
                        style={{ borderColor: theme.color }}
                        className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border-2 bg-white dark:bg-[#0b1126]"
                      />

                      {/* Thick solid colored frame */}
                      <div
                        style={{ backgroundColor: theme.color }}
                        className="w-full rounded-[20px] p-[4px] flex shadow-[0_8px_18px_-6px_rgba(15,23,42,0.18)]"
                      >
                        {/* Inner white/dark-slate card */}
                        <div className="w-full rounded-[16px] bg-white dark:bg-[#111936] px-2.5 py-4 flex flex-col items-center justify-between text-center gap-2.5">
                          <Icon className={`w-5 h-5 shrink-0 ${theme.text}`} />

                          <div className="space-y-1">
                            <div className="text-[11px] font-display font-black tracking-wide text-slate-900 dark:text-white uppercase">
                              {p.step}
                            </div>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                              {p.desc}
                            </p>
                          </div>

                          {/* Bottom dashed number circle */}
                          <span
                            style={{ borderColor: theme.color }}
                            className={`w-7 h-7 rounded-full border border-dashed flex items-center justify-center font-display font-extrabold text-xs shrink-0 ${theme.text}`}
                          >
                            {idx + 1}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right connector arrow between cards on xl+ */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="hidden xl:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10"
                      >
                        <ArrowRight style={{ color: theme.color }} className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })()}

        <p className="text-sm font-bold text-indigo-700 dark:text-cyan-300 pt-1">
          {data.closingTagline}
        </p>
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
        {(() => {
          const stageThemes = [
            { color: '#2563eb', textColor: 'text-[#2563eb] dark:text-blue-400' },
            { color: '#0891b2', textColor: 'text-[#0891b2] dark:text-cyan-400' },
            { color: '#4f46e5', textColor: 'text-[#4f46e5] dark:text-indigo-400' },
            { color: '#7c3aed', textColor: 'text-[#7c3aed] dark:text-violet-400' },
            { color: '#e11d48', textColor: 'text-[#e11d48] dark:text-rose-400' },
          ];

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-2">
              {data.pathwayStages.map((stage, idx) => {
                const theme = stageThemes[idx % stageThemes.length];
                return (
                  <div key={stage.num} className="relative group flex">
                    {/* Outer dotted frame */}
                    <div
                      aria-hidden="true"
                      style={{ borderColor: theme.color }}
                      className="absolute -inset-[5px] rounded-[22px] border border-dotted pointer-events-none"
                    />

                    {/* Thick solid U-wrap accent (top-right, right, bottom, lower-left) */}
                    <div
                      aria-hidden="true"
                      style={{
                        backgroundColor: theme.color,
                        clipPath: 'polygon(82% 0, 100% 0, 100% 100%, 0 100%, 0 56%)',
                      }}
                      className="absolute -inset-[5px] rounded-[22px] pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    />

                    {/* Inner Card Surface */}
                    <div className="relative z-10 w-full rounded-[18px] p-4 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_26px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_26px_-8px_rgba(0,0,0,0.45)] flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full bg-white dark:bg-[#0b1126] border border-slate-100 dark:border-slate-700/80 shadow-[0_6px_16px_rgba(15,23,42,0.12)] flex items-center justify-center mb-3">
                        <span className={`font-display font-black text-sm tracking-tight ${theme.textColor}`}>
                          {stage.num}
                        </span>
                      </div>
                      <h4 className={`font-display font-extrabold text-sm leading-snug mb-1.5 ${theme.textColor}`}>
                        {stage.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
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

      <SerpentineFlowChain label="The Talentic 360.AI Apprenticeship Connection" steps={data.ecosystemFlow} />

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
        {(() => {
          const readinessThemes = [
            { color: '#2563eb', textColor: 'text-[#2563eb] dark:text-blue-400' },
            { color: '#0891b2', textColor: 'text-[#0891b2] dark:text-cyan-400' },
            { color: '#7c3aed', textColor: 'text-[#7c3aed] dark:text-violet-400' },
            { color: '#e11d48', textColor: 'text-[#e11d48] dark:text-rose-400' },
          ];

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {data.journey.map((step, idx) => {
                const theme = readinessThemes[idx % readinessThemes.length];
                return (
                  <div key={step.num} className="relative group flex">
                    {/* Outer dotted frame */}
                    <div
                      aria-hidden="true"
                      style={{ borderColor: theme.color }}
                      className="absolute -inset-[5px] rounded-[22px] border border-dotted pointer-events-none"
                    />

                    {/* Thick solid U-wrap accent (top-right, right, bottom, lower-left) */}
                    <div
                      aria-hidden="true"
                      style={{
                        backgroundColor: theme.color,
                        clipPath: 'polygon(82% 0, 100% 0, 100% 100%, 0 100%, 0 56%)',
                      }}
                      className="absolute -inset-[5px] rounded-[22px] pointer-events-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    />

                    {/* Inner Card Surface */}
                    <div className="relative z-10 w-full rounded-[18px] p-5 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_26px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_26px_-8px_rgba(0,0,0,0.45)] flex flex-col items-center text-center">
                      <div className="w-14 h-14 rounded-full bg-white dark:bg-[#0b1126] border border-slate-100 dark:border-slate-700/80 shadow-[0_6px_16px_rgba(15,23,42,0.12)] flex items-center justify-center mb-3.5">
                        <span className={`font-display font-black text-base tracking-tight ${theme.textColor}`}>
                          {step.num}
                        </span>
                      </div>
                      <h4 className={`font-display font-extrabold text-base leading-snug mb-1.5 ${theme.textColor}`}>
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.journey.map((step, idx) => {
            const bracketColor = ['#2563eb', '#7c3aed', '#e11d48', '#0ea5e9'][idx % 4];
            return (
              <div key={step.num} className="relative group flex">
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
                <div className="relative z-10 w-full rounded-2xl p-4 bg-white dark:bg-[#111936] border border-slate-100 dark:border-slate-700/70 shadow-[0_12px_28px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)]">
                  <span className="text-xs font-mono font-black text-indigo-600 dark:text-cyan-400">
                    {step.num}
                  </span>
                  <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1 mb-1">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SerpentineFlowChain label="From Workforce Entry to Career Growth" steps={data.entryToGrowthFlow} />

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

