export type ServiceImageKey =
  | 'heroClinic'
  | 'aboutConsultation'
  | 'equipmentSuite'
  | 'hygieneSterilization'
  | 'clinicReception';

export interface DentalService {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  details: string;
  comfortNote: string;
  highlights: string[];
  imageKey: ServiceImageKey;
}

export interface WhyChoosePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'comfort' | 'hygiene' | 'equipment' | 'care';
}

export interface PatientTestimonial {
  id: string;
  patientName: string;
  treatment: string;
  quote: string;
  dateLabel: string;
  source: string;
}

export interface ClinicHours {
  day: string;
  hours: string;
  isClosed?: boolean;
}

export interface AboutPillar {
  number: string;
  title: string;
  description: string;
}

export interface ClinicDoctorInfo {
  name: string;
  qualifications: string;
  registration: string;
  experienceSummary: string;
  bioParagraphs: string[];
  focusAreas: string[];
  isPlaceholder: boolean;
}

export interface ClinicInfo {
  name: string;
  shortTagline: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  emailPlaceholder: string;
  addressLines: string[];
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  googleReviewsUrl: string;
  isPlaceholderContact: boolean;
  openingHours: ClinicHours[];
  socialLinks: {
    whatsapp: string;
    instagram: string;
    facebook: string;
    googleMaps: string;
  };
  doctor: ClinicDoctorInfo;
  testimonials: PatientTestimonial[];
}

export const CLINIC_INFO: ClinicInfo = {
  name: 'Abhishek Dental Care',
  shortTagline: 'Modern, Gentle Dentistry',
  phoneDisplay: '+91 [Clinic Phone]',
  phoneHref: 'tel:+910000000000',
  whatsappNumber: '910000000000',
  emailPlaceholder: 'info@abhishekdentalcare.example',
  addressLines: [
    '[Clinic Street / Building Name]',
    '[Area, Landmark]',
    '[City, State — PIN Code]',
  ],
  googleMapsUrl: 'https://maps.google.com/?q=Abhishek+Dental+Care',
  googleMapsEmbedUrl: '',
  googleReviewsUrl: '',
  isPlaceholderContact: true,
  openingHours: [
    { day: 'Monday – Saturday', hours: '[10:00 AM – 8:00 PM — Update]' },
    { day: 'Sunday', hours: '[Closed / By Appointment]', isClosed: true },
  ],
  socialLinks: {
    whatsapp: 'https://wa.me/910000000000',
    instagram: 'https://instagram.com/abhishekdentalcare.placeholder',
    facebook: 'https://facebook.com/abhishekdentalcare.placeholder',
    googleMaps: 'https://maps.google.com/?q=Abhishek+Dental+Care',
  },
  doctor: {
    name: 'Dr. [Doctor Full Name]',
    qualifications: '[BDS / MDS — Update Qualifications]',
    registration: '[State Dental Council Reg. No.]',
    experienceSummary: '[Years of Experience — Update]',
    bioParagraphs: [
      '[Doctor biography placeholder — insert verified academic background, clinical training, and areas of dental practice for Abhishek Dental Care.]',
      '[Add a brief note on the doctor’s consultation philosophy, commitment to patient comfort, and approach to explaining every treatment option clearly before beginning care.]',
    ],
    focusAreas: [
      'Preventive & General Dentistry',
      'Patient-Centered Restorative Care',
      'Clear Consultation & Hygiene',
    ],
    isPlaceholder: true,
  },
  testimonials: [] as PatientTestimonial[],
};

