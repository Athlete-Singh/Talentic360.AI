import React, { useRef, useEffect } from 'react';

export default function PartnersSection() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.load();
      videoRef.current.play().catch((err) => {
        console.warn('Partners video autoplay check:', err);
      });
    }
  }, []);

  return (
    <section 
      id="partners"
      className="relative py-10 sm:py-14 bg-transparent transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

          {/* Section Heading (Matching Image: Bold title with italic serif 'Partners') */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-slate-900 dark:text-white mb-3">
            Supported by Leading Global & Institutional{' '}
            <span className="font-serif italic font-normal text-amber-600 dark:text-amber-400 tracking-normal">
              Partners
            </span>
          </h2>

          {/* Subtitle (Matching Image) */}
          <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 sm:mb-12 font-medium">
            Collaborating with national banks, corporate CSR foundations, and UN bodies to drive long-term grassroots impact.
          </p>

          {/* Clean Borderless White Floating Box Matching Reference */}
          <div className="relative max-w-6xl mx-auto rounded-2xl sm:rounded-3xl bg-white shadow-[0_12px_36px_rgba(15,23,42,0.08)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.45)] overflow-hidden h-[125px] sm:h-[150px] md:h-[168px]">
            {/* Soft left/right white fade masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/85 to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/85 to-transparent z-10" />

            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover scale-[1.08] pointer-events-none select-none block"
            >
              <source src="/assets/partners-banner.mp4" type="video/mp4" />
              <source src="/assets/partners-banner.mov" type="video/quicktime" />
            </video>
          </div>

      </div>
    </section>
  );
}

