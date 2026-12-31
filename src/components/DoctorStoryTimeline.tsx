"use client";

import { ArrowRight, BadgeCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/MotionPrimitives";
import { CLINIC, STORY_CHAPTERS } from "@/data/clinic-data";
import { MEDIA } from "@/data/media-manifest";

const PROFILE_HIGHLIGHTS = [
  "Practicing Since 2015",
  "Head of Medical Missions · WCWO",
  "EHS Panel Doctor",
  "IDA Public Health Award Selectee",
] as const;

export function DoctorStoryTimeline() {
  return (
    <section id="story" aria-labelledby="story-heading" className="bg-white py-16 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 xl:px-8">
        <Reveal>
          <header className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
              <span aria-hidden="true" className="h-px w-8 bg-[#00218F]" />
              Our story
            </p>
            <h2
              id="story-heading"
              className="mt-4 text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#00218F] sm:text-4xl lg:text-5xl"
            >
              A neighbourhood dentist who took care far beyond the clinic walls.
            </h2>
          </header>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Profile */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#00218F] bg-white">
              <div className="relative aspect-[4/5] max-h-[400px] w-full bg-slate-100">
                <Image
                  src={MEDIA.drPortrait.src}
                  alt={MEDIA.drPortrait.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#00218F]">
                  {CLINIC.doctorName}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">{CLINIC.credentials}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{CLINIC.role}</p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
                  {PROFILE_HIGHLIGHTS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#1E293B]">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00218F]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/camps"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0171E3] underline-offset-4 transition-colors hover:text-[#005BB8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0171E3]"
                >
                  See the free camps
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Chapters */}
          <div className="space-y-16 lg:col-span-8 lg:space-y-24">
            {STORY_CHAPTERS.map((chapter) => {
              const image = MEDIA[chapter.imageKey];
              const isCertificate = chapter.imageKey === "guinnessCertificate";
              return (
                <Reveal key={chapter.id}>
                  <article aria-labelledby={`chapter-${chapter.id}`}>
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
                      <span className="font-display text-sm font-extrabold tracking-normal text-[#0171E3]">
                        {chapter.number}
                      </span>
                      <span aria-hidden="true" className="h-px w-6 bg-slate-300" />
                      <span>{chapter.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.location}</span>
                    </p>
                    <h3
                      id={`chapter-${chapter.id}`}
                      className="mt-4 font-display text-2xl font-extrabold leading-[1.15] tracking-[-0.025em] text-[#00218F] sm:text-3xl"
                    >
                      {chapter.title}
                    </h3>

                    <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700">
                      {chapter.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <figure className="mt-8">
                      <div
                        className={`relative aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 ${
                          isCertificate ? "bg-slate-50" : "bg-slate-100"
                        }`}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          className={isCertificate ? "object-contain p-2" : "object-cover object-top"}
                        />
                      </div>
                    </figure>

                    <ul className="mt-6 grid gap-x-8 gap-y-2 border-t border-slate-200 pt-5 sm:grid-cols-1">
                      {chapter.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3 text-[15px] font-medium text-[#1E293B]">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00218F]" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
