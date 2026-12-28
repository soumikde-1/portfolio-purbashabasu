import { useEffect, useMemo, useState } from 'react';

interface MorphingBrandProps {
  text: string;
}

type DecorVariant =
  | 'underline-draw'
  | 'double-rule'
  | 'marker-wash'
  | 'wave-trail'
  | 'scallop-arc'
  | 'dashed-quill'
  | 'spark-star'
  | 'diamond-center'
  | 'top-crown-line'
  | 'split-bar'
  | 'bracket-frame'
  | 'pearl-line'
  | 'side-ticks'
  | 'dot-trio'
  | 'gradient-ribbon'
  | 'skew-slash'
  | 'glow-bar'
  | 'dual-dot-ends'
  | 'chevron-tail'
  | 'minimal-nib';

interface FontPreset {
  name: string;
  family: string;
  sizeClass: string;
  weight: number;
  style?: 'normal' | 'italic';
  tracking?: string;
  /** High-contrast editorial gradient for text fill on two-tone Header */
  gradient: string;
  /** Primary & secondary colors for bespoke micro-design */
  accentA: string;
  accentB: string;
  /** Soft ambient glow tint */
  glowColor: string;
  /** Unique micro-design treatment (1 per font, 20 total) */
  decor: DecorVariant;
  /** Smooth wordmark ambient animation class */
  animClass: string;
}

/**
 * 20 distinct Google Fonts paired 1-to-1 with 20 bespoke gradient colors,
 * 20 unique decorative designs, and varied smooth CSS animations.
 * Transitions via direct soft cross-fade (no typewriter effect).
 */
