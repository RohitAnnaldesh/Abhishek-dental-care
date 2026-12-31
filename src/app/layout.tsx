import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { StructuredData } from "@/components/StructuredData";
import { ToastProvider } from "@/components/MotionPrimitives";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { CLINIC } from "@/data/clinic-data";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "500 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://abhishekdentalcare.com"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${CLINIC.name} | ${CLINIC.doctorName} — Parsigutta, Musheerabad, Hyderabad`,
    template: `%s | ${CLINIC.name}`,
  },
  description:
    "Gentle, ethical dental care by Dr. Motika Abhishek (BDS., MPH.) at Parsigutta X Roads, Musheerabad, Hyderabad. 4.9★ rated across 160+ patient reviews for painless RCT, implants, extractions & 2,000+ free medical camps.",
  keywords: [
    "Abhishek Dental Care & Poly Clinic",
    "Dr. Motika Abhishek",
    "Dentist in Parsigutta Hyderabad",
    "Dentist in Musheerabad Hyderabad",
    "Painless Root Canal Treatment Hyderabad",
    "Dental Implants Musheerabad",
    "Wisdom Tooth Extraction Hyderabad",
    "ADC Smiles Free Dental Camps",
    "WCWO Medical Missions",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: CLINIC.name,
    title: `${CLINIC.name} | ${CLINIC.doctorName} (${CLINIC.credentials})`,
    description:
      "Trusted clinical dentistry in Parsigutta, Musheerabad, Hyderabad since 2015 — 4.9★ rating across 160+ reviews and 2,000+ free community medical & dental camps.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${CLINIC.name} | ${CLINIC.doctorName}`,
    description:
      "Gentle clinical dentistry in Parsigutta, Musheerabad, Hyderabad (Mon–Sat 9:00 AM – 9:30 PM) & 2,000+ free ADC Smiles and WCWO community health camps.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-[#0F172A] font-sans antialiased selection:bg-[#0171E3]/15 selection:text-[#00218F]">
        <StructuredData />
        <ToastProvider>
          <SmoothScrollProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#00218F] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
            >
              Skip to main content
            </a>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <MobileStickyBar />
          </SmoothScrollProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
