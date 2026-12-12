import React, { useRef, useEffect, useState } from 'react';

export default function BackgroundVideo({ theme }) {
  const lightVideoRef = useRef(null);
  const darkVideoRef = useRef(null);
  const [isDark, setIsDark] = useState(() => {
    if (theme) return theme === 'dark';
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });

  useEffect(() => {
    if (theme) {
      setIsDark(theme === 'dark');
      return;
    }
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains('dark'));
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [theme]);

  useEffect(() => {
    const setupVideo = (videoEl) => {
      if (!videoEl) return;
      videoEl.muted = true;
      videoEl.defaultPlaybackRate = 0.65;
      videoEl.playbackRate = 0.65;
      videoEl.play().catch((err) => {
        console.warn('AutoPlay check:', err);
      });
    };

    setupVideo(lightVideoRef.current);
    setupVideo(darkVideoRef.current);
  }, [isDark]);

  return (
    <div className="absolute inset-0 overflow-hidden z-0 select-none pointer-events-none bg-slate-50 dark:bg-black transition-colors duration-500">
      {/* Light Mode Background Video */}
      <video
        ref={lightVideoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = 0.65;
        }}
        className={`absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none select-none border-0 transition-opacity duration-500 ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <source src="/assets/hero-light.mp4" type="video/mp4" />
      </video>

      {/* Dark Mode Background Video */}
      <video
        ref={darkVideoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = 0.65;
        }}
        className={`absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none select-none border-0 transition-opacity duration-500 ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <source src="/assets/hero-dark.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