const BRAND_FONTS: FontPreset[] = [
  // Handwritten / Script / Calligraphic (7)
  {
    name: 'Alex Brush',
    family: '"Alex Brush", cursive',
    sizeClass: 'text-[30px] sm:text-[34px]',
    weight: 400,
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #0B1E3D 0%, #9B6B08 58%, #C8961E 100%)',
    accentA: '#C8961E',
    accentB: '#0B1E3D',
    glowColor: 'rgba(200, 150, 30, 0.28)',
    decor: 'underline-draw',
    animClass: 'brand-anim-shimmer',
  },
  {
    name: 'Great Vibes',
    family: '"Great Vibes", cursive',
    sizeClass: 'text-[30px] sm:text-[34px]',
    weight: 400,
    tracking: '0.015em',
    gradient: 'linear-gradient(120deg, #7F1D1D 0%, #9B1C31 55%, #B8860B 100%)',
    accentA: '#9B1C31',
    accentB: '#B8860B',
    glowColor: 'rgba(155, 28, 49, 0.26)',
    decor: 'double-rule',
    animClass: 'brand-anim-glow',
  },
  {
    name: 'Caveat',
    family: '"Caveat", cursive',
    sizeClass: 'text-[29px] sm:text-[33px]',
    weight: 700,
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #064E3B 0%, #0F6B75 58%, #0284C7 100%)',
    accentA: '#0F6B75',
    accentB: '#10B981',
    glowColor: 'rgba(15, 107, 117, 0.24)',
    decor: 'marker-wash',
    animClass: 'brand-anim-tilt',
  },
  {
    name: 'Dancing Script',
    family: '"Dancing Script", cursive',
    sizeClass: 'text-[27px] sm:text-[30px]',
    weight: 700,
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #4C1D95 0%, #86198F 58%, #BE185D 100%)',
    accentA: '#86198F',
    accentB: '#BE185D',
    glowColor: 'rgba(134, 25, 143, 0.24)',
    decor: 'wave-trail',
    animClass: 'brand-anim-float',
  },
  {
    name: 'Pacifico',
    family: '"Pacifico", cursive',
    sizeClass: 'text-[22px] sm:text-[25px]',
    weight: 400,
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #0C4A6E 0%, #0284C7 60%, #0D9488 100%)',
    accentA: '#0284C7',
    accentB: '#0D9488',
    glowColor: 'rgba(2, 132, 199, 0.24)',
    decor: 'scallop-arc',
    animClass: 'brand-anim-ripple',
  },
  {
    name: 'Sacramento',
    family: '"Sacramento", cursive',
    sizeClass: 'text-[32px] sm:text-[36px]',
    weight: 400,
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #78350F 0%, #B45309 55%, #C87906 100%)',
    accentA: '#B45309',
    accentB: '#D4A017',
    glowColor: 'rgba(180, 83, 9, 0.24)',
    decor: 'dashed-quill',
    animClass: 'brand-anim-breathe',
  },
  {
    name: 'Satisfy',
    family: '"Satisfy", cursive',
    sizeClass: 'text-[25px] sm:text-[28px]',
    weight: 400,
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #881337 0%, #BE123C 55%, #D9465D 100%)',
    accentA: '#BE123C',
    accentB: '#D4A017',
    glowColor: 'rgba(190, 18, 60, 0.24)',
    decor: 'spark-star',
    animClass: 'brand-anim-glint',
  },

  // Professional / Editorial Serif (6)
  {
    name: 'Playfair Display',
    family: '"Playfair Display", Georgia, serif',
    sizeClass: 'text-[21px] sm:text-[24px]',
    weight: 700,
    style: 'italic',
    tracking: '-0.01em',
    gradient: 'linear-gradient(120deg, #0B1E3D 0%, #1E3A8A 65%, #3730A3 100%)',
    accentA: '#0B1E3D',
    accentB: '#D4A017',
    glowColor: 'rgba(30, 58, 138, 0.22)',
    decor: 'diamond-center',
    animClass: 'brand-anim-settle',
  },
  {
    name: 'Cormorant Garamond',
    family: '"Cormorant Garamond", Georgia, serif',
    sizeClass: 'text-[25px] sm:text-[28px]',
    weight: 700,
    style: 'italic',
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #064E3B 0%, #065F46 50%, #A8760B 100%)',
    accentA: '#065F46',
    accentB: '#B4830D',
    glowColor: 'rgba(6, 95, 70, 0.22)',
    decor: 'top-crown-line',
    animClass: 'brand-anim-shimmer',
  },
  {
    name: 'Merriweather',
    family: '"Merriweather", Georgia, serif',
    sizeClass: 'text-[18px] sm:text-[20px]',
    weight: 700,
    tracking: '-0.01em',
    gradient: 'linear-gradient(120deg, #111827 0%, #374151 45%, #9B1C31 100%)',
    accentA: '#9B1C31',
    accentB: '#1E293B',
    glowColor: 'rgba(155, 28, 49, 0.22)',
    decor: 'split-bar',
    animClass: 'brand-anim-settle',
  },
  {
    name: 'Libre Baskerville',
    family: '"Libre Baskerville", Georgia, serif',
    sizeClass: 'text-[18px] sm:text-[20px]',
    weight: 700,
    tracking: '-0.01em',
    gradient: 'linear-gradient(120deg, #451A03 0%, #7C2D12 58%, #B45309 100%)',
    accentA: '#7C2D12',
    accentB: '#B45309',
    glowColor: 'rgba(124, 45, 18, 0.22)',
    decor: 'bracket-frame',
    animClass: 'brand-anim-breathe',
  },
  {
    name: 'Cinzel',
    family: '"Cinzel", Georgia, serif',
    sizeClass: 'text-[18px] sm:text-[21px]',
    weight: 700,
    tracking: '0.05em',
    gradient: 'linear-gradient(120deg, #0F172A 0%, #1D4E89 48%, #B8860B 100%)',
    accentA: '#B8860B',
    accentB: '#0F172A',
    glowColor: 'rgba(184, 134, 11, 0.28)',
    decor: 'pearl-line',
    animClass: 'brand-anim-glow',
  },
  {
    name: 'Bodoni Moda',
    family: '"Bodoni Moda", Georgia, serif',
    sizeClass: 'text-[20px] sm:text-[23px]',
    weight: 600,
    tracking: '0em',
    gradient: 'linear-gradient(120deg, #09090B 0%, #27272A 50%, #9F1239 100%)',
    accentA: '#9F1239',
    accentB: '#18181B',
    glowColor: 'rgba(159, 18, 57, 0.24)',
    decor: 'side-ticks',
    animClass: 'brand-anim-glint',
  },

  // Modern / Clean Geometric Sans (5)
  {
    name: 'Plus Jakarta Sans',
    family: '"Plus Jakarta Sans", system-ui, sans-serif',
    sizeClass: 'text-[20px] sm:text-[22px]',
    weight: 700,
    tracking: '-0.02em',
    gradient: 'linear-gradient(120deg, #1E1B4B 0%, #3730A3 50%, #2563EB 100%)',
    accentA: '#3730A3',
    accentB: '#2563EB',
    glowColor: 'rgba(55, 48, 163, 0.24)',
    decor: 'dot-trio',
    animClass: 'brand-anim-float',
  },
  {
    name: 'Montserrat',
    family: '"Montserrat", system-ui, sans-serif',
    sizeClass: 'text-[19px] sm:text-[21px]',
    weight: 700,
    tracking: '0.02em',
    gradient: 'linear-gradient(120deg, #0F172A 0%, #0F6B75 58%, #0284C7 100%)',
    accentA: '#0F6B75',
    accentB: '#0284C7',
    glowColor: 'rgba(15, 107, 117, 0.24)',
    decor: 'gradient-ribbon',
    animClass: 'brand-anim-shimmer',
  },
  {
    name: 'Space Grotesk',
    family: '"Space Grotesk", system-ui, sans-serif',
    sizeClass: 'text-[20px] sm:text-[22px]',
    weight: 700,
    tracking: '-0.02em',
    gradient: 'linear-gradient(120deg, #312E81 0%, #6D28D9 52%, #1D4ED8 100%)',
    accentA: '#6D28D9',
    accentB: '#1D4ED8',
    glowColor: 'rgba(109, 40, 217, 0.24)',
    decor: 'skew-slash',
    animClass: 'brand-anim-ripple',
  },
  {
    name: 'Syne',
    family: '"Syne", system-ui, sans-serif',
    sizeClass: 'text-[18px] sm:text-[20px]',
    weight: 700,
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #701A75 0%, #A21CAF 46%, #312E81 100%)',
    accentA: '#A21CAF',
    accentB: '#312E81',
    glowColor: 'rgba(162, 28, 175, 0.24)',
    decor: 'glow-bar',
    animClass: 'brand-anim-glow',
  },
  {
    name: 'Poppins',
    family: '"Poppins", system-ui, sans-serif',
    sizeClass: 'text-[19px] sm:text-[21px]',
    weight: 700,
    tracking: '-0.01em',
    gradient: 'linear-gradient(120deg, #134E4A 0%, #0F766E 50%, #0369A1 100%)',
    accentA: '#0F766E',
    accentB: '#0369A1',
    glowColor: 'rgba(15, 118, 110, 0.24)',
    decor: 'dual-dot-ends',
    animClass: 'brand-anim-tilt',
  },

  // Artistic / Expressive Display (2)
  {
    name: 'Abril Fatface',
    family: '"Abril Fatface", Georgia, serif',
    sizeClass: 'text-[21px] sm:text-[24px]',
    weight: 400,
    tracking: '0.01em',
    gradient: 'linear-gradient(120deg, #581C34 0%, #9B1C31 54%, #C2410C 100%)',
    accentA: '#9B1C31',
    accentB: '#C2410C',
    glowColor: 'rgba(155, 28, 49, 0.24)',
    decor: 'chevron-tail',
    animClass: 'brand-anim-settle',
  },
  {
    name: 'Righteous',
    family: '"Righteous", system-ui, sans-serif',
    sizeClass: 'text-[20px] sm:text-[22px]',
    weight: 400,
    tracking: '0.02em',
    gradient: 'linear-gradient(120deg, #0B1E3D 0%, #1D4ED8 54%, #0284C7 100%)',
    accentA: '#1D4ED8',
    accentB: '#0284C7',
    glowColor: 'rgba(29, 78, 216, 0.24)',
    decor: 'minimal-nib',
    animClass: 'brand-anim-glint',
  },
];

