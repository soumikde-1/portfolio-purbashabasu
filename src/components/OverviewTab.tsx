import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  ChevronDown,
  Expand,
  ExternalLink,
  GraduationCap,
  MapPin,
  Mic2,
  Radio,
  Search,
} from 'lucide-react';
import {
  GOOGLE_SEARCH_QUERY,
  GOOGLE_SEARCH_URL,
  MEDIA_GALLERY,
  MEDIA_TRACKS,
  PROFILE,
  SNAPSHOT_ITEMS,
  SOCIAL_LINKS,
  type SocialLink,
  type TabId,
} from '../data/portfolioData';
import { MediaLightbox } from './MediaLightbox';
import { SoftReveal } from './SoftReveal';
import { FocusHeading } from './FocusHeading';
import { ExpandableCard } from './ExpandableCard';
import { KolkaSideRosette, LotusToranArch } from './AlponaOrnaments';
import {
  FacebookIcon,
  GoogleGIcon,
  InstagramIcon,
  LinkedInIcon,
} from './SocialIcons';

interface OverviewTabProps {
  onSelectTab: (tab: TabId) => void;
}

const SOCIAL_CARD_META: Record<
  SocialLink['id'],
  {
    icon: typeof InstagramIcon;
    badge: string;
    hoverBorder: string;
    accentGlow: string;
  }
> = {
  instagram: {
    icon: InstagramIcon,
    badge: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_6px_14px_-4px_rgba(221,42,123,0.55)]',
    hoverBorder: 'hover:border-[#DD2A7B]/45',
    accentGlow: 'group-hover:bg-[#DD2A7B]',
  },
  facebook: {
    icon: FacebookIcon,
    badge: 'bg-[#1877F2] text-white shadow-[0_6px_14px_-4px_rgba(24,119,242,0.55)]',
    hoverBorder: 'hover:border-[#1877F2]/45',
    accentGlow: 'group-hover:bg-[#1877F2]',
  },
  linkedin: {
    icon: LinkedInIcon,
    badge: 'bg-[#0A66C2] text-white shadow-[0_6px_14px_-4px_rgba(10,102,194,0.55)]',
    hoverBorder: 'hover:border-[#0A66C2]/45',
    accentGlow: 'group-hover:bg-[#0A66C2]',
  },
};

const TRACK_STYLES = [
  {
    icon: Mic2,
    topBar: 'bg-[#0B1E3D]',
    iconWrap: 'bg-[#0B1E3D] text-[#F1D37E]',
    numberColor: 'text-[#0B1E3D]',
    hoverBorder: 'hover:border-[#0B1E3D]/45',
    targetTab: 'experience' as TabId,
    ctaLabel: 'See Broadcast Work',
    ctaColor: 'text-[#0B1E3D]',
    delay: '[animation-delay:80ms]',
  },
  {
    icon: Radio,
    topBar: 'bg-[#9B1C31]',
    iconWrap: 'bg-[#9B1C31] text-white',
    numberColor: 'text-[#9B1C31]',
    hoverBorder: 'hover:border-[#9B1C31]/45',
    targetTab: 'experience' as TabId,
    ctaLabel: 'See Field Work',
    ctaColor: 'text-[#9B1C31]',
    delay: '[animation-delay:160ms]',
  },
  {
    icon: AudioLines,
    topBar: 'bg-[#0F6B75]',
    iconWrap: 'bg-[#0F6B75] text-white',
    numberColor: 'text-[#0F6B75]',
    hoverBorder: 'hover:border-[#0F6B75]/45',
    targetTab: 'capabilities' as TabId,
    ctaLabel: 'See Strengths',
    ctaColor: 'text-[#0F6B75]',
    delay: '[animation-delay:240ms]',
  },
];

