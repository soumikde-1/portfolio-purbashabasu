interface OrnamentProps {
  /** Stroke color palette for dark vs light surfaces */
  tone?: 'gold' | 'editorial';
  className?: string;
}

function getPalette(tone: 'gold' | 'editorial') {
  return {
    strokeA: tone === 'gold' ? '#F4D98A' : '#B8860B',
    strokeB: tone === 'gold' ? '#FDE047' : '#9B1C31',
    accent: tone === 'gold' ? '#7DD3FC' : '#0F6B75',
    dot: tone === 'gold' ? '#FFF3C4' : '#D4A017',
  };
}

/**
 * 1. Padma (Lotus) Toran — symmetrical hanging doorway arch
 * Placed top-center along the upper edge of a card.
 */
export function LotusToranArch({ tone = 'editorial', className = '' }: OrnamentProps) {
  const { strokeA, strokeB, dot } = getPalette(tone);
  return (
    <svg
      viewBox="0 0 280 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Draped top scalloped garland */}
      <path
        d="M8 2 Q52 40 96 14 Q140 52 184 14 Q228 40 272 2"
        stroke={strokeA}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <path
        d="M28 2 Q62 28 96 8 Q140 38 184 8 Q218 28 252 2"
        stroke={strokeB}
        strokeWidth="0.9"
        strokeDasharray="2.5 3.5"
        strokeOpacity="0.55"
      />

      {/* Side hanging lotus buds */}
      {[56, 224].map((x) => (
        <g key={x} transform={`translate(${x} 24)`}>
          <path d="M0 -8 V10" stroke={strokeA} strokeWidth="0.9" strokeOpacity="0.6" />
          <path
            d="M0 10 C-9 18 -7 29 0 36 C7 29 9 18 0 10 Z"
            stroke={strokeA}
            strokeWidth="1.1"
            fill={strokeA}
            fillOpacity="0.1"
          />
          <circle cx="0" cy="40" r="2.2" fill={dot} fillOpacity="0.85" />
        </g>
      ))}

      {/* Central pendant Padma lotus bloom */}
      <g transform="translate(140 32)">
        <path d="M0 -24 V2" stroke={strokeB} strokeWidth="1" strokeOpacity="0.7" />
        {/* Outer petals */}
        {[-54, -27, 0, 27, 54].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path
              d="M0 2 C-10 16 -8 32 0 44 C8 32 10 16 0 2 Z"
              stroke={strokeA}
              strokeWidth="1.15"
              fill={strokeA}
              fillOpacity={deg === 0 ? '0.14' : '0.07'}
            />
          </g>
        ))}
        {/* Inner crimson-gold core petal */}
        <path
          d="M0 8 C-5 16 -4 26 0 33 C4 26 5 16 0 8 Z"
          stroke={strokeB}
          strokeWidth="0.95"
          fill={strokeB}
          fillOpacity="0.12"
        />
        <circle cx="0" cy="6" r="3" fill={dot} fillOpacity="0.9" />
        <circle cx="0" cy="52" r="2.2" fill={strokeB} fillOpacity="0.75" />
      </g>

      {/* Delicate pearl beads along upper sweeps */}
      {[34, 96, 184, 246].map((cx, i) => (
        <circle key={cx} cx={cx} cy={i === 1 || i === 2 ? 18 : 16} r="1.9" fill={dot} fillOpacity="0.8" />
      ))}
    </svg>
  );
}

/**
 * 2. Kolka Side Rosette — semicircular paisley fan anchored at left-center edge.
 */