export const CLINIC_SERVICES: DentalService[] = [
  {
    id: 'general-dentistry',
    number: '01',
    title: 'General Dentistry',
    shortTitle: 'General Care',
    summary:
      'Routine oral examinations, preventive check-ups, tooth-colored fillings, and everyday care to keep teeth and gums healthy.',
    details:
      'Regular dental visits help identify small concerns early before they become uncomfortable or complex. Every consultation includes a careful examination and a clear explanation of recommended next steps.',
    comfortNote:
      'Unhurried appointments with time to discuss questions and oral hygiene habits at your own pace.',
    highlights: [
      'Comprehensive dental check-ups and oral health screening',
      'Conservative tooth-colored restorations and fillings',
      'Personalized preventive care and home-hygiene guidance',
    ],
    imageKey: 'aboutConsultation',
  },
  {
    id: 'root-canal-treatment',
    number: '02',
    title: 'Root Canal Treatment',
    shortTitle: 'Root Canal',
    summary:
      'Careful endodontic therapy designed to relieve toothache, clear deep infection, and preserve your natural tooth structure.',
    details:
      'When decay or injury reaches the inner pulp of a tooth, root canal treatment gently cleans, disinfects, and seals the canals so the natural tooth can be restored and protected.',
    comfortNote:
      'Performed with effective local anesthesia and calm, step-by-step communication throughout the procedure.',
    highlights: [
      'Focus on saving the natural tooth whenever clinically suitable',
      'Thorough canal cleaning, shaping, and sealed restoration',
      'Clear post-treatment care and crown guidance when needed',
    ],
    imageKey: 'equipmentSuite',
  },
  {
    id: 'teeth-cleaning-scaling',
    number: '03',
    title: 'Teeth Cleaning & Scaling',
    shortTitle: 'Cleaning & Scaling',
    summary:
      'Professional ultrasonic scaling and gentle polishing to remove plaque, tartar buildup, and everyday surface stains.',
    details:
      'Even with consistent brushing and flossing, hardened deposits can collect along the gumline. Professional cleaning supports healthier gums, fresher breath, and cleaner enamel surfaces.',
    comfortNote:
      'Gentle settings tailored for sensitive teeth, with pauses whenever you need them.',
    highlights: [
      'Removal of plaque and calculus along and above the gumline',
      'Smooth enamel polishing for a clean, refreshed feel',
      'Practical gum-care advice tailored to your daily routine',
    ],
    imageKey: 'hygieneSterilization',
  },
  {
    id: 'teeth-whitening',
    number: '04',
    title: 'Teeth Whitening',
    shortTitle: 'Whitening',
    summary:
      'Clinically supervised whitening treatments to lift dullness and staining while keeping enamel safety and natural balance first.',
    details:
      'Before any whitening session, we examine your teeth and gums to ensure the treatment is appropriate and discuss realistic shade expectations for a natural-looking brightness.',
    comfortNote:
      'Enamel-conscious protocols with sensitivity precautions reviewed before you begin.',
    highlights: [
      'Pre-treatment assessment of enamel health and existing restorations',
      'Supervised in-clinic brightening tailored to your natural tooth tone',
      'Aftercare guidance to help maintain results comfortably',
    ],
    imageKey: 'heroClinic',
  },
  {
    id: 'dental-implants',
    number: '05',
    title: 'Dental Implants',
    shortTitle: 'Implants',
    summary:
      'Stable, natural-looking tooth replacement options planned carefully to restore everyday chewing comfort and smile confidence.',
    details:
      'Dental implants provide a dedicated foundation for single or multiple replacement teeth. Every case begins with diagnostic planning to evaluate bone support, bite alignment, and long-term suitability.',
    comfortNote:
      'Clear, staged treatment planning so you understand each step and healing timeline upfront.',
    highlights: [
      'Individualized evaluation for single or multiple missing teeth',
      'Designed for balanced bite function and natural aesthetics',
      'Structured follow-up care and maintenance guidance',
    ],
    imageKey: 'equipmentSuite',
  },
  {
    id: 'braces-orthodontics',
    number: '06',
    title: 'Braces & Orthodontics',
    shortTitle: 'Orthodontics',
    summary:
      'Thoughtful orthodontic care to align crowded, spaced, or uneven teeth and support a comfortable, well-balanced bite.',
    details:
      'Whether for teens or adults, orthodontic alignment improves both dental function and ease of cleaning. We walk through suitable appliance options and expected milestones before starting.',
    comfortNote:
      'Steady, comfortable adjustments with clear hygiene tips for every stage of alignment.',
    highlights: [
      'Bite and alignment assessment for teens and adults',
      'Structured adjustment visits with clear progress tracking',
      'Retention guidance to help keep aligned teeth stable',
    ],
    imageKey: 'clinicReception',
  },
  {
    id: 'cosmetic-dentistry',
    number: '07',
    title: 'Cosmetic Dentistry',
    shortTitle: 'Cosmetic Care',
    summary:
      'Conservative aesthetic treatments designed to refine chipped, worn, or uneven teeth while preserving a natural appearance.',
    details:
      'Good cosmetic dentistry looks effortless and respects underlying tooth health. From subtle bonding and contouring to smile refinements, plans are shaped around your preferences and clinical soundness.',
    comfortNote:
      'Collaborative consultations where we listen closely to what you want to improve — without pressure.',
    highlights: [
      'Conservative tooth-colored bonding and shape refinement',
      'Natural shade matching that blends with surrounding teeth',
      'Balanced focus on both appearance and long-term tooth health',
    ],
    imageKey: 'aboutConsultation',
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    id: 'patient-comfort',
    number: '01',
    title: 'Patient Comfort',
    description:
      'A calm, unhurried clinic atmosphere where treatments are explained clearly and carried out with gentle care, especially for anxious or first-time visitors.',
    icon: 'comfort',
  },
  {
    id: 'hygiene-sterilization',
    number: '02',
    title: 'Hygiene & Sterilization',
    description:
      'Consistent instrument sterilization, clean treatment surfaces, and attentive infection-control practices between every patient visit.',
    icon: 'hygiene',
  },
  {
    id: 'modern-equipment',
    number: '03',
    title: 'Modern Equipment',
    description:
      'Contemporary dental chairs, lighting, and clinical tools maintained cleanly to support accurate diagnosis and smooth, comfortable care.',
    icon: 'equipment',
  },
  {
    id: 'professional-care',
    number: '04',
    title: 'Professional Care',
    description:
      'Honest treatment discussions, transparent next steps, and practical preventive advice focused on lasting oral health rather than rushed procedures.',
    icon: 'care',
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    number: '01',
    title: 'Thoughtful Consultations',
    description:
      'Every visit begins with listening carefully to your concerns and reviewing findings in plain, understandable language.',
  },
  {
    number: '02',
    title: 'Calm, Gentle Approach',
    description:
      'We keep appointments unhurried and check in throughout treatment so dental care feels steady and reassuring.',
  },
  {
    number: '03',
    title: 'Clean Clinical Environment',
    description:
      'Bright, orderly treatment rooms and disciplined hygiene routines help you feel at ease from the moment you arrive.',
  },
  {
    number: '04',
    title: 'Clear Treatment Guidance',
    description:
      'You receive straightforward options and preventive advice so you can make informed decisions without pressure.',
  },
];

export const NAV_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
