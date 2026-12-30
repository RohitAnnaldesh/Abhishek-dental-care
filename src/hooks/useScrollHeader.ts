import { useEffect, useRef, useState } from 'react';

export interface ScrollHeaderState {
  hidden: boolean;
  scrolled: boolean;
  activeSection: string;
}

export const SECTION_IDS = ['home', 'about', 'services', 'why-us', 'doctor', 'gallery', 'contact'] as const;

const HIDE_AFTER = 96;
const DELTA = 6; // ignore sub-pixel jitter / trackpad noise

/**
 * Smart sticky header state: hides on downward scroll past 96px, reveals
 * immediately on upward scroll, and tracks the active section via
 * IntersectionObserver. Passive scroll listener + requestAnimationFrame.
 */
export function useScrollHeader(): ScrollHeaderState {
  const [state, setState] = useState<ScrollHeaderState>({
    hidden: false,
    scrolled: false,
    activeSection: 'home',
  });
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      const diff = y - lastY.current;
      const scrolled = y > 8;
      let hidden: boolean | null = null;

      if (y <= HIDE_AFTER) {
        hidden = false;
      } else if (diff > DELTA) {
        hidden = true;
      } else if (diff < -DELTA) {
        hidden = false;
      }
      if (Math.abs(diff) > DELTA || y <= HIDE_AFTER) lastY.current = y;

      setState((prev) => {
        const nextHidden = hidden === null ? prev.hidden : hidden;
        if (prev.hidden === nextHidden && prev.scrolled === scrolled) return prev;
        return { ...prev, hidden: nextHidden, scrolled };
      });
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visible = new Map<string, number>();
    const setActive = (id: string) =>
      setState((prev) => (prev.activeSection === id ? prev : { ...prev, activeSection: id }));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        // Pick the earliest section in document order currently crossing the reading band.
        const current = SECTION_IDS.find((id) => visible.has(id));
        if (current) setActive(current);
        else if (window.scrollY < 120) setActive('home');
      },
      // A thin band around the upper-middle of the viewport decides the active section.
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 },
    );

    const observe = () => {
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      });
    };
    observe();
    // Sections may mount slightly after the header.
    const retry = window.setTimeout(observe, 600);

    return () => {
      window.clearTimeout(retry);
      io.disconnect();
    };
  }, []);

  return state;
}

export default useScrollHeader;
