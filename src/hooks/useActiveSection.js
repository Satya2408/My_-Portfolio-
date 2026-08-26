import { useEffect, useState } from 'react';

/**
 * Scroll-spy over the section ids, returning the index of the section that
 * currently owns the most of the viewport.
 *
 * Picks by largest visible area rather than "first one to cross a line", which
 * keeps short sections from stealing the highlight from tall ones and avoids
 * the flicker you get when two thresholds fire in the same frame.
 */
export function useActiveSection(ids) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = ids
      .map((id, index) => ({ index, el: document.getElementById(id) }))
      .filter((entry) => entry.el);

    if (!elements.length) return;

    // id -> fraction of the viewport that section currently covers.
    const coverage = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          coverage.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestIndex = -1;
        let bestRatio = 0;
        for (const { index, el } of elements) {
          const ratio = coverage.get(el.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIndex = index;
          }
        }

        // Above the first section (i.e. still in the hero) nothing is really
        // active; clamp to the first item so the nav always has a valid target.
        setActiveIndex(bestIndex === -1 ? 0 : bestIndex);
      },
      {
        // Discount the area hidden behind the fixed header.
        rootMargin: `-${72}px 0px 0px 0px`,
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    for (const { el } of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [ids]);

  return activeIndex;
}