function createShuffledOrder(length: number): number[] {
  const order = Array.from({ length }, (_, idx) => idx);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function renderDecor(preset: FontPreset) {
  const { decor, accentA, accentB } = preset;

  switch (decor) {
    case 'underline-draw':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[2px] left-0 h-[2px] w-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${accentA}, ${accentB}, transparent)` }}
        />
      );

    case 'double-rule':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3px] left-0 flex w-full flex-col gap-[2px]"
        >
          <span className="h-[1px] w-full" style={{ background: accentA, opacity: 0.72 }} />
          <span className="h-[1px] w-4/5" style={{ background: accentB, opacity: 0.85 }} />
        </span>
      );

    case 'marker-wash':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[3px] -left-1.5 -z-10 h-[10px] w-[calc(100%+12px)] rounded-xs"
          style={{ background: `linear-gradient(90deg, ${accentA}24, ${accentB}2B)` }}
        />
      );

    case 'wave-trail':
      return (
        <svg
          viewBox="0 0 180 10"
          fill="none"
          aria-hidden="true"
          className="brand-decor-wave pointer-events-none absolute -bottom-[5px] left-0 h-[7px] w-full"
        >
          <path
            d="M2 5 Q14 1 26 5 T50 5 T74 5 T98 5 T122 5 T146 5 T170 5"
            stroke={accentA}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeOpacity="0.72"
          />
        </svg>
      );

    case 'scallop-arc':
      return (
        <svg
          viewBox="0 0 180 12"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] left-0 h-[8px] w-full"
        >
          <path
            d="M6 2 Q90 13 174 2"
            stroke={accentA}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.78"
          />
        </svg>
      );

    case 'dashed-quill':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[2px] left-0 h-0 w-full border-b-[1.5px] border-dotted"
          style={{ borderColor: accentA, opacity: 0.78 }}
        />
      );

    case 'spark-star':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          className="brand-decor-spark pointer-events-none absolute -right-3 -top-1.5 h-3.5 w-3.5"
        >
          <path d="M9 0 L10.6 7.4 L18 9 L10.6 10.6 L9 18 L7.4 10.6 L0 9 L7.4 7.4 Z" fill={accentB} />
          <circle cx="9" cy="9" r="2" fill={accentA} />
        </svg>
      );

    case 'diamond-center':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[4px] left-0 flex w-full items-center gap-1.5"
        >
          <span className="h-[1px] flex-1" style={{ background: `linear-gradient(90deg, transparent, ${accentA})` }} />
          <span className="h-[5px] w-[5px] rotate-45" style={{ background: accentB }} />
          <span className="h-[1px] flex-1" style={{ background: `linear-gradient(90deg, ${accentA}, transparent)` }} />
        </span>
      );

    case 'top-crown-line':
      return (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[1px] left-0 h-[1.5px] w-full"
            style={{ background: `linear-gradient(90deg, ${accentB}, ${accentA}, transparent)` }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[2px] left-0 h-[1px] w-5/6"
            style={{ background: accentA, opacity: 0.45 }}
          />
        </>
      );

    case 'split-bar':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[2px] left-0 flex h-[2.5px] w-full overflow-hidden rounded-full"
        >
          <span className="h-full w-2/3" style={{ background: accentB }} />
          <span className="h-full w-1/3" style={{ background: accentA }} />
        </span>
      );

    case 'bracket-frame':
      return (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 bottom-[2px] top-[2px] w-[5px] border-b-[1.5px] border-l-[1.5px] border-t-[1.5px]"
            style={{ borderColor: accentB, opacity: 0.75 }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 bottom-[2px] top-[2px] w-[5px] border-b-[1.5px] border-r-[1.5px] border-t-[1.5px]"
            style={{ borderColor: accentA, opacity: 0.75 }}
          />
        </>
      );

    case 'pearl-line':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[4px] left-0 flex w-full items-center gap-1"
        >
          <span className="h-[4px] w-[4px] rounded-full" style={{ background: accentA }} />
          <span className="h-[1px] flex-1" style={{ background: `linear-gradient(90deg, ${accentA}, ${accentB}, ${accentA})` }} />
          <span className="h-[4px] w-[4px] rounded-full" style={{ background: accentA }} />
        </span>
      );

    case 'side-ticks':
      return (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 top-1/2 h-[18px] w-[2px] -translate-y-1/2 rounded-full"
            style={{ background: accentA, opacity: 0.8 }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 top-1/2 h-[12px] w-[2px] -translate-y-1/2 rounded-full"
            style={{ background: accentB, opacity: 0.65 }}
          />
        </>
      );

    case 'dot-trio':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] left-1 flex items-center gap-1.5"
        >
          {[accentA, accentB, '#D4A017'].map((dotColor, idx) => (
            <span
              key={dotColor}
              className="brand-decor-dot h-[4px] w-[4px] rounded-full"
              style={{ background: dotColor, animationDelay: `${idx * 160}ms` }}
            />
          ))}
        </span>
      );

    case 'gradient-ribbon':
      return (
        <span
          aria-hidden="true"
          className="brand-decor-ribbon pointer-events-none absolute -bottom-[3px] left-0 h-[2.5px] w-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${accentA}, ${accentB}, #D4A017, ${accentA})`,
            backgroundSize: '200% 100%',
          }}
        />
      );

    case 'skew-slash':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3px] left-0 h-[3px] w-11/12 -skew-x-[24deg] rounded-[1px]"
          style={{ background: `linear-gradient(90deg, ${accentA}, ${accentB})`, opacity: 0.72 }}
        />
      );

    case 'glow-bar':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3px] left-0 h-[2px] w-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${accentA}, ${accentB})`,
            boxShadow: `0 0 10px ${accentA}99, 0 0 18px ${accentB}55`,
          }}
        />
      );

    case 'dual-dot-ends':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3px] left-0 flex w-full items-center"
        >
          <span className="h-[4px] w-[4px] shrink-0 rounded-full" style={{ background: accentA }} />
          <span className="h-[1px] flex-1" style={{ background: `linear-gradient(90deg, ${accentA}, ${accentB})` }} />
          <span className="h-[4px] w-[4px] shrink-0 rounded-full" style={{ background: accentB }} />
        </span>
      );

    case 'chevron-tail':
      return (
        <svg
          viewBox="0 0 180 10"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] left-0 h-[8px] w-full"
        >
          <path
            d="M2 3 L12 8 L168 8 L178 3"
            stroke={accentA}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.78"
          />
          <line x1="28" y1="5" x2="152" y2="5" stroke={accentB} strokeWidth="0.9" strokeOpacity="0.55" />
        </svg>
      );

    case 'minimal-nib':
      return (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[3px] left-0 flex w-full items-center gap-1"
        >
          <span className="h-[3px] w-4 shrink-0 rounded-full" style={{ background: accentB }} />
          <span className="h-[1.5px] flex-1 rounded-full" style={{ background: `linear-gradient(90deg, ${accentA}, transparent)` }} />
        </span>
      );
  }
}

export function MorphingBrand({ text }: MorphingBrandProps) {
  const fontOrder = useMemo(() => createShuffledOrder(BRAND_FONTS.length), []);
  const [orderPos, setOrderPos] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    if (media.addEventListener) {
      media.addEventListener('change', handler);
      return () => media.removeEventListener('change', handler);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let switchTimer: number | undefined;
    const holdTimer = window.setTimeout(() => {
      setIsFadingOut(true);
      switchTimer = window.setTimeout(() => {
        setOrderPos((pos) => (pos + 1) % fontOrder.length);
        setIsFadingOut(false);
      }, 480);
    }, 2600);

    return () => {
      window.clearTimeout(holdTimer);
      if (switchTimer !== undefined) window.clearTimeout(switchTimer);
    };
  }, [fontOrder.length, orderPos, reducedMotion]);

  const activeFont = BRAND_FONTS[fontOrder[orderPos]];

  return (
    <span
      aria-hidden="true"
      title={activeFont.name}
      className="inline-flex h-[48px] min-w-[202px] items-center whitespace-nowrap text-left sm:min-w-[244px]"
    >
      <span
        className={`inline-flex items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          !reducedMotion && isFadingOut
            ? 'translate-y-[-3px] scale-[0.96] opacity-0 blur-[3px]'
            : 'translate-y-0 scale-100 opacity-100 blur-0'
        }`}
      >
        <span
          key={activeFont.name}
          className={`relative isolate inline-flex items-center py-1 ${activeFont.animClass}`}
          style={{
            ['--brand-glow' as string]: activeFont.glowColor,
          }}
        >
          <span
            style={{
              fontFamily: activeFont.family,
              fontWeight: activeFont.weight,
              fontStyle: activeFont.style ?? 'normal',
              letterSpacing: activeFont.tracking ?? 'normal',
              backgroundImage: activeFont.gradient,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
            className={`inline-block leading-none ${activeFont.sizeClass}`}
          >
            {text}
          </span>

          {renderDecor(activeFont)}
        </span>
      </span>
    </span>
  );
}
