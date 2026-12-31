import { ArrowRight, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SymptomSelector } from "@/components/SymptomSelector";
import { buildWhatsAppUrl, CLINIC } from "@/data/clinic-data";

export const metadata: Metadata = {
  title: "Dental Treatments in Parsigutta & Musheerabad, Hyderabad",
  description:
    "Explore painless Root Canal Treatment (RCT), Dental Implants, Laser Dentistry, Wisdom Tooth Extraction, Bleeding Gums care, Oral Surgery & Preventive Check-ups by Dr. Motika Abhishek (BDS., MPH.) in Parsigutta, Hyderabad.",
  alternates: {
    canonical: "/treatments",
  },
  openGraph: {
    title: `Dental Treatments | ${CLINIC.name}`,
    description:
      "8 core dental treatments in Parsigutta, Musheerabad, Hyderabad with transparent Pay at Clinic consultations and gentle, anxiety-free care.",
    url: "/treatments",
  },
};

export default function TreatmentsPage() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to ask about dental treatments with ${CLINIC.doctorName}.`,
  );

  return (
    <>
      {/* Editorial Page Header */}
      <section className="bg-white pb-12 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
              <span aria-hidden="true" className="h-px w-8 bg-[#00218F]" />
              Clinical Dentistry · Parsigutta X Roads, Hyderabad
            </p>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#00218F] sm:text-5xl lg:leading-[1.08]">
              Gentle, ethical dental treatments tailored to every patient.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              Every appointment with{" "}
              <strong className="font-semibold text-[#0F172A]">
                {CLINIC.doctorName} ({CLINIC.credentials})
              </strong>{" "}
              begins with a calm examination and plain-language diagnosis—never
              rushed, never oversold, and backed by 11+ years of clinical care
              in Musheerabad.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#00218F]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1.5">
                <ShieldCheck className="h-4 w-4 text-[#0171E3]" aria-hidden="true" />
                Pay at Clinic · Transparent Fees
              </span>
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1.5">
                Mon–Sat · 9:00 AM – 9:30 PM
              </span>
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-3.5 py-1.5">
                {CLINIC.rating.toFixed(1)}★ · {CLINIC.reviewCount}+ Patient Reviews
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Symptom-to-Treatment Interactive Guide & All 8 Core Treatments */}
      <SymptomSelector compactHeading />

      {/* Clinic Booking CTA Band */}
      <section className="bg-[#00218F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                Pay at Clinic · Zero Online Prepayment
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready for calm, clear dental care in Parsigutta?
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-blue-100">
                Book your preferred Monday–Saturday slot online in under a
                minute, or speak directly with our clinic desk for urgent tooth
                pain relief.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <Link
                href="/book"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#0171E3] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#005BB8]"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={CLINIC.phoneHref}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
