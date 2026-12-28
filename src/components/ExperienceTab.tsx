import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  CAMERA_SUITE_IMAGE,
  EXPERIENCE_LIST,
  type ExperienceFilter,
} from '../data/portfolioData';
import { ExpandableCard } from './ExpandableCard';

const ORG_THEMES = [
  {
    monogram: 'D24',
    topBar: 'bg-[#0F6B75]',
    crestBg: 'bg-[#0F6B75] text-white',
    indexColor: 'text-[#0F6B75]',
    focusColor: 'text-[#0F6B75]',
    bulletColor: 'bg-[#0F6B75]',
    hoverBorder: 'hover:border-[#0F6B75]/45',
  },
  {
    monogram: 'ANB',
    topBar: 'bg-[#9B1C31]',
    crestBg: 'bg-[#9B1C31] text-white',
    indexColor: 'text-[#9B1C31]',
    focusColor: 'text-[#9B1C31]',
    bulletColor: 'bg-[#9B1C31]',
    hoverBorder: 'hover:border-[#9B1C31]/45',
  },
  {
    monogram: 'SGN',
    topBar: 'bg-[#0B1E3D]',
    crestBg: 'bg-[#0B1E3D] text-[#F1D37E]',
    indexColor: 'text-[#B38612]',
    focusColor: 'text-[#8C6508]',
    bulletColor: 'bg-[#D4A017]',
    hoverBorder: 'hover:border-[#D4A017]/60',
  },
];

const FILTERS: Array<{ id: ExperienceFilter; label: string }> = [
  { id: 'all', label: 'All Assignments' },
  { id: 'anchoring', label: 'Anchoring' },
  { id: 'field', label: 'Field Work' },
  { id: 'voiceover', label: 'Voice-Over' },
];

export function ExperienceTab() {
  const [filter, setFilter] = useState<ExperienceFilter>('all');
  const [bannerError, setBannerError] = useState(false);

  const visibleEntries =
    filter === 'all'
      ? EXPERIENCE_LIST
      : EXPERIENCE_LIST.filter((entry) => entry.categories.includes(filter));

  return (
    <div className="tab-panel-enter space-y-8">
      {/* Editorial Header Banner with Broadcast Camera Photography */}
      <div className="relative overflow-hidden rounded-sm border border-[#0B1E3D]/15 bg-[#0B1E3D] text-white">
        {!bannerError && (
          <img
            src={CAMERA_SUITE_IMAGE}
            alt="Professional broadcast television camera inside a newsroom control suite"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="ken-burns-slow absolute inset-0 h-full w-full object-cover opacity-35"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#091830]/95 via-[#0B1E3D]/80 to-[#0B1E3D]/55"
        />
        <div className="accent-bar-tri relative z-10 h-[3px] w-full" aria-hidden="true" />
        <div className="relative z-10 flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-end lg:p-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-[#E8BC4A]">
              Broadcast &amp; Media Record
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
              Professional Experience
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-[1.7] text-[#DCE4F0]">
              Assignments spanning voice-over delivery, studio anchoring, and
              on-ground field reporting across regional news platforms.
            </p>
          </div>

          {/* Interactive Discipline Filter Controls */}
          <div
            role="group"
            aria-label="Filter experience by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-sm border border-white/15 bg-[#081529]/75 p-1 backdrop-blur-xs"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-sm px-3 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8BC4A] ${
                    isActive
                      ? 'bg-[#D4A017] text-[#0B1E3D]'
                      : 'text-[#DCE4F0] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {visibleEntries.map((entry) => {
          const originalIdx = EXPERIENCE_LIST.findIndex((e) => e.id === entry.id);
          const theme = ORG_THEMES[originalIdx % ORG_THEMES.length];
          return (
            <article
              key={`${filter}-${entry.id}`}
              className={`stagger-card card-lift overflow-hidden rounded-sm border border-slate-200/90 bg-white ${theme.hoverBorder}`}
            >
              <div className={`h-[3px] w-full ${theme.topBar}`} aria-hidden="true" />
              <ExpandableCard
                header={
                  <div className="flex items-start justify-between gap-4 p-6 sm:items-center sm:p-7">
                    <div className="flex min-w-0 items-start gap-4 sm:items-center">
                      <div
                        aria-hidden="true"
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-sm text-xs font-bold tracking-[0.08em] shadow-xs ${theme.crestBg}`}
                      >
                        {theme.monogram}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                          <span
                            className={`text-[11px] font-bold tabular-nums tracking-[0.1em] ${theme.indexColor}`}
                          >
                            Assignment {entry.index}
                          </span>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs font-semibold text-[#475569]">
                            {entry.role}
                          </span>
                        </div>
                        <h3 className="font-display mt-0.5 text-xl font-bold leading-snug text-[#0B1E3D]">
                          {entry.organization}
                        </h3>
                      </div>
                    </div>
                    <ChevronDown
                      className="expand-chevron mt-2 h-5 w-5 shrink-0 text-[#475569] sm:mt-0"
                      aria-hidden="true"
                    />
                  </div>
                }
                contentClassName="px-6 pb-6 sm:px-7 sm:pb-7"
              >
                <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.08em] ${theme.focusColor}`}
                    >
                      Focus Area
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#0B1E3D]">
                      {entry.focus}
                    </p>
                  </div>

                  <div className="lg:col-span-8 lg:border-l lg:border-slate-100 lg:pl-8">
                    <p className="text-[15px] leading-[1.72] text-[#475569]">
                      {entry.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {entry.responsibilities.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#475569]"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-[2px] w-3.5 shrink-0 ${theme.bulletColor}`}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ExpandableCard>
            </article>
          );
        })}
      </div>
    </div>
  );
}
