import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CLINIC, CORE_TREATMENTS } from "@/data/clinic-data";
import { MEDIA } from "@/data/media-manifest";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments" },
  { label: "Free Camps (ADC Smiles & WCWO)", href: "/camps" },
  { label: "Book Appointment", href: "/book" },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#00218F] pb-28 pt-16 text-white md:pb-12 lg:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Mission Summary */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={MEDIA.logoWhite.src}
                alt={MEDIA.logoWhite.alt}
                width={48}
                height={48}
                sizes="48px"
                className="h-12 w-auto object-contain"
              />
              <div>
                <span className="block font-display text-lg font-extrabold tracking-tight text-white">
                  Abhishek Dental Care
                </span>
                <span className="block text-xs font-medium text-blue-200">
                  {CLINIC.doctorName} · {CLINIC.credentials}
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-blue-100/90">
              Trusted, pain-free clinical dentistry at Parsigutta X Roads,
              Musheerabad since {CLINIC.practicingSince}—standing alongside{" "}
              {CLINIC.foundationName} (ADC Smiles) and WCWO medical missions
              with 2,000+ free community camps.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-blue-100">
              <span>{CLINIC.rating.toFixed(1)}★</span>
              <span aria-hidden="true">·</span>
              <span>{CLINIC.reviewCount}+ Patient Reviews (Google &amp; Justdial)</span>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-blue-100/90 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Treatments */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
              Core Treatments
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {CORE_TREATMENTS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/treatments#${item.id}`}
                    className="inline-flex min-h-[32px] items-center text-blue-100/90 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic & Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
              Clinic &amp; Contact
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-blue-100/90">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{CLINIC.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-blue-300"
                  aria-hidden="true"
                />
                <a
                  href={CLINIC.phoneHref}
                  className="font-semibold text-white hover:underline"
                >
                  {CLINIC.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                  aria-hidden="true"
                />
                <span>Mon–Sat 9:00 AM – 9:30 PM · Sun Closed</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-blue-300"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${CLINIC.email}`}
                  className="break-all hover:text-white hover:underline"
                >
                  {CLINIC.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={CLINIC.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/25 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  Google Maps Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Copyright Bar */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-blue-200/90 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {CLINIC.name} · {CLINIC.doctorName} (
            {CLINIC.credentials})
          </p>
          <p>{CLINIC.foundationName} · Parsigutta, Musheerabad, Hyderabad</p>
        </div>
      </div>
    </footer>
  );
}
