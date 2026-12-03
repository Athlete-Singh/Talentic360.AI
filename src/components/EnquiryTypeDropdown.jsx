import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronRight, MessageSquare, Check } from 'lucide-react';

export const ENQUIRY_PROGRAM_GROUPS = [
  {
    label: 'Academic',
    items: [
      'Academic Programs',
      'Academic & Industry Connect',
      'Student Apprenticeships',
      'Certifications and Skill Enhancement',
      'Post-Graduate Programs',
    ],
  },
  {
    label: 'Vocational',
    items: [
      'Vocational Programs',
      'Technical and Trade Training',
      'Apprenticeship Pathways',
      'Workforce Readiness Programs',
      'Career Advancement Programs',
    ],
  },
  {
    label: 'Corporate',
    items: [
      'Workforce Solutions',
      'HRMS & Workforce Management',
      'Talent Acquisition',
      'Corporate Training',
      'Corporate Programs',
      'Workforce Verification',
    ],
  },
  {
    label: 'Government',
    items: [
      'Government Programs',
      'NAPS',
      'NATS',
      'Skill India and PMKVY',
      'Public Sector Initiatives',
    ],
  },
];

export default function EnquiryTypeDropdown({ id, value, onChange, inputClass }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setActiveGroup(null);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setActiveGroup(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectOption = (optionValue) => {
    onChange({ target: { name: 'enquiryType', value: optionValue } });
    setIsOpen(false);
    setActiveGroup(null);
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Hidden input to preserve HTML5 required form validation */}
      <input
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        required
        value={value}
        onChange={() => {}}
        className="sr-only"
      />

      <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${inputClass} pl-10 pr-10 text-left flex items-center justify-between cursor-pointer`}
      >
        <span className={value ? 'text-slate-900 dark:text-white truncate' : 'text-slate-400 truncate'}>
          {value || 'Select enquiry type'}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute left-0 right-0 mt-1.5 z-50 rounded-xl bg-white dark:bg-[#0d152e] border border-slate-200 dark:border-slate-700/90 shadow-xl py-1.5"
        >
          {ENQUIRY_PROGRAM_GROUPS.map((group) => {
            const isActive = activeGroup === group.label;
            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => setActiveGroup(group.label)}
                onMouseLeave={() => setActiveGroup((curr) => (curr === group.label ? null : curr))}
              >
                {/* Non-selectable main program row */}
                <button
                  type="button"
                  onClick={() => setActiveGroup((curr) => (curr === group.label ? null : group.label))}
                  className={`w-full px-3.5 py-2.5 text-left text-sm font-semibold flex items-center justify-between transition-colors cursor-default ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-cyan-300'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>

                {/* Desktop Hover Flyout Submenu (md+) */}
                {isActive && (
                  <div className="hidden md:block absolute right-full top-0 pr-1.5 z-50 w-64">
                    <div className="rounded-xl bg-white dark:bg-[#0d152e] border border-slate-200 dark:border-slate-700/90 shadow-2xl py-1.5">
                      <div className="px-3.5 py-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800 mb-1">
                        {group.label}
                      </div>
                      {group.items.map((item) => {
                        const isSelected = value === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => handleSelectOption(item)}
                            className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-600 text-white font-semibold'
                                : 'text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-cyan-300'
                            }`}
                          >
                            <span>{item}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Mobile / Touch Inline Submenu (< md) */}
                {isActive && (
                  <div className="md:hidden bg-slate-50/90 dark:bg-[#090f24] border-y border-slate-100 dark:border-slate-800 py-1">
                    {group.items.map((item) => {
                      const isSelected = value === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => handleSelectOption(item)}
                          className={`w-full pl-6 pr-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-indigo-600 text-white font-semibold'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50'
                          }`}
                        >
                          <span>{item}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <div className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1">
            <button
              type="button"
              onClick={() => handleSelectOption('Other')}
              className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${
                value === 'Other'
                  ? 'bg-indigo-600 text-white font-semibold'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-700 dark:hover:text-cyan-300'
              }`}
            >
              <span>Other</span>
              {value === 'Other' && <Check className="w-3.5 h-3.5 shrink-0" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
