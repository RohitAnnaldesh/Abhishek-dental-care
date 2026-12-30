import { useEffect } from 'react';

const SELECTOR = '[data-reveal]:not(.is-visible)';

/**
 * Observes every [data-reveal] element and adds `.is-visible` once it enters
 * the viewport. A gentle safety sweep guarantees nothing stays at opacity: 0
 * after fast scroll jumps, anchor jumps, tall screens or late-mounted nodes.
 */
export function useGlobalScrollReveal(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealAll = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => el.classList.add('is-visible'));
    };

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      revealAll();
      const mo = new MutationObserver(revealAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const observed = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' },
    );

    const observeNew = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          io.observe(el);
        }
      });
    };

    // Safety sweep: reveal anything in or above the viewport (fast scroll jumps,
    // hash navigation) and anything that would otherwise never reach threshold.
    const sweep = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top < vh - 16) {
          el.classList.add('is-visible');
          io.unobserve(el);
        }
      });
    };

    let raf = 0;
    const scheduleSweep = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        sweep();
      });
    };

    observeNew();
    scheduleSweep();

    const mo = new MutationObserver(() => {
      observeNew();
      scheduleSweep();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('scroll', scheduleSweep, { passive: true });
    window.addEventListener('resize', scheduleSweep, { passive: true });
    window.addEventListener('load', scheduleSweep);
    window.addEventListener('hashchange', scheduleSweep);

    // Gentle periodic backstop, stops itself once nothing is left hidden.
    const interval = window.setInterval(() => {
      sweep();
      if (!document.querySelector(SELECTOR)) window.clearInterval(interval);
    }, 1200);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearInterval(interval);
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scheduleSweep);
      window.removeEventListener('resize', scheduleSweep);
      window.removeEventListener('load', scheduleSweep);
      window.removeEventListener('hashchange', scheduleSweep);
    };
  }, []);
}

export default useGlobalScrollReveal;
