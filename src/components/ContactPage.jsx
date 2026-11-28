import React, { useState } from 'react';
import {
  ArrowLeft,
  Send,
  CheckCircle2,
  Building2,
  UserCheck,
  Briefcase,
  Globe,
  MessageSquare,
  Sparkles
} from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+91', label: '+91 (IN)' },
  { code: '+1', label: '+1 (US/CA)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+971', label: '+971 (UAE)' },
  { code: '+65', label: '+65 (SG)' },
  { code: '+61', label: '+61 (AU)' },
  { code: '+49', label: '+49 (DE)' },
  { code: '+81', label: '+81 (JP)' }
];

const USER_ROLES = [
  'Employer / Company',
  'Educational Institution',
  'Student',
  'Graduate / Fresher',
  'Working Professional',
  'Job Seeker',
  'Apprentice / Apprenticeship Candidate',
  'Training / Skill Development Partner',
  'Government / Public Sector Organisation',
  'Other'
];

const ENQUIRY_TYPES = [
  'Academic Programs',
  'Vocational Programs',
  'Workforce Solutions',
  'HRMS & Workforce Management',
  'Talent Acquisition',
  'Corporate Training',
  'Workforce Verification',
  'Corporate Programs / Remote Programs',
  'NAPS',
  'NATS',
  'Skill India & PMKVY',
  'Public Sector Initiatives',
  'Partnership / Collaboration',
  'General Enquiry',
  'Other'
];

const CONTACT_METHODS = ['Email', 'Phone', 'Either'];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  countryCode: '+91',
  phone: '',
  companyName: '',
  role: '',
  enquiryType: '',
  location: '',
  message: '',
  preferredContact: 'Email',
  consent: false
};

