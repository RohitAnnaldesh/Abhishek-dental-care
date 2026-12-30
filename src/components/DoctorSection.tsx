import { CLINIC_INFO } from '../data/clinic';
import { CLINIC_MEDIA } from '../data/media';
import { ArrowRightIcon, CalendarIcon, CheckIcon } from './Icons';
import './DoctorSection.css';

export function DoctorSection() {
  const { doctor, name: clinicName } = CLINIC_INFO;
  const portrait = CLINIC_MEDIA.doctorPortrait;

  return (
    <section
      id="doctor"
      className="doctor-section"
      aria-labelledby="doctor-heading"
    >
      <div className="container">
        <div className="doctor-grid">
          <div className="doctor-media-col" data-reveal>
            <figure className="doctor-portrait-frame">
              <div className="doctor-portrait-wrap">
                <img
                  src={portrait.src}
                  srcSet={`${portrait.srcMobile} 640w, ${portrait.src} ${portrait.width}w`}
                  sizes="(max-width: 959px) min(90vw, 380px), 380px"
                  width={portrait.width}
                  height={portrait.height}
                  alt={portrait.alt}
                  loading="lazy"
                  decoding="async"
                  className="doctor-portrait-img"
                />
              </div>
              <figcaption className="doctor-portrait-caption">
                <span className="doctor-caption-name">{doctor.name}</span>
                <span className="doctor-caption-qual">
                  {doctor.qualifications}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="doctor-content-col">
            <div className="doctor-header" data-reveal>
              <span className="eyebrow">Meet the Doctor</span>
              <h2 id="doctor-heading" className="section-heading doctor-heading">
                {doctor.name}
              </h2>
              <p className="doctor-role">
                Lead Dentist &middot; {clinicName}
              </p>
            </div>

            <dl
              className="doctor-credentials"
              data-reveal
              data-reveal-delay="1"
            >
              <div className="doctor-credential-item">
                <dt className="doctor-credential-label">Qualifications</dt>
                <dd className="doctor-credential-value">
                  {doctor.qualifications}
                </dd>
              </div>
              <div className="doctor-credential-item">
                <dt className="doctor-credential-label">Registration</dt>
                <dd className="doctor-credential-value">
                  {doctor.registration}
                </dd>
              </div>
              <div className="doctor-credential-item">
                <dt className="doctor-credential-label">Experience</dt>
                <dd className="doctor-credential-value">
                  {doctor.experienceSummary}
                </dd>
              </div>
            </dl>

            <div className="doctor-bio" data-reveal data-reveal-delay="2">
              {doctor.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {doctor.focusAreas.length > 0 && (
              <div
                className="doctor-focus"
                data-reveal
                data-reveal-delay="2"
              >
                <h3 className="doctor-focus-label">Clinical Focus</h3>
                <ul className="doctor-focus-list">
                  {doctor.focusAreas.map((area) => (
                    <li key={area} className="doctor-focus-item">
                      <span className="doctor-focus-icon" aria-hidden="true">
                        <CheckIcon size={15} />
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {doctor.isPlaceholder && (
              <aside
                className="doctor-placeholder-note"
                aria-label="Profile placeholder notice"
                data-reveal
                data-reveal-delay="3"
              >
                <strong>Clinic Profile Note:</strong> Bracketed doctor details
                above are placeholders ready to be updated with verified
                qualifications, State Dental Council registration, and biography
                prior to launch.
              </aside>
            )}

            <div
              className="doctor-actions"
              data-reveal
              data-reveal-delay="3"
            >
              <a href="#appointment" className="btn btn-navy">
                <CalendarIcon size={17} />
                <span>Book a Consultation</span>
                <ArrowRightIcon size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DoctorSection;