const SNAPSHOT_STYLES = [
  {
    surface: 'border-slate-200/90 bg-white',
    accentLine: 'bg-[#0F6B75]',
    labelColor: 'text-[#0F6B75]',
    valueColor: 'text-[#0B1E3D]',
    detailColor: 'text-[#475569]',
  },
  {
    surface: 'border-[#E8BC4A]/45 bg-[#FEF8E8]',
    accentLine: 'bg-[#D4A017]',
    labelColor: 'text-[#8C6508]',
    valueColor: 'text-[#0B1E3D]',
    detailColor: 'text-[#475569]',
  },
  {
    surface: 'border-[#9B1C31]/20 bg-[#FCF2F4]',
    accentLine: 'bg-[#9B1C31]',
    labelColor: 'text-[#881629]',
    valueColor: 'text-[#0B1E3D]',
    detailColor: 'text-[#475569]',
  },
  {
    surface: 'border-[#0B1E3D] bg-[#0B1E3D]',
    accentLine: 'bg-[#E8BC4A]',
    labelColor: 'text-[#F1D37E]',
    valueColor: 'text-white',
    detailColor: 'text-[#CBD5E1]',
  },
];

export function OverviewTab({ onSelectTab }: OverviewTabProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="tab-panel-enter space-y-12">
      {/* Executive Summary & Career Objective */}
      <section aria-labelledby="overview-summary-heading">
        <div className="overflow-hidden rounded-2xl border border-[#E8BC4A]/35 bg-white shadow-[0_14px_38px_-18px_rgba(11,30,61,0.2)]">
          <div className="accent-bar-tri h-[3px] w-full" aria-hidden="true" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative overflow-hidden bg-[linear-gradient(135deg,#FFFDF7_0%,#F6F2EA_48%,#EDF3FA_100%)] p-6 sm:p-8 lg:col-span-8 lg:p-10">
              {/* Soft warm gold & cool sky ambient washes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(232,188,74,0.18)_0%,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-12 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(15,107,117,0.12)_0%,transparent_70%)]"
              />
              {/* Subtle oversized editorial quote watermark */}
              <span
                aria-hidden="true"
                className="font-display pointer-events-none absolute right-5 top-14 select-none text-[130px] leading-none text-[#0B1E3D]/[0.05] sm:right-8 sm:top-10 sm:text-[160px]"
              >
                &ldquo;
              </span>

              <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-[#0B1E3D]/10 pb-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#9B1C31]">
                    Executive Summary
                  </p>
                  <FocusHeading
                    id="overview-summary-heading"
                    className="font-display mt-1.5 text-2xl font-bold sm:text-3xl"
                  >
                    Career Objective
                  </FocusHeading>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectTab('experience')}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-[#0F6B75] transition-colors hover:text-[#0B1E3D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E3D]"
                >
                  <span>View Broadcast Experience</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <p className="relative z-10 mt-6 border-l-2 border-[#D4A017]/80 pl-5 text-[15px] leading-[1.85] text-[#0B1E3D] sm:text-base">
                {PROFILE.objective}
              </p>
            </div>

            {/* Deep navy academic & base highlight panel */}
            <aside className="broadcast-hero-bg flex flex-col justify-between p-6 text-white sm:p-8 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.08em] text-[#E8BC4A]">
                  Academic Track
                </p>
                <div className="mt-4 flex items-start gap-3">
                  <GraduationCap
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E8BC4A]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-lg font-semibold leading-snug text-white">
                      BA Honours
                    </p>
                    <p className="mt-0.5 text-sm text-[#DCE4F0]">
                      Journalism &amp; Mass Communication
                    </p>
                    <p className="mt-1 text-xs text-[#F1D37E]">
                      Calcutta University · Currently Running
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/15 pt-5">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5CC2CE]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#CBD5E1]">
                    Based in{' '}
                    <span className="font-semibold text-white">
                      Kolkata, West Bengal
                    </span>{' '}
                    · Permanent hometown{' '}
                    <span className="font-semibold text-white">Siliguri</span>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Core Media Tracks with News Media Photography */}
      <section aria-labelledby="core-tracks-heading">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
          <FocusHeading
            id="core-tracks-heading"
            className="font-display text-2xl font-bold"
          >
            Core Media Tracks
          </FocusHeading>
          <span className="text-xs font-medium text-[#475569]">
            Hover or scroll into view for details
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
          {MEDIA_TRACKS.map((track, idx) => {
            const style = TRACK_STYLES[idx % TRACK_STYLES.length];
            const Icon = style.icon;
            const imgKey = `track-${track.number}`;
            const imgBroken = Boolean(failedImages[imgKey]);
            return (
              <article
                key={track.number}
                className={`stagger-card card-lift group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_28px_-18px_rgba(11,30,61,0.2)] ${style.hoverBorder} ${style.delay}`}
              >
                <ExpandableCard
                  header={
                    <>
                      <div className={`h-[3px] w-full ${style.topBar}`} aria-hidden="true" />

                      {/* Track news media photo */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1E3D]">
                        {!imgBroken ? (
                          <img
                            src={track.image}
                            alt={track.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(imgKey)}
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1E3D] to-[#173A70] text-[#F1D37E]">
                            <Icon className="h-10 w-10 opacity-70" aria-hidden="true" />
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1E3D]/70 via-[#0B1E3D]/15 to-transparent"
                        />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                          <span
                            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg shadow-sm ${style.iconWrap}`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-display text-sm font-bold tabular-nums tracking-[0.08em] text-[#F4D98A]">
                            {track.number}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 px-6 py-5">
                        <h3 className="font-display text-xl font-bold leading-snug text-[#0B1E3D]">
                          {track.title}
                        </h3>
                        <ChevronDown
                          className="expand-chevron h-4 w-4 shrink-0 text-[#475569]"
                          aria-hidden="true"
                        />
                      </div>
                    </>
                  }
                  contentClassName="px-6 pb-6"
                >
                  <p className="border-t border-slate-100 pt-4 text-sm leading-[1.72] text-[#475569]">
                    {track.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectTab(style.targetTab)}
                    className={`mt-5 inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-semibold transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E3D] ${style.ctaColor}`}
                  >
                    <span>{style.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </ExpandableCard>
              </article>
            );
          })}
        </div>
      </section>

      {/* Text-only Snapshot Grid */}
      <SoftReveal>
        <section aria-labelledby="snapshot-heading">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <FocusHeading
              id="snapshot-heading"
              className="font-display text-2xl font-bold"
            >
              Profile Snapshot
            </FocusHeading>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SNAPSHOT_ITEMS.map((item, idx) => {
              const theme = SNAPSHOT_STYLES[idx % SNAPSHOT_STYLES.length];
              return (
                <div
                  key={item.label}
                  className={`card-lift flex flex-col justify-between overflow-hidden rounded-2xl border p-5 shadow-[0_8px_24px_-18px_rgba(11,30,61,0.18)] sm:p-6 ${theme.surface}`}
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className={`mb-3 block h-[2px] w-8 ${theme.accentLine}`}
                    />
                    <span className={`text-xs font-semibold ${theme.labelColor}`}>
                      {item.label}
                    </span>
                  </div>
                  <div className="mt-4">
                    <p
                      className={`text-[15px] font-bold leading-snug ${theme.valueColor}`}
                    >
                      {item.value}
                    </p>
                    {item.detail && (
                      <p className={`mt-1 text-xs ${theme.detailColor}`}>
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </SoftReveal>

      {/* Interactive News & Broadcast Gallery with Lightbox */}
      <SoftReveal>
        <section aria-labelledby="broadcast-gallery-heading">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#0F6B75]">
                Editorial Showcase
              </p>
              <FocusHeading
                id="broadcast-gallery-heading"
                className="font-display mt-1 text-2xl font-bold"
              >
                News &amp; Broadcast Gallery
              </FocusHeading>
            </div>
            <span className="text-xs font-medium text-[#475569]">
              Select any photograph to view full size
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {MEDIA_GALLERY.map((item, idx) => {
              const isWide = idx === 0 || idx === 3;
              const imgBroken = Boolean(failedImages[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-[#0B1E3D] text-left shadow-[0_10px_28px_-18px_rgba(11,30,61,0.24)] transition-all duration-500 hover:border-[#D4A017]/50 hover:shadow-[0_22px_46px_-18px_rgba(11,30,61,0.36)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E3D] ${
                    isWide
                      ? 'aspect-[16/9] md:col-span-7'
                      : 'aspect-[4/3] md:col-span-5 md:aspect-auto md:min-h-[240px]'
                  } cursor-pointer`}
                >
                  {!imgBroken ? (
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(item.id)}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0B1E3D] to-[#133262] p-6 text-white">
                      <span className="font-display text-lg font-semibold">
                        {item.title}
                      </span>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081529]/90 via-[#081529]/25 to-transparent transition-opacity duration-300"
                  />

                  <div className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 scale-95 items-center justify-center rounded-full border border-white/25 bg-[#0B1E3D]/65 text-white opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                    <p className="text-[11px] font-semibold tracking-[0.08em] text-[#F1D37E]">
                      {item.category}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-bold leading-snug text-white sm:text-xl">
                      {item.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </SoftReveal>

      {/* Compact & Modern Social Profiles Strip (Overview page only) */}
      <SoftReveal>
        <section aria-labelledby="overview-social-heading">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <FocusHeading
              id="overview-social-heading"
              className="font-display text-xl font-bold sm:text-2xl"
            >
              Connect Online
            </FocusHeading>
            <span className="text-xs font-medium text-[#475569]">
              Official profiles
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {SOCIAL_LINKS.map((social) => {
              const meta = SOCIAL_CARD_META[social.id];
              const Icon = meta.icon;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-[0_4px_16px_-12px_rgba(11,30,61,0.18)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(11,30,61,0.28)] ${meta.hoverBorder} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E3D]`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-250 group-hover:scale-105 ${meta.badge}`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold leading-tight text-[#0B1E3D]">
                        {social.label}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] font-medium text-[#475569]">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3F5FA] text-[#475569] transition-all duration-250 group-hover:text-white ${meta.accentGlow}`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </SoftReveal>

      {/* Warm Editorial Find on Google Card with Hanging Lotus Toran & Side Kolka Rosette */}
      <SoftReveal>
        <section
          aria-labelledby="overview-google-heading"
          className="mx-auto max-w-3xl"
        >
          <div className="google-editorial-surface relative overflow-hidden rounded-2xl border border-[#D4A017]/40 shadow-[0_14px_38px_-18px_rgba(11,30,61,0.22)] transition-shadow duration-300 hover:shadow-[0_20px_46px_-18px_rgba(155,28,49,0.24)]">
            {/* Subtle top tricolor accent hairline */}
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-55% to-[#34A853]"
            />

            {/* 1. Top-center hanging Padma (Lotus) toran arch — pendulum sway */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[3px] w-56 -translate-x-1/2 sm:w-64"
            >
              <div className="alpona-toran-sway">
                <LotusToranArch tone="editorial" className="w-full" />
              </div>
            </div>

            {/* 2. Left-center Kolka paisley side rosette — organic bloom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 h-32 w-[4.5rem] -translate-y-1/2 sm:h-36 sm:w-20"
            >
              <div className="alpona-kolka-bloom h-full w-full">
                <KolkaSideRosette tone="editorial" className="h-full w-full" />
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-start justify-between gap-4 px-5 pb-5 pt-7 sm:flex-row sm:items-center sm:px-7 sm:pb-6 sm:pt-7">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#D4A017]/30 bg-white shadow-[0_8px_20px_-8px_rgba(11,30,61,0.18)]">
                  <GoogleGIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#9B1C31]">
                    Public Profile Lookup
                  </p>
                  <h3
                    id="overview-google-heading"
                    className="font-display text-xl font-bold leading-tight text-[#0B1E3D]"
                  >
                    Find on{' '}
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                  </h3>
                </div>
              </div>

              <a
                href={GOOGLE_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen group flex w-full shrink-0 items-center justify-between gap-3 rounded-full border border-[#0B1E3D]/15 bg-white px-4 py-2.5 text-sm shadow-[0_8px_22px_-10px_rgba(11,30,61,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4A017] hover:shadow-[0_12px_28px_-10px_rgba(212,160,23,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E3D] sm:w-auto sm:min-w-[270px]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Search className="h-4 w-4 shrink-0 text-[#4285F4]" aria-hidden="true" />
                  <span className="truncate text-[13px] font-semibold text-[#0B1E3D]">
                    {GOOGLE_SEARCH_QUERY}
                  </span>
                </span>
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B1E3D] text-[#F4D98A] transition-all duration-300 group-hover:bg-[#9B1C31] group-hover:text-white">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </SoftReveal>

      <MediaLightbox
        items={MEDIA_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
