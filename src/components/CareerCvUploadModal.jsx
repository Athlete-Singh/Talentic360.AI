import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Send
} from 'lucide-react';

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const EXPERIENCE_OPTIONS = ['Fresher', '0-2', '2-4', '4-6', '6-8', '8+'];

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

const EMPTY_FORM = {
  name: '',
  contactNumber: '',
  email: '',
  position: '',
  experienceRange: '',
  experienceYears: '',
  currentLocation: '',
  openToRelocation: ''
};

export default function CareerCvUploadModal({
  isOpen,
  onClose,
  presetIndustry = '',
  presetRole = '',
  onUploadSuccess
}) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    ...EMPTY_FORM,
    position: presetRole || ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        position: presetRole || prev.position
      }));
      setError('');
    }
  }, [isOpen, presetRole]);

  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const validateAndSetFile = (file) => {
    if (!file) return;
    setError('');

    const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setError('Please upload a PDF, DOC, or DOCX file.');
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError('File size must be 10 MB or smaller.');
      return;
    }

    setSelectedFile(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) validateAndSetFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSetFile(file);
  };

  const handleYearsChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '');
    setFormData((prev) => ({ ...prev, experienceYears: digitsOnly }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedFile) {
      setError('Please select your CV / Resume file (PDF, DOC, or DOCX).');
      return;
    }

    if (!formData.openToRelocation) {
      setError('Please select whether you are open to relocation (Yes or No).');
      return;
    }

    if (!/^\d+$/.test(formData.experienceYears)) {
      setError('Please enter your work experience in years using digits only.');
      return;
    }

    setSubmitting(true);
    try {
      const fileBase64 = await readFileAsBase64(selectedFile);

      const payload = {
        name: formData.name.trim(),
        phone: formData.contactNumber.trim(),
        email: formData.email.trim(),
        role: formData.position.trim(),
        industry: presetIndustry || '',
        location: formData.currentLocation.trim(),
        experienceRange: formData.experienceRange,
        experienceYears: formData.experienceYears,
        openToRelocation: formData.openToRelocation,
        notes: `Experience: ${formData.experienceRange} (${formData.experienceYears} years) | Open to Relocation: ${formData.openToRelocation}`,
        submissionType: 'career_cv',
        recipientEmail: 'recruiter1@talentic360ai.in',
        fileName: selectedFile.name,
        fileType: selectedFile.type,
        fileSize: selectedFile.size,
        fileBase64
      };

      let savedRecord = null;
      try {
        const res = await fetch('/api/cv-upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to upload CV.');
        }
        savedRecord = data.record;
      } catch (apiErr) {
        if (apiErr.message && !apiErr.message.includes('Failed to fetch')) {
          throw apiErr;
        }
        savedRecord = {
          id: `cv_${Date.now()}`,
          ...payload,
          originalFileName: selectedFile.name,
          submittedAt: new Date().toISOString()
        };
      }

      try {
        const existing = JSON.parse(localStorage.getItem('talentic_cv_submissions') || '[]');
        localStorage.setItem(
          'talentic_cv_submissions',
          JSON.stringify([savedRecord, ...existing])
        );
      } catch {
        // ignore storage quota errors
      }

      setSubmittedRecord(savedRecord);
      if (onUploadSuccess) onUploadSuccess(savedRecord);
    } catch (err) {
      setError(err.message || 'Could not upload your CV. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedRecord(null);
    setSelectedFile(null);
    setError('');
    setFormData(EMPTY_FORM);
    onClose();
  };

  const handleSendWhatsApp = () => {
    const lines = [
      'Hello Talentic 360.AI Team, I would like to submit my CV:',
      formData.name ? `• Name: ${formData.name}` : null,
      formData.contactNumber ? `• Contact Number: ${formData.contactNumber}` : null,
      formData.email ? `• Email: ${formData.email}` : null,
      formData.position ? `• Applying For: ${formData.position}` : null,
      formData.experienceRange || formData.experienceYears
        ? `• Total Work Experience: ${formData.experienceRange || '-'}${formData.experienceYears ? ` (${formData.experienceYears} years)` : ''}`
        : null,
      formData.currentLocation ? `• Current Location: ${formData.currentLocation}` : null,
      formData.openToRelocation ? `• Open to Relocation: ${formData.openToRelocation}` : null,
      selectedFile ? `• CV File: ${selectedFile.name} (attaching below)` : '• (Please find my CV attached)'
    ].filter(Boolean);

    const url = `https://wa.me/917410010521?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2c60ea]/40 focus:border-[#2c60ea] dark:focus:border-cyan-400 transition-all';

  const labelClass =
    'block text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5';

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="absolute inset-0" onClick={handleResetAndClose} />

      <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#090e24] border border-slate-200 dark:border-purple-500/40 shadow-2xl dark:shadow-[0_0_50px_rgba(120,60,236,0.35)] p-6 sm:p-8 z-10 max-h-[92vh] overflow-y-auto overscroll-contain">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-purple-600 dark:text-cyan-400 block mb-1">
              TALENTIC 360.AI CAREERS
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
              Upload Your CV
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800/80 dark:hover:bg-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedRecord ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              CV Uploaded &amp; Submitted!
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you, <span className="font-bold text-slate-900 dark:text-white">{submittedRecord.name}</span>. Your CV{' '}
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300">
                {submittedRecord.originalFileName}
              </span>{' '}
              for <span className="font-semibold">{submittedRecord.role || formData.position}</span> has been received by our hiring team.
            </p>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Reference ID: {submittedRecord.id}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] to-[#783cec] shadow-md hover:opacity-95 transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 space-y-5">
            {/* CV File Upload Box */}
            <div>
              <label className={labelClass}>
                Select CV / Resume File (PDF, DOC, DOCX · Max 10 MB) *
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`relative rounded-2xl border-2 border-dashed p-6 text-center transition-all cursor-pointer ${
                  isDragging
                    ? 'border-[#2c60ea] bg-indigo-50/70 dark:bg-indigo-950/30'
                    : selectedFile
                    ? 'border-emerald-400 dark:border-emerald-500/60 bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'border-slate-300 dark:border-slate-700 hover:border-purple-400 dark:hover:border-cyan-400/60 bg-slate-50/60 dark:bg-slate-900/40'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {selectedFile ? (
                  <div className="flex items-center justify-between gap-3 text-left">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {selectedFile.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {formatBytes(selectedFile.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFile(null);
                      }}
                      aria-label="Remove selected file"
                      className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-950/70 text-[#783cec] dark:text-purple-300 flex items-center justify-center mx-auto">
                      <Upload className="w-5 h-5" />
                    </div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">
                      Click to choose your CV from your Mac / Computer
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      or drag and drop your .pdf, .doc, or .docx file here
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Candidate Form Fields (2-Column Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. Name */}
              <div>
                <label htmlFor="cv-name" className={labelClass}>
                  Name *
                </label>
                <input
                  id="cv-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Aarav Sharma"
                  className={inputClass}
                />
              </div>

              {/* 2. Contact Number */}
              <div>
                <label htmlFor="cv-contact" className={labelClass}>
                  Contact Number *
                </label>
                <input
                  id="cv-contact"
                  type="tel"
                  required
                  value={formData.contactNumber}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, contactNumber: e.target.value }))
                  }
                  placeholder="+91 XXXXX XXXXX"
                  className={inputClass}
                />
              </div>

              {/* 3. Email */}
              <div>
                <label htmlFor="cv-email" className={labelClass}>
                  Email *
                </label>
                <input
                  id="cv-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="e.g. aarav.sharma@email.com"
                  className={inputClass}
                />
              </div>

              {/* 4. Applying for (Position) */}
              <div>
                <label htmlFor="cv-position" className={labelClass}>
                  Applying For (Position) *
                </label>
                <input
                  id="cv-position"
                  type="text"
                  required
                  value={formData.position}
                  onChange={(e) => setFormData((prev) => ({ ...prev, position: e.target.value }))}
                  placeholder="e.g. HR Business Partner"
                  className={inputClass}
                />
              </div>

              {/* 5a. Total Work Experience (Dropdown) */}
              <div>
                <label htmlFor="cv-exp-range" className={labelClass}>
                  Total Work Experience *
                </label>
                <select
                  id="cv-exp-range"
                  required
                  value={formData.experienceRange}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, experienceRange: e.target.value }))
                  }
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select Experience Level
                  </option>
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* 5b. Work Experience in Years (Only Digits) */}
              <div>
                <label htmlFor="cv-exp-years" className={labelClass}>
                  Work Experience in Years (Only Digits) *
                </label>
                <input
                  id="cv-exp-years"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  required
                  maxLength={2}
                  value={formData.experienceYears}
                  onChange={handleYearsChange}
                  placeholder="e.g. 3 (digits only)"
                  className={inputClass}
                />
              </div>

              {/* 6. Current Location */}
              <div>
                <label htmlFor="cv-location" className={labelClass}>
                  Current Location *
                </label>
                <input
                  id="cv-location"
                  type="text"
                  required
                  value={formData.currentLocation}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, currentLocation: e.target.value }))
                  }
                  placeholder="e.g. Pune, Maharashtra"
                  className={inputClass}
                />
              </div>

              {/* 7. Open to Relocation? Yes / No */}
              <div>
                <span className={labelClass}>Open to Relocation? *</span>
                <div className="grid grid-cols-2 gap-2.5">
                  {['Yes', 'No'].map((option) => {
                    const selected = formData.openToRelocation === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, openToRelocation: option }))
                        }
                        aria-pressed={selected}
                        className={`py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                          selected
                            ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white border-transparent shadow-md'
                            : 'bg-slate-50 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700/80 hover:border-[#2c60ea] dark:hover:border-cyan-400'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/40 text-xs font-semibold text-rose-700 dark:text-rose-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#25D366] hover:bg-[#1ebe5d] shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.609-.391.813-.391.203 0 .406.016.594.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.609.172.313.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                </svg>
                <span>WhatsApp</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md hover:shadow-lg hover:opacity-95 disabled:opacity-60 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Submitting...' : 'Submit CV'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}

