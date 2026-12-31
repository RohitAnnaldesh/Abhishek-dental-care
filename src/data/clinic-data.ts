export const CLINIC = {
  name: "Abhishek Dental Care & Poly Clinic",
  foundationName: "Abhishek Dental Care and Health Foundation",
  doctorName: "Dr. Motika Abhishek",
  credentials: "BDS., MPH.",
  role: "Dental Surgeon, Public Health Practitioner & Humanitarian",
  experienceYears: "11+",
  practicingSince: 2015,
  phoneDisplay: "+91 95050 61316",
  phoneHref: "tel:+919505061316",
  whatsappNumber: "919505061316",
  email: "contact@drmotikaabhishek.org",
  address:
    "1-6-212/24, Opposite MNR Restaurant, Parsigutta X Roads, Gangaputra Nagar, Sanjeevipuram, Musheerabad, Hyderabad, Telangana 500020",
  addressShort:
    "Opposite MNR Restaurant, Parsigutta X Roads, Musheerabad, Hyderabad 500020",
  plusCode: "CG85+9RG",
  metroDistance: "Approx. 1.1 km from Musheerabad Metro Station",
  geo: {
    lat: 17.4167,
    lng: 78.5046,
  },
  hoursSummary: "Monday – Saturday, 9:00 AM – 9:30 PM (Sunday Closed)",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Abhishek+Dental+Care+and+Poly+Clinic+Parsigutta+X+Roads+Musheerabad+Hyderabad+500020",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Abhishek+Dental+Care+and+Poly+Clinic+Parsigutta+X+Roads+Hyderabad+500020&output=embed",
  patientVideoUrl: "https://maps.app.goo.gl/C1UdzFgVA9pRJmeZ8",
  rating: 4.9,
  reviewCount: 160,
  ratingLabel: "4.9★ across 160+ patient reviews (Google & Justdial)",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const TREATMENT_TIME_SLOTS = [
  "Morning (9:00 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 5:00 PM)",
  "Evening (5:00 PM – 9:30 PM)",
] as const;

export type TreatmentTimeSlot = (typeof TREATMENT_TIME_SLOTS)[number];

export type SymptomCategoryId = "urgent" | "rct" | "implants" | "prevent";

export interface CoreTreatment {
  id: string;
  number: string;
  name: string;
  shortDesc: string;
  description: string;
  comfortNote: string;
  typicalVisit: string;
  categoryId: SymptomCategoryId;
}

export const CORE_TREATMENTS: readonly CoreTreatment[] = [
  {
    id: "dental-consultation",
    number: "01",
    name: "Dental Consultation",
    shortDesc:
      "Thorough oral examination, clear diagnosis, and honest treatment plan before any procedure.",
    description:
      "Comprehensive clinical evaluation with Dr. Motika Abhishek covering tooth, gum, and bite health. Every finding is explained in plain language with transparent options and zero unnecessary procedures.",
    comfortNote: "Unhurried chairside discussion with step-by-step clarity.",
    typicalVisit: "20–30 mins · Single visit",
    categoryId: "prevent",
  },
  {
    id: "painless-root-canal-treatment",
    number: "02",
    name: "Painless Root Canal Treatment (RCT)",
    shortDesc:
      "Gentle tooth-saving endodontic therapy designed to eliminate infection and relieve severe toothache.",
    description:
      "Modern rotary root canal therapy performed under careful local anesthesia to clear deep decay or pulp infection while preserving your natural tooth structure and restoring comfortable chewing.",
    comfortNote: "Effective local anesthesia with calm, reassuring chairside care.",
    typicalVisit: "45–60 mins · 1–2 visits",
    categoryId: "rct",
  },
  {
    id: "dental-implants",
    number: "03",
    name: "Dental Implants",
    shortDesc:
      "Long-lasting, natural-looking tooth replacement that restores confident chewing and speech.",
    description:
      "Biocompatible titanium dental implants planned around bone health and bite alignment to replace single or multiple missing teeth without compromising adjacent healthy teeth.",
    comfortNote: "Guided placement under local anesthesia with clear healing milestones.",
    typicalVisit: "Planned staged restoration",
    categoryId: "implants",
  },
  {
    id: "laser-dentistry",
    number: "04",
    name: "Laser Dentistry",
    shortDesc:
      "Minimally invasive soft-tissue care with reduced bleeding and faster, calmer recovery.",
    description:
      "Precision dental laser procedures for gum contouring, bacterial decontamination, and soft-tissue care—minimizing post-procedure tenderness and supporting swift healing.",
    comfortNote: "Minimally invasive precision with minimal discomfort.",
    typicalVisit: "30–45 mins · Single visit",
    categoryId: "rct",
  },
  {
    id: "wisdom-tooth-extraction",
    number: "05",
    name: "Wisdom Tooth Extraction",
    shortDesc:
      "Safe, gentle removal of impacted or painful wisdom teeth with clear post-care guidance.",
    description:
      "Careful clinical and surgical extraction for aching, decayed, or impacted third molars, prioritizing tissue preservation, strict sterilization, and smooth recovery at home.",
    comfortNote: "Thorough numbing and gentle elevation to keep you relaxed.",
    typicalVisit: "30–45 mins · Same-day relief",
    categoryId: "urgent",
  },
  {
    id: "bleeding-gums-treatment",
    number: "06",
    name: "Bleeding Gums Treatment",
    shortDesc:
      "Targeted periodontal care to stop gum bleeding, tenderness, and persistent bad breath.",
    description:
      "Gentle scaling, subgingival cleaning, and tailored gum-care protocols that resolve gingivitis and early periodontal inflammation before it threatens supporting tooth structures.",
    comfortNote: "Ultrasonic gentle cleaning tailored for sensitive gums.",
    typicalVisit: "30–45 mins · Single visit",
    categoryId: "urgent",
  },
  {
    id: "oral-maxillofacial-surgery",
    number: "07",
    name: "Oral & Maxillofacial Surgery",
    shortDesc:
      "Specialized minor oral surgical procedures executed under strict aseptic hospital-grade protocols.",
    description:
      "Experienced surgical care for complex extractions, impacted teeth, minor jaw and soft-tissue procedures, supported by thorough pre-op assessment and attentive follow-up.",
    comfortNote: "Strict sterilization, calm monitoring, and clear recovery instructions.",
    typicalVisit: "45–60 mins · Follow-up included",
    categoryId: "implants",
  },
  {
    id: "preventive-check-ups",
    number: "08",
    name: "Preventive Check-ups",
    shortDesc:
      "Routine six-monthly dental check-ups, cleanings, and early cavity screening for every age group.",
    description:
      "Proactive oral health reviews for children, adults, and seniors—catching enamel wear, early cavities, and gum irritation long before they require complex treatment.",
    comfortNote: "Child-friendly, senior-friendly, and completely painless.",
    typicalVisit: "20–30 mins · Recommended every 6 months",
    categoryId: "prevent",
  },
] as const;

export interface SymptomTab {
  id: SymptomCategoryId;
  label: string;
  headline: string;
  description: string;
  recommendedTreatment: string;
  matchedTreatments: readonly string[];
  comfortNote: string;
  visitTiming: string;
  ctaLabel: string;
  imageKey: "clinicPrimary" | "clinicSecondary" | "heroBpCare" | "adcSmilesGirl";
}

export const SYMPTOM_TABS: readonly SymptomTab[] = [
  {
    id: "urgent",
    label: "Tooth Pain / Urgent",
    headline: "Sudden toothache, swollen gums, or wisdom tooth discomfort?",
    description:
      "Don't wait through throbbing pain or bleeding gums. Dr. Motika Abhishek prioritizes prompt diagnosis and calm same-day pain relief so you leave comfortable and clear on the next step.",
    recommendedTreatment: "Wisdom Tooth Extraction",
    matchedTreatments: [
      "Wisdom Tooth Extraction",
      "Bleeding Gums Treatment",
      "Dental Consultation",
    ],
    comfortNote:
      "Priority same-day relief slots available Mon–Sat from 9:00 AM to 9:30 PM.",
    visitTiming: "30–45 mins · Same-day assessment",
    ctaLabel: "Book Urgent Relief",
    imageKey: "clinicPrimary",
  },
  {
    id: "rct",
    label: "Restore & Root Canal",
    headline: "Deep sensitivity to hot or cold, or a cracked aching tooth?",
    description:
      "Saving your natural tooth is always our first priority. Painless Root Canal Treatment and gentle Laser Dentistry clear infection thoroughly while keeping every step transparent and stress-free.",
    recommendedTreatment: "Painless Root Canal Treatment (RCT)",
    matchedTreatments: [
      "Painless Root Canal Treatment (RCT)",
      "Laser Dentistry",
      "Dental Consultation",
    ],
    comfortNote:
      "Modern anesthesia and gentle rotary technique trusted by anxious patients.",
    visitTiming: "45–60 mins · 1–2 comfortable visits",
    ctaLabel: "Book Painless RCT",
    imageKey: "clinicSecondary",
  },
  {
    id: "implants",
    label: "Missing Teeth / Implants",
    headline: "Looking for stable, natural-feeling replacement for missing teeth?",
    description:
      "Restore comfortable chewing and facial harmony with precision Dental Implants and experienced Oral & Maxillofacial Surgery—planned honestly around long-term oral health and fair pricing.",
    recommendedTreatment: "Dental Implants",
    matchedTreatments: [
      "Dental Implants",
      "Oral & Maxillofacial Surgery",
      "Dental Consultation",
    ],
    comfortNote:
      "Clear written treatment roadmap with Pay at Clinic transparency.",
    visitTiming: "Staged clinical care with thorough follow-up",
    ctaLabel: "Book Implant Consult",
    imageKey: "heroBpCare",
  },
  {
    id: "prevent",
    label: "Prevent & Brighten",
    headline: "Ready for a routine family check-up, gentle cleaning, or second opinion?",
    description:
      "Regular preventive dentistry protects children, adults, and seniors from avoidable pain and expense. Get an unhurried exam, honest advice, and simple daily habits tailored to your teeth.",
    recommendedTreatment: "Preventive Check-ups",
    matchedTreatments: [
      "Preventive Check-ups",
      "Dental Consultation",
      "Bleeding Gums Treatment",
    ],
    comfortNote:
      "Zero pressure, clear explanations, and welcoming care for kids and elders.",
    visitTiming: "20–30 mins · Single relaxed visit",
    ctaLabel: "Book Preventive Check-up",
    imageKey: "adcSmilesGirl",
  },
] as const;

export interface StoryChapter {
  id: string;
  number: string;
  year: string;
  location: string;
  title: string;
  summary: string;
  paragraphs: readonly string[];
  highlights: readonly string[];
  imageKey:
    | "clinicPrimary"
    | "immUpTeam"
    | "guinnessCertificate"
    | "frontlinePpe";
}

export const STORY_CHAPTERS: readonly StoryChapter[] = [
  {
    id: "parsigutta-clinical-ethics",
    number: "01",
    year: "2015",
    location: "Parsigutta X Roads, Musheerabad · Hyderabad",
    title: "Founding Abhishek Dental Care on Clinical Ethics & Dignity",
    summary:
      "Building a neighborhood poly clinic where every patient—regardless of income—receives gentle, honest dentistry.",
    paragraphs: [
      "When Dr. Motika Abhishek (BDS., MPH.) began practicing in 2015 at Parsigutta X Roads in Musheerabad, he built Abhishek Dental Care & Poly Clinic around a simple promise: explain every option clearly, prioritize pain-free clinical precision, and never turn away someone in genuine need.",
      "Over 11+ years, families across Musheerabad, Secunderabad, and even returning patients visiting from overseas have come to trust the clinic's calm chairside manner, ethical pricing, and compassionate free care for orphans, elders, and underserved neighbors.",
    ],
    highlights: [
      "Practicing clinical dentistry & public health since 2015",
      "EHS Panel Doctor & IDA Public Health Award selectee",
      "4.9★ patient trust across 160+ Google & Justdial reviews",
    ],
    imageKey: "clinicPrimary",
  },
  {
    id: "community-mobile-camps",
    number: "02",
    year: "2016–2017",
    location: "Telangana & Uttar Pradesh",
    title: "Taking Dental & Public Health Beyond Clinic Walls",
    summary:
      "Launching regular monthly outreach camps across government schools, orphanages, and rural villages.",
    paragraphs: [
      "Recognizing that preventable oral and general health issues disproportionately burden rural families and school children, Dr. Abhishek combined his Master of Public Health training with hands-on grassroots medical missions.",
      "Through the Abhishek Dental Care and Health Foundation (ADC Smiles) and as Head of Medical Missions at World Care Welfare Organization (WCWO), he helped build a steady cadence of 4–5 free medical and dental camps every month—scaling across Telangana and Uttar Pradesh into more than 2,000 community camps.",
    ],
    highlights: [
      "2,000+ free dental & general health camps conducted",
      "4–5 regular monthly drives across schools, orphanages & villages",
      "Preventive screenings, oral hygiene education & free medicines",
    ],
    imageKey: "immUpTeam",
  },
  {
    id: "guinness-world-record-honor",
    number: "03",
    year: "Feb 3, 2019",
    location: "Hyderabad, Telangana",
    title: "Guinness World Record Honor in Preventive Community Health",
    summary:
      "National and global recognition for large-scale public health mobilization and frontline civic service.",
    paragraphs: [
      "On February 3, 2019, Dr. Motika Abhishek earned a Guinness World Record Honor alongside civic and public health partners for high-impact community health mobilization—highlighting what coordinated volunteer medicine can accomplish.",
      "Alongside collaborations with Grace Cancer Foundation and honors from civic and police leaders, the milestone strengthened partnerships that enabled free spectacles distribution, early disease detection, and sustained school dental programs.",
    ],
    highlights: [
      "Guinness World Record Honor — February 3, 2019",
      "Public health collaboration with Grace Cancer Foundation",
      "Recognized by community & police leadership for civic outreach",
    ],
    imageKey: "guinnessCertificate",
  },
  {
    id: "health-on-wheels-ongoing",
    number: "04",
    year: "2020–Present",
    location: "West Bengal, Manipur & Telangana",
    title: "#HealthOnWheels, Frontline Relief & Cross-State Missions",
    summary:
      "Extending mobile medical care to remote communities during crises and everyday health gaps alike.",
    paragraphs: [
      "From pandemic frontline PPE outreach to mobile medical units under West Bengal's #HealthOnWheels initiative and humanitarian relief camps in Manipur, Dr. Abhishek and WCWO volunteers have repeatedly taken clinical care directly to families far from hospitals.",
      "Today, every clinical visit at Parsigutta X Roads stands alongside this living humanitarian commitment—keeping compassionate, accessible healthcare at the center of both the clinic and the foundation.",
    ],
    highlights: [
      "Active cross-state outreach across Telangana, UP, West Bengal & Manipur",
      "West Bengal #HealthOnWheels mobile health initiative",
      "Continuous school dental camps & elder spectacles/BP drives",
    ],
    imageKey: "frontlinePpe",
  },
] as const;

export interface ImpactStat {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export const IMPACT_STATS: readonly ImpactStat[] = [
  {
    value: 11,
    suffix: "+",
    label: "Years of Service",
    detail: "Clinical dentistry & public health since 2015",
  },
  {
    value: 2000,
    suffix: "+",
    label: "Free Medical Camps",
    detail: "4–5 regular monthly drives across schools & villages",
  },
  {
    value: 4.9,
    suffix: "★",
    decimals: 1,
    label: "Patient Rating",
    detail: "160+ verified reviews on Google & Justdial",
  },
  {
    value: 4,
    suffix: " States",
    label: "Cross-State Outreach",
    detail: "Telangana, Uttar Pradesh, West Bengal & Manipur",
  },
] as const;

export interface MissionProgram {
  id: string;
  sectionKey: "ADC Smiles" | "WCWO";
  eyebrow: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: readonly string[];
  ctaLabel: string;
  primaryImageKey: "adcSmilesGirl" | "wcwoBanner";
  secondaryImageKey: "adcSmilesTeaching" | "spectsDistribution";
}

export const MISSIONS: {
  readonly adcSmiles: MissionProgram;
  readonly wcwo: MissionProgram;
} = {
  adcSmiles: {
    id: "adc-smiles",
    sectionKey: "ADC Smiles",
    eyebrow: "ABHISHEK DENTAL CARE AND HEALTH FOUNDATION",
    title: "ADC Smiles — Free School & Children's Dental Camps",
    subtitle: "Protecting young smiles before tooth decay interrupts a child's schooling.",
    summary:
      "Through ADC Smiles, Dr. Motika Abhishek and volunteer dental teams visit government schools, orphanages, and underserved neighborhoods to deliver free dental check-ups, preventive education, and joyful oral hygiene instruction for children.",
    highlights: [
      "Free comprehensive oral screenings for school children & orphanage residents",
      "Hands-on brushing demonstrations & preventive cavity awareness workshops",
      "Follow-up referrals and compassionate free treatment for children in need",
      "4–5 community drives conducted every month across Hyderabad & Telangana",
    ],
    ctaLabel: "Request an ADC Smiles School Camp",
    primaryImageKey: "adcSmilesGirl",
    secondaryImageKey: "adcSmilesTeaching",
  },
  wcwo: {
    id: "wcwo",
    sectionKey: "WCWO",
    eyebrow: "WORLD CARE WELFARE ORGANIZATION · MEDICAL MISSIONS",
    title: "WCWO — Community Health, #HealthOnWheels & Relief Camps",
    subtitle: "Bringing doctors, screenings, spectacles, and essential relief to underserved communities.",
    summary:
      "As Head of Medical Missions at World Care Welfare Organization (WCWO), Dr. Motika Abhishek leads multi-specialty public health drives spanning Telangana, Uttar Pradesh, West Bengal (#HealthOnWheels), and Manipur—serving elders, daily-wage families, and remote villages.",
    highlights: [
      "Multi-specialty general health, blood pressure, dental & vision screenings",
      "Free spectacles distribution and essential medicines for senior citizens",
      "Cross-state #HealthOnWheels mobile outreach in West Bengal, UP & Manipur",
      "Over 2,000 free community medical camps organized with civic & NGO partners",
    ],
    ctaLabel: "Request a WCWO Community Camp",
    primaryImageKey: "wcwoBanner",
    secondaryImageKey: "spectsDistribution",
  },
} as const;

export interface VerifiedReview {
  id: string;
  author: string;
  source: "Google Review" | "Justdial Verified";
  rating: number;
  treatmentTag: string;
  quote: string;
  verifiedNote: string;
}

export const VERIFIED_REVIEWS: readonly VerifiedReview[] = [
  {
    id: "review-painless-extraction",
    author: "Verified Patient · Musheerabad",
    source: "Google Review",
    rating: 5,
    treatmentTag: "Wisdom Tooth Extraction",
    quote:
      "I was genuinely nervous before my tooth extraction, but Dr. Motika Abhishek explained each step calmly and completed the procedure completely painlessly. Recovery was smooth with zero complications.",
    verifiedNote: "Parsigutta X Roads Clinic Visit",
  },
  {
    id: "review-clear-explanations",
    author: "Verified Family Patient · Hyderabad",
    source: "Google Review",
    rating: 5,
    treatmentTag: "Painless Root Canal (RCT)",
    quote:
      "What stands out most is his patience and honesty. He takes time to explain the X-ray and exact cause of tooth pain without rushing or recommending unnecessary work, and the charges are very reasonable.",
    verifiedNote: "Multi-visit Family Patient",
  },
  {
    id: "review-compassionate-free-care",
    author: "Community Member · Secunderabad",
    source: "Google Review",
    rating: 5,
    treatmentTag: "Compassionate Community Care",
    quote:
      "A rare doctor with true humanitarian spirit. Beyond his spotless clinic care, Dr. Abhishek regularly treats orphans, elderly patients, and families in financial difficulty free of cost with full respect.",
    verifiedNote: "Clinic & Community Outreach",
  },
  {
    id: "review-returning-us-patient",
    author: "Returning NRI Patient · Visiting from US",
    source: "Google Review",
    rating: 5,
    treatmentTag: "Dental Implants & Restorative Care",
    quote:
      "Whenever I travel back from the United States to Hyderabad, I schedule my dental care here. Clean clinical protocols, clear communication, and trustworthy work at ethical pricing.",
    verifiedNote: "Long-term Returning Patient",
  },
  {
    id: "review-justdial-affordable",
    author: "Verified Local Patient · Parsigutta",
    source: "Justdial Verified",
    rating: 5,
    treatmentTag: "Preventive & Gum Care",
    quote:
      "Very accessible right opposite MNR Restaurant at Parsigutta X Roads. Hygienic clinic, friendly approach with children and senior citizens, and completely transparent Pay at Clinic consultations.",
    verifiedNote: "4.9★ Rated Across 160+ Reviews",
  },
] as const;

export interface ClinicFaq {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC_FAQS: readonly ClinicFaq[] = [
  {
    id: "clinic-timings",
    question: "What are the clinic timings and is the clinic open on Sundays?",
    answer:
      "Abhishek Dental Care & Poly Clinic is open Monday through Saturday from 9:00 AM to 9:30 PM across Morning (9:00 AM – 12:30 PM), Afternoon (12:30 PM – 5:00 PM), and Evening (5:00 PM – 9:30 PM) slots. The clinic is closed on Sundays.",
  },
  {
    id: "painless-procedures",
    question: "Are root canal treatments and wisdom tooth extractions painful?",
    answer:
      "Patient comfort is central to every procedure. Dr. Motika Abhishek uses careful local anesthesia, modern rotary endodontics, and gentle extraction techniques—explaining every step clearly so even anxious patients feel calm and pain-free.",
  },
  {
    id: "location-metro",
    question: "Where is the clinic located and how far is it from the Metro?",
    answer:
      "We are located at 1-6-212/24, Opposite MNR Restaurant, Parsigutta X Roads, Gangaputra Nagar, Sanjeevipuram, Musheerabad, Hyderabad, Telangana 500020 (Plus Code: CG85+9RG)—approximately 1.1 km from Musheerabad Metro Station.",
  },
  {
    id: "pay-at-clinic",
    question: "Do I need to pay online to book an appointment?",
    answer:
      "No online prepayment is required. All appointments booked through our website or WhatsApp (+91 95050 61316) follow a simple Pay at Clinic policy with transparent, ethical fees discussed clearly before any treatment begins.",
  },
  {
    id: "request-free-camp",
    question: "How can a school, orphanage, or community request a free dental or medical camp?",
    answer:
      "Schools, NGOs, resident welfare associations, and community leaders can submit the Free Camp Request Form under ADC Smiles (school & children's dental camps) or WCWO (community medical & spectacles camps). Our outreach team reviews venue details and coordinates directly by phone.",
  },
  {
    id: "ethical-pricing",
    question: "How does Dr. Motika Abhishek ensure ethical and accessible dental care?",
    answer:
      "Every consultation begins with an honest diagnosis and written clarity on necessary versus optional treatments—never inflated billing. Through the clinic and foundation, free care is also extended to orphans, elderly individuals, and underserved families in genuine need.",
  },
] as const;

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Treatments", href: "/treatments" },
  { label: "Our Story", href: "/#story" },
  { label: "Free Camps", href: "/camps" },
  { label: "Patient Voices", href: "/#patient-voices" },
  { label: "Book Visit", href: "/book" },
] as const;
