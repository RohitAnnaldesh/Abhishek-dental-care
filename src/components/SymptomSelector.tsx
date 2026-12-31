"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowRight, Clock, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Reveal, useSafeReducedMotion } from "@/components/MotionPrimitives";
import { smoothScrollToId } from "@/components/SmoothScrollProvider";
import { CORE_TREATMENTS, SYMPTOM_TABS, type SymptomCategoryId } from "@/data/clinic-data";
import { MEDIA } from "@/data/media-manifest";

interface SymptomSelectorProps {
  onSelectTreatment?: (treatmentName: string) => void;
  compactHeading?: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SymptomSelector({ onSelectTreatment, compactHeading = false }: SymptomSelectorProps) {
  const reduce = useSafeReducedMotion();
  const uid = useId();
  const [activeId, setActiveId] = useState<SymptomCategoryId>(SYMPTOM_TABS[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeTab = SYMPTOM_TABS.find((tab) => tab.id === activeId) ?? SYMPTOM_TABS[0];
  const panelId = `${uid}-panel`;

  const bookHref = (name: string) => `/book?treatment=${encodeURIComponent(name)}`;

  // With a callback (home page) pre-select and glide to #book; otherwise follow the /book link.
  const handleBook = (name: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onSelectTreatment) return;
    event.preventDefault();
    onSelectTreatment(name);
    smoothScrollToId("book");
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = SYMPTOM_TABS.length - 1;
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    const tab = SYMPTOM_TABS[next];
    setActiveId(tab.id);
    tabRefs.current[tab.id]?.focus();
  };

  const image = MEDIA[activeTab.imageKey];

  return (
    <section
      id="treatments"
      aria-labelledby={`${uid}-heading`}
      className={`border-y border-slate-200 bg-[#F8FAFC] ${
        compactHeading ? "py-14 lg:py-20" : "py-16 lg:py-24"
      }`}
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 xl:px-8">
        <Reveal>
          <header className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
              <span aria-hidden="true" className="h-px w-8 bg-[#00218F]" />
              Symptom-to-treatment guide
            </p>
            <h2
              id={`${uid}-heading`}
              className={`mt-4 text-balance font-display font-extrabold leading-[1.1] tracking-[-0.03em] text-[#00218F] ${
                compactHeading ? "text-3xl sm:text-4xl" : "text-3xl sm:text-4xl lg:text-5xl"
              }`}
            >
              Find the right dental care for how you feel today.
            </h2>
          </header>
        </Reveal>

        {/* Tabs */}
        <LayoutGroup id={`${uid}-tabs`}>
          <div
            role="tablist"
            aria-label="Choose what you are experiencing"
            className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {SYMPTOM_TABS.map((tab, index) => {
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[tab.id] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(tab.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`relative flex min-h-[52px] items-center justify-center rounded-full border px-3 py-2 text-center text-[13px] font-semibold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00218F] sm:text-sm ${
                    selected
                      ? "border-transparent text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#0171E3] hover:text-[#0171E3]"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="active-symptom-pill"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#0171E3]"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Panel */}
        <div className="mt-6" role="tabpanel" id={panelId} aria-labelledby={`${uid}-tab-${activeTab.id}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab.id}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
              className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12"
            >
              <div className="p-6 sm:p-10 lg:col-span-7">
                <h3 className="font-display text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#00218F] sm:text-[1.75rem]">
                  {activeTab.headline}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-700">{activeTab.description}</p>

                <p className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
                  Matched procedures
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeTab.matchedTreatments.map((name) => (
                    <li
                      key={name}
                      className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1.5 text-[13px] font-medium text-[#1E293B]"
                    >
                      {name}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                  <p className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#00218F]" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold text-[#0F172A]">Comfort promise</span>
                      {activeTab.comfortNote}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#00218F]" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold text-[#0F172A]">Typical visit</span>
                      {activeTab.visitTiming}
                    </span>
                  </p>
                </div>

                <Link
                  href={bookHref(activeTab.recommendedTreatment)}
                  onClick={handleBook(activeTab.recommendedTreatment)}
                  className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0171E3] px-6 py-2 text-center text-[15px] font-semibold text-white transition-colors hover:bg-[#005BB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00218F]"
                >
                  Book {activeTab.recommendedTreatment}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              <div className="relative aspect-[4/3] bg-slate-100 lg:col-span-5 lg:aspect-auto lg:min-h-[420px]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Treatment index */}
        <div className="mt-16 lg:mt-24">
          <Reveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
                  <span aria-hidden="true" className="h-px w-8 bg-[#00218F]" />
                  Core treatments
                </p>
                <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#00218F] sm:text-3xl">
                  All 8 core treatments, in plain language.
                </h3>
              </div>
              <p className="text-sm text-slate-600">Pay at clinic · Mon–Sat · Sunday closed</p>
            </div>
          </Reveal>

          <ol className="mt-8 grid grid-cols-1 border-b border-slate-200 md:grid-cols-2 md:gap-x-14">
            {CORE_TREATMENTS.map((treatment, index) => (
              <li key={treatment.id} className="border-t border-slate-200">
                <Reveal delay={(index % 2) * 0.06} y={14} className="flex gap-5 py-7 sm:gap-6">
                  <span
                    aria-hidden="true"
                    className="w-14 shrink-0 font-display text-4xl font-extrabold leading-none tracking-[-0.04em] text-slate-300 sm:w-16 sm:text-5xl"
                  >
                    {treatment.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#00218F]">
                      {treatment.name}
                    </h4>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-slate-700">{treatment.shortDesc}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <p className="flex items-center gap-1.5 text-[13px] text-slate-600">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {treatment.typicalVisit}
                      </p>
                      <Link
                        href={bookHref(treatment.name)}
                        onClick={handleBook(treatment.name)}
                        aria-label={`Book ${treatment.name}`}
                        className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#0171E3] underline-offset-4 transition-colors hover:text-[#005BB8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0171E3]"
                      >
                        Book <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
