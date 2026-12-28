import { useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { BroadcastRibbon } from './components/BroadcastRibbon';
import { OverviewTab } from './components/OverviewTab';
import { ExperienceTab } from './components/ExperienceTab';
import { EducationTab } from './components/EducationTab';
import { CapabilitiesTab } from './components/CapabilitiesTab';
import { ContactTab } from './components/ContactTab';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { NAV_TABS, type TabId } from './data/portfolioData';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [focusFormNonce, setFocusFormNonce] = useState(0);
  const contentTopRef = useRef<HTMLDivElement>(null);

  const handleSelectTab = (
    tab: TabId,
    options?: { focusForm?: boolean }
  ) => {
    setActiveTab(tab);

    if (options?.focusForm) {
      setFocusFormNonce((n) => n + 1);
    }

    // Smoothly bring tab content into view on navigation click
    const el = contentTopRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < 0 || rect.top > window.innerHeight * 0.55 || options?.focusForm) {
        const y = window.scrollY + rect.top - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F5FA] text-[#0B1E3D]">
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

      <HeroBanner onSelectTab={handleSelectTab} />

      <BroadcastRibbon />

      {/* Non-sticky mobile/tablet quick tab rail (keeps sticky header <= 64px) */}
      <div className="border-b border-slate-200 bg-white lg:hidden">
        <div
          role="tablist"
          aria-label="Section tabs"
          className="no-scrollbar mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-4 sm:px-6"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectTab(tab.id)}
                className={`relative min-h-[46px] shrink-0 cursor-pointer whitespace-nowrap py-3 text-[13px] transition-colors ${
                  isActive
                    ? 'font-semibold text-[#0B1E3D]'
                    : 'font-medium text-[#475569] hover:text-[#0B1E3D]'
                }`}
              >
                {tab.shortLabel}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#D4A017] to-[#9B1C31] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div ref={contentTopRef} className="scroll-mt-20">
          <div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-label={NAV_TABS.find((t) => t.id === activeTab)?.label}
          >
            {activeTab === 'overview' && (
              <OverviewTab onSelectTab={handleSelectTab} />
            )}
            {activeTab === 'experience' && <ExperienceTab />}
            {activeTab === 'education' && <EducationTab />}
            {activeTab === 'capabilities' && <CapabilitiesTab />}
            {activeTab === 'contact' && (
              <ContactTab focusFormNonce={focusFormNonce} />
            )}
          </div>
        </div>
      </main>

      <Footer activeTab={activeTab} onSelectTab={handleSelectTab} />

      <BackToTop />
    </div>
  );
}
