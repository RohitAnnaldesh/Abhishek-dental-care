import { CLINIC, CLINIC_FAQS, CORE_TREATMENTS } from "@/data/clinic-data";

export function StructuredData() {
  const siteUrlRaw = process.env.NEXT_PUBLIC_SITE_URL;
  const siteUrl = (
    typeof siteUrlRaw === "string" && siteUrlRaw.trim()
      ? siteUrlRaw.trim()
      : "https://abhishekdentalcare.com"
  ).replace(/\/$/, "");

  const clinicId = `${siteUrl}/#clinic`;
  const doctorId = `${siteUrl}/#doctor`;
  const faqId = `${siteUrl}/#faq`;

  const structuredGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Dentist", "MedicalClinic", "LocalBusiness"],
        "@id": clinicId,
        name: CLINIC.name,
        alternateName: CLINIC.foundationName,
        url: siteUrl,
        telephone: "+91-95050-61316",
        email: CLINIC.email,
        image: `${siteUrl}/images/brand/logo.webp`,
        priceRange: "₹₹",
        paymentAccepted: "Cash, UPI, Pay at Clinic",
        currenciesAccepted: "INR",
        medicalSpecialty: "Dentistry",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "1-6-212/24, Opposite MNR Restaurant, Parsigutta X Roads, Gangaputra Nagar, Sanjeevipuram, Musheerabad",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          postalCode: "500020",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: CLINIC.geo.lat,
          longitude: CLINIC.geo.lng,
        },
        hasMap: CLINIC.mapsDirectionsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "09:00",
            closes: "21:30",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: CLINIC.rating,
          reviewCount: CLINIC.reviewCount,
          bestRating: 5,
          worstRating: 1,
        },
        founder: {
          "@id": doctorId,
        },
        availableService: CORE_TREATMENTS.map((treatment) => ({
          "@type": "MedicalProcedure",
          name: treatment.name,
          description: treatment.description,
        })),
      },
      {
        "@type": "Person",
        "@id": doctorId,
        name: CLINIC.doctorName,
        honorificSuffix: CLINIC.credentials,
        jobTitle: "Dental Surgeon, Public Health Practitioner & Humanitarian",
        description:
          "Dr. Motika Abhishek (BDS., MPH.) is a Hyderabad-based dental surgeon practicing since 2015 at Parsigutta X Roads, Musheerabad, and a public health humanitarian behind 2,000+ free medical & dental camps, Guinness World Record Honor (Feb 3, 2019), ADC Smiles, and WCWO.",
        url: siteUrl,
        telephone: "+91-95050-61316",
        email: CLINIC.email,
        image: `${siteUrl}/images/doctor/dr-abhishek.webp`,
        worksFor: {
          "@id": clinicId,
        },
        memberOf: [
          {
            "@type": "Organization",
            name: "World Care Welfare Organization (WCWO)",
          },
          {
            "@type": "Organization",
            name: "ADC Smiles — Abhishek Dental Care and Health Foundation",
          },
        ],
        knowsAbout: [
          "General Dentistry",
          "Painless Root Canal Treatment",
          "Dental Implants",
          "Laser Dentistry",
          "Wisdom Tooth Extraction",
          "Oral and Maxillofacial Surgery",
          "Public Health",
          "Community Dental & Medical Camps",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: CLINIC_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  // Escape '<' to prevent breaking out of the JSON-LD script block
  const jsonLd = JSON.stringify(structuredGraph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