export function KolkaSideRosette({ tone = 'editorial', className = '' }: OrnamentProps) {
  const { strokeA, strokeB, dot } = getPalette(tone);
  return (
    <svg
      viewBox="0 0 120 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Half-circle outer rings centered at (0, 110) */}
      <path d="M0 12 A98 98 0 0 1 0 208" stroke={strokeA} strokeWidth="1.15" strokeOpacity="0.6" />
      <path
        d="M0 32 A78 78 0 0 1 0 188"
        stroke={strokeB}
        strokeWidth="0.9"
        strokeDasharray="3.5 4"
        strokeOpacity="0.55"
      />
      <path d="M0 78 A32 32 0 0 1 0 142" stroke={strokeA} strokeWidth="1" strokeOpacity="0.65" />

      {/* Five fanning Kolka paisley curls */}
      {[-66, -33, 0, 33, 66].map((deg) => (
        <g key={deg} transform={`translate(0 110) rotate(${deg})`}>
          <path
            d="M34 -3 C52 -16 80 -10 82 4 C83 15 68 15 62 7 C57 0 64 -7 72 -3"
            stroke={strokeA}
            strokeWidth="1.15"
            strokeLinecap="round"
            fill={strokeA}
            fillOpacity="0.08"
          />
          <circle cx="68" cy="3" r="1.9" fill={strokeB} fillOpacity="0.72" />
          <circle cx="94" cy="0" r="2" fill={dot} fillOpacity="0.82" />
        </g>
      ))}
      <circle cx="14" cy="110" r="3" fill={dot} fillOpacity="0.75" />
    </svg>
  );
}

/**
 * 3. Surya Sunburst Mandala — full 360° geometric star wheel for celestial spin.
 */
export function SunburstMandala({ tone = 'gold', className = '' }: OrnamentProps) {
  const { strokeA, strokeB, accent, dot } = getPalette(tone);
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Concentric filigree circles */}
      <circle cx="130" cy="130" r="122" stroke={strokeA} strokeWidth="1" strokeDasharray="5 5" strokeOpacity="0.52" />
      <circle cx="130" cy="130" r="102" stroke={strokeB} strokeWidth="0.9" strokeOpacity="0.45" />
      <circle cx="130" cy="130" r="72" stroke={strokeA} strokeWidth="1.15" strokeOpacity="0.6" />
      <circle cx="130" cy="130" r="44" stroke={accent} strokeWidth="0.9" strokeOpacity="0.55" />

      {/* 16 alternating spear-diamond solar rays */}
      {rays.map((deg, idx) => (
        <g key={deg} transform={`translate(130 130) rotate(${deg})`}>
          <line
            x1="46"
            y1="0"
            x2={idx % 2 === 0 ? '114' : '94'}
            y2="0"
            stroke={idx % 2 === 0 ? strokeA : strokeB}
            strokeWidth={idx % 2 === 0 ? '1.1' : '0.8'}
            strokeOpacity="0.6"
          />
          {idx % 2 === 0 ? (
            <path
              d="M104 0 L114 -5 L124 0 L114 5 Z"
              stroke={strokeA}
              strokeWidth="0.95"
              fill={dot}
              fillOpacity="0.18"
            />
          ) : (
            <circle cx="99" cy="0" r="2.1" fill={dot} fillOpacity="0.75" />
          )}
          <circle cx="72" cy="0" r="1.7" fill={accent} fillOpacity="0.75" />
        </g>
      ))}

      {/* Inner 8-point geometric star */}
      {[0, 45].map((rot) => (
        <rect
          key={rot}
          x="104"
          y="104"
          width="52"
          height="52"
          transform={`rotate(${rot} 130 130)`}
          stroke={strokeA}
          strokeWidth="1"
          fill={strokeA}
          fillOpacity="0.06"
        />
      ))}
      <circle cx="130" cy="130" r="8" stroke={strokeB} strokeWidth="1.2" fill={dot} fillOpacity="0.28" />
      <circle cx="130" cy="130" r="2.6" fill={dot} fillOpacity="0.95" />
    </svg>
  );
}

/**
 * 4. Dhau (River Wave) Border Ribbon — seamless horizontal flowing Alpona band.
 */
export function RiverWaveRibbon({ tone = 'gold', className = '' }: OrnamentProps) {
  const { strokeA, strokeB, accent, dot } = getPalette(tone);
  const arches = Array.from({ length: 12 }, (_, i) => i * 75);
  return (
    <svg
      viewBox="0 0 900 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {arches.map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          {/* Outer river crest wave */}
          <path
            d="M0 32 Q18.75 10 37.5 22 Q56.25 34 75 32"
            stroke={strokeA}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
          {/* Secondary scalloped lace */}
          <path
            d="M0 36 Q37.5 8 75 36"
            stroke={accent}
            strokeWidth="0.9"
            strokeDasharray="3 3.5"
            strokeOpacity="0.52"
          />
          {/* Cresting pearl & tiny diamond */}
          <circle cx="37.5" cy="13" r="2.2" fill={dot} fillOpacity="0.82" />
          <path
            d="M37.5 24 L42 29 L37.5 34 L33 29 Z"
            stroke={strokeB}
            strokeWidth="0.9"
            fill={strokeB}
            fillOpacity="0.16"
          />
        </g>
      ))}
      <line x1="0" y1="39" x2="900" y2="39" stroke={strokeA} strokeWidth="0.8" strokeOpacity="0.4" />
    </svg>
  );
}

