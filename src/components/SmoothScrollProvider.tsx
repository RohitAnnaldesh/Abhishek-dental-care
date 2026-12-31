"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, type ReactNode } from "react";

/** Height of the sticky navbar plus a little breathing room. */
const NAV_OFFSET = 84;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** The live Lenis instance (null when disabled, e.g. prefers-reduced-motion). */
let activeLenis: Lenis | null = null;
let scrollLocked = false;

function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Smooth-scrolls to an element by id, accounting for the sticky navbar.
 * Returns `false` when the element is not on the current page.
 */
export function smoothScrollToId(id: string): boolean {
  if (typeof document === "undefined") return false;
  const el = document.getElementById(id);
  if (!el) return false;

  if (activeLenis) {
    activeLenis.scrollTo(el, { offset: -NAV_OFFSET, force: true });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  return true;
}

/** Locks / unlocks page scrolling (works with and without Lenis). */
export function setScrollLocked(locked: boolean): void {
  if (typeof document === "undefined") return;
  scrollLocked = locked;
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (activeLenis) {
    if (locked) activeLenis.stop();
    else activeLenis.start();
  }
}

/** Locks body scroll while `locked` is true; always releases on cleanup. */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    setScrollLocked(true);
    return () => setScrollLocked(false);
  }, [locked]);
}

function startLenis(): () => void {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  activeLenis = lenis;
  if (scrollLocked) lenis.stop();

  let frame = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    frame = requestAnimationFrame(raf);
  };
  frame = requestAnimationFrame(raf);

  // Same-page #anchor links: capture phase so Next's <Link> sees defaultPrevented
  // and leaves the scroll to Lenis (no instant jump).
  const onClick = (event: MouseEvent) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    ) {
      return;
    }
    const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) {
      return;
    }
    const url = new URL(anchor.href, window.location.href);
    if (
      url.origin !== window.location.origin ||
      url.pathname !== window.location.pathname ||
      url.hash.length < 2
    ) {
      return;
    }
    const id = decodeURIComponent(url.hash.slice(1));
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    lenis.scrollTo(target, { offset: -NAV_OFFSET, force: true });
    if (window.location.hash !== url.hash) {
      window.history.pushState(null, "", url.hash);
    }
    // Keyboard users (e.g. skip link) get focus moved to the target.
    if (event.detail === 0) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  };
  document.addEventListener("click", onClick, true);

  return () => {
    document.removeEventListener("click", onClick, true);
    cancelAnimationFrame(frame);
    lenis.destroy();
    if (activeLenis === lenis) activeLenis = null;
  };
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mql = window.matchMedia(REDUCED_MOTION_QUERY);
    let teardown: (() => void) | null = null;

    const sync = () => {
      teardown?.();
      teardown = mql.matches ? null : startLenis();
    };

    sync();
    mql.addEventListener("change", sync);
    return () => {
      mql.removeEventListener("change", sync);
      teardown?.();
    };
  }, []);

  return <>{children}</>;
}
