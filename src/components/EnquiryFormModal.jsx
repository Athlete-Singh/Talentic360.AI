import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import CandidateEnquiryForm from './CandidateEnquiryForm';
import ClientEnquiryForm from './ClientEnquiryForm';

export default function EnquiryFormModal({ modalType, onClose }) {
  useEffect(() => {
    if (!modalType) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalType, onClose]);

  if (!modalType) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={modalType === 'candidate' ? 'Candidate Enquiry Form' : 'Client Enquiry Form'}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto overscroll-contain z-10 rounded-3xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form modal"
          className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800/90 dark:hover:bg-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {modalType === 'candidate' ? <CandidateEnquiryForm /> : <ClientEnquiryForm />}
      </div>
    </div>,
    document.body
  );
}

