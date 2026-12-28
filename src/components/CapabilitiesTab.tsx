import { useState } from 'react';
import { AudioLines, Mic2, Radio, Sparkles } from 'lucide-react';
import {
  AREAS_OF_INTEREST,
  CORE_SKILLS,
  SPOKEN_LANGUAGES,
  VOICE_DICTION_IMAGE,
} from '../data/portfolioData';
import { FocusHeading } from './FocusHeading';
import { SoftReveal } from './SoftReveal';

const SKILL_PALETTES = [
  {
    surface: 'border-[#0B1E3D]/15 bg-[#F4F7FC] text-[#0B1E3D] hover:border-[#0B1E3D]/45 hover:bg-white',
    dot: 'bg-[#0B1E3D]',
  },
  {
    surface: 'border-[#E8BC4A]/50 bg-[#FEF9EA] text-[#6E4E05] hover:border-[#D4A017] hover:bg-white',
    dot: 'bg-[#D4A017]',
  },
  {
    surface: 'border-[#9B1C31]/20 bg-[#FCF3F5] text-[#7D1426] hover:border-[#9B1C31]/45 hover:bg-white',
    dot: 'bg-[#9B1C31]',
  },
  {
    surface: 'border-[#0F6B75]/20 bg-[#EEF7F8] text-[#0B5057] hover:border-[#0F6B75]/45 hover:bg-white',
    dot: 'bg-[#0F6B75]',
  },
];

const LANGUAGE_GLYPHS: Record<
  string,
  { glyph: string; tone: string; hoverBorder: string; watermark: string }
> = {
  Bengali: {
    glyph: 'ব',
    tone: 'bg-[#9B1C31] text-white shadow-[0_8px_18px_-6px_rgba(155,28,49,0.5)]',
    hoverBorder: 'hover:border-[#9B1C31]/45',
    watermark: 'text-[#9B1C31]/[0.06]',
  },
  English: {
    glyph: 'A',
    tone: 'bg-[#0B1E3D] text-[#F1D37E] shadow-[0_8px_18px_-6px_rgba(11,30,61,0.5)]',
    hoverBorder: 'hover:border-[#0B1E3D]/45',
    watermark: 'text-[#0B1E3D]/[0.05]',
  },
  Hindi: {
    glyph: 'अ',
    tone: 'bg-[#0F6B75] text-white shadow-[0_8px_18px_-6px_rgba(15,107,117,0.5)]',
    hoverBorder: 'hover:border-[#0F6B75]/45',
    watermark: 'text-[#0F6B75]/[0.06]',
  },
};

const INTEREST_STYLES = [
  {
    icon: Mic2,
    surface: 'bg-[linear-gradient(135deg,#0B1E3D_0%,#153466_100%)] text-white shadow-[0_14px_34px_-16px_rgba(11,30,61,0.55)]',
    iconBg: 'border border-[#F4D98A]/35 bg-[#D4A017]/15 text-[#F4D98A]',
    glow: 'bg-[radial-gradient(circle,rgba(232,188,74,0.28)_0%,transparent_70%)]',
    subtitle: 'Studio programs & live stage',
  },
  {
    icon: Radio,
    surface: 'bg-[linear-gradient(135deg,#881327_0%,#B91C3B_100%)] text-white shadow-[0_14px_34px_-16px_rgba(155,28,49,0.55)]',
    iconBg: 'border border-white/25 bg-white/15 text-white',
    glow: 'bg-[radial-gradient(circle,rgba(255,255,255,0.2)_0%,transparent_70%)]',
    subtitle: 'On-ground newsroom coverage',
  },
  {
    icon: AudioLines,
    surface: 'bg-[linear-gradient(135deg,#0B5057_0%,#0F7682_100%)] text-white shadow-[0_14px_34px_-16px_rgba(15,107,117,0.55)]',
    iconBg: 'border border-white/25 bg-white/15 text-[#A5F3FC]',
    glow: 'bg-[radial-gradient(circle,rgba(125,211,252,0.25)_0%,transparent_70%)]',
    subtitle: 'Expressive multilingual delivery',
  },
];

