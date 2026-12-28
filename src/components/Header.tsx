import { useEffect, useState } from 'react';
import { NAV_TABS, PROFILE, type TabId } from '../data/portfolioData';
import { MorphingBrand } from './MorphingBrand';
import { HeaderAlponaLayer } from './HeaderAlponaLayer';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId, options?: { focusForm?: boolean }) => void;
}

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (tab: TabId, focusForm = false) => {
    onSelectTab(tab, { focusForm });
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-300 ease-out ${
        scrolled
          ? 'header-two-tone-scrolled border-[#C8A85B]/45 shadow-[0_8px_28px_-14px_rgba(11,30,61,0.22)]'
          : 'header-two-tone border-[#C8A85B]/30 shadow-[0_2px_14px_-6px_rgba(11,30,61,0.1)]'
      }`}
    >
      {/* 20 distinct animated Bengali Alpona motifs across the header backdrop */}
      <HeaderAlponaLayer />

      <div aria-hidden="true" className="accent-bar-editorial relative z-10 h-[2px] w-full" />
      <div className="relative z-10 mx-auto flex h-[64px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-5 lg:px-8">
        {/* Zone 1: Brand wordmark smoothly cross-fading across 20 curated fonts, colors & designs */}
        <button
          type="button"
          onClick={() => handleNavClick('overview')}
          className="flex shrink-0 cursor-pointer items-center whitespace-nowrap transition-transform duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1E3D]"
          aria-label="Purbasha Basu — Return to Overview"
        >
          <MorphingBrand text={PROFILE.signatureName} />
        </button>

        {/* Zone 2: Primary navigation tabs (desktop) */}
        <nav
          aria-label="Portfolio sections"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(tab.id)}
                className={`group relative shrink-0 cursor-pointer whitespace-nowrap py-5 text-[13px] transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E3D] ${
                  isActive
                    ? 'font-semibold text-[#0B1E3D]'
                    : 'font-medium text-[#475569] hover:text-[#0B1E3D]'
                }`}
              >
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2.5px] origin-center bg-gradient-to-r from-[#D4A017] to-[#9B1C31] transition-all duration-300 ease-out ${
                    isActive
                      ? 'scale-x-100 opacity-100'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-55'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Editorial Portfolio masthead label (right side) */}
        <div className="flex shrink-0 items-center gap-3.5">
          <button
            type="button"
            onClick={() => handleNavClick('contact', true)}
            className="btn-sheen hidden shrink-0 cursor-pointer whitespace-nowrap rounded-sm bg-[#0B1E3D] px-3.5 py-2 text-[12px] font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#9B1C31] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E3D] xl:inline-flex"
          >
            Book Inquiry
          </button>

          <span
            aria-hidden="true"
            className="hidden h-5 w-[1px] bg-gradient-to-b from-transparent via-[#0B1E3D]/30 to-transparent xl:block"
          />

          <div className="flex shrink-0 select-none flex-col items-end leading-none">
            <span
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              className="whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.22em] text-[#0B1E3D] sm:text-[13px] sm:tracking-[0.26em]"
            >
              Portfolio
            </span>
            <span
              aria-hidden="true"
              className="mt-1.5 h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#D4A017] to-[#9B1C31]"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
