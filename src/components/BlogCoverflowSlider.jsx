import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock
} from 'lucide-react';

const AUTOPLAY_INTERVAL_MS = 2200;
const DRAG_THRESHOLD_PX = 45;

export default function BlogCoverflowSlider({
  posts = [],
  onSelectPost,
  isModalOpen = false
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [stepX, setStepX] = useState(270);
  const stageRef = useRef(null);
  const dragStartX = useRef(null);
  const didDrag = useRef(false);
  const wheelDeltaAccum = useRef(0);
  const wheelLockUntil = useRef(0);

  const total = posts.length;

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Keep activeIndex valid if posts length changes
  useEffect(() => {
    if (total > 0 && activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [total, activeIndex]);

  // Responsive horizontal spacing for full-screen 3D coverflow wall
  useEffect(() => {
    const updateSpacing = () => {
      const width = stageRef.current?.clientWidth || window.innerWidth;
      if (width < 520) {
        setStepX(165);
      } else if (width < 900) {
        setStepX(260);
      } else if (width < 1280) {
        setStepX(330);
      } else {
        setStepX(390);
      }
    };
    updateSpacing();
    window.addEventListener('resize', updateSpacing);
    return () => window.removeEventListener('resize', updateSpacing);
  }, []);

  // Auto-advance: hold in front, then smoothly move to next
  useEffect(() => {
    if (isHovered || isModalOpen || total <= 1) return;
    const timer = setInterval(goNext, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isHovered, isModalOpen, total, goNext]);

  // Trackpad / mouse horizontal wheel scroll (left-to-right & right-to-left)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || total <= 1) return;

    const handleWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 4) {
        return;
      }
      e.preventDefault();

      const now = Date.now();
      if (now < wheelLockUntil.current) {
        return;
      }

      wheelDeltaAccum.current += e.deltaX;
      if (Math.abs(wheelDeltaAccum.current) >= 35) {
        if (wheelDeltaAccum.current > 0) {
          goNext();
        } else {
          goPrev();
        }
        wheelDeltaAccum.current = 0;
        wheelLockUntil.current = now + 450;
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [total, goNext, goPrev]);

  // Pointer / touch swipe handlers
  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragStartX.current = e.clientX;
    didDrag.current = false;
  };

  const handlePointerMove = (e) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 10) {
      didDrag.current = true;
    }
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta <= -DRAG_THRESHOLD_PX) {
      goNext();
    } else if (delta >= DRAG_THRESHOLD_PX) {
      goPrev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  if (total === 0) return null;

  const activePost = posts[activeIndex];

  const getCardStyle = (index) => {
    let offset = index - activeIndex;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const absOffset = Math.abs(offset);

    // For even-sized small lists (e.g. 4 items), tuck the exact opposite card behind center
    if (total === 4 && absOffset === 2) {
      return {
        transform: 'translate3d(0px, 8px, -280px) rotateY(0deg) scale(0.72)',
        opacity: 0.28,
        zIndex: 5,
        filter: 'blur(1.5px) brightness(0.85)',
        pointerEvents: 'none'
      };
    }

    if (offset === 0) {
      return {
        transform: 'translate3d(0px, 0px, 0px) rotateY(0deg) scale(1)',
        opacity: 1,
        zIndex: 30,
        filter: 'blur(0px) brightness(1)',
        pointerEvents: 'auto'
      };
    }

    const direction = offset > 0 ? 1 : -1;
    const clampedAbs = Math.min(absOffset, 3);
    const translateX = direction * (clampedAbs === 1 ? stepX : stepX * 1.68);
    const translateZ = -(clampedAbs * 135);
    const rotateY = -direction * (clampedAbs === 1 ? 34 : 46);
    const scale = clampedAbs === 1 ? 0.85 : 0.72;
    const opacity = absOffset > 2 ? 0 : clampedAbs === 1 ? 0.92 : 0.6;

    return {
      transform: `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex: 30 - clampedAbs * 10,
      filter: clampedAbs === 1 ? 'brightness(0.92)' : 'blur(0.6px) brightness(0.8)',
      pointerEvents: absOffset <= 2 ? 'auto' : 'none'
    };
  };

  return (
    <div
      className="relative w-full min-h-[78vh] sm:min-h-[84vh] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-slate-100 via-white to-slate-100 dark:from-[#090e22] dark:via-[#050814] dark:to-[#03050d] py-8 sm:py-12 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        dragStartX.current = null;
      }}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Blog articles 3D cover flow slider"
    >
      {/* Full-Width Ambient Wall Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] max-w-[95vw] h-[340px] rounded-full bg-gradient-to-r from-[#2c60ea]/15 via-[#783cec]/18 to-cyan-400/15 blur-3xl"
      />

      {/* Full-Screen 3D Cover Flow Wall Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        className="relative h-[450px] sm:h-[500px] lg:h-[540px] w-full flex items-center justify-center overflow-visible touch-pan-y overscroll-x-contain cursor-grab active:cursor-grabbing my-auto"
        style={{ perspective: '1600px' }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {posts.map((post, index) => {
            const isActive = index === activeIndex;
            const cardStyle = getCardStyle(index);

            return (
              <article
                key={post.id}
                onClick={() => {
                  if (didDrag.current) return;
                  if (isActive) {
                    if (onSelectPost) onSelectPost(post);
                  } else {
                    setActiveIndex(index);
                  }
                }}
                style={{
                  ...cardStyle,
                  transition:
                    'transform 750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease, filter 600ms ease',
                  willChange: 'transform, opacity'
                }}
                className={`absolute w-[290px] sm:w-[360px] md:w-[410px] lg:w-[440px] rounded-3xl overflow-hidden bg-white dark:bg-[#0c132b] border-2 cursor-pointer ${
                  isActive
                    ? 'border-indigo-500/90 dark:border-cyan-400/75 shadow-[0_28px_80px_rgba(44,96,234,0.34),0_0_40px_rgba(120,60,236,0.22)] dark:shadow-[0_32px_85px_rgba(0,0,0,0.9),0_0_45px_rgba(56,189,248,0.22)] ring-1 ring-indigo-400/30 dark:ring-cyan-300/30'
                    : 'border-slate-200/80 dark:border-slate-700/60 shadow-[0_18px_45px_rgba(15,23,42,0.16)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
                }`}
              >
                {/* Card Image */}
                <div className="relative h-52 sm:h-60 overflow-hidden bg-slate-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    draggable={false}
                    className={`w-full h-full object-cover object-[50%_22%] transition-transform duration-700 ${
                      isActive ? 'scale-105' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#2c60ea] dark:text-cyan-300" />
                      <span>{post.date}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#783cec] dark:text-purple-300" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug mb-2 line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate pr-2">
                      By {post.author}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isActive) {
                          setActiveIndex(index);
                        } else if (onSelectPost) {
                          onSelectPost(post);
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#2c60ea] dark:text-cyan-300 hover:underline shrink-0 cursor-pointer"
                    >
                      <span>{isActive ? 'Read Article' : 'Focus'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Floor Reflection Accent */}
      <div
        aria-hidden="true"
        className="mx-auto mt-1 mb-5 h-px w-3/4 bg-gradient-to-r from-transparent via-indigo-400/45 dark:via-cyan-400/35 to-transparent"
      />

      {/* Active Post Caption + Previous / Next Controls Under Slider */}
      <div className="relative z-20 flex flex-col items-center text-center gap-4">
        <div className="max-w-xl px-2">
          <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white transition-all duration-300">
            {activePost.title}
          </h3>
        </div>

        {/* Previous, Dots + Play/Pause, Next */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous blog post"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-800 dark:text-white bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-white/15 hover:border-[#2c60ea] dark:hover:border-cyan-400 hover:text-[#2c60ea] dark:hover:text-cyan-300 shadow-sm hover:shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {/* Compact Dot Indicators */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/75 border border-slate-200 dark:border-white/10 backdrop-blur-md">
            {posts.map((post, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={post.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}: ${post.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? 'w-4 bg-gradient-to-r from-[#2c60ea] to-[#783cec]'
                      : 'w-1.5 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next blog post"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#2c60ea] to-[#783cec] hover:opacity-95 shadow-md hover:shadow-lg active:scale-95 transition-all cursor-pointer"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

