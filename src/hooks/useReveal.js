import { useEffect } from 'react';

/**
 * Fades [data-reveal] elements up once as they enter the viewport.
 * Content stays visible without JS or with reduced motion: the hidden start state only applies under html.can-reveal.
 */
export function useReveal(deps = []) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const root = document.documentElement;
    root.classList.add('can-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', '');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    );
    document.querySelectorAll('[data-reveal]:not([data-revealed])').forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      root.classList.remove('can-reveal');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
