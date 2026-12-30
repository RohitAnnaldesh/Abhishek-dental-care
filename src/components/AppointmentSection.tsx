import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { CLINIC_INFO, CLINIC_SERVICES, buildWhatsAppUrl } from '../data/clinic';
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';
import './AppointmentSection.css';

export interface AppointmentSectionProps {
  selectedService: string;
}

const DEFAULT_TREATMENT = 'General Consultation / Not Sure';

const TIME_SLOTS = [
  'Morning (10 AM – 1 PM)',
  'Afternoon (2 PM – 5 PM)',
  'Evening (5 PM – 8 PM)',
] as const;

interface EnquiryFormState {
  name: string;
  phone: string;
  treatment: string;
  date: string;
  timeSlot: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return 'Flexible / Earliest available';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function buildEnquiryWhatsAppMessage(enquiry: EnquiryFormState): string {
  const lines = [
    `Hello ${CLINIC_INFO.name}, I would like to request a dental appointment.`,
    '',
    `Patient Name: ${enquiry.name.trim()}`,
    `Mobile Number: ${enquiry.phone.trim()}`,
    `Preferred Treatment: ${enquiry.treatment}`,
    `Preferred Date: ${formatReadableDate(enquiry.date)}`,
    `Preferred Time Slot: ${enquiry.timeSlot}`,
  ];

  if (enquiry.notes.trim()) {
    lines.push(`Notes: ${enquiry.notes.trim()}`);
  }

  lines.push('', 'Please let me know available confirmation slots. Thank you.');
  return lines.join('\n');
}

export function AppointmentSection({ selectedService }: AppointmentSectionProps) {
  const todayIso = useMemo(() => getLocalTodayIso(), []);
  const treatmentOptions = useMemo(
    () => [...CLINIC_SERVICES.map((service) => service.title), DEFAULT_TREATMENT],
    []
  );

  const [formState, setFormState] = useState<EnquiryFormState>({
    name: '',
    phone: '',
    treatment: DEFAULT_TREATMENT,
    date: '',
    timeSlot: TIME_SLOTS[0],
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<EnquiryFormState | null>(null);
  const [serviceSyncedBadge, setServiceSyncedBadge] = useState<string>('');

  const confirmationRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const matchedOption = treatmentOptions.includes(selectedService)
      ? selectedService
      : DEFAULT_TREATMENT;

    setFormState((prev) => ({
      ...prev,
      treatment: matchedOption,
    }));
    setSubmittedEnquiry(null);
    setServiceSyncedBadge(matchedOption);
  }, [selectedService, treatmentOptions]);

  useEffect(() => {
    if (submittedEnquiry && confirmationRef.current) {
      confirmationRef.current.focus();
    }
  }, [submittedEnquiry]);

  const directWhatsAppUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        `Hello ${CLINIC_INFO.name}, I would like to enquire about booking a dental appointment.`
      ),
    []
  );

  const enquiryWhatsAppUrl = useMemo(() => {
    if (!submittedEnquiry) return directWhatsAppUrl;
    return buildWhatsAppUrl(buildEnquiryWhatsAppMessage(submittedEnquiry));
  }, [submittedEnquiry, directWhatsAppUrl]);

  const updateField = <K extends keyof EnquiryFormState>(
    field: K,
    value: EnquiryFormState[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (field === 'name' || field === 'phone' || field === 'date') {
      const errorKey: keyof FormErrors = field;
      setErrors((prev) => {
        if (!prev[errorKey]) return prev;
        const next = { ...prev };
        delete next[errorKey];
        return next;
      });
    }
    if (field === 'treatment') {
      setServiceSyncedBadge('');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    const trimmedName = formState.name.trim();
    const trimmedPhone = formState.phone.trim();
    const digitCount = trimmedPhone.replace(/\D/g, '').length;

    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter at least 2 characters for your name.';
    }

    if (!trimmedPhone) {
      nextErrors.phone = 'Please enter a mobile number so the clinic can confirm your slot.';
    } else if (digitCount < 8) {
      nextErrors.phone = 'Please enter a valid phone number with at least 8 digits.';
    }

    if (formState.date && formState.date < todayIso) {
      nextErrors.date = 'Please choose today or an upcoming date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedEnquiry({
      ...formState,
      name: trimmedName,
      phone: trimmedPhone,
      notes: formState.notes.trim(),
    });
  };

  const handleEditOrReset = (clearAll: boolean) => {
    setSubmittedEnquiry(null);
    if (clearAll) {
      setFormState({
        name: '',
        phone: '',
        treatment: DEFAULT_TREATMENT,
        date: '',
        timeSlot: TIME_SLOTS[0],
        notes: '',
      });
      setServiceSyncedBadge('');
    }
    window.requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  return (
    <section
      id="appointment"
      className="appointment-section"
      aria-labelledby="appointment-heading"
    >
      <div className="container">
        <div className="appointment-grid">
          {/* Left 5-column Deep-Navy Direct Contact Card */}
          <aside className="appointment-direct-card" data-reveal="">
            <div className="appointment-direct-body">
              <span className="appointment-eyebrow">Book Your Visit</span>
              <h2 id="appointment-heading" className="appointment-heading">
                Calm, unhurried care starts with a simple <em>conversation</em>
              </h2>
              <p className="appointment-copy">
                Whether you need a routine check-up, relief from tooth discomfort, or
                guidance on a treatment plan, send your preferred time and our clinic team
                will confirm your appointment clearly.
              </p>

              <div className="appointment-direct-actions">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary appointment-cta-btn"
                >
                  <WhatsAppIcon size={19} />
                  <span>WhatsApp Clinic</span>
                </a>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="btn btn-outline-light appointment-cta-btn"
                >
                  <PhoneIcon size={18} />
                  <span>Call Clinic</span>
                </a>
              </div>
            </div>

            <div className="appointment-direct-footer">
              <div className="appointment-hours-note">
                <ClockIcon size={18} className="appointment-note-icon" />
                <div>
                  <p className="appointment-note-title">Quick clinic confirmation</p>
                  <p className="appointment-note-text">
                    Enquiries received during clinic hours ({CLINIC_INFO.openingHours[0]?.day}:{' '}
                    {CLINIC_INFO.openingHours[0]?.hours}) are confirmed promptly by phone or
                    WhatsApp.
                  </p>
                </div>
              </div>

              {CLINIC_INFO.isPlaceholderContact && (
                <p className="appointment-placeholder-note">
                  Demo contact details active — replace the clinic phone and WhatsApp number in{' '}
                  <code>src/data/clinic.ts</code> before launch.
                </p>
              )}
            </div>
          </aside>

          {/* Right 7-column Appointment Enquiry Form / Confirmation Panel */}
          <div className="appointment-form-card" data-reveal="" data-reveal-delay="1">
            {submittedEnquiry ? (
              <div
                ref={confirmationRef}
                tabIndex={-1}
                className="appointment-confirm"
                aria-live="polite"
              >
                <div className="appointment-confirm-badge">
                  <CheckIcon size={16} />
                  <span>Enquiry Ready</span>
                </div>

                <h3 className="appointment-confirm-title">
                  Your appointment enquiry is prepared
                </h3>
                <p className="appointment-confirm-lead">
                  Because this website does not store patient records on a backend server yet,
                  please send your pre-filled details directly to{' '}
                  <strong>{CLINIC_INFO.name}</strong> on WhatsApp — or call the reception desk
                  to confirm immediately.
                </p>

                <dl className="appointment-summary">
                  <div className="appointment-summary-row">
                    <dt>Patient Name</dt>
                    <dd>{submittedEnquiry.name}</dd>
                  </div>
                  <div className="appointment-summary-row">
                    <dt>Mobile Number</dt>
                    <dd>{submittedEnquiry.phone}</dd>
                  </div>
                  <div className="appointment-summary-row">
                    <dt>Preferred Treatment</dt>
                    <dd>{submittedEnquiry.treatment}</dd>
                  </div>
                  <div className="appointment-summary-row">
                    <dt>Preferred Date</dt>
                    <dd>{formatReadableDate(submittedEnquiry.date)}</dd>
                  </div>
                  <div className="appointment-summary-row">
                    <dt>Preferred Time Slot</dt>
                    <dd>{submittedEnquiry.timeSlot}</dd>
                  </div>
                  {submittedEnquiry.notes && (
                    <div className="appointment-summary-row appointment-summary-row--notes">
                      <dt>Additional Notes</dt>
                      <dd>{submittedEnquiry.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="appointment-confirm-actions">
                  <a
                    href={enquiryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <WhatsAppIcon size={19} />
                    <span>Send Enquiry via WhatsApp</span>
                  </a>

                  <a href={CLINIC_INFO.phoneHref} className="btn btn-secondary">
                    <PhoneIcon size={18} />
                    <span>Call Clinic</span>
                  </a>
                </div>

                <div className="appointment-confirm-reset-row">
                  <button
                    type="button"
                    className="appointment-text-btn"
                    onClick={() => handleEditOrReset(false)}
                  >
                    Edit Details
                  </button>
                  <span className="appointment-reset-sep" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    className="appointment-text-btn"
                    onClick={() => handleEditOrReset(true)}
                  >
                    Start New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="appointment-form" onSubmit={handleSubmit} noValidate>
                <div className="appointment-form-header">
                  <div className="appointment-form-title-row">
                    <h3 className="appointment-form-title">Appointment Enquiry</h3>
                    {serviceSyncedBadge && (
                      <span className="appointment-synced-pill">
                        <CalendarIcon size={14} />
                        <span>Pre-selected: {serviceSyncedBadge}</span>
                      </span>
                    )}
                  </div>
                  <p className="appointment-form-subtitle">
                    Share your preferred treatment and timing. Submitting prepares a structured
                    WhatsApp enquiry for quick confirmation — no upfront payment needed.
                  </p>
                </div>

                <div className="appointment-fields-grid">
                  {/* Full Name */}
                  <div className="appointment-field">
                    <label htmlFor="appt-name" className="appointment-label">
                      Full Name <span className="appointment-required" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="appt-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Ananya Deshmukh"
                      value={formState.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'appt-name-error' : undefined}
                      className={`appointment-input${errors.name ? ' is-invalid' : ''}`}
                    />
                    {errors.name && (
                      <p id="appt-name-error" className="appointment-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div className="appointment-field">
                    <label htmlFor="appt-phone" className="appointment-label">
                      Mobile Number{' '}
                      <span className="appointment-required" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="appt-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formState.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'appt-phone-error' : undefined}
                      className={`appointment-input${errors.phone ? ' is-invalid' : ''}`}
                    />
                    {errors.phone && (
                      <p id="appt-phone-error" className="appointment-error" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Preferred Treatment */}
                  <div className="appointment-field appointment-field--full">
                    <label htmlFor="appt-treatment" className="appointment-label">
                      Preferred Treatment
                    </label>
                    <div className="appointment-select-wrap">
                      <select
                        id="appt-treatment"
                        name="treatment"
                        value={formState.treatment}
                        onChange={(e) => updateField('treatment', e.target.value)}
                        className="appointment-input appointment-select"
                      >
                        {treatmentOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Preferred Date */}
                  <div className="appointment-field">
                    <label htmlFor="appt-date" className="appointment-label">
                      Preferred Date
                    </label>
                    <input
                      id="appt-date"
                      name="date"
                      type="date"
                      min={todayIso}
                      value={formState.date}
                      onChange={(e) => updateField('date', e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'appt-date-error' : undefined}
                      className={`appointment-input${errors.date ? ' is-invalid' : ''}`}
                    />
                    {errors.date && (
                      <p id="appt-date-error" className="appointment-error" role="alert">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Preferred Time Slot */}
                  <div className="appointment-field">
                    <label htmlFor="appt-slot" className="appointment-label">
                      Preferred Time Slot
                    </label>
                    <div className="appointment-select-wrap">
                      <select
                        id="appt-slot"
                        name="timeSlot"
                        value={formState.timeSlot}
                        onChange={(e) => updateField('timeSlot', e.target.value)}
                        className="appointment-input appointment-select"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional Notes */}
                  <div className="appointment-field appointment-field--full">
                    <label htmlFor="appt-notes" className="appointment-label">
                      Notes or Questions <span className="appointment-optional">(Optional)</span>
                    </label>
                    <textarea
                      id="appt-notes"
                      name="notes"
                      rows={3}
                      placeholder="Mention tooth sensitivity, preferred days, or any questions you'd like to discuss..."
                      value={formState.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      className="appointment-input appointment-textarea"
                    />
                  </div>
                </div>

                <div className="appointment-submit-row">
                  <button type="submit" className="btn btn-primary appointment-submit-btn">
                    <span>Prepare Appointment Enquiry</span>
                    <ArrowRightIcon size={18} />
                  </button>
                  <p className="appointment-privacy-note">
                    Prepares a ready-to-send WhatsApp summary directly on your device.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AppointmentSection;
