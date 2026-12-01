import React from 'react';

/**
 * Rich, layered editorial artwork for the About Talentic 360.AI hero:
 * - Full-bleed organic flowing contour waves
 * - Intricate left-side botanical mandala rosette, sweeping filigree ribbons & veined leaves
 * - Subtle right-side asymmetrical contour & starlight counterweight
 */
export default function AboutHeroArtwork() {
  const rosettePetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerScallops = Array.from({ length: 16 }, (_, i) => i * 22.5);

  const motes = [
    [76, 98, 2.2, true],
    [138, 72, 1.4, false],
    [224, 108, 1.9, true],
    [296, 152, 2.3, false],
    [348, 214, 1.5, true],
    [176, 268, 1.8, false],
    [258, 318, 2.4, true],
    [122, 378, 1.6, false],
    [314, 412, 2.1, true],
    [392, 476, 1.7, false],
    [232, 542, 2.2, true],
    [364, 594, 1.6, false],
    [288, 678, 2.0, true],
    [432, 654, 1.5, false],
  ];

  const sparkles = [
    [186, 134, 8],
    [312, 274, 10],
    [264, 474, 9],
    [398, 568, 7],
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Multi-layered Atmospheric Depth */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 52% 66% at 88% 22%, rgba(120, 60, 236, 0.28) 0%, rgba(56, 189, 248, 0.08) 46%, transparent 74%)',
            'radial-gradient(circle at 8% 88%, rgba(232, 205, 130, 0.14) 0%, rgba(44, 96, 234, 0.26) 36%, transparent 64%)',
            'radial-gradient(circle at 22% 16%, rgba(34, 211, 238, 0.16) 0%, transparent 48%)',
          ].join(', '),
        }}
      />

      {/* 2. High-Density Organic Flowing Contour Wave Field (Full-Bleed Background) */}
      <svg
        viewBox="0 0 1600 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.22]"
        fill="none"
      >
        <defs>
          <linearGradient id="t360-wave-primary" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.75" />
            <stop offset="45%" stopColor="#818cf8" stopOpacity="0.52" />
            <stop offset="78%" stopColor="#c084fc" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#e8cd82" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="t360-wave-secondary" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#e8cd82" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.28" />
          </linearGradient>
          <radialGradient id="t360-wave-vignette" cx="66%" cy="48%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="62%" stopColor="#ffffff" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
          </radialGradient>
          <mask id="t360-wave-mask">
            <rect width="1600" height="800" fill="url(#t360-wave-vignette)" />
          </mask>
        </defs>

        <g mask="url(#t360-wave-mask)">
          {Array.from({ length: 28 }).map((_, i) => {
            const dy = i * 19;
            const bend = i * 10.5;
            return (
              <path
                key={`wp-${i}`}
                d={`M -140 ${740 - dy * 0.52} C ${240 + bend} ${470 - dy * 0.72}, ${620 - bend * 0.45} ${760 - dy * 0.36}, 1010 ${455 - dy * 0.44} C ${1275 + bend * 0.25} ${260 - dy * 0.28}, 1480 ${385 - dy * 0.32}, 1740 ${160 - dy * 0.22}`}
                stroke="url(#t360-wave-primary)"
                strokeWidth={i % 5 === 0 ? '1.35' : i % 2 === 0 ? '0.9' : '0.6'}
              />
            );
          })}
          {Array.from({ length: 18 }).map((_, i) => {
            const dy = i * 24;
            return (
              <path
                key={`ws-${i}`}
                d={`M -90 ${190 + dy * 0.62} C 310 ${65 + dy * 0.48}, 590 ${455 + dy * 0.32}, 980 ${275 + dy * 0.28} C 1250 ${160 + dy * 0.24}, 1460 ${345 + dy * 0.18}, 1740 ${110 + dy * 0.26}`}
                stroke="url(#t360-wave-secondary)"
                strokeWidth={i % 4 === 0 ? '1.05' : '0.65'}
              />
            );
          })}
        </g>
      </svg>

      {/* 3. Intricate Left-Side Botanical Mandala, Sweeping Filigree & Leaves */}
      <svg
        viewBox="0 0 720 760"
        preserveAspectRatio="xMinYMid slice"
        className="absolute left-0 top-0 h-full w-[460px] sm:w-[600px] lg:w-[720px] opacity-90 sm:opacity-95"
        fill="none"
      >
        <defs>
          <linearGradient id="t360-gold-silk" x1="0" y1="760" x2="420" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f5e6b3" stopOpacity="0.85" />
            <stop offset="82%" stopColor="#7dd3fc" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.32" />
          </linearGradient>

          <linearGradient id="t360-cyan-ribbon" x1="80" y1="760" x2="260" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f5e6b3" stopOpacity="0.9" />
            <stop offset="42%" stopColor="#60a5fa" stopOpacity="0.78" />
            <stop offset="80%" stopColor="#c084fc" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="t360-petal-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8ecc2" stopOpacity="0.82" />
            <stop offset="60%" stopColor="#93c5fd" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.22" />
          </linearGradient>

          <linearGradient id="t360-left-mask-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.62" />
            <stop offset="72%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <mask id="t360-left-mask">
            <rect width="720" height="760" fill="url(#t360-left-mask-grad)" />
          </mask>
        </defs>

        <g mask="url(#t360-left-mask)">
          {/* Main sweeping luminous S-ribbon */}
          <path
            d="M 126 785 C 198 618, 56 468, 34 298 C 12 148, 88 54, 146 -25"
            stroke="url(#t360-cyan-ribbon)"
            strokeWidth="15"
            strokeLinecap="round"
            opacity="0.28"
          />
          <path
            d="M 126 785 C 198 618, 56 468, 34 298 C 12 148, 88 54, 146 -25"
            stroke="url(#t360-gold-silk)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M 146 785 C 218 612, 78 462, 54 294 C 32 144, 108 50, 166 -25"
            stroke="#e0f2fe"
            strokeWidth="1.2"
            strokeOpacity="0.52"
          />

          {/* Secondary intertwined calligraphic tendrils */}
          <path
            d="M 88 785 C 248 592, 302 414, 178 228 C 122 144, 168 58, 242 12"
            stroke="url(#t360-gold-silk)"
            strokeWidth="1.7"
            strokeOpacity="0.78"
          />
          <path
            d="M 176 785 C 272 648, 372 508, 304 352 C 252 232, 118 214, 78 138"
            stroke="url(#t360-cyan-ribbon)"
            strokeWidth="1.4"
            strokeOpacity="0.68"
          />
          <path
            d="M 224 785 C 318 682, 412 562, 382 438 C 356 334, 266 292, 224 238"
            stroke="#93c5fd"
            strokeWidth="1"
            strokeOpacity="0.42"
            strokeDasharray="3 5"
          />

          {/* Intricate Botanical Mandala Rosette (Bottom-Left Anchor) */}
          <g transform="translate(116, 654)">
            <circle r="138" stroke="url(#t360-gold-silk)" strokeWidth="1.15" strokeOpacity="0.45" />
            <circle r="118" stroke="#7dd3fc" strokeWidth="0.9" strokeOpacity="0.35" strokeDasharray="3 5" />
            <circle r="76" stroke="#f5e6b3" strokeWidth="1.1" strokeOpacity="0.5" />
            <circle r="38" stroke="#93c5fd" strokeWidth="1" strokeOpacity="0.55" />

            {/* 12 outer veined mandala petals */}
            {rosettePetals.map((deg) => (
              <g key={`rp-${deg}`} transform={`rotate(${deg})`}>
                <path
                  d="M 0 -42 C 18 -64, 22 -96, 0 -122 C -22 -96, -18 -64, 0 -42 Z"
                  fill="url(#t360-petal-sheen)"
                  fillOpacity="0.28"
                  stroke="#f5e6b3"
                  strokeWidth="1.05"
                  strokeOpacity="0.55"
                />
                <path
                  d="M 0 -48 L 0 -114"
                  stroke="#e0f2fe"
                  strokeWidth="0.7"
                  strokeOpacity="0.42"
                />
                <circle cx="0" cy="-129" r="2" fill="#f5e6b3" fillOpacity="0.72" />
              </g>
            ))}

            {/* 16 inner scalloped petals */}
            {innerScallops.map((deg) => (
              <g key={`is-${deg}`} transform={`rotate(${deg})`}>
                <path
                  d="M 0 -16 C 8 -26, 9 -38, 0 -46 C -9 -38, -8 -26, 0 -16 Z"
                  fill="#f5e6b3"
                  fillOpacity="0.22"
                  stroke="#7dd3fc"
                  strokeWidth="0.8"
                  strokeOpacity="0.55"
                />
              </g>
            ))}

            <circle r="11" fill="#f5e6b3" fillOpacity="0.28" stroke="#f5e6b3" strokeWidth="1.2" />
            <circle r="4" fill="#f5e6b3" fillOpacity="0.9" />
          </g>

          {/* Upper Ornamental Spiral & Layered Blossom */}
          <circle cx="216" cy="182" r="108" stroke="#e8cd82" strokeWidth="1.15" strokeOpacity="0.45" />
          <circle
            cx="208"
            cy="186"
            r="74"
            stroke="#7dd3fc"
            strokeWidth="0.95"
            strokeOpacity="0.4"
            strokeDasharray="4 6"
          />
          <path
            d="M 216 74 C 276 74, 324 122, 324 182 C 324 242, 276 290, 216 290 C 166 290, 128 250, 128 202 C 128 164, 160 132, 198 132"
            stroke="#f5e6b3"
            strokeWidth="1.45"
            strokeOpacity="0.62"
          />

          {/* Detailed 8-petal upper blossom with veins */}
          <g transform="translate(208, 166) rotate(-14)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={`ub-${deg}`} transform={`rotate(${deg})`}>
                <path
                  d="M 0 0 C -11 -26, -5 -52, 0 -64 C 5 -52, 11 -26, 0 0 Z"
                  fill="url(#t360-petal-sheen)"
                  fillOpacity="0.65"
                  stroke="#f5e6b3"
                  strokeWidth="0.85"
                  strokeOpacity="0.55"
                />
                <path d="M 0 -8 L 0 -54" stroke="#ffffff" strokeWidth="0.6" strokeOpacity="0.4" />
              </g>
            ))}
            <circle cx="0" cy="0" r="6" fill="#f5e6b3" fillOpacity="0.92" />
          </g>

          {/* Mid-height sweeping scroll & veined leaves */}
          <path
            d="M 134 492 C 238 456, 342 486, 370 562 C 394 628, 344 696, 278 690 C 230 686, 202 644, 214 602 C 222 570, 256 554, 286 566"
            stroke="url(#t360-gold-silk)"
            strokeWidth="1.55"
            strokeOpacity="0.68"
          />
          {[
            'M 218 416 C 264 388, 320 394, 348 428 C 308 438, 262 434, 218 416 Z',
            'M 176 524 C 216 502, 264 512, 286 542 C 250 548, 212 542, 176 524 Z',
            'M 256 646 C 292 622, 336 626, 356 654 C 322 664, 286 662, 256 646 Z',
            'M 102 318 C 142 292, 192 298, 216 326 C 180 336, 138 334, 102 318 Z',
          ].map((d, idx) => (
            <path
              key={`leaf-${idx}`}
              d={d}
              fill="url(#t360-petal-sheen)"
              fillOpacity={0.46 - idx * 0.04}
              stroke="#f5e6b3"
              strokeWidth="0.8"
              strokeOpacity="0.45"
            />
          ))}

          {/* 4-point starlight sparkles */}
          {sparkles.map(([sx, sy, size], idx) => (
            <path
              key={`sp-${idx}`}
              d={`M ${sx} ${sy - size} Q ${sx} ${sy} ${sx + size} ${sy} Q ${sx} ${sy} ${sx} ${sy + size} Q ${sx} ${sy} ${sx - size} ${sy} Q ${sx} ${sy} ${sx} ${sy - size} Z`}
              fill={idx % 2 === 0 ? '#f5e6b3' : '#7dd3fc'}
              fillOpacity="0.82"
            />
          ))}

          {/* Stardust & bokeh motes */}
          {motes.map(([cx, cy, r, gold], idx) => (
            <circle
              key={`dot-${idx}`}
              cx={cx}
              cy={cy}
              r={r}
              fill={gold ? '#f5e6b3' : '#7dd3fc'}
              fillOpacity={0.68}
            />
          ))}
        </g>
      </svg>

      {/* 4. Subtle Right-Side Asymmetrical Constellation & Orbital Arcs (Desktop Balance) */}
      <svg
        viewBox="0 0 460 520"
        className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[380px] xl:w-[440px] h-auto opacity-55"
        fill="none"
      >
        <defs>
          <radialGradient id="t360-right-fade" cx="72%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#ffffff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <mask id="t360-right-mask">
            <rect width="460" height="520" fill="url(#t360-right-fade)" />
          </mask>
        </defs>
        <g mask="url(#t360-right-mask)">
          <circle cx="340" cy="260" r="190" stroke="#818cf8" strokeWidth="1" strokeOpacity="0.4" />
          <circle cx="340" cy="260" r="142" stroke="#38bdf8" strokeWidth="0.9" strokeOpacity="0.35" strokeDasharray="4 7" />
          <circle cx="340" cy="260" r="92" stroke="#e8cd82" strokeWidth="1" strokeOpacity="0.38" />
          <path
            d="M 180 410 C 240 310, 310 210, 440 120"
            stroke="#e8cd82"
            strokeWidth="1.2"
            strokeOpacity="0.45"
          />
          <circle cx="248" cy="148" r="2.2" fill="#7dd3fc" fillOpacity="0.75" />
          <circle cx="312" cy="172" r="1.8" fill="#f5e6b3" fillOpacity="0.8" />
          <circle cx="290" cy="348" r="2.2" fill="#f5e6b3" fillOpacity="0.75" />
          <circle cx="204" cy="284" r="1.6" fill="#7dd3fc" fillOpacity="0.7" />
        </g>
      </svg>

      {/* 5. Soft Radial Scrim Behind Text Column for Crisp Legibility */}
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-[64%]"
        style={{
          background:
            'radial-gradient(ellipse 84% 76% at 32% 52%, rgba(10, 19, 44, 0.72) 0%, rgba(10, 19, 44, 0.32) 56%, transparent 100%)',
        }}
      />
    </div>
  );
}
