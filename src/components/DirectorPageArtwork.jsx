import React from 'react';

/**
 * Editorial hero artwork for Talentic 360.AI's Director / Leadership page:
 * - Rich, full-height left-side botanical & mandala corner filigree rising from bottom-left
 * - Seamless full-bleed organic contour waves & sweeping right-side architectural ribbons
 * - Balanced atmospheric lighting and text-readability scrim
 */
export function DirectorHeroArtwork() {
  const rosettePetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerScallops = Array.from({ length: 16 }, (_, i) => i * 22.5);

  const leftMotes = [
    [68, 92, 2.0, true],
    [134, 68, 1.5, false],
    [192, 118, 2.2, true],
    [114, 188, 1.7, false],
    [238, 224, 1.9, true],
    [156, 294, 1.6, false],
    [276, 358, 2.1, true],
    [198, 442, 1.5, false],
    [324, 512, 2.2, true],
    [256, 588, 1.7, false],
    [372, 654, 2.0, true],
    [294, 704, 1.6, false],
  ];

  const sparkles = [
    [142, 146, 8],
    [224, 298, 9],
    [296, 468, 10],
    [348, 616, 8],
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Natural Atmospheric Lighting */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 56% 72% at 88% 24%, rgba(120, 60, 236, 0.28) 0%, rgba(56, 189, 248, 0.08) 48%, transparent 76%)',
            'radial-gradient(circle at 8% 88%, rgba(232, 205, 130, 0.14) 0%, rgba(44, 96, 234, 0.26) 36%, transparent 64%)',
            'radial-gradient(circle at 22% 16%, rgba(34, 211, 238, 0.15) 0%, transparent 48%)',
          ].join(', '),
        }}
      />

      {/* 2. Full-Bleed Organic Flowing Contour Waves & Right-Side Sweeping Ribbons */}
      <svg
        viewBox="0 0 1600 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.22]"
        fill="none"
      >
        <defs>
          <linearGradient id="dir-wave-main" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="46%" stopColor="#818cf8" stopOpacity="0.55" />
            <stop offset="78%" stopColor="#c084fc" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#e8cd82" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="dir-wave-accent" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#e8cd82" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.25" />
          </linearGradient>
          <radialGradient id="dir-wave-vignette" cx="72%" cy="46%" r="68%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.98" />
            <stop offset="65%" stopColor="#fff" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.18" />
          </radialGradient>
          <mask id="dir-wave-mask">
            <rect width="1600" height="800" fill="url(#dir-wave-vignette)" />
          </mask>
        </defs>

        <g mask="url(#dir-wave-mask)">
          {/* Primary silky harmonic waves sweeping toward upper-right */}
          {Array.from({ length: 26 }).map((_, i) => {
            const dy = i * 20;
            const bend = i * 11;
            return (
              <path
                key={`dw1-${i}`}
                d={`M -120 ${740 - dy * 0.52} C ${260 + bend} ${480 - dy * 0.72}, ${640 - bend * 0.45} ${760 - dy * 0.36}, 1030 ${455 - dy * 0.44} C ${1290 + bend * 0.25} ${260 - dy * 0.28}, 1490 ${385 - dy * 0.32}, 1740 ${145 - dy * 0.22}`}
                stroke="url(#dir-wave-main)"
                strokeWidth={i % 5 === 0 ? '1.4' : i % 2 === 0 ? '0.9' : '0.6'}
              />
            );
          })}

          {/* Secondary cross-contour ribbons anchoring the right edge naturally */}
          {Array.from({ length: 18 }).map((_, i) => {
            const dy = i * 24;
            return (
              <path
                key={`dw2-${i}`}
                d={`M 420 ${840 - dy * 0.3} C 780 ${640 - dy * 0.45}, 1120 ${540 - dy * 0.4}, 1700 ${260 - dy * 0.45}`}
                stroke="url(#dir-wave-accent)"
                strokeWidth={i % 4 === 0 ? '1.15' : '0.7'}
              />
            );
          })}
        </g>
      </svg>

      {/* 3. Rich, Full-Height Left-Side Botanical Mandala & Calligraphic Flourish */}
      <svg
        viewBox="0 0 640 760"
        preserveAspectRatio="xMinYMid slice"
        className="absolute left-0 top-0 h-full w-[420px] sm:w-[540px] lg:w-[640px] opacity-85 sm:opacity-95"
        fill="none"
      >
        <defs>
          <linearGradient id="dir-gold-silk" x1="0" y1="760" x2="380" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#f5e6b3" stopOpacity="0.85" />
            <stop offset="82%" stopColor="#7dd3fc" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="dir-cyan-ribbon" x1="60" y1="760" x2="240" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f5e6b3" stopOpacity="0.88" />
            <stop offset="42%" stopColor="#60a5fa" stopOpacity="0.76" />
            <stop offset="82%" stopColor="#c084fc" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="dir-petal-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8ecc2" stopOpacity="0.82" />
            <stop offset="58%" stopColor="#93c5fd" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id="dir-left-mask-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.98" />
            <stop offset="42%" stopColor="#fff" stopOpacity="0.62" />
            <stop offset="76%" stopColor="#fff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="dir-left-mask">
            <rect width="640" height="760" fill="url(#dir-left-mask-grad)" />
          </mask>
        </defs>

        <g mask="url(#dir-left-mask)">
          {/* Primary sweeping S-ribbons rising full height along left edge */}
          <path
            d="M 104 785 C 176 618, 48 468, 28 298 C 10 148, 76 54, 134 -25"
            stroke="url(#dir-cyan-ribbon)"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.28"
          />
          <path
            d="M 104 785 C 176 618, 48 468, 28 298 C 10 148, 76 54, 134 -25"
            stroke="url(#dir-gold-silk)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 124 785 C 196 612, 70 462, 48 294 C 28 144, 96 50, 154 -25"
            stroke="#e0f2fe"
            strokeWidth="1.15"
            strokeOpacity="0.52"
          />

          {/* Secondary intertwined calligraphic tendrils & corner sweeps */}
          <path
            d="M 68 785 C 228 592, 286 414, 166 228 C 110 144, 154 58, 224 12"
            stroke="url(#dir-gold-silk)"
            strokeWidth="1.7"
            strokeOpacity="0.78"
          />
          <path
            d="M 158 785 C 254 648, 354 508, 288 352 C 236 232, 108 214, 68 138"
            stroke="url(#dir-cyan-ribbon)"
            strokeWidth="1.35"
            strokeOpacity="0.68"
          />
          <path
            d="M 28 740 C 165 708, 248 638, 348 666 C 412 684, 456 632, 434 590 C 416 558, 376 568, 378 598"
            stroke="url(#dir-gold-silk)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.72"
          />

          {/* Bottom-Left Intricate Botanical Mandala Rosette */}
          <g transform="translate(108, 652)">
            <circle r="136" stroke="url(#dir-gold-silk)" strokeWidth="1.15" strokeOpacity="0.46" />
            <circle r="116" stroke="#7dd3fc" strokeWidth="0.9" strokeOpacity="0.36" strokeDasharray="3 5" />
            <circle r="74" stroke="#f5e6b3" strokeWidth="1.1" strokeOpacity="0.52" />
            <circle r="36" stroke="#93c5fd" strokeWidth="1" strokeOpacity="0.55" />

            {rosettePetals.map((deg) => (
              <g key={`drp-${deg}`} transform={`rotate(${deg})`}>
                <path
                  d="M 0 -40 C 18 -62, 22 -94, 0 -120 C -22 -94, -18 -62, 0 -40 Z"
                  fill="url(#dir-petal-sheen)"
                  fillOpacity="0.28"
                  stroke="#f5e6b3"
                  strokeWidth="1.05"
                  strokeOpacity="0.56"
                />
                <path d="M 0 -46 L 0 -112" stroke="#e0f2fe" strokeWidth="0.7" strokeOpacity="0.42" />
                <circle cx="0" cy="-127" r="2" fill="#f5e6b3" fillOpacity="0.74" />
              </g>
            ))}

            {innerScallops.map((deg) => (
              <g key={`dis-${deg}`} transform={`rotate(${deg})`}>
                <path
                  d="M 0 -15 C 8 -25, 9 -37, 0 -45 C -9 -37, -8 -25, 0 -15 Z"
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

          {/* Upper-Left Ornamental Spiral & 8-Petal Veined Blossom */}
          <circle cx="196" cy="176" r="102" stroke="#e8cd82" strokeWidth="1.15" strokeOpacity="0.45" />
          <circle
            cx="190"
            cy="180"
            r="68"
            stroke="#7dd3fc"
            strokeWidth="0.95"
            strokeOpacity="0.4"
            strokeDasharray="4 6"
          />
          <path
            d="M 196 74 C 254 74, 298 118, 298 176 C 298 234, 254 278, 196 278 C 148 278, 112 240, 112 194 C 112 156, 142 126, 180 126"
            stroke="#f5e6b3"
            strokeWidth="1.45"
            strokeOpacity="0.62"
          />

          <g transform="translate(188, 162) rotate(-14)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={`dub-${deg}`} transform={`rotate(${deg})`}>
                <path
                  d="M 0 0 C -11 -24, -5 -48, 0 -60 C 5 -48, 11 -24, 0 0 Z"
                  fill="url(#dir-petal-sheen)"
                  fillOpacity="0.62"
                  stroke="#f5e6b3"
                  strokeWidth="0.85"
                  strokeOpacity="0.55"
                />
                <path d="M 0 -8 L 0 -50" stroke="#fff" strokeWidth="0.6" strokeOpacity="0.4" />
              </g>
            ))}
            <circle cx="0" cy="0" r="5.5" fill="#f5e6b3" fillOpacity="0.92" />
          </g>

          {/* Mid-height sweeping scroll & veined leaves */}
          <path
            d="M 122 486 C 224 452, 326 482, 352 556 C 374 620, 326 686, 262 680 C 216 676, 190 634, 200 594 C 208 564, 242 548, 270 560"
            stroke="url(#dir-gold-silk)"
            strokeWidth="1.55"
            strokeOpacity="0.68"
          />
          {[
            'M 206 412 C 252 384, 308 390, 334 424 C 296 434, 250 430, 206 412 Z',
            'M 164 520 C 204 498, 252 508, 274 538 C 238 544, 200 538, 164 520 Z',
            'M 244 642 C 280 618, 324 622, 344 650 C 310 660, 274 658, 244 642 Z',
            'M 92 316 C 132 290, 182 296, 204 324 C 168 334, 128 332, 92 316 Z',
          ].map((d, idx) => (
            <path
              key={`dlf-${idx}`}
              d={d}
              fill="url(#dir-petal-sheen)"
              fillOpacity={0.46 - idx * 0.04}
              stroke="#f5e6b3"
              strokeWidth="0.8"
              strokeOpacity="0.48"
            />
          ))}

          {/* 4-point starlight sparkles */}
          {sparkles.map(([sx, sy, size], idx) => (
            <path
              key={`dsp-${idx}`}
              d={`M ${sx} ${sy - size} Q ${sx} ${sy} ${sx + size} ${sy} Q ${sx} ${sy} ${sx} ${sy + size} Q ${sx} ${sy} ${sx - size} ${sy} Q ${sx} ${sy} ${sx} ${sy - size} Z`}
              fill={idx % 2 === 0 ? '#f5e6b3' : '#7dd3fc'}
              fillOpacity="0.84"
            />
          ))}

          {/* Stardust & bokeh motes */}
          {leftMotes.map(([cx, cy, r, gold], idx) => (
            <circle
              key={`dm-${idx}`}
              cx={cx}
              cy={cy}
              r={r}
              fill={gold ? '#f5e6b3' : '#7dd3fc'}
              fillOpacity={0.68}
            />
          ))}
        </g>
      </svg>

      {/* 4. Right-Side Top-Right Cascading Filigree & Connected Constellation */}
      <svg
        viewBox="0 0 520 520"
        className="hidden md:block absolute right-0 top-0 w-[340px] lg:w-[440px] xl:w-[500px] h-auto opacity-85 lg:opacity-95"
        fill="none"
      >
        <defs>
          <linearGradient id="dir-tr-gold" x1="520" y1="0" x2="180" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f5e6b3" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#7dd3fc" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="dir-tr-cyan" x1="520" y1="40" x2="220" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.78" />
            <stop offset="55%" stopColor="#818cf8" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#e8cd82" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="dir-tr-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8ecc2" stopOpacity="0.78" />
            <stop offset="65%" stopColor="#7dd3fc" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.18" />
          </linearGradient>
          <radialGradient id="dir-tr-fade" cx="85%" cy="18%" r="78%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.98" />
            <stop offset="62%" stopColor="#fff" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="dir-tr-mask">
            <rect width="520" height="520" fill="url(#dir-tr-fade)" />
          </mask>
        </defs>

        <g mask="url(#dir-tr-mask)">
          {/* Delicate sweeping corner arcs */}
          <circle cx="470" cy="50" r="248" stroke="#818cf8" strokeWidth="0.9" strokeOpacity="0.34" />
          <circle cx="470" cy="50" r="196" stroke="#38bdf8" strokeWidth="0.85" strokeOpacity="0.3" strokeDasharray="4 7" />
          <circle cx="470" cy="50" r="142" stroke="#e8cd82" strokeWidth="1" strokeOpacity="0.42" />

          {/* Sweeping calligraphic vines cascading from top-right corner */}
          <path
            d="M 520 -10 C 430 68, 456 178, 358 242 C 284 290, 224 268, 198 308"
            stroke="url(#dir-tr-gold)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 488 -10 C 406 86, 482 212, 428 326 C 392 400, 326 426, 294 468"
            stroke="url(#dir-tr-cyan)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 520 74 C 454 114, 378 92, 314 136 C 266 170, 266 226, 224 248"
            stroke="url(#dir-tr-gold)"
            strokeWidth="1.25"
            strokeDasharray="3 5"
          />

          {/* Veined botanical leaves & filigree curls along the cascading vines */}
          {[
            { x: 432, y: 78, r: -130, s: 0.95 },
            { x: 392, y: 124, r: -95, s: 0.85 },
            { x: 454, y: 192, r: 162, s: 1.0 },
            { x: 416, y: 274, r: 144, s: 0.88 },
            { x: 312, y: 256, r: -72, s: 0.82 },
            { x: 368, y: 344, r: 132, s: 0.78 },
          ].map((lf, idx) => (
            <g key={`trl-${idx}`} transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.r}) scale(${lf.s})`}>
              <path
                d="M 0 0 C -13 -12, -14 -34, 0 -48 C 14 -34, 13 -12, 0 0 Z"
                fill="url(#dir-tr-leaf)"
                stroke="#f5e6b3"
                strokeWidth="0.8"
                strokeOpacity="0.52"
              />
              <path d="M 0 -4 L 0 -40" stroke="#e0f2fe" strokeWidth="0.55" strokeOpacity="0.45" />
            </g>
          ))}

          {/* Fine 4-point starlight sparkles & stardust motes */}
          {[
            [274, 86, 7],
            [452, 136, 9],
            [248, 214, 7],
            [438, 304, 8],
          ].map(([sx, sy, size], idx) => (
            <path
              key={`trsp-${idx}`}
              d={`M ${sx} ${sy - size} Q ${sx} ${sy} ${sx + size} ${sy} Q ${sx} ${sy} ${sx} ${sy + size} Q ${sx} ${sy} ${sx - size} ${sy} Q ${sx} ${sy} ${sx} ${sy - size} Z`}
              fill={idx % 2 === 0 ? '#f5e6b3' : '#7dd3fc'}
              fillOpacity="0.82"
            />
          ))}
          {[
            [298, 54, 1.8, true],
            [368, 72, 1.5, false],
            [486, 118, 2.1, true],
            [284, 174, 1.6, false],
            [474, 224, 1.9, true],
            [334, 312, 1.7, false],
            [408, 376, 2.0, true],
          ].map(([cx, cy, r, gold], idx) => (
            <circle
              key={`trm-${idx}`}
              cx={cx}
              cy={cy}
              r={r}
              fill={gold ? '#f5e6b3' : '#7dd3fc'}
              fillOpacity={0.7}
            />
          ))}
        </g>
      </svg>

      {/* 5. Soft Scrim Behind Title & Intro Text for Crisp Readability */}
      <div
        className="hidden lg:block absolute inset-y-0 left-0 w-[64%]"
        style={{
          background:
            'radial-gradient(ellipse 84% 76% at 32% 48%, rgba(10, 19, 44, 0.72) 0%, rgba(10, 19, 44, 0.34) 56%, transparent 100%)',
        }}
      />
    </div>
  );
}

/**
 * Subtle corner botanical filigree & mandala watermark for individual leadership sections.
 */
export function LeaderSectionOrnament({ flip = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 360 360"
        className={`absolute ${
          flip ? 'left-0 bottom-0 -scale-x-100' : 'right-0 bottom-0'
        } w-[240px] sm:w-[320px] h-auto opacity-[0.11] dark:opacity-[0.18]`}
        fill="none"
      >
        <defs>
          <linearGradient id="sec-orn-g" x1="0" y1="360" x2="360" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2c60ea" />
            <stop offset="55%" stopColor="#783cec" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <g stroke="url(#sec-orn-g)">
          <circle cx="290" cy="290" r="140" strokeWidth="1.1" />
          <circle cx="290" cy="290" r="106" strokeWidth="0.9" strokeDasharray="4 6" />
          <circle cx="290" cy="290" r="68" strokeWidth="1.1" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={`so-${deg}`} transform={`translate(290, 290) rotate(${deg})`}>
              <path
                d="M 0 -22 C 14 -44, 16 -74, 0 -98 C -16 -74, -14 -44, 0 -22 Z"
                strokeWidth="1"
              />
              <path d="M 0 -28 L 0 -90" strokeWidth="0.65" />
            </g>
          ))}
          <path
            d="M 290 150 C 220 142, 160 182, 118 242 C 94 276, 60 288, 20 278"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 150 290 C 142 220, 182 160, 242 118"
            strokeWidth="1.1"
            strokeDasharray="3 5"
          />
        </g>
      </svg>
    </div>
  );
}
