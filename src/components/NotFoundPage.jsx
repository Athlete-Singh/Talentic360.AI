import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

export default function NotFoundPage({ onBackHome }) {
  const { t } = useI18n();

  return (
    <section className="min-h-[75vh] flex items-center justify-center px-4 pt-28 pb-16">
      <div className="max-w-lg w-full text-center p-8 sm:p-10 rounded-3xl bg-white/90 dark:bg-[#090e22]/90 border border-slate-200 dark:border-purple-500/30 shadow-xl backdrop-blur-xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#2c60ea] dark:text-cyan-400 mb-2">
          404
        </p>
        <h1 className="text-3xl sm:text-4xl font-black font-display text-slate-900 dark:text-white mb-3">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-7 leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] via-[#783cec] to-[#ef4444] shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('common.backToHome', 'Back to Home')}</span>
        </button>
      </div>
    </section>
  );
}