export default function ContactPage({ onBackHome }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      try {
        const existing = JSON.parse(localStorage.getItem('talentic_submissions') || '[]');
        localStorage.setItem(
          'talentic_submissions',
          JSON.stringify([
            {
              id: Date.now(),
              ...formData,
              fullPhone: `${formData.countryCode} ${formData.phone}`,
              date: new Date().toISOString()
            },
            ...existing
          ])
        );
      } catch (err) {
        // ignore storage errors
      }
    }, 600);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-slate-50/80 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/90 text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 text-sm transition-all';

  const labelClass =
    'block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2';

  return (
    <div className="pt-20 sm:pt-24 pb-16 relative z-10">
      {/* Top Executive Banner */}
      <section className="relative overflow-hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-gradient-to-br from-slate-900 via-[#0f173a] to-[#1e1b4b]">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#2c60ea]/25 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#783cec]/25 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <button
            type="button"
            onClick={onBackHome}
            className="absolute top-6 left-4 sm:left-6 lg:left-8 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/50 hover:bg-slate-950/75 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold uppercase tracking-widest text-cyan-300 mb-4 backdrop-blur-md">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Contact Us</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black font-display tracking-tight text-white mb-3">
              Let&apos;s Connect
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

      {/* Distinct Centered Multi-Section Enquiry Card (No Contact Info / Office Hours Sidebar) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="rounded-3xl bg-white dark:bg-[#090e22]/95 border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_60px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.6)] overflow-hidden backdrop-blur-xl">
          {/* Top Brand Accent Strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444]" />

          <div className="p-6 sm:p-10 lg:p-12">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
                  Enquiry Submitted Successfully!
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                  Thank you,{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {formData.fullName || 'valued partner'}
                  </span>
                  . We have received your enquiry for{' '}
                  <span className="font-semibold text-indigo-600 dark:text-cyan-400">
                    {formData.enquiryType}
                  </span>{' '}
                  and will connect with you via{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {formData.preferredContact}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData(INITIAL_FORM);
                  }}
                  className="mt-4 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-all cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Step 01: Personal & Organization Details */}
                <div className="space-y-5">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                    <span className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-500/40 text-indigo-600 dark:text-cyan-300 text-xs font-mono font-bold flex items-center justify-center">
                      01
                    </span>
                    <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      Your Details
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name* */}
                    <div>
                      <label htmlFor="cp-fullName" className={labelClass}>
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="cp-fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={inputClass}
                      />
                    </div>

                    {/* Email Address* */}
                    <div>
                      <label htmlFor="cp-email" className={labelClass}>
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="cp-email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className={inputClass}
                      />
                    </div>

                    {/* Phone Number* with Country Code */}
                    <div>
                      <label htmlFor="cp-phone" className={labelClass}>
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          aria-label="Country code"
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="w-[108px] shrink-0 px-2.5 py-3 rounded-xl bg-slate-50/80 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/90 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 text-xs font-semibold transition-all cursor-pointer"
                        >
                          {COUNTRY_CODES.map((c) => (
                            <option
                              key={c.code}
                              value={c.code}
                              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            >
                              {c.label}
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          id="cp-phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="98765 43210"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Company / Institution Name */}
                    <div>
                      <label htmlFor="cp-companyName" className={labelClass}>
                        Company / Institution Name
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          id="cp-companyName"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="Organization or institution"
                          className={`${inputClass} pl-10`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label htmlFor="cp-location" className={labelClass}>
                      Location
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        id="cp-location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="City, State / Country"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>
                </div>

                {/* Step 02: Role & Enquiry Type */}
                <div className="space-y-5">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                    <span className="w-7 h-7 rounded-lg bg-purple-50 dark:bg-purple-950/80 border border-purple-200 dark:border-purple-500/40 text-purple-600 dark:text-purple-300 text-xs font-mono font-bold flex items-center justify-center">
                      02
                    </span>
                    <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      Profile &amp; Enquiry
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* I am a...* */}
                    <div>
                      <label htmlFor="cp-role" className={labelClass}>
                        I am a... <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <UserCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          id="cp-role"
                          name="role"
                          required
                          value={formData.role}
                          onChange={handleChange}
                          className={`${inputClass} pl-10 cursor-pointer`}
                        >
                          <option value="" disabled>
                            Select your profile
                          </option>
                          {USER_ROLES.map((r) => (
                            <option
                              key={r}
                              value={r}
                              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            >
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Enquiry Type* */}
                    <div>
                      <label htmlFor="cp-enquiryType" className={labelClass}>
                        Enquiry Type <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          id="cp-enquiryType"
                          name="enquiryType"
                          required
                          value={formData.enquiryType}
                          onChange={handleChange}
                          className={`${inputClass} pl-10 cursor-pointer`}
                        >
                          <option value="" disabled>
                            Select enquiry type
                          </option>
                          {ENQUIRY_TYPES.map((type) => (
                            <option
                              key={type}
                              value={type}
                              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            >
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 03: Requirement, Preferred Contact & Consent */}
                <div className="space-y-5">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                    <span className="w-7 h-7 rounded-lg bg-cyan-50 dark:bg-cyan-950/80 border border-cyan-200 dark:border-cyan-500/40 text-cyan-700 dark:text-cyan-300 text-xs font-mono font-bold flex items-center justify-center">
                      03
                    </span>
                    <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      Requirement &amp; Preferences
                    </h2>
                  </div>

                  {/* Message / Requirement* */}
                  <div>
                    <label htmlFor="cp-message" className={labelClass}>
                      Message / Requirement <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="cp-message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us briefly about your requirement, opportunity or enquiry."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Preferred Contact Method */}
                  <div>
                    <span className={labelClass}>Preferred Contact Method</span>
                    <div className="grid grid-cols-3 gap-3">
                      {CONTACT_METHODS.map((method) => {
                        const active = formData.preferredContact === method;
                        return (
                          <label
                            key={method}
                            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
                              active
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm dark:bg-cyan-500 dark:text-slate-950 dark:border-cyan-400'
                                : 'bg-slate-50/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-cyan-400/60'
                            }`}
                          >
                            <input
                              type="radio"
                              name="preferredContact"
                              value={method}
                              checked={active}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            <span>{method}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Consent Checkbox* */}
                  <label className="flex items-start gap-3 p-4 rounded-xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/80 cursor-pointer">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      checked={formData.consent}
                      onChange={handleChange}
                      className="mt-0.5 w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      I agree to be contacted by{' '}
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Talentic 360.AI
                      </span>{' '}
                      regarding my enquiry. <span className="text-rose-500">*</span>
                    </span>
                  </label>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Submitting Enquiry...</span>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
