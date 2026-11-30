import React, { useState } from 'react';
import { Plus, ThumbsUp, ThumbsDown } from 'lucide-react';

function highlightText(text, query) {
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

export default function FaqAccordion({ faqs, searchQuery = '', totalCount = faqs.length }) {
  const [openIds, setOpenIds] = useState(() => (faqs[0]?.id ? [faqs[0].id] : []));
  const [feedback, setFeedback] = useState({});

  const allExpanded = faqs.length > 0 && faqs.every((f) => openIds.includes(f.id));

  const toggleItem = (id) => {
    setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(faqs.map((f) => f.id));
    }
  };

  const handleFeedback = (id, value) => {
    setFeedback((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
        <span className="font-medium">
          Showing <strong className="text-slate-900 dark:text-white">{faqs.length}</strong> of{' '}
          {totalCount} questions
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="font-bold text-[#2c60ea] dark:text-cyan-300 hover:underline cursor-pointer"
        >
          {allExpanded ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      <div className="space-y-3">
        {faqs.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          const userVote = feedback[faq.id];

        return (
          <div
            key={faq.id}
            className={`rounded-2xl border transition-all duration-300 ${
              isOpen
                ? 'bg-white dark:bg-[#0d142b] border-[#2c60ea]/60 dark:border-cyan-400/50 shadow-[0_8px_28px_rgba(44,96,234,0.1)] dark:shadow-[0_10px_30px_rgba(6,182,212,0.12)]'
                : 'bg-white/85 dark:bg-[#090e21]/90 border-slate-200/90 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-purple-500/40'
            }`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${faq.id}`}
                id={`faq-btn-${faq.id}`}
                onClick={() => toggleItem(faq.id)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-2xl"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                  <span className="inline-block w-fit px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-cyan-300 border border-indigo-200/80 dark:border-indigo-500/30">
                    {faq.category}
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {highlightText(faq.question, searchQuery)}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center transition-all duration-300 ${
                    isOpen
                      ? 'bg-gradient-to-br from-[#2c60ea] to-[#783cec] text-white rotate-45'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rotate-0'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                </span>
              </button>
            </h3>

            <div
              id={`faq-panel-${faq.id}`}
              role="region"
              aria-labelledby={`faq-btn-${faq.id}`}
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed pt-3">
                    {highlightText(faq.answer, searchQuery)}
                  </p>

                  {/* Helpful Feedback */}
                  <div className="flex items-center gap-3 pt-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium">Was this helpful?</span>
                    <button
                      type="button"
                      onClick={() => handleFeedback(faq.id, 'up')}
                      aria-label="Mark answer as helpful"
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                        userVote === 'up'
                          ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-300 dark:border-emerald-500/50 text-emerald-700 dark:text-emerald-300 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Yes</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFeedback(faq.id, 'down')}
                      aria-label="Mark answer as not helpful"
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                        userVote === 'down'
                          ? 'bg-rose-50 dark:bg-rose-950/70 border-rose-300 dark:border-rose-500/50 text-rose-700 dark:text-rose-300 font-semibold'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-rose-400'
                      }`}
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                      <span>No</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
}

