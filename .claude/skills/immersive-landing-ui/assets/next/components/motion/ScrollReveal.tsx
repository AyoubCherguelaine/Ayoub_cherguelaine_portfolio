'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';

/**
 * Fade/slide elements in as they scroll into view. Mount once in the layout.
 * Applied after hydration and only to elements still below the fold, so server HTML is
 * fully visible without JavaScript and nothing on the first screen flickers.
 * Re-runs on route change. Pass project-specific selectors.
 */
const DEFAULT_SELECTORS = [
  'main section h2',
  'main section .grid > div',
  'main section article',
  'main section ol > li',
];

export function ScrollReveal({ selectors = DEFAULT_SELECTORS }: { selectors?: string[] }) {
  const pathname = usePathname();
  const key = selectors.join(',');

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fold = window.innerHeight;
    const pending = Array.from(document.querySelectorAll<HTMLElement>(key)).filter(
      (el) => !el.classList.contains('is-visible') && el.getBoundingClientRect().top > fold * 0.95
    );

    const siblingIndex = new Map<Element, number>();
    for (const el of pending) {
      const parent = el.parentElement!;
      const i = siblingIndex.get(parent) ?? 0;
      siblingIndex.set(parent, i + 1);
      el.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 90}ms`);
      el.classList.add('reveal');
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, key]);

  return null;
}