/**
 * 5. Shankha Crescent Halo — concentric conch-scallop half-halo on side edge.
 */
export function ShankhaHaloArc({ tone = 'gold', className = '' }: OrnamentProps) {
  const { strokeA, strokeB, accent, dot } = getPalette(tone);
  return (
    <svg
      viewBox="0 0 120 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path d="M0 10 A90 90 0 0 1 0 190" stroke={strokeA} strokeWidth="1.2" strokeOpacity="0.68" />
      <path d="M0 24 A76 76 0 0 1 0 176" stroke={accent} strokeWidth="0.85" strokeOpacity="0.5" />
      {[-60, -30, 0, 30, 60].map((deg) => (
        <g key={deg} transform={`translate(0 100) rotate(${deg})`}>
          <path
            d="M78 -11 A13 13 0 0 1 78 11"
            stroke={strokeB}
            strokeWidth="1.05"
            strokeOpacity="0.68"
          />
          <circle cx="94" cy="0" r="2.2" fill={dot} fillOpacity="0.82" />
          {/* Stylized Shankha conch bud */}
          <path
            d="M38 -6 C50 -9 62 -4 70 0 C62 4 50 9 38 6 C43 2 43 -2 38 -6 Z"
            stroke={strokeA}
            strokeWidth="1"
            fill={strokeA}
            fillOpacity="0.1"
          />
        </g>
      ))}
      <path
        d="M0 74 A26 26 0 0 1 0 126"
        stroke={strokeB}
        strokeWidth="0.95"
        strokeDasharray="2 3"
        strokeOpacity="0.62"
      />
    </svg>
  );
}

/**
 * 6. Beli (Jasmine) Vine Garland — delicate arching floral branch floating freely.
 */
export function JasmineVineGarland({ tone = 'gold', className = '' }: OrnamentProps) {
  const { strokeA, strokeB, accent, dot } = getPalette(tone);
  return (
    <svg
      viewBox="0 0 260 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Flowing main vine stem */}
      <path
        d="M8 62 C64 20 126 76 190 26 C214 8 238 14 252 24"
        stroke={strokeA}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <path
        d="M30 68 C78 36 128 84 182 40"
        stroke={accent}
        strokeWidth="0.85"
        strokeDasharray="2.5 3.5"
        strokeOpacity="0.5"
      />

      {/* Paired curled leaves */}
      {[
        [52, 46, -24],
        [114, 52, 22],
        [168, 42, -32],
      ].map(([x, y, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <path
            d="M0 0 C6 -8 16 -8 22 0 C16 8 6 8 0 0 Z"
            stroke={accent}
            strokeWidth="0.85"
            fill={accent}
            fillOpacity="0.12"
          />
        </g>
      ))}

      {/* Four delicate 5-petal Beli jasmine blossoms */}
      {[
        [36, 48, 8.5],
        [98, 46, 11],
        [152, 54, 9.5],
        [214, 22, 12],
      ].map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy={-r * 0.72}
              rx={r * 0.42}
              ry={r * 0.64}
              transform={`rotate(${a})`}
              stroke={strokeA}
              strokeWidth="0.95"
              fill={strokeA}
              fillOpacity="0.14"
            />
          ))}
          <circle cx="0" cy="0" r={r * 0.28} fill={dot} fillOpacity="0.92" />
        </g>
      ))}

      {/* Floating crimson-gold blossom buds */}
      {[
        [16, 56],
        [72, 34],
        [128, 60],
        [188, 22],
        [246, 20],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2" fill={strokeB} fillOpacity="0.78" />
      ))}
    </svg>
  );
}
