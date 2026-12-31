import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { CLINIC } from "@/data/clinic-data";

export const metadata: Metadata = {
  title: `${CLINIC.name} | ${CLINIC.doctorName} (${CLINIC.credentials}) — Parsigutta, Hyderabad`,
  description:
    "Gentle, ethical dental care by Dr. Motika Abhishek (BDS., MPH.) at Parsigutta X Roads, Musheerabad, Hyderabad. 4.9★ across 160+ patient reviews for painless RCT, implants, extractions & 2,000+ free ADC Smiles and WCWO community medical camps.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${CLINIC.name} | ${CLINIC.doctorName} — Parsigutta, Hyderabad`,
    description:
      "4.9★ rated clinical dentistry in Parsigutta, Musheerabad since 2015, alongside 2,000+ free ADC Smiles & WCWO community dental and medical camps.",
    url: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
