export interface MediaAsset {
  id: string;
  src: string;
  srcMobile: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: string;
}

export const CLINIC_MEDIA: Record<
  | 'heroClinic'
  | 'aboutConsultation'
  | 'equipmentSuite'
  | 'hygieneSterilization'
  | 'doctorPortrait'
  | 'clinicReception',
  MediaAsset
> = {
  heroClinic: {
    id: 'hero-clinic',
    src: '/images/hero-clinic-1280.webp',
    srcMobile: '/images/hero-clinic-640.webp',
    width: 1280,
    height: 720,
    alt: 'Sunlit minimalist treatment room at Abhishek Dental Care featuring a white and slate-blue ergonomic dental chair, natural oak cabinetry, and sheer linen curtains',
    caption: 'Calm, naturally lit treatment suite designed for unhurried patient comfort.',
    category: 'Treatment Suite',
  },
  aboutConsultation: {
    id: 'about-consultation',
    src: '/images/about-consultation-1280.webp',
    srcMobile: '/images/about-consultation-640.webp',
    width: 1152,
    height: 864,
    alt: 'Dentist seated across a light oak consultation desk calmly discussing an oral care plan with an attentive adult patient in natural daylight',
    caption: 'Clear, unhurried one-on-one consultations before any treatment begins.',
    category: 'Patient Care',
  },
  equipmentSuite: {
    id: 'equipment-suite',
    src: '/images/equipment-suite-1280.webp',
    srcMobile: '/images/equipment-suite-640.webp',
    width: 1152,
    height: 864,
    alt: 'Modern dental operatory equipped with a sleek ergonomic dental chair, articulated overhead LED examination lamp, mounted digital display, and spotless oak cabinetry',
    caption: 'Contemporary dental chair and precision LED lighting for gentle, accurate care.',
    category: 'Modern Equipment',
  },
  hygieneSterilization: {
    id: 'hygiene-sterilization',
    src: '/images/hygiene-sterilization-1280.webp',
    srcMobile: '/images/hygiene-sterilization-640.webp',
    width: 1152,
    height: 864,
    alt: 'Spotless dental sterilization room with a brushed stainless steel autoclave, neatly organized sealed sterile instrument pouches, frosted glass cabinets, and quartz countertop',
    caption: 'Dedicated sterilization room with sealed instrument pouches and strict hygiene protocols.',
    category: 'Hygiene & Sterilization',
  },
  doctorPortrait: {
    id: 'doctor-portrait',
    src: '/images/doctor-portrait-1280.webp',
    srcMobile: '/images/doctor-portrait-640.webp',
    width: 864,
    height: 1152,
    alt: 'Natural-light portrait of a reassuring dentist in a tailored white clinical coat standing inside a bright, calm modern dental clinic',
    caption: 'Gentle, attentive clinical care centered on patient comfort and clarity.',
    category: 'Lead Dentist',
  },
  clinicReception: {
    id: 'clinic-reception',
    src: '/images/clinic-reception-1280.webp',
    srcMobile: '/images/clinic-reception-640.webp',
    width: 1248,
    height: 832,
    alt: 'Inviting contemporary dental clinic reception lounge with soft daylight, neutral linen and slate-blue lounge seating, fluted light oak reception desk, and indoor olive tree',
    caption: 'A quiet, welcoming reception lounge designed to put patients at ease.',
    category: 'Reception Lounge',
  },
};

export const GALLERY_MEDIA: MediaAsset[] = [
  CLINIC_MEDIA.clinicReception,
  CLINIC_MEDIA.heroClinic,
  CLINIC_MEDIA.equipmentSuite,
  CLINIC_MEDIA.hygieneSterilization,
  CLINIC_MEDIA.aboutConsultation,
];
