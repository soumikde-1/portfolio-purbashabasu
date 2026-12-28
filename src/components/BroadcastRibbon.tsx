import { Info } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/portfolioData';

export function BroadcastRibbon() {
  return (
    <div
      aria-label="Portfolio information ticker"
      className="relative flex items-stretch overflow-hidden border-b border-white/15 shadow-[0_6px_22px_-10px_rgba(15,23,42,0.55)] ticker-red-blue-bg text-white"
    >
      {/* Anchored Information Label */}
      <div className="relative z-20 flex shrink-0 items-center gap-2 border-r border-white/25 bg-[#7F1D1D] px-3.5 py-2.5 text-[11px] font-bold tracking-[0.12em] text-white sm:px-5 sm:text-xs">
        <Info className="h-3.5 w-3.5 shrink-0 text-white" aria-hidden="true" />
        <span className="whitespace-nowrap">Information</span>
      </div>

      {/* Continuously running right-to-left ticker (never pauses) */}
      <div className="ticker-edge-mask relative flex flex-1 items-center overflow-hidden">
        <div className="marquee-track items-center py-2.5">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              aria-hidden={copyIdx === 1}
              className="flex shrink-0 items-center"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${copyIdx}-${item}`}
                  className="inline-flex shrink-0 items-center whitespace-nowrap text-xs font-semibold tracking-[0.04em] text-white sm:text-[13px]"
                >
                  <span className="px-5">{item}</span>
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/80"
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
