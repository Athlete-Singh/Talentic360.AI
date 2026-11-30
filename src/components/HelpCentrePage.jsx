import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  UserCheck,
  Building2,
  Phone,
  MessageCircle,
  Sparkles,
  Mail
} from 'lucide-react';
import {
  HELP_CENTRE_CATEGORIES,
  HELP_QUICK_CARDS,
  HELP_CENTRE_FAQS
} from '../data/contactMenuData';
import FaqAccordion from './FaqAccordion';

const QUICK_ICON_MAP = {
  UserCheck,
  Building2,
  Phone,
  MessageCircle
};

export default function HelpCentrePage({
  onBackHome,
  onOpenContact,
  onNavigateTarget,
  initialCategory = 'All'
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory || 'All');
  }, [initialCategory]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = HELP_CENTRE_FAQS.filter((faq) => {
    const matchesCategory =
      selectedCategory === 'All' || faq.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      faq.question.toLowerCase().includes(normalizedQuery) ||
      faq.answer.toLowerCase().includes(normalizedQuery) ||
      faq.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const quickChips = HELP_CENTRE_CATEGORIES.filter((c) => c !== 'All');

  return (
    <div className="pt-20 sm:pt-24 pb-16 relative z-10">
      {/* =========================================================================
          1. HERO SECTION ("How can we help you?")
         ========================================================================= */}
      <section className="relative overflow-hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-gradient-to-br from-[#060a18] via-[#0c1332] to-[#1a1440]">
        {/* Subtle Low-Contrast Grid & Gentle Glow (Respects prefers-reduced-motion) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[280px] rounded-full bg-gradient-to-r from-[#2c60ea]/25 via-[#783cec]/25 to-[#0ea5e9]/20 blur-3xl motion-safe:animate-pulse pointer-events-none"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-20 sm:pb-16 text-center">
          <button
            type="button"
            onClick={onBackHome}
            className="absolute top-6 left-4 sm:left-6 lg:left-8 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/50 hover:bg-slate-950/75 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold uppercase tracking-widest text-cyan-300 mb-5 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Help Centre</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
              How can we help you?
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Search frequently asked questions, explore candidate and client support, or reach our team directly.
          </p>

          {/* Live Search Bar */}
          <div className="max-w-2xl mx-auto relative mb-6">
            <Search
              aria-hidden="true"
              className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FAQs (e.g. NAPS, apply, empanelment, Pune, hours...)"
              aria-label="Search Help Centre FAQs"
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 dark:bg-[#090e21]/95 border border-white/30 dark:border-purple-500/40 text-slate-900 dark:text-white placeholder-slate-400 shadow-[0_16px_40px_rgba(0,0,0,0.35)] focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base transition-all"
            />
          </div>

          {/* Quick-Category Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {quickChips.map((chip) => {
              const active = selectedCategory === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === chip ? 'All' : chip))
                  }
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md border border-white/25'
                      : 'bg-white/10 text-slate-200 border border-white/15 hover:bg-white/20'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. QUICK HELP CARDS (4 Glass Cards)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 mb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HELP_QUICK_CARDS.map((card, idx) => {
            const Icon = QUICK_ICON_MAP[card.icon] || UserCheck;
            const content = (
              <>
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.gradient} text-white flex items-center justify-center shadow-md mb-4 group-hover:scale-105 transition-transform duration-300`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1.5">
                  {card.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {card.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2c60ea] dark:text-cyan-300 mt-auto">
                  <span>{card.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </>
            );

            const cardClass =
              'group flex flex-col text-left p-6 rounded-2xl bg-white/95 dark:bg-[#090e21]/95 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/50 shadow-[0_12px_32px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] hover:-translate-y-1 transition-all duration-300 backdrop-blur-xl cursor-pointer';

            if (card.href) {
              return (
                <a
                  key={card.id}
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{ transitionDelay: `${idx * 40}ms` }}
                  className={cardClass}
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigateTarget && onNavigateTarget(card.target)}
                style={{ transitionDelay: `${idx * 40}ms` }}
                className={cardClass}
              >
                {content}
              </button>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          3. FAQ SECTION (Category Tabs + Accordion + Helpful Feedback)
         ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-4xl font-black font-display tracking-tight text-slate-900 dark:text-white mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Filter by topic or type a keyword above to find answers instantly.
          </p>
        </div>

        {/* Category Filter Tabs with Live Counts */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          {HELP_CENTRE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All'
                ? HELP_CENTRE_FAQS.length
                : HELP_CENTRE_FAQS.filter((f) => f.category === category).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {filteredFaqs.length > 0 ? (
          <>
            <FaqAccordion
              faqs={filteredFaqs}
              searchQuery={searchQuery}
              totalCount={HELP_CENTRE_FAQS.length}
            />
            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span>Still have questions?</span>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-1 font-bold text-[#2c60ea] dark:text-cyan-300 hover:underline cursor-pointer"
              >
                <span>Contact Talentic 360.AI</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="p-10 rounded-3xl bg-white dark:bg-[#090e21]/90 border border-slate-200 dark:border-slate-800 text-center space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              No results found
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              We couldn&apos;t find any FAQs matching &ldquo;{searchQuery}&rdquo;. Try clearing your search or reach out to our team directly.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] to-[#783cec] shadow-sm cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          4. BOTTOM CTA BANNER
         ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#0b122c] via-[#141a3f] to-[#1e1645] border border-purple-500/30 shadow-xl text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white mb-1.5">
              Still need help? Our team is here for you.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Connect with our specialists for tailored hiring, training, or support assistance.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Us</span>
            </button>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call</span>
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#1ebe5d] shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

