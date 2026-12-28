import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaGalleryItem } from '../data/portfolioData';

interface MediaLightboxProps {
  items: MediaGalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: MediaLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return undefined;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061121]/92 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="lightbox-enter relative w-full max-w-4xl overflow-hidden rounded-sm border border-white/15 bg-[#0B1E3D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="accent-bar-tri h-[3px] w-full" aria-hidden="true" />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="absolute right-3 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0B1E3D]/80 text-white transition-colors hover:bg-[#9B1C31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image frame */}
        <div className="relative aspect-[16/10] w-full bg-[#061121]">
          <img
            src={current.image}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0B1E3D]/75 text-white transition-colors hover:bg-[#D4A017] hover:text-[#0B1E3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0B1E3D]/75 text-white transition-colors hover:bg-[#D4A017] hover:text-[#0B1E3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption bar */}
        <div className="flex flex-col justify-between gap-2 px-6 py-5 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-[#E8BC4A]">
              {current.category}
            </p>
            <h3 className="font-display mt-0.5 text-xl font-bold text-white">
              {current.title}
            </h3>
            <p className="mt-1 text-sm text-[#CBD5E1]">{current.caption}</p>
          </div>
          <span className="shrink-0 text-xs font-semibold tabular-nums text-[#CBD5E1]">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
