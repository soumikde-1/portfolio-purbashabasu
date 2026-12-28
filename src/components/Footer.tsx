import { ArrowUp, Mic2, Sparkles } from 'lucide-react';
import {
  NAV_TABS,
  PROFILE,
  SOCIAL_LINKS,
  type SocialLink,
  type TabId,
} from '../data/portfolioData';
import { JasmineVineGarland, ShankhaHaloArc } from './AlponaOrnaments';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from './SocialIcons';

interface FooterProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const SOCIAL_ICON_MAP: Record<SocialLink['id'], typeof InstagramIcon> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
};

const SOCIAL_HOVER_MAP: Record<SocialLink['id'], string> = {
  instagram:
    'hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent hover:text-white hover:shadow-[0_0_14px_rgba(221,42,123,0.45)]',
  facebook:
    'hover:bg-[#1877F2] hover:border-transparent hover:text-white hover:shadow-[0_0_14px_rgba(24,119,242,0.45)]',
  linkedin:
    'hover:bg-[#0A66C2] hover:border-transparent hover:text-white hover:shadow-[0_0_14px_rgba(10,102,194,0.45)]',
};

export function Footer({ activeTab, onSelectTab }: FooterProps) {
  const year = new Date().getFullYear();
  const showCompactSocials = activeTab !== 'overview';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="broadcast-footer-bg relative mt-10 overflow-hidden text-white">
      {/* Refined editorial metallic top hairline */}
      <div className="accent-bar-editorial relative z-10 h-[2px] w-full" aria-hidden="true" />

      {/* Soft diagonal light veil gliding calmly across the footer */}
      <div
        aria-hidden="true"
        className="banner-soft-sheen pointer-events-none absolute inset-0"
      />

      {/* Ambient warm gold & cool teal studio corner glows */}
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.18)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(15,107,117,0.22)_0%,transparent_70%)]"
      />

      {/* 5. Left-center Shankha crescent halo — tranquil pulsing glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-32 w-20 -translate-y-1/2 opacity-65 sm:h-40 sm:w-24"
      >
        <div className="alpona-shankha-pulse h-full w-full">
          <ShankhaHaloArc tone="gold" className="h-full w-full" />
        </div>
      </div>

      {/* 6. Upper-center-right floating Beli (Jasmine) vine garland — airy breeze flutter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-2 w-40 opacity-60 sm:right-[20%] sm:w-52 md:right-[26%] md:w-56"
      >
        <div className="alpona-blossom-drift">
          <JasmineVineGarland tone="gold" className="w-full" />
        </div>
      </div>

      {/* Subtle Broadcast News Camera Illustration (left-center backdrop) */}
      <div
        aria-hidden="true"
        className="float-gentle pointer-events-none absolute -bottom-1 left-[52%] -translate-x-1/2 scale-75 opacity-[0.16] sm:left-[38%] sm:translate-x-0 sm:scale-90 md:left-[36%] md:scale-100 md:opacity-25 lg:left-[40%]"
      >
        <svg viewBox="0 0 140 90" fill="none" className="h-20 w-32">
          {/* Camera body */}
          <rect
            x="24"
            y="26"
            width="66"
            height="42"
            rx="6"
            stroke="#F4D98A"
            strokeWidth="1.4"
            fill="#F4D98A"
            fillOpacity="0.06"
          />
          {/* Top carrying handle */}
          <path
            d="M36 26 V18 C36 14 39 12 43 12 H72 C76 12 79 14 79 18 V26"
            stroke="#F4D98A"
            strokeWidth="1.4"
          />
          {/* Lens barrel & matte box */}
          <path
            d="M90 36 L108 30 V64 L90 58 Z"
            stroke="#7DD3FC"
            strokeWidth="1.3"
            fill="#7DD3FC"
            fillOpacity="0.08"
          />
          <rect
            x="108"
            y="26"
            width="14"
            height="42"
            rx="2"
            stroke="#F4D98A"
            strokeWidth="1.4"
            fill="#0B1E3D"
            fillOpacity="0.55"
          />
          {/* Viewfinder on rear */}
          <rect
            x="10"
            y="34"
            width="14"
            height="14"
            rx="2"
            stroke="#F4D98A"
            strokeWidth="1.2"
          />
          {/* Center lens ring detail */}
          <circle cx="57" cy="47" r="10" stroke="#7DD3FC" strokeWidth="1.1" strokeOpacity="0.7" />
          <circle cx="57" cy="47" r="5" stroke="#F4D98A" strokeWidth="1" />
          {/* Subtle pulsing REC indicator */}
          <circle cx="36" cy="36" r="2.8" fill="#FB7185">
            <animate
              attributeName="opacity"
              values="0.35;1;0.35"
              dur="2.4s"
              repeatCount="indefinite"
            />
          </circle>
          {/* Tripod mount line */}
          <path d="M57 68 V82 M42 84 L57 74 L72 84" stroke="#F4D98A" strokeWidth="1.2" strokeOpacity="0.7" />
        </svg>
      </div>

      {/* Subtle Broadcast Reporter Microphone Illustration (right-center backdrop) */}
      <div
        aria-hidden="true"
        className="float-gentle pointer-events-none absolute -bottom-2 right-[6%] rotate-12 scale-75 opacity-[0.16] sm:right-[16%] sm:scale-90 md:right-[24%] md:scale-100 md:opacity-25 lg:right-[27%]"
        style={{ animationDelay: '1.8s' }}
      >
        <svg viewBox="0 0 90 110" fill="none" className="h-24 w-20">
          {/* Gentle sound waves */}
          <path
            d="M21 22 C16 28 16 38 21 44"
            stroke="#7DD3FC"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M14 16 C6 26 6 40 14 50"
            stroke="#7DD3FC"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M69 22 C74 28 74 38 69 44"
            stroke="#7DD3FC"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M76 16 C84 26 84 40 76 50"
            stroke="#7DD3FC"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.45"
          />
          {/* Mic mesh head */}
          <circle
            cx="45"
            cy="33"
            r="16"
            stroke="#F4D98A"
            strokeWidth="1.4"
            fill="#F4D98A"
            fillOpacity="0.08"
          />
          {/* Grille cross-hatch */}
          <path d="M31 28 H59 M30 33 H60 M31 38 H59" stroke="#F4D98A" strokeWidth="0.9" strokeOpacity="0.7" />
          <path d="M40 18 V48 M45 17 V49 M50 18 V48" stroke="#F4D98A" strokeWidth="0.8" strokeOpacity="0.55" />
          {/* Broadcast collar flag */}
          <rect
            x="34"
            y="50"
            width="22"
            height="14"
            rx="2"
            stroke="#FDE047"
            strokeWidth="1.2"
            fill="#9B1C31"
            fillOpacity="0.28"
          />
          {/* Handle stem */}
          <path
            d="M40 64 L42 100 C42 102 48 102 48 100 L50 64"
            stroke="#F4D98A"
            strokeWidth="1.4"
            fill="#F4D98A"
            fillOpacity="0.06"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-5 pt-6 sm:px-6 lg:px-8 lg:pt-7">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          {/* Left: Compact signature & playful sign-off */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="font-signature text-3xl leading-none text-[#F4D98A] transition-all duration-300 hover:text-[#FFF3C4] sm:text-4xl">
                {PROFILE.signatureName}
              </p>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F4D98A]/85">
                <Sparkles className="float-gentle h-3 w-3" aria-hidden="true" />
                <span>Thanks for Visiting</span>
              </span>
            </div>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs italic text-[#CBD5E1]">
              <Mic2 className="h-3 w-3 shrink-0 text-[#E8BC4A]" aria-hidden="true" />
              <span>&ldquo;Signing off for now &mdash; let&rsquo;s tell the next story together.&rdquo;</span>
            </p>
          </div>

          {/* Right: Compact social logos (non-Overview) & Back to Top */}
          <div className="flex shrink-0 flex-wrap items-center gap-2.5 md:justify-end">
            {showCompactSocials && (
              <div
                aria-label="Social media profiles"
                className="flex items-center gap-2"
              >
                {SOCIAL_LINKS.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.id];
                  const hoverTone = SOCIAL_HOVER_MAP[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition-all duration-250 hover:-translate-y-0.5 hover:rotate-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D98A] ${hoverTone}`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              className="btn-sheen group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F4D98A]/35 bg-white/[0.07] px-3.5 py-1.5 text-[11px] font-semibold text-[#F4D98A] backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F4D98A]/70 hover:bg-[#D4A017]/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D98A]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Inline compact Alpona diamond-dot divider */}
        <div
          aria-hidden="true"
          className="my-3.5 flex items-center justify-center gap-2.5 opacity-65"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#E8BC4A]/50" />
          <svg viewBox="0 0 96 18" className="h-3.5 w-24 shrink-0" fill="none">
            <circle cx="10" cy="9" r="2" fill="#F4D98A" fillOpacity="0.65" />
            <path d="M24 9 L30 3 L36 9 L30 15 Z" stroke="#F4D98A" strokeWidth="1" fill="#F4D98A" fillOpacity="0.15" />
            <g className="alpona-crest-twinkle" style={{ transformBox: 'fill-box' }}>
              <circle cx="48" cy="9" r="3" fill="#FFF3C4" fillOpacity="0.95" />
              <circle cx="48" cy="9" r="6.5" stroke="#E8BC4A" strokeWidth="0.9" strokeDasharray="2 2.5" />
              <path d="M48 1 L50 7 L56 9 L50 11 L48 17 L46 11 L40 9 L46 7 Z" stroke="#FDE047" strokeWidth="0.6" strokeOpacity="0.6" />
            </g>
            <path d="M60 9 L66 3 L72 9 L66 15 Z" stroke="#F4D98A" strokeWidth="1" fill="#F4D98A" fillOpacity="0.15" />
            <circle cx="86" cy="9" r="2" fill="#F4D98A" fillOpacity="0.65" />
          </svg>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#E8BC4A]/50" />
        </div>

        {/* Compact bottom row: inline nav links + location & copyright */}
        <div className="flex flex-col items-start justify-between gap-2.5 text-[11px] sm:flex-row sm:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-1"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D98A] ${
                    isActive
                      ? 'font-semibold text-[#F4D98A]'
                      : 'font-medium text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {tab.shortLabel}
                </button>
              );
            })}
          </nav>

          <p className="tabular-nums text-[#CBD5E1]">
            <span className="font-medium text-[#E8BC4A]">Kolkata &amp; Siliguri</span>
            <span className="mx-1.5 opacity-45">·</span>
            &copy; {year} {PROFILE.signatureName}
          </p>
        </div>
      </div>
    </footer>
  );
}