export function CapabilitiesTab() {
  const [boothError, setBoothError] = useState(false);

  return (
    <div className="tab-panel-enter space-y-12">
      {/* Modern Animated Hero Banner */}
      <div className="broadcast-hero-bg relative overflow-hidden rounded-2xl border border-[#5CC2CE]/20 text-white shadow-[0_18px_42px_-22px_rgba(11,30,61,0.55)]">
        <div
          aria-hidden="true"
          className="google-dot-grid pointer-events-none absolute inset-0 opacity-65"
        />
        <div
          aria-hidden="true"
          className="ambient-glow pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.26)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="ambient-glow pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.18)_0%,transparent_70%)]"
        />
        <div className="accent-bar-tri relative z-10 h-[3px] w-full" aria-hidden="true" />

        <div className="relative z-10 flex flex-col justify-between gap-7 p-6 sm:p-8 lg:flex-row lg:items-end lg:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#7DD3FC]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Skills, Languages &amp; Focus Areas</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Capabilities &amp; Interests
            </h2>
            <p className="mt-2.5 text-sm leading-[1.75] text-[#DCE4F0] sm:text-[15px]">
              Communication strengths, trilingual broadcast fluency, and the
              core on-air and voice production tracks that define my work.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-2.5 sm:gap-3 lg:min-w-[330px]">
            <div className="rounded-xl border border-white/15 bg-white/[0.08] px-3 py-3 text-center backdrop-blur-xs transition-transform duration-300 hover:-translate-y-0.5">
              <p className="font-display text-xl font-bold tabular-nums leading-none text-[#F4D98A]">
                {CORE_SKILLS.length}
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-[#CBD5E1]">
                Strengths
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.08] px-3 py-3 text-center backdrop-blur-xs transition-transform duration-300 hover:-translate-y-0.5">
              <p className="font-display text-xl font-bold tabular-nums leading-none text-white">
                {SPOKEN_LANGUAGES.length}
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-[#CBD5E1]">
                Languages
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.08] px-3 py-3 text-center backdrop-blur-xs transition-transform duration-300 hover:-translate-y-0.5">
              <p className="font-display text-xl font-bold tabular-nums leading-none text-[#5CC2CE]">
                {AREAS_OF_INTEREST.length}
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-[#CBD5E1]">
                Interests
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Strengths / Skills — animated typographic grid, NO charts or bars */}
      <section aria-labelledby="skills-heading">
        <div className="stagger-card overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_34px_-20px_rgba(11,30,61,0.2)]">
          <div className="accent-bar-tri h-[3px] w-full" aria-hidden="true" />
          <div className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-baseline">
              <FocusHeading
                id="skills-heading"
                as="h3"
                className="font-display text-xl font-bold sm:text-2xl"
              >
                Core Strengths &amp; Skills
              </FocusHeading>
              <span className="text-xs font-medium text-[#475569]">
                Presentation, voice &amp; newsroom readiness
              </span>
            </div>

            <ul className="mt-6 flex flex-wrap gap-3">
              {CORE_SKILLS.map((skill, idx) => {
                const palette = SKILL_PALETTES[idx % SKILL_PALETTES.length];
                return (
                  <li
                    key={skill}
                    style={{ ['--delay' as string]: `${idx * 45}ms` }}
                    className={`stagger-card btn-sheen group inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-[0_4px_14px_-10px_rgba(11,30,61,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_22px_-12px_rgba(11,30,61,0.28)] ${palette.surface}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125 ${palette.dot}`}
                    />
                    <span>{skill}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Spoken Languages + Animated Voice-Over Booth Feature */}
      <SoftReveal>
        <section aria-labelledby="languages-heading">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-8">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
                <FocusHeading
                  id="languages-heading"
                  as="h3"
                  className="font-display text-2xl font-bold"
                >
                  Spoken Languages
                </FocusHeading>
                <span className="text-xs font-medium text-[#475569]">
                  Multilingual broadcast fluency
                </span>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
                {SPOKEN_LANGUAGES.map((lang, idx) => {
                  const meta = LANGUAGE_GLYPHS[lang.name] ?? {
                    glyph: lang.name.charAt(0),
                    tone: 'bg-[#0B1E3D] text-white',
                    hoverBorder: 'hover:border-[#0B1E3D]/40',
                    watermark: 'text-[#0B1E3D]/[0.05]',
                  };
                  return (
                    <div
                      key={lang.name}
                      style={{ ['--delay' as string]: `${idx * 90}ms` }}
                      className={`stagger-card card-lift group relative flex flex-col justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_10px_28px_-18px_rgba(11,30,61,0.18)] ${meta.hoverBorder}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`font-display pointer-events-none absolute -bottom-4 -right-2 select-none text-[104px] font-bold leading-none transition-transform duration-500 group-hover:scale-110 ${meta.watermark}`}
                      >
                        {meta.glyph}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`font-display relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl font-bold transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 ${meta.tone}`}
                      >
                        {meta.glyph}
                      </span>
                      <p className="font-display relative z-10 mt-5 text-xl font-bold text-[#0B1E3D]">
                        {lang.name}
                      </p>
                      <p className="relative z-10 mt-0.5 text-xs font-semibold text-[#475569]">
                        {lang.proficiency}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compact, professionally framed Voice-Over Booth inset card */}
            <figure className="card-lift group overflow-hidden rounded-2xl border border-[#D4A017]/30 bg-white p-2.5 shadow-[0_14px_34px_-18px_rgba(11,30,61,0.24)] lg:col-span-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#0B1E3D] ring-1 ring-slate-900/10">
                {!boothError && (
                  <img
                    src={VOICE_DICTION_IMAGE}
                    alt="Broadcast condenser microphone, pop filter, studio headphones, and news script on a recording desk"
                    referrerPolicy="no-referrer"
                    onError={() => setBoothError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081529]/15 via-transparent to-transparent"
                />
              </div>
              <figcaption className="px-2 pb-1 pt-3">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-5 rounded-full bg-gradient-to-r from-[#D4A017] to-[#9B1C31]" aria-hidden="true" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#9B1C31]">
                    Voice &amp; Diction
                  </p>
                </div>
                <p className="font-display mt-1 text-[15px] font-bold leading-snug text-[#0B1E3D]">
                  Clear Pronunciation Across Three Languages
                </p>
              </figcaption>
            </figure>
          </div>
        </section>
      </SoftReveal>

      {/* Areas of Interest — rich animated spotlight cards */}
      <SoftReveal>
        <section aria-labelledby="interests-heading">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <FocusHeading
              id="interests-heading"
              as="h3"
              className="font-display text-2xl font-bold"
            >
              Areas of Interest
            </FocusHeading>
            <span className="text-xs font-medium text-[#475569]">
              Primary media tracks
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {AREAS_OF_INTEREST.map((interest, idx) => {
              const style = INTEREST_STYLES[idx % INTEREST_STYLES.length];
              const Icon = style.icon;
              return (
                <div
                  key={interest}
                  style={{ ['--delay' as string]: `${idx * 100}ms` }}
                  className={`stagger-card card-lift btn-sheen group relative overflow-hidden rounded-2xl p-6 sm:p-7 ${style.surface}`}
                >
                  <div
                    aria-hidden="true"
                    className={`ambient-glow pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full ${style.glow}`}
                  />
                  <span
                    aria-hidden="true"
                    className="font-display pointer-events-none absolute -bottom-3 right-4 select-none text-[72px] font-bold leading-none text-white/[0.08] transition-transform duration-500 group-hover:scale-110"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative z-10 flex items-start gap-4">
                    <span
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 ${style.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                        Focus 0{idx + 1}
                      </span>
                      <p className="font-display mt-1 text-xl font-bold leading-snug text-white">
                        {interest}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-white/75">
                        {style.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </SoftReveal>
    </div>
  );
}
