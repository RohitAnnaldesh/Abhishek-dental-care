"use client";

import { ArrowDownRight, Check, HeartHandshake, School, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { CampRequestForm, type CampSection } from "@/components/CampRequestForm";
import { Reveal } from "@/components/MotionPrimitives";
import { smoothScrollToId } from "@/components/SmoothScrollProvider";
import { CLINIC, MISSIONS } from "@/data/clinic-data";
import { MEDIA } from "@/data/media-manifest";

export function HumanitarianSection() {
  const [selectedSection, setSelectedSection] = useState<CampSection>("ADC Smiles");

  const handleRequestMission = (section: CampSection) => {
    setSelectedSection(section);
    smoothScrollToId("camp-form");
  };

  const adcPrimary = MEDIA[MISSIONS.adcSmiles.primaryImageKey];
  const adcSecondary = MEDIA[MISSIONS.adcSmiles.secondaryImageKey];
  const wcwoPrimary = MEDIA[MISSIONS.wcwo.primaryImageKey];
  const wcwoSecondary = MEDIA[MISSIONS.wcwo.secondaryImageKey];

  return (
    <section id="camps" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
              Humanitarian Missions · 2,000+ Free Camps
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#00218F] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Healthcare beyond clinic walls, rooted in service.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              Alongside daily patient care at Parsigutta X Roads,{" "}
              <strong className="font-semibold text-[#0F172A]">
                {CLINIC.doctorName} ({CLINIC.credentials})
              </strong>{" "}
              leads 4–5 monthly community outreach drives across government
              schools, orphanages, and underserved neighborhoods through{" "}
              <strong className="font-semibold text-[#0F172A]">ADC Smiles</strong>{" "}
              and{" "}
              <strong className="font-semibold text-[#0F172A]">WCWO</strong>.
            </p>
          </div>
        </Reveal>

        {/* Mission 1: ADC Smiles */}
        <div className="mt-14 border-t border-slate-200 pt-14 lg:mt-16 lg:pt-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Asymmetric Photography */}
            <Reveal className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:col-span-12">
                  <Image
                    src={adcPrimary.src}
                    alt={adcPrimary.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:col-span-7">
                  <Image
                    src={adcSecondary.src}
                    alt={adcSecondary.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 28vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:col-span-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#00218F] ring-1 ring-slate-200">
                    <School className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="mt-6">
                    <p className="font-display text-2xl font-extrabold text-[#00218F]">
                      4–5 / mo
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      Regular school &amp; orphanage dental screenings across
                      Hyderabad &amp; Telangana.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Editorial Narrative */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0171E3]">
                {MISSIONS.adcSmiles.eyebrow}
              </p>
              <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#00218F] sm:text-3xl">
                {MISSIONS.adcSmiles.title}
              </h3>
              <p className="mt-3 text-base font-medium text-[#1E293B]">
                {MISSIONS.adcSmiles.subtitle}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                {MISSIONS.adcSmiles.summary}
              </p>

              <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {MISSIONS.adcSmiles.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[#1E293B]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0171E3]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => handleRequestMission("ADC Smiles")}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0171E3] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#005BB8]"
                >
                  {MISSIONS.adcSmiles.ctaLabel}
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Mission 2: WCWO */}
        <div className="mt-16 border-t border-slate-200 pt-14 lg:mt-20 lg:pt-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Narrative First on Desktop for Asymmetric Rhythm */}
            <Reveal className="order-2 lg:order-1 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0171E3]">
                {MISSIONS.wcwo.eyebrow}
              </p>
              <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#00218F] sm:text-3xl">
                {MISSIONS.wcwo.title}
              </h3>
              <p className="mt-3 text-base font-medium text-[#1E293B]">
                {MISSIONS.wcwo.subtitle}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                {MISSIONS.wcwo.summary}
              </p>

              <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
                {MISSIONS.wcwo.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3 text-sm leading-relaxed text-[#1E293B]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0171E3]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => handleRequestMission("WCWO")}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#00218F] bg-white px-6 py-3 text-sm font-semibold text-[#00218F] transition-colors hover:bg-[#00218F] hover:text-white"
                >
                  {MISSIONS.wcwo.ctaLabel}
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            {/* Asymmetric Photography */}
            <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:col-span-12">
                  <Image
                    src={wcwoPrimary.src}
                    alt={wcwoPrimary.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#00218F] p-5 text-white sm:col-span-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="mt-6">
                    <p className="font-display text-2xl font-extrabold">
                      4 States
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      Telangana, Uttar Pradesh, West Bengal (#HealthOnWheels)
                      &amp; Manipur.
                    </p>
                  </div>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:col-span-7">
                  <Image
                    src={wcwoSecondary.src}
                    alt={wcwoSecondary.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 28vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Live Camp Request Form Anchor */}
        <div
          id="camp-form"
          className="mt-16 border-t border-slate-200 pt-16 lg:mt-24 lg:pt-20"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
                Organize a Free Camp
              </p>
              <h3 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#00218F] sm:text-3xl">
                Bring free dental or medical screening to your school or
                community.
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">
                Principals, orphanage coordinators, NGO partners, and village or
                RWA representatives can request a camp directly using this form.
                Each submission is routed to the dedicated{" "}
                <strong className="font-semibold text-[#0F172A]">
                  ADC Smiles
                </strong>{" "}
                or{" "}
                <strong className="font-semibold text-[#0F172A]">WCWO</strong>{" "}
                coordination desk.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0171E3]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#00218F]">
                      Zero Fee to Host Communities
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                      Preventive check-ups, oral hygiene demos, and screenings
                      are completely free for students, elders, and underserved
                      families.
                    </p>
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-3 text-xs leading-relaxed text-[#475569]">
                  <strong className="font-semibold text-[#0F172A]">
                    What helps us schedule faster:
                  </strong>{" "}
                  approximate attendee count, locality/mandal, and whether a
                  shaded room or classroom is available on site.
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <CampRequestForm
                activeSection={selectedSection}
                onSectionChange={setSelectedSection}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
