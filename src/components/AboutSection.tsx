import { ABOUT_PILLARS, CLINIC_INFO } from '../data/clinic';
import { CLINIC_MEDIA } from '../data/media';
import './AboutSection.css';

export function AboutSection() {
  const consultation = CLINIC_MEDIA.aboutConsultation;

  return (
    <section
      id="about"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-grid">
          <div className="about-media-col" data-reveal>
            <figure className="about-figure">
              <div className="about-image-wrap">
                <img
                  src={consultation.src}
                  srcSet={`${consultation.srcMobile} 640w, ${consultation.src} ${consultation.width}w`}
                  sizes="(max-width: 959px) calc(100vw - 40px), 40vw"
                  width={consultation.width}
                  height={consultation.height}
                  alt={consultation.alt}
                  loading="lazy"
                  decoding="async"
                  className="about-image"
                />
              </div>
              <figcaption className="about-figcaption">
                <span className="about-figcaption-category">
                  {consultation.category}
                </span>
                <p className="about-figcaption-text">{consultation.caption}</p>
              </figcaption>
            </figure>
          </div>

          <div className="about-content-col">
            <div className="about-header" data-reveal>
              <span className="eyebrow">About the Clinic</span>
              <h2 id="about-heading" className="section-heading about-heading">
                Dentistry built around <em>trust and comfort</em>
              </h2>
            </div>

            <div className="about-intro" data-reveal data-reveal-delay="1">
              <p>
                At {CLINIC_INFO.name}, dental visits are designed to feel calm,
                clear, and unhurried. Whether you are visiting for a routine
                check-up, preventive hygiene, or a restorative procedure, every
                appointment begins with listening carefully to your concerns.
              </p>
              <p>
                We focus on conservative, patient-centered dentistry in a bright,
                orderly clinical setting — taking the time to explain findings
                and treatment choices plainly before any care begins.
              </p>
            </div>

            <div
              className="about-philosophy"
              data-reveal
              data-reveal-delay="2"
            >
              <span className="about-philosophy-label">
                Our Care Philosophy
              </span>
              <p className="about-philosophy-quote">
                Good dental care starts with clarity and gentleness — keeping
                patients informed, comfortable, and confident at every step of
                their visit.
              </p>
            </div>

            <div
              className="about-pillars"
              data-reveal
              data-reveal-delay="3"
            >
              {ABOUT_PILLARS.map((pillar) => (
                <article key={pillar.number} className="about-pillar">
                  <span className="about-pillar-num" aria-hidden="true">
                    {pillar.number}
                  </span>
                  <h3 className="about-pillar-title">{pillar.title}</h3>
                  <p className="about-pillar-desc">{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
