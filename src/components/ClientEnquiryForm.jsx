import React, { useState } from 'react';
import {
  Building2,
  Globe,
  UserCheck,
  CheckCircle2,
  Send,
  ChevronDown,
  Upload,
  FileText,
  X
} from 'lucide-react';

const CLIENT_ROLES = [
  'Employer / Company',
  'Educational Institution',
  'Training / Skill Development Partner',
  'Government / Public Sector Organisation',
  'Training Institute',
  'NGO'
];

const COUNTRY_CODES = [
  { code: '+91', label: '+91 (IN)' },
  { code: '+1', label: '+1 (US)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+971', label: '+971 (AE)' },
  { code: '+65', label: '+65 (SG)' }
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  countryCode: '+91',
  phone: '',
  companyName: '',
  location: '',
  role: '',
  message: '',
  preferredContact: 'Email',
  consent: false
};

export default function ClientEnquiryForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [supportingDoc, setSupportingDoc] = useState(null);
  const [docError, setDocError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setDocError('File size must be under 10 MB.');
      e.target.value = '';
      return;
    }
    setDocError('');
    setSupportingDoc(file);
  };

  const handleRemoveDoc = () => {
    setSupportingDoc(null);
    setDocError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem('talentic_client_enquiries') || '[]');
      localStorage.setItem(
        'talentic_client_enquiries',
        JSON.stringify([
          {
            id: `client_enq_${Date.now()}`,
            ...formData,
            supportingDocument: supportingDoc
              ? { name: supportingDoc.name, size: supportingDoc.size, type: supportingDoc.type }
              : null,
            submittedAt: new Date().toISOString()
          },
          ...existing
        ])
      );
    } catch {
      // ignore storage quota errors
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSupportingDoc(null);
    setDocError('');
    setSubmitted(false);
  };

  const labelClass =
    'block text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5';
  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0c1328] border border-slate-200 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 transition-all';

  return (
    <div className="rounded-3xl bg-white dark:bg-[#090e22]/95 border border-slate-200/90 dark:border-slate-800 shadow-[0_20px_60px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_70px_rgba(0,0,0,0.6)] overflow-hidden backdrop-blur-xl">
      {/* Top Brand Accent Strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444]" />

      <div className="p-6 sm:p-10 lg:p-12">
        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
              Enquiry Submitted Successfully!
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
              Thank you, <span className="font-bold text-slate-900 dark:text-white">{formData.fullName}</span>. Our enterprise client desk has received your enquiry as{' '}
              <span className="font-semibold text-[#2c60ea] dark:text-cyan-300">{formData.role}</span> and will reach out via{' '}
              <span className="font-semibold">{formData.preferredContact}</span>.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] to-[#783cec] shadow-md hover:opacity-95 transition-all cursor-pointer"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Row 1: Full Name & Email Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label htmlFor="client-full-name" className={labelClass}>
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="client-full-name"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="client-email" className={labelClass}>
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  id="client-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="name@company.com"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Row 2: Phone Number & Company / Institution Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label htmlFor="client-phone" className={labelClass}>
                  Phone Number <span className="text-rose-500">*</span>
                </label>
                <div className="flex gap-2">
                  <div className="relative w-28 shrink-0">
                    <select
                      aria-label="Country code"
                      value={formData.countryCode}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, countryCode: e.target.value }))
                      }
                      className={`${inputClass} appearance-none pr-7 cursor-pointer`}
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <input
                    id="client-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="98765 43210"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="client-company" className={labelClass}>
                  Company / Institution Name
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="client-company"
                    type="text"
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, companyName: e.target.value }))
                    }
                    placeholder="Organization or institution"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>
            </div>

            {/* Row 3: Location */}
            <div>
              <label htmlFor="client-location" className={labelClass}>
                Location
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="client-location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                  placeholder="City, State / Country"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Row 4: I Am A... (NO Enquiry Type section) */}
            <div>
              <label htmlFor="client-role" className={labelClass}>
                I Am A... <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <UserCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="client-role"
                  required
                  value={formData.role}
                  onChange={(e) => setFormData((prev) => ({ ...prev, role: e.target.value }))}
                  className={`${inputClass} pl-10 pr-10 appearance-none cursor-pointer`}
                >
                  <option value="" disabled>
                    Select your profile
                  </option>
                  {CLIENT_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Row 5: Message / Requirement */}
            <div>
              <label htmlFor="client-message" className={labelClass}>
                Message / Requirement <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="client-message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tell us briefly about your requirement, opportunity or enquiry."
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Row 6: Upload Supporting Document */}
            <div>
              <label htmlFor="client-supporting-doc" className={labelClass}>
                Upload Your Supporting Document
              </label>
              {supportingDoc ? (
                <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0c1328] border border-cyan-400/60 dark:border-cyan-500/40">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#2c60ea]/10 dark:bg-cyan-500/15 flex items-center justify-center text-[#2c60ea] dark:text-cyan-300 shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {supportingDoc.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {(supportingDoc.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveDoc}
                    aria-label="Remove supporting document"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="client-supporting-doc"
                  className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4 py-5 rounded-xl bg-slate-50 dark:bg-[#0c1328] border border-dashed border-slate-300 dark:border-slate-700 hover:border-cyan-400 dark:hover:border-cyan-400/70 transition-all cursor-pointer text-center sm:text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2c60ea]/10 dark:bg-cyan-500/15 flex items-center justify-center text-[#2c60ea] dark:text-cyan-300 shrink-0">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Click to upload your supporting document
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG or PNG (max 10 MB)
                    </p>
                  </div>
                  <input
                    id="client-supporting-doc"
                    type="file"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.png,.jpg,.jpeg"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              )}
              {docError && (
                <p className="mt-1.5 text-xs font-medium text-rose-500">{docError}</p>
              )}
            </div>

            {/* Row 6: Preferred Contact Method */}
            <div>
              <span className={labelClass}>Preferred Contact Method</span>
              <div className="grid grid-cols-3 gap-3">
                {['Email', 'Phone', 'Either'].map((method) => {
                  const selected = formData.preferredContact === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, preferredContact: method }))
                      }
                      aria-pressed={selected}
                      className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        selected
                          ? 'bg-gradient-to-r from-[#06b6d4] to-[#2c60ea] text-white border-transparent shadow-md'
                          : 'bg-slate-50 dark:bg-[#0c1328] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700/80 hover:border-cyan-400/60'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 7: Consent Checkbox */}
            <label className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-[#0c1328] border border-slate-200 dark:border-slate-700/80 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) => setFormData((prev) => ({ ...prev, consent: e.target.checked }))}
                className="w-4 h-4 rounded border-slate-300 dark:border-slate-600 text-[#2c60ea] focus:ring-cyan-400 cursor-pointer"
              />
              <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                I agree to be contacted by <span className="font-bold text-slate-900 dark:text-white">Talentic 360.AI</span> regarding my enquiry.{' '}
                <span className="text-rose-500">*</span>
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Submit Enquiry</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

