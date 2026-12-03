import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Newspaper,
  Images,
  Calendar,
  Clock,
  MapPin,
  X
} from 'lucide-react';
import {
  INSIGHTS_MENU_ITEMS,
  BLOG_POSTS,
  NEWS_ITEMS,
  GALLERY_ITEMS
} from '../data/insightsData';

const TAB_ICONS = {
  blog: BookOpen,
  news: Newspaper,
  gallery: Images
};

export default function InsightsPage({ initialTab = 'blog', onBackHome, onOpenContact }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedPost, setSelectedPost] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    setActiveTab(initialTab || 'blog');
  }, [initialTab]);

  return (
    <div className="pt-20 sm:pt-24 pb-16 relative z-10">
      {/* =========================================================================
          1. HERO SECTION
         ========================================================================= */}
      {/* Mobile & Tablet Hero: Clear Top Image + Content Below (< lg) */}
      <section className="lg:hidden bg-[#060a18] border-b border-indigo-200/70 dark:border-purple-500/30">
        <div className="relative w-full h-56 sm:h-72 overflow-hidden">
          <img
            src="/assets/insights-hero-bg.jpg"
            alt="Talentic 360.AI Insights & Updates"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060a18] via-[#060a18]/65 to-transparent pointer-events-none"
          />
          <button
            type="button"
            onClick={onBackHome}
            className="absolute top-3 left-3 sm:top-4 sm:left-5 z-20 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/55 hover:bg-slate-950/80 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
        </div>

        <div className="relative z-10 -mt-10 px-4 sm:px-6 pt-0 pb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-black font-display tracking-tight mb-3">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
              Insights &amp; Updates
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed mb-6">
            Explore our latest workforce articles, ecosystem news announcements, and event highlights across India.
          </p>

          <div
            role="tablist"
            aria-label="Insights sections"
            className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-900/90 border border-white/15"
          >
            {INSIGHTS_MENU_ITEMS.map((tab) => {
              const Icon = TAB_ICONS[tab.id] || BookOpen;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Desktop Hero (lg+ untouched) */}
      <section className="hidden lg:flex relative overflow-hidden border-b border-indigo-200/70 dark:border-purple-500/30 bg-[#060a18] min-h-[360px] sm:min-h-[440px] lg:min-h-[520px] items-center">
        {/* Full Panoramic Desk & Laptop Background Image */}
        <img
          src="/assets/insights-hero-bg.jpg"
          alt="Talentic 360.AI Insights & Updates"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Subtle Dark Scrim so Full-Quality Image Shines While Text Stays Crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/20 to-slate-950/40"
        />

        <button
          type="button"
          onClick={onBackHome}
          className="absolute top-4 left-4 sm:top-5 sm:left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-950/55 hover:bg-slate-950/80 text-white border border-white/25 backdrop-blur-md transition-all cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20 text-center">

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight mb-4 drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
              Insights &amp; Updates
            </span>
          </h1>
          <p className="text-sm sm:text-base text-white/95 max-w-2xl mx-auto leading-relaxed mb-7 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Explore our latest workforce articles, ecosystem news announcements, and event highlights across India.
          </p>

          {/* 3-Tab Switcher: Blog | News | Gallery */}
          <div
            role="tablist"
            aria-label="Insights sections"
            className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-950/50 border border-white/15 backdrop-blur-md"
          >
            {INSIGHTS_MENU_ITEMS.map((tab) => {
              const Icon = TAB_ICONS[tab.id] || BookOpen;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#2c60ea] to-[#783cec] text-white shadow-md'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. TAB CONTENT: BLOG / NEWS / GALLERY
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* BLOG VIEW */}
        {activeTab === 'blog' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="group rounded-3xl overflow-hidden bg-white/95 dark:bg-[#090e21]/95 border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-cyan-400/50 shadow-[0_12px_32px_rgba(15,23,42,0.07)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 sm:h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-[50%_22%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#2c60ea] dark:text-cyan-300" />
                      <span>{post.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#783cec] dark:text-purple-300" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2.5 group-hover:text-[#2c60ea] dark:group-hover:text-cyan-300 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      By {post.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2c60ea] dark:text-cyan-300 hover:underline cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* NEWS VIEW */}
        {activeTab === 'news' && (
          <div className="max-w-4xl mx-auto space-y-5">
            {NEWS_ITEMS.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-7 rounded-3xl bg-white/95 dark:bg-[#090e21]/95 border border-slate-200/90 dark:border-slate-800 hover:border-purple-400 dark:hover:border-purple-500/50 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_12px_34px_rgba(0,0,0,0.45)] transition-all"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-purple-50 dark:bg-purple-950/70 text-[#783cec] dark:text-purple-300 border border-purple-200 dark:border-purple-500/35">
                    {item.tag}
                  </span>
                  <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* GALLERY VIEW */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {GALLERY_ITEMS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className="group relative text-left rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_12px_34px_rgba(15,23,42,0.1)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="h-64 sm:h-72 overflow-hidden">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h2 className="font-display font-bold text-lg text-white mb-1">
                    {photo.title}
                  </h2>
                  <div className="flex items-center gap-4 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{photo.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{photo.location}</span>
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Blog Article Reader Modal */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="max-w-2xl w-full rounded-3xl bg-white dark:bg-[#090e21] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover object-[50%_20%]"
              />
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/70 text-white flex items-center justify-center hover:bg-slate-950 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-bold text-[#2c60ea] dark:text-cyan-300">
                  {selectedPost.category}
                </span>
                <span>{selectedPost.date}</span>
                <span>{selectedPost.readTime}</span>
              </div>
              <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                {selectedPost.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedPost.excerpt}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedPost.content}
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPost(null);
                    if (onOpenContact) onOpenContact();
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#2c60ea] to-[#783cec] cursor-pointer"
                >
                  Enquire With Us
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="max-w-3xl w-full rounded-3xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close photo"
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-950/75 text-white flex items-center justify-center hover:bg-slate-950 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-5 flex flex-wrap items-center justify-between gap-2 text-white">
              <div>
                <h3 className="font-display font-bold text-lg">{selectedPhoto.title}</h3>
                <p className="text-xs text-slate-300">
                  {selectedPhoto.date} • {selectedPhoto.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

