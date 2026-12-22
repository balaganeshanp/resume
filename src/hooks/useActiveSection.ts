import { useEffect, useState } from 'react';

/**
 * Tracks which section ID is currently closest to the upper viewport reading band
 * using IntersectionObserver (avoids layout thrashing from scroll listeners).
 */
export function useActiveSection(sectionIds: readonly string[], fallbackId = 'home'): string {
  const [activeId, setActiveId] = useState<string>(fallbackId);

  useEffect(() => {
    if (sectionIds.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size > 0) {
          let bestId = fallbackId;
          let bestRatio = -1;

          for (const id of sectionIds) {
            const ratio = visibleRatios.get(id);
            if (ratio !== undefined && ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }

          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-80px 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollEnd = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight > 0 && scrollBottom >= docHeight - 24) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      } else if (window.scrollY < 48) {
        setActiveId(fallbackId);
      }
    };

    window.addEventListener('scroll', handleScrollEnd, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEnd);
    };
  }, [sectionIds, fallbackId]);

  return activeId;
}
