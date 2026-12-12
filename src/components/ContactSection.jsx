import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Building2,
  UserCheck,
  MessageSquare,
  MessageCircle,
  ArrowRight
} from 'lucide-react';
import { siteData } from '../data/content';
import { HELP_QUICK_CARDS } from '../data/contactMenuData';
import EnquiryFormModal from './EnquiryFormModal';

const QUICK_ICON_MAP = {
  UserCheck,
  Building2,
  Phone,
  MessageCircle
};

export default function ContactSection({ isStandalonePage = false }) {
  const [activeModalType, setActiveModalType] = useState(null);

  return (
    <section
      id="contact"
      className={`relative ${
        isStandalonePage
          ? 'py-10 sm:py-14'
          : 'py-12 sm:py-16 border-b border-indigo-200/80 dark:border-purple-500/30'
      } bg-transparent transition-colors duration-200`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/80 dark:border-indigo-500/40 text-[11px] font-bold uppercase tracking-widest text-indigo-700 dark:text-cyan-300 mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Contact Us</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-slate-900 dark:text-white mb-4">
            Let&apos;s{' '}
            <span className="bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            Share your workforce, training, apprenticeship, or institutional requirements — our team will connect with you promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Contact Information & Office Hours */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Details Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-slate-50/95 dark:bg-[#0a0e22]/90 border border-slate-200 dark:border-slate-800 shadow-sm backdrop-blur-xl">
              <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-4">
                {/* Email */}
                <a
                  href={`mailto:${siteData.contactInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/60 transition-all group shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform shadow-md">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium block">
                      Email
                    </span>
                    <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                      {siteData.contactInfo.email}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-400/60 transition-all group shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform shadow-md">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium block">
                      Phone
                    </span>
                    <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                      {siteData.contactInfo.phone}
                    </span>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium block">
                      Location
                    </span>
                    <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      Pune, India
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block mt-0.5">
                      Pride Purple Square, Kalewadi Phata, Wakad, Pune 411057
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Hours Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-slate-50/95 dark:bg-[#0a0e22]/90 border border-slate-200 dark:border-slate-800 shadow-sm backdrop-blur-xl">
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-600 dark:text-cyan-400" />
                Office Hours
              </h3>

              <div className="space-y-3">
                {siteData.contactInfo.hours.map((slot, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-sm py-1.5 border-b border-slate-200/80 dark:border-slate-800/80 last:border-0"
                  >
                    <span className="text-slate-600 dark:text-slate-400 font-medium">
                      {slot.day}
                    </span>
                    <span
                      className={`font-mono font-bold ${
                        slot.time === 'Closed'
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-indigo-600 dark:text-cyan-400'
                      }`}
                    >
                      {slot.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 4 Interactive Support Cards (Candidate Form, Client Form, Call, WhatsApp) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {HELP_QUICK_CARDS.map((card) => {
              const Icon = QUICK_ICON_MAP[card.icon] || UserCheck;
              const content = (
                <>
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} text-white flex items-center justify-center shadow-md mb-4 group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                    {card.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2c60ea] dark:text-cyan-300 mt-auto">
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
                  </span>
                </>
              );

              const cardClass =
                'group flex flex-col text-left p-6 sm:p-7 rounded-2xl bg-white/95 dark:bg-[#090e21]/95 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/50 shadow-[0_12px_32px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] hover:-translate-y-1 transition-all duration-300 backdrop-blur-xl cursor-pointer';

              if (card.href) {
                return (
                  <a
                    key={card.id}
                    href={card.href}
                    target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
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
                  onClick={() => setActiveModalType(card.modalType || 'candidate')}
                  className={cardClass}
                >
                  {content}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Blurred Scroll-Locked Form Popup */}
      <EnquiryFormModal
        modalType={activeModalType}
        onClose={() => setActiveModalType(null)}
      />
    </section>
  );
}
