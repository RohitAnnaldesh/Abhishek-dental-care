export interface MediaItem {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export const MEDIA = {
  logo: {
    src: "/images/brand/logo.webp",
    width: 320,
    height: 320,
    alt: "Abhishek Dental Care and Health Foundation emblem logo",
  },
  logoWhite: {
    src: "/images/brand/logo-white.png",
    width: 560,
    height: 560,
    alt: "Abhishek Dental Care white monogram logo for dark surfaces",
  },
  drPortrait: {
    src: "/images/doctor/dr-abhishek.webp",
    width: 1080,
    height: 1620,
    alt: "Dr. Motika Abhishek (BDS, MPH), Dental Surgeon and Public Health Practitioner in Hyderabad",
  },
  heroAward: {
    src: "/images/doctor/hero-award.webp",
    width: 1920,
    height: 1080,
    alt: "Dr. Motika Abhishek receiving public health recognition award on stage",
  },
  guinnessCertificate: {
    src: "/images/doctor/guinness-certificate.webp",
    width: 1200,
    height: 1498,
    alt: "Official Guinness World Records participation certificate awarded to Dr. Motika Abhishek on February 3, 2019",
  },
  policeHonor: {
    src: "/images/doctor/police-honor.webp",
    width: 1280,
    height: 1371,
    alt: "Dr. Motika Abhishek honored by police leadership for community health and frontline service",
  },
  graceCancer: {
    src: "/images/doctor/grace-cancer-foundation.webp",
    width: 1440,
    height: 1790,
    alt: "Dr. Motika Abhishek with Grace Cancer Foundation leadership collaborating on community cancer and dental screening",
  },
  wcwoBanner: {
    src: "/images/camps/wcwo-banner.webp",
    width: 1680,
    height: 1740,
    alt: "World Care Welfare Organisation (WCWO) free community medical camp banner and outreach team",
  },
  adcSmilesGirl: {
    src: "/images/camps/adc-smiles-girl.webp",
    width: 1680,
    height: 1317,
    alt: "Dr. Motika Abhishek examining a young schoolgirl during a free ADC Smiles oral hygiene and dental check-up camp",
  },
  adcSmilesTeaching: {
    src: "/images/camps/adc-smiles-teaching.webp",
    width: 1280,
    height: 1810,
    alt: "Dr. Motika Abhishek teaching proper brushing technique to schoolchildren during an ADC Smiles camp",
  },
  adcSmilesHappyGirl: {
    src: "/images/camps/adc-smiles-happy-girl.webp",
    width: 572,
    height: 710,
    alt: "Young student smiling after receiving a free dental screening and toothbrush kit at an ADC Smiles drive",
  },
  schoolCampWide: {
    src: "/images/camps/school-camp-wide.webp",
    width: 1680,
    height: 1260,
    alt: "Wide view of students lined up for a free school dental screening camp organized by Dr. Motika Abhishek",
  },
  schoolGirlsClass: {
    src: "/images/camps/school-girls-class.webp",
    width: 1440,
    height: 1920,
    alt: "Classroom of schoolgirls learning preventive oral health habits during a free ADC Smiles awareness session",
  },
  immUpTeam: {
    src: "/images/camps/imm-up-team.webp",
    width: 1920,
    height: 960,
    alt: "Medical volunteers and Dr. Motika Abhishek during cross-state community health outreach in Uttar Pradesh",
  },
  frontlinePpe: {
    src: "/images/camps/frontline-ppe.webp",
    width: 1600,
    height: 736,
    alt: "Dr. Motika Abhishek and frontline medical team in full PPE delivering community healthcare during emergency outreach",
  },
  outreachElders: {
    src: "/images/camps/outreach-elders.webp",
    width: 1600,
    height: 1163,
    alt: "Dr. Motika Abhishek providing compassionate free dental and general health check-ups to elderly community members",
  },
  campRelief: {
    src: "/images/camps/camp-relief.webp",
    width: 1440,
    height: 1569,
    alt: "Community relief and free medical aid distribution camp led by Dr. Motika Abhishek and volunteers",
  },
  spectsDistribution: {
    src: "/images/camps/spects-distribution.webp",
    width: 1600,
    height: 927,
    alt: "Free reading spectacles distribution for senior citizens during a World Care Welfare Organisation health camp",
  },
  heroBpCare: {
    src: "/images/camps/hero-bp-care.webp",
    width: 1920,
    height: 1010,
    alt: "Blood pressure and vital signs screening provided free of cost at a community poly clinic health camp",
  },
  heroChildCheckup: {
    src: "/images/camps/hero-child-checkup.webp",
    width: 1920,
    height: 1440,
    alt: "Gentle dental examination of a child during a free preventive oral health screening camp",
  },
  clinicPrimary: {
    src: "/images/stock/clinic-operatory.webp",
    width: 1200,
    height: 900,
    alt: "Sunlit minimalist modern dental operatory suite with pure white cabinetry and royal navy accents",
  },
  clinicSecondary: {
    src: "/images/stock/clinic-reception.webp",
    width: 1280,
    height: 800,
    alt: "Bright sunlit dental clinic reception lounge in pure white and royal blue architectural styling",
  },
} as const satisfies Record<string, MediaItem>;

export type MediaKey = keyof typeof MEDIA;

export interface PatientVideoAsset {
  readonly hasLocalMp4: boolean;
  readonly mp4Src: string | null;
  readonly posterSrc: string;
  readonly posterWidth: number;
  readonly posterHeight: number;
  readonly externalUrl: string;
  readonly title: string;
  readonly description: string;
}

export const PATIENT_VIDEO: PatientVideoAsset = {
  hasLocalMp4: true,
  mp4Src: "/videos/patient-thank-you.mp4",
  posterSrc: "/videos/patient-thank-you-poster.webp",
  posterWidth: 360,
  posterHeight: 640,
  externalUrl: "https://maps.app.goo.gl/C1UdzFgVA9pRJmeZ8",
  title: "Patient Gratitude — Free Tooth Treatment",
  description:
    "Recommended by her sister as a kind doctor who treats those in need free of cost, this patient shares her gratitude after receiving free tooth treatment from Dr. Motika Abhishek.",
};
