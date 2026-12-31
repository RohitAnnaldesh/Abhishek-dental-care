"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import { useSafeReducedMotion } from "@/components/MotionPrimitives";
import { smoothScrollToId } from "@/components/SmoothScrollProvider";
import { CLINIC } from "@/data/clinic-data";
import { MEDIA } from "@/data/media-manifest";

const METRICS = [
  { value: "4.9★", label: "160+ Reviews" },
  { value: "11+ yrs", label: "Since 2015" },
  { value: "2,000+", label: "Free Camps" },
  { value: "Mon–Sat", label: "9 AM – 9:30 PM" },
] as const;

export function HeroSection() {
  const reduce = useSafeReducedMotion();
  const visualRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "end start"],
  });
  const insetY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [18, -26]);

  // On "/", glide to the booking section; fall back to the /book page otherwise.
  const handleBook = (event: MouseEvent<HTMLAnchorElement>) => {
    if (document.getElementById("book")) {
      event.preventDefault();
      smoothScrollToId("book");
    }
  };

  const handleCamp = (event: MouseEvent<HTMLAnchorElement>) => {
    if (document.getElementById("camp-form")) {
      event.preventDefault();
      smoothScrollToId("camp-form");
    }
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-white pb-16 pt-8 lg:pb-24 lg:pt-14"
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 xl:px-8">
        {/* Copy */}
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-[#00218F]" />
            Parsigutta X Roads · Musheerabad, Hyderabad
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-balance font-display text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#00218F] sm:text-5xl lg:text-[3.5rem]"
          >
            Gentle clinical dentistry. A lifetime of community care.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
            <strong className="font-semibold text-[#0F172A]">
              {CLINIC.doctorName} ({CLINIC.credentials})
            </strong>{" "}
            welcomes you to{" "}
            <strong className="font-semibold text-[#0F172A]">
              Abhishek Dental Care &amp; Poly Clinic
            </strong>
            . For 11+ years since 2015 we have offered painless root canals and
            extractions, ethical pricing, and free care for underserved families.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/book"
              onClick={handleBook}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0171E3] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#005BB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00218F]"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/camps#camp-form"
              onClick={handleCamp}
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-[#00218F] px-7 text-[15px] font-semibold text-[#00218F] transition-colors hover:bg-[#00218F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0171E3]"
            >
              Request Free Camp
            </Link>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-5 border-t border-slate-200 pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-[13px] font-medium text-slate-600">{metric.label}</dt>
                <dd className="whitespace-nowrap font-display text-2xl font-extrabold tracking-[-0.025em] text-[#00218F]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Photography */}
        <div className="lg:col-span-6">
          <div
            ref={visualRef}
            className="relative mx-auto w-full max-w-[520px] pb-10 lg:ml-auto lg:mr-0 lg:max-w-[560px]"
          >
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ duration: reduce ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative ml-auto aspect-[4/5] w-[84%] overflow-hidden rounded-2xl bg-slate-100"
            >
              <Image
                src={MEDIA.drPortrait.src}
                alt={MEDIA.drPortrait.alt}
                fill
                priority
                sizes="(max-width: 520px) 84vw, (max-width: 1024px) 440px, 470px"
                className="object-cover object-top"
              />
            </motion.div>

            {/* Offset inset photo */}
            <motion.div
              style={{ y: insetY }}
              className="absolute bottom-0 left-0 aspect-[4/3] w-[46%] overflow-hidden rounded-xl border-4 border-white bg-slate-100 shadow-xl shadow-slate-900/15"
            >
              <Image
                src={MEDIA.clinicPrimary.src}
                alt={MEDIA.clinicPrimary.alt}
                fill
                priority
                sizes="(max-width: 520px) 46vw, 260px"
                className="object-cover"
              />
            </motion.div>

            {/* Trust chip */}
            <div className="absolute left-0 top-6 max-w-[58%] rounded-xl border border-slate-200 bg-white px-3.5 py-3 shadow-lg shadow-slate-900/10 sm:top-8 sm:max-w-none sm:px-4">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#00218F] text-[#00218F]" aria-hidden="true" />
                <span className="font-display text-lg font-extrabold leading-none tracking-[-0.025em] text-[#00218F]">
                  {CLINIC.rating}
                </span>
                <span className="text-xs font-semibold text-slate-700">Google &amp; Justdial</span>
              </div>
              <p className="mt-1.5 text-xs font-medium leading-snug text-slate-600">
                {CLINIC.reviewCount}+ verified patient reviews
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
