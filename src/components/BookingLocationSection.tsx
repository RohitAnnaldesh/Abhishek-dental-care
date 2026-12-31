"use client";

import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  TrainFront,
} from "lucide-react";
import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/MotionPrimitives";
import { buildWhatsAppUrl, CLINIC } from "@/data/clinic-data";
import { MEDIA } from "@/data/media-manifest";

export interface BookingLocationSectionProps {
  selectedTreatment?: string;
}

export function BookingLocationSection({
  selectedTreatment,
}: BookingLocationSectionProps) {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to book a dental appointment with ${CLINIC.doctorName} at Parsigutta X Roads.`,
  );

  return (
    <section id="book" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0171E3]">
              Book Appointment · Parsigutta X Roads, Hyderabad
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#00218F] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
              Reserve your clinic visit with zero online prepayment.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Choose your treatment and preferred Mon–Sat slot below. You pay
              directly at the clinic after an unhurried, honest consultation
              with {CLINIC.doctorName}.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Pay at Clinic Booking Form */}
          <Reveal className="lg:col-span-7">
            <BookingForm selectedTreatment={selectedTreatment} />
          </Reveal>

          {/* Right: Clinic Location Card + Photos + Lazy Google Map */}
          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0171E3]">
                Clinic Location &amp; Hours
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#00218F]">
                {CLINIC.name}
              </h3>

              <dl className="mt-5 space-y-4 border-t border-slate-200 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0171E3]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#0F172A]">Address</dt>
                    <dd className="mt-0.5 leading-relaxed text-[#475569]">
                      {CLINIC.address}
                    </dd>
                    <dd className="mt-1 text-xs font-medium text-[#00218F]">
                      Plus Code: {CLINIC.plusCode}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <TrainFront
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0171E3]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#0F172A]">
                      Metro &amp; Landmark
                    </dt>
                    <dd className="mt-0.5 text-[#475569]">
                      {CLINIC.metroDistance} · Opposite MNR Restaurant
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0171E3]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-[#0F172A]">
                      Clinic Timings
                    </dt>
                    <dd className="mt-0.5 text-[#475569]">
                      Monday – Saturday: 9:00 AM – 9:30 PM
                    </dd>
                    <dd className="mt-0.5 text-xs font-semibold text-red-700">
                      Sunday Closed
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Call & WhatsApp Direct Actions */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={CLINIC.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#00218F] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00186B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {CLINIC.phoneDisplay}
                </a>
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#00218F]/25 bg-white px-4 py-3 text-sm font-semibold text-[#00218F] transition-colors hover:border-[#00218F] hover:bg-slate-50"
                >
                  <MessageCircle className="h-4 w-4 text-[#0171E3]" aria-hidden="true" />
                  WhatsApp Desk
                </a>
              </div>

              {/* Compact Real Clinic Image Pair */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <Image
                    src={MEDIA.clinicPrimary.src}
                    alt={MEDIA.clinicPrimary.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <Image
                    src={MEDIA.clinicSecondary.src}
                    alt={MEDIA.clinicSecondary.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Lazy-loaded Google Maps Embed */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
              <iframe
                src={CLINIC.mapsEmbedUrl}
                title="Abhishek Dental Care & Poly Clinic Parsigutta Hyderabad Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[250px] w-full border-0"
              />
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-3.5">
                <span className="text-xs font-medium text-[#475569]">
                  Parsigutta X Roads · Musheerabad
                </span>
                <a
                  href={CLINIC.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0171E3] hover:text-[#005BB8]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Open Directions in Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
