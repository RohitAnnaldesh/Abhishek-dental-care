"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Quote,
  Star,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Reveal, useSafeReducedMotion } from "@/components/MotionPrimitives";
import { CLINIC, VERIFIED_REVIEWS } from "@/data/clinic-data";
import { PATIENT_VIDEO } from "@/data/media-manifest";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function StarRow({ count }: { count: number }) {
  return (
    <div
      className="flex items-center gap-0.5 text-[#00218F]"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <Star
          key={idx}
          className="h-4 w-4 fill-[#0171E3] text-[#0171E3]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function PatientStoriesSection() {
  const reduceMotion = useSafeReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const totalReviews = VERIFIED_REVIEWS.length;
  const activeReview = VERIFIED_REVIEWS[activeIndex] ?? VERIFIED_REVIEWS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalReviews) % totalReviews);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalReviews);
  };

  const hasPlayableMp4 = Boolean(
    PATIENT_VIDEO.hasLocalMp4 && PATIENT_VIDEO.mp4Src,
  );

  return (
    <section
      id="patient-voices"
      className="border-y border-slate-200 bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Heading */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
                Patient Voices &amp; Verified Gratitude
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#00218F] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
                Real gratitude from families treated with kindness.
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 lg:self-auto">
              <span className="font-display text-2xl font-extrabold text-[#00218F]">
                {CLINIC.rating.toFixed(1)}★
              </span>
              <div className="border-l border-slate-200 pl-3 text-xs leading-snug text-[#475569]">
                <p className="font-semibold text-[#0F172A]">
                  {CLINIC.reviewCount}+ Patient Reviews
                </p>
                <p>Google &amp; Justdial · Parsigutta</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Top Spotlight: Woman Thanking Dr. Motika Abhishek for Free Tooth Treatment */}
        <Reveal delay={0.06} className="mt-12">
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Video / Cinema Poster Frame */}
              <div className="relative flex items-center justify-center bg-[#00186B] lg:col-span-6">
                {hasPlayableMp4 && PATIENT_VIDEO.mp4Src ? (
                  <div className="relative flex w-full items-center justify-center bg-[#00186B] px-4 py-6 sm:px-6 sm:py-8">
                    <div
                      className={`relative overflow-hidden rounded-xl border border-white/15 bg-slate-950 shadow-2xl ${
                        PATIENT_VIDEO.posterHeight > PATIENT_VIDEO.posterWidth
                          ? "aspect-[9/16] w-full max-w-[270px] sm:max-w-[290px]"
                          : "aspect-video w-full"
                      }`}
                    >
                      <video
                        controls
                        playsInline
                        preload="none"
                        poster={PATIENT_VIDEO.posterSrc}
                        aria-label={PATIENT_VIDEO.title}
                        className="h-full w-full bg-slate-950 object-contain"
                      >
                        <source src={PATIENT_VIDEO.mp4Src} type="video/mp4" />
                      </video>
                    </div>
                  </div>
                ) : (
                  <a
                    href={PATIENT_VIDEO.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch verified patient thank-you video: ${PATIENT_VIDEO.title}`}
                    className="group relative block aspect-video w-full overflow-hidden bg-slate-900"
                  >
                    <Image
                      src={PATIENT_VIDEO.posterSrc}
                      alt={PATIENT_VIDEO.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-contain bg-[#00186B] transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#00186B]/75 via-[#00218F]/20 to-transparent"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-[#00218F] text-white shadow-2xl transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#0171E3] sm:h-20 sm:w-20">
                        <Play
                          className="ml-1 h-7 w-7 fill-white text-white sm:h-8 sm:w-8"
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                    <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-white/95 sm:inset-x-6 sm:bottom-5">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#00218F]/90 px-3 py-1 backdrop-blur-sm">
                        Verified Google Maps Video
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/90">
                        Opens external video
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                )}
              </div>

              {/* Authentic Editorial Story Caption */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0171E3]">
                    Verified Patient Story · Free Tooth Treatment
                  </p>
                  <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#00218F]">
                    {PATIENT_VIDEO.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#1E293B]">
                    Recommended by her sister as a kind doctor who treats those
                    in genuine need free of cost, this patient shares her
                    heartfelt gratitude after receiving free tooth treatment
                    from{" "}
                    <strong className="font-semibold text-[#00218F]">
                      {CLINIC.doctorName}
                    </strong>{" "}
                    at Parsigutta X Roads.
                  </p>
                  <blockquote className="mt-5 border-l-2 border-[#0171E3] pl-4 text-sm italic leading-relaxed text-[#475569]">
                    &ldquo;Dignified dental care should never depend on whether
                    a patient can afford the bill.&rdquo;
                  </blockquote>
                </div>

                <div className="mt-7 border-t border-slate-200 pt-6">
                  <a
                    href={PATIENT_VIDEO.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0171E3] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#005BB8] sm:w-auto"
                  >
                    <Play className="h-4 w-4 fill-white" aria-hidden="true" />
                    Watch Verified Patient Video
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Bottom Showcase: 4.9★ Across 160+ Verified Reviews */}
        <div className="mt-16 border-t border-slate-200 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0171E3]">
                {CLINIC.ratingLabel}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#00218F] sm:text-3xl">
                What Parsigutta &amp; Hyderabad patients consistently note
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous patient review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-[#00218F] transition-colors hover:border-[#00218F] hover:bg-slate-50"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="min-w-[56px] text-center text-xs font-semibold tabular-nums text-[#475569]">
                {activeIndex + 1} / {totalReviews}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next patient review"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-[#00218F] transition-colors hover:border-[#00218F] hover:bg-slate-50"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Active Review Spotlight */}
          {activeReview ? (
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25, ease: EASE_OUT }}
                  className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <StarRow count={activeReview.rating} />
                      <span className="rounded-full border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#00218F]">
                        {activeReview.treatmentTag}
                      </span>
                    </div>
                    <blockquote className="mt-4 font-display text-xl font-semibold leading-relaxed text-[#0F172A] sm:text-2xl sm:leading-snug">
                      &ldquo;{activeReview.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="flex flex-col justify-between border-t border-slate-200 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                    <Quote
                      className="hidden h-7 w-7 text-[#0171E3]/30 lg:block"
                      aria-hidden="true"
                    />
                    <div className="lg:mt-4">
                      <p className="font-display text-base font-bold text-[#00218F]">
                        {activeReview.author}
                      </p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#0171E3]">
                        {activeReview.source}
                      </p>
                      <p className="mt-1 text-xs text-[#475569]">
                        {activeReview.verifiedNote}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          ) : null}

          {/* All 5 Verified Reviews Editorial Selector Strip */}
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {VERIFIED_REVIEWS.map((review, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[120px] flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                    isSelected
                      ? "border-[#0171E3] bg-white ring-2 ring-[#0171E3]/15"
                      : "border-slate-200 bg-white/75 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0171E3]">
                        {review.source}
                      </span>
                      <span className="text-xs font-bold text-[#00218F]">
                        {review.rating}.0★
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#1E293B]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <p className="mt-3 border-t border-slate-100 pt-2 text-[11px] font-semibold text-[#00218F]">
                    {review.treatmentTag}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
