import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export default function ChatbotMascotButton() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [katrixReady, setKatrixReady] = useState(false);
  const [activity, setActivity] = useState('rest'); // 'rest' | 'look_left' | 'look_right' | 'tilt_left' | 'tilt_right' | 'wave' | 'happy'
  const [cursorLook, setCursorLook] = useState({
    active: false,
    eyeX: 0,
    eyeY: 0,
    headX: 0,
    headY: 0,
    tilt: 0
  });
  const happyTimerRef = useRef(null);
  const botRef = useRef(null);

  const triggerHappyReaction = useCallback(() => {
    if (happyTimerRef.current) clearTimeout(happyTimerRef.current);
    setActivity('happy');
    happyTimerRef.current = setTimeout(() => {
      setActivity('rest');
      happyTimerRef.current = null;
    }, 1450);
  }, []);

  // Cursor tracking: smoothly look & lean toward cursor when nearby/hovered, then return to center
  useEffect(() => {
    const resetLook = () => {
      setCursorLook((prev) =>
        prev.active
          ? { active: false, eyeX: 0, eyeY: 0, headX: 0, headY: 0, tilt: 0 }
          : prev
      );
    };

    const handleMouseMove = (e) => {
      const el = botRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist > 240) {
        resetLook();
        return;
      }

      const normX = Math.max(-1, Math.min(1, dx / 120));
      const normY = Math.max(-1, Math.min(1, dy / 120));

      setCursorLook({
        active: true,
        eyeX: Number((normX * 5).toFixed(2)),
        eyeY: Number((normY * 3.5).toFixed(2)),
        headX: Number((normX * 3).toFixed(2)),
        headY: Number((normY * 2).toFixed(2)),
        tilt: Number((normX * 5.5).toFixed(2))
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', resetLook);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', resetLook);
    };
  }, []);

  // Natural, varied kid-like idle activities (mostly calm resting; occasional glance, head tilt, or gentle wave)
  useEffect(() => {
    if (activity === 'happy') return undefined;

    const activities = ['look_left', 'tilt_left', 'look_right', 'tilt_right', 'wave'];
    let stepIndex = Math.floor(Math.random() * activities.length);
    let innerResetTimer = null;

    const scheduleNext = () => {
      const waitMs = 3600 + Math.floor(Math.random() * 2200);
      return setTimeout(() => {
        const nextAct = activities[stepIndex % activities.length];
        stepIndex += 1;
        setActivity(nextAct);

        const durationMs = nextAct === 'wave' ? 2250 : 1850;
        innerResetTimer = setTimeout(() => {
          setActivity((curr) => (curr === 'happy' ? curr : 'rest'));
          loopTimer = scheduleNext();
        }, durationMs);
      }, waitMs);
    };

    let loopTimer = scheduleNext();

    return () => {
      clearTimeout(loopTimer);
      if (innerResetTimer) clearTimeout(innerResetTimer);
    };
  }, [activity === 'happy']);

  useEffect(() => {
    let classObserver = null;
    let pollTimer = null;
    let boundBtn = null;
    let boundWin = null;
    let lastTouchY = 0;

    const handleWheelInChat = (e) => {
      if (!boundWin || !boundWin.classList.contains('katrix-open')) return;
      const sr = document.getElementById('katrix-widget-root')?.shadowRoot || document.getElementById('katrix-widget-root');
      const messagesEl = sr?.getElementById ? sr.getElementById('katrix-messages') : sr?.querySelector?.('#katrix-messages');
      if (!messagesEl) {
        e.preventDefault();
        return;
      }

      const targetInMessages = e.composedPath().includes(messagesEl);
      if (!targetInMessages) {
        e.preventDefault();
        return;
      }

      const maxScroll = messagesEl.scrollHeight - messagesEl.clientHeight;
      if (maxScroll <= 0) {
        e.preventDefault();
        return;
      }

      const atTop = messagesEl.scrollTop <= 0;
      const atBottom = messagesEl.scrollTop >= maxScroll - 1;
      if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
        e.preventDefault();
      }
      e.stopPropagation();
    };

    const handleTouchStartInChat = (e) => {
      if (e.touches && e.touches.length > 0) {
        lastTouchY = e.touches[0].clientY;
      }
    };

    const handleTouchMoveInChat = (e) => {
      if (!boundWin || !boundWin.classList.contains('katrix-open')) return;
      const sr = document.getElementById('katrix-widget-root')?.shadowRoot || document.getElementById('katrix-widget-root');
      const messagesEl = sr?.getElementById ? sr.getElementById('katrix-messages') : sr?.querySelector?.('#katrix-messages');
      if (!messagesEl) {
        e.preventDefault();
        return;
      }

      const targetInMessages = e.composedPath().includes(messagesEl);
      if (!targetInMessages) {
        e.preventDefault();
        return;
      }

      const maxScroll = messagesEl.scrollHeight - messagesEl.clientHeight;
      if (maxScroll <= 0) {
        e.preventDefault();
        return;
      }

      const currentY = e.touches && e.touches.length > 0 ? e.touches[0].clientY : lastTouchY;
      const deltaY = lastTouchY - currentY; // positive = scrolling down, negative = scrolling up
      lastTouchY = currentY;

      const atTop = messagesEl.scrollTop <= 0;
      const atBottom = messagesEl.scrollTop >= maxScroll - 1;
      if ((atTop && deltaY < 0) || (atBottom && deltaY > 0)) {
        e.preventDefault();
      }
      e.stopPropagation();
    };

    const attachToKatrix = () => {
      const rootHost = document.getElementById('katrix-widget-root');
      if (!rootHost) return false;

      const sr = rootHost.shadowRoot || rootHost;
      const btn = sr.getElementById ? sr.getElementById('katrix-widget-btn') : sr.querySelector('#katrix-widget-btn');
      const win = sr.getElementById ? sr.getElementById('katrix-chat-window') : sr.querySelector('#katrix-chat-window');
      if (!btn || !win) return false;

      // Keep Katrix's native 56x56 button directly clickable on top at bottom-6 right-6,
      // while making it visually transparent so our live-action mascot shows underneath.
      btn.style.opacity = '0';
      btn.style.background = 'transparent';
      btn.style.boxShadow = 'none';
      btn.style.pointerEvents = 'auto';
      btn.style.width = '56px';
      btn.style.height = '56px';
      btn.style.bottom = '24px';
      btn.style.right = '24px';
      btn.style.zIndex = '2147483647';

      boundBtn = btn;
      boundWin = win;
      btn.addEventListener('click', triggerHappyReaction);

      // Lock scroll inside the chat window so background page never scrolls when scrolling in chat
      win.style.overscrollBehavior = 'contain';
      const messagesEl = sr.getElementById ? sr.getElementById('katrix-messages') : sr.querySelector('#katrix-messages');
      if (messagesEl) {
        messagesEl.style.overscrollBehavior = 'contain';
      }
      win.addEventListener('wheel', handleWheelInChat, { passive: false });
      win.addEventListener('touchstart', handleTouchStartInChat, { passive: true });
      win.addEventListener('touchmove', handleTouchMoveInChat, { passive: false });

      const syncOpenState = () => {
        setIsChatOpen(win.classList.contains('katrix-open'));
      };
      syncOpenState();

      classObserver = new MutationObserver(syncOpenState);
      classObserver.observe(win, { attributes: true, attributeFilter: ['class'] });
      setKatrixReady(true);
      return true;
    };

    if (!attachToKatrix()) {
      pollTimer = setInterval(() => {
        if (attachToKatrix()) {
          clearInterval(pollTimer);
          pollTimer = null;
        }
      }, 200);
    }

    return () => {
      if (pollTimer) clearInterval(pollTimer);
      if (classObserver) classObserver.disconnect();
      if (boundBtn) boundBtn.removeEventListener('click', triggerHappyReaction);
      if (boundWin) {
        boundWin.removeEventListener('wheel', handleWheelInChat);
        boundWin.removeEventListener('touchstart', handleTouchStartInChat);
        boundWin.removeEventListener('touchmove', handleTouchMoveInChat);
      }
      if (happyTimerRef.current) clearTimeout(happyTimerRef.current);
      if (boundBtn) boundBtn.removeEventListener('click', triggerHappyReaction);
      if (happyTimerRef.current) clearTimeout(happyTimerRef.current);
    };
  }, [triggerHappyReaction]);

  const handleToggleChat = () => {
    triggerHappyReaction();
    const rootHost = document.getElementById('katrix-widget-root');
    const sr = rootHost?.shadowRoot || rootHost;
    const btn = sr?.getElementById ? sr.getElementById('katrix-widget-btn') : sr?.querySelector?.('#katrix-widget-btn');
    if (btn) {
      btn.click();
    }
  };

  const isHappy = activity === 'happy';
  const isWaving = activity === 'wave';

  const headTiltDeg = cursorLook.active
    ? cursorLook.tilt
    : activity === 'tilt_left'
      ? -5.5
      : activity === 'tilt_right'
        ? 5.5
        : 0;
  const headShiftX = cursorLook.active ? cursorLook.headX : 0;
  const headShiftY = cursorLook.active ? cursorLook.headY : 0;
  const eyeOffsetX = cursorLook.active
    ? cursorLook.eyeX
    : activity === 'look_left'
      ? -3.5
      : activity === 'look_right'
        ? 3.5
        : 0;
  const eyeOffsetY = cursorLook.active ? cursorLook.eyeY : 0;

  return (
    <button
      ref={botRef}
      type="button"
      onClick={handleToggleChat}
      aria-label={isChatOpen ? 'Close AI Assistant chat' : 'Open AI Assistant chat'}
      title={isChatOpen ? 'Close AI Assistant' : 'Chat with TALENTIC 360.AI'}
      className={`fixed bottom-6 right-6 z-[2147483646] w-14 h-14 flex items-center justify-center group cursor-pointer focus:outline-none select-none ${
        katrixReady ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Ambient AI Glow Halo */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-[#2c60ea]/35 via-[#783cec]/35 to-[#06b6d4]/35 blur-md transition-all duration-300 ${
          isHappy ? 'scale-125 blur-lg opacity-100' : 'group-hover:blur-lg group-hover:scale-110'
        }`}
      />

      {/* Live-Action 3D-Styled Bot SVG (Same colors & design, lifelike kid-like activities) */}
      <span
        className={`pointer-events-none relative w-16 h-14 flex items-center justify-center overflow-visible transition-transform duration-300 ${
          isHappy ? 'animate-bot-happy-jump' : 'animate-bot-float group-hover:scale-105'
        }`}
      >
        <svg
          viewBox="0 0 136 112"
          className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(15,23,42,0.32)]"
          aria-hidden="true"
        >
          <defs>
            {/* 3D White Shell Shading */}
            <radialGradient id="botShellGrad" cx="42%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="58%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>

            {/* 3D Capsule Arm Shading */}
            <linearGradient id="botArmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>

            {/* Glossy Dark Visor Screen */}
            <linearGradient id="botVisorGrad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#3b4252" />
              <stop offset="45%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>

            {/* Subtle Glass Highlight */}
            <linearGradient id="botGlassShine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            {/* Digital LED Scanline Pattern */}
            <pattern id="botScanlines" width="4" height="3" patternUnits="userSpaceOnUse">
              <rect width="4" height="1.9" fill="#ffffff" />
              <rect y="1.9" width="4" height="1.1" fill="#cbd5e1" fillOpacity="0.45" />
            </pattern>

            {/* Soft LED Glow */}
            <filter id="botLedGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Happy Sparkles (pop out when clicked!) */}
          {isHappy && (
            <g className="animate-bot-sparkle" filter="url(#botLedGlow)">
              <path
                d="M20 22 L22 16 L24 22 L30 24 L24 26 L22 32 L20 26 L14 24 Z"
                fill="#38bdf8"
              />
              <path
                d="M114 18 L115.8 13 L117.6 18 L122.6 19.8 L117.6 21.6 L115.8 26.6 L114 21.6 L109 19.8 Z"
                fill="#a855f7"
              />
              <circle cx="68" cy="7" r="2.8" fill="#ffffff" />
            </g>
          )}

          {/* Ground Contact Shadow */}
          <ellipse
            cx="68"
            cy="104"
            rx="24"
            ry="4.5"
            fill="#0f172a"
            className="animate-bot-shadow"
          />

          {/* Left Arm: down at rest, gentle wave occasionally, or raised cheering when clicked */}
          <g
            style={{
              transformBox: 'view-box',
              transformOrigin: '28px 56px',
              transform: !isHappy && !isWaving ? 'rotate(12deg)' : undefined,
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
            className={
              isHappy
                ? 'animate-bot-cheer-left'
                : isWaving
                  ? 'animate-bot-gentle-wave'
                  : ''
            }
          >
            <ellipse
              cx="26"
              cy="72"
              rx="8"
              ry="17.5"
              fill="url(#botArmGrad)"
              stroke="#e2e8f0"
              strokeWidth="0.8"
            />
          </g>

          {/* Right Arm: down at rest, raises cheering when clicked */}
          <g
            style={{
              transformBox: 'view-box',
              transformOrigin: '108px 56px',
              transform: !isHappy ? 'rotate(-12deg)' : undefined,
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
            className={isHappy ? 'animate-bot-cheer-right' : ''}
          >
            <ellipse
              cx="110"
              cy="72"
              rx="8"
              ry="17.5"
              fill="url(#botArmGrad)"
              stroke="#e2e8f0"
              strokeWidth="0.8"
            />
          </g>

          {/* Straight Upright Head & Cute Cat/Bot Ears (follows cursor or tilts curiously) */}
          <g
            style={{
              transformBox: 'view-box',
              transformOrigin: '68px 54px',
              transform: `translate(${headShiftX}px, ${headShiftY}px) rotate(${headTiltDeg}deg)`,
              transition: cursorLook.active
                ? 'transform 0.18s ease-out'
                : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {/* Left Ear */}
            <path
              d="M41 27 C39 13, 49 11, 55 22 Z"
              fill="url(#botShellGrad)"
            />
            {/* Right Ear */}
            <path
              d="M81 22 C87 11, 97 13, 95 27 Z"
              fill="url(#botShellGrad)"
            />

            {/* Rounded White Bot Head */}
            <rect
              x="30"
              y="20"
              width="76"
              height="68"
              rx="32"
              ry="31"
              fill="url(#botShellGrad)"
              stroke="#ffffff"
              strokeWidth="1.2"
            />

            {/* Inner Glossy Dark Visor Screen */}
            <rect
              x="38"
              y="28"
              width="60"
              height="52"
              rx="21"
              ry="20"
              fill="url(#botVisorGrad)"
              stroke="#0f172a"
              strokeWidth="1.5"
            />

            {/* Top Glass Reflection */}
            <path
              d="M44 39 C50 31, 86 31, 92 39 C84 35, 52 35, 44 39 Z"
              fill="url(#botGlassShine)"
            />

            {/* Glowing Digital LED Eyes & Smile (tracks cursor or glances around, beams ^ ^ when happy!) */}
            <g
              filter="url(#botLedGlow)"
              style={{
                transform: `translate(${eyeOffsetX}px, ${eyeOffsetY}px)`,
                transition: cursorLook.active
                  ? 'transform 0.14s ease-out'
                  : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            >
              {isHappy ? (
                <>
                  {/* Happy ^ ^ Squinting Eyes */}
                  <path
                    d="M49 52 Q55.5 43 62 52"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M74 52 Q80.5 43 87 52"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  {/* Big Excited Smile */}
                  <path
                    d="M57 60 Q68 63 79 60 Q75 72 68 72 Q61 72 57 60 Z"
                    fill="url(#botScanlines)"
                  />
                </>
              ) : (
                <>
                  <g className="animate-bot-blink">
                    <rect
                      x="49"
                      y="44"
                      width="13"
                      height="11"
                      rx="3.2"
                      fill="url(#botScanlines)"
                    />
                    <rect
                      x="74"
                      y="44"
                      width="13"
                      height="11"
                      rx="3.2"
                      fill="url(#botScanlines)"
                    />
                  </g>
                  {/* Glowing Digital Smile */}
                  <path
                    d="M60 62 Q68 64 76 62 Q73 69 68 69 Q63 69 60 62 Z"
                    fill="url(#botScanlines)"
                  />
                </>
              )}
            </g>
          </g>
        </svg>
      </span>

      {/* Small Close Badge when chat window is open */}
      {isChatOpen && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1 -right-1 w-5 h-5 rounded-full bg-slate-900 dark:bg-slate-700 text-white border border-white/80 flex items-center justify-center shadow-md"
        >
          <X className="w-3 h-3" />
        </span>
      )}
    </button>
  );
}
