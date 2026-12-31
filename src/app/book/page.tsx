import { Clock, MapPin, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { BookingLocationSection } from "@/components/BookingLocationSection";
import { FaqSection } from "@/components/FaqSection";
import { CLINIC } from "@/data/clinic-data";

export const metadata: Metadata = {
  title: "Book Appointment (Pay at Clinic) — Parsigutta, Hyderabad",
  description:
    "Book a dental appointment online with Dr. Motika Abhishek (BDS., MPH.) at Abhishek Dental Care & Poly Clinic, Opposite MNR Restaurant, Parsigutta X Roads, Musheerabad, Hyderabad. Pay at Clinic · Mon–Sat 9:00 AM – 9:30 PM.",
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: `Book Appointment (Pay at Clinic) | ${CLINIC.name}`,
    description:
      "Schedule your Mon–Sat visit at Parsigutta X Roads, Musheerabad, Hyderabad with zero online prepayment.",
    url: "/book",
  },
};

interface BookPageProps {
  searchParams: Promise<{ treatment?: string | string[] }>;
}

export default async function BookPage({ searchParams }: BookPageProps) {
  const params = await searchParams;
  const rawTreatment = params.treatment;
  const initialTreatment = Array.isArray(rawTreatment)
    ? rawTreatment[0]
    : rawTreatment;

  return (
    <>
      {/* Editorial Page Header */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] pb-10 pt-12 sm:pt-16 lg:pb-12 lg:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
              <span aria-hidden="true" className="h-px w-8 bg-[#00218F]" />
              Pay at Clinic · No Online Prepayment
            </p>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#00218F] sm:text-5xl lg:leading-[1.08]">
              Book your visit at Abhishek Dental Care.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              Choose your preferred treatment and Monday–Saturday slot with{" "}
              <strong className="font-semibold text-[#0F172A]">
                {CLINIC.doctorName} ({CLINIC.credentials})
              </strong>{" "}
              at Parsigutta X Roads, Musheerabad.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-[#00218F]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5">
                <ShieldCheck className="h-4 w-4 text-[#0171E3]" aria-hidden="true" />
                Pay at Clinic Only
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5">
                <Clock className="h-4 w-4 text-[#0171E3]" aria-hidden="true" />
                Mon–Sat 9:00 AM – 9:30 PM (Sun Closed)
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5">
                <MapPin className="h-4 w-4 text-[#0171E3]" aria-hidden="true" />
                {CLINIC.metroDistance}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Booking Form & Parsigutta Location + Map */}
      <BookingLocationSection selectedTreatment={initialTreatment} />

      {/* Practical Patient FAQs */}
      <FaqSection />
    </>
  );
}
