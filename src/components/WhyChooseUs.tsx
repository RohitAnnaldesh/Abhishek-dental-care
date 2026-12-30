import { WHY_CHOOSE_PILLARS, type WhyChoosePillar } from '../data/clinic';
import { CLINIC_MEDIA } from '../data/media';
import {
  CheckIcon,
  ShieldIcon,
  SparkleIcon,
  ToothEmblemIcon,
} from './Icons';
import './WhyChooseUs.css';

function renderPillarIcon(icon: WhyChoosePillar['icon']) {
  switch (icon) {
    case 'hygiene':
      return <ShieldIcon size={18} />;
    case 'equipment':
      return <SparkleIcon size={18} />;
    case 'comfort':
      return <CheckIcon size={18} />;
    case 'care':
      return <ToothEmblemIcon size={18} />;
  }
}

export function WhyChooseUs() {
  const equipment = CLINIC_MEDIA.equipmentSuite;
  const hygiene = CLINIC_MEDIA.hygieneSterilization;

  return (
    <section
      id="why-us"
      className="why-section"
      aria-labelledby="why-heading"
    >
      <div className="container">
        <div className="why-grid">
          <div className="why-media-col" data-reveal>
            <div className="why-collage">
              <div className="why-collage-primary">
                <img
                  src={equipment.src}
                  srcSet={`${equipment.srcMobile} 640w, ${equipment.src} ${equipment.width}w`}
                  sizes="(max-width: 959px) calc(100vw - 56px), 38vw"
                  width={equipment.width}
                  height={equipment.height}
                  alt={equipment.alt}
                  loading="lazy"
                  decoding="async"
                  className="why-collage-img"
                />
              </div>

              <div className="why-collage-inset">
                <img
                  src={hygiene.src}
                  srcSet={`${hygiene.srcMobile} 640w, ${hygiene.src} ${hygiene.width}w`}
                  sizes="(max-width: 959px) 46vw, 20vw"
                  width={hygiene.width}
                  height={hygiene.height}
                  alt={hygiene.alt}
                  loading="lazy"
                  decoding="async"
                  className="why-collage-img"
                />
              </div>
            </div>

            <p className="why-collage-caption">
              Modern clinical operatory paired with a dedicated instrument
              sterilization zone.
            </p>
          </div>

          <div className="why-content-col">
            <div className="why-header" data-reveal>
              <span className="eyebrow why-eyebrow">Why Choose Us</span>
              <h2 id="why-heading" className="section-heading why-heading">
                Focused on <em>comfort, hygiene,</em> and attentive care
              </h2>
              <p className="why-lead">
                Every detail of the clinic is organized around steady,
                transparent dentistry — from spotless sterilization routines to
                calm, unhurried appointments.
              </p>
            </div>

            <div className="why-pillars" data-reveal data-reveal-delay="1">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <article key={pillar.id} className="why-pillar">
                  <div className="why-pillar-icon" aria-hidden="true">
                    {renderPillarIcon(pillar.icon)}
                  </div>
                  <div className="why-pillar-body">
                    <div className="why-pillar-heading-row">
                      <span className="why-pillar-num" aria-hidden="true">
                        {pillar.number}
                      </span>
                      <h3 className="why-pillar-title">{pillar.title}</h3>
                    </div>
                    <p className="why-pillar-desc">{pillar.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
