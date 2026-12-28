import { type ReactNode, useEffect, useRef, useState } from 'react';

interface ExpandableCardProps {
  header: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

/**
 * Shows only the crisp headline by default.
 * - On desktop (mouse pointer): smoothly expands the description on hover / focus.
 * - On mobile (touch screen): automatically expands when scrolled into the middle
 *   of the phone screen, and collapses again when scrolled out. Tapping also toggles.
 */
export function ExpandableCard({
  header,
  children,
  className = '',
  contentClassName = '',
}: ExpandableCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inCenter, setInCenter] = useState(false);
  const [manualToggle, setManualToggle] = useState<boolean | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)');
    const sync = () => setIsTouchDevice(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!isTouchDevice) {
      setInCenter(false);
      return undefined;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInCenter(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInCenter(entry.isIntersecting);
          if (!entry.isIntersecting) {
            setManualToggle(null);
          }
        }
      },
      {
        // Trigger strictly in the middle band of the phone viewport
        rootMargin: '-28% 0px -28% 0px',
        threshold: 0.12,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isTouchDevice]);

  const expanded = isTouchDevice ? (manualToggle ?? inCenter) : false;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isTouchDevice) return;
    // Allow interactive links/buttons inside expanded content to work normally
    if ((e.target as HTMLElement).closest('a, button')) return;
    setManualToggle((prev) => (prev === null ? !inCenter : !prev));
  };

  return (
    <div
      ref={ref}
      data-expanded={expanded ? 'true' : 'false'}
      onClick={handleClick}
      className={`expand-card ${isTouchDevice ? 'cursor-pointer' : ''} ${className}`}
    >
      {header}
      <div className="expand-drawer">
        <div className="expand-drawer-inner">
          <div className={contentClassName}>{children}</div>
        </div>
      </div>
    </div>
  );
}
