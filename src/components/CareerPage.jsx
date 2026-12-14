import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Briefcase,
  Sparkles,
  BookA,
  Upload,
  X
} from 'lucide-react';
import { INDUSTRIES_DATA, FUNCTIONS_DATA } from '../data/staffingData';
import CareerCvUploadModal from './CareerCvUploadModal';
import { useI18n } from '../i18n/I18nContext';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function highlightMatch(text, query) {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    regex.test(part) ? (
      <mark
        key={idx}
        className="bg-cyan-200/80 dark:bg-cyan-500/30 text-slate-900 dark:text-cyan-200 rounded px-0.5"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}

export default function CareerPage({ onBackHome }) {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState('ALL');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [cvModalPreset, setCvModalPreset] = useState({ industry: '', role: '' });

  // Build unified A-Z dictionary of every role from Staffing (INDUSTRIES_DATA + FUNCTIONS_DATA)
  const allRoles = useMemo(() => {
    const roleMap = new Map();

    const addEntries = (sourceObj, sourceType) => {
      Object.entries(sourceObj).forEach(([category, roles]) => {
        roles.forEach((roleName) => {
          const clean = roleName.trim();
          if (!clean) return;
          if (!roleMap.has(clean)) {
            roleMap.set(clean, {
              title: clean,
              categories: new Set([category]),
              primaryIndustry: sourceType === 'industry' ? category : ''
            });
          } else {
            const existing = roleMap.get(clean);
            existing.categories.add(category);
            if (!existing.primaryIndustry && sourceType === 'industry') {
              existing.primaryIndustry = category;
            }
          }
        });
      });
    };

    addEntries(INDUSTRIES_DATA, 'industry');
    addEntries(FUNCTIONS_DATA, 'function');

    return Array.from(roleMap.values())
      .map((item) => {
        const firstChar = item.title.charAt(0).toUpperCase();
        const letter = /^[A-Z]$/.test(firstChar) ? firstChar : '#';
        const cats = Array.from(item.categories);
        return {
          title: item.title,
          letter,
          categories: cats,
          primaryIndustry: item.primaryIndustry || cats[0] || ''
        };
      })
      .sort((a, b) => a.title.localeCompare(b.title));
  }, []);

  // Filter roles by search query and selected letter
  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allRoles.filter((role) => {
      const matchesLetter =
        selectedLetter === 'ALL' || role.letter === selectedLetter;
      if (!matchesLetter) return false;
      if (!q) return true;
      return (
        role.title.toLowerCase().includes(q) ||
        role.categories.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [allRoles, searchQuery, selectedLetter]);

  // Group filtered roles by letter heading (A..Z, #)
  const groupedSections = useMemo(() => {
    const groups = new Map();
    filteredRoles.forEach((role) => {
      if (!groups.has(role.letter)) groups.set(role.letter, []);
      groups.get(role.letter).push(role);
    });

    const order = [...ALPHABET, '#'];
    return order
      .filter((ltr) => groups.has(ltr))
      .map((ltr) => ({
        letter: ltr,
        roles: groups.get(ltr)
      }));
  }, [filteredRoles]);

  // Counts per letter (under current search query) for the A-Z bar
  const letterCounts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const counts = {};
    allRoles.forEach((role) => {
      if (
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.categories.some((c) => c.toLowerCase().includes(q))
      ) {
        counts[role.letter] = (counts[role.letter] || 0) + 1;
      }
    });
    return counts;
  }, [allRoles, searchQuery]);

  const openApplyModal = (role) => {
    setCvModalPreset({
      industry: role.primaryIndustry,
      role: role.title
    });
    setCvModalOpen(true);
  };

  return (
    <div className="pt-20 sm:pt-24 pb-16 relative z-10">
      {/* =========================================================================
          1. HERO SECTION WITH SEARCH & LIVE COUNTS
         ========================================================================= */}
      <section className="relative overflow-hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-gradient-to-br from-[#060a18] via-[#0c1332] to-[#1a1440]">
        {/* Dark Navy Grid & Gentle Glow Background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-gradient-to-r from-[#2c60ea]/30 via-[#783cec]/25 to-[#0ea5e9]/25 blur-3xl motion-safe:animate-pulse pointer-events-none"
        />

        {/* Full-Width Career Professionals Hero Image */}
        <img
          src="/assets/career-hero-bg.jpg"
          alt="Talentic 360.AI Workforce Professionals"
          className="absolute inset-0 w-full h-full object-cover object-[50%_42%] pointer-events-none"
        />

        {/* Bottom-Up Scrim for Text & Search Bar Readability (keeps upper faces clear) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 top-[58%] bg-gradient-to-t from-[#060a18]/95 via-[#060a18]/75 to-transparent pointer-events-none"
        />

        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/55 hover:bg-slate-950/80 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('common.backToHome', 'Back to Home')}</span>
        </button>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-64 pb-8 sm:pt-72 sm:pb-10 lg:pt-80 lg:pb-12 text-center">

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
              {t('career.heading', 'Explore Career Opportunities')}
            </span>
          </h1>
          <div className="mb-8 flex justify-center">
            <button
              type="button"
              onClick={() => openApplyModal({ primaryIndustry: '', title: '' })}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-[0_10px_30px_rgba(44,96,234,0.45)] hover:shadow-[0_14px_36px_rgba(120,60,236,0.55)] hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer border border-white/20"
            >
              <Upload className="w-4 h-4" />
              <span>{t('common.uploadYourCv', 'Upload Your CV')}</span>
            </button>
          </div>

          {/* Live Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search
              aria-hidden="true"
              className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('career.searchPlaceholder', 'Search any job title, industry, or skill (e.g. Software Engineer, HR, Finance...)')}
              aria-label="Search career roles"
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/95 dark:bg-[#090e21]/95 border border-white/30 dark:border-purple-500/40 text-slate-900 dark:text-white placeholder-slate-400 shadow-[0_16px_40px_rgba(0,0,0,0.35)] focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-300 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. STICKY A–Z DICTIONARY INDEX BAR
         ========================================================================= */}
      <div className="sticky top-[70px] z-30 bg-white/90 dark:bg-[#060916]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-purple-500/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedLetter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                selectedLetter === 'ALL'
                  ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md scale-105'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800'
              }`}
            >
              All ({filteredRoles.length})
            </button>

            {[...ALPHABET, '#'].map((letter) => {
              const count = letterCounts[letter] || 0;
              const active = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  disabled={count === 0}
                  onClick={() => setSelectedLetter(letter)}
                  title={count > 0 ? `${count} roles starting with ${letter}` : `No roles starting with ${letter}`}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center ${
                    active
                      ? 'bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white shadow-md scale-110 cursor-pointer'
                      : count > 0
                      ? 'bg-slate-100/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 hover:bg-indigo-100 dark:hover:bg-purple-950/60 hover:text-[#2c60ea] dark:hover:text-cyan-300 hover:scale-105 cursor-pointer'
                      : 'bg-transparent text-slate-300 dark:text-slate-700 cursor-not-allowed'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* =========================================================================
          3. A–Z DICTIONARY SECTIONS & INTERACTIVE ROLE CARDS
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
            Showing{' '}
            <strong className="text-slate-900 dark:text-white">{filteredRoles.length}</strong>{' '}
            {filteredRoles.length === 1 ? 'opportunity' : 'opportunities'}
            {selectedLetter !== 'ALL' && (
              <span>
                {' '}
                under letter{' '}
                <strong className="text-[#2c60ea] dark:text-cyan-300">{selectedLetter}</strong>
              </span>
            )}
          </p>

          <button
            type="button"
            onClick={() => openApplyModal({ primaryIndustry: '', title: '' })}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-sm hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Quick Upload CV</span>
          </button>
        </div>

        {groupedSections.length > 0 ? (
          <div className="space-y-12">
            {groupedSections.map((section) => (
              <div key={section.letter} id={`letter-${section.letter}`} className="scroll-mt-36">
                {/* Dictionary Letter Heading */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2c60ea] via-[#783cec] to-[#0ea5e9] text-white font-display font-black text-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
                    {section.letter}
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-indigo-300/80 via-purple-300/40 to-transparent dark:from-purple-500/50 dark:via-cyan-500/20" />
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                    {section.roles.length} {section.roles.length === 1 ? 'Role' : 'Roles'}
                  </span>
                </div>

                {/* Role Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {section.roles.map((role) => (
                    <div
                      key={role.title}
                      className="group relative p-5 rounded-2xl bg-white/95 dark:bg-[#090e21]/95 border border-slate-200/90 dark:border-slate-800 hover:border-[#2c60ea] dark:hover:border-cyan-400/60 shadow-[0_8px_24px_rgba(15,23,42,0.05)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(44,96,234,0.14)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                    >
                      {/* Subtle hover glow corner */}
                      <div
                        aria-hidden="true"
                        className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-gradient-to-br from-[#2c60ea]/15 to-[#783cec]/15 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      />

                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white group-hover:text-[#2c60ea] dark:group-hover:text-cyan-300 transition-colors leading-snug">
                            {highlightMatch(role.title, searchQuery)}
                          </h3>
                          <span className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 text-[#2c60ea] dark:text-cyan-300 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                            <Briefcase className="w-4 h-4" />
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                          {role.categories.slice(0, 2).join(' • ')}
                          {role.categories.length > 2 ? ` +${role.categories.length - 2} more` : ''}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <Sparkles className="w-3 h-3" />
                          <span>Open Pathway</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => openApplyModal(role)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2c60ea] dark:text-cyan-300 hover:underline cursor-pointer"
                        >
                          <span>Apply Now</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 rounded-3xl bg-white dark:bg-[#090e21]/90 border border-slate-200 dark:border-slate-800 text-center space-y-4">
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
              No matching career roles found
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Try clearing your search or selecting &ldquo;All&rdquo; in the A–Z dictionary bar above, or upload your CV directly.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedLetter('ALL');
                }}
                className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                Reset Dictionary
              </button>
              <button
                type="button"
                onClick={() => openApplyModal({ primaryIndustry: '', title: '' })}
                className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] to-[#783cec] cursor-pointer"
              >
                Upload Your CV
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Career CV Upload Application Modal */}
      <CareerCvUploadModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        presetIndustry={cvModalPreset.industry}
        presetRole={cvModalPreset.role}
      />
    </div>
  );
}

