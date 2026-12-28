import { useState } from 'react';
import {
  AudioLines,
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  GraduationCap,
  Mic2,
  Radio,
  School,
  Sparkles,
} from 'lucide-react';
import {
  ANCHORING_STUDIO_IMAGE,
  CERTIFICATIONS,
  EDUCATION_LIST,
} from '../data/portfolioData';
import { FocusHeading } from './FocusHeading';
import { ExpandableCard } from './ExpandableCard';

const SCHOOL_CARD_STYLES = [
  {
    index: '02',
    icon: School,
    label: 'Higher Secondary',
    hoverBorder: 'hover:border-[#0F6B75]/45',
    iconWrap: 'bg-[#0F6B75] text-white shadow-[0_8px_18px_-6px_rgba(15,107,117,0.5)]',
    accentText: 'text-[#0F6B75]',
    pill: 'bg-[#ECF6F7] text-[#0F6B75] border border-[#0F6B75]/20',
    scoreBg: 'bg-gradient-to-br from-[#ECF6F7] to-white border-[#0F6B75]/20',
    scoreText: 'text-[#0F6B75]',
    bar: 'bg-gradient-to-r from-[#0F6B75] to-[#2DD4BF]',
  },
  {
    index: '03',
    icon: BookOpen,
    label: 'Secondary Board',
    hoverBorder: 'hover:border-[#9B1C31]/45',
    iconWrap: 'bg-[#9B1C31] text-white shadow-[0_8px_18px_-6px_rgba(155,28,49,0.5)]',
    accentText: 'text-[#9B1C31]',
    pill: 'bg-[#FCF1F3] text-[#9B1C31] border border-[#9B1C31]/20',
    scoreBg: 'bg-gradient-to-br from-[#FCF1F3] to-white border-[#9B1C31]/20',
    scoreText: 'text-[#9B1C31]',
    bar: 'bg-gradient-to-r from-[#9B1C31] to-[#F472B6]',
  },
];

const TRAINING_PILLARS = [
  {
    id: 'anchoring',
    icon: Mic2,
    title: 'Anchoring & Presentation',
    description:
      'Composed script reading, teleprompter cadence, clear camera presence, and confident audience engagement for studio bulletins and hosted events.',
    tone: 'border-[#E8BC4A]/40 bg-[#FEF8E8]/80 text-[#8C6508]',
    iconBg: 'bg-[#0B1E3D] text-[#F4D98A]',
  },
  {
    id: 'reporting',
    icon: Radio,
    title: 'Field Reporting & Coverage',
    description:
      'On-ground reporting coordination, calm delivery under live deadlines, and structured storytelling suited to regional news coverage.',
    tone: 'border-[#9B1C31]/25 bg-[#FCF2F4]/90 text-[#9B1C31]',
    iconBg: 'bg-[#9B1C31] text-white',
  },
  {
    id: 'voiceover',
    icon: AudioLines,
    title: 'Voice-Over & Delivery',
    description:
      'Clear pronunciation, expressive vocal warmth, and balanced pacing across Bengali, English, and Hindi broadcast assignments.',
    tone: 'border-[#0F6B75]/25 bg-[#ECF6F7]/90 text-[#0F6B75]',
    iconBg: 'bg-[#0F6B75] text-white',
  },
];

