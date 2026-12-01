import React, { useState } from 'react';
import {
  BookOpen,
  Newspaper,
  Images,
  ArrowRight,
  ChevronDown,
  TrendingUp
} from 'lucide-react';
import { INSIGHTS_MENU_ITEMS } from '../data/insightsData';

const ICON_MAP = {
  BookOpen,
  Newspaper,
  Images
};

export function InsightsMegaMenu({
  isOpen,
  activeItem,
  onChangeItem,
  onMouseEnter,
  onMouseLeave,
  onSelectTab,
  onClose
}) {
  const handleSelect = (tabId) => {
    onClose();
    if (onSelectTab) {
      onSelectTab(tabId);
    }
  };

  return (
    <div
      role="region"
      aria-label="Insights options"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`hidden lg:block fixed left-1/2 -translate-x-1/2 top-[76px] w-[min(92vw,760px)] z-50 transition-all duration-[250ms] ease-out origin-top ${
        isOpen
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-3 scale-[0.98] pointer-events-none'
      }`}
    >
      <div className="rounded-3xl bg-white/95 dark:bg-[#070b1a]/95 backdrop-blur-2xl border border-slate-200/90 dark:border-purple-500/30 shadow-[0_24px_60px_rgba(15,23,42,0.18)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden p-3">
        <div
          role="menu"
          aria-label="Insights sections"
          className="grid grid-cols-3 gap-2.5"
        >
          {INSIGHTS_MENU_ITEMS.map((item) => {
            const ItemIcon = ICON_MAP[item.icon] || BookOpen;
            const isItemActive = activeItem === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                onMouseEnter={() => onChangeItem(item.id)}
                onFocus={() => onChangeItem(item.id)}
                onClick={() => handleSelect(item.id)}
                className={`group relative flex flex-col justify-between p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 border ${
                  isItemActive
                    ? 'bg-slate-50/90 dark:bg-[#0c132c] border-indigo-200/90 dark:border-purple-500/40 shadow-sm'
                    : 'bg-transparent border-transparent hover:bg-slate-50/70 dark:hover:bg-slate-900/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm bg-gradient-to-br ${item.accentGradient} group-hover:scale-105 transition-transform duration-200`}
                    >
                      <ItemIcon className="w-5 h-5" />
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#2c60ea] dark:group-hover:text-cyan-300 group-hover:translate-x-1 transition-all duration-200" />
                  </div>

                  <div className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-1">
                    {item.label}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Colored Accent Underline */}
                <span
                  aria-hidden="true"
                  className={`mt-3 block h-[3px] rounded-full transition-all duration-200 ${
                    item.underlineClass
                  } ${isItemActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'}`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MobileInsightsAccordion({ isActive, onSelectTab }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="sm:col-span-2 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden bg-slate-50/70 dark:bg-slate-900/50">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className={`w-full min-h-[44px] flex items-center justify-between p-3 text-xs font-bold transition-all cursor-pointer ${
          isActive
            ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300'
            : 'text-slate-700 dark:text-slate-200'
        }`}
      >
        <span className="flex items-center gap-2.5">
          <span
            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
              isActive
                ? 'bg-purple-600 text-white'
                : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
          </span>
          <span>Insights</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            expanded ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>

      {expanded && (
        <div className="px-3 pb-3 pt-2 space-y-2 border-t border-slate-200/70 dark:border-slate-800">
          {INSIGHTS_MENU_ITEMS.map((item) => {
            const ItemIcon = ICON_MAP[item.icon] || BookOpen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab && onSelectTab(item.id)}
                className="w-full min-h-[44px] flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white dark:bg-[#090e21] border border-slate-200/80 dark:border-slate-800 hover:border-indigo-400 text-left transition-all cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0 bg-gradient-to-br ${item.accentGradient}`}
                  >
                    <ItemIcon className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-bold text-xs text-slate-900 dark:text-white">
                      {item.label}
                    </span>
                    <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {item.description}
                    </span>
                  </span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

