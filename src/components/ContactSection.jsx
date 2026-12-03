import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  UserCheck,
  Briefcase,
  Globe,
  MessageSquare
} from 'lucide-react';
import { siteData } from '../data/content';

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

const ENQUIRY_PROGRAM_GROUPS = [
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

export default function ContactSection({ isStandalonePage = false }) {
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
    'w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 text-sm transition-all';

  const labelClass =
    'block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2';

  return (
    <section
      id="contact"
      className={`relative ${
        isStandalonePage ? 'py-10 sm:py-14' : 'py-12 sm:py-16 border-b border-indigo-200/80 dark:border-purple-500/30'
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

          {/* Right Column: Let's Connect Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl bg-slate-50/95 dark:bg-[#0a0e22]/90 border border-slate-200 dark:border-slate-800 shadow-sm backdrop-blur-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
                    Enquiry Submitted Successfully!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you,{' '}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {formData.fullName || 'valued partner'}
                    </span>
                    . We have received your enquiry regarding{' '}
                    <span className="font-semibold text-indigo-600 dark:text-cyan-400">
                      {formData.enquiryType}
                    </span>{' '}
                    and will reach out via{' '}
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
                    className="mt-4 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-all cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Full Name & Email Address */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className={labelClass}>
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Phone Number with Country Code & Company / Institution Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          aria-label="Country code"
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="w-[108px] shrink-0 px-2.5 py-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-cyan-400 text-xs font-semibold transition-all cursor-pointer"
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
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="98765 43210"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="companyName" className={labelClass}>
                        Company / Institution Name
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          id="companyName"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="Organization or institution"
                          className={`${inputClass} pl-10`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* I am a...* & Enquiry Type* */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="role" className={labelClass}>
                        I am a... <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <UserCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          id="role"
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

                    <div>
                      <label htmlFor="enquiryType" className={labelClass}>
                        Enquiry Type <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          id="enquiryType"
                          name="enquiryType"
                          required
                          value={formData.enquiryType}
                          onChange={handleChange}
                          className={`${inputClass} pl-10 cursor-pointer`}
                        >
                          <option value="" disabled>
                            Select enquiry type
                          </option>
                          {ENQUIRY_PROGRAM_GROUPS.map((group) => (
                            <optgroup
                              key={group.label}
                              label={group.label}
                              className="bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-bold"
                            >
                              {group.items.map((item) => (
                                <option
                                  key={item}
                                  value={item}
                                  className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-normal"
                                >
                                  {item}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                          <option
                            value="Other"
                            className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                          >
                            Other
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label htmlFor="location" className={labelClass}>
                      Location
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="City, State / Country"
                        className={`${inputClass} pl-10`}
                      />
                    </div>
                  </div>

                  {/* Message / Requirement* */}
                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Message / Requirement <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="message"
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
                                : 'bg-white dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-cyan-400/60'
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
                  <label className="flex items-start gap-3 p-3.5 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/80 cursor-pointer">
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
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
