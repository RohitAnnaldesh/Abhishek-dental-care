import { ArrowDownRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { HumanitarianSection } from "@/components/HumanitarianSection";
import { ImpactCounters } from "@/components/ImpactCounters";
import { CLINIC } from "@/data/clinic-data";
import { MEDIA, type MediaKey } from "@/data/media-manifest";

export const metadata: Metadata = {
  title: "Free Dental & Medical Camps — ADC Smiles & WCWO",
  description:
    "2,000+ free school dental and community health camps led by Dr. Motika Abhishek (BDS., MPH.) through ADC Smiles and WCWO across Telangana, Uttar Pradesh, West Bengal (#HealthOnWheels) & Manipur. Request a free camp today.",
  alternates: {
    canonical: "/camps",
  },
  openGraph: {
    title: `Free Dental & Medical Camps (ADC Smiles & WCWO) | ${CLINIC.name}`,
    description:
      "Request a free school dental camp (ADC Smiles) or community medical camp (WCWO) led by Dr. Motika Abhishek and volunteers.",
    url: "/camps",
  },
};

interface GalleryCard {
  key: MediaKey;
  eyebrow: string;
  caption: string;
  contain?: boolean;
  aspectClass?: string;
}

const FIELD_GALLERY: readonly GalleryCard[] = [
  {
    key: "schoolCampWide",
    eyebrow: "ADC Smiles · School Outreach",
    caption: "Government school students lined up for free oral screenings and preventive care.",
  },
  {
    key: "schoolGirlsClass",
    eyebrow: "ADC Smiles · Classroom Workshop",
    caption: "Interactive oral hygiene awareness and daily brushing education for schoolgirls.",
  },
  {
    key: "immUpTeam",
    eyebrow: "Cross-State · Uttar Pradesh",
    caption: "Volunteer clinicians and community coordinators serving rural families in Uttar Pradesh.",
  },
  {
    key: "campRelief",
    eyebrow: "WCWO · Relief Outreach",
    caption: "Free medical relief and essential supplies distribution for underserved neighborhoods.",
  },
  {
    key: "heroBpCare",
    eyebrow: "Preventive Health · Vitals",
    caption: "Free blood pressure and general health check-ups for elders and working families.",
  },
  {
    key: "heroChildCheckup",
    eyebrow: "Pediatric Dental Screening",
    caption: "Gentle, child-friendly dental check-ups helping young students stay cavity-free.",
  },
  {
    key: "policeHonor",
    eyebrow: "Civic Recognition",
    caption: "Honored by police leadership for sustained frontline public health service.",
  },
  {
    key: "graceCancer",
    eyebrow: "Public Health Partnership",
    caption: "Collaboration with Grace Cancer Foundation for early community cancer and oral screening.",
  },
  {
    key: "guinnessCertificate",
    eyebrow: "Feb 3, 2019 · Global Milestone",
    caption: "Official Guinness World Records participation honor in large-scale preventive community health.",
    contain: true,
  },
] as const;

export default function CampsPage() {
  return (
    <>
      {/* Editorial Page Header */}
      <section className="bg-white pb-12 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
                <span aria-hidden="true" className="h-px w-8 bg-[#00218F]" />
                ADC Smiles &amp; WCWO · Public Health Outreach
              </p>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#00218F] sm:text-5xl lg:leading-[1.08]">
                2,000+ free dental &amp; community medical camps across 4 states.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
                Through{" "}
                <strong className="font-semibold text-[#0F172A]">
                  {CLINIC.foundationName} (ADC Smiles)
                </strong>{" "}
                and as Head of Medical Missions at{" "}
                <strong className="font-semibold text-[#0F172A]">
                  World Care Welfare Organization (WCWO)
                </strong>
                , {CLINIC.doctorName} leads regular monthly camps for schools,
                orphanages, senior citizens, and remote villages.
              </p>
            </div>

            <a
              href="#camp-form"
              className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#0171E3] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#005BB8] lg:self-auto"
            >
              Request a Free Camp
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Impact Authority Band */}
      <ImpactCounters />

      {/* Field Photography Documentary Gallery */}
      <section
        aria-labelledby="field-gallery-heading"
        className="border-b border-slate-200 bg-[#F8FAFC] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
              Documentary Field Archive
            </p>
            <h2
              id="field-gallery-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#00218F] sm:text-4xl"
            >
              Moments from schools, villages &amp; civic recognitions.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              Unstaged field photographs from ADC Smiles school drives, WCWO
              outreach, Grace Cancer Foundation partnerships, and the February
              2019 Guinness World Record milestone.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FIELD_GALLERY.map((item) => {
              const media = MEDIA[item.key];
              return (
                <figure
                  key={item.key}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden ${
                      item.contain ? "bg-[#F8FAFC] p-3" : "bg-slate-100"
                    }`}
                  >
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={
                        item.contain
                          ? "object-contain p-2"
                          : "object-cover object-top"
                      }
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0171E3]">
                        {item.eyebrow}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1E293B]">
                        {item.caption}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* ADC Smiles + WCWO Editorial Showcase & Live Camp Request Form */}
      <HumanitarianSection />
    </>
  );
}
