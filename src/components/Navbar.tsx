"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useScrollLock } from "@/components/SmoothScrollProvider";
import { CLINIC, NAV_LINKS, buildWhatsAppUrl } from "@/data/clinic-data";
import { MEDIA } from "@/data/media-manifest";

const MENU_ID = "mobile-nav-menu";

function isActiveLink(href: string, pathname: string): boolean {
  const [path, hash] = href.split("#");
  if (hash) return false;
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useScrollLock(open);

  // Close on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes and returns focus; leaving the mobile breakpoint closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mql = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (mql.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mql.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mql.removeEventListener("change", onChange);
    };
  }, [open]);

  const whatsappUrl = buildWhatsAppUrl(
    "Hello Dr. Motika Abhishek, I would like to book an appointment at Abhishek Dental Care.",
  );

  const outlineBtn =
    "inline-flex items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-[#00218F] text-sm font-semibold text-[#00218F] transition-colors hover:bg-[#00218F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0171E3]";
  const solidBtn =
    "inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#0171E3] text-sm font-semibold text-white transition-colors hover:bg-[#005BB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00218F]";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:gap-6 xl:px-8 2xl:max-w-[1440px]">
          {/* Brand */}
          <Link
            href="/"
            aria-label="Abhishek Dental Care — home"
            className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0171E3]"
          >
            <Image
              src={MEDIA.logo.src}
              alt="Abhishek Dental Care logo"
              width={40}
              height={40}
              priority
              className="h-10 w-10 shrink-0 object-contain"
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="font-display text-[15px] font-bold tracking-[-0.025em] text-[#00218F] sm:whitespace-nowrap sm:text-[17px]">
                <span className="block whitespace-nowrap sm:inline">Abhishek</span>{" "}
                <span className="block whitespace-nowrap sm:inline">Dental Care</span>
              </span>
              <span className="hidden whitespace-nowrap text-[11px] font-medium text-slate-600 sm:block">
                Dr. Motika Abhishek · BDS., MPH.
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="hidden min-w-0 flex-1 items-center justify-center xl:flex"
          >
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link.href, pathname);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md px-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0171E3] xl:px-3 ${
                        active ? "text-[#00218F]" : "text-slate-700 hover:text-[#0171E3]"
                      }`}
                    >
                      {link.label}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-2.5 bottom-1.5 h-0.5 rounded-full bg-[#00218F] xl:inset-x-3"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTAs (inline nav starts at xl; there the outlined camp CTA waits for 2xl since "Free Camps" is already in the nav) */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:ml-auto lg:flex xl:ml-0">
            <div className="hidden lg:block xl:hidden 2xl:block">
              <Link href="/camps#camp-form" className={`${outlineBtn} min-h-[44px] px-5`}>
                Request Free Camp
              </Link>
            </div>
            <Link href="/book" className={`${solidBtn} min-h-[44px] px-5`}>
              Book Appointment
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
            <Link href="/book" className={`${solidBtn} min-h-[44px] px-4 lg:hidden`}>
              Book
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={MENU_ID}
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-[#00218F] transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0171E3]"
            >
              <span aria-hidden="true" className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 motion-reduce:transition-none ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile panel — sibling of <header> so backdrop-filter doesn't trap position:fixed */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-menu"
            id={MENU_ID}
            data-lenis-prevent
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain border-t border-slate-200 bg-white lg:top-[72px] xl:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-xl flex-col px-4 pb-28 pt-3 sm:px-6">
              <ul className="divide-y divide-slate-200 border-b border-slate-200">
                {NAV_LINKS.map((link) => {
                  const active = isActiveLink(link.href, pathname);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-[52px] items-center justify-between font-display text-lg font-bold tracking-[-0.025em] transition-colors hover:text-[#0171E3] ${
                          active ? "text-[#0171E3]" : "text-[#00218F]"
                        }`}
                      >
                        {link.label}
                        <span aria-hidden="true" className="text-slate-400">
                          →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 grid gap-3">
                <Link href="/book" onClick={close} className={`${solidBtn} min-h-[52px] px-5 text-base`}>
                  Book Appointment
                </Link>
                <Link
                  href="/camps#camp-form"
                  onClick={close}
                  className={`${outlineBtn} min-h-[52px] px-5 text-base`}
                >
                  Request Free Camp
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 min-[420px]:grid-cols-2">
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-[15px] font-semibold text-[#0F172A] transition-colors hover:border-[#0171E3] hover:text-[#0171E3]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {CLINIC.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-[15px] font-semibold text-[#0F172A] transition-colors hover:border-[#0171E3] hover:text-[#0171E3]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-600">
                {CLINIC.hoursSummary}
              </p>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
