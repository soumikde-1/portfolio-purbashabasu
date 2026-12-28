import { useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Mic2,
} from 'lucide-react';
import {
  HERO_STUDIO_IMAGE,
  PORTRAIT_ALT,
  PORTRAIT_IMAGE_SRC,
  PROFILE,
  type TabId,
} from '../data/portfolioData';

interface HeroBannerProps {
  onSelectTab: (tab: TabId, options?: { focusForm?: boolean }) => void;
}

export function HeroBanner({ onSelectTab }: HeroBannerProps) {
  const [imageError, setImageError] = useState(false);
  const [studioBgError, setStudioBgError] = useState(false);

  return (
    <section
      aria-label="Profile Introduction"
      className="broadcast-hero-bg relative overflow-hidden text-white"
    >
      {/* Atmospheric broadcast studio background photo with gentle Ken Burns drift */}
      {!studioBgError && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={HERO_STUDIO_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setStudioBgError(true)}
            className="ken-burns-slow h-full w-full object-cover opacity-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091830]/96 via-[#0C2144]/84 to-[#0B1E3D]/78" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/95 via-transparent to-[#091830]/55" />
          <div className="ambient-glow absolute -right-24 top-8 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.18)_0%,transparent_70%)]" />
          <div className="ambient-glow absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(15,107,117,0.22)_0%,transparent_70%)]" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pb-0 lg:pt-14">
        {/* On mobile: Picture (1) → Name (2) → Details (3).
            On desktop (lg+): Left column Name + Details, Right column standing portrait. */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-0 lg:grid-cols-12">
          {/* Name & role subtitle (2nd on mobile, top-left on desktop) */}
          <div className="order-2 mt-6 text-center lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:self-end lg:text-left">
            {/* Handwritten signature that writes itself smoothly on first load */}
            <h1 className="leading-none">
              <span className="relative inline-block pb-2 pr-3 sm:pr-4">
                <span className="font-signature signature-write-text text-[clamp(3rem,13vw,5.75rem)] leading-[1.08] tracking-[0.01em] text-white">
                  {PROFILE.signatureName}
                </span>
                <span className="signature-pen-glint" aria-hidden="true" />
              </span>
            </h1>

            <div className="hero-enter mt-2 inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] text-[#F1D37E] [animation-delay:320ms] sm:gap-2.5 sm:text-sm lg:mt-2.5">
              <Mic2
                className="h-3.5 w-3.5 shrink-0 text-[#E8BC4A]"
                aria-hidden="true"
              />
              <span>{PROFILE.roleSubtitle}</span>
            </div>
          </div>

          {/* Remaining copy & CTAs (3rd on mobile, bottom-left on desktop) */}
          <div className="order-3 lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start lg:pb-16">
            <div
              className="hero-enter mx-auto my-5 flex items-center justify-center gap-2 [animation-delay:420ms] lg:mx-0 lg:justify-start"
              aria-hidden="true"
            >
              <span className="h-[2px] w-16 bg-[#E8BC4A]" />
              <span className="h-[2px] w-7 bg-[#9B1C31]" />
              <span className="h-[2px] w-5 bg-[#2A9BA7]" />
            </div>

            <p className="hero-enter mx-auto max-w-2xl text-center text-[15px] leading-[1.78] text-[#DCE4F0] [animation-delay:520ms] sm:text-base lg:mx-0 lg:text-left">
              {PROFILE.objective}
            </p>

            {/* Quick location labels */}
            <div className="hero-enter mt-6 flex flex-wrap items-center justify-center gap-2.5 [animation-delay:620ms] sm:gap-3 lg:mt-7 lg:justify-start">
              <div className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.08] px-3.5 py-2 text-[13px] backdrop-blur-xs">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-[#E8BC4A]"
                  aria-hidden="true"
                />
                <span className="text-[#CBD5E1]">Permanent Location:</span>
                <span className="font-semibold text-white">
                  {PROFILE.permanentLocation}
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.08] px-3.5 py-2 text-[13px] backdrop-blur-xs">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-[#5CC2CE]"
                  aria-hidden="true"
                />
                <span className="text-[#CBD5E1]">Current Location:</span>
                <span className="font-semibold text-white">
                  {PROFILE.currentLocation}
                </span>
              </div>
            </div>

            {/* Interactive primary actions */}
            <div className="hero-enter mt-7 flex flex-wrap items-center justify-center gap-3 [animation-delay:720ms] lg:mt-8 lg:justify-start">
              <button
                type="button"
                onClick={() => onSelectTab('contact', { focusForm: true })}
                className="btn-sheen inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-sm bg-[#D4A017] px-5 py-2.5 text-sm font-semibold text-[#0B1E3D] shadow-sm transition-all duration-300 hover:bg-[#E8BC4A] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8BC4A]"
              >
                <span>Book for Assignment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('experience')}
                className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-sm border border-white/25 bg-white/[0.08] px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-all duration-300 hover:border-white/50 hover:bg-white/[0.16] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Experience
              </button>
            </div>
          </div>

          {/* Seamless Transparent Cutout Portrait with Clean Studio Lighting Backdrop
              (1st on mobile, right column spanning both rows on desktop). */}
          <div className="hero-enter relative order-1 flex flex-col items-center justify-end [animation-delay:180ms] lg:order-none lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:items-center lg:self-end">
            <div className="relative flex w-full max-w-[320px] flex-col items-center sm:max-w-[370px] lg:max-w-[420px]">
              {/* Primary softbox studio key light behind upper torso */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-14 left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.2)_0%,rgba(148,163,184,0.1)_38%,rgba(11,30,61,0)_72%)] sm:h-[410px] sm:w-[410px] lg:h-[460px] lg:w-[460px]"
              />
              {/* Subtle warm rim light separation on top-right shoulder edge */}
              <div
                aria-hidden="true"
                className="ambient-glow pointer-events-none absolute -right-4 bottom-24 h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.18)_0%,transparent_70%)] lg:h-[310px] lg:w-[310px]"
              />
              {/* Subtle cool studio rim light separation on left shoulder edge */}
              <div
                aria-hidden="true"
                className="ambient-glow pointer-events-none absolute -left-4 bottom-20 h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,transparent_70%)] lg:h-[280px] lg:w-[280px]"
              />

              {/* Crisp cutout silhouette anchored flush on top of the glowing line */}
              <div className="relative z-10 flex w-full items-end justify-center">
                {!imageError ? (
                  <img
                    src={PORTRAIT_IMAGE_SRC}
                    alt={PORTRAIT_ALT}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="portrait-cutout-glow block h-[360px] w-auto max-w-full object-contain object-bottom sm:h-[430px] lg:h-[500px]"
                  />
                ) : (
                  <div className="flex h-[320px] w-full flex-col items-center justify-center text-center">
                    <span className="font-signature text-6xl text-[#F4D98A]">
                      {PROFILE.monogram}
                    </span>
                  </div>
                )}

                {/* Subtle grounding shadow where silhouette meets the line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 -bottom-0.5 h-3 rounded-full bg-[#040B18]/75 blur-md"
                />
              </div>
            </div>

            {/* Golden glowing horizon line the portrait stands on */}
            <div
              aria-hidden="true"
              className="portrait-stage-line relative z-20 h-[2.5px] w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[460px]"
            />
          </div>
        </div>
      </div>

      {/* Seamless full-width baseline rule aligning the hero horizon */}
      <div
        aria-hidden="true"
        className="relative z-10 h-[1px] w-full bg-gradient-to-r from-[#D4A017]/20 via-[#E8BC4A]/65 to-[#D4A017]/20"
      />
    </section>
  );
}
