import { type ReactNode, useEffect, useRef, useState } from 'react';

interface FocusHeadingProps {
  id?: string;
  as?: 'h2' | 'h3';
  className?: string;
  children: ReactNode;
}

/**
 * Smoothly shifts heading color toward a vivid broadcast crimson accent
 * with a gentle golden hairline underline while it sits in front of the viewer.
 */
export function FocusHeading({
  id,
  as = 'h2',
  className = '',
  children,
}: FocusHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inFocus, setInFocus] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInFocus(entry.isIntersecting);
        }
      },
      {
        rootMargin: '-18% 0px -28% 0px',
        threshold: 0.2,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Tag = as;

  return (
    <div ref={ref} className="inline-block">
      <Tag
        id={id}
        className={`focus-heading-text ${inFocus ? 'is-in-focus' : ''} ${className}`}
      >
        {children}
      </Tag>
      <span
        aria-hidden="true"
        className={`focus-heading-underline mt-1.5 block h-[2px] w-14 bg-gradient-to-r from-[#D4A017] to-[#A61B34] ${
          inFocus ? 'is-in-focus' : ''
        }`}
      />
    </div>
  );
}