export function EducationTab() {
  const [studioImgError, setStudioImgError] = useState(false);

  return (
    <div className="tab-panel-enter space-y-12">
      {/* Modern Editorial Hero Banner with subtle Bengali Alpona watermark */}
      <div className="broadcast-hero-bg relative overflow-hidden rounded-xl border border-[#E8BC4A]/25 text-white shadow-[0_18px_42px_-22px_rgba(11,30,61,0.55)]">
        <div
          aria-hidden="true"
          className="ambient-glow pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.2)_0%,transparent_70%)]"
        />
        <div className="accent-bar-tri relative z-10 h-[3.5px] w-full" aria-hidden="true" />

        <div className="relative z-10 flex flex-col justify-between gap-8 p-6 sm:p-8 lg:flex-row lg:items-end lg:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#F4D98A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Academics &amp; Specialized Training</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Education &amp; Anchoring Training
            </h2>
            <p className="mt-2.5 text-sm leading-[1.75] text-[#DCE4F0] sm:text-[15px]">
              Academic foundation in Journalism &amp; Mass Communication paired
              with practical 6-month anchoring and reporting training designed
              for live studio presentation, field work, and voice delivery.
            </p>
          </div>

          {/* Crisp text-only facts summary strip */}
          <div className="grid shrink-0 grid-cols-3 gap-2.5 sm:gap-3 lg:min-w-[360px]">
            <div className="rounded-lg border border-white/15 bg-white/[0.08] px-3 py-3 text-center backdrop-blur-xs">
              <p className="font-display text-lg font-bold leading-none text-[#F4D98A] sm:text-xl">
                BA Hons
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-[#CBD5E1]">
                Running
              </p>
            </div>
            <div className="rounded-lg border border-white/15 bg-white/[0.08] px-3 py-3 text-center backdrop-blur-xs">
              <p className="font-display text-lg font-bold leading-none text-white sm:text-xl">
                6 Mo.
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-[#CBD5E1]">
                Training
              </p>
            </div>
            <div className="rounded-lg border border-white/15 bg-white/[0.08] px-3 py-3 text-center backdrop-blur-xs">
              <p className="font-display text-lg font-bold tabular-nums leading-none text-[#5CC2CE] sm:text-xl">
                77%
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-[#CBD5E1]">
                12th Board
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Specialized Anchoring & Reporting Training Showcase (Prominent & Modern) */}
      <section aria-labelledby="certifications-heading">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-[#9B1C31]">
              Specialized Broadcast Certification
            </p>
            <FocusHeading
              id="certifications-heading"
              className="font-display mt-1 text-2xl font-bold sm:text-3xl"
            >
              Anchoring &amp; Reporting Training
            </FocusHeading>
          </div>
          <span className="text-xs font-medium text-[#475569]">
            Hover or scroll into view for details
          </span>
        </div>

        <div className="space-y-6">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="stagger-card overflow-hidden rounded-xl border border-[#E8BC4A]/40 bg-white shadow-[0_14px_38px_-20px_rgba(11,30,61,0.28)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Compact Professionally Framed Studio Thumbnail */}
                <div className="flex flex-col justify-center bg-[#F4F6FB] p-4 sm:p-5 lg:col-span-4 lg:border-r lg:border-[#E8BC4A]/25">
                  <div className="overflow-hidden rounded-xl border border-[#0B1E3D]/12 bg-white p-1.5 shadow-[0_10px_24px_-14px_rgba(11,30,61,0.28)]">
                    <div className="relative aspect-[16/10] max-h-[172px] w-full overflow-hidden rounded-lg bg-[#0B1E3D]">
                      {!studioImgError ? (
                        <img
                          src={ANCHORING_STUDIO_IMAGE}
                          alt="Television news anchoring studio desk with microphone and scripts"
                          referrerPolicy="no-referrer"
                          onError={() => setStudioImgError(true)}
                          className="ken-burns-slow h-full w-full object-cover object-center"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#0B1E3D] text-[#F4D98A]">
                          <Mic2 className="h-10 w-10 opacity-75" aria-hidden="true" />
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081529]/25 via-transparent to-transparent"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2 px-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1E3D]">
                      <Calendar className="h-3.5 w-3.5 text-[#9B1C31]" aria-hidden="true" />
                      <span>{cert.duration} Program</span>
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                      Studio Track
                    </span>
                  </div>
                </div>

                {/* Right Navy Certification Spotlight */}
                <div className="broadcast-hero-bg relative flex flex-col justify-center overflow-hidden text-white lg:col-span-8">
                  <div
                    aria-hidden="true"
                    className="ambient-glow pointer-events-none absolute -bottom-16 -right-16 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.18)_0%,transparent_70%)]"
                  />
                  <div className="accent-bar-tri relative z-10 h-[3px] w-full lg:hidden" aria-hidden="true" />

                  <ExpandableCard
                    className="relative z-10"
                    header={
                      <div className="flex items-center justify-between gap-4 p-6 sm:p-8">
                        <div className="flex min-w-0 items-center gap-4">
                          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E8BC4A]/50 bg-[#D4A017]/15 text-[#F4D98A] shadow-xs">
                            <Award className="h-6 w-6" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F4D98A]">
                              Certified Training
                            </p>
                            <h3 className="font-display mt-0.5 text-xl font-bold text-white sm:text-2xl">
                              {cert.title} ({cert.duration})
                            </h3>
                          </div>
                        </div>
                        <ChevronDown
                          className="expand-chevron h-5 w-5 shrink-0 text-[#F4D98A]"
                          aria-hidden="true"
                        />
                      </div>
                    }
                    contentClassName="px-6 pb-6 sm:px-8 sm:pb-8"
                  >
                    <div className="space-y-4 border-t border-white/15 pt-5">
                      <p className="text-sm leading-[1.75] text-[#DCE4F0]">
                        Focused practical training covering on-camera news
                        anchoring, field reporting readiness, script phrasing,
                        and confident broadcast presentation.
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.08] px-3.5 py-2 text-xs text-[#DCE4F0]">
                          <span>Institute:</span>
                          <span className="font-semibold text-[#F4D98A]">
                            {cert.institute}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-lg border border-[#E8BC4A]/40 bg-[#D4A017]/15 px-3.5 py-2 text-xs font-semibold tabular-nums text-[#F4D98A]">
                          Duration: {cert.duration}
                        </span>
                      </div>
                    </div>
                  </ExpandableCard>
                </div>
              </div>
            </article>
          ))}

          {/* Three Core Training & Craft Pillars */}
          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
            {TRAINING_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              const delays = [
                '[animation-delay:80ms]',
                '[animation-delay:160ms]',
                '[animation-delay:240ms]',
              ];
              return (
                <article
                  key={pillar.id}
                  className={`stagger-card card-lift overflow-hidden rounded-xl border bg-white shadow-[0_8px_24px_-18px_rgba(11,30,61,0.18)] ${pillar.tone} ${delays[idx] ?? ''}`}
                >
                  <ExpandableCard
                    header={
                      <div className="flex items-center justify-between gap-3 p-5">
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg shadow-xs ${pillar.iconBg}`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <h3 className="font-display text-base font-bold leading-snug text-[#0B1E3D] sm:text-lg">
                            {pillar.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className="expand-chevron h-4 w-4 shrink-0 text-[#475569]"
                          aria-hidden="true"
                        />
                      </div>
                    }
                    contentClassName="px-5 pb-5"
                  >
                    <p className="border-t border-slate-200/80 pt-3.5 text-sm leading-[1.7] text-[#475569]">
                      {pillar.description}
                    </p>
                  </ExpandableCard>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="gold-rule-center h-[1px] w-full" />

      {/* Modern Bento Academic Qualifications Section */}
      <section aria-labelledby="academics-heading">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-[#0F6B75]">
              Academic Background
            </p>
            <FocusHeading
              id="academics-heading"
              className="font-display mt-1 text-2xl font-bold sm:text-3xl"
            >
              Academic Qualifications
            </FocusHeading>
          </div>
          <span className="text-xs font-medium text-[#475569]">
            Hover or scroll into view for details
          </span>
        </div>

        <div className="space-y-5">
          {/* Featured Current Degree Card (Full-width sleek navy glass card) */}
          {EDUCATION_LIST.slice(0, 1).map((degree) => (
            <article
              key={degree.id}
              className="stagger-card broadcast-hero-bg group relative overflow-hidden rounded-2xl border border-[#E8BC4A]/30 text-white shadow-[0_18px_42px_-20px_rgba(11,30,61,0.5)]"
            >
              <div
                aria-hidden="true"
                className="ambient-glow pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.22)_0%,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 left-10 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#D4A017] via-[#FDE047] to-[#38BDF8]"
              />

              <ExpandableCard
                className="relative z-10"
                header={
                  <div className="flex items-center justify-between gap-4 p-6 sm:p-8">
                    <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                      <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#F4D98A]/45 bg-[#D4A017]/15 text-[#F4D98A] shadow-[0_8px_20px_-6px_rgba(212,160,23,0.45)] sm:h-14 sm:w-14">
                        <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-display text-xs font-bold tabular-nums tracking-[0.1em] text-[#F4D98A]">
                            01
                          </span>
                          <span className="h-1 w-1 rounded-full bg-[#F4D98A]/60" aria-hidden="true" />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7DD3FC]">
                            Current Degree
                          </span>
                        </div>
                        <h3 className="font-display mt-1 text-xl font-bold leading-snug text-white sm:text-2xl">
                          {degree.qualification}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown
                      className="expand-chevron h-5 w-5 shrink-0 text-[#F4D98A]"
                      aria-hidden="true"
                    />
                  </div>
                }
                contentClassName="px-6 pb-6 sm:px-8 sm:pb-8"
              >
                <div className="grid grid-cols-1 gap-3 border-t border-white/15 pt-5 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3.5 backdrop-blur-xs">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#94A3B8]">
                      University
                    </span>
                    <p className="mt-1 text-sm font-bold text-white">
                      {degree.institution}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#F4D98A]/30 bg-[#D4A017]/12 px-4 py-3.5 backdrop-blur-xs">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F4D98A]/90">
                      Status
                    </span>
                    <p className="mt-1 text-sm font-bold text-[#F4D98A]">
                      {degree.statusOrYear}
                    </p>
                  </div>

                  {degree.note && (
                    <div className="rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3.5 backdrop-blur-xs">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#7DD3FC]">
                        Prior Study
                      </span>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-[#DCE4F0]">
                        {degree.note.replace(/^Prior 1st Year:\s*/i, '')}
                      </p>
                    </div>
                  )}
                </div>
              </ExpandableCard>
            </article>
          ))}

          {/* Modern 2-Column Side-by-Side Board Cards */}
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
            {EDUCATION_LIST.slice(1).map((edu, idx) => {
              const style = SCHOOL_CARD_STYLES[idx % SCHOOL_CARD_STYLES.length];
              const Icon = style.icon;
              const delays = ['[animation-delay:120ms]', '[animation-delay:200ms]'];
              return (
                <article
                  key={edu.id}
                  className={`stagger-card card-lift group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_30px_-18px_rgba(11,30,61,0.18)] ${style.hoverBorder} ${delays[idx] ?? ''}`}
                >
                  <div className={`h-[3px] w-full ${style.bar}`} aria-hidden="true" />
                  <ExpandableCard
                    header={
                      <div className="flex items-center justify-between gap-4 p-6">
                        <div className="flex min-w-0 items-center gap-4">
                          <span
                            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${style.iconWrap}`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-display text-xs font-bold tabular-nums tracking-[0.08em] ${style.accentText}`}
                              >
                                {style.index}
                              </span>
                              <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
                              <span
                                className={`text-[11px] font-semibold uppercase tracking-[0.08em] ${style.accentText}`}
                              >
                                {style.label}
                              </span>
                            </div>
                            <h3 className="font-display mt-0.5 text-lg font-bold leading-snug text-[#0B1E3D] sm:text-xl">
                              {edu.qualification}
                            </h3>
                          </div>
                        </div>
                        <ChevronDown
                          className="expand-chevron h-5 w-5 shrink-0 text-[#475569]"
                          aria-hidden="true"
                        />
                      </div>
                    }
                    contentClassName="px-6 pb-6"
                  >
                    <div className="flex items-end justify-between gap-4 border-t border-slate-100 pt-5">
                      <div className="min-w-0 space-y-3">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                            Institution
                          </span>
                          <p className="mt-0.5 text-[15px] font-bold text-[#0B1E3D]">
                            {edu.institution}
                          </p>
                        </div>
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${style.pill}`}
                        >
                          {edu.statusOrYear}
                        </span>
                      </div>

                      {edu.result && (
                        <div
                          className={`shrink-0 rounded-2xl border px-4 py-3 text-center shadow-xs ${style.scoreBg}`}
                        >
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#475569]">
                            Score
                          </span>
                          <span
                            className={`font-display block text-3xl font-bold leading-none tabular-nums ${style.scoreText}`}
                          >
                            {edu.result}
                          </span>
                        </div>
                      )}
                    </div>
                  </ExpandableCard>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
