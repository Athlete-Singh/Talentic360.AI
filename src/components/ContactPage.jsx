import React from 'react';
import { ArrowLeft } from 'lucide-react';
import ContactSection from './ContactSection';

export default function ContactPage({ onBackHome }) {
  return (
    <div className="pt-20 sm:pt-24 pb-12 relative z-10">
      {/* Top Hero Header matching site pages */}
      <section className="relative overflow-hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-gradient-to-br from-slate-900 via-[#0f173a] to-[#1e1b4b]">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#2c60ea]/25 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#783cec]/25 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <button
            type="button"
            onClick={onBackHome}
            className="absolute top-6 left-4 sm:left-6 lg:left-8 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/50 hover:bg-slate-950/75 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white mb-3">
              Contact Us
            </h1>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-950/45 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-semibold text-white shadow-sm">
              <button
                type="button"
                onClick={onBackHome}
                className="hover:text-cyan-300 transition-colors cursor-pointer"
              >
                Home
              </button>
              <span className="text-slate-300">|</span>
              <span className="text-cyan-300">Contact Us</span>
            </div>
          </div>
        </div>
      </section>

      <ContactSection isStandalonePage />
    </div>
  );
}
